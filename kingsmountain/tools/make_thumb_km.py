"""Kings Mountain #30 thumbnails A (MAIN, In The Margins merge) + B (Grand Maneuver navy), after geronimo/tools/make_thumb_margins_ge.py + make_thumb_v10_ge.py.
Everything is drawn at 2x (2560x1440 master) and reduced to 1280x720. Coordinates below are in 1280x720 units, K = 2.
Portraits = book plates of the real paintings (assets/media/archive/SOURCES.md, "Thumbnail portraits"): John Sevier by Charles Willson Peale
(frontispiece, Turner 1910) and Isaac Shelby by Matthew Harris Jouett (plate, Henderson 1917). Black-and-white halftones: descreened, cut out with
hand-set outlines and TINTED in code (skin, linen, buff facings, navy coat); no feature is redrawn, nothing AI-made.
usage (from kingsmountain/): python3 tools/make_thumb_km.py [A|B|sheet ...]   -> youtube/thumb_A_MAIN.jpg, thumb_B.jpg (+ _2560), thumbs_sheet.jpg"""
import math, sys, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
K = 2; W, H = 1280 * K, 720 * K; AN = "tools/Anton-Regular.ttf"; CIN = "tools/cinzel-600.ttf"; ARC = "assets/media/archive/"
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / K
CREAM, INK, CRED, GOLD = (244, 236, 216), (18, 14, 12), (200, 20, 18), (196, 152, 64)
VERM, NAVY, EDGE = (0xd4, 0x47, 0x2f), (0x1e, 0x3f, 0x94), (0xf6, 0xee, 0xda)
def font(p, s): return ImageFont.truetype(p, int(round(s * K)))
def blank(c=(0, 0, 0, 0)): return Image.new("RGBA", (W, H), c)
def blur(im, r): return im.filter(ImageFilter.GaussianBlur(r * K))
def over(a, b): return Image.alpha_composite(a, b)
def arr(im): return np.asarray(im).astype(np.float32) / 255
def img(a): return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
def P(pts): return [(x * K, y * K) for x, y in pts]
def smooth(lo, hi, v): t = np.clip((v - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)
def catmull(Q, n=24, closed=False):
    Q = [np.array(q, float) for q in Q]; Q = [Q[-1]] + Q + Q[:2] if closed else [Q[0]] + Q + [Q[-1]]; out = []
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False): out.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    if not closed: out.append(Q[-2])
    return np.array(out)
# ================= portraits: descreen, outline, tint =================
def region(shape, polys, feather, curve=True):
    m = np.zeros(shape, np.uint8)
    for q in polys: cv2.fillPoly(m, [np.round(catmull(q, 12, True) if curve else np.array(q)).astype(np.int32)], 255)
    return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), feather)
def ramp(l, stops):
    xs = [s[0] for s in stops]; return np.stack([np.interp(l, xs, [s[1][c] / 255 for s in stops]) for c in range(3)], -1)
