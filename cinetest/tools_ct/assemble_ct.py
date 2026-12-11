"""Cinetest assembly v2 (+ the four Frontlines-trailer techniques, owner test 2026-12-11):
  1. audio/voice_mix.wav = voice A (voice_owner.wav) + U4 second voice (quote.wav: -5 dB, band-limited, a small room)
  2. audio/music.wav    = "Long Note Two" (the move-3 track of the locked bed), -20 LUFS, silent in the cold open, swells in under the
                          black; T4: BUILDS (+9 dB) from "Jeb Stuart" to the end of the charges, then CUTS DEAD into the first black card
  3. build/film_audio_raw.wav = tools_ct/make_film_audio_ct.py (the locked stuart/r22 mix) + T4 sound under the narration (licensed Epidemic
                          Sound wind, boots, hooves; distant guns = the locked cand5 battle bed already in the mix)
  4. picture: concat c1..c4 + archive overlays; T2: hard cut from the wide map to the tight Stuart portrait (no dissolve, both ends)
  5. T3 silent title cards spliced into the timeline (picture AND sound): "BY EVENING" before "Stuart held the hill." and
     "TWENTY-TWO YEARS LATER" before the adjutant's quote. v2 (owner 2026-12-11: "the cut to black is too cheap"): no bare cut; the last
     frame holds, pushes in and sinks into darkness (desaturated, soft), the sound fades into total silence, the title rises between
     gold hairlines with a small date line, then the darkness dissolves up into the next shot as the sound comes back
usage (from cinetest/): python3 tools_ct/assemble_ct.py   (PIC_ONLY=1 reuses build/film_audio_raw.wav)"""
import json, os, subprocess
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = "/home/user/battle-maps/cinetest"; os.chdir(R)
T = json.load(open("audio/timing.json")); P = {p["tag"].split("|")[0].replace("MAP:", "").strip(): p for p in T["paragraphs"]}
DUR, SR = T["duration"], 48000
run = lambda *a: subprocess.run(list(a), check=True)
def wt(key, phrase):   # word time by character position inside the paragraph (as the kit's at())
    p = P[key]; i = p["text"].index(phrase); return p["start"] + (p["end"] - p["start"]) * i / len(p["text"])
G0 = P["c-5"]["end"] + 0.05            # card A goes in here (hard cut of everything)
R1 = P["c-6"]["start"] - 0.6           # ...and the picture comes back here: 0.6 s of silent map before "Stuart held the hill."
C7E = P["c-7"]["end"] + 0.05           # card B goes in here; after it, hard cut into the quote
CARD = 2.6
B0 = P["c-4"]["start"]                 # the music build starts on "Jeb Stuart"
CARDS = [("BY EVENING", G0, R1), ("TWENTY-TWO YEARS LATER", C7E, C7E)]   # (text, cut out at, come back at) on the old timeline
# ---------------------------------------------------------------- voice
run("ffmpeg", "-v", "error", "-y", "-i", "audio/voice_owner.wav", "-i", "audio/quote.wav", "-filter_complex",
    "[1:a]highpass=f=100,lowpass=f=7500,aecho=0.8:0.5:38:0.14,volume=-1dB[q];[0:a][q]amix=inputs=2:normalize=0,aresample=48000[o]", "-map", "[o]", "audio/voice_mix.wav")
# ---------------------------------------------------------------- music: swell in after the cold open, build, dead cut at G0, back after the line
G1 = P["c-6"]["start"]; C1E = P["c-1"]["end"] + 0.15
env = (f"if(lt(t,{C1E}),0,if(lt(t,{C1E + 1.8}),(t-{C1E})/1.8,1))"
       f"*if(lt(t,{B0}),1,if(lt(t,{G0}),1+1.8*(t-{B0})/{G0 - B0:.3f},if(lt(t,{G0 + 0.55}),2.8*({G0 + 0.55}-t)/0.55,if(lt(t,{G1 + 0.1}),0,if(lt(t,{G1 + 1.6}),(t-{G1 + 0.1})/1.5,1)))))")
