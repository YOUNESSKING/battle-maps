"""Hancock thumbnail A (MAIN), PUBLISHED Grant 'THE BACK DOOR' recipe (copy of stuart/tools/make_thumb_backdoor_st.py, inputs/positions/labels changed):
vidIQ painted aerial of Cemetery Ridge, Gettysburg (AI-made, no people), BLUE Union blocks along the stone wall, a long RED line crossing the field (Pickett's charge; no white X),
ONE grungy sweep arrow, two torn-parchment tags, big SEPIA Hancock right (colour oil repaint of the LoC photograph, converted to sepia), bottom red brush band.
usage (from hancock/): python3 tools/make_thumb_backdoor_hc.py "HE CHOSE IT."   -> youtube/thumb_A.jpg"""
import sys, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
word = sys.argv[1] if len(sys.argv) > 1 else "HE CHOSE IT."
rng = np.random.default_rng(8)
im = Image.open("youtube/thumb/bg_vidiq_cemetery_ridge.jpg").convert("RGB").crop((300, 170, 1817, 1023)).resize((W, H), Image.LANCZOS)
im = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.58)).enhance(1.12)).enhance(0.82).convert("RGBA")
_fm = Image.new("L", (W, H), 0); ImageDraw.Draw(_fm).ellipse([20, 55, 200, 185], fill=255); _fm = _fm.filter(ImageFilter.GaussianBlur(18)); _col = im.crop((230, 0, 231, H)).resize((W, H), Image.NEAREST); _patch = _col; im = Image.composite(_patch, im, _fm)   # paint the sun disc out with sky from the right
_a = np.array(im).astype(np.float32); _yy = np.arange(H, dtype=np.float32)[:, None]; _g = np.clip((_yy - 150) / 60.0, 0, 1)[..., None]   # ground = below the horizon (y>~150)
_cool = np.array([0.74, 0.86, 1.0], np.float32); _a[..., :3] = _a[..., :3] * (1 - _g) + _a[..., :3] * _cool * 0.60 * _g; im = Image.fromarray(np.clip(_a, 0, 255).astype(np.uint8))
_sm = np.zeros((H, W), np.float32)
for (cx_, cy_, rx_, ry_) in [(430, 190, 120, 30), (590, 170, 140, 34), (760, 200, 130, 28), (300, 175, 90, 24)]: cv2.ellipse(_sm, (cx_, cy_), (rx_, ry_), -6, 0, 360, 1, -1)
_sm = cv2.GaussianBlur(_sm, (0, 0), 16); _sl = np.zeros((H, W, 4), np.uint8); _sl[..., 0], _sl[..., 1], _sl[..., 2] = 92, 86, 84; _sl[..., 3] = (_sm * 150).astype(np.uint8); im = Image.alpha_composite(im, Image.fromarray(_sl))   # cannon smoke on the ridge
BGL = np.array(ImageOps.grayscale(im.convert("RGB"))).astype(np.float32) / 255.0
def formation(im, c, col, cols, rows, cw=38, ch=22, gap=6, ang=-0.42, ol=None, mark="inf"):
    """matte block formation, rotated, perspective-scaled (far rows ~55 %, near ~125 %), soft ground shadow, terrain texture multiplied in"""
    x0, y0 = c; k = 0.72 + 0.32 * min(1, max(0, (y0 - 230) / 230)); cw, ch, gap = cw * k, ch * k, gap * k
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    ca, sa = math.cos(ang), math.sin(ang)
    for i in range(cols):
        for j in range(rows):
            u, v = i * (cw + gap) + rng.uniform(-4, 4) * k, j * (ch + gap) + rng.uniform(-3, 3) * k; x = x0 + u * ca - v * sa; y = y0 + u * sa + v * ca
            bs = rng.uniform(0.86, 1.14) if mark == 'inf' else 1.0; ja = rng.uniform(-0.09, 0.09) if mark == 'inf' else 0.0; cA, sA = math.cos(ang + ja) / math.cos(ang) * ca if False else math.cos(ang + ja), math.sin(ang + ja)
            pts = [(x + px * bs * cA - py * bs * sA, y + px * bs * sA + py * bs * cA) for px, py in [(0, 0), (cw, 0), (cw, ch), (0, ch)]]
            ds.polygon([(p[0] + 3 * k, p[1] + 4 * k) for p in pts], fill=(0, 0, 0, 130))
            shade = tuple(int(v_ * rng.uniform(0.9, 1.04)) for v_ in col); d.polygon(pts, fill=shade + (255,), outline=(ol if ol else tuple(int(v_ * 0.6) for v_ in col)) + (255,), width=2)
            cx_, cy_ = sum(p_[0] for p_ in pts) / 4, sum(p_[1] for p_ in pts) / 4
            if mark == "inf":   # kit-style infantry mark: one short dark bar in the middle, never touching the corners (no saltire)
                d.line([(cx_ - cw * 0.17 * ca, cy_ - cw * 0.17 * sa), (cx_ + cw * 0.17 * ca, cy_ + cw * 0.17 * sa)], fill=(30, 10, 12, 255), width=max(3, int(ch * 0.2)))
                d.line([(pts[0][0] * .75 + pts[1][0] * .25, pts[0][1] * .75 + pts[1][1] * .25), (pts[0][0] * .25 + pts[1][0] * .75, pts[0][1] * .25 + pts[1][1] * .75)], fill=(255, 190, 176, 255), width=2)   # top highlight
            elif mark == "cav":   # one cavalry slash, bottom-left to top-right
                d.line([(cx_ - cw * 0.3 * ca + ch * 0.3 * sa, cy_ - cw * 0.3 * sa - ch * 0.3 * ca), (cx_ + cw * 0.3 * ca - ch * 0.3 * sa, cy_ + cw * 0.3 * sa + ch * 0.3 * ca)], fill=(236, 232, 220, 255), width=3)
    arr = np.array(lay).astype(np.float32); f = 0.82 + 0.36 * BGL; arr[..., :3] = np.clip(arr[..., :3] * f[..., None], 0, 255); lay = Image.fromarray(arr.astype(np.uint8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3 * k))); return Image.alpha_composite(im, lay)