SKIN = [(0, (26, 12, 9)), (.22, (92, 46, 30)), (.45, (166, 98, 68)), (.68, (222, 160, 120)), (.88, (247, 209, 172)), (1, (255, 234, 206))]
LINEN = [(0, (22, 18, 16)), (.4, (126, 112, 96)), (.75, (222, 212, 192)), (1, (255, 250, 236))]
HAIR = [(0, (20, 18, 20)), (.4, (112, 108, 110)), (.75, (206, 202, 198)), (1, (252, 250, 244))]
BUFF = [(0, (20, 12, 6)), (.35, (112, 76, 32)), (.65, (196, 146, 72)), (1, (246, 214, 150))]
COAT = [(0, (11, 17, 36)), (.2, (20, 32, 64)), (.5, (62, 82, 130)), (1, (190, 196, 210))]
GOLDB = [(0, (18, 12, 8)), (.4, (122, 82, 28)), (.75, (214, 166, 74)), (1, (255, 232, 160))]
def sevier():
    """plate coordinates /2 from (600, 500): an 840 x 1270 working frame, kept at 1680 x 2540"""
    g = np.asarray(Image.open(ARC + "portrait_sevier_peale_turner1910.jpg").convert("L").crop((600, 500, 2280, 3040))); s = 2
    g = cv2.fastNlMeansDenoising(cv2.GaussianBlur(g, (0, 0), 2.6), None, 7, 7, 21).astype(np.float32) / 255
    l = np.clip((g - .07) / .74, 0, 1); hp = l - cv2.GaussianBlur(l, (0, 0), 7); l = np.clip(l + .55 * hp, 0, 1)
    sc = lambda ps: [[(x * s, y * s) for x, y in p] for p in ps]; sh = l.shape
    face = [(382, 196), (420, 184), (480, 190), (545, 196), (566, 250), (576, 330), (578, 372), (562, 430), (554, 480), (536, 530), (508, 560), (470, 556), (430, 530), (392, 494), (362, 440), (346, 412), (330, 408), (326, 384), (350, 372), (356, 320), (366, 260)]
    stock = [(340, 440), (362, 446), (396, 500), (440, 540), (490, 566), (532, 548), (540, 590), (560, 640), (600, 690), (614, 760), (606, 850), (598, 916), (580, 920), (545, 880), (524, 800), (500, 720), (478, 650), (420, 620), (380, 560), (350, 500)]
    hair = [(250, 318), (238, 270), (262, 240), (268, 190), (296, 140), (350, 100), (420, 80), (500, 84), (560, 116), (606, 160), (630, 215), (622, 268), (598, 286), (572, 262), (556, 200), (490, 190), (420, 186), (386, 200), (368, 260), (352, 330), (346, 376), (320, 372), (300, 356), (270, 345)]
    buff = [(338, 440), (270, 548), (284, 640), (330, 740), (380, 860), (410, 1000), (424, 1100), (700, 1100), (668, 960), (620, 850), (612, 700), (600, 640), (590, 600), (560, 566), (536, 560), (536, 640), (470, 610), (410, 580), (370, 520)]
    epl = [(278, 588), (180, 632), (60, 712), (28, 800), (40, 880), (178, 876), (176, 770), (190, 690), (280, 622)]
    epr = [(630, 690), (700, 700), (770, 770), (764, 860), (680, 860), (660, 760)]
    m = {k: region(sh, sc([v]), f) for k, v, f in [("face", face, 5), ("stock", stock, 5), ("hair", hair, 8), ("buff", buff, 4), ("ep", epl, 5)]}
    m["ep"] = np.maximum(m["ep"], region(sh, sc([epr]), 5))
    inside = region(sh, sc([[(430, 45), (640, 110), (780, 330), (822, 620), (800, 860), (700, 1080), (560, 1215), (430, 1240), (290, 1190), (150, 1020), (50, 800), (26, 620), (60, 380), (190, 140)]]), 3)
    l_c = l * inside                                                          # outside the printed oval the coat continues as plain dark cloth
    col = ramp(np.clip(l_c * .8 + .05, 0, 1), COAT)
    lb = np.clip(l * .95 + .03, 0, 1)
    for k, rp, ll in [("ep", GOLDB, l), ("buff", BUFF, lb), ("hair", HAIR, l), ("stock", LINEN, l), ("face", SKIN, np.clip(l * 1.04 + .02, 0, 1))]:
        col = col * (1 - m[k][..., None]) + ramp(ll, rp) * m[k][..., None]
    def spot(cx, cy, rx, ry): Y, X = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32) / s; return np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)
    bl = (spot(420, 420, 42, 40) + .8 * spot(560, 412, 22, 38)) * m["face"]; col *= 1 - bl[..., None] * np.array([.0, .15, .17])
    lip = spot(492, 462, 40, 12) * m["face"]; col *= 1 - lip[..., None] * np.array([.02, .20, .20])
    body = [(250, 318), (238, 270), (262, 240), (268, 190), (296, 140), (350, 100), (420, 80), (500, 84), (560, 116), (606, 160), (628, 215), (620, 262), (596, 296), (577, 312), (579, 372), (566, 430), (556, 480), (541, 528), (533, 556), (566, 582), (598, 625), (606, 682), (650, 694), (720, 716), (768, 776), (786, 880), (806, 1010), (836, 1269), (0, 1269), (6, 1000), (22, 860), (34, 780), (72, 700), (180, 628), (264, 588), (268, 548), (330, 446), (326, 384), (300, 362), (272, 346)]
    a = region(sh, sc([body]), 2.2); edge = region(sh, sc([hair]), 14)
    keep = smooth(.10, .34, cv2.GaussianBlur(l, (0, 0), 3)); core = region(sh, sc([[(300, 330), (290, 250), (310, 170), (370, 125), (430, 105), (500, 110), (560, 150), (590, 210), (580, 270), (560, 400), (430, 480), (350, 380)]]), 10)
    a = a * (1 - edge * (1 - np.maximum(keep, core)))                          # soft powdered-hair edge follows the painted hair
    return np.dstack([col, a]), dict(cx=470 * s, top=192 * s, chin=556 * s)
