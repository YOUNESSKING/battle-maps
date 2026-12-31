"""Keeps the opening's effects under the voice (LOCK.md 5, gate A11): where the stem is less than 7 dB under a spoken word in the speech band, only its part above 110 Hz is turned
down under that word (30 ms ramps). The low body of a hit, the levels and the timing of every cue stay. In place: build/v9/fx_stem.wav (or the stem of the given spec).
usage: python3 tools/v9_stemduck_km.py [build/v9_spec.json]"""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sp = json.load(open(sys.argv[1] if len(sys.argv) > 1 else f"{K}/build/v9_spec.json")); S = sp["sfx"]; SR = 48000
fx, _ = sf.read(f"{K}/{S['stem']}", dtype="float32", always_2d=True); vp = f"{K}/{S['voice_stem']}"
if not os.path.exists(vp): sys.exit("no voice stem yet: tools/mix_a_km.py writes it; run this again after the first mix")
v = sf.read(vp, dtype="float32", always_2d=True)[0][:len(fx)]; v = np.pad(v, ((0, len(fx) - len(v)), (0, 0)))
low = sosfiltfilt(butter(4, float(os.environ.get("LOW_HZ", "170")), fs=SR, output="sos"), fx, axis=0).astype(np.float32); hi = fx - low; g = np.ones(len(fx), np.float32)
band = lambda x: sosfilt(np.vstack([butter(2, 300, "high", fs=SR, output="sos"), butter(2, 4000, fs=SR, output="sos")]), x.mean(1)); bv = band(v); db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); W = [w for p in json.load(open(f"{K}/{sp['word_times']}"))["paragraphs"] for w in p["words"] if w["start"] < 20]; low_set = {}
NEED = float(os.environ.get("DUCK_DB", "10.2"))   # 10.2 and 170 Hz are this film's values (Kings Mountain 7 and 110): the gate's ffmpeg reads a stereo stem 3 dB above this script's mean of the two channels
for _ in range(12):
    bs = band(low + hi * g[:, None]); n = 0
    for w in W:
        a, b = int(w["start"] * SR), int(max(w["end"], w["start"] + .08) * SR); d = db(bv[a:b]) - db(bs[a:b])
        if db(bv[a:b]) > -60 and d < NEED:
            n += 1; r = int(.03 * SR); m = np.ones(len(fx), np.float32); k = 10 ** (-(NEED + .4 - d) / 20); a0, b0 = max(0, a - r), min(len(fx), b + r); m[a:b] = k; m[a0:a] = np.linspace(1, k, a - a0); m[b:b0] = np.linspace(k, 1, b0 - b); g *= m; low_set[f"{w['w']} {w['start']:.2f}"] = float(20 * np.log10(g[(a + b) // 2]))
    if not n: break
sf.write(f"{K}/{S['stem']}", low + hi * g[:, None], SR); print("effects above 110 Hz turned down under:", {k: round(x, 1) for k, x in low_set.items()}, "| left:", n)
