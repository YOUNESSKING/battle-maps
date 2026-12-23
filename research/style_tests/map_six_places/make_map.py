"""THE CAROLINAS, SIX PLACES: a look test for the film's home map (owner + two critics, 23 Dec 2026). A PICTURE ONLY: no film,
kit or pipeline file uses it. Scored 9/10 by both critics in round 6 (README.md has every round).
What it draws on our own painted base (print_base.jpg): six named places, four painted towns by plan, one sourced rut-road
network (Mouzon 1775), the riflemen's march as a dotted route (NPS historic trail), the whole North/South Carolina line on
the base's own dash rhythm, fords on the three big rivers, a small painted ridge for the Kings Mountain range, a key plate.
Everything PAINTED on the map is one size in every view, so nothing pops on a push-in; only the overlays (ring, names) follow
the view.
usage: make_map.py DIR OUT.jpg K [LABEL_FACTOR] [--debug] [--no-ridge]     (K = 2.1 whole view, 0.69 closer view;
       the closer view is the window 2700 x 1519 centred on print (2050, 1900), scaled to 1920 x 1080; LABEL_FACTOR 1.25 there)"""
import json, sys, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
M = sys.argv[1]; out = sys.argv[2]; k = float(sys.argv[3]); LF = float(sys.argv[4]) if len(sys.argv) > 4 and not sys.argv[4].startswith("-") else 1.0
DEBUG = "--debug" in sys.argv
RW = 46.0; DOT_R = 13.0; TS = 0.56; BW = 10                      # painted on the map: one size for every view
BORDER_RGB = (206, 190, 150); BORDER_A = 0.72
R_ = "/home/user/battle-maps"; FONT = f"{R_}/buford/kit/fonts/eb-garamond-latin-600-normal.ttf"
import os
if not os.path.exists(f"{M}/cinzel700.ttf"):                      # the key's title face: made from the kit's woff2 on first run (not committed)
    from fontTools.ttLib import TTFont
    _f = TTFont(f"{R_}/buford/kit/fonts/cinzel-latin-700-normal.woff2"); _f.flavor = None; _f.save(f"{M}/cinzel700.ttf")
P = json.load(open(f"{M}/places.json"))["places"]; RD = json.load(open(f"{M}/roads.json"))
INK = (43, 33, 24, 255); CREAM = (239, 227, 200, 255)
def tp(p): return ((p[0] - 560.1) * 3.0, (p[1] - 135.07) * 3.0)
def chaikin(pts, n=3):
    for _ in range(n):
        q = [pts[0]]
        for a, b in zip(pts, pts[1:]): q += [(0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]), (0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1])]
        pts = q + [pts[-1]]
    return pts
