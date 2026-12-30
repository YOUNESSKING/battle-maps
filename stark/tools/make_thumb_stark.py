#!/usr/bin/env python3
"""John Stark #32 thumbnails: A (MAIN, the published "Back Door" recipe) and B (the Grand Maneuver navy recipe), same word "HE QUIT." (he resigned his commission
in March 1777 and won at Bennington in August). Method after antietam/tools/make_thumb_antietam.py. Real material only: our painted Hudson sheet and the engraved
frontispiece of Caleb Stark's Memoir (1860, public domain), cut out and toned; nothing redrawn, not mirrored, nothing AI-made.
usage: python3 stark/tools/make_thumb_stark.py [A] [B] [sheet]   -> stark/youtube/thumb_A.jpg, thumb_B.jpg, thumbs_sheet.jpg"""
import math, os, sys
import cv2, numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
cv2.setNumThreads(1)
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ARC = F + "/assets/media/archive/"; OUT = F + "/youtube/"
W, H = 1280, 720; WORD = "HE QUIT."; LINE = "BENNINGTON, 1777"
AN, CIN, SERB = F + "/tools/Anton-Regular.ttf", F + "/tools/cinzel-600.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
CREAM, INK, RED, VERM, NAVY, EDGE = (244, 236, 216), (18, 14, 12), (192, 24, 30), (0xd4, 0x47, 0x2f), (0x1e, 0x3f, 0x94), (0xf6, 0xee, 0xda)
rng = np.random.default_rng(32); font = ImageFont.truetype
def blank(c=(0, 0, 0, 0)): return Image.new("RGBA", (W, H), c)
def blur(im, r): return im.filter(ImageFilter.GaussianBlur(r))
def noise(sig): return Image.fromarray(np.clip(rng.normal(128, sig, (H, W)), 0, 255).astype(np.uint8))
def shadow(im, mask, dx, dy, r, op):
    s = blank(); s.paste(blank((0, 0, 0, op)), (dx, dy), mask); return Image.alpha_composite(im, blur(s, r))

# ---------- portrait: hand outline on the engraving (px of a 700 px wide view), refined by grabCut ----------
POLY = [(330, 50), (385, 47), (440, 54), (500, 78), (540, 112), (566, 160), (581, 222), (580, 300), (574, 400), (560, 440), (549, 480), (538, 520), (527, 560), (520, 604), (548, 640), (564, 656), (556, 668), (540, 672), (560, 750), (590, 830), (660, 862), (720, 884), (720, 990), (-20, 990), (-20, 802), (60, 775), (100, 750), (130, 640), (150, 540), (163, 488), (190, 470), (140, 412), (100, 370), (87, 310), (110, 240), (150, 180), (200, 110), (262, 68)]
def soft(q, n=3):
    for _ in range(n): q = [v for a, b in zip(q, q[1:] + q[:1]) for v in ((.8 * a[0] + .2 * b[0], .8 * a[1] + .2 * b[1]), (.2 * a[0] + .8 * b[0], .2 * a[1] + .8 * b[1]))]
    return q
def portrait(key, head_h, cx, top):
    im = Image.open(F + "/desk/assets/stark_head.png").convert("RGB"); w, h = im.size; k = w / 700; a = np.asarray(im)[:, :, ::-1].copy()
    q = np.round(np.array(soft(POLY)) * k).astype(np.int32); m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [q], 255); al = cv2.GaussianBlur(m, (0, 0), 1.8)
    g = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), (0, 0), 2.4) * .65 + cv2.cvtColor(a, cv2.COLOR_BGR2GRAY) * .35; lo, hi = np.percentile(g[m > 128], (1, 99.5)); g = np.clip((g.astype(float) - lo) / (hi - lo), 0, 1); g = np.clip(g ** 1.35, 0, 1)
    p = ImageOps.colorize(Image.fromarray((g * 255).astype(np.uint8)), black=(20, 14, 11), mid=(150, 112, 78), white=(252, 238, 214)).convert("RGBA"); p.putalpha(Image.fromarray(al))
    s = head_h / ((665 - 50) * k); p = p.resize((int(w * s), int(h * s)), Image.LANCZOS); lay = blank(); lay.paste(p, (int(cx - 335 * k * s), int(top - 50 * k * s))); return lay