RED, BLUE = (196, 36, 44), (46, 86, 170); RED_OL, BLUE_OL = (246, 214, 204), (16, 26, 60)
# Pickett's charge (RED, Confederate): ~36 painted-in blocks in 3 brigade rows (Pettigrew back, Pickett mid, Trimble front), perspective-scaled, slanting up toward the copse; Union (BLUE) small on the stone wall
def rowblocks(im, x0, y0, x1, y1, n, w, h, col, ol, tick=True, jit=2.0):
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    for i in range(n):
        t = i / max(1, n - 1); x = x0 + (x1 - x0) * t + rng.uniform(-jit, jit); y = y0 + (y1 - y0) * t + rng.uniform(-jit, jit); ang = math.atan2(y1 - y0, x1 - x0) + rng.uniform(-0.04, 0.04)
        ca, sa = math.cos(ang), math.sin(ang); P = lambda px, py, o=0: (x + px * ca - py * sa + o, y + px * sa + py * ca + o * 0.8)
        pts = [P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2)]
        ds.polygon([P(px, py, w * 0.12) for px, py in [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]], fill=(0, 0, 0, 80))
        sc = tuple(int(v_ * rng.uniform(0.92, 1.04)) for v_ in col); d.polygon(pts, fill=sc + (255,), outline=ol + (255,), width=1)
        d.line([P(-w * 0.45, -h * 0.34), P(w * 0.45, -h * 0.34)], fill=tuple(min(255, int(v_ * 1.25)) for v_ in sc) + (255,), width=1)   # light top edge
        if tick: d.line([P(-w * 0.14, h * 0.05), P(w * 0.14, h * 0.05)], fill=tuple(int(v_ * 0.35) for v_ in col) + (255,), width=max(1, int(h * 0.14)))
    arr = np.array(lay).astype(np.float32); f = 0.80 + 0.40 * BGL; warm = np.array([1.0, 0.93, 0.84], np.float32)
    arr[..., :3] = np.clip(arr[..., :3] * f[..., None] * (0.85 + 0.15 * warm), 0, 255); lay = Image.fromarray(arr.astype(np.uint8))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(4.5))); return Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(0.8)))
def dust(im, x0, x1, y, hh):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int((x0 + x1) / 2), int(y + hh * 0.5)), (int((x1 - x0) / 2 + 20), int(hh)), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 14)
    lay = np.zeros((H, W, 4), np.uint8); lay[..., 0], lay[..., 1], lay[..., 2] = 176, 142, 98; lay[..., 3] = (m * 105).astype(np.uint8); return Image.alpha_composite(im, Image.fromarray(lay))
