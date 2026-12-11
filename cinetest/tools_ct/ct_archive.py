"""Cinetest archive clips (the Netflix "Frontlines" pieces of the playbook test), rendered with the locked stuart/tools/archive_shots.py
(3D-depth photos, projector frame) + two new layers: a typewriter caption (Special Elite, typed in letter by letter) and a warm side light.
  U3 portrait.mp4 : Stuart's c. 1863 LoC photograph, face cut out (rembg) over its own background (parallax) + depth, typed caption
  U2 headline.mp4 : designed newspaper card (no masthead, as stuart/tools/make_headline_st.py), full frame, push-in
  U4 quote.mp4    : the Forbes Brandy Station drawing (LoC), sepia, depth, in the projector frame, the adjutant's line typed in
usage (from cinetest/): python3 tools_ct/ct_archive.py   -> build/arch/*.mp4 (durations = the windows in tools_ct/assemble_ct.py)"""
import os, sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage
R = "/home/user/battle-maps/cinetest"; sys.path.insert(0, "/home/user/battle-maps/stuart/tools")
import archive_shots as A
W, H, FPS = 1920, 1080, 30
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-r", "30"]
TYPE = f"{R}/../stuart/assets/fonts/special-elite-latin-400-normal.woff2"
TYPE_TTF = "/home/user/battle-maps/stuart/tools/special-elite-latin-400-normal.ttf"
OUT = f"{R}/build/arch"; os.makedirs(OUT, exist_ok=True)
WIN = {"portrait": 2.95, "headline": 2.85, "quote": 3.1}


def frames(path):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield Image.frombytes("RGB", (W, H), b)


def post(src, out, layer_fn):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", *ENC, out], stdin=subprocess.PIPE)
    for k, fr in enumerate(frames(src)):
        p.stdin.write(layer_fn(fr, k / FPS).convert("RGB").tobytes())
    p.stdin.close(); p.wait(); os.remove(src)


def typed(lines, t, t0=0.25, cps=44):
    """how much of each line is typed at time t (one typing head across all lines)"""
    n = max(0, int((t - t0) * cps)); out = []
    for ln in lines:
        out.append(ln[:n]); n = max(0, n - len(ln) - 3)
    return out


def side_light(fr, k=0.22):
    """warm light from the right edge (soft rim on one side of the portrait)"""
    a = np.asarray(fr, np.float32) / 255; x = np.linspace(0, 1, W)[None, :, None]
    g = np.clip((x - 0.45) / 0.55, 0, 1) ** 2 * k; warm = np.array([1.0, 0.82, 0.55])[None, None, :]
    soft = np.where(a < 0.5, 2 * a * warm, 1 - 2 * (1 - a) * (1 - warm))
    return Image.fromarray(((a * (1 - g) + soft * g) * 255).clip(0, 255).astype(np.uint8))


def caption_layer(fr, t, lines, sizes, x, y, band=True):
    im = fr.convert("RGBA"); d = ImageDraw.Draw(im); fonts = [ImageFont.truetype(TYPE_TTF, s) for s in sizes]
    shown = typed(lines, t)
    if band and any(shown):
        wmax = max(d.textlength(l, font=f) for l, f in zip(lines, fonts)); hh = sum(int(s * 1.35) for s in sizes)
        bd = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(bd).rectangle([x - 26, y - 18, x + wmax + 30, y + hh + 10], fill=(16, 13, 10, 190))
        im = Image.alpha_composite(im, bd); d = ImageDraw.Draw(im)
    yy = y
    for l, f, s, col in zip(shown, fonts, sizes, [(244, 236, 219, 255), (201, 167, 90, 255), (201, 167, 90, 255)]):
        d.text((x, yy), l, font=f, fill=col); yy += int(s * 1.35)
    if t < WIN_T[0] and int(t * 2.4) % 2 == 0:   # the typing caret
        pass
    return im


WIN_T = [99]

