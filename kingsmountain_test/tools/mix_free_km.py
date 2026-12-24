"""V3 / V4 free-style sound mix (our own tool): voice A + an Epidemic Sound bed + a few effects on visible actions, -14 LUFS.
usage (from kingsmountain_test/): python3 tools/mix_free_km.py v3/land.json build/v3_audio.wav
Effects (few and exact, each one has a cause on screen): a tap where a pin touches the paper, a card set down where a paper slip lands
(two takes, rotated), our Jackson flintlock shots (ajackson/sound/shots_flint) on each drawn muzzle flash. Each transient is placed one
frame after its picture. The bed's own ending is lined up with the film's end. Measured, not heard."""
import json, sys, glob, subprocess, re, os
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
R = "/home/user/battle-maps"; M = f"{R}/kingsmountain_test"; SR = 48000; DUR = 121.5; F = 1 / 30
land, out = sys.argv[1], sys.argv[2]
L = json.load(open(land))
def rd(f, mono=False):
    a, sr = sf.read(f, always_2d=True); a = a.astype(np.float32)
    if sr != SR: a = resample_poly(a, SR, sr, axis=0).astype(np.float32)
    if a.shape[1] == 1: a = np.repeat(a, 2, 1)
    return a
def db(x): return 10 ** (x / 20)
def rms(a): return float(np.sqrt((a ** 2).mean()) + 1e-9)
def onset(a):  # first sample over 25 % of the peak
    m = np.abs(a).max(1); return int(np.argmax(m > 0.25 * m.max()))
n = int(DUR * SR); mix = np.zeros((n, 2), np.float32)
def put(buf, a, t, g=1.0, pan=0.0):
    i = int(round(t * SR)) - onset(a); j0 = max(0, -i); i = max(0, i); a = a[j0:j0 + n - i] * g
    a = a * np.array([min(1, 1 - pan), min(1, 1 + pan)], np.float32); buf[i:i + len(a)] += a
vo = rd(f"{M}/audio/voice_owner.wav"); vo = np.pad(vo, ((0, max(0, n - len(vo))), (0, 0)))[:n]
voiced = np.abs(vo).max(1) > 0.02; vr = rms(vo[voiced]); vo *= db(-20) / vr          # voice at -20 dB RMS (voiced parts)
# music bed: the track's own ending on the film's end
mu = rd(glob.glob(f"{M}/v3/sound/ES_Down to Seconds*.wav")[0]); off = len(mu) - int((DUR + 1.2) * SR); mu = mu[off:off + n]
mu = np.pad(mu, ((0, n - len(mu)), (0, 0))); mu *= db(-37) / rms(mu[SR * 5:SR * 60])
fi = np.clip(np.arange(n) / (1.5 * SR), 0, 1)[:, None]; mu *= fi
env = np.convolve(voiced.astype(np.float32), np.ones(int(0.35 * SR), np.float32) / int(0.35 * SR), "same")   # duck 4 dB under the voice
mu *= (1 - (1 - db(-4)) * env)[:, None]
mu[int(118.4 * SR):] *= db(3)                                                         # the bed opens under the chapter card
fx = np.zeros((n, 2), np.float32)
tap = rd(glob.glob(f"{M}/v3/sound/ES_Tap On Paper*.wav")[0]); cards = [rd(f) for f in sorted(glob.glob(f"{M}/v3/sound/ES_*Card*.wav"))]
for c in L["land"]:
    if c["id"].startswith("pin-") or c["id"] == "130-left": put(fx, tap, c["t"] + F, db(-11) / np.abs(tap).max())
for k, t in enumerate(sorted(set(L["paper"]))): c = cards[k % len(cards)]; put(fx, c, t + F, db(-17) / np.abs(c).max())
shots = [rd(f) for f in sorted(glob.glob(f"{R}/ajackson/sound/shots_flint/enf*.flac"))]
rng = np.random.default_rng(5)
for k, t in enumerate(sorted(L["shots"])): s = shots[int(rng.integers(len(shots)))]; put(fx, s[:int(1.6 * SR)] * np.linspace(1, 0, min(len(s), int(1.6 * SR)))[:, None] ** 2, t + F, db(-13) / np.abs(s).max() * (0.8 + 0.4 * rng.random()), pan=float(rng.uniform(-0.35, 0.35)))
fx *= (1 - 0.35 * env)[:, None]
mix = vo + mu + fx
tmp = out + ".pre.wav"; sf.write(tmp, mix, SR)
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
I, P = lufs(tmp); g = -14.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"volume={g:.2f}dB,alimiter=limit={db(-2.0):.4f}:attack=2:release=60:level=disabled", "-ar", str(SR), out], check=True)
I2, P2 = lufs(out); os.remove(tmp)
sf.write(os.path.splitext(out)[0] + ".voice.wav", vo * db(g), SR)
sf.write(os.path.splitext(out)[0] + ".music.wav", mu * db(g), SR)   # the bed alone at its level in this mix (V9: it carries on under the battle)   # the voice alone at its level in this mix (for tools/check_v9_lock.py: effects against the voice)
print(f"pre {I:.1f} LUFS -> gain {g:+.1f} dB -> {I2:.1f} LUFS, true peak {P2:.1f} dBTP | voice {20*np.log10(rms(vo[voiced])):.1f} music {20*np.log10(rms(mu)):.1f} fx-peak {20*np.log10(np.abs(fx).max()+1e-9):.1f} dB (pre-gain) | {len(L['shots'])} shots, {len(set(L['paper']))} paper, taps")
