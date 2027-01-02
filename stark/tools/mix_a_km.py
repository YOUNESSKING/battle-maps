"""MIX A = the V5-style sound (approved on the test): voice A + quiet Epidemic Sound beds (edit.json "beds") + a tap where a pin touches the paper,
a card set down where a paper lands (each desk scene's land.json), the locked flintlock shots on every drawn muzzle flash (the gun stem of the
locked film mix, at the same level against the voice) and the locked zoom sound on dives / rises. -14 LUFS, true peak <= -1.5 dBTP.
usage: python3 tools/mix_a_km.py [--from S --to S] [--voice auto|A|plain] [--stand-in] [--out build/KM_mix_A.wav]
  --stand-in = the locked music instead of sound/es/ (when the Epidemic files are not there)"""
import argparse, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import sound_km as S, numpy as np, soundfile as sf
from scipy.ndimage import uniform_filter1d, maximum_filter1d
a = argparse.ArgumentParser(); a.add_argument("--from", dest="a", type=float, default=0); a.add_argument("--to", dest="b", type=float); a.add_argument("--voice", default="auto"); a.add_argument("--stand-in", action="store_true"); a.add_argument("--out", default=f"{S.K}/build/KM_mix_A.wav"); a = a.parse_args()
SR, db, ED = S.SR, S.db, S.ED; L = ED.load(); f0, f1 = S.window(L, a.a, a.b); T0 = f0 / 30; n = int(round((f1 - f0) / 30 * SR)); F = 1 / 30; ES = f"{S.K}/{L['E'].get('sound_dir', 'sound/es')}"
rms = lambda x: float(np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-9); dB = lambda x: 20 * np.log10(x + 1e-9)
vf, vn = S.voice_file(a.voice); k = S.locked(L, f0, f1, vf)
vo = S.load(vf)[:, :1].copy(); i0 = int(round(T0 * SR)); allv = np.abs(vo).max(1) > .02; vr = rms(vo[allv]); vo = S.fit(vo[i0:], n); voiced = np.abs(vo).max(1) > .02; vo = vo * (db(-20) / vr)     # voice at -20 dB RMS where it speaks
# the voice's own peaks are caught here, on the voice alone (2 ms look-ahead, 60 ms back): at the film's level they passed full scale and the LAST limiter dipped whole syllables by 3 dB (V9 gate A12)
from scipy.ndimage import minimum_filter1d
_c = db(-9.8); _q = np.minimum(1, _c / np.maximum(np.abs(vo[:, 0]), 1e-9)); _q = minimum_filter1d(_q, int(.004 * SR) | 1); _r = minimum_filter1d(_q, int(.06 * SR) | 1); _q = np.minimum(_q, uniform_filter1d(_r, int(.03 * SR))); _q = uniform_filter1d(_q, int(.002 * SR)); vo = np.clip(vo * _q[:, None].astype(np.float32), -_c, _c)
print(f"voice peaks: held under {dB(_c):.1f} dB before the mix; turned down more than 1 dB during {100 * float((_q < .891).mean()):.2f} % of the film"); del _q, _r
env = uniform_filter1d(voiced.astype(np.float32), int(.35 * SR)); gap = 1 - np.clip(uniform_filter1d(voiced.astype(np.float32), int(1.6 * SR)) * 8, 0, 1)
# ------------------------------------------------ music: one bed after another, slow level ride, 4 s crossfades in the chapter gaps
def track(name):
    fs = sorted(glob.glob(f"{ES}/ES_{name}*.wav") or glob.glob(f"{ES}/{name}.wav"))
    if not fs: return None
    x = [S.load(f) for f in fs]; m = min(map(len, x)); return sum(q[:m] for q in x)          # stems (without the drum stem) are summed
def ride(x, target=-37.0):
    """bring the bed to one quiet level: 10 s RMS ridden 75 % of the way to the mean, within -12 .. +18 dB; then the whole bed to the target"""
    h = SR // 10; m = len(x) // h; e = np.array([rms(x[i * h:(i + 1) * h]) for i in range(m)]) ** 2; e = dB(np.sqrt(uniform_filter1d(e, 100, mode="nearest"))); ref = np.median(e); g = np.clip(.75 * (ref - e), -12, 18)
    g = uniform_filter1d(g, 40, mode="nearest"); y = x * db(np.interp(np.arange(len(x)), np.arange(m) * h + h / 2, g)).astype(np.float32)[:, None]; return y * db(target - dB(rms(y)))
