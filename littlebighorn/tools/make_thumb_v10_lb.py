"""Little Bighorn thumbnail B (Test & Compare) in the Grand Maneuver recipe (after hancock/tools/make_thumb_v10_hc.py; reference reference/thumbnails/example-B-*):
navy map (our lbwide map: river mask + faint relief), the REAL D. F. Barry c.1883 photograph of Sitting Bull on the LEFT (tighter crop than A, warm tone only, no repaint),
huge cream word THEY WON + Cinzel twist line THEN LOST IT ALL (same words as A), red wax seal (plain wax, embossed 1876) at LITTLE BIGHORN ->
ONE glowing arrow -> payoff icon: the BLACK HILLS as a pine-covered island (the real Black Hills dome cut from our hills relief map + pines drawn in code).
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
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 190)), (12, 10), lay.split()[3]); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(14)))
im = Image.alpha_composite(im, lay)
# ---------------- word + twist ----------------
def fit(font_path, text, width, start):
    s = start
    while ImageFont.truetype(font_path, s).getlength(text) > width: s -= 2
    return ImageFont.truetype(font_path, s)
WORD = "THEY WON"; fw = fit(AN, WORD, 800, 300); bbw = fw.getbbox(WORD)
wx = 1250 - (bbw[2] - bbw[0]); wy = 18 - bbw[1]
g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text((wx + 8, wy + 10), WORD, font=fw, fill=(0, 0, 0, 200)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(10)))
ImageDraw.Draw(im).text((wx, wy), WORD, font=fw, fill=(246, 238, 220, 255))
wbot = wy + bbw[3]
def tracked(d, x, y, text, font, fill, track):
    for ch in text: d.text((x, y), ch, font=font, fill=fill, stroke_width=1, stroke_fill=fill); x += font.getlength(ch) + track
    return x
TW = "THEN LOST IT ALL"; ft = ImageFont.truetype(CIN, 68); trk = 5
tw = sum(ft.getlength(c) for c in TW) + trk * (len(TW) - 1); tx = (wx + 1250) / 2 - tw / 2 + (bbw[0]); ty = wbot + 14
g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); tracked(ImageDraw.Draw(g), tx + 3, ty + 4, TW, ft, (0, 0, 0, 230), trk); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(4)))
d = ImageDraw.Draw(im); x_ = tracked(d, tx, ty, "THEN ", ft, (240, 230, 206, 255), trk); tracked(d, x_ + trk, ty, "LOST IT ALL", ft, (246, 58, 44, 255), trk)
print("word", (wx, wy + bbw[1], wx + bbw[2] - bbw[0], wbot), "twist", (tx, ty, tx + tw))
# ---------------- Black Hills island: a dark pine-covered massif drawn in code, floating on mist, warm glow behind ----------------
IX, IY = 1080, 545; ww, ih = 330, 190; base_y = int(ih * 0.80)
xs = np.arange(ww, dtype=np.float32); u = (xs - ww / 2) / (ww / 2)
prof = (0.70 * np.exp(-((u + 0.02) / 0.62) ** 2) + 0.22 * np.exp(-((u + 0.38) / 0.20) ** 2) + 0.20 * np.exp(-((u - 0.30) / 0.18) ** 2) + 0.12 * np.exp(-((u - 0.02) / 0.10) ** 2))
prof = prof * np.clip(1 - u ** 8, 0, 1); prof = prof / prof.max()
top = base_y - prof * (base_y - 30) - 4 * np.sin(xs * 0.11) * prof                                   # silhouette (y of the ridge top per column)
isl = Image.new("RGBA", (ww, ih), (0, 0, 0, 0)); S = 3; pl = Image.new("RGBA", (ww * S, ih * S), (0, 0, 0, 0)); pd = ImageDraw.Draw(pl)
body = [(x * S, top[x] * S + 6 * S) for x in range(ww)] + [((ww - 1) * S, base_y * S), (0, base_y * S)]
pd.polygon(body, fill=(10, 22, 16, 255))
cand = []
for _ in range(2600):
    x = rng.uniform(0.02, 0.98) * ww; t_ = top[int(x)]
    if base_y - t_ < 6: continue
    y = rng.uniform(t_ + 4, base_y + 4); cand.append((y, x))
for x in np.linspace(4, ww - 5, 120): cand.append((top[int(x)] + 9 + rng.uniform(0, 4), x))   # a spiky crest of pines on the skyline
for y, x in sorted(cand):
    h_ = rng.uniform(14, 24); w_ = h_ * 0.36; lv = rng.uniform(0.6, 1.0); rim = np.clip(1 - (y - top[int(x)]) / 40, 0, 1)
    dark = (int(10 * lv), int(26 * lv), int(18 * lv), 255)
    lite = (int((26 + 120 * rim) * lv), int((54 + 70 * rim) * lv), int((34 + 20 * rim) * lv), 255)   # warm rim light on the upper trees
    for k in range(3):
        t0 = k / 3.0; yb = (y - h_ * t0 * 0.5) * S; wk = w_ * (1 - t0 * 0.38) * S
        pd.polygon([(x * S - wk, yb), (x * S, yb - h_ * 0.55 * S), (x * S + wk, yb)], fill=dark)
        pd.polygon([(x * S + wk * 0.05, yb - 1), (x * S, yb - h_ * 0.55 * S), (x * S + wk, yb)], fill=lite)
pl = pl.resize((ww, ih), Image.LANCZOS)
fadeb = np.ones((ih, ww), np.float32); fadeb[base_y - 14:, :] = np.clip(1 - (np.arange(ih - base_y + 14)[:, None] / 22.0), 0, 1)
pa = np.array(pl).astype(np.float32); pa[..., 3] *= fadeb; isl = Image.fromarray(pa.astype(np.uint8))
ox, oy = int(IX - ww / 2), int(IY - base_y)
for rr, a in [(260, 80), (170, 110)]:
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([IX - rr, oy + base_y * 0.55 - rr * 0.6, IX + rr, oy + base_y * 0.55 + rr * 0.5], fill=(255, 176, 90, a)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(rr * 0.42)))
im.alpha_composite(isl, (ox, oy))
mist = Image.new("RGBA", (W, H), (0, 0, 0, 0)); md = ImageDraw.Draw(mist)
for _ in range(55):
    mx = IX + rng.uniform(-ww * 0.56, ww * 0.56); my = oy + base_y + rng.uniform(-10, 10); r_ = rng.uniform(14, 30) * (1 - 0.5 * abs(mx - IX) / ww)
    md.ellipse([mx - r_ * 1.8, my - r_ * 0.5, mx + r_ * 1.8, my + r_ * 0.5], fill=(150, 162, 182, 105))
im = Image.alpha_composite(im, mist.filter(ImageFilter.GaussianBlur(8)))
ih_lab = oy + base_y + 26
# ---------------- seal + arrow ----------------
def seal(im, c, R):
    sx, sy = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); r2 = np.random.default_rng(5)
    for i in range(30):
        a = i / 30 * 2 * math.pi + r2.uniform(-0.05, 0.05); rr = R * r2.uniform(0.18, 0.34); d.ellipse([sx + math.cos(a) * R * 0.96 - rr, sy + math.sin(a) * R * 0.96 - rr, sx + math.cos(a) * R * 0.96 + rr, sy + math.sin(a) * R * 0.96 + rr], fill=(112, 8, 14, 255))
    d.ellipse([sx + R * 0.15 - R * 0.16, sy + R * 1.05 - R * 0.22, sx + R * 0.15 + R * 0.16, sy + R * 1.05 + R * 0.30], fill=(112, 8, 14, 255))
    for r in range(int(R), 0, -1):
        t = r / R; d.ellipse([sx - r - (1 - t) * R * 0.2, sy - r - (1 - t) * R * 0.2, sx + r - (1 - t) * R * 0.2, sy + r - (1 - t) * R * 0.2], fill=(int(96 + 134 * (1 - t) ** 1.2), int(10 + 60 * (1 - t) ** 2), int(16 + 56 * (1 - t) ** 2), 255))
    d.ellipse([sx - R * 0.74, sy - R * 0.74, sx + R * 0.74, sy + R * 0.74], outline=(80, 6, 10, 255), width=5)
    f = ImageFont.truetype(CIN, int(R * 0.62)); t = "1876"
    d.text((sx + 2, sy + 3), t, font=f, fill=(70, 4, 8, 255), anchor="mm"); d.text((sx, sy), t, font=f, fill=(238, 214, 150, 255), anchor="mm")
    hl = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(hl).ellipse([sx - R * 0.75, sy - R * 0.85, sx - R * 0.05, sy - R * 0.35], fill=(255, 210, 210, 80))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([sx - R + 6, sy - R + 11, sx + R + 6, sy + R + 11], fill=(0, 0, 0, 180))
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
    gl = Image.new("RGBA", (Wb, Hb), (255, 190, 110, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(14 * S)).point(lambda v: int(min(255, v * 1.6) * 0.7)))
    sh = Image.new("RGBA", (Wb, Hb), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (Wb, Hb), (0, 0, 0, 150)), (5 * S, 8 * S), m)
    rim = Image.new("RGBA", (Wb, Hb), (196, 140, 52, 255)); rim.putalpha(m)
    body = Image.new("RGBA", (Wb, Hb), (250, 236, 200, 255)); body.putalpha(m.filter(ImageFilter.MinFilter(2 * S + 1)))
    lay = Image.alpha_composite(Image.alpha_composite(Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6 * S)), gl), rim), body)
    return Image.alpha_composite(im, lay.resize((W, H), Image.LANCZOS))
SX, SY = 672, 510
im = seal(im, (SX, SY), 70)
im = glow_arrow(im, [(SX + 82, SY - 14), (SX + 140, SY - 62), (IX - 250, SY - 66), (IX - 172, SY - 24)], 16, 24)
def label(im, xy, text, size, fill=(246, 230, 190)):
    f = ImageFont.truetype(CIN, size); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 255), anchor="mt")
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(5))); ImageDraw.Draw(im).text(xy, text, font=f, fill=fill + (255,), anchor="mt", stroke_width=1, stroke_fill=(40, 26, 10)); return im
im = label(im, (SX, SY + 90), "LITTLE BIGHORN", 36)
im = label(im, (IX, ih_lab), "BLACK HILLS", 46)
gr = rng.normal(0, 4, (H, W, 1)).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); out.save("youtube/thumb_B.jpg", quality=93)
print("island", ox, oy, ww, ih, "label y", ih_lab)
