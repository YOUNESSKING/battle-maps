"""Little Bighorn thumbnail B (Test & Compare) in the Grand Maneuver recipe (after hancock/tools/make_thumb_v10_hc.py; reference reference/thumbnails/example-B-*):
navy map (our lbwide map: river mask + faint relief), the REAL D. F. Barry c.1883 photograph of Sitting Bull on the LEFT (tighter crop than A, warm tone only, no repaint),
round 2: THEY WON (cream Anton, smaller) over the twist THEN LOST IT ALL (big Anton, LOST IT ALL bright red, dark outline); same words as A, red wax seal (plain wax, embossed 1876) at LITTLE BIGHORN ->
round 3: ONE smooth tapered glowing gold arc -> the BLACK HILLS as a greyed pine island with a small dark 1877 seal; no LITTLE BIGHORN label (the land lost; drawn in code).
usage (from littlebighorn/): python3 tools/make_thumb_v10_lb.py  -> youtube/thumb_B.jpg"""
import math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; CIN = "../research/style_tests/roads_towns/towns/fonts/cinzel-latin-600-normal.ttf"
rng = np.random.default_rng(76)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
# ---------------- navy map ----------------
wat = np.array(Image.open("assets/lbwide_m_water.png").split()[3].resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
rel = np.array(Image.open("assets/lbwide_hd_lift.jpg").convert("L").resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
hp = rel - cv2.GaussianBlur(rel, (0, 0), 3); hp = np.clip(-hp * 6, 0, 1)          # valley lines of the relief
navy = np.array([14, 28, 56], np.float32) / 255
base = np.ones((H, W, 3), np.float32) * navy
base = base * (0.85 + 0.3 * ((rel - rel.mean()) / (rel.std() + 1e-6))[..., None] * 0.25)
base += hp[..., None] * np.array([0.10, 0.15, 0.24], np.float32) * 0.55
wl = cv2.GaussianBlur(wat, (0, 0), 0.7); base = base * (1 - wl[..., None] * 0.7) + wl[..., None] * np.array([0.42, 0.55, 0.75], np.float32) * 0.7
vig = 1 - 0.45 * np.clip(((xx - 760) / 900) ** 2 + ((yy - 380) / 560) ** 2, 0, 1); base *= vig[..., None]
im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA")
# ---------------- portrait left (real photo, warm tone) ----------------
cut = Image.open("youtube/thumb/sb_barry_cut.png").convert("RGBA")
FT, FB, FXc = 905, 1395, 1085; FACE = 300; s_ = FACE / (FB - FT)
cut = cut.resize((int(cut.width * s_), int(cut.height * s_)), Image.LANCZOS)
rgb = np.array(cut.convert("RGB")).astype(np.float32) / 255; al = np.array(cut.split()[3])
g_ = rgb @ np.array([0.3, 0.59, 0.11], np.float32); g_ = np.clip((g_ - 0.03) * 1.15, 0, 1)
sep = np.stack([g_ * 1.08 + 0.035, g_ * 0.93 + 0.02, g_ * 0.74 + 0.005], -1)
cut = Image.fromarray(np.clip(sep * 255, 0, 255).astype(np.uint8)).convert("RGBA"); cut.putalpha(Image.fromarray(al)); cut = ImageEnhance.Contrast(cut).enhance(1.12)
PX, PY = 200, 228                                                      # face centre x, hairline y in the thumbnail
big = Image.new("RGBA", (W + 4000, H + 4000), (0, 0, 0, 0)); big.alpha_composite(cut, (int(PX - FXc * s_) + 2000, int(PY - FT * s_) + 2000)); lay = big.crop((2000, 2000, 2000 + W, 2000 + H))
fade = Image.fromarray((np.clip((yy - 125) / 100.0, 0, 1) ** 1.3 * 255).astype(np.uint8)); lay.putalpha(ImageChops.multiply(lay.split()[3], fade))
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 235)), (16, 12), lay.split()[3]); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(16)))
im = Image.alpha_composite(im, lay)
_a = lay.split()[3]; _e = ImageChops.subtract(_a, _a.filter(ImageFilter.MinFilter(5))).filter(ImageFilter.GaussianBlur(1))
_side = Image.fromarray((np.clip(1.2 - xx / 520.0, 0.25, 1) * np.clip(1.3 - yy / 600.0, 0.3, 1) * 255).astype(np.uint8))   # warm rim strongest on the top/left (hair) edge
_rim = Image.new("RGBA", (W, H), (242, 215, 160, 0)); _rim.putalpha(ImageChops.multiply(_e, _side).point(lambda v: int(v * 0.75))); im = Image.alpha_composite(im, _rim)
# ---------------- word + twist ----------------
def fit(font_path, text, width, start):
    s = start
    while ImageFont.truetype(font_path, s).getlength(text) > width: s -= 2
    return ImageFont.truetype(font_path, s)