def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1e-9; dm, im = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs((b[0] - a[0]) * (a[1] - pts[i][1]) - (a[0] - pts[i][0]) * (b[1] - a[1])) / L
        if d > dm: dm, im = d, i
    if dm <= eps: return [a, b]
    return rdp(pts[:im + 1], eps)[:-1] + rdp(pts[im:], eps)
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
AREA = cv2.CC_STAT_AREA
base = Image.open(f"{M}/print_base.jpg").convert("RGB"); W = base.width; H = int(base.height * 0.848); base = base.crop((0, 0, W, H))
b = np.asarray(base).astype(np.float32); mx = b.max(2); b_orig = b.copy()
Rk = 20 + 29.5 * k; ow = max(3, int(Rk * 0.11)); KMP = P["kings_mountain"]["print_px"]            # the ring (an overlay; follows the view)
# ---------------- what is ground and what is not
river = (b[..., 2] > b[..., 0] + 8).astype(np.uint8)                                             # real blue water
water = (river > 0) | ((b[..., 2] > 0.78 * (b[..., 0] + b[..., 1]) / 2) & (mx > 55) & (mx < 150))   # + thin streams
protect = cv2.dilate(water.astype(np.uint8), E(6))                                               # never erased
ink = (mx < 58).astype(np.uint8)
tree = cv2.dilate(cv2.morphologyEx(ink, cv2.MORPH_CLOSE, E(11)), E(3)); tree1 = tree.copy()
feat = cv2.dilate(((tree > 0) | water | (mx > 160)).astype(np.uint8), E(5))
# ---------------- synthetic ground: the slow colour of the real ground + grain borrowed from a clean patch
sc = 4; ws = cv2.resize(1.0 - feat.astype(np.float32), (W // sc, H // sc), interpolation=cv2.INTER_AREA); bs = cv2.resize(b * (1.0 - feat[..., None]), (W // sc, H // sc), interpolation=cv2.INTER_AREA)
def nconv(sig):
    den = cv2.GaussianBlur(ws, (0, 0), sig); return cv2.GaussianBlur(bs, (0, 0), sig) / np.maximum(den, 1e-3)[..., None], den
L1, d1 = nconv(10); L2, d2 = nconv(45); a = np.clip(d1 / 0.3, 0, 1)[..., None]
low = cv2.resize(L1 * a + L2 * (1 - a), (W, H), interpolation=cv2.INTER_CUBIC); lowV = low.max(2)
hp = b - cv2.GaussianBlur(b, (0, 0), 18); S = 320; ii = cv2.integral(feat); best = None
for y in range(1300, H - S - 40, 40):
    for x in range(2300, W - S - 40, 40):
        if ii[y + S, x + S] - ii[y, x + S] - ii[y + S, x] + ii[y, x] == 0:
            v = float(np.abs(hp[y:y + S, x:x + S]).max())
            if best is None or v < best[0]: best = (v, x, y)
_, gx, gy = best; p = hp[gy:gy + S, gx:gx + S]; t2 = np.concatenate([p, p[::-1]], 0); t2 = np.concatenate([t2, t2[:, ::-1]], 1)
grain = np.tile(t2, (H // (2 * S) + 1, W // (2 * S) + 1, 1))[:H, :W]; GROUND = np.clip(low + grain, 0, 255)
dark = (((lowV - mx) > 20) & (cv2.dilate(water.astype(np.uint8), E(7)) == 0)).astype(np.uint8)   # second pass: also the shadow strokes
body = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, E(11)); tree = cv2.dilate(body, E(3))
def erase(m):
    global b
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2.2)[..., None]; b = b * (1 - m) + GROUND * m
def band(lines, width, smooth=True):
    im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im); width = max(1, int(round(width)))
    for pts in lines:
        d.line(pts, fill=255, width=width, joint="curve")
        for q in (pts[0], pts[-1]): d.ellipse((q[0] - width / 2, q[1] - width / 2, q[0] + width / 2, q[1] + width / 2), fill=255)
    if smooth: im = im.filter(ImageFilter.GaussianBlur(max(0.6, width * 0.18))).point(lambda v: 255 if v > 120 else 0)
    return (np.asarray(im) > 0).astype(np.uint8)
def clear(corr, reach=0):
    """what to erase for a corridor: the corridor itself (a lane through any wood); with `reach`, also every tree part that
    touches it within `reach` px; then the small cut-off pieces left beside it. Water is never erased."""
    er = corr > 0
    if reach:
        near = (cv2.distanceTransform(1 - corr, cv2.DIST_L2, 3) < reach).astype(np.uint8); n, lab = cv2.connectedComponents(tree & near)
        er = er | (cv2.dilate(np.isin(lab, np.unique(lab[(corr > 0) & (lab > 0)])).astype(np.uint8), E(6)) > 0)
    rest = (tree > 0) & ~er; n, lab, st, _ = cv2.connectedComponentsWithStats(rest.astype(np.uint8))
    touch = np.unique(lab[(cv2.dilate(er.astype(np.uint8), E(4)) > 0) & rest]); frag = [i for i in touch if i and st[i, AREA] < 2600]
    er = er | (cv2.dilate(np.isin(lab, frag).astype(np.uint8), E(5)) > 0)
    return er & (protect == 0)
# ---------------- roads: one sourced network (Mouzon 1775), nothing bent
def cut_at(line, pt):
    i = min(range(len(line)), key=lambda j: math.hypot(line[j][0] - pt[0], line[j][1] - pt[1])); return line[:i + 1]
beth = RD["wagon_road_bethabara"]["map_px"]
road_lines = [RD["salisbury_charlotte"]["map_px"], cut_at(RD["wagon_road_salem_salisbury"]["map_px"], beth[0]), beth, RD["trading_path_hillsborough"]["map_px"],
              RD["king_mountain_gilbert_town"]["map_px"][::-1] + RD["salisbury_catawba_king_mountain"]["map_px"][::-1][1:]]
road_pts = [chaikin([tp(q) for q in ln]) for ln in road_lines]; road = band(road_pts, RW); lane = cv2.dilate(road, E(8))
# ---------------- water crossings. In 1780 the big rivers were forded (Sherrill's Ford on the Catawba, the Trading Ford on the
# Yadkin; the South Fork likewise): there the road bed stops at each bank and the river runs through, with two stepping
# marks. A creek passes under the road and the road runs on plain. No bridges.
riv3 = cv2.dilate(cv2.morphologyEx(river, cv2.MORPH_OPEN, E(1)), E(3)); cross = []
for pts_ in road_pts:
    q = np.array(pts_); seg = np.hypot(*np.diff(q, axis=0).T); cum = np.concatenate([[0], np.cumsum(seg)]); ss_ = np.arange(0, cum[-1], 2.0); xs_ = np.interp(ss_, cum, q[:, 0]); ys_ = np.interp(ss_, cum, q[:, 1])
    on = riv3[np.clip(ys_.astype(int), 0, H - 1), np.clip(xs_.astype(int), 0, W - 1)] > 0; i = 0
    while i < len(ss_):
        if not on[i]: i += 1; continue
        j = i
        while j < len(ss_) and on[j]: j += 1
        sm = (ss_[i] + ss_[j - 1]) / 2; wid = ss_[j - 1] - ss_[i]; i = j
        if wid > 120: continue                                          # a road running along a river, not a crossing
        at = lambda s_, q=q, cum=cum: np.array([np.interp(s_, cum, q[:, 0]), np.interp(s_, cum, q[:, 1])]); t_ = at(sm + 4) - at(sm - 4); t_ /= np.hypot(*t_)
        if not any(np.hypot(*(at(sm) - c[1])) < 40 for c in cross): cross.append((wid, at(sm), t_))
FORDS = [(2430, 1503), (3051, 1396), (2254, 1945)]; fords = [c for c in cross if any(np.hypot(*(c[1] - np.array(f))) < 80 for f in FORDS)]; fz = np.zeros((H, W), np.uint8)
for wid, c0, t_ in fords: cv2.circle(fz, (int(c0[0]), int(c0[1])), int(wid / 2 + 34), 1, -1)
keep = 1 - cv2.GaussianBlur(((fz > 0) & (cv2.dilate(water.astype(np.uint8), E(2)) > 0)).astype(np.float32), (0, 0), 1.2)
print("crossings", len(cross), "fords", len(fords), [tuple(np.round(c[1]).astype(int)) for c in fords])
# ---------------- erase leftovers before anything is drawn; ink the edge where a wood was cut
ghost = [(2318, 2294), (2380, 2250), (2430, 2225), (2475, 2235), (2510, 2290), (2540, 2350), (2575, 2400), (2603, 2450), (2608, 2500), (2606, 2565), (2606, 2640)]
reed = np.zeros((H, W), np.uint8); reed[1395:1640, 1590:1940] = 1; reed = cv2.dilate((((lowV - mx) > 12) & (reed > 0)).astype(np.uint8), E(6)) > 0
er = clear(lane) | (reed & (protect == 0)); erase(er | ((road > 0) & (cv2.dilate(water.astype(np.uint8), E(3)) > 0) & (fz == 0)))
cut = (cv2.dilate(er.astype(np.uint8), E(2)) > 0) & ~er & (body > 0); cm = cv2.GaussianBlur(cut.astype(np.float32), (0, 0), 0.9)[..., None] * 0.85
b = b * (1 - cm) + np.array([40, 35, 20], np.float32) * cm
# ---------------- the Kings Mountain range: a small painted ridge in the manner of the base relief (hillshade, light from the
# north-west). The range runs north-east from the battle ridge for some 16 miles; the ring sits at its south-west end.
if "--no-ridge" not in sys.argv:
    ux_, uy_ = 0.64, -0.77; rl, rw_ = 340.0, 23.0; cx_, cy_ = KMP[0] + 100 * ux_, KMP[1] + 100 * uy_; Rr = 260; x0_, y0_ = int(cx_ - Rr), int(cy_ - Rr)
    yy_, xx_ = np.mgrid[0:2 * Rr, 0:2 * Rr].astype(np.float32); u_ = (xx_ - Rr) * ux_ + (yy_ - Rr) * uy_; v_ = -(xx_ - Rr) * uy_ + (yy_ - Rr) * ux_
    rg = np.random.default_rng(31); nn = lambda sg: (lambda z: (z - z.mean()) / z.std())(cv2.GaussianBlur(rg.random((2 * Rr, 2 * Rr)).astype(np.float32), (0, 0), sg))
    v2 = v_ + 9 * nn(26); env = np.clip(1 - (np.abs(u_) / (rl / 2)) ** 2.4, 0, 1) ** 0.9
    fl = np.exp(-(v2 / (rw_ * 2.4)) ** 2); hgt = env * (np.exp(-(v2 / rw_) ** 2) * (1 + 0.25 * nn(14)) + 0.34 * fl * np.clip(0.5 + 0.8 * nn(10), 0, 1.5) + 0.010 * nn(3.0) * fl)
    gy2, gx2 = np.gradient(cv2.GaussianBlur(hgt * 40.0, (0, 0), 1.6)); nz_ = 1 / np.sqrt(gx2 ** 2 + gy2 ** 2 + 1); shd_ = (-gx2 * -0.61 - gy2 * -0.61 + 0.5) * nz_ - 0.5
    lit = np.clip(shd_, 0, None); drk = np.clip(-shd_, 0, None); lit = np.clip(lit / 0.42, 0, 1)[..., None] * 0.36; drk = np.clip(drk / 0.55, 0, 1)[..., None] * 0.56
    reg = b[y0_:y0_ + 2 * Rr, x0_:x0_ + 2 * Rr]; reg = reg * (1 - drk) + np.array([34, 38, 24], np.float32) * drk; reg = reg * (1 - lit) + np.array([186, 180, 134], np.float32) * lit; b[y0_:y0_ + 2 * Rr, x0_:x0_ + 2 * Rr] = reg
# ---------------- the North/South Carolina line, whole. Its course is the film's own researched line (Census shared boundary,
# research/GEO.json on the film branch) put through the projection fitted from roads.json (residual under 0.1 map px). The base
# paints the same line as faint dashes in ONE rhythm along it (period 86.17 px, measured: the stretches west and east of the
# Catawba agree in phase to under 1 px), so every new dash sits exactly on a painted one: west line, the notch round the
# Catawba lands, the east-west line, the south-east diagonal. Along the Catawba the river is the line. Lighter dashes, broken
# at the ring, the diagonal a third weaker.
NC = np.array(json.load(open(f"{M}/ncsc_print.json"))); seg_ = np.hypot(*np.diff(NC, axis=0).T); cumN = np.concatenate([[0], np.cumsum(seg_)])
atN = lambda s_: (float(np.interp(s_, cumN, NC[:, 0])), float(np.interp(s_, cumN, NC[:, 1]))); s_riv = cumN[int(np.argmin(np.hypot(NC[:, 0] - 2318, NC[:, 1] - 2158)))]
open_ground = (tree1 == 0) & (protect == 0); dash = np.zeros((H, W), np.uint8); ring_gap = Rk + ow + 14 * max(1.0, k)
old = Image.new("L", (W, H), 0); ImageDraw.Draw(old).line([tuple(q) for q in NC], fill=255, width=18, joint="curve"); blw = Image.new("L", (W, H), 0); ble = Image.new("L", (W, H), 0)
sc_ = 28.5
while sc_ < cumN[-1] - 25:
    c_ = atN(sc_)
    if -40 < c_[0] < W + 40 and -40 < c_[1] < H + 40 and math.hypot(c_[0] - KMP[0], c_[1] - KMP[1]) > ring_gap + 25:
        ImageDraw.Draw(ble if sc_ < s_riv else blw).line([atN(sc_ + e) for e in np.linspace(-25, 25, 6)], fill=255, width=BW, joint="curve")
    sc_ += 86.17
erase((np.asarray(old) > 0) & open_ground)
og = cv2.GaussianBlur(open_ground.astype(np.float32), (0, 0), 1.5); wat = cv2.GaussianBlur((protect == 0).astype(np.float32), (0, 0), 1.5)
dm_ = (cv2.GaussianBlur((np.asarray(blw) > 0).astype(np.float32), (0, 0), 1.2) + 0.70 * cv2.GaussianBlur((np.asarray(ble) > 0).astype(np.float32), (0, 0), 1.2)) * (0.42 + 0.58 * og) * wat; dm_ = np.clip(dm_, 0, 1)[..., None]
sh_ = np.roll(dm_, (3, 2), (0, 1)) * 0.45; b = b * (1 - sh_) + np.array([30, 26, 16], np.float32) * sh_          # a hair of shadow so the light dash reads
b = b * (1 - dm_ * BORDER_A) + np.array(BORDER_RGB, np.float32) * dm_ * BORDER_A
# ---------------- rut roads: a light bed the ground shows through, two darker ruts, a soft edge; planks where they meet water
rng = np.random.default_rng(7); nz = cv2.GaussianBlur(rng.random((H // 2, W // 2)).astype(np.float32), (0, 0), 6); nz = cv2.resize((nz - nz.min()) / (nz.max() - nz.min()), (W, H))
fine = cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), 1.0); fine = (fine - fine.mean()) / fine.std()
soft = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
bed = soft(road, RW * 0.07); ruts = soft(band(road_pts, RW * 0.74) - band(road_pts, RW * 0.40), RW * 0.045); edge = soft(cv2.dilate(road, E(int(RW * 0.07))) - road, RW * 0.05)
ford = np.zeros((H, W), np.float32)
ab = (bed * keep * np.maximum(0.50 + 0.22 * nz, ford * 0.90))[..., None]; b = b * (1 - ab) + (np.array([166, 152, 108], np.float32) + fine[..., None] * 7) * ab
ar = (ruts * keep * (0.34 + 0.50 * nz) * (1 - ford * 0.6))[..., None]; b = b * (1 - ar) + np.array([82, 68, 42], np.float32) * ar
ae = (edge * keep * np.maximum(0.30, ford * 0.9))[..., None]; b = b * (1 - ae) + np.array([52, 44, 26], np.float32) * ae
base = Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).convert("RGBA")
# ---------------- the fords: two pale stepping marks in the water
dbr = ImageDraw.Draw(base)
for wid, c0, t_ in fords:
    for o in (-1, 1):
        q_ = c0 + t_ * o * max(wid * 0.2, 7); dbr.ellipse((q_[0] - 5, q_[1] - 4, q_[0] + 5, q_[1] + 4), fill=(198, 190, 160, 255), outline=(70, 60, 40, 255))
# ---------------- the riflemen's route (NPS historic trail, all four legs): smoothed, moved beside a river it follows
tr = RD["ovt_sycamore_shoals_quaker_meadows"]["map_px"]
for key in ("ovt_quaker_meadows_gilbert_town", "ovt_gilbert_town_cowpens", "ovt_cowpens_kings_mountain"): tr = tr + RD[key]["map_px"][1:]
tr = np.array(rdp([tp(q) for q in tr], 30), np.float64); seg = np.hypot(*np.diff(tr, axis=0).T); cum = np.concatenate([[0], np.cumsum(seg)]); ss = np.arange(0, cum[-1], 6.0)
pts = np.stack([np.interp(ss, cum, tr[:, 0]), np.interp(ss, cum, tr[:, 1])], 1)
def gsm(v, sig):
    r = int(sig * 3); kern = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); kern /= kern.sum(); pad = np.concatenate([2 * v[:1] - v[r:0:-1], v, 2 * v[-1:] - v[-2:-r - 2:-1]]); return np.stack([np.convolve(pad[:, j], kern, "valid") for j in range(v.shape[1])], 1)
