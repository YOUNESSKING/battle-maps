"""Buford thumbnail A (MAIN), PUBLISHED Grant 'THE BACK DOOR' recipe (copy of hancock/tools/make_thumb_backdoor_hc.py, inputs/positions/labels changed):
vidIQ painted aerial of the ridges west of Gettysburg (AI-made, no people): Chambersburg Pike running to the town, the seminary cupola on Seminary Ridge.
BLUE Union cavalry blocks (cavalry slash) in ONE dismounted line across the pike on McPherson's Ridge, RED infantry (Heth's division) coming up the pike in the foreground,
ONE grungy sweep arrow (Buford's men from the seminary out to the ridge line across the road), two torn-parchment tags (2,700 CAVALRY / 7,000 INFANTRY, FACT_NOTES),
big SEPIA Buford right (vidIQ colour oil repaint, converted to sepia), bottom red brush band with the word.
usage (from buford/): python3 tools/make_thumb_backdoor_bf.py "HE DISMOUNTED."   -> youtube/thumb_A.jpg"""
import sys, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
word = sys.argv[1] if len(sys.argv) > 1 else "HE DISMOUNTED."
OUT = sys.argv[2] if len(sys.argv) > 2 else "youtube/thumb_A.jpg"
rng = np.random.default_rng(8)
im = Image.open("youtube/thumb/bg_vidiq_ridges.jpg").convert("RGB").crop((160, 90, 2048, 1152)).resize((W, H), Image.LANCZOS)
im = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.56)).enhance(1.29)).enhance(0.92).convert("RGBA")   # round 2: exposure +15 %, contrast +15 %
_a = np.array(im).astype(np.float32); _yy = np.arange(H, dtype=np.float32)[:, None]; _g = np.clip((_yy - 60) / 60.0, 0, 1)[..., None]   # ground below the horizon: cooler + darker
_cool = np.array([1.0, 0.93, 0.80], np.float32); _a[..., :3] = _a[..., :3] * (1 - _g) + _a[..., :3] * _cool * 0.86 * _g   # warm morning grade; im = Image.fromarray(np.clip(_a, 0, 255).astype(np.uint8))
BGL = np.array(ImageOps.grayscale(im.convert("RGB"))).astype(np.float32) / 255.0
def rowblocks(im, x0, y0, x1, y1, n, w, h, col, ol, tick=True, jit=2.0, SHA=80):
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    for i in range(n):
        t = i / max(1, n - 1); x = x0 + (x1 - x0) * t + rng.uniform(-jit, jit); y = y0 + (y1 - y0) * t + rng.uniform(-jit, jit); ang = math.atan2(y1 - y0, x1 - x0) + rng.uniform(-0.04, 0.04)
        ca, sa = math.cos(ang), math.sin(ang); P = lambda px, py, o=0: (x + px * ca - py * sa + o, y + px * sa + py * ca + o * 0.8)
        pts = [P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2)]
        ds.polygon([P(px, py, w * 0.12) for px, py in [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]], fill=(0, 0, 0, SHA))
        sc = tuple(int(v_ * rng.uniform(0.92, 1.04)) for v_ in col); d.polygon(pts, fill=sc + (255,), outline=ol + (255,), width=1)
        d.line([P(-w * 0.45, -h * 0.34), P(w * 0.45, -h * 0.34)], fill=tuple(min(255, int(v_ * 1.25)) for v_ in sc) + (255,), width=1)   # light top edge
        if tick: d.line([P(-w * 0.14, h * 0.05), P(w * 0.14, h * 0.05)], fill=tuple(int(v_ * 0.35) for v_ in col) + (255,), width=max(1, int(h * 0.14)))
    arr = np.array(lay).astype(np.float32); f = 0.80 + 0.40 * BGL; warm = np.array([1.0, 0.93, 0.84], np.float32)
    arr[..., :3] = np.clip(arr[..., :3] * f[..., None] * (0.85 + 0.15 * warm), 0, 255); lay = Image.fromarray(arr.astype(np.uint8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4.5))); return Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(0.8)))