# ---------------------------------------------------------------- U3 portrait (cut-out face over its own background + depth, projector frame)
sh = {"photo": f"{R}/assets_ct/arch_stuart_tight.jpg", "move": "in", "focus": [0.5, 0.42], "parallax": True, "depth": True, "frame": True}
raw = f"{OUT}/portrait_raw.mp4"; A.photo_shot(sh, WIN["portrait"], raw, W, H, ENC)
post(raw, f"{OUT}/portrait.mp4", lambda fr, t: caption_layer(side_light(fr), t, ["J. E. B. STUART", "BRANDY STATION · 9 JUNE 1863"], [44, 28], 250, 820))

# ---------------------------------------------------------------- U2 headline card (designed: no masthead, no invented quote)
PW, PH = 2400, 1350; rng = np.random.default_rng(31)
pap = np.full((PH, PW, 3), (214, 203, 176), np.float32) + rng.normal(0, 7, (PH, PW, 1)) + ndimage.gaussian_filter(rng.normal(0, 25, (PH, PW)), 40)[..., None]
yy, xx = np.mgrid[0:PH, 0:PW]; pap *= (1 - 0.35 * (((xx - PW / 2) / (PW / 2)) ** 2 + ((yy - PH / 2) / (PH / 2)) ** 2))[..., None]
im = Image.fromarray(pap.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im); ink = (28, 24, 20)
SB = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"; SR_ = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
d.line((260, 220, PW - 260, 220), fill=ink, width=6); d.line((260, 234, PW - 260, 234), fill=ink, width=2)
d.text((PW / 2, 175), "JUNE 1863", font=ImageFont.truetype(SR_, 46), fill=ink, anchor="mm")
for i, line in enumerate(["STUART'S CAVALRY", "SURPRISED"]):
    f = ImageFont.truetype(SB, 170)
    while d.textlength(line, font=f) > PW - 480: f = ImageFont.truetype(SB, f.size - 6)
    d.text((PW / 2, 470 + i * 200), line, font=f, fill=ink, anchor="mm")
d.line((700, 760, PW - 700, 760), fill=ink, width=3)
d.text((PW / 2, 830), "ON THE RAPPAHANNOCK", font=ImageFont.truetype(SB, 72), fill=ink, anchor="mm")
for c in range(3):   # body columns (grey lines, unreadable: a designed card, not a fake page)
    for r_ in range(9):
        x0 = 300 + c * 620; w_ = 560 - (37 * r_ * (c + 1)) % 90; d.rectangle((x0, 930 + r_ * 34, x0 + w_, 944 + r_ * 34), fill=(70, 62, 52))
im = im.filter(ImageFilter.GaussianBlur(0.8)); im.save(f"{R}/assets_ct/headline_brandy.jpg", quality=92)
A.photo_shot({"photo": f"{R}/assets_ct/headline_brandy.jpg", "move": "in", "focus": [0.5, 0.4], "trim": 0.0}, WIN["headline"], f"{OUT}/headline.mp4", W, H, ENC)

# ---------------------------------------------------------------- U4 quote (sepia drawing, depth, projector frame, the line typed in)
dr = Image.open(f"{R}/assets_ct/arch_brandy.jpg").convert("L")
sep = Image.merge("RGB", [dr.point(lambda v: int(min(255, v * 1.02 + 18))), dr.point(lambda v: int(v * 0.92 + 10)), dr.point(lambda v: int(v * 0.74))])
sep.save(f"{R}/assets_ct/arch_brandy_sepia.jpg", quality=92)
raw = f"{OUT}/quote_raw.mp4"; A.photo_shot({"photo": f"{R}/assets_ct/arch_brandy_sepia.jpg", "move": "left", "focus": [0.5, 0.5], "depth": True, "frame": True}, WIN["quote"], raw, W, H, ENC)
post(raw, f"{OUT}/quote.mp4", lambda fr, t: caption_layer(fr, t + 0.4, ["“It made the Federal cavalry.”", "MAJ. HENRY B. McCLELLAN, STUART'S ADJUTANT", "WRITTEN IN 1885"], [58, 26, 22], 300, 790))
print("ok", os.listdir(OUT))
