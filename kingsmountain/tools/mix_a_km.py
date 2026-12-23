"""MIX A = the V5-style sound (approved on the test): voice A + quiet Epidemic Sound beds (edit.json "beds") + a tap where a pin touches the paper,
a card set down where a paper lands (each desk scene's land.json), the locked flintlock shots on every drawn muzzle flash (the gun stem of the
locked film mix, at the same level against the voice) and the locked zoom sound on dives / rises. -14 LUFS, true peak <= -1.5 dBTP.
usage: python3 tools/mix_a_km.py [--from S --to S] [--voice auto|A|plain] [--stand-in] [--out build/KM_mix_A.wav]
  --stand-in = the locked music instead of sound/es/ (when the Epidemic files are not there)"""
import argparse, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sound_km as S, numpy as np, soundfile as sf
from scipy.ndimage import uniform_filter1d
a = argparse.ArgumentParser(); a.add_argument("--from", dest="a", type=float, default=0); a.add_argument("--to", dest="b", type=float); a.add_argument("--voice", default="auto"); a.add_argument("--stand-in", action="store_true"); a.add_argument("--out", default=f"{S.K}/build/KM_mix_A.wav"); a = a.parse_args()
SR, db, ED = S.SR, S.db, S.ED; L = ED.load(); f0, f1 = S.window(L, a.a, a.b); T0 = f0 / 30; n = int(round((f1 - f0) / 30 * SR)); F = 1 / 30; ES = f"{S.K}/sound/es"
rms = lambda x: float(np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-9); dB = lambda x: 20 * np.log10(x + 1e-9)
vf, vn = S.voice_file(a.voice); k = S.locked(L, f0, f1, vf)
vo = S.load(vf)[:, :1].copy(); i0 = int(round(T0 * SR)); allv = np.abs(vo).max(1) > .02; vr = rms(vo[allv]); vo = S.fit(vo[i0:], n); voiced = np.abs(vo).max(1) > .02; vo = vo * (db(-20) / vr)     # voice at -20 dB RMS where it speaks
env = uniform_filter1d(voiced.astype(np.float32), int(.35 * SR)); gap = 1 - np.clip(uniform_filter1d(voiced.astype(np.float32), int(1.6 * SR)) * 8, 0, 1)
# ------------------------------------------------ music: one bed after another, slow level ride, 4 s crossfades in the chapter gaps
def track(name):
    fs = sorted(glob.glob(f"{ES}/ES_{name}*.wav"))
    if not fs: return None
    x = [S.load(f) for f in fs]; m = min(map(len, x)); return sum(q[:m] for q in x)          # stems (without the drum stem) are summed
def ride(x, target=-37.0):
    """bring the bed to one quiet level: 10 s RMS ridden 75 % of the way to the mean, within -12 .. +18 dB; then the whole bed to the target"""
    h = SR // 10; m = len(x) // h; e = np.array([rms(x[i * h:(i + 1) * h]) for i in range(m)]) ** 2; e = dB(np.sqrt(uniform_filter1d(e, 100, mode="nearest"))); ref = np.median(e); g = np.clip(.75 * (ref - e), -12, 18)
    g = uniform_filter1d(g, 40, mode="nearest"); y = x * db(np.interp(np.arange(len(x)), np.arange(m) * h + h / 2, g)).astype(np.float32)[:, None]; return y * db(target - dB(rms(y)))
mu = np.zeros((n, 2), np.float32); used = []; XF = 4.0; Tn = f1 / 30; cached = {}
if a.stand_in or not glob.glob(f"{ES}/ES_Down to Seconds*.wav"):
    m = S.load(f"{S.K}/assets/media/music.wav")[i0:]; mu = S.fit(ride(m), n); used = ["STAND-IN: the locked music bed"]; print("NOTE: stand-in music (no Epidemic files)")
else:
    B = L["E"]["beds"]
    for j, b in enumerate(B):
        s = ED.tm(b["from"]); e = L["n"] / 30 if b["to"] == "end" else ED.tm(b["to"]); lo = s - (XF / 2 if j else 0); hi = e + (XF / 2 if j + 1 < len(B) else 0)
        if hi <= T0 or lo >= Tn: continue
        if b["track"] not in cached:
            x = track(b["track"])
            if x is None: raise SystemExit(f"sound/es: no file for the bed {b['track']!r}")
            cached[b["track"]] = ride(x)
        x = cached[b["track"]]; off = len(x) / SR - (hi - lo) if b["in"] == "align_end" else b["in"]; m = int(round((hi - lo) * SR)); o = int(round(off * SR)); y = np.zeros((m, 2), np.float32); q = x[max(0, o):max(0, o) + m - max(0, -o)]; y[max(0, -o):max(0, -o) + len(q)] = q
        t = np.arange(m) / SR; w = np.ones(m, np.float32); fi = XF if j else b.get("fade_in", 1.5); w *= np.sin(np.clip(t / fi, 0, 1) * np.pi / 2)
        if j + 1 < len(B): w *= np.cos(np.clip((t - (m / SR - XF)) / XF, 0, 1) * np.pi / 2)
        else: w *= np.clip((m / SR - t) / 4, 0, 1)
        p = int(round((lo - T0) * SR)); y *= w[:, None]; u0, u1 = max(0, p), min(n, p + m); mu[u0:u1] += y[u0 - p:u1 - p]; used.append(f"{b['track']} {max(lo, T0):.0f}-{min(hi, Tn):.0f} s"); short = o + m - len(x)
        if short > 3 * SR: print(f"WARNING bed {b['track']} ends {short / SR:.1f} s before its section does")
