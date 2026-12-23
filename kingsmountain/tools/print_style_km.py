"""PRINT variant B of the carolinas sheet (owner proof 2026-12-23): our painted map re-coloured as a PRINTED map on paper, 5400 x 4050 (4:3), for a desk under a lamp.
Writes only NEW files: kit_shots/print_carolinas_A.jpg (the sheet as baked now, same window), kit_shots/print_carolinas_B.jpg, kit_shots/places.json.
Inputs: assets/print_B/carolinas_B_w.jpg (make_w woods with lanes along the roads), assets/src/carolinas_hd_elev.npy (real DEM), the painted relief of
carolinas_m, kit/data water mask, research/ROADS_carolinas_B.json (tools/print_roads_km.py), desk/places_carolinas.json (symbols + sizes), research/GEO.json.
usage (from kingsmountain/): python3 tools/print_style_km.py [A] [B]"""
import json, math, sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
Image.MAX_IMAGE_PIXELS = None
sys.path[:0] = ["desk", "kit", "kit/data"]
from proj import ll2px, px2ll
M = "carolinas"; WX, WY, WW, WH = 560, 135, 1800, 1350; Z = 3; PW, PH = WW * Z, WH * Z           # the window (map px), print px per map px
G = json.load(open("research/GEO.json")); GP = G["points"]; OUT = "kit_shots"; os.makedirs(OUT, exist_ok=True); L = Image.LANCZOS
P = lambda q: ((q[0] - WX) * Z, (q[1] - WY) * Z)
def crop(im, r=Image.BICUBIC): return im.crop((WX * 2, WY * 2, (WX + WW) * 2, (WY + WH) * 2)).resize((PW, PH), r)
DESK = json.load(open("desk/places_carolinas.json")); SHEET = json.load(open("desk/sheets/carolinas/places.json"))
PRINT_B = "assets/print_B"; SERIF = "kit/fonts/eb-garamond-latin-600-normal.ttf"; ITAL = f"{PRINT_B}/eb-garamond-latin-500-italic.ttf"; CAPS = "tools/cinzel-600.ttf"
F = lambda f, s: ImageFont.truetype(f, int(s))

def make_A():
    im = crop(Image.open("desk/sheets/carolinas/sheet.jpg").convert("RGB"), L).convert("RGBA"); D = "desk/sheets/carolinas/"; k = Z / 2
    for e in SHEET["places"]:
        s = Image.open(D + e["sym"]).convert("RGBA"); w = max(1, round(e["w"] * k)); s = s.resize((w, max(1, round(e["w"] * e["ar"] * k))), L); x, y = (e["x"] / 2 - WX) * Z, (e["y"] / 2 - WY) * Z
        im.alpha_composite(s, (max(0, round(x - s.width / 2)), max(0, round(y - s.height / 2))))
    for e in SHEET["places"]:
        if not e.get("label"): continue
        s = Image.open(D + e["label"]).convert("RGBA"); x, y = (e["x"] / 2 - WX) * Z, (e["y"] / 2 - WY) * Z; X, Y = x + (e["ldx"] - e["ax"]) * k, y + (e["ldy"] - e["ay"]) * k
        s = s.resize((round(s.width * k), round(s.height * k)), L); b = Image.new("RGBA", im.size, (0, 0, 0, 0)); b.paste(s, (round(X), round(Y))); im.alpha_composite(b)
    im.convert("RGB").save(f"{OUT}/print_carolinas_A.jpg", quality=88); print("A")

