#!/usr/bin/env python3
"""Antietam #31 thumbnails: A (MAIN, the "Back Door" recipe merged with the In The Margins circle and strip) and B (the Grand Maneuver navy recipe),
same word "MOST LIVED.". Methods after marion/tools/make_thumb_backdoor.py and kingsmountain/tools/make_thumb_km.py.
Real material only: our painted valley sheet, and two Library of Congress photographs (Clara Barton; Oliver Wendell Holmes Jr.), cut out and toned,
no feature redrawn, not mirrored, nothing AI-made. No photograph of the dead.
usage: python3 antietam/tools/make_thumb_antietam.py [A] [B] [sheet]   -> antietam/youtube/thumb_A.jpg, thumb_B.jpg, thumbs_sheet.jpg"""
import math, os, sys
import cv2, numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
cv2.setNumThreads(1)
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ARC = F + "/assets/media/archive/"; OUT = F + "/youtube/"
W, H = 1280, 720; WORD = "MOST LIVED."; LINE = "23,000 FELL."
AN, CIN, SERB = F + "/tools/Anton-Regular.ttf", F + "/tools/cinzel-600.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
CREAM, INK, RED, VERM, NAVY, EDGE = (244, 236, 216), (18, 14, 12), (192, 24, 30), (0xd4, 0x47, 0x2f), (0x1e, 0x3f, 0x94), (0xf6, 0xee, 0xda)
rng = np.random.default_rng(31); font = ImageFont.truetype
def blank(c=(0, 0, 0, 0)): return Image.new("RGBA", (W, H), c)
def blur(im, r): return im.filter(ImageFilter.GaussianBlur(r))
def noise(sig): return Image.fromarray(np.clip(rng.normal(128, sig, (H, W)), 0, 255).astype(np.uint8))
def shadow(im, mask, dx, dy, r, op):
    s = blank(); s.paste(blank((0, 0, 0, op)), (dx, dy), mask); return Image.alpha_composite(im, blur(s, r))

# ---------- portraits: outline in the working crop, refined by grabCut ----------
PORT = {   # file, crop box, working size (square), rough outline in working px, head top / chin / centre in working px
 "barton": ("loc_93513625_clara-barton-a-war-time-photograph-by-brady.jpg", (700, 450, 2500, 2250), 1500,
   [(333, 150), (340, 108), (372, 78), (425, 66), (480, 80), (520, 113), (538, 170), (535, 230), (512, 264), (503, 288), (560, 318), (622, 378), (650, 432), (657, 520), (150, 520), (190, 430), (250, 375), (310, 332), (376, 306), (388, 272), (360, 250), (340, 205)], (66, 272, 430)),
 "holmes": ("loc_2016650153_colonel-oliver-wendell-holmes-jr-of-co-a-and.jpg", (200, 550, 1700, 2050), 1500,
   [(370, 57), (328, 75), (300, 120), (297, 162), (292, 190), (304, 216), (322, 234), (318, 250), (288, 282), (240, 314), (178, 336), (150, 400), (118, 490), (112, 540), (600, 540), (598, 505), (560, 420), (527, 368), (476, 343), (434, 318), (419, 298), (436, 250), (446, 205), (458, 188), (456, 130), (440, 95), (410, 68)], (57, 281, 375))}
def portrait(key, head_h, cx, top):
    f, box, n, poly, (t, c, x) = PORT[key]; k = n / 750
    im = Image.open(ARC + f).convert("RGB").crop(box).resize((n, n), Image.LANCZOS); a = np.asarray(im)[:, :, ::-1].copy()
    q = np.round(np.array(poly) * k).astype(np.int32); m = np.zeros((n, n), np.uint8); cv2.fillPoly(m, [q], 255)
    el = lambda s: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (s, s)); inn, out = cv2.erode(m, el(25)), cv2.dilate(m, el(21))
    gc = np.full((n, n), cv2.GC_BGD, np.uint8); gc[out > 0] = cv2.GC_PR_BGD; gc[m > 0] = cv2.GC_PR_FGD; gc[inn > 0] = cv2.GC_FGD
    cv2.grabCut(cv2.GaussianBlur(a, (0, 0), 1.5), gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    al = np.where((gc == 1) | (gc == 3), 255, 0).astype(np.uint8); al = cv2.morphologyEx(cv2.morphologyEx(al, cv2.MORPH_OPEN, el(9)), cv2.MORPH_CLOSE, el(9))
    nl, lab, st, _ = cv2.connectedComponentsWithStats(al); al = np.where(lab == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
    al = cv2.GaussianBlur(cv2.erode(al, el(11)), (0, 0), 1.6)
    g = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), (0, 0), 1.1)
    lo, hi = np.percentile(g[al > 128], (1, 99.8)); g = np.clip((g.astype(float) - lo) / (hi - lo), 0, 1); g = np.clip(g ** 1.32 * .97, 0, 1)      # highlights held back: the skin keeps its half-tones
    p = ImageOps.colorize(Image.fromarray((g * 255).astype(np.uint8)), black=(20, 14, 11), mid=(146, 110, 78), white=(250, 236, 212)).convert("RGBA"); p.putalpha(Image.fromarray(al))
    s = head_h / ((c - t) * k); p = p.resize((int(n * s), int(n * s)), Image.LANCZOS); lay = blank(); lay.paste(p, (int(cx - x * k * s), int(top - t * k * s))); return lay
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