def put(im, p, rim=(255, 214, 150)):
    a = p.split()[3]; im = shadow(im, a, 0, 6, 16, 210)
    e = blank(rim + (0,)); e.putalpha(ImageChops.subtract(a.filter(ImageFilter.MaxFilter(5)), a).filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: int(v * .28)))
    return Image.alpha_composite(Image.alpha_composite(im, e), p)

# ---------- shared drawing ----------
def ubox(im, c, col, w=71, h=45):
    S = 4; b = Image.new("RGBA", ((w + 8) * S, (h + 8) * S)); d = ImageDraw.Draw(b); r = [4 * S, 4 * S, (w + 4) * S, (h + 4) * S]
    d.rectangle(r, fill=col + (255,)); d.line(r, fill=EDGE + (255,), width=3 * S); d.line([r[0], r[3], r[2], r[1]], fill=EDGE + (255,), width=3 * S); d.rectangle(r, outline=EDGE + (255,), width=3 * S + 2)
    b = b.resize((w + 8, h + 8), Image.LANCZOS); l = blank(); l.paste(b, (int(c[0] - w / 2 - 4), int(c[1] - h / 2 - 4))); return Image.alpha_composite(shadow(im, l.split()[3], 4, 6, 4, 190), l)
def sweep(im, pts, w0, w1, col, glow=None):
    a, b, c, e = [np.array(p, float) for p in pts]; T = np.linspace(0, 1, 90)[:, None]; P = (1 - T) ** 3 * a + 3 * (1 - T) ** 2 * T * b + 3 * (1 - T) * T ** 2 * c + T ** 3 * e
    D = np.gradient(P, axis=0); D /= np.hypot(*D.T)[:, None]; N = D[:, ::-1] * [-1, 1]; w = np.linspace(w0, w1, 90)[:, None] / 2; hd = [P[-1] + N[-1] * w1 * 1.1, P[-1] + D[-1] * w1 * 1.6, P[-1] - N[-1] * w1 * 1.1]
    S = 2; m = Image.new("L", (W * S, H * S)); ImageDraw.Draw(m).polygon([tuple(q * S) for q in list(P + N * w) + hd + list((P - N * w)[::-1])], fill=255); m = m.resize((W, H), Image.LANCZOS)
    im = shadow(im, m, 4, 7, 6, 170)
    if glow: g = blank(glow + (0,)); g.putalpha(blur(m, 14)); im = Image.alpha_composite(im, g)
    im.paste(Image.composite(blank(tuple(int(v * .87) for v in col) + (255,)), blank(col + (255,)), blur(noise(60), 1.2).point(lambda v: 255 if v < 108 else 0)), (0, 0), m); return im
def torn(box, j=3, step=8):
    x0, y0, x1, y1 = box; r = lambda: int(rng.integers(-j, j + 1)); m = Image.new("L", (W, H))
    ImageDraw.Draw(m).polygon([(x, y0 + r()) for x in range(x0, x1, step)] + [(x1 + r(), y) for y in range(y0, y1, step)] + [(x, y1 + r()) for x in range(x1, x0, -step)] + [(x0 + r(), y) for y in range(y1, y0, -step)], fill=255); return blur(m, .7)
def tag(im, c, t, size=30):
    f = font(SERB, size); w = f.getlength(t) + 32; h = size + 24; m = torn((int(c[0] - w / 2), int(c[1] - h / 2), int(c[0] + w / 2), int(c[1] + h / 2)))
    im = shadow(im, m, 4, 6, 4, 170); im.paste(Image.composite(blank((208, 184, 138, 255)), blank((233, 215, 174, 255)), blur(noise(60), 2).point(lambda v: 120 if v > 136 else 0)), (0, 0), m)
    ImageDraw.Draw(im).text(c, t, font=f, fill=(40, 28, 16), anchor="mm"); return im
def text(im, xy, t, f, col, anchor="lm", off=(3, 6), r=5, op=200, tex=False):
    m = Image.new("L", (W, H)); ImageDraw.Draw(m).text(xy, t, font=f, fill=255, anchor=anchor); im = shadow(im, m, *off, r, op)
    if tex: m = ImageChops.multiply(m, noise(48).point(lambda v: 0 if v > 238 else 255))
    im.paste(blank(col + (255,)), (0, 0), m); return im
