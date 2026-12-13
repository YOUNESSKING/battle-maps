"""FTRAILER test: edit + mix the ~70 s Frontlines-trailer techniques test from the Stuart scenes.
Picture: m3b (wide map) | HARD CUT to the tight Stuart portrait | m3c (to "a single gun.") | SILENT BLACK CARD | m3d from the charges,
with Julius Howell's 1947 recording subtitled over the map. Sound: the locked film stems (tools/make_film_audio_ft.py STEMS=build/stems:
voice A + gun/musket stems + kit cues, unchanged) + the NEW layers under test: wind / horses / distant-cannon beds under the narration and a
music cue that builds and cuts to total silence at the card. Static gain to -14 LUFS + limiter -2.2 dBFS (the locked film chain).
usage (from ftrailer/): python3 tools/assemble_ft.py   -> build/ftrailer_test.mp4 (+ build/ftrailer_test_540p.mp4)"""
import json, os, re, subprocess
import numpy as np, soundfile as sf
SR = 48000; B = "build"; EP = "/home/user/battle-maps/library/epidemic"
db = lambda x: 10 ** (x / 20)

# ---- the edit: (src start, src end) on the voice timeline -> test time; picture source per segment
A = (0.00, 24.47); Bp = (24.47, 28.17); C = (28.17, 51.55); DCARD = 3.60; E = (82.40, 96.91); VOICE_BACK = 93.65   # m3-6 "When it was over"
tA, tB, tC = 0.0, A[1], Bp[1]; tD = tC + (C[1] - C[0]); tE = tD + DCARD; TOT = tE + (E[1] - E[0])
H0, HDUR = 434.55, 9.70; tH = tE + 1.55                      # Howell excerpt (his recording s) placed at E + 1.55 s
print(f"A 0-{tB:.2f} | B portrait {tB:.2f}-{tC:.2f} | C {tC:.2f}-{tD:.2f} | D card {tD:.2f}-{tE:.2f} | E {tE:.2f}-{TOT:.2f} | Howell {tH:.2f}")

