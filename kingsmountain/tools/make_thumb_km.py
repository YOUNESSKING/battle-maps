"""Kings Mountain #30 thumbnails A (MAIN, In The Margins merge) + B (Grand Maneuver navy), after geronimo/tools/make_thumb_margins_ge.py + make_thumb_v10_ge.py.
Everything is drawn at 2x (2560x1440 master) and reduced to 1280x720. Coordinates below are in 1280x720 units, K = 2.
Portrait = a book plate of a real painting (assets/media/archive/SOURCES.md, "Thumbnail portraits"): Isaac Shelby by Matthew Harris Jouett (Henderson
1917) or John Sevier by Charles Willson Peale (Turner 1910). The black-and-white halftone is descreened, cut out with hand-set outlines and toned to a
warm sepia (round 2: no colour); no feature is redrawn, nothing AI-made.
usage (from kingsmountain/): python3 tools/make_thumb_km.py [A|B|sheet|A_ferguson|B_ferguson|A_ferguson_framed|A_ferguson_restored|B_ferguson_restored|sheet_ferguson ...]   -> youtube/thumb_A_MAIN.jpg, thumb_B.jpg (+ _2560), thumbs_sheet.jpg"""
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
SKIN = [(0, (24, 13, 10)), (.2, (76, 43, 31)), (.4, (138, 87, 64)), (.6, (190, 134, 102)), (.8, (227, 180, 145)), (1, (250, 222, 194))]
LINEN = [(0, (22, 18, 16)), (.4, (126, 112, 96)), (.75, (222, 212, 192)), (1, (255, 250, 236))]
HAIR = [(0, (20, 18, 20)), (.4, (112, 108, 110)), (.75, (206, 202, 198)), (1, (252, 250, 244))]
BUFF = [(0, (20, 12, 6)), (.35, (112, 76, 32)), (.65, (196, 146, 72)), (1, (246, 214, 150))]
COAT = [(0, (11, 17, 36)), (.2, (20, 32, 64)), (.5, (62, 82, 130)), (1, (190, 196, 210))]
GOLDB = [(0, (18, 12, 8)), (.4, (122, 82, 28)), (.75, (214, 166, 74)), (1, (255, 232, 160))]
def sevier():
    """plate coordinates /2 from (600, 500): an 840 x 1270 working frame, kept at 1680 x 2540"""
    g = np.asarray(Image.open(ARC + "portrait_sevier_peale_turner1910.jpg").convert("L").crop((600, 500, 2280, 3040))); s = 2
    g = cv2.fastNlMeansDenoising(cv2.GaussianBlur(g, (0, 0), 2.6), None, 4, 7, 21).astype(np.float32) / 255
    l = np.clip((g - .07) / .80, 0, 1); hp = l - cv2.GaussianBlur(l, (0, 0), 7); l = np.clip(l + .30 * hp, 0, 1); l = l * (1 - .10 * smooth(.6, 1, l)); dust = np.minimum(cv2.medianBlur((l * 255).astype(np.uint8), 15).astype(np.float32) / 255, .5)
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
    l_c = dust * inside                                                          # outside the printed oval the coat continues as plain dark cloth
    col = ramp(np.clip(l_c * .55 + .05, 0, 1), COAT)
    lb = np.clip(l * .95 + .03, 0, 1); X_ = np.mgrid[0:sh[0], 0:sh[1]][1].astype(np.float32) / s; FS = smooth(470, 590, X_)      # the painting's own shadow side
    fl = l * .78 + cv2.GaussianBlur(l, (0, 0), 16) * .22 + .07; fl = np.clip(fl * (1 - .20 * FS), 0, 1)      # softer half-tones in the flesh
    fw = cv2.GaussianBlur(cv2.dilate(region(sh, sc([face]), 1), np.ones((31, 31), np.uint8)), (0, 0), 4)[..., None]; col = col * (1 - fw) + ramp(fl, SKIN) * fw
    for k, rp, ll in [("ep", GOLDB, l), ("buff", BUFF, lb), ("hair", HAIR, l), ("stock", LINEN, l), ("face", SKIN, fl)]:
        col = col * (1 - m[k][..., None]) + ramp(ll, rp) * m[k][..., None]
    hd = region(sh, sc([hair]), 18)[..., None] * (1 - m['face'][..., None]) * (1 - m['stock'][..., None]) * (1 - m['buff'][..., None]); col = col * (1 - hd) + ramp(l, HAIR) * hd
    def spot(cx, cy, rx, ry): Y, X = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32) / s; return np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)
    bl = (spot(420, 420, 42, 40) + .8 * spot(560, 412, 22, 38)) * m["face"]; col *= 1 - bl[..., None] * np.array([.0, .15, .17])
    lip = spot(492, 462, 40, 12) * m["face"]; col *= 1 - lip[..., None] * np.array([.02, .20, .20])
    body = [(250, 318), (238, 270), (262, 240), (268, 190), (296, 140), (350, 100), (420, 80), (500, 84), (560, 116), (606, 160), (628, 215), (620, 262), (596, 296), (577, 312), (579, 372), (566, 430), (556, 480), (541, 528), (533, 556), (566, 582), (598, 625), (606, 682), (650, 694), (720, 716), (768, 776), (786, 880), (806, 1010), (836, 1269), (0, 1269), (6, 1000), (22, 860), (34, 780), (72, 700), (180, 628), (264, 588), (268, 548), (330, 446), (326, 384), (300, 362), (272, 346)]
    a = region(sh, sc([body]), 2.2); edge = cv2.GaussianBlur(cv2.dilate(region(sh, sc([hair]), 1), np.ones((61, 61), np.uint8)), (0, 0), 5) * (1 - fw[..., 0])
    keep = smooth(.12, .42, cv2.GaussianBlur(l, (0, 0), 6)); core = region(sh, sc([[(300, 330), (290, 250), (310, 170), (370, 125), (430, 105), (500, 105), (560, 138), (600, 185), (612, 225), (606, 262), (586, 290), (560, 400), (430, 480), (350, 380)]]), 10)
    a = a * (1 - edge * (1 - np.maximum(keep, core)))                          # soft powdered-hair edge follows the painted hair
    return sepia(np.where(inside > .5, l, dust * inside), a, sh), dict(cx=470 * s, top=192 * s, chin=556 * s)