def grunge_arrow(im, pts, w0, w1, outline=False, cols=((214, 206, 190), (246, 242, 232))):
    N = 140; P = []
    for t in np.linspace(0, 1, N):
        # cubic bezier through 4 points
        (a, b, c, d) = pts; x = (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t ** 2 * c[0] + t ** 3 * d[0]; y = (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t ** 2 * c[1] + t ** 3 * d[1]; P.append((x, y))
    P = P[:int(N * 0.9)]; L, R = [], []
    for i in range(len(P)):
        p0, p1 = P[max(i - 1, 0)], P[min(i + 1, len(P) - 1)]; ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0]); w = (w0 + (w1 - w0) * i / len(P)) / 2
        L.append((P[i][0] + math.cos(ang + math.pi / 2) * w, P[i][1] + math.sin(ang + math.pi / 2) * w)); R.append((P[i][0] - math.cos(ang + math.pi / 2) * w, P[i][1] - math.sin(ang + math.pi / 2) * w))
    ang = math.atan2(P[-1][1] - P[-5][1], P[-1][0] - P[-5][0]); ex, ey = P[-1]; hw, hl = w1 * 1.2, w1 * 1.6
    head = [(ex + math.cos(ang + math.pi / 2) * hw, ey + math.sin(ang + math.pi / 2) * hw), (ex + math.cos(ang) * hl, ey + math.sin(ang) * hl), (ex - math.cos(ang + math.pi / 2) * hw, ey - math.sin(ang + math.pi / 2) * hw)]
    poly = L + head + R[::-1]
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    nz = np.array(Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.6))).astype(np.float32); mm = np.array(m.filter(ImageFilter.GaussianBlur(3))).astype(np.float32) + (nz - 128) * 2.2   # dry-brush torn edge
    near = np.array(m.filter(ImageFilter.MaxFilter(9))) > 0
    m = Image.fromarray((((mm > 128) & near) * 255).astype(np.uint8))
    tex = Image.effect_noise(im.size, 60).convert("L").filter(ImageFilter.GaussianBlur(1.2)); tex = ImageOps.autocontrast(tex)
    col = Image.composite(Image.new("RGBA", im.size, cols[0] + (255,)), Image.new("RGBA", im.size, cols[1] + (255,)), tex.point(lambda v: 255 if v < 70 else 0))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.paste(Image.new("RGBA", im.size, (0, 0, 0, 140)), (5, 8), m); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(6)))
    if outline: im = im.copy(); im.paste(Image.new("RGBA", im.size, (30, 22, 16, 255)), (0, 0), m.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(0.8)))   # r3: ~5 px dark outline
    out = im.copy(); out.paste(col, (0, 0), m.filter(ImageFilter.GaussianBlur(0.8))); return out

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
def smoke(im, blobs, col=(200, 196, 188), a=120):
    m = np.zeros((H, W), np.float32)
    for (cx_, cy_, rx_, ry_) in blobs: cv2.ellipse(m, (int(cx_), int(cy_)), (int(rx_), int(ry_)), -4, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), 12); lay = np.zeros((H, W, 4), np.uint8); lay[..., 0], lay[..., 1], lay[..., 2] = col; lay[..., 3] = (np.clip(m, 0, 1) * a).astype(np.uint8)
    return Image.alpha_composite(im, Image.fromarray(lay))
def cav_marks(im, x0, y0, x1, y1, n, w, h):
    """one cavalry slash (bottom-left to top-right) on each blue block"""
    d = ImageDraw.Draw(im)
    for i in range(n):
        t = i / max(1, n - 1); x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
        d.line([(x - w * 0.36, y + h * 0.32), (x + w * 0.36, y - h * 0.32)], fill=(226, 228, 236, 255), width=2)
    return im