def rd(path, start=0.0, dur=None, af=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{start:.3f}"] + (["-t", f"{dur:.3f}"] if dur else []) + ["-i", path]
    cmd += (["-af", af] if af else []) + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()

N = int(round(TOT * SR)) + 1
def lay(buf, x, t):
    i = int(round(t * SR)); m = min(len(x), len(buf) - i); buf[i:i + m] += x[:m]
def env(points):   # piecewise-linear gain in dB: [(t, dB), ...] -> per-sample linear gain
    t = np.arange(N) / SR; ts, ds = zip(*points); return db(np.interp(t, ts, ds)).astype(np.float32)[:, None]
def fade(x, a=0.03, b=0.03):
    n = len(x); g = np.ones(n, np.float32); ia, ib = int(a * SR), int(b * SR)
    if ia: g[:ia] = np.linspace(0, 1, ia)
    if ib: g[-ib:] = np.linspace(1, 0, ib)
    return x * g[:, None]

# ---- locked stems on the voice timeline
st = {k: rd(f"{B}/stems/{k}.wav") for k in ("vo", "fx", "vk")}
gun = st["vo"] - st["vk"]                                     # gun + musket stems + the 3D films' battle bed (as the locked film mix)
cut = lambda x, a, b: x[int(round(a * SR)):int(round(b * SR))]
voice = np.zeros((N, 2), np.float32); guns = np.zeros_like(voice); kit = np.zeros_like(voice)
for (a, b), t in ((A, tA), (Bp, tB), (C, tC)): lay(voice, fade(cut(st["vk"], a, b), 0.005, 0.02), t)
lay(voice, fade(cut(st["vk"], VOICE_BACK, E[1]), 0.02, 0.2), tE + (VOICE_BACK - E[0]))   # E: narration muted until "When it was over"
for (a, b), t in ((A, tA), (C, tC), (E, tE)):                  # B (portrait) has no battle sound: the scale change is also a sound change
    lay(guns, fade(cut(gun, a, b), 0.01, 0.02), t); lay(kit, fade(cut(st["fx"], a, b), 0.01, 0.02), t)
how = rd(f"{B}/el/howell.wav"); how = how[:int(HDUR * SR)]
_r = lambda x: 10 * np.log10(np.mean(x ** 2) + 1e-12)
how *= db(_r(cut(st["vk"], 0, 24)) - _r(how) - 1.0)            # RMS-matched to the narrator (1 dB under)
howell = np.zeros_like(voice); lay(howell, fade(how, 0.04, 0.08), tH)

# ---- NEW beds (Epidemic Sound, subscription licence; library/epidemic/CATALOG.md): wind, horses, distant cannon
def bed(fn, src0, af, points):
    x = rd(f"{EP}/sfx/{fn}", src0, TOT + 1, af); x *= db(-10 * np.log10(np.mean(x ** 2) + 1e-12))   # normalised to 0 dB RMS: the points are absolute RMS dBFS
    x = np.pad(x, ((0, max(0, N - len(x))), (0, 0)))[:N]; return x * env(points)
def gated(points):   # every bed is cut to digital zero over the black card (total silence), back on hard at E
    p = [q for q in points if q[0] < tD] + [(tD - 0.02, [q for q in points if q[0] < tD][-1][1]), (tD, -120), (tE - 0.001, -120)] + [q for q in points if q[0] >= tE]
    return p
wind = bed("wind_plains02.wav", 20, "highpass=f=90,lowpass=f=5000",
           gated([(0, -70), (1.2, -38), (tB - 0.01, -38), (tB, -32), (tC - 0.01, -32), (tC, -38), (tD - 0.2, -38), (tE, -38), (TOT - 1.5, -38), (TOT, -70)]))
horse = bed("horse_trot_gravel02.wav", 3, "lowpass=f=3500",
            gated([(0, -70), (0.8, -36), (11, -36), (14, -70), (tE, -70), (tE + 0.4, -34), (TOT - 3.5, -34), (TOT - 1.0, -70), (TOT, -70)]))
guns_far = bed("ambience_naval_bombardment_cannons.wav", 40, "lowpass=f=650,highpass=f=35",
               gated([(0, -70), (tC - 0.01, -70), (tC, -40), (tD - 0.3, -35), (tE, -70), (tE + 0.3, -36), (TOT - 2, -37), (TOT, -70)]))
beds = wind + horse + guns_far

# ---- NEW music: "Cutting the Line" (Hampus Naeselius, Epidemic Sound) 1:48.40-2:39.95 builds under A-C; HARD CUT (5 ms) to silence at the card
MU0 = 108.40
mus = rd(f"{EP}/music/cutting_the_line__hampus_naeselius.mp3", MU0, tD + 0.2); mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
t = np.arange(N) / SR; g = db(-23 + 7 * np.clip(t / tD, 0, 1) ** 1.6).astype(np.float32)   # extra rise on top of the track's own build
g[t >= tD] = 0; k = int(0.005 * SR); i = int(tD * SR); g[i - k:i] *= np.linspace(1, 0, k)
g[:int(2 * SR)] *= np.linspace(0, 1, int(2 * SR)); mus *= g[:, None]

# ---- mix: music + beds ducked under narrator AND Howell; kit cues ducked (locked ratio 2); guns as in the locked film mix
key = voice + howell
def duck(x, ratio, thr=0.03, att=0.02, rel=0.4):   # simple RMS sidechain compressor keyed by the speech
    w = int(0.05 * SR); e = np.sqrt(np.convolve((key ** 2).mean(1), np.ones(w) / w, "same")) + 1e-9
    gr = np.where(e > thr, (thr / e) ** (1 - 1 / ratio), 1.0)
    out = np.empty_like(gr); a1, r1 = np.exp(-64 / (att * SR)), np.exp(-64 / (rel * SR)); y = 1.0   # per 64-sample block
    for j in range(0, len(gr), 64):                        # block-wise smoothing (fast enough in numpy)
        tg = gr[j:j + 64].min(); c = a1 if tg < y else r1; y = c * y + (1 - c) * tg; out[j:j + 64] = y
    return x * out[:, None]
how_dip = env([(0, 0), (tH - 0.3, 0), (tH, -5), (tH + HDUR, -5), (tH + HDUR + 0.4, 0), (TOT, 0)])   # beds + guns a little lower under the old recording
import sys
if "--dbg" in sys.argv:
    for nm, x in (("voice", voice), ("howell", howell), ("guns", guns), ("kit", kit), ("beds", beds), ("bedsD", duck(beds, 3)), ("mus", mus)):
        r = [10*np.log10(np.mean(x[int(t*SR):int((t+1)*SR)]**2)+1e-12) for t in range(50, 69)]
        print(f"{nm:7s}", " ".join(f"{v:4.0f}" for v in r))
    sys.exit()
mix = voice + howell + guns * how_dip + duck(kit, 2) + duck(beds, 3) * how_dip + duck(mus, 4)
mix[int(tD * SR):int(tE * SR)] = 0.0                        # TOTAL silence over the black card
sf.write(f"{B}/ft_mix_raw.wav", mix, SR, subtype="FLOAT")

def ilufs(fn):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", fn, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
gn = -14.0 - ilufs(f"{B}/ft_mix_raw.wav")
for _ in range(3):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{B}/ft_mix_raw.wav", "-af", f"volume={gn:.2f}dB,alimiter=limit={db(-2.2):.4f}:attack=1:release=60:level=false",
                    "-c:a", "pcm_s16le", f"{B}/ft_mix.wav"], check=True)
    I = ilufs(f"{B}/ft_mix.wav"); print(f"loudness: gain {gn:+.2f} dB -> {I:.2f} LUFS")
    if abs(I + 14) <= 0.15: break
    gn += -14.0 - I
