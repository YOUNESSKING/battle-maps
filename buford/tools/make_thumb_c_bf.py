"""Buford thumbnail C ("Margins merge", research/study/11_competitors_next_commander_2026-12-19.md section 6), adapted from tools/make_thumb_backdoor_bf.py:
- background: OUR painted Gettysburg basemap (assets/gettys_m.jpg, 5760x3240 = 2x the 2880 map px of assets/gettys_m.json), cropped on the ground from Marsh Creek
  east to the town, graded to night, with faint relief drawn along Herr / McPherson / Seminary ridges and the roads converging on the town (kit/data/places.py LINES_BF, OSM-derived)
- ONE hand-drawn wobbly RED route line along the Chambersburg Pike from the west edge, glowing dot at its head, stopping AT a short line of small flat BLUE unit boxes
  (Buford's dismounted line on McPherson's Ridge) = "the enemy came down this road and was stopped here"
- the real Brady photo (assets/media/arch_buford.jpg, LoC Brady-Handy LC-BH82-4456, public domain), cut with tools/cut_buford_bf.py -> youtube/thumb/buford_photo_cut.png,
  black-and-white with a light sepia tone, on a solid RED circle at the right, head breaking out of the top
- 2+1-line caption bottom-left: black Anton caps on cream strips with ONE red word, + small white caps on black
No AI images. usage (from buford/): python3 tools/make_thumb_c_bf.py [out.jpg]   -> youtube/thumb_C.jpg"""
import sys, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from proj import ll2px
import places as PL
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; OSW = "tools/oswald-latin-700-normal.ttf"
OUT = sys.argv[1] if len(sys.argv) > 1 else "youtube/thumb_C.jpg"
rng = np.random.default_rng(28)
# ---------- background crop: gettys_m (2x map px). X0/Y0/CW in 5760 px ----------
X0, Y0, CW = 500, 420, 2600; CH = CW * 9 // 16; S = W / CW
def T(p):   # 2880 map px -> thumb px
    return ((2 * p[0] - X0) * S, (2 * p[1] - Y0) * S)
def TL(pts): return [T(tuple(ll2px("gettys", *q))) for q in pts]
im = Image.open("assets/gettys_m.jpg").convert("RGB").crop((X0, Y0, X0 + CW, Y0 + CH)).resize((W, H), Image.LANCZOS)
# night grade: desaturate, darken, cool blue-green; keep the woods/ground texture as faint relief
im = ImageEnhance.Color(im).enhance(0.30); im = ImageEnhance.Contrast(im).enhance(1.25)
a = np.array(im).astype(np.float32) / 255.0
lum = a.mean(axis=2, keepdims=True)
night = np.array([0.55, 0.66, 0.78], np.float32)      # moonlit blue-teal
a = (a * 0.45 + lum * 0.55) * night * 1.08
a = np.clip(a, 0, 1)

def soft_line(arr, pts, width, col, alpha, blur, offset=(0, 0)):
    m = np.zeros((H, W), np.float32); P = np.array([(x + offset[0], y + offset[1]) for x, y in pts], np.int32)
    cv2.polylines(m, [P], False, 1.0, int(width), cv2.LINE_AA); m = cv2.GaussianBlur(m, (0, 0), blur) * alpha
    c = np.array(col, np.float32)[None, None, :] / 255.0; return arr * (1 - m[..., None]) + c * m[..., None]
# faint relief: each ridge gets a lit west face and a shadow on the east (light from the west/moon)
for k in ("herr_ridge", "mcpherson_ridge", "seminary_ridge"):
    P = TL(PL.LINES_BF[k])
    a = soft_line(a, P, 26, (8, 12, 18), 0.55, 9, offset=(13, 4))
    a = soft_line(a, P, 18, (150, 170, 182), 0.22, 7, offset=(-7, -2))
# roads converging on the town (pale dirt lines, the Pike a touch stronger)
TOWN2880 = tuple(ll2px("gettys", *PL.PLACES["gettysburg"]))
def road(k):
    Q = [tuple(ll2px("gettys", *q)) for q in PL.LINES_BF[k]]; Q = [Q[0]] + [q for q in Q[1:] if math.dist(q, TOWN2880) > 70]; return [T(q) for q in Q]