pts = gsm(pts, 7.0)
big = cv2.morphologyEx(river, cv2.MORPH_OPEN, E(2)); dout = cv2.distanceTransform(1 - big, cv2.DIST_L2, 5); din = cv2.distanceTransform(big, cv2.DIST_L2, 5); sd = cv2.GaussianBlur(dout - din, (0, 0), 3)
gy_, gx_ = np.gradient(sd); D0 = DOT_R + 16; xi = np.clip(pts[:, 0].round().astype(int), 0, W - 1); yi = np.clip(pts[:, 1].round().astype(int), 0, H - 1)
tan = np.gradient(pts, axis=0); tan /= np.maximum(np.hypot(tan[:, 0], tan[:, 1]), 1e-9)[:, None]; nrm = np.stack([-tan[:, 1], tan[:, 0]], 1)
dd = sd[yi, xi]; lat = gx_[yi, xi] * nrm[:, 0] + gy_[yi, xi] * nrm[:, 1]; cpos = dd * np.sign(lat); near = dd < D0; shift = np.zeros(len(pts)); i = 0
while i < len(pts):
    if not near[i]: i += 1; continue
    j = i
    while j < len(pts) and near[j]: j += 1
    if j - i >= 9:                                      # it follows the river here (a crossing is shorter): keep to one bank
        m_ = np.sign(np.median(cpos[i:j])) or 1.0; shift[i:j] = m_ * D0 - cpos[i:j]
    i = j
