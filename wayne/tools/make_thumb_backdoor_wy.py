"""Wayne thumbnail A (MAIN; copy of the Custer/Marion back-door script, inputs/positions/labels changed) in the PUBLISHED Grant 'THE BACK DOOR' recipe:
painted aerial of Stony Point on the Hudson at night (vidIQ image, AI-made, no people), our unit boxes (infantry X; American BLUE columns, British RED garrison),
two torn-parchment tags, one wide grungy sweep arrow, big SEPIA portrait (Peale c.1783 oil, PD) right on dark, bottom red brush band with speckled white text.
usage (from wayne/): python3 tools/make_thumb_backdoor_wy.py "HE PLANNED."   -> youtube/thumb/wayne-BD-<word>.jpg"""
import sys, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
word = sys.argv[1] if len(sys.argv) > 1 else "HE PLANNED."
rng = np.random.default_rng(8)
# ---------- background: painted aerial (vidIQ, AI-made): Stony Point headland at night, fort on the rock, marsh + causeway, Hudson; no people ----------
im = Image.open("youtube/thumb/bg_vidiq_stonypoint.jpg").convert("RGB").crop((240, 120, 1760, 975)).resize((W, H), Image.LANCZOS)
im = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.85)).enhance(1.10)).enhance(1.05).convert("RGBA")
# night grade: cool moonlight, darker sky, the garrison's fires kept warm (the assault went in about midnight)
_a = np.array(im).astype(np.float32); _a[..., :3] *= np.array([0.80, 0.88, 1.04]); _a[..., 2] += 8
_yy = np.mgrid[0:H, 0:W][0].astype(np.float32); _a[..., :3] *= (0.80 + 0.20 * np.clip(_yy / 260, 0, 1))[..., None]
im = ImageEnhance.Contrast(Image.fromarray(np.clip(_a, 0, 255).astype(np.uint8))).enhance(1.12); _a = np.array(im).astype(np.float32)   # moonlit, not murky (critic 1)
im = Image.fromarray(np.clip(_a, 0, 255).astype(np.uint8))
_g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(_g).ellipse([520, 190, 760, 300], fill=(255, 150, 60, 150)); im = Image.alpha_composite(im, _g.filter(ImageFilter.GaussianBlur(30)))
BGL = np.array(ImageOps.grayscale(im.convert("RGB"))).astype(np.float32) / 255.0
def formation(im, c, col, cols, rows, cw=38, ch=22, gap=6, ang=-0.42, ol=None):
    """matte block formation, rotated, perspective-scaled (far rows ~55 %, near ~125 %), soft ground shadow, terrain texture multiplied in"""
    x0, y0 = c; k = 0.72 + 0.32 * min(1, max(0, (y0 - 230) / 230)); cw, ch, gap = cw * k, ch * k, gap * k
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    ca, sa = math.cos(ang), math.sin(ang)
    for i in range(cols):
        for j in range(rows):
            u, v = i * (cw + gap), j * (ch + gap); x = x0 + u * ca - v * sa; y = y0 + u * sa + v * ca
            pts = [(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in [(0, 0), (cw, 0), (cw, ch), (0, ch)]]
            ds.polygon([(p[0] + 3 * k, p[1] + 4 * k) for p in pts], fill=(0, 0, 0, 130))
            shade = tuple(int(v_ * rng.uniform(0.9, 1.04)) for v_ in col); d.polygon(pts, fill=shade + (255,), outline=(ol if ol else tuple(int(v_ * 0.6) for v_ in col)) + (255,), width=2)
            if cw > 16:   # infantry X, thin and a little darker than the outline so the box reads, not a saltire (critic 2)
                _in = [(pts[q][0] * 0.88 + sum(p_[0] for p_ in pts) / 4 * 0.12, pts[q][1] * 0.88 + sum(p_[1] for p_ in pts) / 4 * 0.12) for q in range(4)]
                d.line([_in[0], _in[2]], fill=(206, 200, 186, 255), width=1); d.line([_in[1], _in[3]], fill=(206, 200, 186, 255), width=1)   # infantry X (film unit box)
    arr = np.array(lay).astype(np.float32); f = 0.82 + 0.36 * BGL; arr[..., :3] = np.clip(arr[..., :3] * f[..., None], 0, 255); lay = Image.fromarray(arr.astype(np.uint8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3 * k))); return Image.alpha_composite(im, lay)
RED, BLUE = (150, 18, 32), (46, 86, 170); RED_OL, BLUE_OL = (246, 214, 204), (16, 26, 60)
# American light infantry (BLUE), in columns: the south column wading the marsh (Wayne's, the bigger), the north column, the centre feint on the causeway
# EXT fix: the south column moved up so every box clears the red word band; the north column moved into the old HUDSON RIVER tag spot (open ground)
for (x, y, c, r, an) in [(28, 432, 4, 2, -0.42), (96, 276, 3, 2, -0.36), (392, 470, 2, 1, -0.3)]:
    im = formation(im, (x, y), BLUE, c, r, cw=42, ch=26, gap=8, ang=an, ol=BLUE_OL)