def shelby():
    g = np.asarray(Image.open(ARC + "portrait_shelby_jouett_henderson1917.jpg").convert("L").crop((240, 390, 1860, 2600))); s = 2
    g = cv2.fastNlMeansDenoising(cv2.GaussianBlur(g, (0, 0), 1.7), None, 6, 7, 21).astype(np.float32) / 255
    l = np.clip((g - .09) / .88, 0, 1); PX = 700; l[:, -44:] = 0; l[-44:] = 0; l[900:, :12] = 0; l = np.pad(l, ((0, 300), (PX, PX))); sh = l.shape
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)); clo = cv2.GaussianBlur(cv2.morphologyEx(l, cv2.MORPH_CLOSE, k), (0, 0), 2)
    Y, X = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32) / s; X -= PX / s
    guard = np.zeros(sh, np.float32)                                          # eyes, nose, mouth, ear, chin line stay exactly as painted
    for cx, cy, rx, ry in [(240, 355, 62, 40), (385, 345, 75, 42), (290, 440, 62, 60), (322, 545, 88, 40), (605, 390, 50, 90), (330, 700, 150, 30)]: guard = np.maximum(guard, np.exp(-(((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2) ** 2))
    l0 = l; l = l + (clo - l) * smooth(.015, .05, clo - l) * .85 * (1 - guard); ope = cv2.GaussianBlur(cv2.morphologyEx(l, cv2.MORPH_OPEN, k), (0, 0), 2); l = l + (ope - l) * smooth(.015, .05, l - ope) * .7 * (1 - guard)   # dark cracks and pale specks settle into the paint
    soft = cv2.GaussianBlur(cv2.bilateralFilter(cv2.bilateralFilter(l, 0, .10, 9), 0, .10, 9), (0, 0), 2.5); l = soft + (l - soft) * (.58 + .40 * guard); dust = np.minimum(cv2.medianBlur((l0 * 255).astype(np.uint8), 15).astype(np.float32) / 255, .5)
    sc = lambda ps: [[(x * s + PX, y * s) for x, y in p] for p in ps]
    head = [(262, 690), (240, 640), (222, 590), (206, 520), (194, 440), (190, 370), (200, 310), (206, 240), (232, 170), (290, 112), (360, 76), (440, 68), (510, 88), (566, 136), (606, 208), (626, 300), (646, 330), (642, 400), (624, 450), (606, 490), (560, 540), (480, 630), (400, 690), (320, 716)]
    linen = [(210, 738), (252, 672), (290, 708), (340, 712), (420, 680), (500, 610), (570, 530), (622, 452), (628, 500), (560, 620), (480, 740), (400, 860), (300, 1000), (200, 1105), (122, 1105), (120, 1040), (150, 930), (138, 914), (206, 840), (208, 770), (284, 766), (280, 742)]
    temple = [(560, 140), (606, 208), (626, 300), (590, 310), (560, 330), (520, 330), (524, 260), (540, 200)]
    m = {k: region(sh, sc([v]), f) for k, v, f in [("face", head, 4), ("linen", linen, 4), ("hair", temple, 26)]}
    col = ramp(np.clip(dust * .75 + .03, 0, 1), COAT)
    for k, rp, ll, st in [("linen", LINEN, l, 1), ("face", SKIN, np.clip(l * .98 + .03, 0, 1), 1), ("hair", HAIR, l, .6)]:
        q = m[k][..., None] * st; col = col * (1 - q) + ramp(ll, rp) * q
    spot = lambda cx, cy, rx, ry: np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)
    col *= 1 - (spot(440, 460, 80, 70) * m["face"])[..., None] * np.array([0, .10, .12]); col *= 1 - (spot(322, 542, 60, 16) * m["face"])[..., None] * np.array([.02, .16, .16])
    body = [(262, 690), (240, 640), (222, 590), (206, 520), (194, 440), (190, 370), (200, 310), (206, 240), (232, 170), (290, 112), (360, 76), (440, 68), (510, 88), (566, 136), (606, 208), (626, 300), (646, 330), (642, 400), (624, 450), (632, 505), (644, 570), (668, 738), (716, 780), (764, 812), (850, 846), (960, 900), (1040, 970), (1100, 1254), (-160, 1254), (0, 1022), (70, 945), (140, 866), (206, 772), (208, 736)]
    a = region(sh, sc([body]), 1); a = cv2.GaussianBlur(cv2.erode(a, np.ones((9, 9), np.uint8)), (0, 0), 2); cloth = np.clip(1 - np.maximum(m["face"], m["linen"]), 0, 1); l = l * (1 - cloth) + dust * cloth
    return sepia(l, a, sh), dict(cx=400 * s + PX, top=150 * s, chin=690 * s)
def ferguson_src():
    """the anonymous miniature (250 x 290 px web copy), enlarged 8x by plain resampling: JPEG blocks calmed, mild sharpening, tone only; the painting's own colours, nothing redrawn"""
    g = cv2.imread(ARC + "ferguson_miniature_250.jpg"); g = cv2.fastNlMeansDenoisingColored(g, None, 2, 4, 3, 9); u = cv2.resize(g, None, fx=8, fy=8, interpolation=cv2.INTER_CUBIC)
    u = cv2.GaussianBlur(cv2.bilateralFilter(u, 0, 14, 7), (0, 0), 2)[..., ::-1].astype(np.float32) / 255; return np.clip(u + .32 * (u - cv2.GaussianBlur(u, (0, 0), 9)) + .15 * (u - cv2.GaussianBlur(u, (0, 0), 30)), 0, 1)
def ferguson():
    u = ferguson_src(); s = 2; sh = u.shape[:2]
    body = [(365, 640), (352, 600), (356, 540), (330, 490), (321, 430), (330, 372), (360, 325), (412, 298), (470, 289), (528, 301), (576, 331), (606, 368), (619, 420), (627, 470), (633, 500), (623, 522), (617, 572), (607, 630), (592, 680), (604, 704), (640, 738), (690, 788), (728, 832), (735, 872), (752, 910), (766, 945), (736, 1000), (640, 1062), (480, 1078), (332, 1056), (240, 982), (198, 930), (202, 880), (231, 812), (276, 760), (334, 718), (366, 692), (374, 664)]
    a = region(sh, [[(x * s, y * s) for x, y in body]], 2.6); core = region(sh, [[(x * s, y * s) for x, y in body]], 1); core = cv2.GaussianBlur(cv2.erode(core, np.ones((41, 41), np.uint8)), (0, 0), 8)
    lum = u @ np.array([.3, .59, .11], np.float32); blue = np.clip((u[..., 2] - u[..., 0]) * 5, 0, 1) * (1 - core); u = u * (1 - blue[..., None]) + (lum[..., None] * np.array([1.03, .98, .92], np.float32)) * blue[..., None]      # the blue background's spill on the cut edge goes neutral
    v = np.clip(.5 + (u - .5) * 1.04 - .05, 0, 1) ** 1.12; l = v @ np.array([.3, .59, .11], np.float32); c = cv2.GaussianBlur(v - l[..., None], (0, 0), 5); w = (smooth(.05, -.02, c[..., 0]) * smooth(.12, .30, l))[..., None]
    c = c * (1 - w) + (l[..., None] * np.array([.085, -.02, -.12], np.float32)) * w; v = l[..., None] + c * 1.35; v = v * np.array([1.0, .945, .88], np.float32)      # the web copy's green-blue cast in the flesh and linen goes to a warm neutral; the coat keeps its own red
    return np.dstack([np.clip(v, 0, 1), a]), dict(cx=500 * s, top=378 * s, chin=675 * s)
def ferguson_object():
    """the miniature as the object it is: gold frame and hanging loop, the white backdrop cut away"""
    u = ferguson_src(); m = np.zeros((u.shape[0] + 2, u.shape[1] + 2), np.uint8); q = cv2.GaussianBlur((u * 255).astype(np.uint8), (0, 0), 3).copy(); q[:14] = 255; q[-14:] = 255; q[:, :14] = 255; q[:, -14:] = 255
    cv2.floodFill(q, m, (5, 5), 0, (26,) * 3, (26,) * 3, cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | 8); a = (1 - m[1:-1, 1:-1]).astype(np.uint8); n, lb, st, _ = cv2.connectedComponentsWithStats(a); a = (lb == 1 + st[1:, 4].argmax()).astype(np.float32)
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((15, 15), np.uint8)), (0, 0), 2.5); v = np.clip(.5 + (u - .5) * 1.10 - .05, 0, 1) ** 1.12; l = v @ np.array([.3, .59, .11], np.float32); v = l[..., None] + (v - l[..., None]) * 1.22
    return np.dstack([np.clip(v * np.array([1.0, .96, .89], np.float32), 0, 1), a]), dict(cx=485 * 2, top=378 * 2, chin=675 * 2)