shift = gsm(shift[:, None], 5.0)[:, 0]; pts = pts + nrm * shift[:, None]; pts = gsm(pts, 9.0)
sdr = cv2.GaussianBlur(cv2.distanceTransform(1 - road, cv2.DIST_L2, 5) - cv2.distanceTransform(road, cv2.DIST_L2, 5), (0, 0), 2); D1 = DOT_R + 7
for _ in range(4):
    xi = np.clip(pts[:, 0].round().astype(int), 0, W - 1); yi = np.clip(pts[:, 1].round().astype(int), 0, H - 1); tan = np.gradient(pts, axis=0); tan /= np.maximum(np.hypot(tan[:, 0], tan[:, 1]), 1e-9)[:, None]
    nw = np.stack([-tan[:, 1], tan[:, 0]], 1); nw *= np.where(nw[:, 0] > 0, -1.0, 1.0)[:, None]; sh2 = np.clip(D1 - sdr[yi, xi], 0, None); pts = pts + nw * gsm(sh2[:, None], 2.5)[:, 0][:, None]
pts = gsm(pts, 4.0)
dots = []; step = DOT_R * 3.3; acc = 0.0; on_road = cv2.dilate(road, E(int(DOT_R * 0.6)))
skip = [(KMP, Rk + ow + DOT_R * 1.6), (P["sycamore_shoals"]["print_px"], Rk * 0.46 + ow + DOT_R * 1.6)]
for a_, b_ in zip(pts, pts[1:]):
    L = math.hypot(b_[0] - a_[0], b_[1] - a_[1]); t = (step - acc) if acc else 0.0
    while t <= L:
        x = a_[0] + (b_[0] - a_[0]) * t / L; y = a_[1] + (b_[1] - a_[1]) * t / L; t += step
        if any(math.hypot(x - c[0], y - c[1]) < r for c, r in skip) or on_road[min(H - 1, int(y)), min(W - 1, int(x))]: continue
        dots.append((x, y))
    acc = (acc + L) % step