# British garrison (RED) inside the works on the rock
for (x, y, c, r, an) in [(515, 226, 3, 1, -0.05), (650, 218, 3, 1, 0.06), (735, 262, 3, 1, 0.3), (600, 262, 2, 1, 0.0)]:
    im = formation(im, (x, y), RED, c, r, cw=42, ch=26, gap=6, ang=an, ol=RED_OL)
# musket smoke at the walls where the arrow strikes
sm = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd_ = ImageDraw.Draw(sm)
for (x, y, r_) in [(470, 262, 30), (430, 276, 24), (520, 270, 22)]:   # EXT: at the western works, where the arrow now strikes
    sd_.ellipse([x - r_ * 1.5, y - r_ * 0.8, x + r_ * 1.5, y + r_ * 0.8], fill=(205, 200, 190, 70))
im = Image.alpha_composite(im, sm.filter(ImageFilter.GaussianBlur(12)))
# ---------- wide grungy white sweep arrow (from behind the band, up and into the swamp) ----------
def grunge_arrow(im, pts, w0, w1):
    N = 140; P = []
    for t in np.linspace(0, 1, N):
        # cubic bezier through 4 points
        (a, b, c, d) = pts; x = (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * d[0]; y = (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * d[1]; P.append((x, y))
    P = P[:int(N * 0.9)]; L, R = [], []
    for i in range(len(P)):
        p0, p1 = P[max(i - 1, 0)], P[min(i + 1, len(P) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); w = (w0 + (w1 - w0) * i / len(P)) / 2
        L.append((P[i][0] + math.cos(ang + math.pi / 2) * w, P[i][1] + math.sin(ang + math.pi / 2) * w)); R.append((P[i][0] - math.cos(ang + math.pi / 2) * w, P[i][1] - math.sin(ang + math.pi / 2) * w))
    ang = math.atan2(P[-1][1] - P[-5][1], P[-1][0] - P[-5][0]); ex, ey = P[-1]; hw, hl = w1 * 1.15, w1 * 1.5
    head = [(ex + math.cos(ang + math.pi / 2) * hw, ey + math.sin(ang + math.pi / 2) * hw), (ex + math.cos(ang) * hl, ey + math.sin(ang) * hl), (ex - math.cos(ang + math.pi / 2) * hw, ey - math.sin(ang + math.pi / 2) * hw)]
    poly = L + head + R[::-1]
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    nz = np.array(Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.6))).astype(np.float32); mm = np.array(m.filter(ImageFilter.GaussianBlur(3))).astype(np.float32) + (nz - 128) * 2.2   # dry-brush torn edge
    near = np.array(m.filter(ImageFilter.MaxFilter(9))) > 0
    m = Image.fromarray((((mm > 128) & near) * 255).astype(np.uint8))
    tex = Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.2)); tex = ImageOps.autocontrast(tex)
    col = Image.composite(Image.new("RGBA", im.size, (214, 206, 190, 255)), Image.new("RGBA", im.size, (246, 242, 232, 255)), tex.point(lambda v: 255 if v < 70 else 0))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 140)), (5, 8), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(6)))
    out = im.copy(); out.paste(col, (0, 0), m.filter(ImageFilter.GaussianBlur(0.8))); return out
im = grunge_arrow(im, [(232, 372), (262, 312), (330, 270), (478, 252)], 26, 50)   # EXT: tip on the fort's WESTERN works, not up the cliff face
# ---------- torn parchment place tags ----------
def parchment(im, xy, lines, size=30):
    f = ImageFont.truetype(SERB, size); d0 = ImageDraw.Draw(im); w = max(d0.textlength(l, font=f) for l in lines); h = len(lines) * (size + 6)
    x, y = xy; pw, ph = int(w + 36), int(h + 22)
    m = Image.new("L", im.size, 0); pts = [(x + i, y + rng.integers(-3, 4)) for i in range(0, pw + 1, 8)] + [(x + pw + rng.integers(-3, 4), y + j) for j in range(0, ph + 1, 8)] + [(x + i, y + ph + rng.integers(-3, 4)) for i in range(pw, -1, -8)] + [(x + rng.integers(-3, 4), y + j) for j in range(ph, -1, -8)]
    ImageDraw.Draw(m).polygon(pts, fill=255)
    paper = Image.new("RGBA", im.size, (232, 214, 172, 255)); n = Image.effect_noise(im.size, 30).convert("L").filter(ImageFilter.GaussianBlur(2))
    paper = Image.composite(Image.new("RGBA", im.size, (206, 182, 136, 255)), paper, n.point(lambda v: 120 if v > 150 else 0))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 150)), (4, 6), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4)))
    out = im.copy(); out.paste(paper, (0, 0), m); d = ImageDraw.Draw(out)
    for i, l in enumerate(lines): d.text((x + pw / 2, y + 11 + i * (size + 6)), l, font=f, fill=(40, 28, 16), anchor="ma")
    return out
