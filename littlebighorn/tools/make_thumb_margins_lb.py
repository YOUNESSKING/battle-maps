"""Little Bighorn thumbnail A (MAIN) = the In The Margins merge (research/study/11_competitors... section 6; owner choice OWNER_DECISIONS 0):
OUR painted Style W map of the real valley (assets/lbwide_m.jpg + relief from lbwide_hd_lift.jpg + river mask), graded to night tones;
ONE red hand-drawn wobbly route line with a glowing dot (the village's trail after the battle, south up the valley then east toward the Black Hills: symbolic);
a few small blue cavalry blocks (Reno Hill / Custer ridge) + red blocks (the village warriors) in our film's unit style;
the REAL D. F. Barry c.1883 photograph of Sitting Bull (public domain), rembg cut (tools/make_thumb_cut_lb.py; the two pale feathers above his head are left out with the backdrop), warm sepia tone only,
on a SOLID RED circle, head breaking out of the top; bottom-left 2+1 caption (Anton): THEY WON / THEN LOST IT ALL / WHAT HISTORY LEFT OUT · 1876-1980.
usage (from littlebighorn/): python3 tools/make_thumb_margins_lb.py  -> youtube/thumb_A.jpg"""
import math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"
SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
rng = np.random.default_rng(27)
# ---------------- background: our painted map, night grade ----------------
X0, Y0, CW = 2050, 760, 1600          # crop of the 5760x3240 map (full-res px); battle ridge ~ (2366, 914)
CH = CW * H // W
sc = W / CW
def m2t(x, y): return ((x - X0) * sc, (y - Y0) * sc)
paint = Image.open("assets/lbwide_m.jpg").convert("RGB").crop((X0, Y0, X0 + CW, Y0 + CH)).resize((W, H), Image.LANCZOS)
rel = Image.open("assets/lbwide_hd_lift.jpg").convert("L").crop((X0, Y0, X0 + CW, Y0 + CH)).resize((W, H), Image.LANCZOS)
wat = Image.open("assets/lbwide_m_water.png").split()[3].crop((X0 // 2, Y0 // 2, (X0 + CW) // 2, (Y0 + CH) // 2)).resize((W, H), Image.LANCZOS)
p = np.array(paint).astype(np.float32) / 255; r = np.array(rel).astype(np.float32) / 255; wm = np.array(wat).astype(np.float32) / 255
lum = p @ np.array([0.3, 0.55, 0.15], np.float32)
r = (r - r.mean()) / (r.std() + 1e-6)
night = np.array([0.20, 0.27, 0.30], np.float32)                      # cool dark slate-teal night
base = lum[..., None] * night * 1.9
base = base * (1 + 0.16 * r[..., None])                               # faint relief
base = base * (0.75 + 0.25 * (p / (p.mean(axis=(0, 1)) + 1e-6)).mean(axis=2, keepdims=True))   # keep the painted texture (woods darker)
wm_s = cv2.GaussianBlur(wm, (0, 0), 0.8)
river = np.array([0.42, 0.58, 0.68], np.float32)
base = base * (1 - wm_s[..., None] * 0.9) + river * wm_s[..., None] * 0.9
glow = cv2.GaussianBlur(wm, (0, 0), 6)[..., None]; base = base + glow * np.array([0.05, 0.09, 0.12], np.float32)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
vig = 1 - 0.55 * np.clip(((xx - 420) / 900) ** 2 + ((yy - 260) / 560) ** 2, 0, 1)
base = base * vig[..., None]
im = Image.fromarray(np.clip(base * 255, 0, 255).astype(np.uint8)).convert("RGBA")
# ---------------- unit blocks (our film's style: flat box, dark outline, light top edge, cavalry slash) ----------------
def block(im, c, col, w, h, ang=0, cav=False):
    S = 4; B = int(max(w, h) * 2.2); lay = Image.new("RGBA", (B * S, B * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); cx = cy = B * S / 2
    x0, y0, x1, y1 = cx - w * S / 2, cy - h * S / 2, cx + w * S / 2, cy + h * S / 2
    d.rectangle([x0, y0, x1, y1], fill=col + (255,), outline=(14, 10, 8, 255), width=2 * S)
    d.line([x0 + 2 * S, y0 + 2 * S, x1 - 2 * S, y0 + 2 * S], fill=tuple(min(255, v + 70) for v in col) + (255,), width=S)
    if cav: d.line([x0 + 2 * S, y1 - 2 * S, x1 - 2 * S, y0 + 2 * S], fill=(240, 236, 226, 255), width=int(1.6 * S))
    lay = lay.rotate(ang, resample=Image.BICUBIC).resize((B, B), Image.LANCZOS)
    sh = Image.new("RGBA", lay.size, (0, 0, 0, 0)); sh.putalpha(lay.split()[3].point(lambda v: int(v * 0.7)))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(2.5)), (int(c[0] - B / 2 + 3), int(c[1] - B / 2 + 4)))
    im.alpha_composite(lay, (int(c[0] - B / 2), int(c[1] - B / 2))); return im
BLUE, RED = (52, 96, 196), (200, 38, 34)
ridge = m2t(2372, 905); reno = m2t(2420, 1022); vill = m2t(2312, 985)
for dx, dy, a in [(-14, -10, -60), (0, 4, -60), (13, 18, -60), (24, 34, -62)]: im = block(im, (ridge[0] + dx, ridge[1] + dy), BLUE, 26, 15, a, True)   # Custer's companies on the ridge
for dx, dy, a in [(-12, -4, 10), (12, 4, 10)]: im = block(im, (reno[0] + dx, reno[1] + dy), BLUE, 26, 15, a, True)                               # Reno Hill
for dx, dy, a in [(-26, -22, 75), (-12, 10, 70), (-30, 30, 80), (4, -40, 60), (12, -12, 65), (-6, 50, 80), (22, 22, 70)]: im = block(im, (vill[0] + dx, vill[1] + dy), RED, 26, 15, a)
# ---------------- ONE red hand-drawn route with a glowing dot ----------------
route = [vill, (vill[0] + 18, vill[1] + 70), (vill[0] + 42, vill[1] + 150), (vill[0] + 110, vill[1] + 205), (vill[0] + 220, vill[1] + 215),
         (vill[0] + 330, vill[1] + 185), (vill[0] + 420, vill[1] + 150), (vill[0] + 490, vill[1] + 135)]
def catmull(P, n=40):
    P = [P[0]] + P + [P[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = [np.array(q, float) for q in P[i - 1:i + 3]]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(np.array(P[-2], float)); return np.array(out)
pts = catmull(route); L = len(pts)
wob = np.cumsum(rng.normal(0, 0.55, (L, 2)), axis=0); wob -= np.linspace(0, 1, L)[:, None] * wob[-1]; wob = cv2.GaussianBlur(wob.astype(np.float32), (1, 0), 6).reshape(L, 2) if False else wob
k = np.ones(15) / 15; wob = np.stack([np.convolve(wob[:, 0], k, "same"), np.convolve(wob[:, 1], k, "same")], 1); pts = pts + wob * 0.9
S = 3; lay = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
seq = [tuple(q * S) for q in pts[:-6]]
for i in range(len(seq) - 1):
    wdt = int(S * (8.0 + 1.2 * math.sin(i * 0.21) + 0.8 * rng.random()))
    d.line([seq[i], seq[i + 1]], fill=(226, 30, 26, 255), width=wdt); d.ellipse([seq[i][0] - wdt / 2, seq[i][1] - wdt / 2, seq[i][0] + wdt / 2, seq[i][1] + wdt / 2], fill=(226, 30, 26, 255))
ex, ey = pts[-1]; bx, by = pts[-14]; ang = math.atan2(ey - by, ex - bx); hl, hw = 30, 17
head = [(ex + math.cos(ang) * 6, ey + math.sin(ang) * 6), (bx + math.cos(ang + 2.2) * 2 + (ex - bx) * 0.0 - math.cos(ang) * 0 + math.cos(ang + math.pi / 2) * hw - math.cos(ang) * (hl - math.hypot(ex - bx, ey - by)), 0)]
tip = (ex + math.cos(ang) * 8, ey + math.sin(ang) * 8); back = (ex - math.cos(ang) * hl, ey - math.sin(ang) * hl)
head = [tip, (back[0] + math.cos(ang + math.pi / 2) * hw, back[1] + math.sin(ang + math.pi / 2) * hw), (ex - math.cos(ang) * hl * 0.62, ey - math.sin(ang) * hl * 0.62),
        (back[0] - math.cos(ang + math.pi / 2) * hw, back[1] - math.sin(ang + math.pi / 2) * hw)]
d.polygon([(x * S, y * S) for x, y in head], fill=(226, 30, 26, 255))
lay = lay.resize((W, H), Image.LANCZOS)
a_ = lay.split()[3]
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 170)), (3, 5), a_); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4)))
gl = Image.new("RGBA", (W, H), (255, 60, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(9)).point(lambda v: int(v * 0.55))); im = Image.alpha_composite(im, gl)
im = Image.alpha_composite(im, lay)
gx, gy = pts[0]
for rr, al in [(34, 40), (22, 80), (13, 160)]:
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([gx - rr, gy - rr, gx + rr, gy + rr], fill=(255, 120, 80, al)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(rr * 0.5)))
d = ImageDraw.Draw(im); d.ellipse([gx - 8, gy - 8, gx + 8, gy + 8], fill=(255, 236, 220, 255), outline=(226, 30, 26, 255), width=3)
# small place labels (white serif caps on the dark map)
def label(im, xy, text, size, anchor="la", fill=(240, 232, 214)):
    f = ImageFont.truetype(SERB, size); g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, text, font=f, fill=(0, 0, 0, 230), anchor=anchor)
    im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(3))); ImageDraw.Draw(im).text(xy, text, font=f, fill=fill + (255,), anchor=anchor); return im