def ferguson_restored():
    """youtube/ferguson_ai_restored.jpg: AI-restored from the miniature with vidIQ (GPT Image 2.6) at the owner's request, 26 Dec 2026; NOT a period image.
    Cut out by colour against its plain grey ground; the face is not altered; the invented lettering on two buttons is smoothed away."""
    c = cv2.imread("youtube/ferguson_ai_restored.jpg")[..., ::-1].astype(np.float32); sh = c.shape[:2]; Y, X = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32)
    outer = [(560, 720), (520, 690), (480, 620), (430, 540), (396, 440), (396, 330), (410, 230), (460, 140), (540, 70), (640, 24), (760, 14), (880, 50), (960, 100), (1010, 170), (1034, 250), (1052, 340), (1064, 390), (1100, 440), (1100, 480), (1064, 520), (1044, 590), (1030, 660), (1006, 730), (984, 795), (984, 850), (1010, 890), (1090, 960), (1180, 1040), (1250, 1110), (1310, 1200), (1370, 1310), (1420, 1420), (1456, 1540), (30, 1540), (44, 1440), (70, 1340), (100, 1250), (124, 1190), (170, 1130), (230, 1060), (310, 990), (324, 960), (390, 905), (440, 885), (470, 845), (504, 825), (516, 770), (540, 710)]
    m = region(sh, [outer], 1) > .5; core = region(sh, [outer], 1) > .5; ker = lambda k: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)); core = cv2.erode(core.astype(np.uint8), ker(61)); m = cv2.dilate(m.astype(np.uint8), ker(15)).astype(np.float32)
    s_ = cv2.GaussianBlur(c, (0, 0), 1.3); rb = s_[..., 0] - s_[..., 2]; lum = s_ @ np.array([.3, .59, .11], np.float32); grey = np.abs(rb) < 8
    bgm = ((1 - m) > .5).astype(np.float32); bg = cv2.GaussianBlur(c * bgm[..., None], (0, 0), 25) / np.maximum(cv2.GaussianBlur(bgm, (0, 0), 25), 1e-3)[..., None]; bl = bg @ np.array([.3, .59, .11], np.float32)
    a = np.maximum(smooth(5, 20, rb - (bg[..., 0] - bg[..., 2])), np.maximum(smooth(18, 42, bl - lum) * (Y > 640), smooth(16, 40, lum - bl) * (Y > 860))); a = np.maximum(a, cv2.GaussianBlur(core.astype(np.float32), (0, 0), 6)) * cv2.GaussianBlur(m, (0, 0), 2)
    a8 = (a * 255).astype(np.uint8); solid = cv2.morphologyEx((a8 > 128).astype(np.uint8), cv2.MORPH_CLOSE, ker(9)); n, lb, st, _ = cv2.connectedComponentsWithStats(solid); solid = (lb == 1 + st[1:, 4].argmax()).astype(np.uint8); inner = cv2.GaussianBlur(cv2.erode(solid, ker(9)).astype(np.float32), (0, 0), 2)
    a = np.maximum(a * cv2.GaussianBlur(cv2.dilate(solid, ker(9)).astype(np.float32), (0, 0), 1.5), inner); f = (c - (1 - a[..., None]) * bg) / np.maximum(a, .25)[..., None]; e = ((a < .97) & (a > 0))[..., None]; v = np.where(e, f, c)      # the grey ground's share leaves the edge pixels: no halo
    a = smooth(.12, .95, a)
    for x, y, rr in [(897, 1062, 29), (1207, 1480, 42)]: w = smooth(rr, rr - 7, np.hypot(X - x, Y - y))[..., None]; v = v * (1 - w) + cv2.GaussianBlur(cv2.medianBlur(np.clip(c, 0, 255).astype(np.uint8), 31), (0, 0), 5).astype(np.float32) * w
    v = np.clip(v / 255, 0, 1); v = np.clip(.5 + (v - .5) * 1.08 + .01, 0, 1) * np.array([1.02, .985, .93], np.float32); return np.dstack([np.clip(v, 0, 1), a]).astype(np.float32), dict(cx=780, top=205, chin=815)