for k in ("fairfield_road", "mummasburg_road", "carlisle_road", "harrisburg_road", "chambersburg_pike"):
    P = road(k); a = soft_line(a, P, 4, (6, 8, 10), 0.45, 1.6, offset=(1, 2)); a = soft_line(a, P, 2 if k != "chambersburg_pike" else 3, (196, 186, 160), 0.55, 0.8)
tx, ty = T(PL.PLACES["gettysburg"])
for ang in (-0.15, 0.55, 1.15, 2.0):   # stubs of the roads leaving east/south (Hanover/York, Baltimore Pike, Taneytown, Emmitsburg)
    a = soft_line(a, [(tx, ty), (tx + math.cos(ang) * 160, ty + math.sin(ang) * 160)], 2, (196, 186, 160), 0.40, 0.8)
# the town: a small warm glow of lamplight where the roads meet
g = np.zeros((H, W), np.float32); cv2.circle(g, (int(tx), int(ty)), 16, 1.0, -1); g = cv2.GaussianBlur(g, (0, 0), 16) * 0.55
a = a + g[..., None] * np.array([1.0, 0.70, 0.36], np.float32)[None, None, :] * 0.55
for _ in range(14):
    lx, ly = tx + rng.normal(0, 7), ty + rng.normal(0, 6); cv2.rectangle(a, (int(lx), int(ly)), (int(lx) + 2, int(ly) + 2), (1.0, 0.82, 0.52), -1)
# vignette + darker bottom-left for the caption
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
v = 1 - 0.55 * np.clip(((xx - 560) / 900) ** 2 + ((yy - 300) / 520) ** 2, 0, 1)
v *= 1 - 0.35 * np.clip((yy - 420) / 300, 0, 1) * np.clip((760 - xx) / 760, 0, 1)
a = np.clip(a * v[..., None], 0, 1)
im = Image.fromarray((a * 255).astype(np.uint8)).convert("RGBA")
# film grain
gr = np.array(Image.effect_noise((W, H), 22).convert("L")).astype(np.float32) - 128
arr = np.array(im).astype(np.float32); arr[..., :3] = np.clip(arr[..., :3] + gr[..., None] * 0.10, 0, 255); im = Image.fromarray(arr.astype(np.uint8))

# ---------- BLUE: Buford's dismounted line on McPherson's Ridge (small flat kit boxes, Grant-reference size, soft shadows) ----------
BLUE_C, BLUE_OL = (52, 112, 230), (14, 30, 86)
def box(im, cx, cy, w, h, ang, col, ol, sha=150):
    ca, sa = math.cos(ang), math.sin(ang); P = lambda px, py, o=0.0: (cx + px * ca - py * sa + o, cy + px * sa + py * ca + o * 0.9)
    q = [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).polygon([P(x, y, 5) for x, y in q], fill=(0, 0, 0, sha)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3.5)))
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); c = tuple(int(v_ * rng.uniform(0.94, 1.04)) for v_ in col)
    d.polygon([P(x, y) for x, y in q], fill=c + (255,), outline=ol + (255,), width=1)
    d.line([P(-w * 0.44, -h * 0.30), P(w * 0.44, -h * 0.30)], fill=tuple(min(255, int(v_ * 1.3)) for v_ in c) + (255,), width=1)   # light top edge
    return Image.alpha_composite(im, lay.filter(ImageFilter.GaussianBlur(0.6)))
MC = TL(PL.LINES_BF["mcpherson_ridge"])
def along(P, t):   # point + tangent angle at fraction t of polyline P
    seg = [math.dist(P[i], P[i + 1]) for i in range(len(P) - 1)]; L = sum(seg); s = t * L
    for i, l in enumerate(seg):
        if s <= l or i == len(seg) - 1:
            u = s / l; x = P[i][0] + (P[i + 1][0] - P[i][0]) * u; y = P[i][1] + (P[i + 1][1] - P[i][1]) * u; return x, y, math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])
        s -= l
BOXW, BOXH = 38, 23
for t in (0.03, 0.17, 0.31, 0.45, 0.59):   # one box sits on the Pike   # Pike crosses the ridge at ~t 0.45; line N of the railroad cut to S of the Pike
    x, y, ang = along(MC, t); im = box(im, x + 14, y, BOXW, BOXH, ang, BLUE_C, BLUE_OL)