im = label(im, (ridge[0] + 40, ridge[1] - 34), "LITTLE BIGHORN", 24)
# ---------------- portrait on a solid red circle, head breaking out of the top ----------------
CX, CY, CR = 995, 505, 272
circ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); cd = ImageDraw.Draw(circ)
shc = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(shc).ellipse([CX - CR + 6, CY - CR + 12, CX + CR + 6, CY + CR + 12], fill=(0, 0, 0, 200)); im = Image.alpha_composite(im, shc.filter(ImageFilter.GaussianBlur(16)))
cd.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=(196, 26, 24, 255)); im = Image.alpha_composite(im, circ)
cut = Image.open("youtube/thumb/sb_barry_cut.png").convert("RGBA")
FT, FB, FXc = 905, 1395, 1085          # source: hairline ~905, chin ~1395, face centre x ~1085 (2176x3000 photo)
FACE = 272                              # hairline-to-chin height in the thumbnail (~38% of 720; with hair ~45%)
s_ = FACE / (FB - FT); cut = cut.resize((int(cut.width * s_), int(cut.height * s_)), Image.LANCZOS)
rgb = np.array(cut.convert("RGB")).astype(np.float32) / 255; al = np.array(cut.split()[3])
g_ = rgb @ np.array([0.3, 0.59, 0.11], np.float32); g_ = np.clip((g_ - 0.04) * 1.12, 0, 1) ** 0.95
sep = np.stack([g_ * 1.06 + 0.03, g_ * 0.90 + 0.015, g_ * 0.70], -1)  # warm sepia (tone only, features unchanged)
cut = Image.fromarray(np.clip(sep * 255, 0, 255).astype(np.uint8)).convert("RGBA"); cut.putalpha(Image.fromarray(al))
cut = ImageEnhance.Contrast(cut).enhance(1.10)
px0 = int(CX - FXc * s_); py0 = int(212 - FT * s_)                  # hairline at y~212, circle top at 233: the head breaks out of the circle
lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); lay.alpha_composite(cut, (px0, py0)) if px0 >= 0 else None
if px0 < 0 or py0 < 0:
    big = Image.new("RGBA", (W + 4000, H + 4000), (0, 0, 0, 0)); big.alpha_composite(cut, (px0 + 2000, py0 + 2000)); lay = big.crop((2000, 2000, 2000 + W, 2000 + H))
