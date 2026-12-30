#!/usr/bin/env python3
"""John Stark #32 thumbnails: A (MAIN, the published "Back Door" recipe) and B (the Grand Maneuver navy recipe), same word "HE QUIT." (he resigned his commission
in March 1777 and won at Bennington in August). Method after antietam/tools/make_thumb_antietam.py. Real material only: our painted Hudson sheet and the engraved
frontispiece of Caleb Stark's Memoir (1860, public domain), cut out and toned; nothing redrawn, not mirrored, nothing AI-made.
usage: python3 stark/tools/make_thumb_stark.py [A] [B] [sheet]   -> stark/youtube/thumb_A.jpg, thumb_B.jpg, thumbs_sheet.jpg"""
import math, os, sys
import cv2, numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
cv2.setNumThreads(1); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import thumb_aerial as AE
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
    g = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), (0, 0), 2.4) * .65 + cv2.cvtColor(a, cv2.COLOR_BGR2GRAY) * .35; lo, hi = np.percentile(g[m > 128], (1, 99.5)); g = np.clip((g.astype(float) - lo) / (hi - lo), 0, 1); g = np.clip(g ** 1.35, 0, 1); g = np.where(g > .72, .72 + (g - .72) * .62, g)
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
def battle(im):
    """the fight on Baum's hill, on the aerial: Germans on the top, Stark's columns coming from the rear, the west, the south and across the river"""
    R, B = (206, 52, 38), (44, 88, 190); pi = math.pi
    for x, y, a in [(1492, 392, .35), (1590, 418, -.5), (1500, 470, -.1), (1420, 432, 1.3)]: im = AE.ranks(im, x, y, a, R, 6, 2, 17, 11, 5)
    for x, y, a in [(1500, 225, .1), (1370, 250, .3), (1235, 400, 1.35), (1255, 530, 1.1), (1500, 600, .1), (1390, 625, .2), (1690, 620, -.5), (1790, 560, -.7), (1800, 470, -1.1)]: im = AE.ranks(im, x, y, a, B, 6, 2, 17, 11, 5)
    return im
def make_A():
    im = AE.aerial(); a = np.asarray(im).astype(np.float32) / 255; l = a.mean(2, keepdims=True); yy, xx = np.mgrid[0:H, 0:W]
    a = (l + (a - l) * .9) * np.array([1.62, 1.30, .98]); a = .32 + (a - .32) * 1.22; lit = np.exp(-((xx - 330) / 400) ** 2 - ((yy - 290) / 290) ** 2)[..., None]; a = a * (.50 + .62 * lit)
    fade = np.clip((xx - 690) / 170, 0, 1)[..., None]; a = a * (1 - fade) + np.array([.05, .045, .04]) * fade; im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).convert("RGBA")
    P = lambda x, y: AE.proj(x, y)[:2]; im = battle(im)
    for i, (x, y, r) in enumerate([(1440, 372, 13), (1560, 380, 15), (1610, 462, 11), (1480, 500, 10)]): q = P(x, y); im = AE.fire(im, *q, r)
    x, y = P(1450, 372); im = AE.smoke(im, x, y, 24, 210, (74, 64, 56), .92, 5, -.45); x, y = P(1560, 372); im = AE.smoke(im, x, y, 17, 120, (190, 172, 146), .6, 9, -.4)
    for i, (x, y) in enumerate([(1500, 520), (1665, 500), (1330, 440), (1500, 280)]): q = P(x, y); im = AE.smoke(im, *q, 24, 14, (232, 220, 198), .62, 20 + i)
    im = sweep(im, [(600, 560), (720, 230), (640, 0), (428, 128)], 78, 34, (246, 242, 232))
    q = P(1520, 440); im = tag(im, (int(q[0]) + 10, int(q[1]) + 98), "BAUM'S HILL", 34); im = tag(im, (286, 48), "BATTLE OF BENNINGTON", 35)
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
def sabres(im, c, R):
    l = blank(); d = ImageDraw.Draw(l); x, y = c
    for k in (-1, 1):
        q = [(x + k * (t * 1.05 * R - .52 * R), y - (t * 1.05 * R - .52 * R) + .10 * R * math.sin(t * math.pi)) for t in np.linspace(0, 1, 24)]
        for i in range(len(q) - 1): d.line([q[i], q[i + 1]], fill=(255, 246, 226, 255), width=max(3, int(R * (.13 - .07 * i / 24))))
        h = q[4]; d.line([(h[0] - k * R * .13, h[1] - R * .13), (h[0] + k * R * .13, h[1] + R * .13)], fill=(240, 196, 96, 255), width=int(R * .10)); d.line([q[0], q[4]], fill=(240, 196, 96, 255), width=int(R * .14))
    return Image.alpha_composite(shadow(im, l.split()[3], 2, 3, 2, 170), l)