RED_C, BLUE_C = (150, 52, 50), (64, 92, 150); RED_OL, BLUE_OL = (104, 22, 24), (22, 40, 92)
def cluster(im, cx, cy, cols, rows, w, h, ang, col=RED_C, ol=RED_OL, dust_a=0):
    """tight regiment: blocks edge to edge, rotated; dust trails behind (down-left)"""
    ca, sa = math.cos(ang), math.sin(ang)
    if dust_a:
        m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int(cx - 40 * ca - 8), int(cy + 24)), (int(cols * w * 0.6 + 20), int(rows * h * 0.6 + 9)), math.degrees(ang), 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 11)
        lay = np.zeros((H, W, 4), np.uint8); lay[..., 0], lay[..., 1], lay[..., 2] = 190, 156, 108; lay[..., 3] = (m * dust_a).astype(np.uint8); im = Image.alpha_composite(im, Image.fromarray(lay))
    for r_ in range(rows):
        off = (r_ - (rows - 1) / 2) * (h + 1.5); ox, oy = -sa * off, ca * off; half = (cols - 1) * (w + 1.5) / 2
        im = rowblocks(im, cx + ox - ca * half, cy + oy - sa * half, cx + ox + ca * half, cy + oy + sa * half, cols, w, h, col, ol, tick=False, jit=0.5)
    return im
COPSE = (500, 160)
# 4 brigade masses (irregular regiments of different sizes), each marching toward the copse
MASSES = [  # (cx, cy, cols, rows, w, h)
    (70, 352, 4, 2, 22, 13), (175, 336, 2, 3, 22, 13), (270, 345, 3, 1, 22, 13), (360, 322, 2, 2, 22, 13),
    (60, 410, 3, 2, 28, 17), (160, 396, 2, 2, 28, 17), (255, 400, 4, 2, 28, 17), (370, 378, 3, 1, 28, 17), (455, 366, 2, 2, 28, 17),
    (95, 462, 3, 2, 34, 20), (215, 450, 2, 2, 34, 20), (330, 440, 3, 2, 34, 20), (450, 420, 2, 2, 34, 20)]
for (cx_, cy_, c_, r_, w_, h_) in MASSES:
    ang = 0.45 * math.atan2(COPSE[1] - cy_, COPSE[0] - cx_) + rng.uniform(-0.08, 0.08)
    im = cluster(im, cx_ + rng.uniform(-6, 6), cy_ + rng.uniform(-5, 5), c_, r_, w_, h_, ang, dust_a=120)
