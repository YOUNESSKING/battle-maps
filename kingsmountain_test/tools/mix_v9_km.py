"""V9 sound = V8's mix + real recorded/library sound effects on the opening (owner on V8: "it lacks sound effect at the beginning").
Only 0 - 19.6 s gets new sounds; the battle's locked mix (V1, 19.3 - 77.3 s) and the desk parts after it are untouched.
All seven files are Epidemic Sound library effects (assets/es_sfx/, not committed); none is synthesized by our code. Each is placed by
its own measured peak (10 ms envelope), so the hit sits ON the landing frame. Levels are peak dBFS against the film at -14 LUFS.
usage (from kingsmountain_test/): python3 tools/mix_v9_km.py -> build/v9_audio.wav (+ build/v9_sound_list.json)"""
import json, subprocess, re, os, numpy as np, soundfile as sf
SR = 48000; DUR = 121.5; n = int(DUR * SR); D = "assets/es_sfx/"; E = " - Epidemic Sound.wav"
BED, HIT, HIT2, RISE, WIND, WIND2, THUD = (D + "ES_" + x + E for x in (
    "Ambience, Scifi, Space, Dark, Airy Tone, Drone", "Designed, Boom, Cinematic Hit, Low Boom", "Designed, Boom, Cinematic, Deep, Boom, Impact",
    "Designed, Riser, Transition, Whoosh, Fast, Short 02", "Swooshes, Whoosh, Wind Pass By 18", "Swooshes, Whoosh, Wind, Crisp, Cinematic 03",
    "Cloth, Impact, Coat, Childs, Land On Floor 01"))
#        file   film time its PEAK sits on, peak dBFS (pre-gain), what is on screen
PLAN = [(HIT,   1.02, -11, "1780 lands (orbit title)"),
        (HIT2,  2.28, -15, "THE CAROLINAS lands"),
        (HIT2,  5.24, -14, "THE AMERICAN SOUTH lands"),
        (RISE,  6.30, -15, "rise into the dive: the camera drops toward the Carolinas (5.5 - 6.3 s)"),
        (WIND,  6.45, -13, "wind through the cloud, dive 1 (6.0 - 7.0 s)"),
        (THUD,  6.80, -17, "out on our map: soft landing (the card lands 6.78 s)"),
        (WIND2, 18.30, -13, "wind through the cloud, dive 2 onto Kings Mountain (17.5 - 19.3 s)"),
        (THUD,  19.30, -17, "soft landing on the battle map")]
L = json.load(open("v5/land.json"))
land = [c for c in L["land"] if c["t"] > 77] + [{"id": "pin-kings-mountain", "t": 15.80, "frame": 474, "what": "the 3D pin touches the sheet"}]
paper = [6.78] + [t for t in L["paper"] if t > 77]            # the three title landings now carry the hits, not a paper tap
json.dump({"land": land, "paper": paper, "shots": []}, open("build/v9_land_sound.json", "w"), indent=1)
subprocess.run(["python3", "tools/mix_free_km.py", "build/v9_land_sound.json", "build/v9_free.wav"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/KingsMountain_V1_ours.mp4", "-vn", "-ar", str(SR), "-ac", "2", "build/v9_v1a.wav"], check=True)
def load(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
def rd(f): a = load(f); return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
def peak_at(a):                                               # seconds of the loudest 10 ms
    w = SR // 100; e = np.abs(a).max(1)[: len(a) // w * w].reshape(-1, w).max(1); return (int(e.argmax()) + 0.5) * w / SR
fx = np.zeros((n, 2), np.float32); rows = []
bed = load(BED)[int(4 * SR): int(11.2 * SR)]; tt = np.arange(len(bed)) / SR                      # 0 - 7.2 s: the low space bed under the orbit
bed *= (np.clip(tt / 0.4, 0, 1) * np.clip((7.2 - tt) / 1.4, 0, 1))[:, None]; bed *= 10 ** (-27 / 20) / np.abs(bed).max(); fx[: len(bed)] += bed
rows.append({"file": os.path.basename(BED), "from": 0.0, "to": 7.2, "peak_dbfs_pre_gain": -27, "on_screen": "low space bed under the orbit title, fading out through the dive"})
for f, t, db, what in PLAN:
    a = load(f); pk = peak_at(a); a *= 10 ** (db / 20) / np.abs(a).max(); i0 = int(round((t - pk) * SR)); s = max(0, -i0); i0 = max(0, i0)
    a = a[s: s + n - i0]; fade = min(len(a), int(0.25 * SR)); a[-fade:] *= np.linspace(1, 0, fade)[:, None]; fx[i0: i0 + len(a)] += a
    rows.append({"file": os.path.basename(f), "peak_on": t, "starts": round(i0 / SR, 2), "ends": round((i0 + len(a)) / SR, 2), "peak_dbfs_pre_gain": db, "on_screen": what})
t = np.arange(n) / SR; fx *= np.clip((21.5 - t) / 1.0, 0, 1)[:, None]                             # nothing of ours left under the battle's own sounds
json.dump(rows, open("build/v9_sound_list.json", "w"), indent=1)
fr, v1 = rd("build/v9_free.wav"), rd("build/v9_v1a.wav")
w = np.clip((t - 19.0) / 0.6, 0, 1) * np.clip((78.0 - t) / 1.0, 0, 1)                             # weight of the V1 mix: in 19.0-19.6, out 77.0-78.0
sf.write("build/v9_pre.wav", fr * (1 - w)[:, None] + v1 * w[:, None] + fx, SR)
def lufs(f):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
I, P = lufs("build/v9_pre.wav"); g = -14.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/v9_pre.wav", "-af", f"volume={g:.2f}dB,alimiter=limit={10**(-2.0/20):.4f}:attack=2:release=60:level=disabled", "-ar", str(SR), "build/v9_audio.wav"], check=True)
I2, P2 = lufs("build/v9_audio.wav"); [os.remove(f) for f in ("build/v9_pre.wav", "build/v9_v1a.wav")]
for r in rows: print(r)
print(f"V9 audio: pre {I:.1f} LUFS, gain {g:+.2f} dB -> {I2:.1f} LUFS, true peak {P2:.1f} dBTP")
