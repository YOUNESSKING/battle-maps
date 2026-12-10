#!/usr/bin/env python3
"""Jackson thumbnails v3 (after 2 critics): vidIQ DAWN battle paintings + vidIQ oil repaint of the Jarvis
portrait (same face/pose, firmer look), relit to the scene, + "HE DUG." in Anton.

python3 ajackson/tools/make_thumbs_v2.py
Inputs : ajackson/assets/thumb_bg_v2/bg4_dawn_wall.jpg, bg5_dawn_redcoats.jpg (vidIQ gpt-image, 2048x1152)
         ajackson/assets/portraits/jackson_repaint_cutout.png (rembg birefnet-portrait of jackson_repaint_vidiq.jpg,
         a vidIQ repaint made from the Met CC0 Jarvis c.1819 portrait)
Outputs: ajackson/youtube/new_thumbs/thumb_v3_*.jpg (1280x720 q92), sheet.jpg (full + 168x94),
         feed_mock.jpg (ours among the competitor thumbnails in /tmp/thumb_comp2, if present)
"""
import glob
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

R = "/home/user/battle-maps/"
BG = R + "ajackson/assets/thumb_bg_v2/"
CUT = R + "ajackson/assets/portraits/jackson_repaint_cutout.png"
OUT = R + "ajackson/youtube/new_thumbs/"
COMP = "/tmp/thumb_comp2/"
ANTON = R + "marion/tools/Anton-Regular.ttf"
CINZEL = R + "marion/tools/cinzel-600.ttf"
W, H = 1280, 720
CREAM = (248, 240, 224)

# repaint cut-out (1536x1536): hair top y 31, chin ~ y 700, face centre x ~ 690
HAIR_TOP, CHIN, FACE_CX = 31, 700, 690

VARIANTS = [
    # zoom/cx/cy: crop of the painting; word: (x, y, size) top-left of the glyphs
    dict(name="C_MAIN_behind_the_wall", bg="bg4_dawn_wall.jpg", zoom=1.14, cx=0.32, cy=0.42,
         word=(34, 26, 250), face_h=300, face_x=1085, head_y=58),
    dict(name="B_redcoats_march", bg="bg5_dawn_redcoats.jpg", zoom=1.18, cx=0.0, cy=0.30,
         word=(34, 26, 250), face_h=300, face_x=1085, head_y=58),
]


def crop_bg(im, zoom, cx, cy):
    s = max(W / im.width, H / im.height) * zoom
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = int((im.width - W) * cx)
    y = int((im.height - H) * cy)
    return im.crop((x, y, x + W, y + H))