im = rowblocks(im, 385, 224, 665, 219, 12, 23, 13, BLUE_C, BLUE_OL, tick=False, jit=1.6)   # ONE dense Union line on the wall + copse
im = rowblocks(im, 395, 236, 655, 232, 11, 23, 13, BLUE_C, BLUE_OL, tick=False, jit=1.8)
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
    ang = math.atan2(P[-1][1] - P[-5][1], P[-1][0] - P[-5][0]); ex, ey = P[-1]; hw, hl = w1 * 1.2, w1 * 1.6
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
im = grunge_arrow(im, [(0, 330), (110, 290), (240, 278), (365, 245)], 24, 46)   # loops up the west side, over the top of the arc, ends toward Richmond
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
im = parchment(im, (250, 62), ["CEMETERY RIDGE"], 28); im = parchment(im, (60, 392), ["PICKETT\u2019S CHARGE"], 26)
# ---------- big sepia portrait right, on dark ----------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nz = np.array(Image.effect_noise((W, H), 80).convert("L").filter(ImageFilter.GaussianBlur(40))).astype(np.float32)
xb = 600 - 90 * yy / H + (nz - 128) * 1.4            # diagonal, smoke-textured boundary (900 at the top, 810 at the bottom)
t = np.clip((xx - xb) / 420.0, 0, 1); t = t * t * (3 - 2 * t)
pan = np.zeros((H, W, 4), np.uint8); pan[..., 0], pan[..., 1], pan[..., 2] = 52, 36, 24; pan[..., 3] = (248 * t).astype(np.uint8)
im = Image.alpha_composite(im, Image.fromarray(pan))
vg = Image.new('L', (W, H), 0); ImageDraw.Draw(vg).ellipse([-250, -200, W + 250, H + 220], fill=255); vg = vg.filter(ImageFilter.GaussianBlur(120)); im = Image.composite(im, Image.new('RGBA', (W, H), (34, 24, 16, 255)), vg.point(lambda v: int(190 + v * 0.25)))
src = Image.open("youtube/thumb/hancock_oil_cut2.png").convert("RGBA")   # colour oil repaint of the LoC photograph (vidIQ, AI-made), cut by tools/cut_hancock_hc.py
a = np.array(src.split()[3]); a[1200:, 940:] = 0; a = cv2.erode(a, np.ones((15, 15), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)
g = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.25); g = g.point(lambda v: int(255 * (v / 255.0) ** 0.82))
sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); gr = np.array(Image.effect_noise(g.size, 40).convert('L')).astype(np.float32) - 128; sa_ = np.array(sep).astype(np.float32); sa_[..., :3] = np.clip(sa_[..., :3] + gr[..., None] * 0.35, 0, 255); sep = Image.fromarray(sa_.astype(np.uint8)); sep.putalpha(Image.fromarray(a))
# (portrait faces left already) he turns toward the viewer's left = toward the action
s_ = 0.75; sep = sep.resize((int(sep.width * s_), int(sep.height * s_)), Image.LANCZOS)
x0, y0 = 560, -138
shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.7))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14)))
im.alpha_composite(sep, (x0, y0))
# faint inner light on the lit (left) side only: 2 px, ~25 %, no outer glow
al = sep.split()[3]; edge = ImageChops.subtract(al, al.filter(ImageFilter.MinFilter(9))).filter(ImageFilter.GaussianBlur(3)); sd = np.linspace(1, 0, sep.width) ** 0.7
rim = Image.new("RGBA", sep.size, (255, 170, 90, 0)); rim.putalpha(Image.fromarray((np.array(edge).astype(float) * sd[None, :] * 0.45).clip(0, 255).astype(np.uint8))); im.alpha_composite(rim, (x0, y0))
# ---------- bottom red brush band with speckled white text ----------
FS = 200
while ImageFont.truetype(AN, FS).getlength(word) > 440: FS -= 4
f = ImageFont.truetype(AN, FS); tw = ImageDraw.Draw(im).textlength(word, font=f)
bx0, by0, bx1, by1 = -10, 486, int(40 + tw + 60), 712
m = Image.new("L", (W, H), 0); top = [(x, by0 + int(rng.integers(-12, 13))) for x in range(bx0, bx1 + 1, 10)]; bot = [(x, by1 + int(rng.integers(-10, 11))) for x in range(bx1, bx0 - 1, -10)]
right = [(bx1 + int(rng.integers(0, 30)), y) for y in range(by0, by1 + 1, 12)]
ImageDraw.Draw(m).polygon(top + right + bot, fill=255)
band = Image.new("RGBA", (W, H), (192, 24, 30, 255)); n = Image.effect_noise((W, H), 40).convert("L")
band = Image.composite(Image.new("RGBA", (W, H), (160, 16, 22, 255)), band, n.point(lambda v: 110 if v > 160 else 0))
im.paste(band, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
tg = Image.new("L", (int(tw) + 40, FS * 2), 0); ImageDraw.Draw(tg).text((20, FS), word, font=f, fill=255, anchor="lm"); tg = tg.crop(tg.getbbox()); tg = tg.resize((tg.width, int(tg.height * 1.32)), Image.LANCZOS)
tm = Image.new("L", (W, H), 0); tm.paste(tg, (40, int((by0 + by1) / 2 + 10 - tg.height / 2)))
speck = Image.effect_noise((W, H), 70).convert("L").point(lambda v: 0 if v > 238 else 255)
tm = ImageChops.multiply(tm, speck)
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (40, 0, 0, 180)), (4, 6), tm); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3)))
im.paste(Image.new("RGBA", (W, H), (250, 246, 238, 255)), (0, 0), tm)
im.alpha_composite(sep, (x0, y0)); im.alpha_composite(rim, (x0, y0))
key = word.replace(" ", "_").replace(".", "")
out = f"youtube/thumb_A.jpg"; im.convert("RGB").save(out, quality=94); print(out)