def outlined(im, xy, parts, font, stroke=0, shadow=10):
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dg = ImageDraw.Draw(g); x = xy[0]
    for t, col in parts: dg.text((x + 7, xy[1] + 9), t, font=font, fill=(0, 0, 0, 210), stroke_width=stroke, stroke_fill=(0, 0, 0, 210)); x += font.getlength(t)
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(shadow))); d = ImageDraw.Draw(im); x = xy[0]
    for t, col in parts: d.text((x, xy[1]), t, font=font, fill=col + (255,), stroke_width=stroke, stroke_fill=(20, 6, 6, 255)); x += font.getlength(t)
    return im
RIGHT = 1252
f1 = fit(AN, "THEY WON", 520, 260); bb1 = f1.getbbox("THEY WON"); x1 = RIGHT - bb1[2]; y1 = 22 - bb1[1]
im = outlined(im, (x1, y1), [("THEY WON", (246, 238, 220))], f1)
TW = "THEN LOST IT ALL"; f2 = fit(AN, TW, 770, 260); bb2 = f2.getbbox(TW); x2 = RIGHT - bb2[2] - 6; y2 = 22 + (bb1[3] - bb1[1]) + 16 - bb2[1]
im = outlined(im, (x2, y2), [("THEN ", (246, 238, 220)), ("LOST IT ALL", (255, 44, 32))], f2, stroke=5)
twist_bot = y2 + bb2[3]
print("line1", (x1 + bb1[0], 22, RIGHT, 22 + bb1[3] - bb1[1]), "line2", (x2 + bb2[0], y2 + bb2[1], x2 + bb2[2], twist_bot))
# ---------------- Black Hills island: a dark pine-covered massif drawn in code, floating on mist, warm glow behind ----------------
IX, IY = 1070, 540; ww, ih = 410, 230; base_y = int(ih * 0.80)
xs = np.arange(ww, dtype=np.float32); u = (xs - ww / 2) / (ww / 2)
prof = (0.70 * np.exp(-((u + 0.02) / 0.62) ** 2) + 0.22 * np.exp(-((u + 0.38) / 0.20) ** 2) + 0.20 * np.exp(-((u - 0.30) / 0.18) ** 2) + 0.12 * np.exp(-((u - 0.02) / 0.10) ** 2))
prof = prof * np.clip(1 - u ** 8, 0, 1); prof = prof / prof.max()
top = base_y - prof * (base_y - 30) - 4 * np.sin(xs * 0.11) * prof                                   # silhouette (y of the ridge top per column)
isl = Image.new("RGBA", (ww, ih), (0, 0, 0, 0)); S = 3; pl = Image.new("RGBA", (ww * S, ih * S), (0, 0, 0, 0)); pd = ImageDraw.Draw(pl)
body = [(x * S, top[x] * S + 6 * S) for x in range(ww)] + [((ww - 1) * S, base_y * S), (0, base_y * S)]
pd.polygon(body, fill=(30, 36, 40, 255))
cand = []
for _ in range(2600):
    x = rng.uniform(0.02, 0.98) * ww; t_ = top[int(x)]
    if base_y - t_ < 6: continue
    y = rng.uniform(t_ + 4, base_y + 4); cand.append((y, x))