def shelby():
    g = np.asarray(Image.open(ARC + "portrait_shelby_jouett_henderson1917.jpg").convert("L").crop((240, 390, 1860, 2600))); s = 2
    g = cv2.fastNlMeansDenoising(cv2.GaussianBlur(g, (0, 0), 1.7), None, 6, 7, 21).astype(np.float32) / 255
    l = np.clip((g - .10) / .74, 0, 1); hp = l - cv2.GaussianBlur(l, (0, 0), 7); l = np.clip(l + .35 * hp, 0, 1); sh = l.shape
    sc = lambda ps: [[(x * s, y * s) for x, y in p] for p in ps]
    head = [(262, 690), (240, 640), (222, 590), (206, 520), (194, 440), (190, 370), (200, 310), (206, 240), (232, 170), (290, 112), (360, 76), (440, 68), (510, 88), (566, 136), (606, 208), (626, 300), (646, 330), (642, 400), (624, 450), (606, 490), (560, 540), (480, 630), (400, 690), (320, 716)]
    linen = [(210, 738), (252, 672), (290, 708), (340, 712), (420, 680), (500, 610), (570, 530), (622, 452), (628, 500), (560, 620), (480, 740), (400, 860), (300, 1000), (200, 1105), (122, 1105), (120, 1040), (150, 930), (138, 914), (206, 840), (208, 770), (284, 766), (280, 742)]
    temple = [(560, 140), (606, 208), (626, 300), (590, 310), (560, 330), (520, 330), (524, 260), (540, 200)]
    m = {k: region(sh, sc([v]), f) for k, v, f in [("face", head, 4), ("linen", linen, 4), ("hair", temple, 26)]}
    col = ramp(np.clip(l * .95, 0, 1), COAT)
    for k, rp, ll, st in [("linen", LINEN, l, 1), ("face", SKIN, np.clip(l * .98 + .03, 0, 1), 1), ("hair", HAIR, l, .6)]:
        q = m[k][..., None] * st; col = col * (1 - q) + ramp(ll, rp) * q
    Y, X = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32) / s
    spot = lambda cx, cy, rx, ry: np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)
    col *= 1 - (spot(440, 460, 80, 70) * m["face"])[..., None] * np.array([0, .10, .12]); col *= 1 - (spot(322, 542, 60, 16) * m["face"])[..., None] * np.array([.02, .16, .16])
    body = head[1:21][::1]; body = [(262, 690), (240, 640), (222, 590), (206, 520), (194, 440), (190, 370), (200, 310), (206, 240), (232, 170), (290, 112), (360, 76), (440, 68), (510, 88), (566, 136), (606, 208), (626, 300), (646, 330), (642, 400), (624, 450), (632, 505), (644, 570), (668, 738), (716, 780), (764, 816), (809, 830), (809, 1104), (0, 1104), (0, 1030), (70, 945), (140, 866), (206, 772), (208, 736)]
    a = region(sh, sc([body]), 1.8); return np.dstack([col, a]), dict(cx=400 * s, top=150 * s, chin=690 * s)
def place(port, face_h, cx, top):
    """scale so that hairline-to-chin = face_h; hairline at y = top, face centre at x = cx"""
    a, q = port; f = face_h * K / (q["chin"] - q["top"]); M = np.float32([[f, 0, cx * K - q["cx"] * f], [0, f, top * K - q["top"] * f]])
    pre = a.copy(); pre[..., :3] *= pre[..., 3:]; o = cv2.warpAffine(pre.astype(np.float32), M, (W, H), flags=cv2.INTER_AREA if f < 1 else cv2.INTER_CUBIC, borderValue=(0, 0, 0, 0))
    al = np.clip(o[..., 3:], 0, 1); o[..., :3] = o[..., :3] / np.maximum(al, 1e-3); o[..., 3:] = al; return np.clip(o, 0, 1), f
# ================= shared drawing =================
def ubox(im, c, col, w, h, ang=0):
    B = int(max(w, h) * 2 * K); S = 3; lay = Image.new("RGBA", (B * S, B * S)); d = ImageDraw.Draw(lay); m = B * S / 2; hw, hh = w * K * S / 2, h * K * S / 2
    d.rectangle([m - hw, m - hh, m + hw, m + hh], fill=col + (255,)); e = int(3.2 * K * S)
    d.line([m - hw, m - hh, m + hw, m + hh], fill=EDGE + (255,), width=int(2.6 * K * S)); d.line([m - hw, m + hh, m + hw, m - hh], fill=EDGE + (255,), width=int(2.6 * K * S)); d.rectangle([m - hw, m - hh, m + hw, m + hh], outline=EDGE + (255,), width=e)
    lay = lay.rotate(ang, resample=Image.BICUBIC).resize((B, B), Image.LANCZOS); sh = Image.new("RGBA", (B, B)); sh.putalpha(lay.split()[3].point(lambda v: int(v * .75)))
    x, y = int(c[0] * K - B / 2), int(c[1] * K - B / 2); im.alpha_composite(blur(sh, 4), (x + 4 * K, y + 6 * K)); im.alpha_composite(lay, (x, y)); return im