def sepia(l, a, sh):
    """warm high-contrast sepia, the Geronimo / Little Bighorn treatment: tone only"""
    lo = cv2.GaussianBlur(l, (0, 0), 45); v = np.clip(.50 + (l - .5) * 1.10 + (lo - .55) * .30, 0, 1)                    # the painting's broad light and shade is lifted, not its texture
    tone = lambda *y: np.interp(v, (0, .25, .5, .75, 1), y); return np.dstack([tone(.035, .25, .52, .78, .93), tone(.024, .175, .395, .645, .835), tone(.020, .108, .255, .455, .655), a])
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
T3 = "WHAT HISTORY LEFT OUT · KINGS MOUNTAIN 1780"; L1 = [("THEY WON IN ONE HOUR", INK)]; L2 = [("THEN ", INK), ("HANGED", CRED), (" 9 PRISONERS", INK)]
def size_for(t, w): return w * K / ImageFont.truetype(AN, 1000).getlength(t) * 1000 / K
def strip(im, x, y, parts, size, pad=(15, 8), bg=CREAM, track=0):
    f = font(AN, size); d = ImageDraw.Draw(im); tr = track * K; tw = sum(sum(d.textlength(c, font=f) + tr for c in t) if tr else d.textlength(t, font=f) for t, _ in parts) - tr; bb = f.getbbox("HEAKW09"); x1 = x * K + tw + 2 * pad[0] * K; y1 = y * K + bb[3] - bb[1] + 2 * pad[1] * K
    s = blank(); ImageDraw.Draw(s).rectangle([(x + 4) * K, (y + 7) * K, x1 + 5 * K, y1 + 7 * K], fill=(0, 0, 0, 200)); im = over(im, blur(s, 6)); d = ImageDraw.Draw(im); d.rectangle([x * K, y * K, x1, y1], fill=bg + (255,)); cx = (x + pad[0]) * K
    for t, c in parts:
        for ch in (t if tr else [t]): d.text((cx, (y + pad[1]) * K - bb[1]), ch, font=f, fill=c + (255,)); cx += d.textlength(ch, font=f) + tr
    return im, x1 / K, y1 / K
