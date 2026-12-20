"""Little Bighorn thumbnail A (MAIN) = the In The Margins merge, round 2 (critic r1: less Margins copy, more OUR look).
OUR warm painted Style W map of the real valley (assets/lbwide_m.jpg + lbwide_hd_lift relief + carved river from lbwide_m_water.png), darkened but warm;
big unit blocks in our film's style (blue cavalry on the east bluffs + Reno Hill, red along the village on the west bank) with soft drop shadows;
ONE red hand-drawn wobbly route (~10 px) with a glowing dot, heading east-south-east behind the portrait, with a cream tag TO THE BLACK HILLS -> along it (no Black Hills on the valley map);
the REAL D. F. Barry c.1883 photograph of Sitting Bull (public domain; rembg cut, tools/make_thumb_cut_lb.py; tone only) on an oxblood circle with a thick gold ring (brand mark),
head breaking out of the top; caption THEY WON / THEN LOST IT ALL / WHAT HISTORY LEFT OUT · 1876-1980 on cream strips with our gold hairline (date-plate brand mark).
usage (from littlebighorn/): python3 tools/make_thumb_margins_lb.py  -> youtube/thumb_A.jpg"""
import math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; CIN = "../research/style_tests/roads_towns/towns/fonts/cinzel-latin-600-normal.ttf"
rng = np.random.default_rng(27)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
# ---------------- background: our painted map, warm but darkened ----------------
X0, Y0, CW = 2090, 775, 1300; CH = CW * H // W; sc = W / CW
def m2t(x, y): return ((x - X0) * sc, (y - Y0) * sc)
paint = Image.open("assets/lbwide_m.jpg").convert("RGB").crop((X0, Y0, X0 + CW, Y0 + CH)).resize((W, H), Image.LANCZOS)
rel = Image.open("assets/lbwide_hd_lift.jpg").convert("L").crop((X0, Y0, X0 + CW, Y0 + CH)).resize((W, H), Image.LANCZOS)
watA = Image.open("assets/lbwide_m_water.png").split()[3]
wat = watA.crop((X0 // 2, Y0 // 2, (X0 + CW) // 2, (Y0 + CH) // 2)).resize((W, H), Image.LANCZOS)
p = np.array(paint).astype(np.float32) / 255; r = np.array(rel).astype(np.float32) / 255; wm = np.array(wat).astype(np.float32) / 255
r = (r - r.mean()) / (r.std() + 1e-6)
base = p * np.array([1.02, 0.92, 0.70], np.float32) * 0.70                # warm (olive -> ochre), darkened
base = base * (1 + 0.20 * r[..., None])                                   # painted relief, a little stronger
wm_s = cv2.GaussianBlur(wm, (0, 0), 0.9)
bank = cv2.GaussianBlur(wm, (0, 0), 3.0)[..., None]; base = base * (1 - 0.35 * np.clip(bank * 2.2, 0, 1))   # carved dark banks
base = base * (1 - wm_s[..., None]) + np.array([0.30, 0.47, 0.56], np.float32) * wm_s[..., None]
vig = 1 - 0.60 * np.clip(((xx - 380) / 820) ** 2 + ((yy - 240) / 520) ** 2, 0, 1); base = base * vig[..., None]
im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA")
# river centre line (full-res map px) for placing the blocks
wfull = np.array(watA)
def rx(y):
    row = np.nonzero(wfull[int(y // 2), 1050:1350] > 128)[0]
    return (row.mean() + 1050) * 2 if len(row) else None
# ---------------- unit blocks: our style, big, aligned to the river, soft shadows ----------------
def block(im, c, col, w, h, ang=0, cav=False):
    S = 4; B = int(max(w, h) * 1.8); lay = Image.new("RGBA", (B * S, B * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); cx = cy = B * S / 2
    x0, y0, x1, y1 = cx - w * S / 2, cy - h * S / 2, cx + w * S / 2, cy + h * S / 2
    d.rectangle([x0, y0, x1, y1], fill=col + (255,), outline=(16, 10, 8, 255), width=int(2.5 * S))
    d.line([x0 + 3 * S, y0 + 3.5 * S, x1 - 3 * S, y0 + 3.5 * S], fill=tuple(min(255, v + 60) for v in col) + (255,), width=int(1.5 * S))
    if cav: d.line([x0 + 3 * S, y1 - 3 * S, x1 - 3 * S, y0 + 3 * S], fill=(244, 238, 226, 255), width=int(2.6 * S))
    lay = lay.rotate(ang, resample=Image.BICUBIC).resize((B, B), Image.LANCZOS)
    sh = Image.new("RGBA", lay.size, (0, 0, 0, 0)); sh.putalpha(lay.split()[3].point(lambda v: int(v * 0.6)))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(4)), (int(c[0] - B / 2 + 5), int(c[1] - B / 2 + 6)))
    im.alpha_composite(lay, (int(c[0] - B / 2), int(c[1] - B / 2))); return im
BLUE, RED = (54, 100, 204), (204, 40, 34)
_ys = np.arange(800, 1110, 10); _xs = np.array([rx(y) for y in _ys], float); _k = np.polyfit(_ys, _xs, 1)   # straight fit of the river's course
RANG = math.degrees(math.atan2(1.0, _k[0]))                                # river direction in image space (deg from +x, y down)
def along(y, off):
    x = np.polyval(_k, y); nx, ny = math.cos(math.radians(RANG + 90)), math.sin(math.radians(RANG + 90))   # unit normal (points west/left)
    return m2t(x - off * nx, y - off * ny), -RANG
for y in [860, 915, 970, 1025]:                                      # the village, strung along the west bank
    c, a = along(y, -70); im = block(im, c, RED, 50, 27, a)
for y in [880, 935, 990]:                                                  # Custer's battalion on the east bluffs
    c, a = along(y, 95); im = block(im, c, BLUE, 50, 27, a, True)
def carved(im, xy, text, size, fill=(244, 222, 160), anchor="la"):
    f = ImageFont.truetype(CIN, size); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 255), anchor=anchor, stroke_width=5, stroke_fill=(0, 0, 0, 255))
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(5))); ImageDraw.Draw(im).text(xy, text, font=f, fill=fill + (255,), anchor=anchor, stroke_width=1, stroke_fill=(60, 36, 12)); return im, f.getbbox(text, anchor=anchor)
# ---------------- ONE red hand-drawn route, glowing dot -> Black Hills ----------------
v0 = along(970, -70)[0]
route = [v0, (v0[0] + 34, v0[1] + 62), (v0[0] + 120, v0[1] + 96), (v0[0] + 225, v0[1] + 82), (v0[0] + 330, v0[1] + 58), (620, 280), (760, 294), (900, 312), (1010, 326)]   # east-south-east, behind the portrait: the Black Hills lie ~300 km SE
def catmull(P, n=40):
    P = [P[0]] + P + [P[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = [np.array(q, float) for q in P[i - 1:i + 3]]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(np.array(P[-2], float)); return np.array(out)
pts = catmull(route); L = len(pts)
wob = np.cumsum(rng.normal(0, 1.1, (L, 2)), axis=0); wob -= np.linspace(0, 1, L)[:, None] * wob[-1]
k = np.ones(9) / 9; wob = np.stack([np.convolve(wob[:, 0], k, "same"), np.convolve(wob[:, 1], k, "same")], 1); wob[:8] *= np.linspace(0, 1, 8)[:, None]; wob[-8:] *= np.linspace(1, 0, 8)[:, None]
pts = pts + wob * 1.3
S = 3; lay = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
seq = [tuple(q * S) for q in pts]
for i in range(len(seq) - 1):
    wdt = S * (9.5 + 1.6 * math.sin(i * 0.17) + 1.2 * rng.random())
    d.line([seq[i], seq[i + 1]], fill=(228, 32, 26, 255), width=int(wdt)); d.ellipse([seq[i][0] - wdt / 2, seq[i][1] - wdt / 2, seq[i][0] + wdt / 2, seq[i][1] + wdt / 2], fill=(228, 32, 26, 255))
ex, ey = pts[-1]; bx, by = pts[-12]; ang = math.atan2(ey - by, ex - bx); hl, hw = 34, 20
back = (ex - math.cos(ang) * hl, ey - math.sin(ang) * hl)
head = [(ex, ey), (back[0] + math.cos(ang + math.pi / 2) * hw, back[1] + math.sin(ang + math.pi / 2) * hw), (ex - math.cos(ang) * hl * 0.6, ey - math.sin(ang) * hl * 0.6),
        (back[0] - math.cos(ang + math.pi / 2) * hw, back[1] - math.sin(ang + math.pi / 2) * hw)]
pass   # no arrowhead: the line runs off the map
lay = lay.resize((W, H), Image.LANCZOS); a_ = lay.split()[3]
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 180)), (4, 6), a_); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4)))
gl = Image.new("RGBA", (W, H), (255, 70, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.5))); im = Image.alpha_composite(im, gl)
im = Image.alpha_composite(im, lay)
gx, gy = pts[0]
for rr, al in [(38, 50), (24, 90), (14, 170)]:
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([gx - rr, gy - rr, gx + rr, gy + rr], fill=(255, 130, 80, al)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(rr * 0.5)))
ImageDraw.Draw(im).ellipse([gx - 10, gy - 10, gx + 10, gy + 10], fill=(255, 238, 222, 255), outline=(228, 32, 26, 255), width=4)
# tag along the route, arrow pointing the same way (ESE), rotated to the route's angle
_ang = math.degrees(math.atan2(312 - 280, 900 - 620))
_f = ImageFont.truetype(CIN, 31); _txt = "TO THE BLACK HILLS"; _tl = Image.new("RGBA", (760, 120), (0, 0, 0, 0)); _td = ImageDraw.Draw(_tl)
_tw = _td.textlength(_txt, font=_f); _x0 = 20; _yc = 60
_ar = [(_x0 + _tw + 14, _yc - 7), (_x0 + _tw + 34, _yc - 7), (_x0 + _tw + 34, _yc - 16), (_x0 + _tw + 54, _yc), (_x0 + _tw + 34, _yc + 16), (_x0 + _tw + 34, _yc + 7), (_x0 + _tw + 14, _yc + 7)]
_sh = Image.new("RGBA", _tl.size, (0, 0, 0, 0)); _sd = ImageDraw.Draw(_sh); _sd.text((_x0, _yc), _txt, font=_f, fill=(0, 0, 0, 255), anchor="lm", stroke_width=6, stroke_fill=(0, 0, 0, 255)); _sd.polygon(_ar, fill=(0, 0, 0, 255), outline=(0, 0, 0, 255), width=6)
_td.text((_x0, _yc), _txt, font=_f, fill=(248, 226, 160, 255), anchor="lm", stroke_width=2, stroke_fill=(248, 226, 160, 255)); _td.polygon(_ar, fill=(248, 226, 160, 255))
_tl = Image.alpha_composite(_sh.filter(ImageFilter.GaussianBlur(4)), _tl).rotate(-_ang, resample=Image.BICUBIC, expand=True)
TX, TY = 392, 220   # left end of the tag, just above the route
im.alpha_composite(_tl, (TX, TY - _tl.height // 2 + 30))
_tx = TX + _tl.width
print("tag", TX, _tx)
# dark glow behind the head so the sepia hair separates from the brighter map
_dg = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(_dg).ellipse([800, 110, 1200, 470], fill=(14, 9, 4, 200)); im = Image.alpha_composite(im, _dg.filter(ImageFilter.GaussianBlur(45)))
# ---------------- portrait on a deep red circle (bleeds off right + bottom), head breaking out ----------------
CX, CY, CR = 1000, 548, 305
shc = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(shc).ellipse([CX - CR - 4, CY - CR + 10, CX + CR, CY + CR + 10], fill=(0, 0, 0, 210)); im = Image.alpha_composite(im, shc.filter(ImageFilter.GaussianBlur(18)))
circ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); cd = ImageDraw.Draw(circ)
cd.ellipse([CX - CR - 12, CY - CR - 12, CX + CR + 12, CY + CR + 12], fill=(110, 76, 22, 255)); cd.ellipse([CX - CR - 10, CY - CR - 10, CX + CR + 10, CY + CR + 10], fill=(222, 176, 78, 255)); cd.ellipse([CX - CR - 2, CY - CR - 2, CX + CR + 2, CY + CR + 2], fill=(110, 76, 22, 255))   # thick gold ring (brand mark)
cd.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=(140, 14, 18, 255)); im = Image.alpha_composite(im, circ)   # oxblood
cg = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(cg).ellipse([CX - CR * 0.7, CY - CR * 0.75, CX + CR * 0.5, CY + CR * 0.2], fill=(220, 40, 34, 120)); im = Image.alpha_composite(im, cg.filter(ImageFilter.GaussianBlur(60)))   # subtle lift behind the head
cut = Image.open("youtube/thumb/sb_barry_cut.png").convert("RGBA")
FT, FB, FXc = 905, 1395, 1085; FACE = 305; s_ = FACE / (FB - FT)            # hairline-to-chin 305 px = 42 % of 720
cut = cut.resize((int(cut.width * s_), int(cut.height * s_)), Image.LANCZOS)
al = np.array(cut.split()[3]); al = cv2.erode(al, np.ones((3, 3), np.uint8))   # trim the pale matte line on the hair edge
rgb = np.array(cut.convert("RGB")).astype(np.float32) / 255
g_ = rgb @ np.array([0.3, 0.59, 0.11], np.float32)
g_ = np.clip((g_ - 0.06) * 1.22, 0, 1); g_ = 0.5 + (g_ - 0.5) * 1.08; g_ = np.clip(g_, 0, 1) ** 0.92      # lifted contrast so the face pops on red
sep = np.stack([g_ * 1.07 + 0.035, g_ * 0.91 + 0.018, g_ * 0.70], -1)
cut = Image.fromarray(np.clip(sep * 255, 0, 255).astype(np.uint8)).convert("RGBA"); cut.putalpha(Image.fromarray(al))
px0 = int(CX - FXc * s_); py0 = int(186 - FT * s_)                         # hairline y~186, circle top y 243
big = Image.new("RGBA", (W + 4000, H + 4000), (0, 0, 0, 0)); big.alpha_composite(cut, (px0 + 2000, py0 + 2000)); lay = big.crop((2000, 2000, 2000 + W, 2000 + H))
mk = Image.new("L", (W, H), 0); md = ImageDraw.Draw(mk); md.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=255); md.rectangle([CX - 230, 0, CX + 230, CY - 40], fill=255)
lay.putalpha(ImageChops.multiply(lay.split()[3], mk.filter(ImageFilter.GaussianBlur(0.8))))
a2 = lay.split()[3]; rim = Image.new("RGBA", (W, H), (255, 214, 150, 0)); rim.putalpha(ImageChops.subtract(a2, a2.filter(ImageFilter.MinFilter(5))).point(lambda v: int(v * 0.45)))
shp = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shp.paste(Image.new("RGBA", (W, H), (30, 0, 0, 170)), (-9, 9), a2); im = Image.alpha_composite(im, shp.filter(ImageFilter.GaussianBlur(10)))
im = Image.alpha_composite(im, lay); im = Image.alpha_composite(im, rim)
# ---------------- caption: cream strips with our gold hairline + black line 3 ----------------
GOLD = (196, 152, 64)
def strip_line(im, x, y, parts, size, pad=(16, 7), bg=(244, 236, 216)):
    f = ImageFont.truetype(AN, size); d = ImageDraw.Draw(im)
    tw = sum(d.textlength(t, font=f) for t, _ in parts); bb = f.getbbox("THENLOSTITALLWY"); hgt = bb[3] - bb[1]; x1 = x + tw + 2 * pad[0]; y1 = y + hgt + 2 * pad[1]
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([x + 5, y + 7, x1 + 5, y1 + 7], fill=(0, 0, 0, 180)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(im); d.rectangle([x, y, x1, y1], fill=bg + (255,)); d.rectangle([x + 4, y + 4, x1 - 4, y1 - 4], outline=GOLD + (255,), width=2)
    cx = x + pad[0]
    for t, col in parts: d.text((cx, y + pad[1] - bb[1]), t, font=f, fill=col + (255,)); cx += d.textlength(t, font=f)
    return im, (x, y, x1, y1)
INK, CRED = (18, 14, 12), (196, 20, 18)
im, b1 = strip_line(im, 34, 412, [("THEY WON", INK)], 116)
im, b2 = strip_line(im, 34, b1[3] + 9, [("THEN ", INK), ("LOST IT ALL", CRED)], 94)
t3 = "WHAT HISTORY LEFT OUT · 1876-1980"; f3 = ImageFont.truetype(AN, 37); d = ImageDraw.Draw(im)
target = b2[2] - b2[0] - 28; ws = [d.textlength(c, font=f3) for c in t3]; trk = max(0, (target - sum(ws)) / (len(t3) - 1)); bb3 = f3.getbbox(t3)
y3 = b2[3] + 9; y3b = y3 + (bb3[3] - bb3[1]) + 16; d.rectangle([34, y3, b2[2], y3b], fill=(12, 9, 8, 255)); d.line([34, y3b - 3, b2[2], y3b - 3], fill=GOLD + (255,), width=2)
x = 48
for c, w_ in zip(t3, ws): d.text((x, y3 + 8 - bb3[1]), c, font=f3, fill=(246, 242, 232, 255)); x += w_ + trk
print("caption", b1, b2, (34, y3, b2[2], y3b))
gr = rng.normal(0, 4.5, (H, W, 1)).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); out.save("youtube/thumb_A.jpg", quality=93)