run("ffmpeg", "-v", "error", "-y", "-stream_loop", "-1", "-i", "../stuart/assets/media/music_src_long-note-two.mp3", "-af",
    f"aresample=48000,aformat=channel_layouts=stereo,atrim=0:{DUR + 4:.2f},asetpts=PTS-STARTPTS,loudnorm=I=-20:TP=-2:LRA=12,volume='{env}':eval=frame,afade=t=out:st={DUR - 1.2:.2f}:d=1.2",
    "-c:a", "pcm_f32le", "audio/music.wav")
if not os.environ.get("PIC_ONLY"): run("python3", "tools_ct/make_film_audio_ct.py", "build/film_audio_raw.wav")
# ---------------------------------------------------------------- T4 sound under the narration (old timeline)
def load(p, af=""):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-af", f"aresample={SR},aformat=channel_layouts=stereo{',' + af if af else ''}",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
mix, sr0 = sf.read("build/film_audio_raw.wav", dtype="float32", always_2d=True); assert sr0 == SR
N = len(mix); t = np.arange(N) / SR; db = lambda x: 10 ** (x / 20)
def ramp(a, b, fi, fo):   # 0..1 window [a, b] with fades
    return np.clip(np.minimum((t - a) / max(fi, 1e-3), (b - t) / max(fo, 1e-3)), 0, 1)
ES = "assets_ct/sfx_es"
DIST = "lowpass=f=2400,highpass=f=90"           # far away: the top end gone
lay = {"wind": load(f"{ES}/wind.wav", "highpass=f=60"), "boots": load(f"{ES}/boots.wav", DIST + ",aecho=0.7:0.4:60:0.25"),
       "hooves": load(f"{ES}/hooves.wav", DIST + ",aecho=0.7:0.45:70:0.3")}
def place(name, a, b, gain, fi=0.6, fo=0.8, off=0.0, env=None):
    src = lay[name]; i0, n = int(a * SR), int((b - a) * SR); s0 = int(off * SR)
    seg = np.resize(src[s0:], (n, 2)) if n > len(src) - s0 else src[s0:s0 + n]
    w = ramp(a, b, fi, fo)[i0:i0 + n] * (env[i0:i0 + n] if env is not None else 1)
    mix[i0:i0 + n] += seg * (db(gain) * w)[:, None]
    return (name, round(a, 2), round(b, 2), gain)
log = []
# wind: the whole film, quiet; up in the fog; never in the silences (the cuts below take care of the cards)
wenv = np.full(N, 1.0); fog0, fog1 = wt("c-3", "Half past"), wt("c-3", "Out of it")
wenv += 1.0 * ramp(fog0, fog1 + 1.0, 1.5, 1.5)          # +6 dB in the fog
log.append(place("wind", 0.0, DUR, -36, fi=1.2, fo=1.0, env=wenv))
# boots: Lee's march north (the stakes beat)
b = wt("c-2", "Lee's march"); log.append(place("boots", b - 0.3, b + 3.4, -31, fi=0.5, fo=1.0))
h = wt("c-3b", "paraded"); log.append(place("hooves", h - 0.1, wt("c-3b", "Now eleven"), -32, fi=0.7, fo=0.6, off=20.0))
# hooves: the Union column in the cold open, Buford out of the fog, the charges up the slope (building into the dead cut)
h = wt("c-1", "And a column"); log.append(place("hooves", h, P["c-1"]["end"] + 0.1, -30, fi=0.8, fo=0.25, off=2.0))
h = wt("c-3", "Out of it"); log.append(place("hooves", h - 0.2, h + 4.6, -27, fi=0.6, fo=1.2, off=8.0))
h = wt("c-5", "galloped"); cenv = 0.55 + 0.45 * np.clip((t - h) / max(G0 - h, 0.1), 0, 1)
log.append(place("hooves", h - 0.2, G0 + 0.55, -25, fi=0.4, fo=0.55, off=14.0, env=cenv))
# round 3 (critic B): the aftermath under c-6b (the battle bed thinning out, a few distant horses)
lay["bed"] = load("/home/user/battle-maps/grant/assets/media/sfx/candidates/cand5_distant-warfare.mp3", "lowpass=f=3000")
a6, e6 = P["c-6b"]["start"], P["c-6b"]["end"]
log.append(place("bed", a6 - 0.3, e6 + 0.4, -30, fi=1.0, fo=4.0, off=5.0, env=np.clip(1 - (t - a6) / (e6 - a6 + 0.01), 0.15, 1)))
log.append(place("hooves", a6 + 2.0, a6 + 9.0, -36, fi=1.5, fo=2.5, off=3.0))
# round 3 (critic B): the music was 25-40 dB under the voice (the locked mix keeps it at 0.05, ducked 6:1). A second, audible music layer on top
# (the locked mix itself is not touched): the same audio/music.wav (build + dead cut + return), ~13 dB under the voice, ducked <= 6 dB by the voice
mus = load("audio/music.wav")[:N]; mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))
vo = load("audio/voice_mix.wav")[:N].mean(axis=1); vo = np.pad(vo, (0, max(0, N - len(vo))))
from scipy.ndimage import uniform_filter1d, maximum_filter1d
venv = uniform_filter1d(maximum_filter1d(np.abs(vo), int(0.25 * SR)), int(0.3 * SR)); venv = np.clip(venv / (np.percentile(venv[venv > 1e-4], 90) + 1e-9), 0, 1)
duck = 1 - 0.5 * venv                                                   # -6 dB at most under speech
endup = 1 + 0.6 * np.clip((t - (P["c-9"]["start"] - 1.0)) / 2.0, 0, 1)  # the ending: a little more music under the archive and the last line
mix += mus * (db(-9) * duck * endup)[:, None]
log.append(("music layer 2", "audio/music.wav", -9, "ducked <= 6 dB"))
# ---------------------------------------------------------------- T3 splice: the sound fades into silence on each card, comes back after it
def cut(x, a, b): return x[int(a * SR):int(b * SR)]
fi = lambda x, d: x * np.minimum(1, np.arange(len(x)) / (d * SR))[:, None]
def card_audio(a):   # the mix carries on for 0.55 s under the darkening, fading out; then total silence
    x = cut(mix, a, a + CARD).copy(); k = np.clip(1 - np.arange(len(x)) / (0.55 * SR), 0, 1) ** 2; return x * k[:, None]