# ---------------- towns: the painted sprites, lifted out of the dark, feathered
art = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(art); half = {}; ta = Image.new("L", (W, H), 0)
for key in ("charlotte", "hillsborough", "bethabara", "gilbert_town"):
    t = np.asarray(Image.open(f"{M}/towns2/{key}.png").convert("RGBA")).astype(np.float32); hh, ww = t.shape[:2]
    rgb = np.clip(t[..., :3] * 1.30 + 10, 0, 255); al = t[..., 3] / 255.0; yy, xx = np.mgrid[0:hh, 0:ww]
    al = np.clip((al - 0.42) / 0.5, 0, 1) * np.clip(np.minimum.reduce([xx, yy, ww - 1 - xx, hh - 1 - yy]) / (0.09 * ww), 0, 1)
    ts_ = TS * (1.6 if key == "gilbert_town" else 1.0); t = Image.fromarray(np.dstack([rgb, al * 255]).astype(np.uint8), "RGBA"); t = t.resize((int(ww * ts_), int(hh * ts_)), Image.LANCZOS); x, y = P[key]["print_px"]
    art.alpha_composite(t, (int(x - t.width / 2), int(y - t.height / 2))); ta.paste(t.getchannel("A"), (int(x - t.width / 2), int(y - t.height / 2))); bb = t.getchannel("A").point(lambda v: 255 if v > 90 else 0).getbbox() or (0, 0, t.width, t.height)
    half[key] = (max(t.width / 2 - bb[0], bb[2] - t.width / 2), max(t.height / 2 - bb[1], bb[3] - t.height / 2))