def grade_bg(bg):
    a = np.asarray(bg).astype(np.float32) / 255
    # red coats -> clean scarlet (#c4261d direction): boost saturation of red hues only
    mx, mn = a.max(2), a.min(2)
    sat = (mx - mn) / (mx + 1e-4)
    redness = np.clip((a[..., 0] - np.maximum(a[..., 1], a[..., 2]) * 1.15) / 0.25, 0, 1) * (a[..., 1] < 0.55)
    gray = a.mean(2, keepdims=True)
    boost = 1 + 0.45 * redness[..., None]
    a = gray + (a - gray) * boost
    # lift exposure a touch + gentle S-curve (competitor field is bright)
    a = np.clip(a * 1.06 + 0.015, 0, 1)
    a = a + 0.16 * (a - 0.5) * (1 - np.abs(2 * a - 1))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # darker behind the portrait (right third), soft vignette
    dark = np.clip((xx / W - 0.62) / 0.33, 0, 1) ** 1.4 * 0.42
    vig = 1 - 0.22 * (((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.8)) ** 2)
    a = a * (1 - dark)[..., None] * vig[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


def portrait(face_h):
    im = Image.open(CUT).convert("RGBA")
    s = face_h / (CHIN - HAIR_TOP)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    rgb = np.asarray(im.convert("RGB")).astype(np.float32) / 255
    al = np.asarray(im.getchannel("A")).astype(np.float32) / 255
    # hard matte: threshold, choke 1 px, ~1 px soft edge (no halo / fringe)
    hard = np.clip((al - 0.45) / 0.2, 0, 1)
    am = Image.fromarray((hard * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    hard = np.asarray(am).astype(np.float32) / 255
    h, w = al.shape
    # hair (top of head) keeps a softer edge so the wisps are not clipped; coat/face edges stay hard
    hairzone = np.clip((CHIN * 0.55 * s - np.arange(h, dtype=np.float32)[:, None]) / (40 * s), 0, 1) * np.ones((1, w))
    soft = np.asarray(Image.fromarray((np.clip((al - 0.25) / 0.5, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))).astype(np.float32) / 255
    al = hard * (1 - hairzone) + np.minimum(soft, np.maximum(hard, soft * 0.9)) * hairzone
    xx = np.tile(np.arange(w, dtype=np.float32), (h, 1))
    yy = np.tile(np.arange(h, dtype=np.float32)[:, None], (1, w))
    lit = 1 - xx / w  # battle side = left (portrait stands on the right)
    # match the cool dawn: slight cool cast in the shadows, face lifted ~10 %
    face = np.exp(-(((xx - FACE_CX * s) / (w * 0.2)) ** 2 + ((yy - (HAIR_TOP + CHIN) / 2 * s) / (h * 0.22)) ** 2))
    rgb = rgb * (1 + 0.10 * face)[..., None]
    rgb = rgb * np.array([0.99, 1.0, 1.03])
    shade = 0.70 + 0.36 * np.clip(lit, 0, 1) ** 0.8
    rgb = rgb * shade[..., None]
    # warm fire rim (#ffb35a) on the battle-side edge, ~6 px
    sh = np.roll(al, 6, axis=1)
    band = np.clip(al - sh, 0, 1)
    band = np.asarray(Image.fromarray((band * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.0))).astype(np.float32) / 255
    band = band * al * np.clip(lit * 1.8, 0, 1)
    rim = np.array([1.0, 0.70, 0.35])
    rgb = 1 - (1 - rgb) * (1 - (band * 0.5)[..., None] * rim)
    out = np.dstack([np.clip(rgb, 0, 1), al])
    res = Image.fromarray((out * 255).astype(np.uint8), "RGBA")
    a_keep = res.getchannel("A")
    res = res.convert("RGB").filter(ImageFilter.UnsharpMask(radius=2, percent=40, threshold=2))
    res.putalpha(a_keep)
    return res, s


def fog_band(canvas, box):
    """pale fog behind the word so it holds against the bright competitor field"""
    x0, y0, x1, y1 = box
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).rounded_rectangle((x0 - 40, y0 - 30, x1 + 60, y1 + 40), 80, fill=70)
    m = m.filter(ImageFilter.GaussianBlur(45))
    fog = Image.new("RGBA", (W, H), (222, 228, 234, 255))
    fog.putalpha(m)
    return Image.alpha_composite(canvas, fog)


def text_layer(word, x, y, size):
    f = ImageFont.truetype(ANTON, size)
    d0 = ImageDraw.Draw(Image.new("L", (1, 1)))
    b0 = d0.textbbox((0, 0), word, font=f)
    x, y = x - b0[0], y - b0[1]
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((x + 8, y + 10), word, font=f, fill=(0, 0, 0, 235), stroke_width=10, stroke_fill=(0, 0, 0, 235))
    lay = Image.alpha_composite(lay, sh.filter(ImageFilter.GaussianBlur(9)))
    d = ImageDraw.Draw(lay)
    d.text((x, y), word, font=f, fill=CREAM, stroke_width=8, stroke_fill=(20, 14, 10))
    return lay, d.textbbox((x, y), word, font=f)


def build(v):
    bg = Image.open(BG + v["bg"]).convert("RGB")
    canvas = grade_bg(crop_bg(bg, v["zoom"], v["cx"], v["cy"])).convert("RGBA")
    tl, bb = text_layer("HE DUG.", *v["word"])
    canvas = fog_band(canvas, bb)
    p, s = portrait(v["face_h"])
    px = int(v["face_x"] - FACE_CX * s)
    py = int(v["head_y"] - HAIR_TOP * s)
    # drop shadow onto the scene (12 px, ~60 % black)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    blk = Image.new("RGBA", p.size, (6, 6, 10, 255))
    blk.putalpha(p.getchannel("A").point(lambda q: int(q * 0.6)))
    shadow.paste(blk, (px + 12, py + 6), blk)
    canvas = Image.alpha_composite(canvas, shadow.filter(ImageFilter.GaussianBlur(14)))
    canvas.paste(p, (px, py), p)
    canvas = Image.alpha_composite(canvas, tl)
    out = canvas.convert("RGB")
    out.save(OUT + f"thumb_v3_{v['name']}.jpg", quality=92)
    print(v["name"], "word", bb, "portrait", px, py, p.size)
    return out


def sheet(ims):
    pad = 44
    fw, fh = 168, 94
    s = Image.new("RGB", (W + 2 * pad, len(ims) * (H + pad) + pad + 200), (18, 18, 20))
    d = ImageDraw.Draw(s)
    f = ImageFont.truetype(CINZEL, 24)
    y = pad
    for n, im in ims:
        s.paste(im, (pad, y))
        d.text((pad, y - 34), n, font=f, fill=(255, 255, 0))
        y += H + pad
    d.text((pad, y), "Feed size 168x94 (1:1) and 336x188 (2x):", font=f, fill=(230, 230, 230))
    y += 40
    x = pad
    for n, im in ims:
        s.paste(im.resize((fw, fh), Image.LANCZOS), (x, y + 47))
        x += fw + 30
    for n, im in ims:
        s.paste(im.resize((fw, fh), Image.LANCZOS).resize((fw * 2, fh * 2), Image.NEAREST), (x, y))
        x += fw * 2 + 30
    s.save(OUT + "sheet.jpg", quality=88)


def feed_mock(ims):
    comp = sorted(glob.glob(COMP + "*.jpg"))
    if not comp:
        print("no competitor thumbnails, feed mock skipped")
        return
    tiles = [Image.open(c).convert("RGB") for c in comp]
    ours = [im for _, im in ims]
    order = [ours[0]] + tiles[:3] + [ours[1]] + tiles[3:]
    def fit(im, w, h):
        return crop_bg(im, 1.0, 0.5, 0.5) if False else im.resize((w, h), Image.LANCZOS)
    big_w, big_h, gap = 320, 180, 8
    cols = 3
    rows = (len(order) + cols - 1) // cols
    sw, sh2 = 168, 94
    small_rows = (len(order) + 5) // 6
    m = Image.new("RGB", (cols * (big_w + gap) + gap + 60, rows * (big_h + gap) + gap + small_rows * (sh2 + gap) + 30), (15, 15, 15))
    for i, im in enumerate(order):
        m.paste(fit(im, big_w, big_h), (gap + (i % cols) * (big_w + gap), gap + (i // cols) * (big_h + gap)))
    y0 = rows * (big_h + gap) + gap + 20
    for i, im in enumerate(order):
        m.paste(fit(im, sw, sh2), (gap + (i % 6) * (sw + gap), y0 + (i // 6) * (sh2 + gap)))
    m.save(OUT + "feed_mock.jpg", quality=88)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    ims = [(v["name"], build(v)) for v in VARIANTS]
    sheet(ims)
    feed_mock(ims)