# ---------- A: painted valley sheet, boxes, one sweep to the hospitals, Clara Barton ----------
def make_A():
    x0, y0, k = 1990, 720, .52                                        # window on the valley sheet (desk/sheets/valley/places.json px)
    g = lambda x, y: ((x - x0) * k, (y - y0) * k)
    im = Image.open(F + "/desk/sheets/valley/sheet_nokey.jpg").convert("RGB").crop((x0, y0, int(x0 + W / k), int(y0 + H / k))).resize((W, H), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255; l = a.mean(2, keepdims=True); yy, xx = np.mgrid[0:H, 0:W]
    a = (l + (a - l) * .8) * np.array([1.62, 1.38, 1.10]); a = .36 + (a - .36) * 1.15
    lit = np.exp(-((xx - 330) / 420) ** 2 - ((yy - 230) / 280) ** 2)[..., None]; a = a * (.62 + .52 * lit); fade = np.clip((xx - 700) / 170, 0, 1)[..., None]; a = a * (1 - fade) + np.array([.06, .052, .045]) * fade
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).convert("RGBA")
    s = blank(); d = ImageDraw.Draw(s)                                 # gun smoke along the line
    for px, py, r in [(150, 172, 46), (220, 208, 54), (300, 262, 56), (368, 322, 48)]: d.ellipse([px - r * 1.4, py - r * .7, px + r * 1.4, py + r * .7], fill=(240, 232, 214, 105))
    im = Image.alpha_composite(im, blur(s, 18))
    for c in [(105, 235), (180, 283), (255, 335)]: im = ubox(im, c, VERM)
    for c in [(185, 112), (275, 152), (360, 205), (440, 268)]: im = ubox(im, c, NAVY)
    im = sweep(im, [(300, 318), (455, 345), (575, 285), (628, 172)], 36, 56, (246, 242, 232))   # from the battle line to the HOSPITALS tag (critics, 26 Dec)
    im = tag(im, (175, 52), "ANTIETAM", 46); im = tag(im, (565, 110), "HOSPITALS", 48)
    c = blank(); d = ImageDraw.Draw(c); d.ellipse([1035 - 285, 330 - 285, 1035 + 285, 330 + 285], fill=(196, 26, 28, 255), outline=(214, 170, 84, 255), width=5); im = Image.alpha_composite(shadow(im, c.split()[3], 0, 0, 14, 200), c)
    im = put(im, portrait("barton", 420, 1040, 26))
    f = font(AN, 70); w = int(f.getlength(LINE)); m = torn((24, 452, 24 + w + 32, 528), 1, 14); im = shadow(im, m, 4, 6, 6, 200); im.paste(blank(CREAM + (255,)), (0, 0), m); im = text(im, (40, 491), LINE, f, INK, op=0)
    f = font(AN, 158); w = int(f.getlength(WORD)); m = torn((-20, 536, w + 84, 712), 10, 10); im = shadow(im, m, 4, 6, 8, 200)
    im.paste(Image.composite(blank((160, 16, 22, 255)), blank(RED + (255,)), noise(40).point(lambda v: 110 if v > 160 else 0)), (0, 0), m)
    save(text(im, (38, 625), WORD, f, (250, 246, 238), tex=True), "thumb_A.jpg")