tad = cv2.dilate(np.asarray(ta), E(int(DOT_R))); dtb = ImageDraw.Draw(base)                      # dots lie on the map under the towns; none is left half covered
for x, y in dots:
    if tad[min(H - 1, int(y)), min(W - 1, int(x))] < 30: dtb.ellipse((x - DOT_R, y - DOT_R, x + DOT_R, y + DOT_R), fill=(216, 185, 131, 255), outline=(60, 46, 28, 255), width=max(1, int(DOT_R * 0.28)))
# ---------------- markers (overlays): one family (cream centre, ink outline), a soft shadow
x, y = KMP; shd = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dsd = ImageDraw.Draw(shd)
dsd.ellipse((x - Rk - ow + Rk * 0.10, y - Rk - ow + Rk * 0.16, x + Rk + ow + Rk * 0.10, y + Rk + ow + Rk * 0.16), fill=(14, 12, 6, 150))
d.ellipse((x - Rk - ow, y - Rk - ow, x + Rk + ow, y + Rk + ow), fill=INK); d.ellipse((x - Rk, y - Rk, x + Rk, y + Rk), fill=(212, 71, 47, 255))
d.ellipse((x - Rk * 0.62, y - Rk * 0.62, x + Rk * 0.62, y + Rk * 0.62), fill=(246, 238, 218, 255)); d.ellipse((x - Rk * 0.26, y - Rk * 0.26, x + Rk * 0.26, y + Rk * 0.26), fill=(212, 71, 47, 255))
half["kings_mountain"] = (Rk + ow, Rk + ow)
x, y = P["sycamore_shoals"]["print_px"]; r = Rk * 0.46
dsd.ellipse((x - r - ow + r * 0.12, y - r - ow + r * 0.2, x + r + ow + r * 0.12, y + r + ow + r * 0.2), fill=(14, 12, 6, 150))
d.ellipse((x - r - ow, y - r - ow, x + r + ow, y + r + ow), fill=INK); d.ellipse((x - r, y - r, x + r, y + r), fill=(246, 238, 218, 255)); half["sycamore_shoals"] = (r + ow, r + ow)
base.alpha_composite(shd.filter(ImageFilter.GaussianBlur(Rk * 0.10)))
# ---------------- lettering: one colour, a tight dark halo, sizes by rank
LAB = [("kings_mountain", "Kings Mountain", "b", 1.30), ("charlotte", "Charlotte", "r", 1.0), ("hillsborough", "Hillsborough", "b", 1.0),
       ("bethabara", "Bethabara", "t", 1.0), ("gilbert_town", "Gilbert Town", "l", 0.9), ("sycamore_shoals", "Sycamore Shoals", "r", 0.9)]
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sh)
for key, name, side, f in LAB:
    x, y = P[key]["print_px"]; size = int(98 * k * f * LF); font = ImageFont.truetype(FONT, size); w = d.textlength(name, font=font); hx, hy = half[key]; gap = 10 * k
    if side == "r": tx, ty = x + hx + gap, y - size * 0.62
    elif side == "l": tx, ty = x - hx - gap - w, y - size * 0.62
    elif side == "t": tx, ty = x - w / 2, y - hy - gap * 0.4 - size * 1.2
    else: tx, ty = x - w / 2, y + hy + gap * 0.2
    ds.text((tx + size * 0.02, ty + size * 0.035), name, font=font, fill=(0, 0, 0, 200), stroke_width=max(2, int(size * 0.05)), stroke_fill=(0, 0, 0, 200))
    d.text((tx, ty), name, font=font, fill=CREAM, stroke_width=max(1, int(size * 0.022)), stroke_fill=(26, 24, 16, 150))
