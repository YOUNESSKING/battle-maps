"""Geronimo #29 thumbnail A (MAIN) = the In The Margins merge, built on OUR look (after tools/make_thumb_margins_lb.py, #27 critics 8.6/8.0).
Differences from In The Margins (and from #27's A, whose layout critic 2 found close to theirs): the caption sits TOP-left, the map story runs
along the bottom-left, the portrait keeps his rifle (the real photo), and the route ends on a TO FLORIDA tag.
- background: OUR painted Style W map of the real border country (assets/border_m.jpg + border_hd_lift relief + carved rivers from
  border_m_water.png), toned warm (ochre desert) and darkened; geo-true placement from assets/border.json (web mercator, zoom 9).
- the 1886 US-Mexico line drawn dashed at its real course (31 deg 20' N to 108 deg 12' W, north to 31 deg 47' N, east to the Rio Grande).
- unit blocks in our film's style: blue cavalry (diagonal = cavalry) on the US side, a small red group in the Sierra Madre.
- ONE red hand-drawn wobbly route with a glowing dot from the Sierra Madre (near the Bavispe, where Gatewood found the band) north to
  Skeleton Canyon (31.59 N, 109.05 W; surrender 4 Sep 1886), then on north-east/east behind the portrait; cream tags
  SKELETON CANYON · 1886 and TO FLORIDA ->.
- the REAL A. F. Randall 1886 studio portrait (public domain; rembg cut, tools/make_thumb_cut_ge.py; tone only, no repaint) on an oxblood
  circle with our thick gold ring, head breaking out of the top; face (hairline-chin) ~40 % of the frame height.
- caption NEVER CAUGHT / DIED A PRISONER (PRISONER red) / WHAT HISTORY LEFT OUT · 1886–1909 on cream strips with our gold hairline.
usage (from geronimo/): python3 tools/make_thumb_margins_ge.py  -> youtube/thumb_A.jpg"""
import math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; CIN = "tools/cinzel-600.ttf"
rng = np.random.default_rng(29)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
# ---------------- geo (border.json: zoom 9, origin world px 24319,52780, 2880x1620; _m art is 2x) ----------------
Z = 256 * 2 ** 9; OX, OY = 24319, 52780
def ll(lat, lon):
    x = (lon + 180) / 360 * Z - OX; s = math.sin(math.radians(lat)); y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * Z - OY; return x, y