mu = np.zeros((n, 2), np.float32); used = []; XF = 4.0; Tn = f1 / 30; cached = {}
if a.stand_in or track(L["E"]["beds"][0]["track"]) is None:
    m = S.load(f"{S.K}/assets/media/music.wav")[i0:]; mu = S.fit(ride(m), n); used = ["STAND-IN: the locked music bed"]; print("NOTE: stand-in music (no Epidemic files)")
else:
    B = L["E"]["beds"]
    for j, b in enumerate(B):
        s = ED.tm(b["from"]); e = L["n"] / 30 if b["to"] == "end" else ED.tm(b["to"]); XI = b.get("xf", XF); XO = B[j + 1].get("xf", XF) if j + 1 < len(B) else 0; lo = s - (XI / 2 if j else 0); hi = e + XO / 2
        if hi <= T0 or lo >= Tn: continue
        if b["track"] not in cached:
            x = track(b["track"])
            if x is None: raise SystemExit(f"{os.path.basename(ES)}: no file for the bed {b['track']!r}")
            cached[b["track"]] = ride(x)
        x = cached[b["track"]]; off = len(x) / SR - (hi - lo) if b["in"] == "align_end" else b["in"]; m = int(round((hi - lo) * SR)); o = int(round(off * SR)); y = np.zeros((m, 2), np.float32); q = x[max(0, o):max(0, o) + m - max(0, -o)]; y[max(0, -o):max(0, -o) + len(q)] = q
        t = np.arange(m) / SR; w = np.ones(m, np.float32); fi = XI if j else b.get("fade_in", 1.5); w *= np.sin(np.clip(t / fi, 0, 1) * np.pi / 2)
        if j + 1 < len(B): w *= np.cos(np.clip((t - (m / SR - XO)) / XO, 0, 1) * np.pi / 2)
        else: EF = L["E"].get("end_fade", 3.5); w *= np.sin(np.clip((m / SR - t) / EF, 0, 1) * np.pi / 2) ** 2          # the bed plays to the last frame (gate K1: no hole up to 2 s before the end)
        p = int(round((lo - T0) * SR)); y *= w[:, None]; u0, u1 = max(0, p), min(n, p + m); mu[u0:u1] += y[u0 - p:u1 - p]; used.append(f"{b['track']} {max(lo, T0):.0f}-{min(hi, Tn):.0f} s"); short = o + m - len(x)
        if short > 3 * SR: print(f"WARNING bed {b['track']} ends {short / SR:.1f} s before its section does")
mu *= (db(2.0 * gap) * (1 - (1 - db(-4)) * env))[:, None]                                              # 4 dB down under the voice, 2 dB up in the chapter gaps
# no holes: where the bed itself falls quiet (a rest, a dying tail) it is lifted to within 4 dB of its usual level, by at most 22 dB, slowly
_h = SR // 10; _m = n // _h; _e = np.array([rms(mu[i * _h:(i + 1) * _h]) for i in range(_m)]) ** 2; _d = dB(np.sqrt(uniform_filter1d(_e, 15, mode="nearest"))); _ref = np.median(_d); _g = np.clip(_ref - 4 - _d, 0, 22)
_t = T0 + np.arange(_m) * .1; _g[(_t < 1.5) | (_t > L["n"] / 30 - 2.2)] = 0; _g = uniform_filter1d(maximum_filter1d(_g, 9), 13, mode="nearest"); mu *= db(np.interp(np.arange(n), np.arange(_m) * _h + _h / 2, _g)).astype(np.float32)[:, None]
# short rests of the music (0.25 to 2 s, e.g. the whole band stops for a beat) are filled with the bed's own echo: gate K1 heard three of them as holes when the voice paused there too
def echo_rests(mu, only=None):
    from scipy.signal import fftconvolve
    h = SR // 50; m = n // h; e = dB(np.sqrt((mu[:m * h].reshape(m, -1) ** 2).mean(1)) + 1e-9); ref = np.median(e); i = 100; done = []; dp = 13 if only is None else 7; rg = np.random.default_rng(7); L_ = int(2.2 * SR)
    ir = (rg.standard_normal((L_, 2)) * np.exp(-np.arange(L_) / SR * 2.6)[:, None]).astype(np.float32); ir[:int(.02 * SR)] = 0
    while i < m - 200:
        if e[i] >= ref - dp: i += 1; continue
        j = i
        while j < m - 200 and e[j] < ref - dp: j += 1
        if (12 if only is None else 5) <= j - i <= 100 and (only is not None or env[i * h:j * h].mean() < .5) and (only is None or any(i / 50 - .6 <= t - T0 <= j / 50 + .6 for t in only)):          # only where the voice pauses too: every other rest stays as the composer wrote it
            a, b = i * h, j * h; s = max(0, a - 3 * SR); f = int(.12 * SR); q0, q1 = a - f, min(n, b + f); wet = np.stack([fftconvolve(mu[s:q1, c], ir[:, c])[q0 - s:q1 - s] for c in (0, 1)], 1); wet *= db(ref - 3) / rms(wet[f:-f])
            w = np.ones(q1 - q0); w[:f] = np.sin(np.linspace(0, np.pi / 2, f)) ** 2; w[-f:] = np.cos(np.linspace(0, np.pi / 2, f)) ** 2; mu[q0:q1] += (wet * w[:, None]).astype(np.float32); done.append(round(T0 + a / SR, 1))
        i = j
    print(f"rests of the music filled with its own echo: {len(done)} at", done); return mu
