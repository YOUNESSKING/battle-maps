"""V9 sound = V8's mix + real recorded/library sound effects on the opening (owner on V8: "it lacks sound effect at the beginning").
Only 0 - 19.6 s gets new sounds; the battle's locked mix (V1, 19.3 - 77.3 s) and the desk parts after it are untouched.
The effects stem comes from the reusable block (tools/first_light/opening_v9/opening_v9.py sfx, cue list in its kingsmountain.json):
seven Epidemic Sound library effects (assets/es_sfx/, not committed), none synthesized, each placed by its own measured peak.
usage (from kingsmountain_test/): python3 tools/mix_v9_km.py -> build/v9_audio.wav (+ build/v9_fx_stem.wav, v9_lock_manifest.json)"""
import json, subprocess, re, os, numpy as np, soundfile as sf
SR = 48000; DUR = 121.5; n = int(DUR * SR); B = "../tools/first_light/opening_v9"
L = json.load(open("v5/land.json"))
land = [c for c in L["land"] if c["t"] > 77] + [{"id": "pin-kings-mountain", "t": 15.80, "frame": 474, "what": "the 3D pin touches the sheet"}]
paper = [8.04] + [t for t in L["paper"] if t > 77]            # the card (lands on "Americans", 8.04 s); the three title landings carry the hits, not a paper tap
json.dump({"land": land, "paper": paper, "shots": []}, open("build/v9_land_sound.json", "w"), indent=1)
subprocess.run(["python3", "tools/mix_free_km.py", "build/v9_land_sound.json", "build/v9_free.wav"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/KingsMountain_V1_ours.mp4", "-vn", "-ar", str(SR), "-ac", "2", "build/v9_v1a.wav"], check=True)
def load(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
def rd(f): a = load(f); return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
def peak_at(a):                                               # seconds of the loudest 10 ms
    w = SR // 100; e = np.abs(a).max(1)[: len(a) // w * w].reshape(-1, w).max(1); return (int(e.argmax()) + 0.5) * w / SR
subprocess.run(["python3", f"{B}/opening_v9.py", "sfx", f"{B}/kingsmountain.json"], check=True)      # the opening's effects stem + build/v9_fx_stem.cues.json
subprocess.run(["python3", f"{B}/opening_v9.py", "manifest", f"{B}/kingsmountain.json"], check=True)  # v9_lock_manifest.json for tools/check_v9_lock.py
fx = rd("build/v9_fx_stem.wav"); t = np.arange(n) / SR
fr, v1 = rd("build/v9_free.wav"), rd("build/v9_v1a.wav")
# Round 2 (critic B): (1) the voice is in both mixes; the two copies were 1 ms apart and comb-filtered the voice inside both crossfades.
# The battle mix is slid onto the voice AS IT SITS IN THE FREE MIX (lag measured by cross-correlation of the two mixes on 30-40 s), so the two voices add in phase.
# (2) the battle mix carries voice and shots only, so the music stopped at the first join and came back at the second: the free mix's bed
# now carries on under the battle at its own level (my choice, OWNER_DECISIONS 30).
vs, mus = rd("build/v9_free.voice.wav"), rd("build/v9_free.music.wav")
a0, a1 = 30 * SR, 40 * SR; x = v1[a0:a1].mean(1); y = fr[a0:a1].mean(1); K = 600   # against the FREE MIX itself (round 3: its voice sits 95 samples behind the voice stem)
cc = [float(np.dot(x[K + k: len(x) - K + k], y[K: len(y) - K])) for k in range(-K, K + 1)]; lag = int(np.argmax(cc)) - K
v1 = np.roll(v1, -lag, axis=0); print("battle mix slid by %d samples onto the free mix's voice" % -lag)
w = np.clip((t - 19.0) / 0.6, 0, 1) * np.clip((78.0 - t) / 1.0, 0, 1)                             # weight of the V1 mix: in 19.0-19.6, out 77.0-78.0
sf.write("build/v9_pre.wav", fr * (1 - w)[:, None] + (v1 + mus) * w[:, None] + fx, SR)
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
I, P = lufs("build/v9_pre.wav"); g = -14.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/v9_pre.wav", "-af", f"volume={g:.2f}dB,alimiter=limit={10**(-2.0/20):.4f}:attack=2:release=60:level=disabled", "-ar", str(SR), "build/v9_audio.wav"], check=True)
I2, P2 = lufs("build/v9_audio.wav"); [os.remove(f) for f in ("build/v9_pre.wav", "build/v9_v1a.wav")]
print(f"V9 audio: pre {I:.1f} LUFS, gain {g:+.2f} dB -> {I2:.1f} LUFS, true peak {P2:.1f} dBTP")