rng = np.random.default_rng(1780)
def fbm(sig, sh=(PH, PW)):
    f = max(1, int(sig // 3)); n = cv2.GaussianBlur(rng.standard_normal((sh[0] // f + 2, sh[1] // f + 2)).astype(np.float32), (0, 0), sig / f); n /= n.std(); return cv2.resize(n, (sh[1], sh[0]), interpolation=cv2.INTER_CUBIC)
def over(img, col, a): a = a[..., None]; img *= 1 - a; img += np.array(col, np.float32) * a
def mask(draw, blur=0, ss=1):
    m = Image.new("L", (PW * ss, PH * ss), 0); draw(ImageDraw.Draw(m)); m = m if ss == 1 else m.resize((PW, PH), L); a = np.asarray(m).astype(np.float32) / 255; return cv2.GaussianBlur(a, (0, 0), blur) if blur else a
def smooth(p, sg=6, step=3.0):
    p = np.asarray(p, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; k = np.r_[True, np.diff(d) > 1e-6]; t = np.arange(0, d[-1], step); q = np.c_[np.interp(t, d[k], p[k, 0]), np.interp(t, d[k], p[k, 1])]
    if len(q) < 5: return q
    from scipy.ndimage import gaussian_filter1d
    o = np.c_[gaussian_filter1d(q[:, 0], sg, mode="nearest"), gaussian_filter1d(q[:, 1], sg, mode="nearest")]; w = np.minimum(1, np.minimum(np.arange(len(q)), np.arange(len(q))[::-1]) / (2.0 * sg))[:, None]; return o * w + q * (1 - w)
def normals(p): t = np.gradient(p, axis=0); t /= np.hypot(*t.T)[:, None] + 1e-9; return np.c_[-t[:, 1], t[:, 0]]

INK = (46, 33, 22); PAPER = np.array([240, 229, 198], np.float32)

REG = f"{PRINT_B}/eb-garamond-latin-400-normal.ttf"; SEP = (62, 44, 28); QUIET = (112, 92, 64); RIV = (62, 98, 122)
KM = {p["key"]: p for p in DESK["places"]}; XY = {e["key"]: (e["x"] / 2, e["y"] / 2) for e in SHEET["places"]}; XY["cherokee_ford"] = ll2px(M, *GP["kmw/cherokee_ford"]["ll"]); XY["waxhaws"] = ll2px(M, *GP["ca/waxhaws"]["ll"])
ANCHOR = ("charlotte", "hillsborough", "camden", "ninety_six", "sycamore_shoals")
KIND = dict(jonesborough="town", sycamore_shoals="ford", yellow_mountain_gap="gap", quaker_meadows="home", gilbert_town="town", biggerstaffs="home", cowpens="home", charlotte="town", salisbury="town", bethabara="town", salem="town", hillsborough="town", winnsboro="town", camden="town", ninety_six="fort", cherokee_ford="ford")
def mark(im, x, y, kind, r):     # one small sign family: ring + dot (town), square (fort), two ticks across the river (ford), dot (homestead), chevrons (gap)
    S = 4; n = int(r * 5) * S; g = Image.new("RGBA", (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(g); c = n / 2; q = r * S; w_ = max(2, int(q * .26)); C = (246, 237, 210, 255); K = SEP + (255,)
    if kind == "town": d.ellipse((c - q, c - q, c + q, c + q), fill=C, outline=K, width=w_); d.ellipse((c - q * .36, c - q * .36, c + q * .36, c + q * .36), fill=K)
    elif kind == "fort": d.rectangle((c - q, c - q, c + q, c + q), fill=C, outline=K, width=int(w_ * 1.2)); d.rectangle((c - q * .36, c - q * .36, c + q * .36, c + q * .36), fill=K)
    elif kind == "home": d.ellipse((c - q * .55, c - q * .55, c + q * .55, c + q * .55), fill=K)
    elif kind == "ford": [d.line((c + o - q * .5, c + q * 1.15, c + o + q * .5, c - q * 1.15), fill=K, width=int(w_ * 1.15)) for o in (-q * .5, q * .5)]
    elif kind == "gap": [d.line([(c + e_ * q * 1.25, c - q), (c + e_ * q * .4, c), (c + e_ * q * 1.25, c + q)], fill=K, width=w_, joint="curve") for e_ in (-1, 1)]
    g = g.resize((n // S, n // S), L); im.alpha_composite(g, (max(0, round(x - g.width / 2)), max(0, round(y - g.height / 2))))
class Lay:                                    # ink layers over an image; each text gets a very soft breath of paper so a line under it steps back
    def __init__(s, im): s.im = im; s.items = {}; s.boxes = []
    def _l(s, col): return s.items.setdefault(col, Image.new("L", s.im.size, 0))
    def text(s, t, x, y, f, tr=0, anchor="l", col=SEP):
        d = ImageDraw.Draw(s._l(col)); w_ = sum(f.getlength(c) for c in t) + tr * (len(t) - 1); X = x - (w_ if anchor == "r" else w_ / 2 if anchor == "m" else 0); s.boxes.append((t, round(X), round(y - f.size * .36), round(X + w_), round(y + f.size * .36)))
        for c in t: d.text((X, y + f.size * .33), c, font=f, fill=255, anchor="ls"); X += f.getlength(c) + tr
    def along(s, t, pts, f, tr=0, col=SEP, sg=3):
        lay = s._l(col); p = smooth(pts, sg); d_ = np.arange(len(p)) * 3.0; w_ = sum(f.getlength(c) for c in t) + tr * (len(t) - 1); q = (d_[-1] - w_) / 2; f2 = ImageFont.truetype(f.path, int(f.size * 2))
        if q < 0: print("SHORT CURVE", t, round(q))
        for c in t:
            a = f.getlength(c); m_ = q + a / 2; i = int(np.clip(m_ / 3, 8, len(p) - 9)); x, y = np.interp(m_, d_, p[:, 0]), np.interp(m_, d_, p[:, 1]); v = p[i + 8] - p[i - 8]; n = int(f.size * 2.4); g = Image.new("L", (n * 2, n * 2), 0)
            ImageDraw.Draw(g).text((n, n + f.size * .56), c, font=f2, fill=255, anchor="ms"); g = g.rotate(-math.degrees(math.atan2(v[1], v[0])), resample=Image.BICUBIC).resize((n, n), L); lay.paste(255, (round(x - n / 2), round(y - n / 2)), g); q += a + tr
    def done(s, halo=.55):
        for col, m_ in s.items.items():
            h = np.clip(cv2.GaussianBlur(cv2.dilate(np.asarray(m_), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))).astype(np.float32), (0, 0), 8) * halo, 0, 255).astype(np.uint8); s.im.paste((228, 220, 178), (0, 0), Image.fromarray(h))
        for col, m_ in s.items.items(): s.im.paste(col, (0, 0), m_)
        for i, a in enumerate(s.boxes):
            for b in s.boxes[i + 1:]:
                if a[1] < b[3] and b[1] < a[3] and a[2] < b[4] and b[2] < a[4]: print("NAMES TOUCH", a[0], b[0])
        return s.im
RL = json.load(open("kit/data/river_lines.json"))
def river(Y, key, t, la0, la1, lo0, lo1, off, f, tr, T, sg=60):
    p = np.array([T(ll2px(M, a, b)) for a, b in RL[key] if la0 <= a <= la1 and lo0 <= b <= lo1]); p = smooth(p, sg); p = p[::-1] if p[-1, 0] < p[0, 0] else p; Y.along(t, p + normals(p) * off, f, tr, RIV)
OFF = dict(ninety_six=(-190, 96), sycamore_shoals=(56, -52), hillsborough=(44, -62)); RIDGE = ((640, 760), (760, 690), (840, 610), (905, 520), (960, 430)); NCAR = ((1500, 792), (1700, 784), (2000, 784), (2310, 790)); SCAR = ((752, 1160), (900, 1152), (1050, 1150), (1185, 1152))
def letter(im):
    """the whole-sheet print: five anchor names, two provinces, one range (8 names) + three quiet rivers; every other place is an unnamed small sign"""
    im = im.convert("RGBA"); Y = Lay(im)
    for k, kd in KIND.items():
        if k in ("biggerstaffs", "cherokee_ford"): continue
        x, y = P(XY[k]); mark(im, x, y, kd, 21 if kd == "fort" else 25 if k in ANCHOR else 16)
    T = F(SERIF, 112)
    for k, t in (("charlotte", "Charlotte"), ("hillsborough", "Hillsborough"), ("camden", "Camden"), ("ninety_six", "Ninety Six"), ("sycamore_shoals", "Sycamore Shoals")): x, y = P(XY[k]); dx, dy = OFF.get(k, (48, 0)); Y.text(t, x + dx, y + dy, T, 2)
    Y.along("BLUE RIDGE", [P(q) for q in RIDGE], F(ITAL, 128), 58, (74, 54, 34))
    Y.along("NORTH CAROLINA", [P(q) for q in NCAR], F(REG, 138), 62, QUIET); Y.along("SOUTH CAROLINA", [P(q) for q in SCAR], F(REG, 112), 8, QUIET)
    f = F(ITAL, 82); river(Y, "yadkin_c", "Yadkin River", 36.02, 36.3, -81.35, -80.7, -52, f, 5, P); Y.along("Catawba River", [P(q) for q in ((1100, 562), (1170, 556), (1240, 548), (1300, 536))], f, 5, RIV); river(Y, "broad_c", "Broad River", 34.02, 34.52, -81.6, -81.0, -54, f, 5, P)
    return Y.done()
def close_view(box, names, out, rivers=()):
    """what the film shows when the camera is near: 1920 x 1080 of the bare print, small painted towns, small live names. box = (x, y, w) map px"""
    x0, y0, w = box; k = 1920 / w; base = Image.open(f"{PRINT_B}/carolinas_B_base.jpg"); q = ((x0 - WX) * Z, (y0 - WY) * Z, (x0 - WX + w) * Z, (y0 - WY + w * 9 / 16) * Z); im = base.crop(tuple(round(v) for v in q)).resize((1920, 1080), L).convert("RGBA"); T = lambda m_: ((m_[0] - x0) * k, (m_[1] - y0) * k)
    from make_sheet import sym
    Y = Lay(im)
    for key, kd in KIND.items():
        x, y = T(XY[key])
        if not (80 < x < 1840 and 60 < y < 1020): continue
        if kd in ("town", "home"):
            s, _ = sym(kd); a = np.asarray(s).astype(np.float32); a[..., :3] = np.clip(255 * (a[..., :3] / 255) ** .66 * np.array([1.04, 1, .92]), 0, 255); s = Image.fromarray(a.astype(np.uint8), "RGBA"); w_ = 150 if key == "charlotte" else 116 if kd == "town" else 70; s = s.resize((w_, round(w_ * s.height / s.width)), L); im.alpha_composite(s, (round(x - s.width / 2), round(y - s.height / 2)))
        else: mark(im, x, y, kd, 9)
    for key, t, an, dx, dy, sz in names: x, y = T(XY[key]); Y.text(t, x + dx, y + dy, F(SERIF, sz), 1, an)
    for r in rivers: river(Y, *r[:7], F(ITAL, 32), 3, T, 40)
    Y.done(.6).convert("RGB").save(out, quality=92)
def make_B():
    # ---- 1. the ground: our green, printed thin on warm paper
    n1, n2 = fbm(260), fbm(60)
    img = np.empty((PH, PW, 3), np.float32); img[:] = (211, 209, 158)
    img += (n1 * 5)[..., None] * np.array([1.2, .7, .3], np.float32) + (n2 * 2.6)[..., None] * np.array([1, .9, .5], np.float32)
    # ---- 2. relief, lamp side = upper left: the real DEM as a hillshade + the hand-painted mountains of the sheet
    e = np.load(f"assets/src/{M}_hd_elev.npy", mmap_mode="r")[WY * 2:(WY + WH) * 2, WX * 2:(WX + WW) * 2].astype(np.float32); e = np.maximum(e, 0)
    def hs(sg, ex):
        z = cv2.GaussianBlur(e, (0, 0), sg); gy, gx = np.gradient(z * ex, 124.85); nn = np.sqrt(gx * gx + gy * gy + 1); return (0.52 * gx + 0.52 * gy + 0.68) / nn - 0.68   # light from the NW, 43 deg up
    sh = 0.62 * hs(1.6, 5.5) + 0.75 * hs(5, 9.0) + 0.45 * hs(14, 16.0)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (161, 161)); fl = cv2.GaussianBlur(cv2.erode(cv2.resize(e, None, fx=.5, fy=.5), k), (0, 0), 40); rel = np.maximum(cv2.GaussianBlur(e, (0, 0), 3) - cv2.resize(fl, (e.shape[1], e.shape[0])), 0)
    # the Kings Mountain range is only 100 to 200 m high: at 250 m a pixel it vanishes, so its own ground is shaded 3x (its shape is the real DEM)
    kx, ky = ll2px(M, 35.185, -81.345); yy, xx = np.mgrid[0:e.shape[0], 0:e.shape[1]].astype(np.float32); kmw = np.exp(-(((xx - (kx - WX) * 2) ** 2 + (yy - (ky - WY) * 2) ** 2) / (2 * 62 ** 2)))
    loc = np.maximum(cv2.GaussianBlur(e, (0, 0), 2.2) - cv2.GaussianBlur(e, (0, 0), 26), 0); z = cv2.GaussianBlur(loc, (0, 0), 1.6); gy, gx = np.gradient(z * 26, 124.85); s3 = (0.52 * gx + 0.52 * gy + 0.68) / np.sqrt(gx * gx + gy * gy + 1) - 0.68; sh += 0.85 * kmw * s3 * np.clip(loc / 40, 0, 1)
    del yy, xx, gx, gy, z
    pr = np.asarray(Image.open(f"assets/{M}_m.jpg").convert("L").crop((WX * 2, WY * 2, (WX + WW) * 2, (WY + WH) * 2))).astype(np.float32) + 1; p0 = np.asarray(Image.open(f"build/relief_src/{M}_m.jpg").convert("L").crop((WX * 2, WY * 2, (WX + WW) * 2, (WY + WH) * 2))).astype(np.float32) + 1
    pt = cv2.GaussianBlur(np.log(pr / p0), (0, 0), 1.6); mt = np.clip((rel - 60) / 420, 0, 1); lg = np.clip(sh * 1.1, -.62, .30) + np.clip(pt, -1, .5) * (.18 + .34 * mt)
    lg = np.clip(lg, -.56, .26); up = lambda a: cv2.resize(a, (PW, PH), interpolation=cv2.INTER_CUBIC)
    mt = up(np.clip(mt + kmw * np.clip(loc / 60, 0, 1) * .8, 0, 1)); over(img, (206, 188, 144), mt * .55)                        # high ground turns from green to a warm stone wash
    lg = up(lg); dk = np.clip(-lg, 0, 1); lt = np.clip(lg, 0, 1)
    img *= np.exp(-dk[..., None] * np.array([1.02, 1.1, 1.18], np.float32)); img += (np.array([252, 242, 210], np.float32) - img) * np.clip(lt * 2.4, 0, .8)[..., None]
    del pr, p0, pt, rel, loc, sh, lg, e
    water = np.asarray(crop(Image.open(f"kit/data/masks_{M}/rivers_w.png").convert("L"))).astype(np.float32) / 255; water = cv2.GaussianBlur(water, (0, 0), 1.2)
    # ---- 3. our painted woods, as a green print (the ink of the make_w glyphs over its own ground)
    w = np.asarray(crop(Image.open(f"{PRINT_B}/carolinas_B_w.jpg").convert("L"))).astype(np.float32); g = np.median(w[::7, ::7]); d = np.clip((g * .80 - w) / (g * .52), 0, 1) ** .9
    nw = cv2.dilate((water > .2).astype(np.uint8), np.ones((9, 9), np.uint8)); d *= 1 - cv2.GaussianBlur(nw.astype(np.float32), (0, 0), 1.5)
    can = cv2.GaussianBlur(cv2.morphologyEx((d > .28).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)).astype(np.float32), (0, 0), 2)
    over(img, (134, 146, 88), can * .62); over(img, (54, 62, 34), np.clip(d - .28, 0, 1) * 1.05); del w, d
    # ---- 4. water: carved blue with an engraver's shore line; the sea with water lines
    W8 = (water > .5).astype(np.uint8); dt = cv2.distanceTransform(W8, cv2.DIST_L2, 5); dl = cv2.distanceTransform(1 - W8, cv2.DIST_L2, 5)
    over(img, (92, 132, 150), water * .95); sea = np.clip((dt - 16) / 20, 0, 1); over(img, (158, 184, 186), sea * .75)
    for i, r in enumerate((26, 46, 70, 98, 130)): over(img, (74, 108, 122), np.exp(-((dt - r) / 2.0) ** 2) * (.55 - .09 * i))
    sh_ = np.exp(-(dl / 2.0) ** 2) * (1 - water); over(img, (38, 60, 72), np.clip(sh_ * .85, 0, 1)); over(img, (250, 240, 208), np.exp(-((np.roll(dl, (-3, -3), (0, 1)) - 6) / 3) ** 2) * .22)
    # ---- 5. the colony lines (hand-coloured wash + dash-dot)
    def cut(pts, name=None):
        p = smooth([P(ll2px(M, *q)) for q in pts], 5); return p[(p[:, 0] > -200) & (p[:, 0] < PW + 200) & (p[:, 1] > -200) & (p[:, 1] < PH + 200)]
    B1, B2 = cut(G["lines"]["ca/nc_sc_line"]["ll"]), cut([q for q in G["lines"]["ca/nc_va_line"]["ll"]])
    for p in (B1, B2):
        over(img, (196, 104, 70), mask(lambda d_: d_.line([tuple(q) for q in p], fill=255, width=26, joint="curve"), 5) * .30 * (1 - water))
        dd = np.arange(len(p)) * 3.0
        def dash(d_):
            t = 0
            while t < dd[-1]:
                i, j = int(t / 3), int((t + 46) / 3); d_.line([tuple(q) for q in p[i:j + 1]] or [(0, 0)] * 2, fill=255, width=9)
                k_ = int((t + 68) / 3)
                if k_ < len(p): x, y = p[k_]; d_.ellipse((x - 5.5, y - 5.5, x + 5.5, y + 5.5), fill=255)
                t += 92
        over(img, INK, mask(dash, .7) * .88 * (1 - water))
    # ---- 6. roads: hand-pressed double ruts on a dusty bed; the Overmountain men's march = the same trace with a red dash
    R = {k: v for k, v in json.load(open("research/ROADS_carolinas_B.json")).items() if k[0] != "_"}; ruts, beds, ovt = [], [], []
    for i, (k, v) in enumerate(R.items()):
        p = smooth([P(q) for q in v["map_px"]], 16 if "ovt" not in k else 7); s = np.arange(len(p)) * 3.0; r = np.random.default_rng(i); ph = r.uniform(0, 6.28, 6); n = normals(p); tp = np.minimum(1, np.minimum(s, s[::-1]) / 60)
        p = p + n * (tp * (5 * np.sin(s / 150 + ph[0]) + 2.2 * np.sin(s / 52 + ph[1])))[:, None]; n = normals(p); beds.append(p)
        if "ovt" in k: ovt.append(p); continue
        for sd in (-1, 1): ruts.append(p + n * (sd * 5.6 * (1 + .22 * np.sin(s / 95 + ph[2 + sd])) + 1.0 * np.sin(s / 40 + ph[4]))[:, None])
    dry = 1 - np.clip(cv2.GaussianBlur((cv2.dilate(W8, np.ones((7, 7), np.uint8))).astype(np.float32), (0, 0), 1), 0, 1)
    ln = lambda ps, w_: (lambda d_: [d_.line([tuple(q) for q in p], fill=255, width=w_, joint="curve") for p in ps])
    over(img, (238, 220, 170), mask(ln(beds, 25), 2.5) * .80 * dry); over(img, (96, 62, 34), mask(ln(ruts, 5), .7) * .92 * dry)
    def rd(d_):
        for p in ovt:
            for i in range(0, len(p) - 4, 15): d_.line([tuple(q) for q in p[i:i + 10]], fill=255, width=11, joint="curve")
    over(img, (150, 44, 28), mask(rd, .7) * .92 * dry)
    # ---- 7. paper: laid grain + fibres, seen most in the open
    gr = fbm(1.1) * 2.6 + fbm(3.2) * 1.9 + fbm(9) * 1.3; yl = np.arange(PH, dtype=np.float32); gr += (np.sin(yl * 2 * np.pi / 9.0) * .9)[:, None] + (np.sin(np.arange(PW) * 2 * np.pi / 260.0) ** 40 * -1.6)[None]
    fib = mask(lambda d_: [d_.arc((x, y, x + a, y + b), s0, s0 + 70, fill=255, width=2) for x, y, a, b, s0 in zip(rng.uniform(0, PW, 1500), rng.uniform(0, PH, 1500), rng.uniform(20, 90, 1500), rng.uniform(20, 90, 1500), rng.uniform(0, 360, 1500))], .8)
    img += (gr - fib * 7)[..., None] * np.array([1, .98, .88], np.float32)
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert("RGBA"); del img
    im.convert("RGB").save(f"{PRINT_B}/carolinas_B_base.jpg", quality=93)      # no symbols, no names: what the closer views are lettered on
    im = letter(im)
    # ---- 10. furniture inside the neatline
    d = ImageDraw.Draw(im); C = (238, 228, 196)
    bx = (3905, 2760, 5215, 3865); sh = Image.new("L", im.size, 0); ImageDraw.Draw(sh).rectangle((bx[0] + 12, bx[1] + 14, bx[2] + 12, bx[3] + 14), fill=90); im.paste((70, 56, 34), (0, 0), sh.filter(ImageFilter.GaussianBlur(9)))
    pan = Image.new("RGB", (bx[2] - bx[0], bx[3] - bx[1]), C); a = np.asarray(pan).astype(np.float32) + (gr[bx[1]:bx[3], bx[0]:bx[2]] * 1.1)[..., None]; im.paste(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), bx[:2])
    d.rectangle(bx, outline=INK, width=9); d.rectangle((bx[0] + 18, bx[1] + 18, bx[2] - 18, bx[3] - 18), outline=INK, width=3)
    for x, y in ((bx[0] + 18, bx[1] + 18), (bx[2] - 18, bx[1] + 18), (bx[0] + 18, bx[3] - 18), (bx[2] - 18, bx[3] - 18)): d.ellipse((x - 20, y - 20, x + 20, y + 20), fill=C, outline=INK, width=5); d.ellipse((x - 6, y - 6, x + 6, y + 6), fill=INK)
    cx = (bx[0] + bx[2]) / 2; f = F(SERIF, 128); w_ = sum(f.getlength(c) for c in "THE CAROLINAS") + 12 * 9; X = cx - w_ / 2
    for c in "THE CAROLINAS": d.text((X, bx[1] + 145), c, font=f, fill=INK, anchor="lm"); X += f.getlength(c) + 9
    d.text((cx, bx[1] + 275), "1780", font=F(SERIF, 96), fill=(140, 44, 28), anchor="mm")
    for s in (-1, 1): d.line((cx + s * 190, bx[1] + 275, cx + s * 520, bx[1] + 275), fill=INK, width=4); q = cx + s * 190; d.polygon([(q - 14, bx[1] + 275), (q, bx[1] + 261), (q + 14, bx[1] + 275), (q, bx[1] + 289)], fill=INK)
    KF = F(REG, 68); items = [("town", "Town"), ("fort", "Fort"), ("ford", "Ford"), ("home", "Homestead"), ("road", "Road"), ("ovt", "Overmountain men"), ("line", "Colony line"), ("gap", "Mountain gap")]
    for i, (k, t) in enumerate(items):
        x, y = bx[0] + (140 if i % 2 == 0 else 655), bx[1] + 415 + (i // 2) * 122
        if k in ("town", "fort", "ford", "home", "gap"): mark(im, x, y, k, 24)
        elif k == "road":
            d.line((x - 85, y, x + 85, y), fill=(230, 212, 164), width=24)
            for o in (-7, 7): d.line((x - 85, y + o, x + 85, y + o), fill=(96, 62, 34), width=5)
        elif k == "ovt": [d.line((x - 85 + j * 46, y, x - 55 + j * 46, y), fill=(150, 44, 28), width=11) for j in range(4)]
        else: d.line((x - 85, y, x - 35, y), fill=INK, width=9); d.ellipse((x - 16, y - 6, x - 4, y + 6), fill=INK); d.line((x + 15, y, x + 65, y), fill=INK, width=9); d.ellipse((x + 80, y - 6, x + 92, y + 6), fill=INK)
        d.text((x + 112, y), t, font=KF if t != "Overmountain men" else F(REG, 68), fill=INK, anchor="lm")
    mi = 1.609344 * 1000 / 249.69 * Z; LL = 50 * mi; x0, y0 = cx - LL / 2, bx[3] - 135; n = 5
    for i in range(n): d.rectangle((x0 + i * LL / n, y0, x0 + (i + 1) * LL / n, y0 + 24), fill=INK if i % 2 == 0 else C, outline=INK, width=4)
    for i, t in ((0, "0"), (1, "10"), (3, "30"), (5, "50 miles")): d.text((x0 + i * LL / n, y0 + 66), t, font=F(REG, 62), fill=INK, anchor="mm")
    cx, cy = P((2165, 640)); r = 215                       # compass rose
    for q, w_ in ((r, 5), (r * .93, 3), (r * .55, 3)): d.ellipse((cx - q, cy - q, cx + q, cy + q), outline=INK, width=w_)
    for k in list(range(1, 16, 2)) + list(range(2, 16, 4)) + list(range(0, 16, 4)):
        a = math.radians(k * 22.5 - 90); q = r * (1.18 if k % 4 == 0 else .9 if k % 2 == 0 else .55); w_ = q * (.12 if k % 4 == 0 else .13); tip = (cx + q * math.cos(a), cy + q * math.sin(a))
        for s in (-1, 1): e_ = (cx + w_ * math.cos(a + s * math.pi / 4) * 1.25, cy + w_ * math.sin(a + s * math.pi / 4) * 1.25); d.polygon([(cx, cy), e_, tip], fill=INK if s > 0 else C, outline=INK, width=3)
    d.text((cx, cy - r * 1.18 - 62), "N", font=F(SERIF, 96), fill=INK, anchor="mm")
    # neatline: paper margin, thin line, graduated band (10 minutes of arc), thick line
    m0, m1, m2 = 96, 132, 146; o = Image.new("L", im.size, 255); ImageDraw.Draw(o).rectangle((m0, m0, PW - m0, PH - m0), fill=0)
    a = np.empty((PH, PW, 3), np.float32); a[:] = PAPER; a += (gr * 1.1)[..., None]; im.paste(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), (0, 0), o); del a
    o = Image.new("L", im.size, 0); dd = ImageDraw.Draw(o); dd.rectangle((m0, m0, PW - m0, PH - m0), fill=235); dd.rectangle((m1, m1, PW - m1, PH - m1), fill=0); im.paste(C, (0, 0), o); d = ImageDraw.Draw(im)
    lon = lambda x: px2ll(M, WX + x / Z, 800)[1]; X_ = lambda l: (ll2px(M, 35, l)[0] - WX) * Z; Y_ = lambda l: (ll2px(M, l, -81)[1] - WY) * Z
    for i in range(-86 * 6, -76 * 6):
        x, x2 = X_(i / 6), X_((i + 1) / 6); x, x2 = max(x, m1), min(x2, PW - m1)
        if x2 > x and i % 2 == 0: d.rectangle((x, m0, x2, m1), fill=INK); d.rectangle((x, PH - m1, x2, PH - m0), fill=INK)
    for i in range(33 * 6, 38 * 6):
        y, y2 = Y_((i + 1) / 6), Y_(i / 6); y, y2 = max(y, m1), min(y2, PH - m1)
        if y2 > y and i % 2 == 0: d.rectangle((m0, y, m1, y2), fill=INK); d.rectangle((PW - m1, y, PW - m0, y2), fill=INK)
    d.rectangle((m0, m0, PW - m0, PH - m0), outline=INK, width=8); d.rectangle((m1, m1, PW - m1, PH - m1), outline=INK, width=4); d.rectangle((m2, m2, PW - m2, PH - m2), outline=INK, width=3)
    nf = F(REG, 50)
    for l in range(-86, -76):
        x = X_(l)
        if m1 + 60 < x < PW - m1 - 60: [d.text((x, y), f"{-l}°", font=nf, fill=INK, anchor="mm") for y in (54, PH - 54)]
    for l in range(33, 38):
        y = Y_(l)
        if m1 + 60 < y < PH - m1 - 60: [d.text((x, y), f"{l}°", font=nf, fill=INK, anchor="mm") for x in (50, PW - 48)]
    # ---- 11. folds
    a = np.asarray(im.convert("RGB")).astype(np.float32)
    for ax, c in ((1, 2690), (0, 2030)):
        t = np.arange(a.shape[ax], dtype=np.float32) - c; v = -11 * np.exp(-(t / 3) ** 2) + 9 * np.exp(-((t + 10) / 7) ** 2) - 6 * np.exp(-((t - 26) / 26) ** 2) + 3 * np.exp(-((t + 40) / 34) ** 2); wn = 1 + .35 * fbm(90)[:, 0 if ax else 0][:1]; a += (v[None, :, None] if ax else v[:, None, None]) * float(wn[0])
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(f"{OUT}/print_carolinas_B.jpg", quality=88); print("B", a.mean((0, 1)))

def places():
    N = dict(kings_mountain="Kings Mountain", gilbert_town="Gilbert Town", biggerstaffs="Biggerstaff's", charlotte="Charlotte", cowpens="The Cowpens", sycamore_shoals="Sycamore Shoals", yellow_mountain_gap="Yellow Mountain Gap", quaker_meadows="Quaker Meadows", bethabara="Bethabara", salem="Salem",
             salisbury="Salisbury", hillsborough="Hillsborough", camden="Camden", winnsboro="Winnsboro", ninety_six="Ninety Six", waxhaws="The Waxhaws", cherokee_ford="Cherokee Ford", jonesborough="Jonesborough")
    o = {}
    for k, n in N.items():
        g = next((GP[a + k] for a in ("kmw/", "ca/", "ea/") if a + k in GP), None); m_ = ll2px(M, *(g["ll"] if g else (35.6674, -80.4699))); q = P(m_)
        o[k] = dict(name=n, map_px=[round(v, 1) for v in m_], print_px=[round(v) for v in q], printed=k not in ("kings_mountain", "biggerstaffs", "cherokee_ford"))
    json.dump(dict(prints=["print_carolinas_A.jpg", "print_carolinas_B.jpg"], size=[PW, PH], window_map_px=dict(x=WX, y=WY, w=WW, h=WH), formula=f"print_x = (map_x - {WX}) * {Z}; print_y = (map_y - {WY}) * {Z}   (map px = the 2880 x 1620 `carolinas` map, kit/PLACES.md)",
        note="print_px = the true spot of the place (not the middle of its name). printed = false: the place has no printed name (it lands on its spoken word); Biggerstaff's has a homestead mark. B: the live map ends at the neatline, 146 px inside the edge.", places=o), open(f"{OUT}/places.json", "w"), indent=1)
def sheet(cap):
    BX = (900, 545, 640); D = "/tmp/claude-0/s/847052914152/scratchpad"; A, B = Image.open(f"{OUT}/print_carolinas_A.jpg"), Image.open(f"{OUT}/print_carolinas_B.jpg")
    close_view(BX, [("charlotte", "Charlotte", "l", 86, 2, 46), ("gilbert_town", "Gilbert Town", "l", 68, -8, 38), ("quaker_meadows", "Quaker Meadows", "l", 46, 30, 34), ("cowpens", "The Cowpens", "l", 30, 46, 34)], f"{PRINT_B}/close_B.jpg",
               [("broad_c", "Broad River", 35.13, 35.33, -82.0, -81.55, -30, None), ("catawba_c", "Catawba River", 35.68, 35.90, -81.6, -81.12, 36, None)])
    q = [(BX[0] - WX) * Z, (BX[1] - WY) * Z]; # A near = a still of the film's own desk proof (its names and towns ease down with the camera)
    ca = Image.open("build/sheets/sheets_proof.jpg").crop((2, 718, 1142, 1358)); cb = Image.open(f"{PRINT_B}/close_B.jpg")
    S = Image.new("RGB", (3880, 3560), (24, 22, 20)); d = ImageDraw.Draw(S); f = F(SERIF, 50)
    for i, (im, c, t) in enumerate(((A, ca, "A  the sheet as it is now"), (B, cb, "B  printed map"))):
        x = 20 + i * 1930; d.text((x, 40), t + ", whole view", font=f, fill=(240, 230, 205), anchor="lm"); S.paste(im.resize((1910, 1432), L), (x, 75)); d.text((x, 1545), f"{t[0]}  closer view" + ("; secondary names small, as the film would draw them live" if i else " (still from the film's desk proof)"), font=f, fill=(240, 230, 205), anchor="lm"); S.paste(c.resize((1910, 1074), L), (x, 1580))
        d.text((x, 2692), f"{t[0]}  phone size (640 px wide): whole view, closer view", font=f, fill=(240, 230, 205), anchor="lm"); S.paste(im.resize((640, 480), L), (x, 2730)); S.paste(c.resize((640, 360), L), (x + 660, 2730))
        w = im.resize((960, 720), L); a = np.asarray(w).astype(np.float32); yy, xx = np.mgrid[0:720, 0:960]; v = np.clip(1.12 - (np.hypot((xx - 250) / 960, (yy - 160) / 720)) ** 1.25 * .85, .22, 1.1)[..., None]; a = a * v * np.array([1.06, .93, .72]); lamp = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((400, 300), L); S.paste(lamp, (x + 1320, 2730)); d.text((x + 1320, 3056), "simulated lamp", font=F(REG, 34), fill=(200, 190, 165), anchor="lm")
    for i, t in enumerate(cap.split("|")): d.text((20, 3290 + i * 62), t.strip(), font=F(REG, 44), fill=(225, 212, 180), anchor="lm")
    S.save("build/sheets/map_style_AB.jpg", quality=88); print("sheet", S.size)
if __name__ == "__main__":
    W_ = sys.argv[1:] or ["A", "B"]; places()
    if "A" in W_: make_A()
    if "B" in W_: make_B()
    if "SHEET" in W_: sheet("B: 8 names on the whole sheet + 3 quiet river names. Kings Mountain and Biggerstaff's stay unprinted (they land on their spoken word). | Roads traced from Mouzon's map of 1775 and the National Park Service trail route; between the towns a road can be several km off. | PROVISIONAL: road traces and relief still to be checked in stage 2; the lamp view is simulated.")