def label(im, xy, t, size, fill=(250, 230, 168), anchor="mm"):
    f = font(CIN, size); g = blank(); ImageDraw.Draw(g).text((xy[0] * K, xy[1] * K), t, font=f, fill=(0, 0, 0, 255), anchor=anchor, stroke_width=6 * K, stroke_fill=(0, 0, 0, 255)); im = over(im, blur(g, 4))
    ImageDraw.Draw(im).text((xy[0] * K, xy[1] * K), t, font=f, fill=fill + (255,), anchor=anchor, stroke_width=K, stroke_fill=fill + (255,)); return im
def finish(im, name, seed):
    a = np.asarray(im.convert("RGB")).astype(np.float32) + np.random.default_rng(seed).normal(0, 4, (H, W, 1)); o = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    o.save(f"youtube/{name}_2560x1440.jpg", quality=94, subsampling=0); o.resize((1280, 720), Image.LANCZOS).save(f"youtube/{name}.jpg", quality=93, subsampling=0); print("saved", name)
# ================= A =================
def make_A():
    rng = np.random.default_rng(30)
    PL = dict(km=(1211, 858), big=(1049, 726), gil=(1007, 741), qm=(1089, 585), beth=(1605, 405))       # carolinas map px (kit/PLACES.md)
    sc, kx, ky = .92, 268, 372; X0, Y0 = PL["km"][0] - kx / sc, PL["km"][1] - ky / sc; g2 = lambda p: ((p[0] - X0) * sc, (p[1] - Y0) * sc)
    crop = [int(v * 2) for v in (X0, Y0, X0 + 1280 / sc, Y0 + 720 / sc)]
    p = arr(Image.open("assets/carolinas_m.jpg").convert("RGB").crop(crop).resize((W, H), Image.LANCZOS)); r = arr(Image.open("assets/carolinas_hd_lift.jpg").convert("L").crop(crop).resize((W, H), Image.LANCZOS)); r = (r - r.mean()) / r.std()
    wm = arr(Image.open("assets/carolinas_m_water.png").split()[3].crop([v // 2 for v in crop]).resize((W, H), Image.LANCZOS))
    lum = p @ np.array([.3, .59, .11], np.float32); base = np.stack([lum * .62 + .012, lum * .86 + .03, lum * 1.12 + .065], -1) * (1 + .16 * r[..., None])
    base = base * (1 - .75 * wm[..., None]) + np.array([.20, .40, .58], np.float32) * wm[..., None] * .75
    vig = 1 - .6 * np.clip(((xx - 330) / 900) ** 2 + ((yy - 260) / 620) ** 2, 0, 1); im = img(base * vig[..., None] * 1.02).convert("RGBA")
    # the route: Kings Mountain -> west and north by Gilbert Town -> Biggerstaff's -> Quaker Meadows -> on north-east (Bethabara lies behind the disc's upper left)
    route = [g2(q) for q in [PL["km"], (1160, 838), (1090, 790), PL["gil"], PL["big"], (1062, 660), PL["qm"], (1170, 540), (1290, 505), (1420, 465), (1540, 425), PL["beth"]]]
    q = catmull(route, 40); n = len(q); wob = np.cumsum(rng.normal(0, .75, (n, 2)), 0); wob -= np.linspace(0, 1, n)[:, None] * wob[-1]; kk = np.ones(11) / 11
    wob = np.stack([np.convolve(wob[:, i], kk, "same") for i in (0, 1)], 1) * np.minimum(1, np.minimum(np.arange(n), n - 1 - np.arange(n)) / 12)[:, None]; q = q + wob
    b = g2(PL["big"]); i_ = 160; q = q + np.exp(-((np.arange(n) - i_) / 14.) ** 2)[:, None] * (np.array(b) - q[i_])
    q = q[q[:, 0] < AX_END] if AX_END else q
    lay = blank(); d = ImageDraw.Draw(lay)
    for i in range(len(q) - 1):
        w = K * (9 + 1.5 * math.sin(i * .17) + rng.random()); d.line([tuple(q[i] * K), tuple(q[i + 1] * K)], fill=(232, 34, 26, 255), width=int(w)); x, y = q[i] * K; d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=(232, 34, 26, 255))
    e = q[-1]; v = e - q[-14]; an = math.atan2(v[1], v[0]); hl, hw = 34, 21; tip = lambda f, s: ((e[0] + math.cos(an) * hl * f - math.sin(an) * hw * s) * K, (e[1] + math.sin(an) * hl * f + math.cos(an) * hw * s) * K)
    d.polygon([tip(.85, 0), tip(-.2, 1), tip(-.2, -1)], fill=(232, 34, 26, 255)); a_ = lay.split()[3]
    sh = blank(); sh.paste(blank((0, 0, 0, 200)), (4 * K, 6 * K), a_); im = over(im, blur(sh, 4)); gl = blank((255, 60, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(11 * K)).point(lambda v: int(v * .6))); im = over(over(im, gl), lay)
    # Kings Mountain: red on the ridge, blue all round it (schematic), glowing dot
    for (dx, dy), c, an in [((-112, 6), NAVY, 0), ((-58, -58), NAVY, 0), ((30, -62), NAVY, 0), ((112, -34), NAVY, 0), ((100, 40), NAVY, 0), ((-48, 44), VERM, 0), ((52, -12), VERM, 0)]:
        if (dx, dy) in A_BOX: im = ubox(im, (kx + dx, ky + dy), c, 66, 42, an)
    for (dx, dy), c in A_BOX2: im = ubox(im, (kx + dx, ky + dy), c, 66, 42)
    for rr, al in [(46, 90), (28, 130), (16, 200)]: g = blank(); ImageDraw.Draw(g).ellipse([(kx - rr) * K, (ky - rr) * K, (kx + rr) * K, (ky + rr) * K], fill=(255, 150, 80, al)); im = over(im, blur(g, rr * .5))
    d = ImageDraw.Draw(im); d.ellipse([(kx - 13) * K, (ky - 13) * K, (kx + 13) * K, (ky + 13) * K], fill=(255, 244, 224, 255), outline=(232, 34, 26, 255), width=5 * K)
    d.ellipse([(b[0] - 13) * K, (b[1] - 13) * K, (b[0] + 13) * K, (b[1] + 13) * K], fill=(250, 238, 206, 255), outline=(40, 16, 10, 255), width=4 * K); d.ellipse([(b[0] - 5.5) * K, (b[1] - 5.5) * K, (b[0] + 5.5) * K, (b[1] + 5.5) * K], fill=(200, 26, 22, 255))
    im = label(im, (b[0] + 24, b[1] - 6), "14 OCT", 38, anchor="lm"); im = label(im, (kx + A_L7[0], ky + A_L7[1]), "7 OCT", 38, anchor="lm")
    # disc + portrait
    CX, CY, CR = A_DISC; g = blank(); ImageDraw.Draw(g).ellipse([(CX - CR) * K, (CY - CR + 10) * K, (CX + CR) * K, (CY + CR + 10) * K], fill=(0, 0, 0, 220)); im = over(im, blur(g, 20))
    S = 2; D = Image.new("RGBA", (W * S // 1, H * S // 1)); dd = ImageDraw.Draw(D); el = lambda r, c: dd.ellipse([(CX - r) * K * S, (CY - r) * K * S, (CX + r) * K * S, (CY + r) * K * S], fill=c)
    el(CR + 9, (222, 176, 78, 255)); el(CR + 1, (90, 10, 12, 255)); el(CR - 1, (150, 15, 19, 255)); im = over(im, D.resize((W, H), Image.LANCZOS))
    g = blank(); ImageDraw.Draw(g).ellipse([(CX - CR * .9) * K, (CY - CR * .9) * K, (CX + CR * .3) * K, (CY + CR * .2) * K], fill=(226, 44, 36, 130)); g.putalpha(ImageChops.multiply(blur(g, 50).split()[3], img(((xx - CX) ** 2 + (yy - CY) ** 2 < (CR - 2) ** 2).astype(np.float32)))); im = over(im, g)
    o, f = place(PORT[A_WHO](), *A_FACE); al = o[..., 3]
    inside = smooth(1.5, -1.5, np.sqrt((xx - CX) ** 2 + (yy - CY) ** 2) - (CR - 1)); al = al * np.where(yy < CY - 20, 1, np.maximum(inside, smooth(CY + 20, CY - 20, yy)))   # head breaks out of the top, body stays in the disc
    o[..., :3] *= (1 - .45 * smooth(470, 700, yy))[..., None]; lay = img(np.dstack([o[..., :3], al])); A_ = lay.split()[3]
    sh = blank(); sh.paste(blank((20, 0, 0, 200)), (-8 * K, 8 * K), A_); im = over(im, blur(sh, 10)); im = over(im, lay)
    rim = blank((255, 222, 170, 0)); rim.putalpha(ImageChops.subtract(A_, A_.filter(ImageFilter.GaussianBlur(2 * K))).point(lambda v: int(min(255, v * 1.1)))); im = over(im, rim)
    # caption, bottom-left
    def strip(im, x, y, parts, size, pad=(15, 8), width=None):
        f = font(AN, size); d = ImageDraw.Draw(im); tw = sum(d.textlength(t, font=f) for t, _ in parts); bb = f.getbbox("HEAKW09"); x1 = x * K + tw + 2 * pad[0] * K; y1 = y * K + bb[3] - bb[1] + 2 * pad[1] * K
        s = blank(); ImageDraw.Draw(s).rectangle([(x + 4) * K, (y + 7) * K, x1 + 5 * K, y1 + 7 * K], fill=(0, 0, 0, 210)); im = over(im, blur(s, 6)); d = ImageDraw.Draw(im); d.rectangle([x * K, y * K, x1, y1], fill=CREAM + (255,)); cx = (x + pad[0]) * K
        for t, c in parts: d.text((cx, (y + pad[1]) * K - bb[1]), t, font=f, fill=c + (255,)); cx += d.textlength(t, font=f)
        return im, x1 / K, y1 / K
    def size_for(t, w): return w * K / ImageFont.truetype(AN, 1000).getlength(t) * 1000 / K
    x = 26; WD = 752; s1, s2 = size_for("900 WON IN ONE HOUR", WD - 30), size_for("A WEEK LATER: THE HANGINGS", WD - 30); y = CAP_Y
    im, r1, y1 = strip(im, x, y, [("900 WON IN ONE HOUR", INK)], s1); im, r2, y2 = strip(im, x, y1 + 7, [("A WEEK LATER: THE ", INK), ("HANGINGS", CRED)], s2)
    t3 = "KINGS MOUNTAIN · 1780"; f3 = font(AN, 36); d = ImageDraw.Draw(im); bb = f3.getbbox(t3); tr = 3.2 * K; w3 = sum(d.textlength(c, font=f3) + tr for c in t3); y3 = y2 + 7
    d.rectangle([x * K, y3 * K, x * K + w3 + 28 * K, y3 * K + bb[3] - bb[1] + 14 * K], fill=(10, 8, 8, 255)); cx = (x + 14) * K
    for c in t3: d.text((cx, (y3 + 7) * K - bb[1]), c, font=f3, fill=(250, 246, 236, 255)); cx += d.textlength(c, font=f3) + tr
    print("A caption", round(s1), round(s2), "bottom", y3 + (bb[3] - bb[1]) / K + 14, "right", r1, r2, "route", [tuple(round(v) for v in g2(PL[k])) for k in PL]); finish(im, "thumb_A_MAIN", 1)
# ================= B =================
def seal(im, c, R, mid, top, bottom, msize):
    S = 2; N = int(R * 3 * K) * S; lay = Image.new("RGBA", (N, N)); d = ImageDraw.Draw(lay); m = N / 2; u = R * K * S; r2 = np.random.default_rng(int(c[0]))
    el = lambda x, y, r, **k: d.ellipse([m + (x - r) * u, m + (y - r) * u, m + (x + r) * u, m + (y + r) * u], **k)
    for i in range(26): a = i / 26 * 2 * math.pi + r2.uniform(-.06, .06); el(math.cos(a) * .97, math.sin(a) * .97, r2.uniform(.15, .24), fill=(128, 10, 16, 255))
    for i in range(90, 0, -1): t = i / 90; el(-(1 - t) * .15, -(1 - t) * .15, t, fill=(int(120 + 84 * (1 - t)), int(10 + 20 * (1 - t)), int(16 + 20 * (1 - t)), 255))
    el(0, 0, .68, outline=(84, 6, 10, 255), width=int(4 * K * S)); el(0, 0, .655, outline=(226, 80, 70, 90), width=int(1.5 * K * S))
    f = ImageFont.truetype(CIN, int(msize * K * S)); 
    for dx, col in ((2.5, (70, 4, 8, 255)), (0, (252, 232, 176, 255))): d.text((m + dx * K * S, m + dx * K * S), mid, font=f, fill=col, anchor="mm", stroke_width=int(1.2 * K * S), stroke_fill=col)
    fz = int(R * .20 * K * S); f = ImageFont.truetype(CIN, fz)
    for txt, midA, sg in [(top, -90, 1), (bottom, 90, -1)]:
        gap = 2.2 * K * S; ws = [f.getlength(ch) for ch in txt]; rr = .84 * u; ang = midA - sg * math.degrees((sum(ws) + gap * (len(txt) - 1)) / 2 / rr)
        for ch, w_ in zip(txt, ws):
            a = ang + sg * math.degrees(w_ / 2 / rr); g = Image.new("RGBA", (fz * 3, fz * 3)); gd = ImageDraw.Draw(g); gd.text((fz * 1.5, fz * 1.5), ch, font=f, fill=(255, 238, 190, 255), anchor="mm", stroke_width=int(.9 * K * S), stroke_fill=(255, 238, 190, 255))
            g = g.rotate(-(a + 90) if sg > 0 else -(a - 90), resample=Image.BICUBIC); lay.alpha_composite(g, (int(m + rr * math.cos(math.radians(a)) - fz * 1.5), int(m + rr * math.sin(math.radians(a)) - fz * 1.5))); ang += sg * math.degrees((w_ + gap) / rr)
    lay = lay.resize((N // S, N // S), Image.LANCZOS); x, y = int(c[0] * K - N / S / 2), int(c[1] * K - N / S / 2); full = blank(); full.alpha_composite(lay, (max(0, x), max(0, y))) if x >= 0 and y >= 0 else None
    sh = blank(); sh.paste(blank((0, 0, 0, 220)), (5 * K, 9 * K), full.split()[3]); return over(over(im, blur(sh, 8)), full)
def gold_arc(im, bz, w0, w1):
    a, b, c, e = [np.array(v, float) for v in bz]; t = np.linspace(0, 1, 200)[:, None]; q = (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e; hl = w1 * 2.2
    cut = np.nonzero(np.hypot(*(q - q[-1]).T) > hl * .8)[0][-1]; T = np.gradient(q, axis=0); T /= np.hypot(*T.T)[:, None]; Nn = np.stack([-T[:, 1], T[:, 0]], 1); w = (w0 + (w1 - w0) * np.linspace(0, 1, 200))[:, None] / 2
    dr = (q[-1] - q[cut]) / np.hypot(*(q[-1] - q[cut])); nn = np.array([-dr[1], dr[0]]); bs = q[-1] - dr * hl; L = (q + Nn * w)[:cut]; R = (q - Nn * w)[:cut][::-1]
    poly = [tuple(v * K) for v in [*L, bs + nn * w1 * 1.25, q[-1], bs - nn * w1 * 1.25, *R]]; m = Image.new("L", (W, H)); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(.8))
    sh = blank(); sh.paste(blank((0, 0, 0, 190)), (4 * K, 7 * K), m); gl = blank((255, 190, 90, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(12 * K)).point(lambda v: min(255, int(v * 1.2)))); bd = blank((250, 214, 120, 255)); bd.putalpha(m); return over(over(over(im, blur(sh, 5)), gl), bd)
def make_B():
    sc, X0, Y0 = .80, 560, 330; crop = [int(v * 2) for v in (X0, Y0, X0 + 1280 / sc, Y0 + 720 / sc)]
    r = arr(Image.open("assets/carolinas_hd_lift.jpg").convert("L").crop(crop).resize((W, H), Image.LANCZOS)); r = np.clip((r - r.mean()) / r.std(), -2, 2); wm = arr(Image.open("assets/carolinas_m_water.png").split()[3].crop([v // 2 for v in crop]).resize((W, H), Image.LANCZOS)); ld = arr(Image.open("assets/carolinas_m_land.png").split()[3].crop([v // 2 for v in crop]).resize((W, H), Image.LANCZOS)); ld = np.maximum(ld, 0)
    base = np.array([20, 40, 86], np.float32) / 255 * (1 + .20 * r[..., None]); base = base + wm[..., None] * np.array([.10, .18, .30], np.float32) * .8
    vig = 1.12 - .55 * np.clip(((xx - 820) / 900) ** 2 + ((yy - 330) / 560) ** 2, 0, 1); im = img(base * vig[..., None]).convert("RGBA")
    g = blank(); ImageDraw.Draw(g).ellipse([-120 * K, 20 * K, 560 * K, 760 * K], fill=(120, 150, 210, 90)); im = over(im, blur(g, 70))
    o, f = place(PORT[B_WHO](), *B_FACE); o[..., :3] *= (1 - .35 * smooth(520, 720, yy))[..., None]; lay = img(o); A_ = lay.split()[3]
    sh = blank(); sh.paste(blank((0, 0, 0, 230)), (14 * K, 10 * K), A_); im = over(over(im, blur(sh, 16)), lay)
    rim = blank((255, 226, 176, 0)); rim.putalpha(ImageChops.subtract(A_, A_.filter(ImageFilter.GaussianBlur(2 * K)))); im = over(im, rim)
    def line(im, y, parts, width, x1):
        t = "".join(p for p, _ in parts); s = width / ImageFont.truetype(AN, 1000).getlength(t) * 1000; f = font(AN, s); bb = f.getbbox("HEAKW09"); x = x1 * K - f.getlength(t); g = blank(); ImageDraw.Draw(g).text((x + 5 * K, y * K - bb[1] + 8 * K), t, font=f, fill=(0, 0, 0, 240), stroke_width=5 * K, stroke_fill=(0, 0, 0, 240)); im = over(im, blur(g, 8)); d = ImageDraw.Draw(im)
        for p, c in parts: d.text((x, y * K - bb[1]), p, font=f, fill=c + (255,), stroke_width=4 * K, stroke_fill=(10, 8, 16, 255)); x += f.getlength(p)
        return im, y + (bb[3] - bb[1]) / K
    WH = (250, 243, 226); RD = (255, 52, 38); X1 = 1248
    im, y = line(im, 28, [("900 WON IN ONE HOUR", WH)], B_W[0], X1); im, y = line(im, y + 20, [("A WEEK LATER:", WH)], B_W[1], X1) ; im, y = line(im, y + 16, [("THE ", WH), ("HANGINGS", RD)], B_W[2], X1); print("B text bottom", y)
    (ax, ay), (bx, by), R = B_SEAL; im = gold_arc(im, [(ax + 66, ay - R * .98), (ax + 120, ay - R * 1.45), (bx - 130, by - R * 1.40), (bx - 74, by - R * .98)], 9, 19)
    im = seal(im, (ax, ay), R, "7 OCT", "KINGS MOUNTAIN", "1780", 38); im = seal(im, (bx, by), R, "14 OCT", "NINE HANGED", "1780", 36); finish(im, "thumb_B", 2)
# ================= sheet =================
def sheet():
    A, B = [Image.open(f"youtube/{n}.jpg") for n in ("thumb_A_MAIN", "thumb_B")]
    refs = [("In The Margins: Saratoga (YouTube)", "youtube/thumb/refs/ref_-YuEegyN5vQ.jpg"), ("ours #29 Geronimo A", "../geronimo/youtube/thumb_A.jpg"), ("ours #27 Little Bighorn A", "../littlebighorn/youtube/thumb_A.jpg")]
    R = [(t, Image.open(p).convert("RGB").resize((1280, 720), Image.LANCZOS)) for t, p in refs]; F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s)
    s = Image.new("RGB", (2640, 1900), (15, 15, 15)); d = ImageDraw.Draw(s); L = [("A MAIN", A), ("B Test & Compare", B)] + R
    for i, (t, im) in enumerate(L[:2]): d.text((30 + i * 1300, 14), t + "  (full size 1280 x 720)", font=F(24), fill="white"); s.paste(im, (30 + i * 1300, 50))
    for i, (t, im) in enumerate(R): d.text((30 + i * 660, 800), "REFERENCE " + t, font=F(20), fill=(200, 200, 200)); s.paste(im.resize((640, 360), Image.LANCZOS), (30 + i * 660, 832))
    for y, w, h in [(1240, 320, 180), (1480, 168, 94)]:
        d.text((30, y), f"feed size {w} x {h}: A, B, then the three references", font=F(20), fill=(200, 200, 200))
        for i, (_, im) in enumerate(L): s.paste(im.resize((w, h), Image.LANCZOS), (30 + i * (w + 16), y + 34))
    d.text((30, 1630), "A and B at 168 x 94, enlarged 2x (the same pixels)", font=F(20), fill=(200, 200, 200))
    for i, im in enumerate((A, B)): s.paste(im.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST), (30 + i * 352, 1664))
    s.save("youtube/thumbs_sheet.jpg", quality=90); print("sheet")
# ================= settings =================
PORT = dict(sevier=sevier, shelby=shelby)
A_WHO, A_FACE, A_DISC = "sevier", (286, 985, 150), (985, 430, 310); AX_END = 622; CAP_Y = 478
A_BOX = []; A_BOX2 = [((-62, 46), VERM), ((62, -4), VERM), ((-116, -22), NAVY), ((20, 62), NAVY), ((134, 44), NAVY)]; A_L7 = (24, -52)
B_WHO, B_FACE = "shelby", (380, 235, 170); B_W = (700, 470, 610); B_SEAL = ((690, 575), (1090, 575), 104)
if __name__ == "__main__":
    for a in sys.argv[1:] or ["A", "B", "sheet"]:
        if "=" in a: k, v = a.split("=", 1); globals()[k] = eval(v)
        else: dict(A=make_A, B=make_B, sheet=sheet)[a]()