def fit(p, t, w): return font(p, int(w / font(p, 1000).getlength(t) * 1000))
def save(im, name): im.convert("RGB").save(OUT + name, quality=94, subsampling=0); print("saved", OUT + name)

# ---------- A: painted Hudson sheet, the ring round the hill, one sweep, Stark ----------
def make_A():
    x0, y0, k = 2608, 1459, .82                                       # window on the hudson sheet (sheet px): Baum's hill at (330, 270), Bennington at (549, 447)
    im = Image.open(F + "/desk/sheets/hudson/sheet_nokey.jpg").convert("RGB").crop((x0, y0, int(x0 + W / k), int(y0 + H / k))).resize((W, H), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255; l = a.mean(2, keepdims=True); yy, xx = np.mgrid[0:H, 0:W]
    a = (l + (a - l) * .75) * np.array([1.50, 1.26, 1.00]); a = .34 + (a - .34) * 1.2
    lit = np.exp(-((xx - 330) / 330) ** 2 - ((yy - 250) / 230) ** 2)[..., None]; a = a * (.42 + .78 * lit); fade = np.clip((xx - 650) / 170, 0, 1)[..., None]; a = a * (1 - fade) + np.array([.05, .045, .04]) * fade
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).convert("RGBA"); cx, cy = 330, 262
    s = blank(); d = ImageDraw.Draw(s)
    for px, py, r in [(cx - 95, cy - 45, 50), (cx + 95, cy + 40, 46), (cx, cy - 88, 48), (cx - 40, cy + 85, 52), (cx + 110, cy - 50, 40)]: d.ellipse([px - r * 1.4, py - r * .7, px + r * 1.4, py + r * .7], fill=(240, 232, 214, 120))
    im = Image.alpha_composite(im, blur(s, 16))
    im = sweep(im, [(655, 330), (650, 60), (300, -5), (232, 178)], 30, 52, (246, 242, 232))
    for dx, dy in [(-42, -24), (42, -24), (-42, 28), (42, 28)]: im = ubox(im, (cx + dx, cy + dy), VERM, 76, 48)
    for dx, dy in [(-205, -52), (-205, 2), (-205, 56), (-128, 122), (-42, 122), (44, 122), (175, -30), (175, 24)]: im = ubox(im, (cx + dx, cy + dy), NAVY, 76, 48)
    im = tag(im, (555, 455), "BENNINGTON", 36); im = tag(im, (150, 50), "BAUM'S HILL", 36)
    im = put(im, portrait("stark", 575, 985, 18), (255, 214, 150))
    e = blank(); ImageDraw.Draw(e).rectangle([640, 560, W, H], fill=(8, 6, 5, 150)); im = Image.alpha_composite(im, blur(e, 60))
    f = font(AN, 190); w = int(f.getlength(WORD)); m = torn((-20, 508, w + 84, 712), 10, 10); im = shadow(im, m, 4, 6, 8, 200)
    im.paste(Image.composite(blank((160, 16, 22, 255)), blank(RED + (255,)), noise(40).point(lambda v: 110 if v > 160 else 0)), (0, 0), m)
    save(text(im, (38, 610), WORD, f, (250, 246, 238), tex=True), "thumb_A.jpg")

def seal(im, c, R, t, col):
    x, y = c; l = blank(); d = ImageDraw.Draw(l); dk = tuple(int(v * .6) for v in col)
    for i in range(20): q = i / 20 * 2 * math.pi; r = R * (.24 + .05 * math.sin(i * 2.3)); a, b = x + math.cos(q) * R * .92, y + math.sin(q) * R * .92; d.ellipse([a - r, b - r, a + r, b + r], fill=dk + (255,))
    for r in range(R, 0, -1): u = 1 - r / R; d.ellipse([x - r - u * R * .2, y - r - u * R * .2, x + r - u * R * .2, y + r - u * R * .2], fill=tuple(int(v * (.72 + .40 * u)) if v * (.72 + .40 * u) < 255 else 255 for v in col) + (255,))
    d.ellipse([x - R * .82, y - R * .82, x + R * .82, y + R * .82], outline=dk + (255,), width=4); im = Image.alpha_composite(shadow(im, l.split()[3], 5, 8, 8, 200), l)
    return text(im, (x, y - 2), t, font(AN, int(R * .72)), (255, 246, 226), "mm", (2, 3), 2)