RED_C, BLUE_C = (214, 42, 38), (47, 107, 224); RED_OL, BLUE_OL = (96, 20, 22), (14, 30, 86)   # fixed-brief r1: red as saturated as the blue   # round 2: brighter Union blue #2f6be0
def cluster(im, cx, cy, cols, rows, w, h, ang, col=RED_C, ol=RED_OL, dust_a=0):
    ca, sa = math.cos(ang), math.sin(ang)
    if dust_a:
        m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int(cx - 30 * ca), int(cy + 18)), (int(cols * w * 0.6 + 18), int(rows * h * 0.6 + 8)), math.degrees(ang), 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 10)
        lay = np.zeros((H, W, 4), np.uint8); lay[..., 0], lay[..., 1], lay[..., 2] = 190, 158, 112; lay[..., 3] = (m * dust_a).astype(np.uint8); im = Image.alpha_composite(im, Image.fromarray(lay))
    for r_ in range(rows):
        off = (r_ - (rows - 1) / 2) * (h + 1.5); ox, oy = -sa * off, ca * off; half = (cols - 1) * (w + 1.5) / 2
        im = rowblocks(im, cx + ox - ca * half, cy + oy - sa * half, cx + ox + ca * half, cy + oy + sa * half, cols, w, h, col, ol, tick=False, jit=0.5)
    return im
# ---------- RED: Heth's division coming east up the Chambersburg Pike (column on the road + brigades deploying either side) ----------
ROAD = lambda x: 490 - x * (370 / 650.0)        # the pike in output coords: (0,490) -> (650,120)
RA = math.atan2(-370, 650)
# round 4: RED = Heth's division packed ~30 % tighter in 3 deep columns on and along the pike (a heavy mass vs the thin blue line)
_n = (math.sin(RA), -math.cos(RA))   # unit normal to the pike, pointing up-left (north side)
# fixed-brief r1: red ~30 % larger, fully in frame (clear of the band and the left edge), deployed in lines FACING the blue line across the smoke
MASSES = [  # (cx, cy, cols, rows, w, h, angle)
    (160, 392, 7, 3, 30, 17, -0.30), (392, 404, 7, 3, 30, 17, -0.10), (270, 452, 8, 2, 30, 17, -0.18)]
for (cx_, cy_, c_, r_, w_, h_, an_) in MASSES:
    im = cluster(im, cx_, cy_, c_, r_, w_, h_, an_ + rng.uniform(-0.02, 0.02), dust_a=60)
# ---------- BLUE: ONE dismounted line, 2 ranks along the McPherson's Ridge crest, boxes 1.6x bigger ----------
def sabre_mark(im, cx, cy, r):
    """small crossed sabres (two curved white blades + gold hilts) on a box"""
    d = ImageDraw.Draw(im)
    for sg in (1, -1):
        pts = [(cx - r * sg + 2 * r * sg * t, cy + r * 0.75 - 1.5 * r * t - math.sin(t * math.pi) * r * 0.25) for t in np.linspace(0, 1, 10)]
        d.line(pts, fill=(240, 242, 248, 255), width=2); d.ellipse([pts[1][0] - 2, pts[1][1] - 2, pts[1][0] + 2, pts[1][1] + 2], fill=(222, 182, 84, 255))
    return im
BW, BH = 43, 26   # fixed-brief r2: 1.2x of r1 (r1 was ~40 % smaller than r4)
CREST = lambda t: (330 + 390 * t, 250 - 14 * math.sin(math.pi * t) + 12 * t * t)   # gently arched crest
for rk_, dy_ in ((0, 0), (1, 30)):   # back rank, front rank
    for k_ in range(7):
        t_ = k_ / 6; (x_, y_), (x2_, y2_) = CREST(t_), CREST(t_ + 0.02)
        im = rowblocks(im, x_, y_ + dy_, x2_, y2_ + dy_, 1, BW, BH, BLUE_C, BLUE_OL, tick=False, jit=0.0, SHA=175)   # fixed-brief r2: drop shadows back
for k_ in (1, 3, 5):   # crossed-sabre mark on 3 front-rank boxes
    (x_, y_) = CREST(k_ / 6); im = sabre_mark(im, x_, y_ + 30, 13)   # r3: sabres ~1.3x