def colour(p):
    """hand-tinted print: skin, white hair, dark blue coat, by simple areas on the engraving (head space of portrait())"""
    a = np.asarray(p).astype(np.float32); g = a[..., :3].mean(2) / 255; yy, xx = np.mgrid[0:H, 0:W]; k = 560 / 615
    X, Y = (xx - 285) / k + 335, (yy - 20) / k + 50
    skin = np.array([1.10, .90, .755]); hair = np.array([1.02, 1.0, .97]); coat = np.array([.34, .43, .70]); lin = np.array([1.0, .98, .92])
    def area(q): m = Image.new("L", (W, H)); ImageDraw.Draw(m).polygon([((u - 335) * k + 285, (v - 50) * k + 20) for u, v in q], fill=255); return np.asarray(blur(m, 17)).astype(np.float32)[..., None] / 255
    hm = area([(330, 40), (250, 60), (180, 120), (90, 230), (70, 330), (130, 430), (190, 480), (262, 470), (262, 400), (246, 320), (238, 250), (258, 170), (300, 110), (360, 70)])
    fm = area([(360, 50), (290, 110), (252, 180), (236, 260), (248, 340), (240, 420), (205, 470), (215, 520), (270, 590), (330, 640), (400, 662), (520, 645), (560, 560), (600, 420), (610, 200), (540, 90), (450, 40)])
    lm = area([(150, 470), (195, 470), (225, 540), (330, 640), (420, 668), (580, 632), (580, 690), (520, 680), (330, 680), (270, 690), (150, 560)])
    t = coat * 1.0 * np.ones((H, W, 3)); t = t * (1 - lm) + lin * lm; t = t * (1 - hm) + hair * hm; t = t * (1 - fm) + skin * fm
    dark = np.clip((g - .06) * 1.12, 0, 1)[..., None]; t = t * (1 - .5 * dark ** 3) + np.array([1.02, .97, .90]) * .5 * dark ** 3; c = np.clip((dark ** .92) * t * 255, 0, 255); o = Image.fromarray(c.astype(np.uint8)).convert("RGBA"); o.putalpha(p.split()[3].filter(ImageFilter.MinFilter(3))); return o
def make_B():
    yy, xx = np.mgrid[0:H, 0:W]; v = np.exp(-((xx - 760) / 620) ** 2 - ((yy - 300) / 420) ** 2)[..., None]; a = np.array([10, 18, 44]) + v * np.array([20, 34, 74])
    im = Image.fromarray(np.clip(a * .85, 0, 255).astype(np.uint8)).convert("RGBA"); wm = Image.open(F + "/assets/hudson_m_water.png").split()[3].resize((W, H), Image.LANCZOS)
    l = blank((92, 134, 200, 0)); l.putalpha(wm.point(lambda v: int(v * .5))); im = Image.alpha_composite(im, l)
    im = put(im, colour(portrait("stark", 560, 285, 20)), (190, 170, 130))
    im = text(im, (890, 150), WORD, fit(AN, WORD, 730), CREAM, "mm", (4, 8), 8, 230); im = text(im, (890, 304), "THEN HE WON BENNINGTON", fit(CIN, "THEN HE WON BENNINGTON", 700), (240, 224, 180), "mm", (2, 3), 3)
    # the payoff: the hill itself, cut out of the aerial of thumbnail A, on fire
    h = AE.aerial(); h = Image.fromarray(np.clip(np.asarray(h).astype(np.float32) * np.array([1.75, 1.36, 1.0]), 0, 255).astype(np.uint8)).convert("RGBA"); h = battle(h); P = lambda x, y: AE.proj(x, y)[:2]
    for x, y, r in [(1440, 372, 16), (1560, 380, 18), (1610, 462, 14)]: h = AE.fire(h, *P(x, y), r)
    x, y = P(1500, 372); h = AE.smoke(h, x, y, 20, 130, (96, 84, 76), .85, 5, -.3)
    for i, (x, y) in enumerate([(1500, 540), (1665, 500), (1330, 440)]): h = AE.smoke(h, *P(x, y), 22, 14, (232, 220, 198), .5, 20 + i)
    h = h.crop((20, 40, 660, 500)); z = .66; h = h.resize((int(640 * z), int(460 * z)), Image.LANCZOS); hw, hh = h.size; Y, X = np.mgrid[0:hh, 0:hw]; q = ((X - hw / 2) / (hw / 2)) ** 2 + ((Y - hh / 2) / (hh / 2)) ** 2
    m = Image.fromarray((np.clip((1 - q) / .38, 0, 1) * 255).astype(np.uint8)); cx, cy = 1062, 480
    g = blank((255, 150, 60, 0)); e = Image.new("L", (W, H)); ImageDraw.Draw(e).ellipse([cx - 190, cy - 130, cx + 190, cy + 130], fill=170); g.putalpha(blur(e, 34)); im = Image.alpha_composite(im, g); im.paste(h, (cx - hw // 2, cy - hh // 2), m)
    im = seal(im, (662, 480), 76, "", (196, 26, 32)); im = sabres(im, (654, 472), 76)
    im = sweep(im, [(748, 474), (785, 440), (812, 440), (832, 458)], 24, 34, (150, 205, 255), (80, 150, 255)); f = font(AN, 62)
    im = text(im, (662, 648), "MARCH 1777", f, CREAM, "mm", (2, 3), 3); save(text(im, (1062, 664), "AUGUST 1777", f, CREAM, "mm", (2, 3), 3), "thumb_B.jpg")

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