def make_B():
    yy, xx = np.mgrid[0:H, 0:W]; v = np.exp(-((xx - 760) / 620) ** 2 - ((yy - 300) / 420) ** 2)[..., None]; a = np.array([10, 18, 44]) + v * np.array([20, 34, 74])
    r = np.asarray(Image.open(F + "/assets/hudson_hd_lift.jpg").convert("L").resize((W, H), Image.LANCZOS)).astype(float); a = a * (1 + .14 * np.clip((r - r.mean()) / r.std(), -2, 2))[..., None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA"); wm = Image.open(F + "/assets/hudson_m_water.png").split()[3].resize((W, H), Image.LANCZOS)
    l = blank((92, 134, 200, 0)); l.putalpha(wm.point(lambda v: int(v * .55))); im = Image.alpha_composite(im, l)
    im = Image.fromarray((np.asarray(im.convert("RGB")) * .8).astype(np.uint8)).convert("RGBA")
    im = put(im, portrait("stark", 560, 285, 20), (190, 210, 250))
    im = text(im, (890, 150), WORD, fit(AN, WORD, 730), CREAM, "mm", (4, 8), 8, 230); im = text(im, (890, 304), "THEN HE WON BENNINGTON", fit(CIN, "THEN HE WON BENNINGTON", 700), (240, 224, 180), "mm", (2, 3), 3)
    g = blank((255, 170, 70, 0)); m = Image.new("L", (W, H)); ImageDraw.Draw(m).ellipse([935, 360, 1235, 590], fill=150); g.putalpha(blur(m, 40)); im = Image.alpha_composite(im, g); cx, cy = 1085, 474
    s = blank(); d = ImageDraw.Draw(s)
    for px, py, r in [(cx - 60, cy - 50, 40), (cx + 60, cy - 46, 40), (cx, cy + 62, 44)]: d.ellipse([px - r * 1.4, py - r * .7, px + r * 1.4, py + r * .7], fill=(240, 232, 214, 120))
    im = Image.alpha_composite(im, blur(s, 14))
    for dx, dy in [(-34, 0), (34, 0)]: im = ubox(im, (cx + dx, cy + dy), VERM, 62, 40)
    for dx, dy in [(-116, -44), (-116, 44), (-40, -84), (40, -84), (116, -44), (116, 44), (-40, 84), (40, 84)]: im = ubox(im, (cx + dx, cy + dy), NAVY, 62, 40)
    im = sweep(im, [(770, 474), (805, 440), (850, 440), (882, 460)], 28, 44, (150, 205, 255), (80, 150, 255)); im = seal(im, (690, 474), 84, "MARCH", (196, 26, 32))
    save(im, "thumb_B.jpg")

def sheet():
    S = Image.new("RGB", (1360, 700), (24, 24, 26)); d = ImageDraw.Draw(S); f = font(AN, 22)
    for i, n in enumerate("AB"):
        im = Image.open(OUT + f"thumb_{n}.jpg"); x = 20 + i * 670; d.text((x, 8), f"{n}  " + ("MAIN: Back Door" if n == "A" else "TEST: Grand Maneuver"), font=f, fill=(230, 230, 230))
        S.paste(im.resize((650, 366), Image.LANCZOS), (x, 42)); S.paste(im.resize((320, 180), Image.LANCZOS), (x, 450)); S.paste(im.resize((168, 94), Image.LANCZOS), (x + 350, 450)); d.text((x, 640), "320x180", font=f, fill=(170, 170, 170)); d.text((x + 350, 554), "168x94", font=f, fill=(170, 170, 170))
    S.save(OUT + "thumbs_sheet.jpg", quality=94); print("saved", OUT + "thumbs_sheet.jpg")
if __name__ == "__main__":
    go = sys.argv[1:] or ["A", "B", "sheet"]
    if "A" in go: make_A()
    if "B" in go: make_B()
    if "sheet" in go: sheet()