def puff(im, cx, cy, r, a=190):
    """soft grey-white musket smoke: overlapping blurred circles, semi-transparent"""
    m = np.zeros((H, W), np.float32)
    for _ in range(6):
        ox, oy, rr = rng.uniform(-r, r), rng.uniform(-r * 0.4, r * 0.2), rng.uniform(r * 0.5, r * 0.9); cv2.circle(m, (int(cx + ox), int(cy + oy)), int(rr), 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), r * 0.45)
    lay = np.zeros((H, W, 4), np.uint8); lay[..., 0], lay[..., 1], lay[..., 2] = 236, 234, 228; lay[..., 3] = (np.clip(m, 0, 1) * a).astype(np.uint8); return Image.alpha_composite(im, Image.fromarray(lay))
def flash(im, cx, cy, r):
    """small muzzle flash: hot core + orange glow + 5 short rays"""
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(g); d.ellipse([cx - r * 2.4, cy - r * 2.0, cx + r * 2.4, cy + r * 2.0], fill=(255, 140, 40, 150)); im = Image.alpha_composite(im, g.filter(ImageFilter.GaussianBlur(r * 1.3)))
    d = ImageDraw.Draw(im)
    for k in range(5):
        an = 2.5 + (k - 2) * 0.32; d.line([(cx, cy), (cx + math.cos(an) * r * 2.6, cy + math.sin(an) * r * 1.6)], fill=(255, 214, 120, 255), width=2)
    d.ellipse([cx - r * 0.7, cy - r * 0.6, cx + r * 0.7, cy + r * 0.6], fill=(255, 250, 220, 255)); return im
for (cx_, cy_, r_) in [(300, 334, 26), (420, 328, 30), (540, 336, 28), (650, 340, 24), (230, 344, 22)]:
    im = puff(im, cx_, cy_, r_)
for (cx_, cy_) in [(380, 300), (520, 304), (650, 310)]:
    im = flash(im, cx_, cy_, 9)
