"""V5 sound: the free mix (voice A + the test bed + taps / card sounds on the overview's own actions, tools/mix_free_km.py on v5/land.json)
for the overview parts, V1's locked film mix (its dive and musket sounds) for 9.5 - 77.3 s. Both carry the same narration at the same
time, so a 1 s linear crossfade leaves the voice untouched and only swaps the beds. Then -14 LUFS, limiter. Measured, not heard.
usage (from kingsmountain_test/): python3 tools/mix_v5_km.py -> build/v5_audio.wav"""
import subprocess, re, os, numpy as np, soundfile as sf
SR = 48000; DUR = 121.5; n = int(DUR * SR)
subprocess.run(["python3", "tools/mix_free_km.py", "v5/land.json", "build/v5_free.wav"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/KingsMountain_V1_ours.mp4", "-vn", "-ar", str(SR), "-ac", "2", "build/v5_v1a.wav"], check=True)
def rd(f):
    a, sr = sf.read(f, always_2d=True); assert sr == SR; a = a.astype(np.float32); return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
fr, v1 = rd("build/v5_free.wav"), rd("build/v5_v1a.wav")
t = np.arange(n) / SR; w = np.clip((t - 9.2) / 1.0, 0, 1) * np.clip((78.0 - t) / 1.0, 0, 1)     # weight of the V1 mix: in 9.2-10.2, out 77.0-78.0
mix = fr * (1 - w)[:, None] + v1 * w[:, None]; sf.write("build/v5_pre.wav", mix, SR)
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
I, P = lufs("build/v5_pre.wav"); g = -14.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/v5_pre.wav", "-af", f"volume={g:.2f}dB,alimiter=limit={10**(-2.0/20):.4f}:attack=2:release=60:level=disabled", "-ar", str(SR), "build/v5_audio.wav"], check=True)
I2, P2 = lufs("build/v5_audio.wav"); [os.remove(f) for f in ("build/v5_pre.wav", "build/v5_v1a.wav")]
print(f"V5 audio: pre {I:.1f} LUFS, gain {g:+.2f} dB -> {I2:.1f} LUFS, true peak {P2:.1f} dBTP")