mu *= (db(2.0 * gap) * (1 - (1 - db(-4)) * env))[:, None]                                              # 4 dB down under the voice, 2 dB up in the chapter gaps
# ------------------------------------------------ effects on visible actions
fx = np.zeros((n, 2), np.float32); onset = lambda x: int(np.argmax(np.abs(x).max(1) > .25 * np.abs(x).max()))
def put(x, t, g, on):
    i = int(round((t - T0) * SR)) - on; j = max(0, -i); i = max(0, i); y = x[j:j + max(0, n - i)] * g; fx[i:i + len(y)] += y
tapf = glob.glob(f"{ES}/ES_*Tap On Paper*.wav"); cf = sorted(glob.glob(f"{ES}/ES_*Card*.wav")); ntap = ncard = 0; gapv = []; nodesk = []
if tapf and cf:
    tap = S.load(tapf[0]); C = [S.load(f) for f in cf]; ev = []
    for p in L["R"]:
        if p["kind"] != "desk" or p["miss"] and not ED.land(p): nodesk += [p["id"]] * (p["kind"] == "desk"); continue
        J = ED.land(p)
        if J is None: nodesk.append(p["id"]); continue
        see = lambda t: p["f0"] <= ED.fr(t) < p["f1"] and T0 <= t < Tn
        ev += [(c["t"] + p["scene_start"], "tap") for c in J["land"] if (c["id"].startswith("pin") or "pin touches" in c["what"]) and see(c["t"] + p["scene_start"])]; ev += [(t + p["scene_start"], "card") for t in J["paper"] if see(t + p["scene_start"])]
    for v in ED.overlays(L["E"]): ev += [(t + v["start"], "card") for t in v["land"]["paper"] if T0 <= t + v["start"] < Tn]          # the page over the battle
    hits = [ED.tm(v["t"]) for v in L["E"].get("fx", [])]; last = {}; pins = [t for t, q in ev if q == "tap"]
    for t, q in sorted(set(ev)):
        if t - last.get(q, -9) < .3 or q == "card" and any(abs(t - s) < .12 for s in pins) or q == "card" and any(abs(t - s) < .1 for s in hits): continue
        last[q] = t; x = tap if q == "tap" else C[ncard % len(C)]; put(x, t + F, db(-11 if q == "tap" else -17) / np.abs(x).max(), onset(x)); ntap += q == "tap"; ncard += q == "card"
    from scipy.signal import butter, sosfiltfilt
    for v in L["E"].get("fx", []):                                                                         # the recorded effects of edit.json "fx" (opening, dives, rises)
        t = ED.tm(v["t"]); f = glob.glob(f"{ES}/ES_*{glob.escape(v['sound'])}*.wav")
        if len(f) != 1: raise SystemExit(f"fx {v['sound']!r}: {len(f)} files in sound/es")
        if not T0 - 5 <= t < Tn + 5: continue
        x = S.load(f[0])[int(v.get("from", 0) * SR):int(v["to"] * SR) if "to" in v else None].copy()
        if v.get("lowpass"): x = sosfiltfilt(butter(2, v["lowpass"], fs=SR, output="sos"), x, axis=0).astype(np.float32)
        if v.get("reverse"): x = x[::-1].copy()
        m = min(len(x) // 4, int(.25 * SR if v.get("sync") else .04 * SR)); x[-m:] *= np.linspace(1, 0, m)[:, None] ** 2
        if v.get("sync"): x[:m] *= np.linspace(0, 1, m)[:, None] ** 2
        on = int(np.argmax(uniform_filter1d((x ** 2).mean(1), SR // 5))) if v.get("sync") == "loudest" else onset(x); put(x, t if v.get("sync") else t + F, db(v["db"]) / np.abs(x).max(), on); print(f"fx {t:7.2f} s  {v['what']}")
    fx *= (1 - .35 * env)[:, None]
w = SR // 20; q = lambda x: np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), w), 0))[::w]; ve, fe = q(vo), q(fx); masked = int(((fe > ve * db(-3)) & (ve > db(-30))).sum())
sp = env > .25; lv = dB(rms(mu[sp])) - dB(rms(vo[sp])); h = SR * 10; ml = [dB(rms(mu[j:j + h])) for j in range(0, n - h // 2, h)]; g = np.float32(db(-20) / vr)
DUMP = os.environ.get('DUMP_FX')          # effects + kit cues against the voice, for a level check
if DUMP: np.save(DUMP, np.stack([vo[:, 0], fx.mean(1) + (S.fit(S.load(k['fx']), n) * (1 - .35 * env)[:, None] * g).mean(1), fx.mean(1)]))
mix = mu; mix += vo; mix += fx; del vo, fx
x = S.fit(S.load(k["vo"]), n); x -= S.fit(S.load(k["vk"]), n); x *= g; mix += x; del x                                       # the gun stem = the locked mix without its voice, same balance against the voice
x = S.fit(S.load(k["fx"]), n); x *= g; x *= (1 - .35 * env)[:, None]; mix += x; del x                                          # the kit cues (zoom sound, ticks)
pre = a.out + ".pre.wav"; sf.write(pre, mix, SR, subtype="FLOAT"); del mix; I, gg, i, p = S.master(pre, a.out); os.remove(pre)
print(f"MIX A ({vn}): {n / SR:.3f} s -> {i:.1f} LUFS, true peak {p:.1f} dBTP | {ntap} taps, {ncard} cards, {k['shots']} flintlock shots | music under the voice {lv:.1f} dB | desk effects within 3 dB of a word: {masked} of {len(ve)} 50 ms slots")
print("beds:", "; ".join(used)); nodesk and print("no land.json yet (no taps / cards) for:", ", ".join(nodesk)); print("wrote", os.path.relpath(a.out, S.K))
print("music level per 10 s (dB):", " ".join(f"{x:.0f}" for x in ml))
