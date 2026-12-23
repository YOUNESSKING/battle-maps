"""V8 sound: the free mix (voice A + the test bed + a card / tap sound on each VISIBLE landing) up to the battle, V1's locked film mix
(musket sounds) for 19.3 - 77.3 s, the free mix again after the rise. The landings that get a sound before the battle: the three orbit
title lines (1.02 / 2.28 / 5.24 s), the card at 6.78 s, the pin on Kings Mountain (15.80 s). V1's mix is not used before 19.0 s: its dive
and first volleys sit at V1's old times and would be sounds with nothing on screen. Both mixes carry the same narration at the same time,
so a 0.6 - 1 s linear crossfade leaves the voice untouched. -14 LUFS, limiter. Measured, not heard.
usage (from kingsmountain_test/): python3 tools/mix_v8_km.py -> build/v8_audio.wav"""
import json, subprocess, re, os, numpy as np, soundfile as sf
SR = 48000; DUR = 121.5; n = int(DUR * SR)
L = json.load(open("v5/land.json"))
land = [c for c in L["land"] if c["t"] > 77] + [{"id": "pin-kings-mountain", "t": 15.80, "frame": 474, "what": "the 3D pin touches the sheet"}]
paper = [1.02, 2.28, 5.24, 6.78] + [t for t in L["paper"] if t > 77]
json.dump({"land": land, "paper": paper, "shots": []}, open("build/v8_land_sound.json", "w"), indent=1)
subprocess.run(["python3", "tools/mix_free_km.py", "build/v8_land_sound.json", "build/v8_free.wav"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/KingsMountain_V1_ours.mp4", "-vn", "-ar", str(SR), "-ac", "2", "build/v8_v1a.wav"], check=True)
def rd(f):
    a, sr = sf.read(f, always_2d=True); assert sr == SR; a = a.astype(np.float32); return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
fr, v1 = rd("build/v8_free.wav"), rd("build/v8_v1a.wav")
t = np.arange(n) / SR; w = np.clip((t - 19.0) / 0.6, 0, 1) * np.clip((78.0 - t) / 1.0, 0, 1)     # weight of the V1 mix: in 19.0-19.6, out 77.0-78.0
sf.write("build/v8_pre.wav", fr * (1 - w)[:, None] + v1 * w[:, None], SR)
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
I, P = lufs("build/v8_pre.wav"); g = -14.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/v8_pre.wav", "-af", f"volume={g:.2f}dB,alimiter=limit={10**(-2.0/20):.4f}:attack=2:release=60:level=disabled", "-ar", str(SR), "build/v8_audio.wav"], check=True)
I2, P2 = lufs("build/v8_audio.wav"); [os.remove(f) for f in ("build/v8_pre.wav", "build/v8_v1a.wav")]
print(f"V8 audio: pre {I:.1f} LUFS, gain {g:+.2f} dB -> {I2:.1f} LUFS, true peak {P2:.1f} dBTP")