for x in np.linspace(4, ww - 5, 120): cand.append((top[int(x)] + 9 + rng.uniform(0, 4), x))   # a spiky crest of pines on the skyline
for y, x in sorted(cand):
    h_ = rng.uniform(14, 24); w_ = h_ * 0.36; lv = rng.uniform(0.6, 1.0); rim = np.clip(1 - (y - top[int(x)]) / 40, 0, 1)
    dark = (int(34 * lv), int(42 * lv), int(46 * lv), 255)
    lite = (int((70 + 60 * rim) * lv), int((82 + 62 * rim) * lv), int((88 + 66 * rim) * lv), 255)   # greyed, cold (the land that was lost)
    for k in range(3):
        t0 = k / 3.0; yb = (y - h_ * t0 * 0.5) * S; wk = w_ * (1 - t0 * 0.38) * S
        pd.polygon([(x * S - wk, yb), (x * S, yb - h_ * 0.55 * S), (x * S + wk, yb)], fill=dark)
        pd.polygon([(x * S + wk * 0.05, yb - 1), (x * S, yb - h_ * 0.55 * S), (x * S + wk, yb)], fill=lite)
pl = pl.resize((ww, ih), Image.LANCZOS)
fadeb = np.ones((ih, ww), np.float32); fadeb[base_y - 14:, :] = np.clip(1 - (np.arange(ih - base_y + 14)[:, None] / 22.0), 0, 1)
pa = np.array(pl).astype(np.float32); pa[..., 3] *= fadeb; isl = Image.fromarray(pa.astype(np.uint8))
ox, oy = int(IX - ww / 2), int(IY - base_y)
for rr, a in [(260, 80), (170, 110)]:
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([IX - rr, oy + base_y * 0.55 - rr * 0.6, IX + rr, oy + base_y * 0.55 + rr * 0.5], fill=(120, 140, 170, a // 2)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(rr * 0.42)))   # faint cold haze, no triumphant glow
im.alpha_composite(isl, (ox, oy))
mist = Image.new("RGBA", (W, H), (0, 0, 0, 0)); md = ImageDraw.Draw(mist)
for _ in range(55):
    mx = IX + rng.uniform(-ww * 0.56, ww * 0.56); my = oy + base_y + rng.uniform(-10, 10); r_ = rng.uniform(14, 30) * (1 - 0.5 * abs(mx - IX) / ww)
    md.ellipse([mx - r_ * 1.8, my - r_ * 0.5, mx + r_ * 1.8, my + r_ * 0.5], fill=(150, 162, 182, 105))
im = Image.alpha_composite(im, mist.filter(ImageFilter.GaussianBlur(8)))
ih_lab = oy + base_y + 22
# ---------------- seal + arrow ----------------
def seal(im, c, R, txt="1876", dull=1.0):
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); r2 = np.random.default_rng(5)
    for i in range(30):
        a = i / 30 * 2 * math.pi + r2.uniform(-0.05, 0.05); rr = R * r2.uniform(0.18, 0.34); d.ellipse([sx + math.cos(a) * R * 0.96 - rr, sy + math.sin(a) * R * 0.96 - rr, sx + math.cos(a) * R * 0.96 + rr, sy + math.sin(a) * R * 0.96 + rr], fill=(112, 8, 14, 255))
    d.ellipse([sx + R * 0.15 - R * 0.16, sy + R * 1.05 - R * 0.22, sx + R * 0.15 + R * 0.16, sy + R * 1.05 + R * 0.30], fill=(112, 8, 14, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.74, sy - R * 0.74, sx + R * 0.74, sy + R * 0.74], outline=(80, 6, 10, 255), width=5)
    f = ImageFont.truetype(CIN, int(R * 0.62)); t = txt
    d.text((sx + 2, sy + 3), t, font=f, fill=(70, 4, 8, 255), anchor="mm"); d.text((sx, sy), t, font=f, fill=(238, 214, 150, 255), anchor="mm")
    hl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([sx - R * 0.75, sy - R * 0.85, sx - R * 0.05, sy - R * 0.35], fill=(255, 210, 210, 80))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([sx - R + 6, sy - R + 11, sx + R + 6, sy + R + 11], fill=(0, 0, 0, 180))
    if dull < 1:   # a darker, dulled seal for the land taken in 1877
        la = np.array(lay).astype(np.float32); la[..., :3] *= dull; lay = Image.fromarray(la.astype(np.uint8)); hl = Image.new("RGBA", im.size, (0, 0, 0, 0))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(9))); im = Image.alpha_composite(im, lay); return Image.alpha_composite(im, hl.filter(ImageFilter.GaussianBlur(10)))