y, _ = sf.read(f"{B}/ft_mix.wav"); s0, s1 = int((tD + 0.01) * SR), int((tE - 0.01) * SR)
print("card window peak (must be 0):", float(np.abs(y[s0:s1]).max()))

# ---- picture
vf = ("scale=1920:1080,fps=30,setsar=1,format=yuv420p")
ins = ["-i", "renders/m3b.mp4", "-i", f"{B}/el/portrait.mp4", "-i", "renders/m3c.mp4", "-i", f"{B}/el/card.mp4", "-i", "renders/m3d.mp4",
       "-loop", "1", "-i", f"{B}/el/tag.png", "-loop", "1", "-i", f"{B}/el/sub1.png", "-loop", "1", "-i", f"{B}/el/sub2.png"]
e0 = E[0] - 73.80                                              # m3d scene time at E start (m3-6 starts 73.80 on the voice timeline)
s1a, s1b = tH - tE + 0.08, 7.13; s2b = 11.30                   # subtitles in Howell's own timing (E-relative)
fc = [f"[0:v]trim=0:{A[1]:.3f},setpts=PTS-STARTPTS,{vf}[a]",
      f"[1:v]trim=0:{Bp[1] - Bp[0]:.3f},setpts=PTS-STARTPTS,{vf}[b]",
      f"[2:v]trim=0:{C[1] - C[0]:.3f},setpts=PTS-STARTPTS,{vf}[c]",
      f"[3:v]trim=0:{DCARD:.3f},setpts=PTS-STARTPTS,{vf}[d]",
      f"[4:v]trim={e0:.3f}:{e0 + E[1] - E[0]:.3f},setpts=PTS-STARTPTS,{vf}[e0]",
      f"[5:v]format=rgba,trim=0:{TOT:.2f},fade=t=in:st={tH - tE + 0.05:.2f}:d=0.25:alpha=1,fade=t=out:st={tH - tE + 3.3:.2f}:d=0.3:alpha=1[tg]",
      f"[6:v]format=rgba,trim=0:{TOT:.2f},fade=t=in:st={s1a:.2f}:d=0.15:alpha=1,fade=t=out:st={s1b - 0.12:.2f}:d=0.12:alpha=1[s1]",
      f"[7:v]format=rgba,trim=0:{TOT:.2f},fade=t=in:st={s1b:.2f}:d=0.12:alpha=1,fade=t=out:st={s2b:.2f}:d=0.25:alpha=1[s2]",
      f"[e0][tg]overlay=0:0:enable='between(t,{tH - tE:.2f},{tH - tE + 3.7:.2f})'[e1]",
      f"[e1][s1]overlay=0:0:enable='between(t,{s1a - 0.01:.2f},{s1b:.2f})'[e2]",
      f"[e2][s2]overlay=0:0:enable='between(t,{s1b - 0.01:.2f},{s2b + 0.3:.2f})'[e]",
      "[a][b][c][d][e]concat=n=5:v=1:a=0[v]"]
subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-i", f"{B}/ft_mix.wav", "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "8:a",
                "-t", f"{TOT:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                f"{B}/ftrailer_test.mp4"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{B}/ftrailer_test.mp4", "-vf", "scale=960:540", "-c:v", "libx264", "-preset", "slow", "-b:v", "1500k",
                "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", f"{B}/ftrailer_test_540p.mp4"], check=True)
json.dump(dict(A=[tA, tB], B=[tB, tC], C=[tC, tD], D_card=[tD, tE], E=[tE, TOT], howell=[tH, tH + HDUR]), open(f"{B}/ft_edit.json", "w"), indent=1)
print("wrote build/ftrailer_test.mp4", round(TOT, 2), "s")