# ---------- RED: ONE hand-drawn route line along the Chambersburg Pike from the west, stopping AT the blue line ----------
PK = TL(PL.LINES_BF["chambersburg_pike"])[::-1]          # west -> town
PK = [p for p in PK if p[0] < 999]
pts = []
for i in range(len(PK) - 1):
    for u in np.linspace(0, 1, 30, endpoint=False): pts.append((PK[i][0] + (PK[i + 1][0] - PK[i][0]) * u, PK[i][1] + (PK[i + 1][1] - PK[i][1]) * u))
pts.append(PK[-1]); pts = np.array(pts, np.float32)
stop_x = along(MC, 0.45)[0] - 8                         # head stops just in front (west) of the boxes
pts = pts[pts[:, 0] <= stop_x]; pts[0, 0] = -20
# hand wobble: low-frequency perpendicular noise
n = len(pts); wob = np.convolve(rng.normal(0, 1, n + 40), np.ones(21) / 21, "same")[20:20 + n] * 16.0
tan = np.gradient(pts, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True) + 1e-6; nor = np.stack([-tan[:, 1], tan[:, 0]], 1)
pts = pts + nor * wob[:, None] * np.linspace(0.7, 0.2, n)[:, None]
pts = cv2.GaussianBlur(pts.reshape(-1, 1, 2), (1, 9), 0).reshape(-1, 2)
hx, hy = pts[-1]
def stroke(width, col, a_, blur):
    m = np.zeros((H, W), np.float32)
    for i in range(len(pts) - 1):   # slightly varying width = marker feel
        wv = width * (0.85 + 0.25 * math.sin(i * 0.11) + 0.10 * rng.random()); cv2.line(m, tuple(np.int32(pts[i])), tuple(np.int32(pts[i + 1])), 1.0, max(1, int(wv)), cv2.LINE_AA)
    if blur: m = cv2.GaussianBlur(m, (0, 0), blur)
    lay = np.zeros((H, W, 4), np.uint8); lay[..., :3] = col; lay[..., 3] = (np.clip(m, 0, 1) * a_).astype(np.uint8); return Image.fromarray(lay)
im = Image.alpha_composite(im, stroke(26, (0, 0, 0), 150, 6))          # drop shadow
im = Image.alpha_composite(im, stroke(30, (255, 40, 30), 120, 10))      # glow
im = Image.alpha_composite(im, stroke(11, (226, 30, 34), 255, 0.6))    # the line
im = Image.alpha_composite(im, stroke(3, (255, 120, 100), 150, 0.8))   # hot core
# glowing dot at the head (where they were stopped)
gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(gl); d.ellipse([hx - 30, hy - 30, hx + 30, hy + 30], fill=(255, 70, 40, 200)); im = Image.alpha_composite(im, gl.filter(ImageFilter.GaussianBlur(14)))
d = ImageDraw.Draw(im); d.ellipse([hx - 11, hy - 11, hx + 11, hy + 11], fill=(236, 34, 34, 255), outline=(90, 8, 10, 255), width=2); d.ellipse([hx - 5, hy - 5, hx + 5, hy + 5], fill=(255, 236, 214, 255))