im = parchment(im, (250, 62), ["STONY POINT · 1779"], 46); im = parchment(im, (556, 150), ["HUDSON RIVER"], 36)   # EXT: tags ~30 % bigger; HUDSON RIVER on the water behind the point
# ---------- big sepia portrait right, on dark ----------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nz = np.array(Image.effect_noise((W, H), 80).convert("L").filter(ImageFilter.GaussianBlur(40))).astype(np.float32)
xb = 835 - 90 * yy / H + (nz - 128) * 1.4            # diagonal, smoke-textured boundary (900 at the top, 810 at the bottom)
t = np.clip((xx - xb) / 300.0, 0, 1); t = t * t * (3 - 2 * t)
pan = np.zeros((H, W, 4), np.uint8); pan[..., 0], pan[..., 1], pan[..., 2] = 18, 14, 10; pan[..., 3] = (235 * t).astype(np.uint8)
im = Image.alpha_composite(im, Image.fromarray(pan))
vg = Image.new('L', (W, H), 0); ImageDraw.Draw(vg).ellipse([-250, -200, W + 250, H + 220], fill=255); vg = vg.filter(ImageFilter.GaussianBlur(120)); im = Image.composite(im, Image.new('RGBA', (W, H), (10, 8, 6, 255)), vg.point(lambda v: int(150 + v * 0.41)))
src = Image.open("youtube/thumb/wayne_oil_cut.png").convert("RGBA")   # Peale c.1783 oil, PD (tools/cut_wayne_oil_wy.py)
a = np.array(src.split()[3]); a = cv2.erode(a, np.ones((15, 15), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)
g = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.25)
sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); sep.putalpha(Image.fromarray(a))
# the oil already looks to the viewer's left = toward the fort
s_ = 0.60; sep = sep.resize((int(sep.width * s_), int(sep.height * s_)), Image.LANCZOS)
x0, y0 = 666, 30
shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.7))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14)))
im.alpha_composite(sep, (x0, y0))
# faint inner light on the lit (left) side only: 2 px, ~25 %, no outer glow
al = sep.split()[3]; edge = ImageChops.subtract(al, al.filter(ImageFilter.MinFilter(5))).filter(ImageFilter.GaussianBlur(1)); sd = np.linspace(1, 0, sep.width)
rim = Image.new("RGBA", sep.size, (255, 214, 160, 0)); rim.putalpha(Image.fromarray((np.array(edge).astype(float) * sd[None, :] * 0.25).astype(np.uint8))); im.alpha_composite(rim, (x0, y0))
# ---------- bottom red brush band with speckled white text ----------
FS = 168
while ImageFont.truetype(AN, FS).getlength(word) > 740: FS -= 4
f = ImageFont.truetype(AN, FS); tw = ImageDraw.Draw(im).textlength(word, font=f)
bx0, by0, bx1, by1 = -10, 538, int(40 + tw + 70), 712
m = Image.new("L", (W, H), 0); top = [(x, by0 + int(rng.integers(-12, 13))) for x in range(bx0, bx1 + 1, 10)]; bot = [(x, by1 + int(rng.integers(-10, 11))) for x in range(bx1, bx0 - 1, -10)]
right = [(bx1 + int(rng.integers(0, 30)), y) for y in range(by0, by1 + 1, 12)]
ImageDraw.Draw(m).polygon(top + right + bot, fill=255)
band = Image.new("RGBA", (W, H), (192, 24, 30, 255)); n = Image.effect_noise((W, H), 40).convert("L")
band = Image.composite(Image.new("RGBA", (W, H), (160, 16, 22, 255)), band, n.point(lambda v: 110 if v > 160 else 0))
im.paste(band, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
tm = Image.new("L", (W, H), 0); ImageDraw.Draw(tm).text((40, 627), word, font=f, fill=255, anchor="lm")
speck = Image.effect_noise((W, H), 70).convert("L").point(lambda v: 0 if v > 238 else 255)
tm = ImageChops.multiply(tm, speck)
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (40, 0, 0, 180)), (4, 6), tm); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3)))
im.paste(Image.new("RGBA", (W, H), (250, 246, 238, 255)), (0, 0), tm)
key = word.replace(" ", "_").replace(".", "")
out = f"youtube/thumb/wayne-BD-{key}.jpg"; im.convert("RGB").save(out, quality=94); print(out)
