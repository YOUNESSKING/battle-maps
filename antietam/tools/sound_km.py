"""Shared sound helpers of mix_a_km.py / mix_b_km.py: the film window, the voice, the Style W shot logs, and THE LOCKED FILM MIX
(tools/make_film_audio.py, run unchanged; only its scene windows, its voice file and a copy of its stems are given from build/edit.json)."""
import glob, hashlib, html, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import edit_km as ED
K, SR = ED.K, 48000; W = f"{K}/build/audio"; os.makedirs(W, exist_ok=True); db = lambda x: 10 ** (x / 20)
CHROME = glob.glob("/root/.cache/hyperframes/chrome/chrome-headless-shell/*/chrome-headless-shell-linux64/chrome-headless-shell")
def window(L, a, b): f0 = ED.fr(a or 0); f1 = min(L["n"], ED.fr(b)) if b else L["n"]; return f0, f1
def voice_file(which="auto"):
    """voice A when its conversion is finished (same length as the plain voice), else the plain voice"""
    p, A = f"{K}/audio/voice.wav", f"{K}/audio/voice_A.wav"; n = sf.info(p).duration
    if which != "plain" and os.path.exists(A):
        d = sf.info(A).duration
        if abs(d - n) < .1 and not os.path.isdir(A + ".parts"): return A, "voice A"
        if abs(d - n) < .1: return A, "voice A"
        print(f"WARNING voice_A.wav is {d:.2f} s, the plain voice {n:.2f} s: not used")
    if which == "A": raise SystemExit("audio/voice_A.wav is not there yet")
    return p, "PLAIN voice (voice A not finished)"
