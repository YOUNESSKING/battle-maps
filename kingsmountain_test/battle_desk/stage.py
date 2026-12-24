"""Kings Mountain test, the battle on the new painted map (full frame, no desk): frames of the map at a camera framing, with the 2h unit boxes
(STYLE_LOCK 2h) and the battle's marks drawn at their SCREEN size, as the film's engine keeps them (a box is about 71 x 45 px on a 1920 frame at
every zoom). Used by make_sheet.py. Positions are kmridge map px from moments.json (the finished film's own scenes)."""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(K); R = os.path.dirname(T)
WIN = (960.0, 470.0, 960.0, 540.0); MAPW = 5760; S = MAPW / WIN[2]
RED, BLUE, EDGE, INK = (212, 71, 47), (30, 63, 148), (246, 238, 218), (30, 24, 16)          # 2h: #d4472f, #1e3f94, #f6eeda
FD = f"{R}/research/style_tests/roads_towns/towns/fonts"; GAR = f"{FD}/eb-garamond-latin-600-normal.ttf"; CIN = f"{FD}/cinzel-latin-600-normal.ttf"
FW, FH = 1920, 1080
class Frame:
    """a 1920 x 1080 view of the map: centre and width in kmridge map px"""
    def __init__(s, mp, cx, cy, wmap):
        s.k = FW / wmap; s.x0 = cx - wmap / 2; s.y0 = cy - wmap * FH / FW / 2
        px0, py0 = (s.x0 - WIN[0]) * S, (s.y0 - WIN[1]) * S; pw = wmap * S; ph = pw * FH / FW
        s.im = mp.crop((int(px0), int(py0), int(px0 + pw), int(py0 + ph))).resize((FW, FH), Image.LANCZOS).convert("RGBA")
    def xy(s, p): return ((p[0] - s.x0) * s.k, (p[1] - s.y0) * s.k)
def box_png(side, kind="inf", grey=False, k=1.0, shadow=True):
    """one unit box at screen size (71 x 45 px on a 1920 frame): side colour, cream edge, cream cross (foot) or one diagonal (mounted), a soft shadow"""
    q = 2; w, h = int(71 * k * q), int(45 * k * q); pad = 14 * q; im = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([pad + 3 * q, pad + 5 * q, pad + w + 3 * q, pad + h + 5 * q], fill=(0, 0, 0, 150)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4 * q)))
    d = ImageDraw.Draw(im); col = RED if side == "red" else BLUE
    if grey: g = int(.3 * col[0] + .59 * col[1] + .11 * col[2]); col = tuple(int(.25 * c + .75 * (g * .9 + 40)) for c in col)
    d.rectangle([pad - q, pad - q, pad + w + q, pad + h + q], fill=INK + (255,)); d.rectangle([pad, pad, pad + w, pad + h], fill=EDGE + (255,)); e = int(4.2 * k * q); d.rectangle([pad + e, pad + e, pad + w - e, pad + h - e], fill=col + (255,))
    lw = int(3.6 * k * q); d.line([pad + e, pad + e, pad + w - e, pad + h - e], fill=EDGE + (255,), width=lw)
    if kind == "inf": d.line([pad + e, pad + h - e, pad + w - e, pad + e], fill=EDGE + (255,), width=lw)
    d.rectangle([pad, pad, pad + w, pad + h], outline=EDGE + (255,), width=e)
    return im.resize((im.width // q, im.height // q), Image.LANCZOS)
def put(layer, sprite, xy, rot=0, alpha=1.0):
    if rot: sprite = sprite.rotate(rot, resample=Image.BICUBIC, expand=True)
    if alpha < 1: sprite = sprite.copy(); sprite.putalpha(sprite.split()[3].point(lambda v: int(v * alpha)))
    layer.alpha_composite(sprite, (int(round(xy[0] - sprite.width / 2)), int(round(xy[1] - sprite.height / 2))))
def flag_png():
    """a small white pennant on a staff, as the film's white flags"""
    q = 3; im = Image.new("RGBA", (60 * q, 64 * q), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x0 = 8 * q
    d.line([x0, 3 * q, x0, 62 * q], fill=INK + (255,), width=3 * q); pts = [(x0, 4 * q), (x0 + 42 * q, 7 * q), (x0 + 35 * q, 16 * q), (x0 + 43 * q, 26 * q), (x0, 29 * q)]
    d.polygon(pts, fill=(244, 240, 228, 255)); d.line(pts + [pts[0]], fill=INK + (255,), width=q)
    return im.resize((60, 64), Image.LANCZOS)
def moment(fr, m, names=None, tags=True, extra_under=None, extra_over=None):
    """one battle moment on a frame: fallen boxes (grey), red and blue boxes, white flags; returns an RGB image"""
    L = Image.new("RGBA", (FW, FH), (0, 0, 0, 0))
    if extra_under: extra_under(L, fr)
    for k_, p in (m.get("fallen") or {}).items(): put(L, box_png("red", "cav" if k_ == "fg" else "inf", grey=True, shadow=False), fr.xy(p), rot=22 if k_ != "fg" else -28, alpha=.9)
    for k_, p in m["red"].items():
        if k_ == "fg" and m.get("fg"): continue
        put(L, box_png("red", "cav" if k_ == "fg" else "inf"), fr.xy(p))
    if m.get("fg"): put(L, box_png("red", "cav"), fr.xy(m["fg"]))
    for k_, p in m["blue"].items(): put(L, box_png("blue", "inf"), fr.xy(p))
    for k_ in m.get("flags", []):
        p = fr.xy(m["red"][k_]); put(L, flag_png(), (p[0] + 20, p[1] - 40))
    if tags and names:
        d = ImageDraw.Draw(L); f = ImageFont.truetype(GAR, 25)
        for k_, nm in names.items():
            p = m["blue"].get(k_) or m["red"].get(k_) or (m.get("fg") if k_ == "fg" else None)
            if p is None: continue
            x, y = fr.xy(p); d.text((x, y + 37), nm, font=f, fill=(244, 236, 214, 255), anchor="mm", stroke_width=3, stroke_fill=(24, 18, 12, 255))
    if extra_over: extra_over(L, fr)
    return Image.alpha_composite(fr.im, L).convert("RGB")
def label(im, text, sub=None, w=None):
    """a plain caption strip under a panel"""
    w = w or im.width; f = ImageFont.truetype(GAR, 30); f2 = ImageFont.truetype(GAR, 23); h = 50 + (30 if sub else 0); out = Image.new("RGB", (w, im.height + h), (24, 22, 20)); out.paste(im, (0, 0)); d = ImageDraw.Draw(out)
    d.text((14, im.height + 8), text, font=f, fill=(238, 230, 210))
    if sub: d.text((14, im.height + 44), sub, font=f2, fill=(190, 182, 164))
    return out