def glow_arrow(im, pts, w0, w1, S=3):
    Wb, Hb = W * S, H * S; (a, b, c, e) = [(x * S, y * S) for x, y in pts]; N = 220
    P = [((1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * e[0], (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * e[1]) for t in np.linspace(0, 1, N)]
    hl = w1 * S * 2.3; acc = 0; cutn = N - 1
    for i in range(N - 1, 0, -1):
        acc += math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])
        if acc >= hl * 0.8: cutn = i; break
    Q = P[:cutn + 1]; Lf, Rt = [], []
    for i in range(len(Q)):
        p0, p1 = Q[max(i - 1, 0)], Q[min(i + 1, len(Q) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); u = i / (len(Q) - 1)
        w = (w0 + (w1 - w0) * u) * S / 2 * (0.35 + 0.65 * min(1, u * 6))
        Lf.append((Q[i][0] + math.cos(ang + math.pi / 2) * w, Q[i][1] + math.sin(ang + math.pi / 2) * w)); Rt.append((Q[i][0] - math.cos(ang + math.pi / 2) * w, Q[i][1] - math.sin(ang + math.pi / 2) * w))
    ex, ey = P[-1]; ang = math.atan2(P[-1][1] - Q[-1][1], P[-1][0] - Q[-1][0]); bx, by = ex - math.cos(ang) * hl, ey - math.sin(ang) * hl; hw = w1 * S * 1.25
    nb = lambda f, s: (bx + math.cos(ang) * hl * f + math.cos(ang + math.pi / 2) * hw * s, by + math.sin(ang) * hl * f + math.sin(ang + math.pi / 2) * hw * s)
    poly = Lf + [nb(-0.12, 1.0), (ex, ey), nb(-0.12, -1.0)] + Rt[::-1]
    m = Image.new("L", (Wb, Hb), 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    gl = Image.new("RGBA", (Wb, Hb), (255, 196, 110, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(12 * S)).point(lambda v: int(min(255, v * 1.6) * 0.65)))
    sh = Image.new("RGBA", (Wb, Hb), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (Wb, Hb), (0, 0, 0, 150)), (5 * S, 8 * S), m)
    rim = Image.new("RGBA", (Wb, Hb), (176, 124, 40, 255)); rim.putalpha(m)
    body = Image.new("RGBA", (Wb, Hb), (246, 214, 132, 255)); body.putalpha(m.filter(ImageFilter.MinFilter(2 * S + 1)))
    lay = Image.alpha_composite(Image.alpha_composite(Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6 * S)), gl), rim), body)
    return Image.alpha_composite(im, lay.resize((W, H), Image.LANCZOS))
SX, SY = 625, 505
im = seal(im, (SX, SY), 98)
im = seal(im, (IX + 96, oy + base_y - 100), 32, "1877", 0.55)
im = glow_arrow(im, [(SX + 52, SY - 96), (SX + 120, SY - 175), (IX - ww / 2 - 90, SY - 175), (IX - ww / 2 + 8, SY - 62)], 10, 24)
def label(im, xy, text, size, fill=(246, 230, 190)):
    f = ImageFont.truetype(CIN, size); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 255), anchor="mt")
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(5))); ImageDraw.Draw(im).text(xy, text, font=f, fill=fill + (255,), anchor="mt", stroke_width=1, stroke_fill=(40, 26, 10)); return im
im = label(im, (IX, ih_lab), "BLACK HILLS", 58)
gr = rng.normal(0, 4, (H, W, 1)).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); out.save("youtube/thumb_B.jpg", quality=93)
print("island", ox, oy, ww, ih, "label y", ih_lab)
