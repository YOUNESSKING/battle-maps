"""JACKSON copy (owner 2026-12-10: "the Francis Marion thumbnail, that's the one"): marion/tools/make_thumb_backdoor.py with only
inputs, positions and labels changed. Background = vidIQ aerial of the Chalmette plain (ajackson/assets/thumb_bg_v2/bg6_aerial_chalmette.jpg),
portrait = vidIQ oil repaint of the Jarvis c.1819 portrait (ajackson/assets/portraits/jackson_repaint_cutout.png) in sepia.
usage: python3 ajackson/tools/make_thumb_backdoor.py "HE DUG."   -> ajackson/youtube/new_thumbs/thumb_v5_A_MAIN_backdoor_HE_DUG.jpg
v5 (owner + critics round 3): no black panel (painting runs behind the portrait, soft dark vignette only), arrow = British attack
into the wall, thicker blue line, 5 red columns angled at the wall, cooler dawn sky + river fog, tags +20 %.
--- original docstring ---
Marion thumbnail in the PUBLISHED Grant 'THE BACK DOOR' recipe (grant/youtube/grant-thumb-PUBLISHED_THE_BACK_DOOR.jpg):
painted aerial battlefield with dense troop formations (our unit blocks in formation clusters), two torn-parchment place tags,
one wide grungy white sweep arrow into the objective, big SEPIA portrait right on dark, bottom red brush band with speckled white text.
usage (from marion/): python3 tools/make_thumb_backdoor.py "HE RAN."   -> youtube/thumb/marion-BD-<word>.jpg"""
import sys, os, math, numpy as np, runpy, cv2
os.chdir('/home/user/battle-maps/marion')  # fonts at tools/ as in the original
AJ = '/home/user/battle-maps/ajackson/'
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops, ImageOps
W, H = 1280, 720; AN = "tools/Anton-Regular.ttf"; SERB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
v9 = runpy.run_path("tools/make_thumb_v10.py", run_name="lib") if False else None
word = sys.argv[1] if len(sys.argv) > 1 else "HE DUG."
rng = np.random.default_rng(8)
# ---------- background: painted aerial (vidIQ, Georgian house burning, dusty road, swamp + fog) ----------
im = Image.open(AJ + "assets/thumb_bg_v2/bg6_aerial_chalmette.jpg").convert("RGB").crop((0, 40, 1990, 1159)).resize((W, H), Image.LANCZOS)
im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.72)).enhance(1.1)
# v5: dawn, not sunset: cool the sky + river glare to pale gold (gradient mask over the top / river)
cool = ImageEnhance.Color(im).enhance(0.5); cool = Image.blend(cool, Image.new("RGB", (W, H), (240, 226, 186)), 0.22)
cool = cool.point(lambda v: min(255, int(v * 1.04 + 10)))
yy, xx = np.mgrid[0:H, 0:W]; mk = np.clip((150 - yy) / 90, 0, 1) * 0.9 + np.clip((330 - xx) / 200, 0, 1) * np.clip((330 - yy) / 120, 0, 1)
im = Image.composite(cool, im, Image.fromarray((np.clip(mk, 0, 1) * 235).astype(np.uint8)).filter(ImageFilter.GaussianBlur(20))).convert("RGBA")
def formation(im, c, col, cols, rows, cw=11, ch=7, gap=3, ang=-0.42):
    """a painted-looking block formation: grid of small blocks, rotated along the road, shadowed"""
    x0, y0 = c; lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); d, ds = ImageDraw.Draw(lay), ImageDraw.Draw(sh)
    ca, sa = math.cos(ang), math.sin(ang)
    for i in range(cols):
        for j in range(rows):
            u, v = i * (cw + gap), j * (ch + gap); x = x0 + u * ca - v * sa; y = y0 + u * sa + v * ca
            pts = [(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in [(0, 0), (cw, 0), (cw, ch), (0, ch)]]
            ds.polygon([(p[0] + 2, p[1] + 3) for p in pts], fill=(0, 0, 0, 150))
            shade = tuple(int(v_ * rng.uniform(0.85, 1.05)) for v_ in col); d.polygon(pts, fill=shade + (255,), outline=tuple(int(v_ * 0.55) for v_ in col) + (255,))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(2))); return Image.alpha_composite(im, lay)
RED, BLUE = (176, 34, 40), (38, 78, 168)
# Jackson's men: blue formations along the back of the mud wall (river to swamp)
for (x, y, c, r) in [(165, 252, 6, 4), (290, 255, 6, 4), (415, 258, 6, 4), (540, 261, 6, 4), (665, 264, 6, 4)]:
    im = formation(im, (x, y), BLUE, c, r, cw=13, ch=7, gap=3, ang=0.02)
# the British: red columns coming across the cane stubble toward the wall
for (x, y, c, r, a) in [(95, 492, 6, 4, -1.28), (225, 498, 7, 4, -1.40), (480, 492, 7, 4, -1.60), (610, 484, 6, 4, -1.76), (722, 470, 5, 4, -1.92)]:
    im = formation(im, (x, y - (30 if "|" in word else 0)), RED, c, r, cw=12, ch=8, ang=a)   # v9: lift above the taller two-line band