mk = Image.new("L", (W, H), 0); md = ImageDraw.Draw(mk); md.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=255); md.rectangle([CX - 200, 0, CX + 200, CY - 60], fill=255)
mk = mk.filter(ImageFilter.GaussianBlur(0.8))
fade = Image.fromarray((np.clip((yy - 40) / 150.0, 0, 1) * 0.75 + 0.25).clip(0, 1).__mul__(255).astype(np.uint8)) if False else Image.fromarray((np.clip((yy - 115) / 100.0, 0, 1) ** 1.3 * 255).astype(np.uint8))
mk = ImageChops.multiply(mk, fade)   # feathers fade into the night sky toward the top edge (no hard clipped block)
lay.putalpha(ImageChops.multiply(lay.split()[3], mk))
shp = Image.new("RGBA", (W, H), (0, 0, 0, 0)); shp.paste(Image.new("RGBA", (W, H), (40, 0, 0, 160)), (-8, 8), lay.split()[3]); im = Image.alpha_composite(im, shp.filter(ImageFilter.GaussianBlur(10)))
im = Image.alpha_composite(im, lay)
# ---------------- caption: 2 cream strips + small black line ----------------
def strip_line(im, x, y, parts, size, pad=(16, 6), bg=(244, 236, 216)):
    f = ImageFont.truetype(AN, size); d = ImageDraw.Draw(im)
    tw = sum(d.textlength(t, font=f) for t, _ in parts); asc, desc = f.getmetrics(); bb = f.getbbox("THENLOSTITALLWY")
    hgt = bb[3] - bb[1]; x1 = x + tw + 2 * pad[0]; y1 = y + hgt + 2 * pad[1]
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([x + 5, y + 7, x1 + 5, y1 + 7], fill=(0, 0, 0, 170)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(im); d.rectangle([x, y, x1, y1], fill=bg + (255,))
    cx = x + pad[0]
    for t, col in parts: d.text((cx, y + pad[1] - bb[1]), t, font=f, fill=col + (255,)); cx += d.textlength(t, font=f)
    return im, (x, y, x1, y1)
INK, CRED = (18, 14, 12), (200, 22, 20)
im, b1 = strip_line(im, 34, 402, [("THEY WON", INK)], 118)
im, b2 = strip_line(im, 34, b1[3] + 10, [("THEN ", INK), ("LOST IT ALL", CRED)], 96)
f3 = ImageFont.truetype(AN, 34); d = ImageDraw.Draw(im); t3 = "WHAT HISTORY LEFT OUT · 1876-1980"; w3 = d.textlength(t3, font=f3); bb3 = f3.getbbox(t3)
y3 = b2[3] + 10; d.rectangle([34, y3, 34 + w3 + 28, y3 + (bb3[3] - bb3[1]) + 16], fill=(10, 8, 8, 255)); d.text((48, y3 + 8 - bb3[1]), t3, font=f3, fill=(246, 242, 232, 255))
print("caption boxes", b1, b2, (34, y3, 34 + w3 + 28, y3 + (bb3[3] - bb3[1]) + 16))
# film grain
gr = (rng.normal(0, 5, (H, W, 1))).astype(np.float32); a = np.array(im.convert("RGB")).astype(np.float32) + gr
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
out.save("youtube/thumb_A.jpg", quality=93); out.resize((168, 94), Image.LANCZOS).save("youtube/thumb/A_168.png"); out.resize((360, 202), Image.LANCZOS).save("youtube/thumb/A_360.png")