if L['E'].get('fill_rests'): mu = echo_rests(mu, L['E']['fill_rests'])          # the rests named in edit.json only (gate K1: music and voice silent together)
if L['E'].get('air'): mu = echo_rests(mu)          # only with the free sounds; the first film's mix has none
MW = SR * 2; mw = np.array([dB(rms(mu[j:j + MW])) for j in range(0, n - MW + 1, SR // 2)])                 # the music stem alone, 2 s windows every 0.5 s
inn = np.array([(T0 + j * .5 >= 2) and (T0 + j * .5 + 2 <= L["n"] / 30 - 4) for j in range(len(mw))]); od = [j for j in np.argsort(mw) if inn[j]]; q5 = []
for j in od:
    if all(abs(j - i) > 8 for i in q5): q5.append(j)
    if len(q5) == 6: break
print("music stem, quietest 2 s windows:", ", ".join(f"{mw[j]:.1f} dB at {T0 + j * .5:.1f} s" for j in q5), f"| median {np.median(mw[inn]):.1f} dB")
# ------------------------------------------------ effects on visible actions
fx = np.zeros((n, 2), np.float32); onset = lambda x: int(np.argmax(np.abs(x).max(1) > .25 * np.abs(x).max()))
def put(x, t, g, on):
    i = int(round((t - T0) * SR)) - on; j = max(0, -i); i = max(0, i); y = x[j:j + max(0, n - i)] * g; fx[i:i + len(y)] += y
tapf = glob.glob(f"{ES}/ES_*Tap On Paper*.wav") + glob.glob(f"{ES}/pin tap.wav"); cf = sorted(glob.glob(f"{ES}/ES_*Card*.wav") + glob.glob(f"{ES}/card place *.wav")); ntap = ncard = 0; gapv = []; nodesk = []
if tapf and cf:
    tap = S.load(tapf[0]); C = [S.load(f) for f in cf]; ev = []
    mute = [(c["f0"], c["f1"]) for c in L["clips"] if not c.get("sounds")]
    for p in L["R0"]:
        if p["kind"] != "desk" or p["miss"] and not ED.land(p): nodesk += [p["id"]] * (p["kind"] == "desk"); continue
        J = ED.land(p)
        if J is None: nodesk.append(p["id"]); continue
        see = lambda t: p["f0"] <= ED.fr(t) < p["f1"] and T0 <= t < Tn and not any(x <= ED.fr(t) < y for x, y in mute)
        ev += [(c["t"] + p["scene_start"], "tap") for c in J["land"] if (c["id"].startswith("pin") or "pin touches" in c["what"]) and see(c["t"] + p["scene_start"])]; ev += [(t + p["scene_start"], "card") for t in J["paper"] if see(t + p["scene_start"])]
    for v in ED.overlays(L["E"]): ev += [(t + v["start"], "card") for t in v["land"]["paper"] if T0 <= t + v["start"] < Tn]          # the page over the battle
    joins = [p["f0"] / 30 for p in L["R"]]; ev = [(t, q) for t, q in ev if q == "tap" or not any(-.05 <= t - j < .15 for j in joins)]          # a paper that is already there when a scene opens does not land: no sound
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
    AC = f"{S.K}/build/air_curves.json"
    if L["E"].get("air"):                                                                                # the wind of dives, rises and swings, opened with the camera's own speed
        import free_sounds_km as FS
        if not os.path.exists(AC): raise SystemExit("no build/air_curves.json: run python3 tools/air_curves_km.py VIDEO first")
        for i, v in enumerate(json.load(open(AC))["air"]):
            if not T0 - 5 <= v["a"] < Tn + 5: continue
            y = FS.air(np.array(v["curve"]), 30, 5 + 11 * i % 150, f"{ES}/storm_arwen.wav") * db(v["db"]); j = int(round((v["a"] - T0) * SR)); q = max(0, -j); j = max(0, j); y = y[q:q + max(0, n - j)]; fx[j:j + len(y)] += y
            print(f"air {v['a']:7.2f}-{v['b']:.2f} s, loudest at {v['a'] + float(np.argmax(v['curve'])) / 30:.2f} s  {v['what']}")
    fx *= (1 - .35 * env)[:, None]
g = np.float32(db(-20) / vr); kit = S.fit(S.load(k["fx"]), n); kit *= g; kit *= (1 - .35 * env)[:, None]                    # the kit cues (zoom sound, ticks)
from scipy.ndimage import maximum_filter1d
w = SR // 20; q = lambda x: np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), w), 0))[::w]; ve = q(vo); vv = maximum_filter1d(ve, 7)      # the word's own level, +-0.15 s
def close(): fe = q(fx + kit); return fe, (fe > vv * db(-6)) & (vv > db(-30)) & (fe > db(-60))
fe, m = close(); before = int(m.sum()); at = np.nonzero(m)[0] * .05 + T0
for _ in range(3):                                                                                                                  # effects stay 6 dB under the word they touch (the guns are not touched)
    if not m.any(): break
    a_ = np.where(m, np.minimum(1, vv * db(-6.7) / np.maximum(fe, 1e-9)), 1); a_ = np.minimum(np.minimum(a_, np.roll(a_, 1)), np.roll(a_, -1)); a_ = np.interp(np.arange(n), np.arange(len(a_)) * w, a_).astype(np.float32)[:, None]; fx *= a_; kit *= a_; fe, m = close()
print("effects closer than 6 dB to a word:", before, "slots of 50 ms before", [round(float(x), 1) for i_, x in enumerate(at) if not i_ or x - at[i_ - 1] > .3][:40], "->", int(m.sum()), "after")
masked = int(m.sum())
sp = env > .25; lv = dB(rms(mu[sp])) - dB(rms(vo[sp])); h = SR * 10; ml = [dB(rms(mu[j:j + h])) for j in range(0, n - h // 2, h)]
DUMP = os.environ.get('DUMP_FX')          # effects + kit cues against the voice, for a level check
if DUMP: np.save(DUMP, np.stack([vo[:, 0], fx.mean(1) + kit.mean(1), fx.mean(1)]))
VO = vo.copy() if "v9_opening" in L["on"] else None; mix = mu; mix += vo; mix += fx; del vo, fx
x = S.fit(S.load(k["vo"]), n); x -= S.fit(S.load(k["vk"]), n); 
_r = [dB(rms(x[int((p["f0"] / 30 - T0) * SR) + 3 * SR:int((p["f1"] / 30 - T0) * SR)])) for p in L["R"] if p["kind"] == "desk" and p["f0"] / 30 >= T0 and p["f1"] / 30 <= Tn and p["f1"] - p["f0"] > 300]
print(f"voice is in the mix once: the locked mix's own copy is taken out of the gun stem (left over in the desk parts, no guns there: {max(_r) if _r else -180:.0f} dB)")
x *= g
GUN_OVER = float(os.environ.get("GUN_OVER", "99"))              # 99 = off, as in the first film (the owner heard glitches: turning shots down in 50 ms steps was one of them). A shot that falls ON a word: at most this many dB louder than that word (critic B, rounds 2 and 3); in the rests between words the guns stay as they are
ge = q(x); gm = (ge > vv * db(GUN_OVER)) & (vv > db(-36)); ga = np.where(gm, vv * db(GUN_OVER) / np.maximum(ge, 1e-9), 1); ga = np.maximum(ga, db(-12)); ga = np.minimum(np.minimum(ga, np.roll(ga, 1)), np.roll(ga, -1))
x *= np.interp(np.arange(n), np.arange(len(ga)) * w, ga).astype(np.float32)[:, None]; print(f"guns over a word turned down in {int(gm.sum())} slots of 50 ms, by up to {-20 * np.log10(ga.min()):.1f} dB")
# a gun's peak that would push the whole film into the last limiter takes the voice down with it (gate A12: 36 dips of 3 to 6 dB): only the gun gives way, for the milliseconds of its peak (5 ms look-ahead, 80 ms back)
from scipy.ndimage import minimum_filter1d; from scipy.signal import lfilter
pre_ = a.out + ".g.wav"; sf.write(pre_, mix + x + kit, SR, subtype="FLOAT"); C_ = db(float(os.environ.get("TP_LIMIT", "-3.0")) - .7 + 14 + S.lufs(pre_)[0]); os.remove(pre_)
r_ = np.abs(mix + kit).max(1); p_ = np.abs(x).max(1); g_ = np.where(r_ + p_ > C_, np.clip((C_ - r_) / np.maximum(p_, 1e-9), .12, 1), 1).astype(np.float32); g_ = minimum_filter1d(g_, int(.010 * SR))
c_ = np.exp(-1 / (.08 * SR)); red = 1 - g_; out_ = np.empty_like(red); y_ = 0.0
for j in range(0, n, SR * 30):          # release: the reduction falls back over 80 ms (peak hold, exponential), block by block
    b_ = red[j:j + SR * 30]; lg = np.maximum.accumulate(np.log(np.maximum(np.r_[y_, b_], 1e-9)) + np.arange(len(b_) + 1) * (1 - 0) / (.08 * SR)) - np.arange(len(b_) + 1) / (.08 * SR); q_ = np.exp(lg)[1:]; out_[j:j + len(b_)] = q_; y_ = float(q_[-1])
g_ = uniform_filter1d(1 - out_, int(.005 * SR)).astype(np.float32); x *= g_[:, None]; print(f"gun peaks held under the limiter: {float((g_ < .9).mean()) * n / SR:.1f} s of the film turned down by more than 1 dB, at most {-20 * np.log10(g_.min()):.1f} dB"); del r_, p_, red, out_, g_
mix += x; del x                                       # the gun stem = the locked mix without its voice, same balance against the voice
mix += kit; del kit
pre = a.out + ".pre.wav"; sf.write(pre, mix, SR, subtype="FLOAT")
if "v9_opening" in L["on"] and T0 == 0:          # the opening's effects stem (opening_v9.py sfx): its levels are peak dBFS against the film at -14 LUFS, so it is laid in under the gain that is still to come
    g9 = db(-14.0 - S.lufs(pre)[0]); st = S.fit(S.load(f"{S.K}/build/v9/fx_stem.wav"), n); mix += st / g9; sf.write(pre, mix, SR, subtype="FLOAT"); sf.write(f"{S.K}/build/v9/voice_stem.wav", VO * g9, SR, subtype="FLOAT"); print(f"V9 opening: effects stem in, voice stem written (gain {dB(g9):+.1f} dB)")
del mix; I, gg, i, p = S.master(pre, a.out); os.remove(pre)
print(f"MIX A ({vn}): {n / SR:.3f} s -> {i:.1f} LUFS, true peak {p:.1f} dBTP | {ntap} taps, {ncard} cards, {k['shots']} flintlock shots | music under the voice {lv:.1f} dB | effects closer than 6 dB to a word: {masked} of {len(ve)} slots")
print("beds:", "; ".join(used)); nodesk and print("no land.json yet (no taps / cards) for:", ", ".join(nodesk)); print("wrote", os.path.relpath(a.out, S.K))
print("music level per 10 s (dB):", " ".join(f"{x:.0f}" for x in ml))
