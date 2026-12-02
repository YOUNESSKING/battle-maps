"""Longstreet thumbnail (copy of the Marion script; inputs/positions/labels changed) in the PUBLISHED Grant 'THE BACK DOOR' recipe (grant/youtube/grant-thumb-PUBLISHED_THE_BACK_DOOR.jpg):
painted aerial battlefield with dense troop formations (our unit blocks in formation clusters), two torn-parchment place tags,
one wide grungy white sweep arrow into the objective, big SEPIA portrait right on dark, bottom red brush band with speckled white text.
usage (from longstreet/): python3 tools/make_thumb_backdoor.py "HE WAITED."   -> youtube/thumb/longstreet-BD-<word>.jpg"""
import sys, math, numpy as np, runpy, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
v9 = runpy.run_path("tools/make_thumb_v10.py", run_name="lib") if False else None
word = sys.argv[1] if len(sys.argv) > 1 else "HE WAITED."
rng = np.random.default_rng(8)
# ---------- background: painted aerial (vidIQ, Georgian house burning, dusty road, swamp + fog) ----------
im = Image.open("youtube/thumb/bg_vidiq_manassas.jpg").convert("RGB").resize((W, H), Image.LANCZOS)
im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.72)).enhance(1.1).convert("RGBA")
def formation(im, c, col, cols, rows, cw=15, ch=9, gap=3, ang=-0.42):
    """a painted-looking block formation: grid of small blocks, rotated along the road, shadowed"""
    x0, y0 = c; k = 0.65 + 0.5 * min(1, max(0, (y0 - 200) / 330)); cw, ch = cw * k, ch * k; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    ca, sa = math.cos(ang), math.sin(ang)
    for i in range(cols):
        for j in range(rows):
            u, v = i * (cw + gap), j * (ch + gap); x = x0 + u * ca - v * sa; y = y0 + u * sa + v * ca
            pts = [(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in [(0, 0), (cw, 0), (cw, ch), (0, ch)]]
            ds.polygon([(p[0] + 2, p[1] + 3) for p in pts], fill=(0, 0, 0, 150))
            shade = tuple(int(v_ * rng.uniform(0.85, 1.05)) for v_ in col); d.polygon(pts, fill=shade + (255,), outline=tuple(int(v_ * 0.55) for v_ in col) + (255,))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(2))); return Image.alpha_composite(im, lay)
RED, BLUE = (176, 34, 40), (38, 78, 168)
# Pope's army (Union RED): the open fields on and around the pike
for (x, y, c, r) in [(470, 385, 7, 3), (560, 360, 7, 3), (650, 336, 6, 3), (500, 440, 6, 3), (600, 415, 7, 2), (700, 385, 5, 3), (730, 335, 4, 3), (440, 335, 4, 2), (680, 440, 4, 2), (380, 410, 3, 3)]:
    im = formation(im, (x, y), RED, c, r, ang=-0.42)
# Jackson's line (Confederate BLUE) along the unfinished railroad grade, two ranks
for (x, y, c, r) in [(60, 228, 7, 2), (190, 238, 7, 2), (320, 248, 7, 2), (450, 258, 7, 2), (580, 268, 6, 2), (700, 278, 4, 2)]:
    im = formation(im, (x, y), BLUE, c, r, ang=0.085)
# Longstreet's wing (BLUE) south-west of the pike, waiting
for (x, y, c, r) in [(30, 392, 5, 2), (135, 363, 5, 2), (245, 336, 5, 2), (50, 455, 5, 2), (160, 428, 5, 2), (275, 400, 5, 2), (90, 322, 4, 2)]:
    im = formation(im, (x, y), BLUE, c, r, ang=-0.42)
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
    tex = Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.2)); tex = ImageOps.autocontrast(tex)
    col = Image.composite(Image.new("RGBA", im.size, (214, 206, 190, 255)), Image.new("RGBA", im.size, (246, 242, 232, 255)), tex.point(lambda v: 255 if v < 70 else 0))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 140)), (5, 8), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(6)))
    out = im.copy(); out.paste(col, (0, 0), m.filter(ImageFilter.GaussianBlur(0.8))); return out
im = grunge_arrow(im, [(230, 470), (540, 560), (900, 500), (770, 125)], 60, 48)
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
im = parchment(im, (560, 70), ["HENRY HILL"]); im = parchment(im, (330, 292), ["POPE'S ARMY"], 28)
# ---------- big sepia portrait right, on dark ----------
pan = Image.new("RGBA", (W, H), (0, 0, 0, 0)); pd = ImageDraw.Draw(pan)
for x in range(800, W): pd.line([(x, 0), (x, H)], fill=(18, 14, 10, int(235 * min(1, (x - 800) / 170))))
im = Image.alpha_composite(im, pan)
vg = Image.new('L', (W, H), 0); ImageDraw.Draw(vg).ellipse([-250, -200, W + 250, H + 220], fill=255); vg = vg.filter(ImageFilter.GaussianBlur(120)); im = Image.composite(im, Image.new('RGBA', (W, H), (10, 8, 6, 255)), vg.point(lambda v: int(150 + v * 0.41)))
src = Image.open("youtube/thumb/longstreet_oil_cut.png").convert("RGBA")
a = np.array(src.split()[3]); a = cv2.erode(a, np.ones((11, 11), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)
g = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.25)
sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); sep.putalpha(Image.fromarray(a))
s_ = 0.40; sep = sep.resize((int(sep.width * s_), int(sep.height * s_)), Image.LANCZOS)
x0, y0 = 870, 14
shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.7))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14)))
# warm rim light on the left (action side) edge
al = sep.split()[3]; edge = ImageChops.subtract(al.filter(ImageFilter.MaxFilter(7)), al).filter(ImageFilter.GaussianBlur(2))
im.alpha_composite(sep, (x0, y0))
rim = Image.new("RGBA", sep.size, (255, 206, 140, 0)); sd = np.linspace(1, 0, sep.width)
rim.putalpha(Image.fromarray((np.array(edge).astype(float) * sd[None, :] * 0.6).astype(np.uint8))); im.alpha_composite(rim, (x0, y0))
# ---------- bottom red brush band with speckled white text ----------
f = ImageFont.truetype(AN, 168); tw = ImageDraw.Draw(im).textlength(word, font=f)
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
out = f"youtube/thumb/longstreet-BD-{key}.jpg"; im.convert("RGB").save(out, quality=94); print(out)