A1 = cut(mix, 0, G0); A2 = cut(mix, R1, C7E); A3 = cut(mix, C7E, DUR)
A2 = A2 * np.clip((np.arange(len(A2)) / SR - (G1 - 0.05 - R1)) / 0.3, 0, 1)[:, None]   # silent map until the line, then the mix back
out = np.concatenate([A1, card_audio(G0), A2, card_audio(C7E), fi(A3, 0.45)])
NEW = len(out) / SR
out *= np.minimum(1, (NEW - np.arange(len(out)) / SR) / 1.6)[:, None]               # 1.6 s fade-out at the end
sf.write("build/film_audio.wav", out, SR, subtype="FLOAT")
run("ffmpeg", "-v", "error", "-y", "-i", "build/film_audio.wav", "-af", "alimiter=limit=0.80:attack=3:release=60:level=false", "-c:a", "pcm_f32le", "build/film_audio_lim.wav")   # true peak <= -1.4 dBFS (the extra music layer)
json.dump({"layers": log, "cards": CARDS, "new_duration": round(NEW, 3)}, open("build/assemble_log.json", "w"), indent=1)
# ---------------------------------------------------------------- picture 0 (round 3): the held map under the Gettysburg ending (no scene there)
SCN = ["c1", "c2", "n1", "c3", "n2", "c4"]
END_SC = P["c-9"]["start"]                     # the rendered scenes cover 0 .. here
def last_frame(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-sseof", "-0.1", "-i", path, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return Image.frombytes("RGB", (1920, 1080), raw[:1920 * 1080 * 3])
def first_frame(path, t=0.05):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", path, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return Image.frombytes("RGB", (1920, 1080), raw[:1920 * 1080 * 3])
HOLD = first_frame("renders/c4.mp4"); nH = int(round((DUR - END_SC) * 30)) + 2; kE = (P["c-11"]["start"] - 0.6 - END_SC) * 30
ph = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", "30", "-i", "-", "-c:v", "libx264", "-crf", "14",
                       "-preset", "fast", "-pix_fmt", "yuv420p", "build/n3_base.mp4"], stdin=subprocess.PIPE)
