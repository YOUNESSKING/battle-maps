"""Kings Mountain test, "the battle on the desk": the unit boxes (STYLE_LOCK 2h) and the battle's marks, drawn in the print's own px and laid on a
rendered desk plate through the plate's own lattice (where every print point is in the picture), as the film's plate mode glues its boxes.
Used by make_proof.py. Colours are laid AFTER the plate's grade, so a box measures exactly its 2h value on the paper."""
import json, math, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(K); R = os.path.dirname(T)
sys.path.insert(0, f"{R}/kingsmountain/desk/plate_tools"); import plate_colour as pc
W, H = 5760, 3240; WIN = (1010.0, 505.0, 871.0, 490.0); S = W / WIN[2]
RED, BLUE, EDGE, INK = (212, 71, 47), (30, 63, 148), (246, 238, 218), (30, 24, 16)          # 2h: #d4472f, #1e3f94, #f6eeda
BW, BH = 142, 90                                                                         # box in print px = 71 x 45 px on a 1920 frame at the battle view
FD = f"{R}/research/style_tests/roads_towns/towns/fonts"; GAR = f"{FD}/eb-garamond-latin-600-normal.ttf"; CIN = f"{FD}/cinzel-latin-600-normal.ttf"
def P(p): return ((p[0] - WIN[0]) * S, (p[1] - WIN[1]) * S)
def box_png(side, kind="inf", grey=False, k=1.0, shadow=True):
    """one unit box: side colour, cream edge, cream cross (infantry) or one diagonal (mounted), a soft shadow; RGBA"""
    w, h = int(BW * k), int(BH * k); pad = 26; im = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([pad + 6, pad + 9, pad + w + 6, pad + h + 9], fill=(0, 0, 0, 150)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(7)))
    d = ImageDraw.Draw(im); col = RED if side == "red" else BLUE
    if grey: g = int(.3 * col[0] + .59 * col[1] + .11 * col[2]); col = tuple(int(.25 * c + .75 * (g * .9 + 40)) for c in col)
    d.rectangle([pad - 2, pad - 2, pad + w + 2, pad + h + 2], fill=INK + (255,)); d.rectangle([pad, pad, pad + w, pad + h], fill=EDGE + (255,)); e = max(6, int(8 * k)); d.rectangle([pad + e, pad + e, pad + w - e, pad + h - e], fill=col + (255,))
    lw = max(5, int(7 * k)); d.line([pad + e, pad + e, pad + w - e, pad + h - e], fill=EDGE + (255,), width=lw)
    if kind == "inf": d.line([pad + e, pad + h - e, pad + w - e, pad + e], fill=EDGE + (255,), width=lw)
    d.rectangle([pad, pad, pad + w, pad + h], outline=EDGE + (255,), width=e)
    return im
def put(layer, sprite, xy, rot=0, alpha=1.0):
    if rot: sprite = sprite.rotate(rot, resample=Image.BICUBIC, expand=True)
    if alpha < 1: sprite = sprite.copy(); sprite.putalpha(sprite.split()[3].point(lambda v: int(v * alpha)))
    layer.alpha_composite(sprite, (int(xy[0] - sprite.width / 2), int(xy[1] - sprite.height / 2)))
def flag_png(k=1.0):
    """a small white pennant on a staff, as the film's white flags"""
    im = Image.new("RGBA", (int(150 * k), int(170 * k)), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x0 = int(22 * k)
    d.line([x0, int(8 * k), x0, int(165 * k)], fill=INK + (255,), width=max(4, int(7 * k)))
    pts = [(x0, 10 * k), (x0 + 110 * k, 18 * k), (x0 + 92 * k, 42 * k), (x0 + 112 * k, 68 * k), (x0, 74 * k)]; d.polygon(pts, fill=(244, 240, 228, 255), outline=INK + (255,)); d.line(pts + [pts[0]], fill=INK + (255,), width=3)
    return im
def moment_layer(m, labels=True, names=None, extra=None):
    """everything of one battle moment, in print px (RGBA 5760 x 3240)"""
    L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); names = names or {}
    for k_, p in (m.get("fallen") or {}).items(): put(L, box_png("red", "cav" if k_ == "fg" else "inf", grey=True, shadow=False), P(p), rot=24 if k_ != "fg" else -30, alpha=.9)
    for k_, p in m["red"].items(): put(L, box_png("red", "inf"), P(p))
    if m.get("fg"): put(L, box_png("red", "cav"), P(m["fg"]))
    elif "fg" in m["red"]: put(L, box_png("red", "cav"), P(m["red"]["fg"]))
    for k_, p in m["blue"].items(): put(L, box_png("blue", "inf"), P(p))
    for k_ in m.get("flags", []):
        p = P(m["red"][k_]); put(L, flag_png(1.0), (p[0] + 40, p[1] - 95))
    if extra: extra(L)
    if labels:
        d = ImageDraw.Draw(L); f = ImageFont.truetype(GAR, 62)
        for k_, p in m["blue"].items():
            if k_ in names:
                x, y = P(p); d.text((x, y + 82), names[k_], font=f, fill=(244, 236, 214, 255), anchor="mm", stroke_width=6, stroke_fill=(24, 18, 12, 255))
    return L
def plate(name, sheet=f"{K}/build/battle_sheet.jpg", pd="/home/user/kits/first-light/work_kingsmountain/battle", warmth=None):
    """a rendered desk plate, graded as the film grades its plates (plate_colour.py: the map back to the colours of its sheet), + the map of print px for every picture px"""
    c = json.load(open(f"{pd}/{name}.corners.json")); im = Image.open(f"{pd}/{name}.png").convert("RGB"); w, h = im.size; raw = np.asarray(im); s = np.asarray(Image.open(sheet).convert("RGB"))
    lat = np.array(c["print_grid"]["points"], "float32"); k2 = pc.fit(raw, lat, s); uv, mask = pc.uv_mask(lat, w, h)
    out = pc.apply(raw, uv, mask, k2, pc.LEVEL, base=raw) if warmth is None else pc.apply(raw, uv, mask, k2, pc.LEVEL, base=raw, warmth=warmth)
    return Image.fromarray(out), uv, mask, c
def glue(pic, uv, mask, layer, shade=None):
    """lay a print-px RGBA layer on the plate picture (perspective and the sheet's folds come from the lattice)"""
    a = np.asarray(layer); mx = (uv[..., 0] * W).astype(np.float32); my = (uv[..., 1] * H).astype(np.float32)
    w_ = cv2.remap(a, mx, my, cv2.INTER_AREA if a.shape[1] > 2 * uv.shape[1] else cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0).astype(np.float32)
    al = w_[..., 3:] / 255 * (mask[..., None] if mask.ndim == 2 else mask); rgb = w_[..., :3]
    if shade is not None: rgb = rgb * shade[..., None]
    return Image.fromarray(np.clip(np.asarray(pic).astype(np.float32) * (1 - al) + rgb * al, 0, 255).astype(np.uint8))