# ---------------- the key, printed in the empty bottom-left corner (one size in every view): title, what the three line
# kinds are, the scale (12 print px per km on this sheet). Plate style of the channel: warm charcoal, gold hairline, ivory type.
kx, ky, kw, kh = 110, 2806, 1640, 556; GOLD = (188, 154, 92, 255); IV = (239, 227, 200, 255)
ksh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(ksh).rectangle((kx + 10, ky + 14, kx + kw + 10, ky + kh + 14), fill=(0, 0, 0, 150)); base.alpha_composite(ksh.filter(ImageFilter.GaussianBlur(12)))
d.rectangle((kx, ky, kx + kw, ky + kh), fill=(30, 26, 22, 240)); d.rectangle((kx + 12, ky + 12, kx + kw - 12, ky + kh - 12), outline=GOLD, width=3); d.rectangle((kx, ky, kx + 14, ky + kh), fill=GOLD)
ft = ImageFont.truetype(f"{M}/cinzel700.ttf", 108); fr = ImageFont.truetype(FONT, 100); px0 = kx + 66; sw_w = 230; gap_ = 40
d.text((px0, ky + 34), "THE CAROLINAS, 1780", font=ft, fill=IV); d.line([(px0, ky + 172), (kx + kw - 54, ky + 172)], fill=GOLD, width=3)
for i, (kind, text) in enumerate((("march", "The riflemen's march"), ("line", "North / South Carolina line"), ("scale", "25 miles"))):
    cy_ = ky + 252 + i * 114
    if kind == "march": [d.ellipse((px0 + 14 + j * 43 - DOT_R, cy_ - DOT_R, px0 + 14 + j * 43 + DOT_R, cy_ + DOT_R), fill=(216, 185, 131, 255), outline=(60, 46, 28, 255), width=3) for j in range(5)]
    elif kind == "line": [d.line([(px0 + j * 86.4, cy_), (px0 + j * 86.4 + 50, cy_)], fill=BORDER_RGB + (255,), width=BW) for j in range(3)]
    else:
        bar = 40.2336 * 12; d.line([(px0, cy_ + 8), (px0 + bar, cy_ + 8)], fill=IV, width=6); [d.line([(xx, cy_ - 14), (xx, cy_ + 11)], fill=IV, width=6) for xx in (px0, px0 + bar)]
    d.text(((px0 + sw_w + gap_) if kind != "scale" else (px0 + 40.2336 * 12 + 34), cy_ - 68), text, font=fr, fill=IV)
base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(max(2, 4 * k)))); base.alpha_composite(art)
base.convert("RGB").save(out, quality=92); print(out, base.size, "grain patch at", (gx, gy), "dash px", int(dash.sum()))
if DEBUG:
    dbg = np.asarray(base.convert("RGB")).copy(); dbg[dash > 0] = (255, 0, 255); Image.fromarray(dbg).save(out.replace(".jpg", "_dbg.jpg"), quality=80)
