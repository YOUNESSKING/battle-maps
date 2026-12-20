"""Assemble the full Goose Green video: map renders + archive stills (Ken Burns) + voice + ducked music.

usage (from goosegreen/): python3 tools/assemble_full.py [--preview]
- Map paragraphs are cut from scenes/<scene>/renders/<scene>.mp4 (SCENES below); a missing render becomes a card.
- Archive paragraphs use the images listed in archive.json {"<para index>": ["archive_x.jpg", ...]} from
  assets/media/; images split the paragraph evenly, each with a slow zoom. Missing -> placeholder card.
- Music: assets/media/music.wav (optional), ducked under the voice with a sidechain. Loudness -14 LUFS.
Writes build/yorktown.mp4 (1080p master) or build/yorktown-720p.mp4 (--preview) + build/chapters.txt.
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(ROOT)
PREVIEW = "--preview" in sys.argv
AUDIO_ONLY = "--audio-only" in sys.argv  # reuse build/video_only_<height>p.mp4 (one per resolution), only remix the sound (e.g. after a level change)
MUSIC_VOL = 0.08  # music bed level before ducking (owner 2026-09-30: option C, quieter; was 0.18)
W, H, FPS = (1280, 720, 30) if PREVIEW else (1920, 1080, 30)
T = json.load(open("audio/timing.json"))
paras, total = T["paragraphs"], T["duration"]
key = lambda p: p["tag"].split("|")[0].replace("MAP:", "").replace("ARCHIVE:", "").strip()
idx = {key(p): i for i, p in enumerate(paras)}
SCENES = {  # scene name -> (first tag, last tag)   Battle 27 Little Bighorn
    "c1": ("c-1", "c-1"), "c2": ("c-2", "c-2"), "c3": ("c-3", "c-3"), "c5": ("c-5", "c-5"),
    "k1a": ("ch1-1", "ch1-2"), "k1b": ("ch1-4", "ch1-4"), "k1c": ("ch1-5", "ch1-5"), "k1d": ("ch1-7", "ch1-7"),
    "k2a": ("ch2-1", "ch2-2"), "k2b": ("ch2-3", "ch2-4"), "k2c": ("ch2-5", "ch2-5"), "k2d": ("ch2-7", "ch2-7"),
    "k3a": ("ch3-1", "ch3-1"), "k3b": ("ch3-3", "ch3-3"), "k3c": ("ch3-5", "ch3-6"),
    "k4a": ("ch4-1", "ch4-1"), "k4b": ("ch4-3", "ch4-4"), "k4c": ("ch4-5", "ch4-6"), "k4d": ("ch4-7", "ch4-7"),
    "k5a": ("ch5-1", "ch5-2"), "k5b": ("ch5-2b", "ch5-2b"), "k5c": ("ch5-4", "ch5-4"), "k5d": ("ch5-5", "ch5-5"), "k5e": ("ch5-6", "ch5-6"),
    "k6a": ("ch6-1", "ch6-1"), "k6b": ("ch6-3", "ch6-4"),
    "k7a": ("ch7-1", "ch7-2"), "k7b": ("ch7-4", "ch7-4"), "k7c": ("ch7-6", "ch7-6"),
    "k8a": ("ch8-1", "ch8-1"), "k8b": ("ch8-4b", "ch8-4b"), "k8c": ("ch8-5", "ch8-5"),
    "p2": ("p-2", "p-3"),
}
CHAPTERS = [("c-1", "Cold Open: They Won, Then Lost the Land"), ("ch1-1", "1. The Greasy Grass"), ("ch2-1", "2. Forty Hours on the Hill"),
            ("ch3-1", "3. Fifty-Four Hours"), ("ch4-1", "4. Sell or Starve"), ("ch5-1", "5. The Winter War"), ("ch6-1", "6. Camp Robinson"),
            ("ch7-1", "7. The Medicine Line"), ("ch8-1", "8. The Last Stand"), ("p-1", "The Account: The Black Hills Money")]
ARCH_FILE = os.environ.get("ARCHIVE", "archive.json")  # FRONTLINES test: build/frontlines/archive_frontlines.json
ARCH = json.load(open(ARCH_FILE)) if os.path.exists(ARCH_FILE) else {}
NAME = os.environ.get("NAME", "littlebighorn")  # output name: build/<NAME>.mp4 (+ its own video-only track and segment folder)
FLY = json.loads(os.environ.get("FLY", "{}"))  # {"move1-1": "scenes/fly1/renders/fly1.mp4", ...}: 3D flyover for the first 9.5 s, 1 s dissolve into the map
starts = [p["start"] for p in paras] + [total]
enc = ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an"]
SEG = "build/seg" if NAME == "littlebighorn" else f"build/seg_{NAME}"
os.makedirs(SEG, exist_ok=True)
FONT = "tools/oswald-latin-700-normal.ttf"


def scene_of(i):
    for name, (a, b) in SCENES.items():
        if idx[a] <= i <= idx[b]:
            return name, starts[idx[a]]
    return None, 0


def card(text, out):
    img = Image.new("RGB", (W, H), (22, 22, 20))
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, int(H * 0.035))
    words, lines, cur = text.split(), [], ""
    for w in words:
        if d.textlength(cur + " " + w, font=f) > W * 0.8:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur)
    y = H / 2 - len(lines) * H * 0.025
    for ln in lines:
        d.text((W / 2, y), ln, font=f, fill=(210, 200, 170), anchor="mm"); y += H * 0.05
    img.save(out)


def still(src, dur, out, n):
    """Slow zoom on one image, cover-cropped to 16:9; alternating zoom in / out."""
    frames = max(2, int(round(dur * FPS)))
    z = "min(1+0.08*on/{f},1.08)".format(f=frames) if n % 2 == 0 else "max(1.08-0.08*on/{f},1.0)".format(f=frames)
    vf = (f"scale={W * 2}:{H * 2}:force_original_aspect_ratio=increase,crop={W * 2}:{H * 2},"
          f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", src, "-vf", vf, "-frames:v", str(frames), *enc, out], check=True)


VONLY = f"build/video_only_{H}p.mp4" if NAME == "littlebighorn" else f"build/{NAME}_video_only_{H}p.mp4"
ARCH_EVENTS = []   # (absolute time, duration, shot) of archive shots: paper sound on headline cards, projector loop under framed shots
INSERTS = json.load(open('archive_inserts.json')) if os.path.exists('archive_inserts.json') else {}
segs, i = [], 0
if AUDIO_ONLY:
    assert os.path.exists(VONLY), "run once without --audio-only first"
    i = len(paras)
while i < len(paras):
    dur = starts[i + 1] - starts[i]
    out = f"{SEG}/{i:02d}.mp4"
    tag = paras[i]["tag"]
    scene, t0 = scene_of(i)
    render = f"scenes/{scene}/renders/{scene}.mp4" if scene else None
    # lb: segment cache (a segment is reused when its inputs are unchanged); ARCH_ONLY=1 pre-builds only the archive paragraphs
    _st = os.stat(render) if render and os.path.exists(render) else None
    _ph = sorted({s.get("photo") for s in (ARCH.get(str(i)) or []) if isinstance(s, dict) and s.get("photo")} | {s.get("photo") for s in (INSERTS.get(key(paras[i]), {}).get("shots", []))})
    _pm = [[f, int(os.stat(f).st_mtime), os.stat(f).st_size] for f in _ph if f and os.path.exists(f)]   # lb r3: photo files in the key (a re-cropped photo must rebuild)
    _ck = json.dumps([_pm, tag, round(starts[i], 3), round(starts[i + 1], 3), ARCH.get(str(i)), INSERTS.get(key(paras[i])), t0,
                      [_st.st_size, int(_st.st_mtime)] if _st and not tag.startswith("ARCHIVE") else None, W, H], sort_keys=True, default=str)
    if os.environ.get("ARCH_ONLY") and not tag.startswith("ARCHIVE"): i += 1; continue
    if os.path.exists(out) and os.path.exists(out[:-4] + ".key") and open(out[:-4] + ".key").read() == _ck:
        print("cached", i); segs.append(out); i += 1; continue
    if tag.startswith("ARCHIVE") and ARCH.get(str(i)) and isinstance(ARCH[str(i)][0], dict):  # shot lists: film + moving photos (archive_shots.py)
        import archive_shots
        for (ts, dd, sh) in archive_shots.build(ARCH[str(i)], dur, out, W, H, enc): ARCH_EVENTS.append((starts[i] + ts, dd, sh))
    elif tag.startswith("ARCHIVE") and ARCH.get(str(i)):
        imgs = [f"assets/media/{f}" for f in ARCH[str(i)] if os.path.exists(f"assets/media/{f}")]
        parts = []
        for n, src in enumerate(imgs):
            part = f"{SEG}/{i:02d}_{n}.mp4"
            still(src, dur / len(imgs), part, i + n); parts.append(part)
        open(f"{SEG}/p.txt", "w").write("".join(f"file '{os.path.abspath(p)}'\n" for p in parts))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{SEG}/p.txt", "-c", "copy", out], check=True)
    elif not tag.startswith("ARCHIVE") and render and os.path.exists(render):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0.0, (round(starts[i] * FPS) - round(t0 * FPS) - 0.5) / FPS):.4f}", "-i", render, "-t", f"{dur:.3f}",
                        "-vf", f"scale={W}:{H},tpad=stop_mode=clone:stop_duration=3", "-frames:v", str(round(starts[i + 1] * FPS) - round(starts[i] * FPS)), *enc, out], check=True)
        if key(paras[i]) in FLY and os.path.exists(FLY[key(paras[i])]):
            tmp = out[:-4] + "_fly.mp4"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-t", "9.5", "-i", FLY[key(paras[i])], "-ss", "8.5", "-i", out, "-filter_complex",
                            f"[0:v]scale={W}:{H},fps={FPS},format=yuv420p[a];[1:v]fps={FPS},format=yuv420p,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=1.0:offset=8.5",
                            "-t", f"{dur:.3f}", *enc, tmp], check=True)
            os.replace(tmp, out)
        if key(paras[i]) in INSERTS:   # short archive block spliced into the map paragraph (video only; the voice runs on)
            import archive_shots
            ib = INSERTS[key(paras[i])]; txt = paras[i]["text"]
            ta = dur * txt.index(ib["from"]) / len(txt); tb = min(dur, dur * (txt.index(ib["to"]) + len(ib["to"])) / len(txt) + 0.4)
            clip = out[:-4] + "_ins.mp4"; placed = archive_shots.build(ib["shots"], tb - ta, clip, W, H, enc)
            for (ts, dd, sh) in placed: ARCH_EVENTS.append((starts[i] + ta + ts, dd, sh))
            r2 = out[:-4] + "_spl.mp4"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-i", clip, "-filter_complex",
                            f"[0:v]trim=0:{ta:.3f},setpts=PTS-STARTPTS,fps={FPS},format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,fps={FPS},format=yuv420p[b];"
                            f"[0:v]trim={tb:.3f}:{dur:.3f},setpts=PTS-STARTPTS,fps={FPS},format=yuv420p[c];[a][b][c]concat=n=3:v=1:a=0",
                            "-t", f"{dur:.3f}", *enc, r2], check=True)
            os.replace(r2, out)
    else:
        png = f"{SEG}/{i:02d}.png"
        card(("MAP " + key(paras[i]) + " (not rendered yet)") if not tag.startswith("ARCHIVE") else tag, png)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", png, "-t", f"{dur:.3f}", *enc, out], check=True)
    # frame-exact segments (owner film sync): paragraph i covers film frames round(start_i*FPS) .. round(start_i+1*FPS)
    nf = round(starts[i + 1] * FPS) - round(starts[i] * FPS)
    have = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets",
                               "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip() or 0)
    if have != nf:
        fx = out[:-4] + "_fx.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", f"fps={FPS},tpad=stop_mode=clone:stop_duration=1", "-frames:v", str(nf), *enc, fx], check=True)
        os.replace(fx, out)
    open(out[:-4] + ".key", "w").write(_ck)
    segs.append(out); i += 1
    print(f"{starts[i - 1]:7.1f}s  {tag[:60]}", flush=True)
if os.environ.get("ARCH_ONLY"): print("archive segments pre-built"); sys.exit(0)

if not AUDIO_ONLY:
    open(f"{SEG}/list.txt", "w").write("".join(f"file '{os.path.abspath(s)}'\n" for s in segs))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{SEG}/list.txt", "-c", "copy", VONLY], check=True)
if os.environ.get("VIDEO_ONLY"): print("video only:", VONLY); sys.exit(0)   # Longstreet: the sound = tools/make_film_audio.py (the locked r22 mix)

# audio: mix voice + ducked music (peak-limited) -> build/mix.wav, then two-pass loudnorm to -14 LUFS
subprocess.run(["python3", "tools/sfx_cues.py"], check=True)
# STYLE_LOCK 1c rule 4 (owner 2026-11-04 review): artillery shots/booms only where the guns are clearly visible; in the other scenes the
# gun flashes are tiny or off screen, so their fire/impact sounds are dropped (musketry 'mg', counters, hits stay).
_VIS_ARTY = {"k5d"}  # Battle 27: the only visible guns (Miles at Wolf Mountain)
_c = json.load(open("build/sfx_cues.json")); _k = [c for c in _c if c[1] not in ("fire", "impact") or c[2] in _VIS_ARTY]
json.dump(_k, open("build/sfx_cues.json", "w")); print("artillery cues kept", sum(1 for c in _k if c[1] in ("fire", "impact")), "of", sum(1 for c in _c if c[1] in ("fire", "impact")))
subprocess.run(["python3", "tools/sfx_mix.py"], check=True)
if os.environ.get("REF_SOUNDS") == "1": subprocess.run(["python3", "tools/ref_sounds.py"], check=True)  # never set (STYLE_LOCK 2c item 5)
if AUDIO_ONLY and os.path.exists("build/arch_events.json"): ARCH_EVENTS = [tuple(e) for e in json.load(open("build/arch_events.json"))]
elif not AUDIO_ONLY: json.dump([list(e) for e in ARCH_EVENTS], open("build/arch_events.json", "w"))
import numpy as np, soundfile as sf
_fx, _sr = sf.read("build/sfx.wav", always_2d=True)
def _place(name, t, db, dur=None, fade=0.4):
    a, r = sf.read("assets/media/sfx_ref/" + name, always_2d=True)
    if r != _sr: a = a[(np.arange(0, len(a), r / _sr)).astype(int).clip(0, len(a) - 1)]
    if dur: a = np.tile(a, (int(dur * _sr / len(a)) + 1, 1))[:int(dur * _sr)]
    n = min(int(fade * _sr), len(a) // 2); a = a.copy(); a[-n:] *= np.linspace(1, 0, n)[:, None]
    s0 = int(t * _sr); e = min(len(_fx), s0 + len(a)); _fx[s0:e] += a[:max(0, e - s0)] * 10 ** (db / 20)
_REF = os.environ.get("REF_SOUNDS") == "1"   # owner 2026-11-04: the synthesised reference sounds were NOT approved (odd boom on zoom-outs): off unless a test clip was approved
_LV = {} if not _REF else {"ref:whoosh": ("whoosh_cinematic_tunnel.wav", -14), "ref:pop": ("label_pop_dry.wav", -20), "ref:boom": ("boom_big_cinematic_impact.wav", -11), "ref:riser": ("riser_reverse_swell.wav", -17)}
_cues = json.load(open("build/sfx_cues.json")); _n = 0
for _t, _k, _s in _cues:
    if _k in _LV: _place(_LV[_k][0], _t, _LV[_k][1]); _n += 1
for _ts, _dd, _sh in (ARCH_EVENTS if _REF else []):
    if "headline" in _sh.get("photo", "") or _sh.get("headline_card"): _place("paper_newspaper_big_page.wav", _ts - 0.1, -12)
    if _sh.get("frame"): _place("projector_loop.wav", _ts + 0.3, -27, dur=max(0.5, _dd - 0.3))
sf.write("build/sfx.wav", _fx, _sr); print("reference sound design:", _n, "ref cues,", len(ARCH_EVENTS), "archive shots")
inputs = ["-i", os.environ.get("VOICE", "audio/voice_owner.wav" if os.path.exists("audio/voice_owner.wav") else "audio/voice.wav"), "-i", "build/sfx.wav"]
f = ["[0:a]aresample=48000,asplit=3[vo][key][key2]",
     "[1:a]aresample=48000[sfxin]",
     "[sfxin][key2]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=300[sfx]"]
if os.path.exists("assets/media/music.wav"):
    inputs += ["-stream_loop", "-1", "-i", "assets/media/music.wav"]
    f += [f"[2:a]aresample=48000,atrim=0:{total},volume={MUSIC_VOL},afade=t=in:d=2,afade=t=out:st={total - 3}:d=3[mus]",
          "[mus][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[musd]",
          "[vo][musd][sfx]amix=inputs=3:normalize=0,alimiter=limit=0.5:level=false[aout]"]
else:
    f += ["[key]anullsink", "[vo][sfx]amix=inputs=2:normalize=0,alimiter=limit=0.5:level=false[aout]"]
subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(f), "-map", "[aout]", "-t", f"{total:.2f}",
                "-c:a", "pcm_s16le", "build/mix.wav"], check=True)
LN = "loudnorm=I=-14:TP=-1.5:LRA=11"
r = subprocess.run(["ffmpeg", "-nostats", "-i", "build/mix.wav", "-af", LN + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"{LN}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
name = f"build/{NAME}-720p.mp4" if PREVIEW else f"build/{NAME}.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", VONLY, "-i", "build/mix.wav", "-af", af, "-map", "0:v", "-map", "1:a",
                "-t", f"{total:.2f}", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", name], check=True)
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
open("build/chapters.txt", "w").write("".join(f"{'0:00' if n == 0 else mmss(paras[idx[t]]['start'])} {title}\n" for n, (t, title) in enumerate(CHAPTERS)))
print("wrote", name, round(total, 1), "s")