def make_A():
    rng = np.random.default_rng(30); sc = .40; KM, BG = (1787, 1040), (1140, 509); kx, ky = 500, 300          # kmwide map px (kit/PLACES.md)
    X0, Y0 = KM[0] - kx / sc, KM[1] - ky / sc; g2 = lambda p: ((p[0] - X0) * sc, (p[1] - Y0) * sc); M = np.float32([[K * sc / 2, 0, -X0 * sc * K], [0, K * sc / 2, -Y0 * sc * K]])
    warp = lambda a, f=1: cv2.warpAffine(cv2.GaussianBlur(a, (0, 0), .8), M @ np.diag([f, f, 1]).astype(np.float32), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    p = warp(arr(Image.open("assets/kmwide_m.jpg").convert("RGB"))); r = warp(arr(Image.open("assets/kmwide_hd_lift.jpg").convert("L").resize((5760, 3240)))); wm = warp(arr(Image.open("assets/kmwide_m_water.png").split()[3].resize((2880, 1620))), 2)
    g_ = cv2.GaussianBlur(cv2.medianBlur((p * 255).astype(np.uint8), 151).astype(np.float32) / 255, (0, 0), 20); tr = smooth(.02, .07, (g_ - p) @ np.array([.3, .59, .11], np.float32)); tr = cv2.GaussianBlur(tr, (0, 0), 1.5)[..., None]; p = p + (g_ - p) * .5 * tr      # tree blots at half contrast (round 3)
    r = np.clip((r - r.mean()) / r.std(), -2.5, 2.5); lum = p @ np.array([.3, .59, .11], np.float32); lm = lum.mean()
    base = np.clip(lm + (p * .55 + lum[..., None] * .45 - lm) * 1.12, 0, 1) * np.array([1.58, 1.40, 1.12], np.float32) * .72 * (1 + .17 * r[..., None])
    wv = cv2.GaussianBlur(wm, (0, 0), 1.2)[..., None]; bank = cv2.GaussianBlur(wm, (0, 0), 5)[..., None]; base = base * (1 - .35 * np.clip(bank * 1.6, 0, 1)); base = base * (1 - wv) + np.array([.36, .60, .74], np.float32) * wv
    lit = np.exp(-((xx - kx) / 330) ** 2 - ((yy - ky) / 230) ** 2); base = base * (.86 + .34 * lit)[..., None]                       # lamp light on the battle ground
    fade = smooth(915, 760, xx) * smooth(530, 460, yy); dark = np.array([.075, .070, .062], np.float32); im = img(base * fade[..., None] + dark * (1 - fade[..., None])).convert("RGBA")   # the bake ends at the right and bottom: it falls into shadow there
    # ONE red route, Kings Mountain -> Biggerstaff's (simplified; the arrow stops at the marker)
    b = np.array(g2(BG)); q = catmull([(kx, ky), g2((1660, 960)), g2((1530, 820)), g2((1380, 720)), g2((1270, 590)), tuple(b)], 40); n = len(q); wob = np.cumsum(rng.normal(0, .8, (n, 2)), 0); wob -= np.linspace(0, 1, n)[:, None] * wob[-1]; kk = np.ones(11) / 11
    q = q + np.stack([np.convolve(wob[:, i], kk, "same") for i in (0, 1)], 1) * np.minimum(1, np.minimum(np.arange(n), n - 1 - np.arange(n)) / 12)[:, None]; q = q[np.hypot(*(q - b).T) > 40]
    lay = blank(); d = ImageDraw.Draw(lay)
    for i in range(len(q) - 1):
        w = K * (12 + 1.6 * math.sin(i * .17) + rng.random()); d.line([tuple(q[i] * K), tuple(q[i + 1] * K)], fill=(232, 30, 22, 255), width=int(w)); x, y = q[i] * K; d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=(232, 30, 22, 255))
    e = q[-1]; v = b - e; an = math.atan2(v[1], v[0]); hl, hw = 36, 23; tip = lambda f, s: ((e[0] + math.cos(an) * hl * f - math.sin(an) * hw * s) * K, (e[1] + math.sin(an) * hl * f + math.cos(an) * hw * s) * K)
    d.polygon([tip(.62, 0), tip(-.4, 1), tip(-.4, -1)], fill=(232, 30, 22, 255)); a_ = lay.split()[3]
    sh = blank(); sh.paste(blank((0, 0, 0, 210)), (4 * K, 6 * K), a_); im = over(im, blur(sh, 4)); gl = blank((255, 60, 40, 0)); gl.putalpha(a_.filter(ImageFilter.GaussianBlur(9 * K)).point(lambda v: int(v * .5))); im = over(over(im, gl), lay)
    for rr, al in [(50, 90), (30, 130), (17, 200)]: g = blank(); ImageDraw.Draw(g).ellipse([(kx - rr) * K, (ky - rr) * K, (kx + rr) * K, (ky + rr) * K], fill=(255, 170, 90, al)); im = over(im, blur(g, rr * .5))
    for (dx, dy), c in A_BOX: im = ubox(im, (kx + dx, ky + dy), c, 70, 45)
    d = ImageDraw.Draw(im); dot = lambda x, y, r, f, o, w: d.ellipse([(x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K], fill=f, outline=o, width=int(w * K))
    dot(kx, ky, 13, (255, 246, 228, 255), (232, 30, 22, 255), 5); dot(*b, 17, (250, 240, 214, 255), (30, 14, 10, 255), 4); dot(*b, 8, (205, 22, 18, 255), None, 0)
    im, *_ = strip(im, 30, b[1] - 78, [("BIGGERSTAFF'S · 14 OCT", INK)], 44, pad=(12, 8)); im, *_ = strip(im, kx - 58, ky + 111, [("7 OCT", INK)], 40, pad=(12, 6))
    CX, CY, CR = A_DISC; g = blank(); ImageDraw.Draw(g).ellipse([(CX - CR) * K, (CY - CR + 10) * K, (CX + CR) * K, (CY + CR + 10) * K], fill=(0, 0, 0, 220)); im = over(im, blur(g, 20))
    S = 2; D = Image.new("RGBA", (W * S, H * S)); dd = ImageDraw.Draw(D); el = lambda r, c: dd.ellipse([(CX - r) * K * S, (CY - r) * K * S, (CX + r) * K * S, (CY + r) * K * S], fill=c)
    el(CR + 9, (222, 176, 78, 255)); el(CR + 1, (90, 10, 12, 255)); el(CR - 1, (158, 14, 18, 255)); im = over(im, D.resize((W, H), Image.LANCZOS))
    g = blank((236, 44, 36, 0)); ImageDraw.Draw(g).ellipse([(CX - CR * .9) * K, (CY - CR * .9) * K, (CX + CR * .5) * K, (CY + CR * .2) * K], fill=(236, 44, 36, 150)); g.putalpha(ImageChops.multiply(blur(g, 50).split()[3], img(((xx - CX) ** 2 + (yy - CY) ** 2 < (CR - 2) ** 2).astype(np.float32)))); im = over(im, g)
    o, f = place(PORT[A_WHO](), *A_FACE); al = o[..., 3]
    if A_CLIP: ins = smooth(1.5, -1.5, np.sqrt((xx - CX) ** 2 + (yy - CY) ** 2) - (CR - 1)); al = al * np.where(yy < CY - 20, 1, np.maximum(ins, smooth(CY + 20, CY - 20, yy)))
    o[..., :3] *= (1 - A_BURN * smooth(520, 715, yy))[..., None]; im = portrait(im, np.dstack([o[..., :3], al]), 8)
    x, WD = 22, 796; im, r1, y1 = strip(im, x, CAP_Y, L1, size_for(L1[0][0], WD - 30)); im, r2, y2 = strip(im, x, y1 + 6, L2, size_for("THEN HANGED 9 PRISONERS", WD - 30)); im, r3, y3 = strip(im, x, y2 + 6, [(T3, (250, 246, 236))], 29, pad=(12, 6), bg=(10, 8, 8), track=1.2)
    print("A caption right", r1, r2, r3, "bottom", y3, "marker", b); finish(im, A_OUT, 1)
def portrait(im, o, dx):
    lay = img(o); A_ = lay.split()[3]; sh = blank(); sh.paste(blank((12, 0, 0, 215)), (dx * K, 9 * K), A_); im = over(over(im, blur(sh, 11)), lay)
    e = ImageChops.subtract(A_, A_.filter(ImageFilter.GaussianBlur(6 * K))); side = img(smooth(640, 420, yy)); rim = blank((255, 190, 120, 0)); rim.putalpha(ImageChops.multiply(e, side).point(lambda v: int(min(255, v * .75)))); return over(im, rim)
# ================= B =================
def seal(im, c, R):
    S = 2; N = int(R * 3 * K) * S; lay = Image.new("RGBA", (N, N)); d = ImageDraw.Draw(lay); m = N / 2; u = R * K * S; r2 = np.random.default_rng(int(c[0]))
    el = lambda x, y, r, **k: d.ellipse([m + (x - r) * u, m + (y - r) * u, m + (x + r) * u, m + (y + r) * u], **k)
    for i in range(26): a = i / 26 * 2 * math.pi + r2.uniform(-.06, .06); el(math.cos(a) * .97, math.sin(a) * .97, r2.uniform(.15, .24), fill=(128, 10, 16, 255))
    for i in range(90, 0, -1): t = i / 90; el(-(1 - t) * .15, -(1 - t) * .15, t, fill=(int(120 + 84 * (1 - t)), int(10 + 20 * (1 - t)), int(16 + 20 * (1 - t)), 255))
    el(0, 0, .68, outline=(84, 6, 10, 255), width=int(4 * K * S)); el(0, 0, .655, outline=(226, 80, 70, 90), width=int(1.5 * K * S))
    for txt, size, dy in [("7 OCT", .60, -.10)]:
        f = ImageFont.truetype(AN, int(size * u))
        for dx, col in ((3, (70, 4, 8, 255)), (0, (255, 238, 190, 255))): d.text((m + dx * K * S, m + dy * u + dx * K * S), txt, font=f, fill=col, anchor="mm")
    lay = lay.resize((N // S, N // S), Image.LANCZOS); x, y = int(c[0] * K - N / S / 2), int(c[1] * K - N / S / 2); full = blank(); full.alpha_composite(lay, (max(0, x), max(0, y))) if x >= 0 and y >= 0 else None
    sh = blank(); sh.paste(blank((0, 0, 0, 220)), (5 * K, 9 * K), full.split()[3]); return over(over(im, blur(sh, 8)), full)
def gold_arc(im, bz, w0, w1):
    a, b, c, e = [np.array(v, float) for v in bz]; t = np.linspace(0, 1, 200)[:, None]; q = (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e; hl = w1 * 2.2
    cut = np.nonzero(np.hypot(*(q - q[-1]).T) > hl * .8)[0][-1]; T = np.gradient(q, axis=0); T /= np.hypot(*T.T)[:, None]; Nn = np.stack([-T[:, 1], T[:, 0]], 1); w = (w0 + (w1 - w0) * np.linspace(0, 1, 200))[:, None] / 2
    dr = (q[-1] - q[cut]) / np.hypot(*(q[-1] - q[cut])); nn = np.array([-dr[1], dr[0]]); bs = q[-1] - dr * hl; L = (q + Nn * w)[:cut]; R = (q - Nn * w)[:cut][::-1]
    poly = [tuple(v * K) for v in [*L, bs + nn * w1 * 1.25, q[-1], bs - nn * w1 * 1.25, *R]]; m = Image.new("L", (W, H)); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(.8))
    sh = blank(); sh.paste(blank((0, 0, 0, 190)), (4 * K, 7 * K), m); gl = blank((255, 190, 90, 0)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(12 * K)).point(lambda v: min(255, int(v * 1.2)))); bd = blank((250, 214, 120, 255)); bd.putalpha(m); return over(over(over(im, blur(sh, 5)), gl), bd)
def tally_slip(im, c, w, h, ang):
    """the film's own tally slip: nine marks, three by three (they were hanged three at a time)"""
    S = 2; u = K * S; B = int(max(w, h) * 1.5 * u); L = Image.new("RGBA", (B, B)); d = ImageDraw.Draw(L); m = B / 2; rg = np.random.default_rng(9); d.rectangle([m - w * u / 2, m - h * u / 2, m + w * u / 2, m + h * u / 2], fill=CREAM + (255,))
    xs = [g * (w * .318) + k * (w * .080) for g in (-1, 0, 1) for k in (-1, 0, 1)]
    for x in xs:
        x = x * u + m; y0, y1 = m - h * .40 * u, m + h * .12 * u; ww = w * .024 * u; ln = 5 * u; d.polygon([(x - ww * .85 + ln, y0), (x + ww * .85 + ln, y0), (x + ww, y1), (x - ww, y1)], fill=CRED + (255,))
    d.text((m, m + h * .325 * u), "14 OCT", font=ImageFont.truetype(AN, int(h * .27 * u)), fill=INK + (255,), anchor="mm"); L = L.rotate(ang, resample=Image.BICUBIC).resize((B // S, B // S), Image.LANCZOS)
    full = blank(); full.alpha_composite(L, (int(c[0] * K - B / S / 2), int(c[1] * K - B / S / 2))) if c[0] * K - B / S / 2 >= 0 else None; sh = blank(); sh.paste(blank((0, 0, 0, 220)), (6 * K, 10 * K), full.split()[3]); return over(over(im, blur(sh, 9)), full)
def make_B():
    sc, X0, Y0 = .80, 560, 330; crop = [int(v * 2) for v in (X0, Y0, X0 + 1280 / sc, Y0 + 720 / sc)]
    r = arr(Image.open("assets/carolinas_hd_lift.jpg").convert("L").crop(crop).resize((W, H), Image.LANCZOS)); r = np.clip((r - r.mean()) / r.std(), -2, 2); wm = arr(Image.open("assets/carolinas_m_water.png").split()[3].crop([v // 2 for v in crop]).resize((W, H), Image.LANCZOS))
    base = np.array([17, 36, 80], np.float32) / 255 * (1 + .18 * r[..., None]); base = base + wm[..., None] * np.array([.10, .18, .30], np.float32) * .7
    vig = 1.12 - .55 * np.clip(((xx - 820) / 900) ** 2 + ((yy - 330) / 560) ** 2, 0, 1); im = img(base * vig[..., None]).convert("RGBA")
    g = blank((110, 145, 215, 0)); ImageDraw.Draw(g).ellipse([-120 * K, 20 * K, 560 * K, 700 * K], fill=(110, 145, 215, 110)); im = over(im, blur(g, 70))
    a_, q_ = PORT[B_WHO](); o, f = place((a_[:, ::-1], dict(q_, cx=a_.shape[1] - q_['cx'])) if B_FLIP else (a_, q_), *B_FACE); o[..., :3] *= (1 - .6 * smooth(560, 720, yy))[..., None]; im = portrait(im, o, 12)
    def line(im, y, parts, width, x1):
        t = "".join(p for p, _ in parts); s = width / ImageFont.truetype(AN, 1000).getlength(t) * 1000; f = font(AN, s); bb = f.getbbox("HEAKW09"); x = x1 * K - f.getlength(t); g = blank(); ImageDraw.Draw(g).text((x + 5 * K, y * K - bb[1] + 8 * K), t, font=f, fill=(0, 0, 0, 240), stroke_width=5 * K, stroke_fill=(0, 0, 0, 240)); im = over(im, blur(g, 8)); d = ImageDraw.Draw(im)
        for p, c in parts: d.text((x, y * K - bb[1]), p, font=f, fill=c + (255,), stroke_width=4 * K, stroke_fill=(10, 8, 16, 255)); x += f.getlength(p)
        return im, y + (bb[3] - bb[1]) / K
    WH = (250, 243, 226); RD = (255, 48, 34); X1 = 1250; w_ = B_W
    im, y = line(im, B_Y, [(L1[0][0], WH)], w_, X1); im, y = line(im, y + 18, [("THEN ", WH), ("HANGED", RD)], w_, X1); im, y = line(im, y + 18, [("9 PRISONERS", WH)], w_, X1)
    im, r3, y3 = strip(im, X1 - w_, y + 16, [(T3, (250, 246, 236))], 28, pad=(10, 6), bg=(8, 8, 12), track=1.0); print("B text bottom", y, y3, r3)
    (ax, ay), R, (bx, by), (sw, sh_) = B_LOW; im = gold_arc(im, [(ax + R * .9, ay - 6), (ax + R * 1.5, ay - 38), (bx - sw / 2 - 90, by - 38), (bx - sw / 2 - 12, by - 4)], 18, 32)
    im = seal(im, (ax, ay), R); t = "KINGS MOUNTAIN"; f = 40; wd = ImageFont.truetype(AN, 1000).getlength(t) * f / 1000 + 24; im, *_ = strip(im, ax - wd / 2, ay + R * .74, [(t, INK)], f, pad=(12, 7)); im = tally_slip(im, (bx, by), sw, sh_, -2.5); finish(im, B_OUT, 2)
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
PORT = dict(sevier=sevier, shelby=shelby, ferguson=ferguson, ferguson_object=ferguson_object, ferguson_restored=ferguson_restored)
A_WHO, A_FACE, A_DISC, A_CLIP = "shelby", (345, 1035, 92), (1030, 415, 302), True; CAP_Y = 464
A_BOX = [((50, -26), VERM), ((-50, 28), VERM), ((-8, -84), NAVY), ((82, -84), NAVY), ((138, -18), NAVY), ((112, 48), NAVY), ((26, 78), NAVY), ((-64, 84), NAVY), ((-136, 26), NAVY)]
# CHECK, both thumbnails: nothing in the duration-badge corner (YouTube draws the video length at about x > 1127, y > 634 on 1280x720): no text, card or face there
B_FLIP = True      # the painting is mirrored in B so that he faces the caption (plain civilian coat, no insignia)
B_WHO, B_FACE, B_W, B_LOW = "shelby", (415, 262, 118), 640, ((664, 520), 84, (1030, 522), (270, 178))
A_OUT, B_OUT, A_BURN, B_Y = "thumb_A_MAIN", "thumb_B", .80, 26
FERG = dict(L1=[("THEY KILLED HIM IN ONE HOUR", INK)], B_FLIP=False)      # Ferguson fell near the end of the 65-minute battle; "they" hanged the nine a week later
PRESET = {"A_ferguson": (make_A, dict(FERG, A_WHO="ferguson", A_FACE=(290, 1020, 112), CAP_Y=474, A_OUT="thumb_A_ferguson", A_BURN=.55)),
          "A_ferguson_framed": (make_A, dict(FERG, A_WHO="ferguson_object", A_FACE=(194, 1040, 232), CAP_Y=474, A_CLIP=False, A_BURN=0, A_OUT="thumb_A_ferguson_framed")),
          "B_ferguson": (make_B, dict(FERG, B_WHO="ferguson", B_FACE=(340, 250, 125), B_OUT="thumb_B_ferguson")),
          "A_ferguson_restored": (make_A, dict(FERG, A_WHO="ferguson_restored", A_FACE=(290, 1020, 112), CAP_Y=474, A_OUT="thumb_A_ferguson_restored", A_BURN=.55)),
          "B_ferguson_restored": (make_B, dict(FERG, B_WHO="ferguson_restored", B_FACE=(340, 250, 125), B_OUT="thumb_B_ferguson_restored"))}
def sheet_ferguson():
    F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", s); N = [("A Shelby (current MAIN)", "thumb_A_MAIN"), ("B Shelby (current)", "thumb_B"), ("A Ferguson, the REAL miniature", "thumb_A_ferguson"), ("B Ferguson, the REAL miniature", "thumb_B_ferguson"), ("A Ferguson, AI-RESTORED (not a period image)", "thumb_A_ferguson_restored"), ("B Ferguson, AI-RESTORED (not a period image)", "thumb_B_ferguson_restored")]
    I = [(n, Image.open(f"youtube/{f}.jpg")) for n, f in N]; s = Image.new("RGB", (2620, 3080), (15, 15, 15)); d = ImageDraw.Draw(s)
    for i, (n, im) in enumerate(I): x, y = 20 + i % 2 * 1300, 50 + i // 2 * 780; d.text((x, y - 36), n, font=F(24), fill="white"); s.paste(im, (x, y))
    y = 2380
    for w, h, k, lab in [(320, 180, 1, "feed size 320 x 180, same order"), (168, 94, 1, "feed size 168 x 94, same order"), (168, 94, 2, "168 x 94 enlarged 2x (the same pixels)")]:
        d.text((20, y), lab, font=F(20), fill=(200, 200, 200))
        for i, (_, im) in enumerate(I): z = im.resize((w, h), Image.LANCZOS); s.paste(z.resize((w * k, h * k), Image.NEAREST) if k > 1 else z, (20 + i * (w * k + 14), y + 30))
        y += h * k + 60
    s.save("youtube/thumbs_sheet_ferguson.jpg", quality=90); print("sheet_ferguson")
if __name__ == "__main__":
    BASE = dict(globals())
    for a in sys.argv[1:] or ["A", "B", "sheet"]:
        if "=" in a: k, v = a.split("=", 1); globals()[k] = eval(v)
        elif a in PRESET: fn, kv = PRESET[a]; globals().update(kv); fn(); globals().update({k: BASE[k] for k in kv})
        else: dict(A=make_A, B=make_B, sheet=sheet, sheet_ferguson=sheet_ferguson)[a]()