# morning mist drifting off the swamp edge, behind the portrait (keeps the field readable)
fog = Image.new("RGBA", (W, H), (0, 0, 0, 0)); fd = ImageDraw.Draw(fog)
for k in range(6): r = 70 + k * 26; fd.ellipse([860 - r * 1.6, 230 - r * 0.6, 860 + r * 1.6, 230 + r * 0.6], fill=(240, 236, 226, 22))
for (cx_, cy_, rx, ry) in [(90, 150, 230, 46), (170, 205, 210, 40), (40, 250, 170, 38), (250, 120, 200, 30)]:   # v5: river fog
    for k in range(4): fd.ellipse([cx_ - rx * (1 - k * .18), cy_ - ry * (1 - k * .18), cx_ + rx * (1 - k * .18), cy_ + ry * (1 - k * .18)], fill=(238, 238, 234, 40))
im = Image.alpha_composite(im, fog.filter(ImageFilter.GaussianBlur(30)))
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
im = grunge_arrow(im, [(300, 612), (318, 500), (384, 430), (360, 334)], 62, 48)   # v5: the British attack, straight into the wall
# ---------- torn parchment place tags ----------
def parchment(im, xy, lines, size=36):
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
im = parchment(im, (240, 84), ["THE MUD WALL"]); im = parchment(im, (450, 352) if "|" not in word else (440, 300), ["BRITISH ARMY"])   # v9: higher, clear of the lifted columns
# ---------- big sepia portrait right, directly over the painting (v5: no black panel; soft sepia bleed + dark vignette only) ----------
yy, xx = np.mgrid[0:H, 0:W].astype(float)
bleed = np.clip((xx - 860) / 420, 0, 1) ** 1.3 * 0.55                     # sepia wash toward the right edge
pg = ImageOps.colorize(ImageOps.grayscale(im.convert("RGB")), black=(30, 22, 14), mid=(120, 92, 62), white=(222, 200, 160)).convert("RGBA")
im = Image.composite(pg, im, Image.fromarray((bleed * 255).astype(np.uint8)))
vg = np.clip(np.clip((xx - 900) / 380, 0, 1) ** 2 * 0.5 + np.clip((yy - 420) / 300, 0, 1) * np.clip((xx - 820) / 460, 0, 1) * 0.35, 0, 0.62)
vgn = Image.new("RGBA", (W, H), (18, 13, 9, 0)); vgn.putalpha(Image.fromarray((vg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(25)))
im = Image.alpha_composite(im, vgn)
src = Image.open(AJ + "assets/portraits/jackson_repaint_cutout.png").convert("RGBA")   # 1536x1536, face centre (690, 560)
a = np.array(src.split()[3]); a = cv2.erode(a, np.ones((5, 5), np.uint8), 1); _, a = cv2.threshold(a, 128, 255, cv2.THRESH_BINARY); a = cv2.GaussianBlur(a, (3, 3), 0)
g = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.25)
sep = ImageOps.colorize(g, black=(26, 18, 12), mid=(140, 108, 78), white=(244, 230, 204)).convert("RGBA"); sep.putalpha(Image.fromarray(a))
s = 0.66; sep = sep.resize((int(sep.width * s), int(sep.height * s)), Image.LANCZOS)   # no flip: he already faces into the scene
fx, fy = 690 * s, 560 * s; x0, y0 = int(1058 - fx), int(362 - fy)
shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sb = Image.new("RGBA", sep.size, (0, 0, 0, 255)); sb.putalpha(sep.split()[3].point(lambda v: int(v * 0.7))); shd.alpha_composite(sb, (x0 - 14, y0 + 8))
im = Image.alpha_composite(im, shd.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(sep, (x0, y0))
# ---------- bottom red brush band with speckled white text ----------
lines = word.split("|")   # v9: "|" = line break (two-line band for longer hooks)
fs = 168 if len(lines) == 1 else 128
f = ImageFont.truetype(AN, fs); tw = max(ImageDraw.Draw(im).textlength(l, font=f) for l in lines)
lh = int(fs * 0.98)
bx0, by0, bx1, by1 = -10, 712 - 174 - lh * (len(lines) - 1) + (0 if len(lines) == 1 else 36), int(40 + tw + 70), 712
m = Image.new("L", (W, H), 0); top = [(x, by0 + int(rng.integers(-12, 13))) for x in range(bx0, bx1 + 1, 10)]; bot = [(x, by1 + int(rng.integers(-10, 11))) for x in range(bx1, bx0 - 1, -10)]
right = [(bx1 + int(rng.integers(0, 30)), y) for y in range(by0, by1 + 1, 12)]
ImageDraw.Draw(m).polygon(top + right + bot, fill=255)
band = Image.new("RGBA", (W, H), (192, 24, 30, 255)); n = Image.effect_noise((W, H), 40).convert("L")
band = Image.composite(Image.new("RGBA", (W, H), (160, 16, 22, 255)), band, n.point(lambda v: 110 if v > 160 else 0))
im.paste(band, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
tm = Image.new("L", (W, H), 0)
for i, l in enumerate(lines): ImageDraw.Draw(tm).text((40, (627 if len(lines) == 1 else by0 + 14 + lh // 2 + 8) + i * lh), l, font=f, fill=255, anchor="lm")
speck = Image.effect_noise((W, H), 70).convert("L").point(lambda v: 0 if v > 238 else 255)
tm = ImageChops.multiply(tm, speck)
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sh.paste(Image.new("RGBA", (W, H), (40, 0, 0, 180)), (4, 6), tm); im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(3)))
im.paste(Image.new("RGBA", (W, H), (250, 246, 238, 255)), (0, 0), tm)
key = word.replace("|", " ").replace(" ", "_").replace(".", "")
out = sys.argv[2] if len(sys.argv) > 2 else AJ + f"youtube/new_thumbs/thumb_v5_A_MAIN_backdoor_{key}.jpg"; im.convert("RGB").save(out, quality=94); print(out)