CW = 2207; CH = CW * H / W; sc = W / CW                                         # crop in 2880-px map units (scale 0.58)
_sx, _sy = ll(31.59, -109.05); X0, Y0 = _sx - 500 / sc, _sy - 360 / sc               # Skeleton Canyon lands at thumb (500, 360)
assert X0 >= 0 and Y0 >= 0 and X0 + CW <= 2880 and Y0 + CH <= 1620, (X0, Y0)
def g2t(lat, lon): x, y = ll(lat, lon); return ((x - X0) * sc, (y - Y0) * sc)
box2 = (int(X0 * 2), int(Y0 * 2), int((X0 + CW) * 2), int((Y0 + CH) * 2))
paint = Image.open("assets/border_m.jpg").convert("RGB").crop(box2).resize((W, H), Image.LANCZOS)
rel = Image.open("assets/border_hd_lift.jpg").convert("L").crop(box2).resize((W, H), Image.LANCZOS)
wat = Image.open("assets/border_m_water.png").split()[3].crop((X0, Y0, int(X0 + CW), int(Y0 + CH))).resize((W, H), Image.LANCZOS)
p = np.array(paint).astype(np.float32) / 255; r = np.array(rel).astype(np.float32) / 255; wm = np.array(wat).astype(np.float32) / 255
r = (r - r.mean()) / (r.std() + 1e-6)
lum = p @ np.array([0.3, 0.59, 0.11], np.float32)
base = np.stack([lum * 1.10 + 0.03, lum * 0.95 + 0.018, lum * 0.74 + 0.012], -1) * 0.92  # olive -> warm desert ochre, a touch cooler (round 3)
base = base * (1 + 0.24 * r[..., None])                                         # painted relief
wm_s = cv2.GaussianBlur(wm, (0, 0), 0.8)
bank = cv2.GaussianBlur(wm, (0, 0), 2.5)[..., None]; base = base * (1 - 0.35 * np.clip(bank * 2.2, 0, 1))
base = base * (1 - wm_s[..., None]) + np.array([0.32, 0.50, 0.60], np.float32) * wm_s[..., None]
vig = 1 - 0.62 * np.clip(((xx - 420) / 820) ** 2 + ((yy - 520) / 560) ** 2, 0, 1); base = base * vig[..., None] * 0.86
base = base + np.array([-0.02, 0.0, 0.045], np.float32) * (1 - np.clip(lum * 2.0, 0, 1))[..., None]   # blue-grey night shadows (recipe: dark terrain, night tones)
_b8 = np.clip(base * 255, 0, 255).astype(np.uint8); _g = cv2.cvtColor(_b8, cv2.COLOR_RGB2GRAY).astype(np.float32)   # remove the painted railroad line at top centre (it read as a crack)
_m = np.zeros((H, W), np.uint8); _roi = (_g - cv2.GaussianBlur(_g, (0, 0), 4)) < -5; _m[170:235, 590:860] = _roi[170:235, 590:860]
_m = cv2.dilate(_m, np.ones((5, 5), np.uint8)); base = cv2.inpaint(_b8, _m, 6, cv2.INPAINT_TELEA).astype(np.float32) / 255
im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA")
def carved(im, xy, text, size, fill=(244, 222, 160), anchor="la", ang=0):
    f = ImageFont.truetype(CIN, size); L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 255), anchor=anchor, stroke_width=4, stroke_fill=(0, 0, 0, 255))
    ImageDraw.Draw(L).text(xy, text, font=f, fill=fill + (255,), anchor=anchor, stroke_width=1, stroke_fill=(60, 36, 12))
    if ang: g = g.rotate(ang, center=xy, resample=Image.BICUBIC); L = L.rotate(ang, center=xy, resample=Image.BICUBIC)
    return Image.alpha_composite(Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(4))), L)
# ---------------- unit blocks (our film's style) ----------------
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
for c, a in [((150, 428), 6), ((340, 420), -8)]:                              # US cavalry on the US side (Arizona)
    im = block(im, c, BLUE, 72, 39, a, True)
for c, a in [((380, 682), 10), ((572, 688), -6)]:                             # Lawton's column on the band's trail in the Sierra Madre (behind them, to the south)
    im = block(im, c, BLUE, 72, 39, a, True)
for c, a in [((420, 612), 12), ((532, 634), -8)]:                             # the small band in the Sierra Madre
    im = block(im, c, RED, 69, 39, a)
# ---------------- ONE red hand-drawn route: Sierra Madre -> Skeleton Canyon -> east (to Florida) ----------------
route = [g2t(*q) for q in [(30.50, -109.17), (30.70, -109.34), (30.95, -109.30), (31.20, -109.18), (31.42, -109.10), (31.59, -109.05),
                           (31.66, -108.85), (31.70, -108.45), (31.71, -108.0), (31.70, -107.5), (31.69, -107.0)]]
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
CX, CY, CR = 975, 560, 310; S = 3
sx_, sy_ = g2t(31.59, -109.05); _i = int(np.argmin(np.hypot(pts[:, 0] - sx_, pts[:, 1] - sy_)))   # pin the line exactly THROUGH Skeleton Canyon
_wgt = np.exp(-((np.arange(L) - _i) / 25.0) ** 2)[:, None]; pts = pts + _wgt * (np.array([sx_, sy_]) - pts[_i])
_in = np.nonzero(np.hypot(pts[:, 0] - CX, pts[:, 1] - CY) < CR + 30)[0]; pts = pts[:_in[0]] if len(_in) else pts   # the arrowhead ends AT the gold ring
lay = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); seq = [tuple(q * S) for q in pts]
for i in range(len(seq) - 1):
    wdt = S * (9.5 + 1.6 * math.sin(i * 0.17) + 1.2 * rng.random())
    d.line([seq[i], seq[i + 1]], fill=(228, 32, 26, 255), width=int(wdt)); d.ellipse([seq[i][0] - wdt / 2, seq[i][1] - wdt / 2, seq[i][0] + wdt / 2, seq[i][1] + wdt / 2], fill=(228, 32, 26, 255))