# haze / battle smoke along the top of the frame (danger)
_hz = np.zeros((H, W), np.float32)
for (cx_, cy_, rx_, ry_) in [(150, 40, 260, 50), (520, 20, 300, 42), (820, 50, 220, 40), (330, 95, 200, 26)]: cv2.ellipse(_hz, (cx_, cy_), (rx_, ry_), 0, 0, 360, 1, -1)
_hz = cv2.GaussianBlur(_hz, (0, 0), 28); _hl = np.zeros((H, W, 4), np.uint8); _hl[..., 0], _hl[..., 1], _hl[..., 2] = 118, 110, 104; _hl[..., 3] = (np.clip(_hz, 0, 1) * 165).astype(np.uint8); im = Image.alpha_composite(im, Image.fromarray(_hl))
# ---------- ONE short grungy sweep: from the seminary cupola out to the ridge, ending just IN FRONT of the blue line (Buford went forward to hold the ground) ----------
im = grunge_arrow(im, [(318, 352), (372, 350), (418, 346), (462, 316)], 18, 33, outline=True, cols=((160, 26, 24), (214, 44, 38)))   # fixed-brief r3: starts at the FRONT edge of the red mass; r2: thin red grunge sweep = Heth pressing EAST onto the blue line, head stops just short of the boxes
# ---------- torn parchment tags ----------
im = parchment(im, (440, 164), ["2,700 ON FOOT"], 28); im = parchment(im, (40, 372), ["7,000 INFANTRY"], 28)   # fixed-brief r1: 7,000 tag ON the red blocks
# ---------- big sepia portrait right, on dark ----------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nz = np.array(Image.effect_noise((W, H), 80).convert("L").filter(ImageFilter.GaussianBlur(40))).astype(np.float32)
xb = 720 - 60 * yy / H + (nz - 128) * 1.4
t = np.clip((xx - xb) / 420.0, 0, 1); t = t * t * (3 - 2 * t)
pan = np.zeros((H, W, 4), np.uint8); pan[..., 0], pan[..., 1], pan[..., 2] = 48, 34, 22; pan[..., 3] = (250 * t).astype(np.uint8)
im = Image.alpha_composite(im, Image.fromarray(pan))
vg = Image.new('L', (W, H), 0); ImageDraw.Draw(vg).ellipse([-250, -200, W + 250, H + 220], fill=255); vg = vg.filter(ImageFilter.GaussianBlur(120)); im = Image.composite(im, Image.new('RGBA', (W, H), (34, 24, 16, 255)), vg.point(lambda v: int(190 + v * 0.25)))
src = Image.open("youtube/thumb/buford_oil_cut.png").convert("RGBA")   # vidIQ colour oil repaint (AI-made), cut by tools/cut_buford_bf.py; faces viewer's left = toward the action
a = np.array(src.split()[3]); a = cv2.erode(a, np.ones((11, 11), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)
g = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.25); g = g.point(lambda v: int(255 * (v / 255.0) ** 0.80))
sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); gr = np.array(Image.effect_noise(g.size, 40).convert('L')).astype(np.float32) - 128; sa_ = np.array(sep).astype(np.float32); sa_[..., :3] = np.clip(sa_[..., :3] + gr[..., None] * 0.35, 0, 255); sep = Image.fromarray(sa_.astype(np.uint8)); sep.putalpha(Image.fromarray(a))
S_ = float(sys.argv[3]) if len(sys.argv) > 3 else 0.64; sep = sep.resize((int(sep.width * S_), int(sep.height * S_)), Image.LANCZOS)
x0, y0 = int(1095 - 1000 * S_), int(34 - 44 * S_)
shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.7))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14)))
im.alpha_composite(sep, (x0, y0))
al = sep.split()[3]; edge = ImageChops.subtract(al, al.filter(ImageFilter.MinFilter(9))).filter(ImageFilter.GaussianBlur(3)); sd = np.linspace(1, 0, sep.width) ** 0.7
rim = Image.new("RGBA", sep.size, (255, 170, 90, 0)); rim.putalpha(Image.fromarray((np.array(edge).astype(float) * sd[None, :] * 0.40).clip(0, 255).astype(np.uint8))); im.alpha_composite(rim, (x0, y0))
# ---------- bottom red brush band with speckled white text ----------
FS = 200; CAP = 128   # round 2: word ~15 % taller (glyph box incl. the full stop)
while ImageFont.truetype(AN, FS).getlength(word) > 586: FS -= 4
f = ImageFont.truetype(AN, FS); tw = ImageDraw.Draw(im).textlength(word, font=f)
bx0, by0, bx1, by1 = -10, 500, int(36 + tw + 50), 712
m = Image.new("L", (W, H), 0); top = [(x, by0 + int(rng.integers(-12, 13))) for x in range(bx0, bx1 + 1, 10)]; bot = [(x, by1 + int(rng.integers(-10, 11))) for x in range(bx1, bx0 - 1, -10)]
right = [(bx1 + int(rng.integers(0, 30)), y) for y in range(by0, by1 + 1, 12)]
ImageDraw.Draw(m).polygon(top + right + bot, fill=255)
band = Image.new("RGBA", (W, H), (192, 24, 30, 255)); n = Image.effect_noise((W, H), 40).convert("L")
band = Image.composite(Image.new("RGBA", (W, H), (160, 16, 22, 255)), band, n.point(lambda v: 110 if v > 160 else 0))
im.paste(band, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
tg = Image.new("L", (int(tw) + 40, FS * 2), 0); ImageDraw.Draw(tg).text((20, FS), word, font=f, fill=255, anchor="lm"); tg = tg.crop(tg.getbbox()); tg = tg.resize((tg.width, int(CAP)), Image.LANCZOS); print("word cap px", tg.height, "band right", bx1)
tm = Image.new("L", (W, H), 0); tm.paste(tg, (36, int((by0 + by1) / 2 + 8 - tg.height / 2)))
speck = Image.effect_noise((W, H), 70).convert("L").point(lambda v: 0 if v > 238 else 255)
tm = ImageChops.multiply(tm, speck)
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (40, 0, 0, 180)), (4, 6), tm); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3)))
im.paste(Image.new("RGBA", (W, H), (250, 246, 238, 255)), (0, 0), tm)
im.alpha_composite(sep, (x0, y0)); im.alpha_composite(rim, (x0, y0))
im.convert("RGB").save(OUT, quality=92); print(OUT)