for k in range(nH):   # a slow pull-out (float affine: no jitter)
    u = min(1, max(0, (k - kE) / max(1, nH - 1 - kE))); z = 1.18 - 0.18 * (u * u * (3 - 2 * u)); cx, cy = 960, 560
    ph.stdin.write(HOLD.transform((1920, 1080), Image.AFFINE, (1 / z, 0, cx - cx / z, 0, 1 / z, cy - cy / z), resample=Image.BICUBIC).tobytes())
ph.stdin.close(); ph.wait()
# ---------------------------------------------------------------- picture 1: base + archive overlays on the old timeline
# (name, start, end or None = the clip's length, fade in, fade out)
B9 = wt("c-9", "it was Buford's") - 0.15; G10 = P["c-10"]["start"] - 0.3; E11 = P["c-11"]["start"] - 0.25
ARCH = [("portrait", P["c-4"]["start"] - 0.2, None, 0, 0), ("headline", P["c-7"]["start"] - 0.2, None, 0.12, 0.25), ("quote", C7E, None, 0, 0.4),
        ("gettys", P["c-9"]["start"] - 0.35, B9 + 0.3, 0.3, 0.3), ("buford", B9, G10 + 0.3, 0.3, 0.3), ("gregg", G10, E11 + 0.5, 0.3, 0.5)]
ins = sum([["-i", f"renders/{s_}.mp4"] for s_ in SCN], []) + ["-i", "build/n3_base.mp4"]; NB = len(SCN) + 1
f = ["".join(f"[{i}:v]" for i in range(NB)) + f"concat=n={NB}:v=1:a=0,fps=30,format=yuv420p[base]"]; last = "base"
for i, (nm, t0, t1, fin, fout) in enumerate(ARCH):
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"build/arch/{nm}.mp4"], capture_output=True, text=True).stdout)
    d = min(DUR - t0, (t1 - t0) if t1 else d); ins += ["-i", f"build/arch/{nm}.mp4"]; k = NB + i   # a slot longer than the clip holds its last frame (tpad)
    fx = (f"fade=t=in:st=0:d={fin}:alpha=1," if fin else "") + (f"fade=t=out:st={d - fout:.3f}:d={fout}:alpha=1," if fout else "")
    f.append(f"[{k}:v]tpad=stop_mode=clone:stop_duration=6,trim=0:{d:.3f},setpts=PTS-STARTPTS,format=yuva420p,{fx}setpts=PTS+{t0:.3f}/TB[a{i}]")
    f.append(f"[{last}][a{i}]overlay=enable='between(t,{t0:.3f},{t0 + d - 0.001:.3f})':eof_action=pass[v{i}]"); last = f"v{i}"