lay = lay.resize((W, H), Image.LANCZOS); a_ = lay.split()[3]
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 180)), (4, 6), a_); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4)))
gl = Image.new("RGBA", (W, H), (255, 70, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.5))); im = Image.alpha_composite(im, gl)
im = Image.alpha_composite(im, lay)
gx, gy = pts[0]
for rr, al in [(38, 50), (24, 90), (14, 170)]:
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([gx - rr, gy - rr, gx + rr, gy + rr], fill=(255, 130, 80, al)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(rr * 0.5)))
ImageDraw.Draw(im).ellipse([gx - 10, gy - 10, gx + 10, gy + 10], fill=(255, 238, 222, 255), outline=(228, 32, 26, 255), width=4)
ImageDraw.Draw(im).ellipse([sx_ - 15, sy_ - 15, sx_ + 15, sy_ + 15], fill=(248, 234, 196, 255), outline=(40, 20, 10, 255), width=4)   # Skeleton Canyon: a big ivory ring ON the route
ImageDraw.Draw(im).ellipse([sx_ - 6, sy_ - 6, sx_ + 6, sy_ + 6], fill=(200, 26, 22, 255))
ex, ey = pts[-1]; bx, by = pts[-10]; _a = math.atan2(ey - by, ex - bx); hl, hw = 30, 19           # arrowhead at the gold ring
_hd = [(ex + math.cos(_a) * hl * 0.6, ey + math.sin(_a) * hl * 0.6), (ex - math.cos(_a) * hl * 0.4 + math.cos(_a + math.pi / 2) * hw, ey - math.sin(_a) * hl * 0.4 + math.sin(_a + math.pi / 2) * hw),
       (ex - math.cos(_a) * hl * 0.4 - math.cos(_a + math.pi / 2) * hw, ey - math.sin(_a) * hl * 0.4 - math.sin(_a + math.pi / 2) * hw)]