# ---------- B: navy map with the real rivers, O. W. Holmes Jr., seal -> arrow -> seal ----------
def seal(im, c, R, t, col):
    x, y = c; l = blank(); d = ImageDraw.Draw(l); dk = tuple(int(v * .6) for v in col)
    for i in range(20): q = i / 20 * 2 * math.pi; r = R * (.24 + .05 * math.sin(i * 2.3)); a, b = x + math.cos(q) * R * .92, y + math.sin(q) * R * .92; d.ellipse([a - r, b - r, a + r, b + r], fill=dk + (255,))
    for r in range(R, 0, -1): u = 1 - r / R; d.ellipse([x - r - u * R * .2, y - r - u * R * .2, x + r - u * R * .2, y + r - u * R * .2], fill=tuple(int(v * (.72 + .40 * u)) if v * (.72 + .40 * u) < 255 else 255 for v in col) + (255,))
    d.ellipse([x - R * .82, y - R * .82, x + R * .82, y + R * .82], outline=dk + (255,), width=4); im = Image.alpha_composite(shadow(im, l.split()[3], 5, 8, 8, 200), l)
    return text(im, (x, y - 2), t, font(AN, int(R * .72)), (255, 246, 226), "mm", (2, 3), 2)
def make_B():
    yy, xx = np.mgrid[0:H, 0:W]; v = np.exp(-((xx - 760) / 620) ** 2 - ((yy - 300) / 420) ** 2)[..., None]; a = np.array([10, 18, 44]) + v * np.array([20, 34, 74])
    r = np.asarray(Image.open(F + "/assets/valley_hd_lift.jpg").convert("L").resize((W, H), Image.LANCZOS)).astype(float); a = a * (1 + .14 * np.clip((r - r.mean()) / r.std(), -2, 2))[..., None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA"); wm = Image.open(F + "/assets/valley_m_water.png").split()[3].resize((W, H), Image.LANCZOS)
    l = blank((92, 134, 200, 0)); l.putalpha(wm.point(lambda v: int(v * .55))); im = Image.alpha_composite(im, l)
    from PIL import ImageEnhance; ph = portrait("holmes", 400, 262, 40); im = put(im, tuple(Image.merge("RGBA", ImageEnhance.Brightness(q.convert("RGB")).enhance(1.2).split() + (q.split()[3],)) if isinstance(q, Image.Image) else q for q in ph) if isinstance(ph, tuple) else Image.merge("RGBA", ImageEnhance.Brightness(ph.convert("RGB")).enhance(1.2).split() + (ph.split()[3],)), (190, 210, 250))
    im = text(im, (868, 70), LINE, fit(AN, LINE, 330), (255, 214, 120), "mm"); im = text(im, (855, 228), WORD, fit(AN, WORD, 820), CREAM, "mm", (4, 8), 8, 230)
    im = sweep(im, [(812, 420), (870, 368), (925, 368), (972, 398)], 27, 42, (150, 205, 255), (80, 150, 255))
    im = seal(im, (735, 438), 80, "1862", (196, 26, 32)); im = seal(im, (1085, 438), 80, "1902", (196, 146, 52))
    for x, t in [(735, ("SHOT IN", "THE NECK")), (1085, ("SUPREME", "COURT"))]:
        for i, q in enumerate(t): im = text(im, (x, 566 + 66 * i), q, font(AN, 66), (246, 240, 226), "mm")   # stacked, readable at 168 px (critics, 26 Dec)
    save(im, "thumb_B.jpg")

def sheet():
    S = Image.new("RGB", (1360, 700), (24, 24, 26)); d = ImageDraw.Draw(S); f = font(AN, 22)
    for i, n in enumerate("AB"):
        im = Image.open(OUT + f"thumb_{n}.jpg"); x = 20 + i * 670; d.text((x, 8), f"{n}  " + ("MAIN: Back Door + Margins" if n == "A" else "TEST: Grand Maneuver"), font=f, fill=(230, 230, 230))
        S.paste(im.resize((650, 366), Image.LANCZOS), (x, 42)); S.paste(im.resize((320, 180), Image.LANCZOS), (x, 450)); S.paste(im.resize((168, 94), Image.LANCZOS), (x + 350, 450)); d.text((x, 640), "320x180", font=f, fill=(170, 170, 170)); d.text((x + 350, 554), "168x94", font=f, fill=(170, 170, 170))
    S.save(OUT + "thumbs_sheet.jpg", quality=94); print("saved", OUT + "thumbs_sheet.jpg")
if __name__ == "__main__":
    go = sys.argv[1:] or ["A", "B", "sheet"]
    if "A" in go: make_A()
    if "B" in go: make_B()
    if "sheet" in go: sheet()