# ---------- RED circle + Brady photo portrait (B/W, light sepia) ----------
CX, CY, CR = 1036, 472, 240
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([CX - CR + 8, CY - CR + 12, CX + CR + 8, CY + CR + 12], fill=(0, 0, 0, 170)); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(14)))
circ = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(circ).ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=(206, 26, 32, 255))
ca = np.array(circ).astype(np.float32); sh_ = 1 - 0.18 * np.clip(((xx - CX + 80) ** 2 + (yy - CY + 90) ** 2) ** 0.5 / (CR * 1.6), 0, 1); ca[..., :3] *= sh_[..., None]; im = Image.alpha_composite(im, Image.fromarray(ca.astype(np.uint8)))
src = Image.open("youtube/thumb/buford_photo_cut.png").convert("RGBA")
rgb = np.array(src.convert("RGB")); gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
spk = (gray.astype(np.int16) - cv2.medianBlur(gray, 9).astype(np.int16)) > 32   # white dust specks on the old plate -> inpaint
spk = cv2.dilate(spk.astype(np.uint8) * 255, np.ones((3, 3), np.uint8)); gray = cv2.inpaint(gray, spk, 4, cv2.INPAINT_TELEA)
g = ImageEnhance.Contrast(Image.fromarray(gray)).enhance(1.30); g = g.point(lambda v_: int(255 * (v_ / 255.0) ** 0.92))
por = ImageOps.colorize(g, black=(14, 12, 10), mid=(128, 118, 104), white=(246, 238, 222)).convert("RGBA")
al = np.array(src.split()[3]); al = cv2.erode(al, np.ones((5, 5), np.uint8), 1); al = cv2.GaussianBlur(al, (3, 3), 0); por.putalpha(Image.fromarray(al))
PS = 0.63; por = por.resize((int(por.width * PS), int(por.height * PS)), Image.LANCZOS)
px0, py0 = int(CX - 665 * PS), int(84 - 445 * PS)          # face centre (x~665 in the photo) over the circle centre; hair top at y~84
lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); lay.alpha_composite(por, (px0, py0))
clip = Image.new("L", (W, H), 0); dc = ImageDraw.Draw(clip); dc.ellipse([CX - CR, CY - CR, CX + CR, CY + CR], fill=255); dc.rectangle([CX - CR + 40, 0, W, CY - 120], fill=255)   # body clipped by the circle, head breaks out of the top
lay.putalpha(ImageChops.multiply(lay.split()[3], clip))
psh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); psh.paste(Image.new("RGBA", (W, H), (0, 0, 0, 150)), (-10, 8), lay.split()[3]); im = Image.alpha_composite(im, psh.filter(ImageFilter.GaussianBlur(10)))
im = Image.alpha_composite(im, lay)
print("face hair-to-chin px ~", int((905 - 445) * PS), "=", round((905 - 445) * PS / H * 100), "% of H")

# ---------- caption: 2 cream strips (black Anton, ONE red word) + 1 small white-on-black line ----------
def strip_line(im, x, y, parts, size, bg, pad=(16, 10), tilt=0.0):
    f = ImageFont.truetype(AN, size); d0 = ImageDraw.Draw(im)
    tw = sum(d0.textlength(t, font=f) for t, _ in parts); bb = f.getbbox("HD2,"); cap = bb[3] - bb[1]
    bw, bh = int(tw + 2 * pad[0]), int(cap + 2 * pad[1])
    tile = Image.new("RGBA", (bw, bh), bg + (255,)); dt = ImageDraw.Draw(tile); cx_ = pad[0]
    for t, c in parts: dt.text((cx_, pad[1] - bb[1]), t, font=f, fill=c); cx_ += dt.textlength(t, font=f)
    if tilt: tile = tile.rotate(tilt, expand=True, resample=Image.BICUBIC)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", tile.size, (0, 0, 0, 170)), (x + 5, y + 7), tile.split()[3]); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(5)))
    im.alpha_composite(tile, (x, y)); return im, bw, bh
CREAM, INK, RED = (244, 236, 216), (16, 14, 12), (204, 22, 30)
L1, L2 = [("2,700 CAVALRY", INK)], [("HE ", INK), ("DISMOUNTED.", RED)]
SZ = 140
while ImageDraw.Draw(im).textlength("HE DISMOUNTED.", font=ImageFont.truetype(AN, SZ)) > 640: SZ -= 2
X = 30
def measure(parts, size, pad):
    f = ImageFont.truetype(AN, size); bb = f.getbbox("HD2,"); return int(sum(f.getlength(t) for t, _ in parts) + 2 * pad[0]), int(bb[3] - bb[1] + 2 * pad[1])
L3 = [("GETTYSBURG \u00b7 1 JULY 1863", (250, 248, 242))]; P3 = (14, 9); P12 = (18, 12)
h3 = measure(L3, 34, P3)[1]; h2 = measure(L2, SZ, P12)[1]; h1 = measure(L1, SZ, P12)[1]
y3 = H - 26 - h3; y2 = y3 - 10 - h2; y1 = y2 - 8 - h1
im, _, _ = strip_line(im, X, y1, L1, SZ, CREAM, P12)
im, _, _ = strip_line(im, X, y2, L2, SZ, CREAM, P12)
im, _, _ = strip_line(im, X, y3, L3, 34, (10, 10, 10), P3)
print("caption size", SZ, "strips y", y1, y2, y3)
im.convert("RGB").save(OUT, quality=90, optimize=True); print(OUT)