_hs = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(_hs).polygon([(x + 4, y + 6) for x, y in _hd], fill=(0, 0, 0, 170)); im = Image.alpha_composite(im, _hs.filter(ImageFilter.GaussianBlur(3)))
ImageDraw.Draw(im).polygon(_hd, fill=(228, 32, 26, 255), outline=(120, 12, 10, 255))
def tag(im, xy, txt, size, arrow=False, ang=0, anchor="lm"):
    f = ImageFont.truetype(CIN, size); T = Image.new("RGBA", (900, 140), (0, 0, 0, 0)); td = ImageDraw.Draw(T); tw = td.textlength(txt, font=f); x0 = 30; yc = 70
    ar = [(x0 + tw + 12, yc - 6), (x0 + tw + 30, yc - 6), (x0 + tw + 30, yc - 15), (x0 + tw + 48, yc), (x0 + tw + 30, yc + 15), (x0 + tw + 30, yc + 6), (x0 + tw + 12, yc + 6)]
    shd = Image.new("RGBA", T.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(shd); sd.text((x0, yc), txt, font=f, fill=(0, 0, 0, 255), anchor="lm", stroke_width=6, stroke_fill=(0, 0, 0, 255))
    if arrow: sd.polygon(ar, fill=(0, 0, 0, 255), outline=(0, 0, 0, 255), width=6); td.polygon(ar, fill=(248, 226, 160, 255))
    td.text((x0, yc), txt, font=f, fill=(248, 226, 160, 255), anchor="lm", stroke_width=1, stroke_fill=(248, 226, 160, 255))
    T = Image.alpha_composite(shd.filter(ImageFilter.GaussianBlur(4)), T)
    if ang: T = T.rotate(ang, center=(x0, yc), resample=Image.BICUBIC)
    full = tw + (48 if arrow else 0)
    ox = xy[0] - x0 - (full if anchor == "rm" else 0); im.alpha_composite(T, (int(ox), int(xy[1] - yc))); return im, full
im, _ = tag(im, (sx_ - 24, sy_ + 2), "SKELETON CANYON · 1886", 34, anchor="rm")
e0, e1 = g2t(31.70, -108.45), g2t(31.71, -108.0); ang_e = -math.degrees(math.atan2(e1[1] - e0[1], e1[0] - e0[0]))
im, tw_f = tag(im, (532, e0[1] + 40), "TO FLORIDA", 30, arrow=False, ang=ang_e)
print("SC", (round(sx_), round(sy_)), "start", (round(gx), round(gy)), "florida tag x", round(e0[0] - 30), "->", round(e0[0] - 30 + tw_f))
# dark glow behind the head so the hair separates from the map
_dg = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(_dg).ellipse([840, 0, 1260, 360], fill=(14, 9, 4, 210)); im = Image.alpha_composite(im, _dg.filter(ImageFilter.GaussianBlur(45)))
# ---------------- portrait on an oxblood circle with our gold ring, head breaking out ----------------
shc = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(shc).ellipse([CX - CR - 4, CY - CR + 10, CX + CR, CY + CR + 10], fill=(0, 0, 0, 210)); im = Image.alpha_composite(im, shc.filter(ImageFilter.GaussianBlur(18)))
circ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); cd = ImageDraw.Draw(circ)
cd.ellipse([CX - CR - 12, CY - CR - 12, CX + CR + 12, CY + CR + 12], fill=(110, 76, 22, 255)); cd.ellipse([CX - CR - 10, CY - CR - 10, CX + CR + 10, CY + CR + 10], fill=(222, 176, 78, 255)); cd.ellipse([CX - CR - 2, CY - CR - 2, CX + CR + 2, CY + CR + 2], fill=(110, 76, 22, 255))
cd.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=(140, 14, 18, 255)); im = Image.alpha_composite(im, circ)
cg = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(cg).ellipse([CX - CR * 0.7, CY - CR * 0.75, CX + CR * 0.5, CY + CR * 0.2], fill=(220, 40, 34, 120)); im = Image.alpha_composite(im, cg.filter(ImageFilter.GaussianBlur(60)))
cut = Image.open("youtube/thumb/ge_randall_cut.png").convert("RGBA")
FT, FB, FXc = 360, 750, 840; FACE = 276; s_ = FACE / (FB - FT)             # hairline-to-chin 276 px = 38 % of 720
cut = cut.resize((int(cut.width * s_), int(cut.height * s_)), Image.LANCZOS)
al = np.array(cut.split()[3]); al = cv2.erode(al, np.ones((3, 3), np.uint8))
rgb = np.array(cut.convert("RGB")).astype(np.float32) / 255
g_ = rgb @ np.array([0.3, 0.59, 0.11], np.float32)
g_ = np.clip((g_ - 0.05) * 1.20, 0, 1); g_ = 0.5 + (g_ - 0.5) * 1.10; g_ = np.clip(g_, 0, 1) ** 0.90
sep = np.stack([g_ * 1.07 + 0.035, g_ * 0.91 + 0.018, g_ * 0.70], -1)
HL = 168
_y = (np.arange(sep.shape[0])[:, None] * 1.0 + int(HL - FT * s_))                # thumbnail y of each cut row
_burn = 1 - 0.42 * np.clip((_y - 470) / 250.0, 0, 1) ** 1.2; sep = sep * _burn[..., None]   # tone only: the shirt steps back so the face is the brightest thing
_x = (np.arange(sep.shape[1])[None, :] * 1.0 + int(1040 - FXc * s_))           # thumbnail x of each cut column
_d = np.sqrt(((_x - 1004) / 225.0) ** 2 + ((_y - 400) / 330.0) ** 2)
# round 3: a hard clean cutout (no oval fade); rifle kept
cut = Image.fromarray(np.clip(sep * 255, 0, 255).astype(np.uint8)).convert("RGBA"); cut.putalpha(Image.fromarray(al))                                                                      # hairline y; circle top y = CY-CR = 266
px0 = int(1040 - FXc * s_); py0 = int(HL - FT * s_)
big = Image.new("RGBA", (W + 4000, H + 4000), (0, 0, 0, 0)); big.alpha_composite(cut, (px0 + 2000, py0 + 2000)); lay = big.crop((2000, 2000, 2000 + W, 2000 + H))
mk = Image.new("L", (W, H), 0); md = ImageDraw.Draw(mk); md.rectangle([0, 0, W, H], fill=255)   # no clip: head and shoulders break the gold ring
lay.putalpha(ImageChops.multiply(lay.split()[3], mk.filter(ImageFilter.GaussianBlur(0.8))))
a2 = lay.split()[3]; rim = Image.new("RGBA", (W, H), (255, 214, 150, 0)); rim.putalpha(ImageChops.subtract(a2, a2.filter(ImageFilter.MinFilter(5))).point(lambda v: int(v * 0.45)))
shp = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shp.paste(Image.new("RGBA", (W, H), (30, 0, 0, 170)), (-9, 9), a2); im = Image.alpha_composite(im, shp.filter(ImageFilter.GaussianBlur(10)))
im = Image.alpha_composite(im, lay); im = Image.alpha_composite(im, rim)
_bv = (np.clip((yy - 590) / 130.0, 0, 1) ** 1.3 * np.clip((xx - 620) / 120.0, 0, 1) * 205).astype(np.uint8)   # dark vignette at the bottom: the shirt sinks into shadow
_bl = Image.new("RGBA", (W, H), (10, 4, 4, 0)); _bl.putalpha(Image.fromarray(_bv)); im = Image.alpha_composite(im, _bl)
# ---------------- caption (top-left): cream strips with our gold hairline + black line 3 ----------------
GOLD = (196, 152, 64)
def strip_line(im, x, y, parts, size, pad=(16, 7), bg=(244, 236, 216)):
    f = ImageFont.truetype(AN, size); d = ImageDraw.Draw(im)
    tw = sum(d.textlength(t, font=f) for t, _ in parts); bb = f.getbbox("NEVRCAUGHTDIPSO"); hgt = bb[3] - bb[1]; x1 = x + tw + 2 * pad[0]; y1 = y + hgt + 2 * pad[1]
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([x + 5, y + 7, x1 + 5, y1 + 7], fill=(0, 0, 0, 180)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(im); d.rectangle([x, y, x1, y1], fill=bg + (255,)); d.rectangle([x + 4, y + 4, x1 - 4, y1 - 4], outline=GOLD + (255,), width=2)
    cx = x + pad[0]
    for t, col in parts: d.text((cx, y + pad[1] - bb[1]), t, font=f, fill=col + (255,)); cx += d.textlength(t, font=f)
    return im, (x, y, x1, y1)
INK, CRED = (18, 14, 12), (196, 20, 18)
im, b1 = strip_line(im, 30, 24, [("NEVER CAUGHT", INK)], 104)
im, b2 = strip_line(im, 30, b1[3] + 8, [("DIED A ", INK), ("PRISONER", CRED)], 86)
t3 = "WHAT HISTORY LEFT OUT · 1886–1909"; f3 = ImageFont.truetype(AN, 40); d = ImageDraw.Draw(im)
right = max(b1[2], b2[2]); target = right - 30 - 28; ws = [d.textlength(c, font=f3) for c in t3]; trk = max(0, (target - sum(ws)) / (len(t3) - 1)); bb3 = f3.getbbox(t3)
y3 = b2[3] + 8; y3b = y3 + (bb3[3] - bb3[1]) + 16; d.rectangle([30, y3, right, y3b], fill=(12, 9, 8, 255)); d.line([30, y3b - 3, right, y3b - 3], fill=GOLD + (255,), width=2)
x = 44
for c, w_ in zip(t3, ws): d.text((x, y3 + 8 - bb3[1]), c, font=f3, fill=(246, 242, 232, 255), stroke_width=1, stroke_fill=(246, 242, 232, 255)); x += w_ + trk
print("caption", b1, b2, (30, y3, right, y3b))
gr = rng.normal(0, 4.5, (H, W, 1)).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); out.save("youtube/thumb_A.jpg", quality=92)