def load(f, ch=2):
    a, sr = sf.read(f, always_2d=True, dtype="float32")
    if sr != SR:
        from scipy.signal import resample_poly; from math import gcd; g = gcd(SR, sr); a = resample_poly(a, SR // g, sr // g, axis=0).astype(np.float32)
    return np.repeat(a[:, :1], 2, 1) if a.shape[1] == 1 else a[:, :2]
def fit(a, n): return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
def master(pre, out, tp=-1.5):
    """static gain to -14 LUFS + the 4x oversampled true-peak limiter (as geronimo/tools/tp_limit_ge.sh); two passes for the level"""
    I, _ = lufs(pre); g = -14.0 - I
    for _ in range(3):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", f"volume={g:.3f}dB,aresample=192000,alimiter=limit={db(float(os.environ.get("TP_LIMIT", tp - 1.0))):.4f}:attack=1:release=80:level=false,aresample={SR}", "-c:a", "pcm_s16le", "-ar", str(SR), out], check=True)
        i, p = lufs(out)
        if abs(i + 14) <= .1: break
        g += -14 - i
    return I, g, i, p
def shots(p):
    d = ED.scene_dir(p); return tuple(ED.logged(p, d, lambda: _shots(p))) if d else None
def _shots(p):
    """the muzzle flashes / kit cues a Style W piece logs: (abs start of its scene, cues, shots) from its built page, cached"""
    d = ED.scene_dir(p)
    if not d: return None
    f = f"{d}/index.html"; c = f"{W}/shots_{os.path.basename(d)}.json"; sig = f"{f}|{os.path.getsize(f)}|{os.path.getmtime(f)}"
    if os.path.exists(c) and (q := json.load(open(c)))["sig"] == sig: return q["t0"], q["sfx"], q["shots"]
    dom = subprocess.run([CHROME[0], "--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=4000", "--dump-dom", "file://" + f], capture_output=True, text=True, timeout=300).stdout
    g = lambda a: json.loads(html.unescape(m.group(1))) if (m := re.search(r'<html[^>]*' + a + r'="([^"]*)"', dom)) else []
    tjs = open(f"{d}/timing.js").read(); st = json.loads(tjs[tjs.index("=") + 1:].strip().rstrip(";")); q = dict(sig=sig, t0=st["abs_start"], sfx=g("data-sfx"), shots=g("data-shots")); json.dump(q, open(c, "w")); return q["t0"], q["sfx"], q["shots"]
def locked(L, f0, f1, vf):
    """run the locked film mix over film frames f0..f1 -> (mix.wav, guns stem, kit-cue stem, voice stem), cached by its inputs"""
    a, b = f0 / 30, f1 / 30; segs, cache, miss = [], {}, []
    for p in L["R"]:
        x, y = max(a, p["f0"] / 30), min(b, p["f1"] / 30)
        if y <= x: continue
        cue = [["whoosh", p["whoosh"]]] if p.get("whoosh") and x <= p["whoosh"] < y else []; nm = f"{p['i']:02d}_{p['id']}"
        if p["kind"] == "stylew":
            s = shots(p)
            if s is None: miss.append(p["id"]); s = (x, [], [])
            segs.append((x, y, nm)); cache[nm] = (s[0], s[1] + [[k_, t - s[0]] for k_, t in cue], s[2], [])
        elif segs and segs[-1][2].startswith("plain") and y - segs[-1][0] <= 90: segs[-1] = (segs[-1][0], y, segs[-1][2]); cache[segs[-1][2]][1].extend(cue)
        else:                                                      # voice + music only: in steps of <= 60 s (memory; the windows are contiguous, nothing changes in the sound)
            m = max(1, int(np.ceil((y - x) / 60))); e = [x + (y - x) * i / m for i in range(m + 1)]
            for i in range(m): segs.append((e[i], e[i + 1], f"plain{nm}_{i}")); cache[f"plain{nm}_{i}"] = (0.0, [c for c in cue if e[i] <= c[1] < e[i + 1]], [], [])
    src = open(f"{K}/tools/make_film_audio.py").read(); mus = f"{K}/assets/media/music.wav"; tail = L["E"].get("tail", 16)
    tl = max(ED.T["duration"] + tail, 1); bed = f"{ED.T['duration']}|{tail}"; mk = f"{W}/music_bed.key"
    if not (os.path.exists(mus) and os.path.exists(mk) and open(mk).read() == bed):
        subprocess.run([sys.executable, "tools/make_music_bed.py"], cwd=K, env={**os.environ, "TAIL": str(tail)}, check=True); open(mk, "w").write(bed)
    vp = f"{W}/voice_film_{'A' if vf.endswith('voice_A.wav') else 'plain'}.wav"; n = int(L["n"] / 30 * SR) + 4 * SR
    if not (os.path.exists(vp) and os.path.getmtime(vp) > os.path.getmtime(vf) and abs(sf.info(vp).frames - n) < SR): sf.write(vp, fit(load(vf), n), SR)
    k = hashlib.md5(json.dumps([src, segs, cache, vp, os.path.getmtime(vf), bed]).encode()).hexdigest()[:12]; o = f"{W}/locked_{k}"
    if miss: print("no built Style W scene (no shots) for:", ", ".join(miss))
    if not os.path.exists(o + "_ok"):
        def sub(s, x, y): assert s.count(x) == 1, f"make_film_audio.py changed: {x!r}"; return s.replace(x, y)
        s = sub(src, '\nVOICE_F = ', '\nSEGS = KM["segs"]\nVOICE_F = KM["voice"] or '); s = sub(s, "\nscene_cache = {}\n", '\nscene_cache = dict(KM["cache"])\n')
        s = sub(s, '\nfor nm in ("vo", "mu", "fx", "vk", "mix"): os.remove(f"{tmp}{nm}.wav")', '\nfor nm in ("vo", "fx", "vk"): os.replace(f"{tmp}{nm}.wav", KM["o"] + f"_{nm}.wav")\nfor nm in ("mu", "mix"): os.remove(f"{tmp}{nm}.wav")')
        s = sub(s, "    parts.append((vv, mu[:nr], ff, vk[:nr]))", "    parts.append(tuple(KM_disk(x) for x in (vv, mu[:nr], ff, vk[:nr])))")        # stems wait on the disk, not in memory
        s = "import numpy as _n\ndef KM_disk(x, c=[0]): c[0] += 1; f = KM['o'] + f'_p{c[0]}.npy'; _n.save(f, _n.asarray(x, _n.float32)); return _n.load(f, mmap_mode='r')\n" + s
        r = f"{o}_run.py"; open(r, "w").write("import json, sys; KM = json.load(open(sys.argv[2])); KM['segs'] = [tuple(x) for x in KM['segs']]; KM['cache'] = {k: tuple(v) for k, v in KM['cache'].items()}\n" + s.replace('__file__', repr(f"{K}/tools/make_film_audio.py")))
        json.dump(dict(segs=segs, cache=cache, voice=vp, o=o), open(o + "_in.json", "w"))
        with open(o + ".log", "w") as lg:
            if subprocess.run(["nice", "-n", "10", sys.executable, r, o + "_mix.wav", o + "_in.json"], stdout=lg, stderr=subprocess.STDOUT, cwd=K, env={**os.environ, "PYTHONPATH": f"{K}/tools"}).returncode: raise SystemExit("the locked mix failed:\n" + open(o + ".log").read()[-1500:])
        [os.remove(x) for x in glob.glob(o + "_p*.npy")]; open(o + "_ok", "w").write("1")
    return dict(o=o, mix=o + "_mix.wav", vo=o + "_vo.wav", vk=o + "_vk.wav", fx=o + "_fx.wav", shots=sum(len([1 for t, *_ in cache[s[2]][2] if s[0] <= t + cache[s[2]][0] < s[1]]) for s in segs))