f.append(f"[{last}]trim=0:{DUR:.3f}[vout]")
run("ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(f), "-map", "[vout]", "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p", "build/base_full.mp4")
# ---------------------------------------------------------------- picture 2: the title cards (frames made here, 30 fps)
FONT = "/home/user/battle-maps/research/style_tests/roads_towns/towns/fonts/cinzel-latin-600-normal.ttf"
FW, FH, FPS = 1920, 1080, 30
def grab(t):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", "build/base_full.mp4", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(FH, FW, 3).astype(np.float32) / 255
yy, xx = np.mgrid[0:FH, 0:FW]; VIG = np.clip(1 - 0.55 * (((xx - FW / 2) / (FW * 0.62)) ** 2 + ((yy - FH / 2) / (FH * 0.62)) ** 2), 0.25, 1)[..., None]
def sm(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def zoom_blur(img, z, blur):
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); w, h = FW / z, FH / z
    im = im.crop((int((FW - w) / 2), int((FH - h) / 2), int((FW + w) / 2), int((FH + h) / 2))).resize((FW, FH), Image.BICUBIC)
    if blur > 0.3:
        from PIL import ImageFilter; im = im.filter(ImageFilter.GaussianBlur(float(blur)))
    return np.asarray(im).astype(np.float32) / 255
def text_layer(txt, sub, a, track, rule, lift):
    L = Image.new("RGBA", (FW, FH), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    f1 = ImageFont.truetype(FONT, 70); f2 = ImageFont.truetype(FONT, 30)
    ws = [d.textlength(c, font=f1) + track for c in txt]; tw = sum(ws) - track; x = (FW - tw) / 2; y = FH / 2 - 8 - lift
    for c, w in zip(txt, ws): d.text((x, y), c, font=f1, fill=(242, 237, 226, int(255 * a)), anchor="lm"); x += w
    gold = (201, 167, 90)
    half = rule * (tw / 2 + 70)
    for ry in (y - 62, y + 50):
        d.line([(FW / 2 - half, ry), (FW / 2 + half, ry)], fill=gold + (int(220 * min(1, a * 1.4)),), width=2)
    if sub:
        ws2 = [d.textlength(c, font=f2) + 9 for c in sub]; x2 = (FW - (sum(ws2) - 9)) / 2
        for c, w in zip(sub, ws2): d.text((x2, y + 96), c, font=f2, fill=gold + (int(255 * a * 0.95),), anchor="lm"); x2 += w
    return L
rng = np.random.default_rng(7)
def make_card(i, txt, sub, f_out, f_in):
    """f_out = the last frame before the card, f_in = the first frame after it"""
    n = int(round(CARD * FPS)); path = f"build/cards/card{i}.mp4"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{FW}x{FH}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-crf", "14", "-preset", "fast", "-pix_fmt", "yuv420p", path], stdin=subprocess.PIPE)
    gray = lambda x: x.mean(axis=2, keepdims=True)
    for k in range(n):
        t = k / FPS
        sink = sm(t / 0.75)                         # 0 -> 1: the held frame sinks into darkness
        rise = sm((t - (CARD - 0.6)) / 0.6)         # 0 -> 1: the next shot rises out of it
        A = zoom_blur(f_out, 1.0 + 0.045 * sm(t / CARD), 5 * sink)
        A = A * (1 - 0.65 * sink) + gray(A) * 0.65 * sink                  # desaturate
        A = A * (1 - 0.65 * sink) * (VIG ** sink)
        B = zoom_blur(f_in, 1.025 - 0.025 * rise, 4 * (1 - rise))
        B = B * (0.35 + 0.65 * rise) * (VIG ** (1 - rise))
        fr = A * (1 - rise) + B * rise
        a = sm((t - 0.45) / 0.5) * (1 - sm((t - (CARD - 0.85)) / 0.4))      # the title fades in, then out before the next shot rises
        L = text_layer(txt, sub, a, 14 + 6 * sm(t / CARD), sm((t - 0.4) / 0.7), 6 * sm(t / CARD))
        im = Image.fromarray((np.clip(fr + rng.normal(0, 0.012, (FH, FW, 1)), 0, 1) * 255).astype(np.uint8)).convert("RGBA")
        sh = Image.new("RGBA", (FW, FH), (0, 0, 0, 0)); sh.putalpha(L.getchannel("A").filter(ImageFilter.GaussianBlur(9)).point(lambda v: int(v * 0.85)))
        im.alpha_composite(sh); im.alpha_composite(L); p.stdin.write(np.asarray(im.convert("RGB")).tobytes())
    p.stdin.close(); p.wait()
os.makedirs("build/cards", exist_ok=True)
SUBS = ["9 JUNE 1863  ·  FLEETWOOD HILL", "1885"]
for i, (txt, a, b) in enumerate(CARDS):
    make_card(i, txt, SUBS[i], grab(a - 1 / FPS), grab(b))
# ---------------------------------------------------------------- picture 3: the splice
f = ["[0:v]split=3[s1][s2][s3]", f"[s1]trim=0:{G0:.3f},setpts=PTS-STARTPTS[p1]", f"[s2]trim={R1:.3f}:{C7E:.3f},setpts=PTS-STARTPTS[p2]",
     f"[s3]trim={C7E:.3f}:{DUR:.3f},setpts=PTS-STARTPTS[p3]",
     f"[p1][1:v][p2][2:v][p3]concat=n=5:v=1:a=0,fps=30,format=yuv420p,fade=t=out:st={NEW - 1.6:.3f}:d=1.6[vout]"]
run("ffmpeg", "-v", "error", "-y", "-i", "build/base_full.mp4", "-i", "build/cards/card0.mp4", "-i", "build/cards/card1.mp4", "-i", "build/film_audio_lim.wav",
    "-filter_complex", ";".join(f), "-map", "[vout]", "-map", "3:a", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", "build/cinetest.mp4")
print("wrote build/cinetest.mp4", round(NEW, 2), "s")
