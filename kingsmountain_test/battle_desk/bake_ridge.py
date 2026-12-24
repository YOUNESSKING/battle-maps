"""Kings Mountain TEST: the battle ridge baked in the paint of the desk sheet (the home map), FULL FRAME. ASSEMBLED FROM OUR KIT, not a new style
(orchestrator + owner, 24 Dec: "it's reinventing the wheel"; board and recipe: research/style_tests/battle_map_refs/).

layer            tool it comes from
ground           the home print's own colour and grain (research/style_tests/map_six_places/print_base.jpg, as make_map.py borrows it)
relief           kingsmountain/tools/print_style_km.py make_B step 2: the REAL DEM (USGS 3DEP, the film's kmridge grid) as a three-scale hillshade lit from
                 the north-west, dark multiplied in, light washed in, the high ground turned to a warm stone wash (the bare top)
woods            marion/kit/make_w.py: `dome`, `pine`, `streak`, the hatch rows and "clump centres by dart throwing", the glyphs copied line for line;
                 varied the way the owner asked: clumps of big old hardwoods, ordinary hardwoods, young growth, tall pines, small pines, mixed edges,
                 each clump its own tone; lone trees at the wood edges; brush marks on the slopes
water            the brook as a carved blue with a dark shore and a light edge (print_style_km.py step 4 / roads_towns/rivers)
road             the home map's rut road (map_six_places/make_map.py colours): light bed, two ruts, dark edge; a lane through the woods
stones           research/style_tests/roads_towns/texture/make_texture.py `stone_sprite` (lit from the NW, contact shadow)
camp             research/style_tests/banners_units_camps/camps/make_camp.py objects (tents, wall tent, wagons, fires) in a layout of our own from the sources
THE GROUND ITSELF (what stands where) is the film's and the sources': battle_desk/ground.json, GROUND_SOURCES.md.

usage (from kingsmountain_test/): python3 battle_desk/bake_ridge.py [--tag b1]  ->  battle_desk/build/ridge_bake[_TAG].jpg (5760 x 3240)"""
import json, math, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw
K_ = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(K_); R = os.path.dirname(T); Image.MAX_IMAGE_PIXELS = None
TAG = sys.argv[sys.argv.index("--tag") + 1] if "--tag" in sys.argv else ""
W, H = 5760, 3240; WIN = (960.0, 470.0, 960.0, 540.0); S = W / WIN[2]; MPP = 1.95 / S; YD = 0.9144 / MPP
rng = np.random.default_rng(1780); G = json.load(open(f"{K_}/ground.json"))
def P(p): return ((p[0] - WIN[0]) * S, (p[1] - WIN[1]) * S)
def chaikin(p, n=3):
    for _ in range(n):
        q = [p[0]]
        for a, b in zip(p, p[1:]): q += [(.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1])]
        p = q + [p[-1]]
    return p
def fbm(sig, seed):
    r = np.random.default_rng(seed); f = max(1, int(sig // 3)); n = cv2.GaussianBlur(r.standard_normal((H // f + 2, W // f + 2)).astype(np.float32), (0, 0), max(.5, sig / f)); n /= n.std(); return cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC)
def over(img, col, a): a = a[..., None]; img *= 1 - a; img += np.array(col, np.float32) * a
soft = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), max(.3, s))
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
def smooth1(v, sig): return cv2.GaussianBlur(np.asarray(v, np.float32).reshape(-1, 1), (1, 0), sig, sigmaY=sig)[:, 0]

# ================================================================ 1. the ground: the home print's colour and grain
base = np.asarray(Image.open(f"{R}/research/style_tests/map_six_places/print_base.jpg").convert("RGB")).astype(np.float32)
g = cv2.cvtColor(base.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32); PS = 320
hp = np.abs(g - cv2.GaussianBlur(g, (0, 0), 6)); sc_ = cv2.blur((hp > 14).astype(np.float32), (PS, PS)) + 50 * cv2.blur((g < 62).astype(np.float32), (PS, PS)) + 50 * cv2.blur((base[..., 2] > base[..., 0] + 4).astype(np.float32), (PS, PS))
sc_[:PS] = 1e9; sc_[-PS:] = 1e9; sc_[:, :PS] = 1e9; sc_[:, -PS:] = 1e9; cy, cx = np.unravel_index(np.argmin(sc_), sc_.shape); patch = base[cy - PS // 2: cy + PS // 2, cx - PS // 2: cx + PS // 2]
p_ = patch - cv2.GaussianBlur(patch, (0, 0), 18); t2 = np.concatenate([p_, p_[::-1]], 0); t2 = np.concatenate([t2, t2[:, ::-1]], 1); grain = np.tile(t2, (H // (2 * PS) + 1, W // (2 * PS) + 1, 1))[:H, :W]      # make_map.py's mirrored tile
img = np.empty((H, W, 3), np.float32); img[:] = (104, 106, 58)
img += (fbm(260, 1) * 4)[..., None] * np.array([1.2, .7, .3], np.float32) + (fbm(60, 2) * 2.2)[..., None] * np.array([1, .9, .5], np.float32) + grain

# ================================================================ 2. relief: the real DEM as a hillshade (make_B step 2), light from the north-west
E0 = np.load(f"{T}/assets/src/kmridge_hd_elev.npy"); ex0, ey0, ew, eh = [int(round(v * 2)) for v in WIN]; e = E0[ey0:ey0 + eh, ex0:ex0 + ew].astype(np.float32)
MOD = np.zeros((eh, ew), np.uint8)                                                  # modern cuts in the surface (park road, car park, visitor centre) take the broad form only
def mod_line(pts, w): cv2.polylines(MOD, [((np.array(pts, np.float32) - [WIN[0], WIN[1]]) * 2).astype(np.int32)], False, 255, w * 2)
mod_line([(1140, 480), (1150, 560), (1166, 640), (1196, 760), (1222, 840), (1250, 900), (1300, 958), (1370, 1012)], 30)
mod_line([(1010, 590), (1090, 572), (1150, 568), (1240, 540), (1300, 512), (1345, 492)], 22); mod_line([(1010, 628), (1100, 640), (1150, 570)], 20)
mod_line([(1620, 800), (1700, 790), (1790, 800), (1881, 830)], 46); mod_line([(1560, 960), (1620, 900), (1660, 850), (1700, 800)], 40)
for a_, b_ in (((1640, 790), (1881, 930)), ((1085, 690), (1190, 830))): cv2.rectangle(MOD, (int((a_[0] - WIN[0]) * 2), int((a_[1] - WIN[1]) * 2)), (int((b_[0] - WIN[0]) * 2), int((b_[1] - WIN[1]) * 2)), 255, -1)
modf = cv2.GaussianBlur((cv2.dilate(MOD, np.ones((25, 25), np.uint8)) > 0).astype(np.float32), (0, 0), 14); e = cv2.GaussianBlur(e, (0, 0), 2.0) * (1 - modf) + cv2.GaussianBlur(e, (0, 0), 28) * modf
CELL = 1.95 / 2
def hs(sg, ex):
    z = cv2.GaussianBlur(e, (0, 0), sg); gy, gx = np.gradient(z * ex, CELL); nn = np.sqrt(gx * gx + gy * gy + 1); return (0.52 * gx + 0.52 * gy + 0.68) / nn - 0.68
sh = 0.62 * hs(3, 2.0) + 0.70 * hs(9, 2.6) + 0.10 * hs(26, 3.0)
up = lambda a: cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC)
crest = np.array(chaikin([P(p) for p in G["crest"]], 3), np.float32); n_c = len(crest); cm = np.zeros((H, W), np.uint8)
for i in range(n_c - 1): cv2.line(cm, tuple(crest[i].astype(int)), tuple(crest[i + 1].astype(int)), 255, int((60 + 60 * i / (n_c - 2)) * YD * .92))      # the top: 60 yards wide at the SW end, 120 at the NE (NPS)
e_u = up(cv2.GaussianBlur(e, (0, 0), 4)); cz = e_u[np.clip(crest[:, 1].astype(int), 0, H - 1), np.clip(crest[:, 0].astype(int), 0, W - 1)]; near_i = np.zeros((H, W), np.float32)
_sm = cv2.resize(np.stack(np.meshgrid(np.arange(0, W, 8), np.arange(0, H, 8)), -1).astype(np.float32), None, fx=1, fy=1); _d2 = ((_sm[:, :, None, 0] - crest[None, None, ::4, 0]) ** 2 + (_sm[:, :, None, 1] - crest[None, None, ::4, 1]) ** 2); czl = up(cz[::4][np.argmin(_d2, 2)].astype(np.float32))
cmw = np.zeros((H, W), np.uint8)
for i in range(n_c - 1): cv2.line(cmw, tuple(crest[i].astype(int)), tuple(crest[i + 1].astype(int)), 255, int((60 + 60 * i / (n_c - 2)) * YD * 1.12))
topd = ((e_u > czl - 3.2 - 1.2 * fbm(60, 6)) & (cmw > 0)) | (cv2.erode(cm, E(40)) > 0)                    # ground within about ten feet of the crest's own height, inside the sourced width
topd = cv2.morphologyEx(topd.astype(np.uint8), cv2.MORPH_OPEN, E(12)); cm = (topd * 255).astype(np.uint8)
plat = np.clip(soft(cm / 255.0, 12) * 1.2, 0, 1) * np.clip(.86 + .18 * fbm(50, 5), .5, 1.1)
_m = np.full((H, W), 255, np.uint8); cv2.polylines(_m, [crest.astype(np.int32)], False, 0, 3); dcr = cv2.distanceTransform(_m, cv2.DIST_L2, 5) * MPP
lg = up(np.clip(sh * 1.1, -.62, .30)); lg = lg * (.12 + .88 * np.exp(-(dcr / 190.0) ** 2))                    # the battle ridge keeps the strongest light and shade on the sheet
lg = lg * (1 - np.clip(plat * 1.15, 0, 1)) + .04 * np.clip(plat * 1.15, 0, 1)                                      # the top was a fairly level plateau (NPS): lit flat across its sourced width, the shade starts at its rim
# the ridge as a landform: a crisp, slightly broken crest edge; a light lip on the lit north-west rim, the shade falling away from the south-east rim;
# the shoulders crumpled like make_hill.py's rocky faces (fine fbm relief, hillshaded with the same light)
edge_n = fbm(40, 51) * 16 + fbm(12, 52) * 6; cmc = soft(cm / 255.0, 5); gyc, gxc = np.gradient(soft(cm / 255.0, 3.5)); dirl = -(gxc * -.707 + gyc * -.707)      # > 0 on the rim facing the light
rim_l = np.clip(dirl * 9, 0, 1) * np.clip(.7 + .4 * fbm(30, 53), .2, 1.2); rim_d = np.clip(-dirl * 9, 0, 1)
fall = np.clip(soft(np.roll(np.roll(rim_d, 26, 0), 26, 1), 22) * 2.2 + soft(np.roll(np.roll(rim_d, 8, 0), 8, 1), 6) * 1.2, 0, 1) * (1 - cmc)                    # the shade falls away down the south-east face
shoulder = np.exp(-((dcr - 48) / 34.0) ** 2) * (1 - np.clip(plat * 1.3, 0, 1))
bump = fbm(5, 54) * 1.0 + fbm(11, 55) * 2.2 + fbm(24, 56) * 3.0; by_, bx_ = np.gradient(bump); crump = np.clip((0.52 * bx_ + 0.52 * by_) * 1.5, -.5, .5) * shoulder
flk = np.clip(up(np.hypot(*np.gradient(cv2.GaussianBlur(e, (0, 0), 7), CELL))) / .30, 0, 1) * np.exp(-(dcr / 170.0) ** 2) * (1 - np.clip(plat * 1.3, 0, 1))      # both flanks read as slopes: an even, gentle tone by steepness, whatever way they face
lg = np.clip(lg, -.20, .22) - .07 * fall + .12 * rim_l + .22 * crump - .07 * soft(flk, 6)
lg = np.clip(lg, -.25, .24)                                                         # never more than a quarter darker: olive-brown shade, no black
over(img, (163, 151, 104), np.clip(plat, 0, 1) * .58)                                                         # the high bare ground turns from green to a warm stone wash
dk = np.clip(-lg, 0, 1); lt = np.clip(lg, 0, 1)
img *= np.exp(-dk[..., None] * np.array([1.0, 1.06, 1.22], np.float32) * 1.1); img += (np.array([186, 180, 134], np.float32) - img) * np.clip(lt * .8, 0, .2)[..., None]
slope = up(np.hypot(*np.gradient(cv2.GaussianBlur(e, (0, 0), 6), CELL)))

# ================================================================ 3. water and road geometry (the film's NHD lines; the road trace from the 3DEP surface, see GROUND_SOURCES.md)
OX, OY = 4594501, 6636551
def ll2map(lat, lon): n = 256 * 2 ** 16; return ((lon + 180) / 360 * n - OX, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n - OY)
def wander(pts, amp, seed, step=6.0, sig=9):
    p = np.array(chaikin([tuple(q) for q in pts], 3), np.float32); d_ = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; t = np.arange(0, d_[-1], step); p = np.stack([np.interp(t, d_, p[:, 0]), np.interp(t, d_, p[:, 1])], 1).astype(np.float32)
    r_ = np.random.default_rng(seed); n = len(p); tg = np.gradient(p, axis=0); nr = np.stack([-tg[:, 1], tg[:, 0]], 1); nr /= (np.hypot(nr[:, 0], nr[:, 1])[:, None] + 1e-6)
    off = smooth1(r_.standard_normal(n), sig) + .5 * smooth1(r_.standard_normal(n), sig * 3.5); off = off / (np.abs(off).max() + 1e-6) * amp * np.clip(np.minimum(np.arange(n), n - 1 - np.arange(n)) / 14.0, 0, 1); return p + nr * off[:, None], nr
water = np.zeros((H, W), np.uint8)
def stream(pts, w0, w1, seed, amp=10, head=0):
    p, nr = wander(pts, amp, seed); n = len(p); r_ = np.random.default_rng(seed + 1000); u = np.linspace(0, 1, n); nz_ = lambda sg: (lambda v: v / (v.std() + 1e-6))(smooth1(r_.standard_normal(n), sg))
    w = np.clip((w0 + (w1 - w0) * u) * (1 + .22 * nz_(6) + .26 * nz_(26)), .4 * w0, 1.8 * w1)
    if head: w *= np.clip(.05 + (np.arange(n) * 6.0 / head) ** .8, 0, 1)
    cv2.fillPoly(water, [np.concatenate([p + nr * (w / 2 + nz_(2.5) * 2)[:, None], (p - nr * (w / 2 + nz_(2.5) * 2)[:, None])[::-1]]).astype(np.int32)], 255, cv2.LINE_AA); return p
RV = json.load(open(f"{T}/kit/data/rivers_kmridge.json")); merged = []
for nm, v in RV.items():
    for ln in v:
        p = [P(ll2map(*q)) for q in ln]
        for m_ in merged:
            if m_[0] == nm and np.hypot(m_[1][-1][0] - p[0][0], m_[1][-1][1] - p[0][1]) < 8: m_[1] += p[1:]; break
        else: merged.append([nm, p])
streams = {}
for k_, (nm, p) in enumerate(merged):
    q = [c for c in p if -700 < c[0] < W + 700 and -700 < c[1] < H + 700]
    if len(q) >= 2: streams.setdefault(nm, []).append(stream(q, 8, 15, 40 + k_, 11, 520.0 if (0 < p[0][0] < W and 0 < p[0][1] < H) else 0))
spring = np.array(P(G["points"]["spring"])); rt = [P(q) for q in G["spring_rill"]]; _e = np.array(rt[-1]); rt = rt[:-1] + [tuple(_e + np.array([6, -8])), tuple(_e + np.array([34, -22]))]
stream(rt, 3.5, 6, 77, 9, 150.0)
water = ((cv2.GaussianBlur(water, (0, 0), 1.6) > 118) * 255).astype(np.uint8)
road_pts, road_nr = wander([P(q) for q in G["road"]], 20, 91, 6.0, 30); nR = len(road_pts); r5 = np.random.default_rng(5); RW = 27.0
road = np.zeros((H, W), np.uint8); cv2.polylines(road, [road_pts.astype(np.int32)], False, 255, int(RW), cv2.LINE_AA); lane = cv2.dilate(road, E(26))

# ================================================================ 4. woods: make_w.py's glyphs and clump painter (copied), in several sizes, kinds and tones
PALS = [dict(INK=(34, 34, 16, 255), DARK=(50, 58, 30, 255), MID=(58, 64, 34, 255), PM=(104, 108, 70, 255)), dict(INK=(32, 32, 16, 255), DARK=(44, 54, 30, 255), MID=(52, 60, 34, 255), PM=(96, 104, 70, 255)),
        dict(INK=(36, 34, 16, 255), DARK=(56, 60, 30, 255), MID=(64, 68, 36, 255), PM=(112, 112, 72, 255)), dict(INK=(34, 32, 18, 255), DARK=(48, 56, 34, 255), MID=(54, 62, 38, 255), PM=(100, 106, 76, 255)),
        dict(INK=(38, 34, 16, 255), DARK=(62, 60, 30, 255), MID=(70, 68, 36, 255), PM=(116, 110, 70, 255)), dict(INK=(32, 34, 16, 255), DARK=(46, 60, 32, 255), MID=(50, 64, 36, 255), PM=(98, 110, 72, 255))]      # the home print's dark crowns, in six tones of green and olive
wl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(wl)
def jit(pts, s, amt=0.08): return [(x + rng.normal(0, amt) * s, y + rng.normal(0, amt) * s) for x, y in pts]
def streak(x, y, s): d.line([(x - 2 * s, y + 1 * s), (x + 14 * s, y + 2 * s)], fill=(60, 55, 30, 110), width=max(2, round(3 * s)))
def dome(x, y, s, pal):                                # make_w.py `dome`: thick dark arch, lit body, dark crescent lower right, a leaf-mass arc or two
    rx, ry = 8.5 * s * rng.uniform(0.85, 1.15), 8.5 * s * rng.uniform(0.85, 1.12); bump = rng.uniform(0, 6.28); lean = rng.uniform(-0.25, 0.25); arch = []
    cy = y - ry * 0.95
    for i in range(55):
        t = 0.6 * np.pi + 1.8 * np.pi * i / 54; sc = 1 + 0.18 * abs(np.sin(1.5 * (t - 0.6 * np.pi) * 2 + bump)) - 0.06
        arch.append((x + rx * np.cos(t) * sc - lean * rx * np.sin(t) * 0.3, cy + ry * 0.92 * np.sin(t) * sc))
    arch = jit(arch, s * 5, 0.05)
    d.polygon(arch, fill=pal["MID"][:3] + (235,)); d.chord([x - rx * 0.6, cy - ry * 0.1, x + rx * 1.05, cy + ry * 1.05], -10, 120, fill=(44, 42, 20, 255))
    d.line(arch, fill=pal["INK"], width=max(2, round(1.25 * s)), joint='curve'); d.line([(x - rx * 0.1, cy + ry * 0.7), (x, y + 2 * s)], fill=(40, 35, 14, 255), width=max(2, round(2 * s)))
    for k in range(rng.integers(1, 3)):
        r = rx * rng.uniform(0.3, 0.42); px, py = x + rng.uniform(-0.35, 0.3) * rx, cy + rng.uniform(-0.4, 0.15) * ry
        st = rng.uniform(170, 220); d.arc([px - r, py - r * 0.75, px + r, py + r * 0.75], st, st + rng.uniform(120, 170), fill=(40, 35, 14, 255), width=max(1, round(1.6 * s)))
def pine(x, y, s, pal):                                # make_w.py `pine`: plain A-frame, light left half, dark right half
    h, w = 21 * s * rng.uniform(0.9, 1.1), 8.5 * s * rng.uniform(0.9, 1.1)
    tp, l, r = (x + rng.normal(0, 0.8) * s, y - h), (x - w, y), (x + w, y)
    d.polygon([tp, l, r], fill=pal["DARK"]); d.polygon([tp, l, (x - 0.3 * w, y)], fill=pal["PM"])
    d.line([((tp[0] + r[0]) / 2 - 1.5 * s, (tp[1] + y) / 2 + 2 * s), (x + w * 0.45, y - 1 * s)], fill=pal["INK"], width=max(1, round(1.3 * s)))
    d.line([(x - w * 0.6, y + 1 * s), (x + w * 1.6, y + 1.8 * s)], fill=(44, 39, 16, 200), width=max(2, round(2.6 * s)))
    d.line(jit([tp, l, r], s * 4) + [tp], fill=pal["INK"], width=max(1, round(1.3 * s)), joint='curve'); d.line([(x, y), (x, y + 2.5 * s)], fill=pal["INK"], width=max(1, round(1.6 * s)))
K = 2.05                                                                              # the home print's own glyph scale (a dome about 50 px across on the sheet)
# THE COUNTRY WAS FOREST (NPS studies; the Army staff-ride handbook; Shelby): oak, hickory, chestnut and poplar with a little pine, little undergrowth, timber almost to
# the top of the ridge. Painted as a FEW LARGE CALM MASSES: one soft canopy tone with a quiet crown texture and no ink inside; the inked crowns stand along the rim
# of each mass and as a few accents inside. The breaks are the ground's own: the bare top, the bottoms along the brooks, the road as a lane, a few glades.
dist_w = cv2.distanceTransform((water == 0).astype(np.uint8), cv2.DIST_L2, 5)
glade = (fbm(190, 31) + .5 * fbm(60, 32) + .3 * fbm(25, 34)) > 2.25
openg = (plat > .30) | (cv2.dilate(road, E(20)) > 0) | (dist_w < 40 + 30 * np.clip(fbm(110, 33) + .6, 0, 2)) | glade
F = (soft((~openg).astype(np.float32), 9) > .5).astype(np.uint8); n_, lab_, st_c, _ = cv2.connectedComponentsWithStats(F); F = (np.isin(lab_, [i for i in range(1, n_) if st_c[i, cv2.CC_STAT_AREA] > 60000])).astype(np.uint8)
dF = cv2.distanceTransform(F, cv2.DIST_L2, 5); dO = cv2.distanceTransform(1 - F, cv2.DIST_L2, 5); KEEP = openg
# the canopy: crowns as a quiet relief under the same light (no line)
hf = np.zeros((H, W), np.float32); rc_ = np.random.default_rng(41); stc = 29
for yy_ in range(0, H + stc, stc):
    for xx_ in range(0, W + stc, stc):
        x, y = int(xx_ + rc_.uniform(-.5, .5) * stc), int(yy_ + rc_.uniform(-.5, .5) * stc)
        if 0 <= x < W and 0 <= y < H: cv2.circle(hf, (x, y), int(rc_.uniform(15, 24)), float(rc_.uniform(.55, 1.0)), -1, cv2.LINE_AA)
hb = cv2.GaussianBlur(hf, (0, 0), 3.0); cgy, cgx = np.gradient(hb); ctex = np.clip(-(cgx + cgy) * 5.0, -1, 1); ctone = cv2.GaussianBlur(hf, (0, 0), 2.0) - .76
f_tone = fbm(260, 23) * .6 + fbm(110, 26) * .4; f_warm = fbm(200, 27)
can = np.float32([56, 62, 34])[None, None] * (1 + .10 * np.clip(f_tone, -1.5, 1.5) + .12 * ctone + .17 * ctex)[..., None] + np.float32([5, 1, -3])[None, None] * np.clip(f_warm, -1.2, 1.2)[..., None]
ca_ = soft(np.clip((dF - 4) / 12.0, 0, 1), 1.2)
lfc = np.clip(1 + 1.7 * soft(lg, 8), .72, 1.16)
img = img * (1 - ca_[..., None] * .96) + can * lfc[..., None] * (ca_[..., None] * .96)
img *= (1 - .22 * np.clip(soft(np.roll(np.roll(F.astype(np.float32), 9, 0), 9, 1), 5) - F, 0, 1))[..., None]                       # the wood's own shade on the ground to the south-east
# the inked crowns: make_w.py's glyphs along the rim of each mass, a few old trees inside, young growth and lone trees just outside
f_p = fbm(170, 21) + .7 * fbm(70, 22) + .8 * np.clip(up(np.gradient(cv2.GaussianBlur(e, (0, 0), 14), CELL)[0]) * 5, -1, 1); pine_thr = np.quantile(f_p, .90)      # about one stand in ten is pine
f_size = fbm(150, 24); rimw = 44 + 26 * np.clip(fbm(90, 28) + .5, 0, 2); trees = []; _st = 12.5 * K * 1.04
for yy_ in np.arange(0, H + 40, _st * 0.72):
    for xx_ in np.arange(0, W, _st):
        x, y = xx_ + rng.uniform(-0.45, 0.45) * _st, yy_ + rng.uniform(-0.45, 0.45) * _st; xi, yi = min(max(int(x), 0), W - 1), min(max(int(y), 0), H - 1)
        isp = f_p[yi, xi] > pine_thr; pal_i = int(np.clip((f_tone[yi, xi] + 1.5) * 2, 0, 5)); szf = 1.0 + .16 * float(np.clip(f_size[yi, xi], -1.2, 1.4))
        if F[yi, xi]:
            if dF[yi, xi] < rimw[yi, xi]:
                if rng.random() < (.30 if isp else .12): continue
                trees.append((y, x, "pine" if isp else "dome", szf * (rng.uniform(.72, .9) if dF[yi, xi] < 14 and rng.random() < .5 else 1.0), pal_i, dF[yi, xi] < 26))
            elif rng.random() < (.30 if isp else .030): trees.append((y, x, "pine" if isp else "dome", szf * (1.0 if isp else rng.uniform(1.1, 1.3)), pal_i, False))      # a pine stand shows through; here and there an old crown
        elif not KEEP[yi, xi] and dO[yi, xi] < 60 and rng.random() < .10: trees.append((y, x, "dome" if rng.random() < .85 else "pine", szf * rng.uniform(.62, .85), pal_i, True))       # young growth at the wood's edge
for y, x, t, sz, pi_, stk in sorted(trees, key=lambda p: p[0]):
    s = K * sz * rng.uniform(0.9, 1.1)
    if stk: streak(x, y, s)
    (pine if t == 'pine' else dome)(x, y, s, PALS[pi_])
wla = np.asarray(wl).astype(np.float32); a = wla[..., 3:] / 255; lf = np.clip(1 + .9 * soft(lg, 12), .70, 1.04)[..., None]      # the woods take the light of the slope they stand on
img = img * (1 - a) + wla[..., :3] * lf * a
clumps = []

# ================================================================ 5. water: carved blue, a dark shore line, a light edge (make_B step 4)
wm = soft(water / 255.0, 1.2); W8 = (water > 127).astype(np.uint8); dl = cv2.distanceTransform(1 - W8, cv2.DIST_L2, 5)
over(img, (93, 118, 117), wm * .95)
over(img, (30, 44, 46), np.clip(np.exp(-(dl / 2.2) ** 2) * (1 - wm) * .85, 0, 1)); over(img, (176, 176, 138), np.exp(-((np.roll(dl, (-3, -3), (0, 1)) - 6) / 3) ** 2) * .20 * (1 - wm))
# the spring: a small dark wet place where the rill begins (no ring, no wall)
dz = np.zeros((H, W), np.uint8); cv2.ellipse(dz, (int(spring[0]), int(spring[1])), (30, 18), 10, 0, 360, 255, -1); dm = soft(dz / 255.0, 8) * (1 - wm); img *= (1 - .30 * dm)[..., None]

# ================================================================ 6. the road: the home map's rut road (light bed, two ruts, a dark edge), narrower: a dirt trace; it leaves the sheet at both ends
dry = 1 - np.clip(soft(cv2.dilate(W8, E(3)), 1), 0, 1)
wv = np.clip(1 + .25 * smooth1(r5.standard_normal(nR), 9) * 3, .75, 1.35)
bed = np.zeros((H, W), np.uint8); cv2.fillPoly(bed, [np.concatenate([road_pts + road_nr * (RW * wv / 2)[:, None], (road_pts - road_nr * (RW * wv / 2)[:, None])[::-1]]).astype(np.int32)], 255, cv2.LINE_AA)
rut = np.zeros((H, W), np.uint8)
for sg, ph in ((1, r5.uniform(0, 6.28)), (-1, r5.uniform(0, 6.28))):
    s_ = np.arange(nR) * 6.0; q = road_pts + road_nr * (sg * RW * .24 * (1 + .22 * np.sin(s_ / 95 + ph)) + 1.4 * np.sin(s_ / 40 + ph * 2))[:, None]; cv2.polylines(rut, [q.astype(np.int32)], False, 255, 4, cv2.LINE_AA)
rb = soft(bed / 255.0, 2.2); nzr = np.clip(fbm(40, 9) * .25 + .8, .4, 1)
redge = np.clip(soft((cv2.dilate(bed, E(3)).astype(np.float32) - bed) / 255.0, 1.6), 0, 1)
over(img, (166, 152, 108), rb * .78 * nzr * dry); over(img, (82, 68, 42), soft(rut / 255.0, .9) * .80 * dry * nzr); over(img, (52, 44, 26), redge * .34 * dry)

# ================================================================ 7. stones (make_texture.py stone sprites): boulders on the steep faces, ledges of schist on the bare top
sys.path.insert(0, f"{R}/research/style_tests/roads_towns/texture"); import make_texture as MT
MT.rng = np.random.default_rng(66); r6 = np.random.default_rng(67); n_st = 0
def stone(x, y, r, col):
    global n_st
    rgb, a, sh_ = MT.stone_sprite(r, np.float32(col) / 255, r6.uniform(1.0, 1.7)); s = a.shape[0]; x0, y0 = int(round(x - s / 2)), int(round(y - s / 2))
    if x0 < 0 or y0 < 0 or x0 + s > W or y0 + s > H: return
    reg = img[y0:y0 + s, x0:x0 + s]; reg *= (1 - sh_ * .42)[..., None]; reg[:] = reg * (1 - a * .92)[..., None] + rgb * 255 * (a * .92)[..., None]; n_st += 1
    ed_ = np.clip(cv2.dilate(a, np.ones((3, 3), np.float32)) - cv2.erode(a, np.ones((3, 3), np.float32)), 0, 1) * (a > .05); reg[:] = reg * (1 - ed_ * .55)[..., None] + np.float32([34, 34, 16]) * (ed_ * .55)[..., None]      # the same quiet ink edge as the trees
steep = np.clip((slope - .16) / .16, 0, 1) * np.exp(-(dcr / 230.0) ** 2) * (1 - np.clip(plat * 2, 0, 1))
for _ in range(1400):                                                               # boulders on the steep faces, in small groups, quiet
    x, y = r6.uniform(30, W - 30), r6.uniform(30, H - 30)
    if r6.random() < steep[int(y), int(x)] * .22 and not lane[int(y), int(x)] and dist_w[int(y), int(x)] > 30:
        for k in range(int(r6.integers(2, 6))): stone(x + r6.normal(0, 18), y + r6.normal(0, 12), float(np.clip(r6.lognormal(1.7, .45), 3, 13)), (116, 114, 88) if r6.random() < .7 else (104, 104, 84))
camp = np.array(P(G["points"]["ferguson_camp"])); AX = np.array([0.8631, -0.5050]); NN = np.array([-0.5050, -0.8631]); ridge_ang = math.atan2(AX[1], AX[0])
# the schist of the top shows in five outcrops along its edges (none in the camp), each a broken line of slabs along the strike of the ridge
for frac, side_ in ((.06, 1), (.20, -1), (.34, 1), (.47, -1), (.60, 1)):
    ci = int(frac * n_c); hw_ = (60 + 60 * ci / n_c) * YD * .40; p = crest[ci] + NN * side_ * hw_ * r6.uniform(.7, 1.0); L_ = r6.uniform(110, 220); a_ = ridge_ang + r6.normal(0, .12)
    for k in range(int(r6.integers(9, 16))):
        u = r6.uniform(-.5, .5); stone(p[0] + math.cos(a_) * u * L_ + r6.normal(0, 7), p[1] + math.sin(a_) * u * L_ + r6.normal(0, 7), float(np.clip(r6.lognormal(1.9, .45), 3.5, 15)), (128, 124, 98))

# ================================================================ 8. the camp (make_camp.py objects): tents in loose groups on the broad north-east end, the wagons along the north-eastern rim (Draper)
sys.path.insert(0, f"{R}/research/style_tests/banners_units_camps/camps"); import make_camp as MC
PPU = 4.5; FQ = 2.7 / PPU; ne_end = np.array(P(G["points"]["ridge_ne_end"]))
def layout_ferguson(rng_, L, W_, n_fires):
    objs, fires = [], []; pl = MC._Placer(rng_, L, W_)
    o = MC._obj("wall", 0, 0, rng_.normal(0, .1), a=5.2, b=4.0, h=2.6, tone=rng_.uniform(.56, .62)); objs.append(o); pl.add(0, 0, 6)       # the headquarters marquee near the camp point
    for gi, (u0, v0, n_) in enumerate([(-92, 14, 6), (-44, -22, 7), (26, 26, 7), (70, -18, 8), (120, 10, 6), (-134, -12, 4)]):
        for k in range(n_):
            a = float(rng_.choice([3.0, 3.6, 3.6, 4.2, 4.2, 4.8]))
            o = MC._obj("tent", 0, 0, math.pi / 2 + rng_.normal(0, .3) + (1.57 if rng_.random() < .15 else 0), a=a, b=a * rng_.uniform(.74, .86), h=2.2, door=rng_.choice([-1, 1]), col=MC.TENTS_V2[rng_.integers(len(MC.TENTS_V2))] * 1.75, tone=rng_.uniform(.9, 1.04))
            pl.put(objs, o, a * 1.15, (u0 + (k % 4) * 15 - 22) * FQ, (v0 + (k // 4) * 15 - 8) * FQ, 3, 3)
        if gi < 4: COLD.append(((u0 + 4) * FQ, (v0 - 13 * np.sign(v0)) * FQ))
    cxa, _ = (ne_end - AX * 210 - camp) @ AX / PPU, 0                                # seventeen wagons in a loose curved line round the north-east rim
    for k in range(17):
        a = -1.25 + 2.5 * k / 16 + rng_.normal(0, .035); rad = (300 + 40 * math.cos(a * 1.3)) * rng_.uniform(.95, 1.05) / PPU; col = MC.WAGON_CANVAS_V2[rng_.integers(len(MC.WAGON_CANVAS_V2))] * 1.5
        objs.append(MC._obj("wagon", cxa + math.cos(a) * rad, -math.sin(a) * rad * .62, a + math.pi / 2 + rng_.normal(0, .2), a=4.4, b=2.1, h=2.4, sc=1.4, tongue=1, tongue_swing=rng_.normal(0, .3), col=col, tone=rng_.uniform(.9, 1.02)))
    return objs, [], fires, (0, 0)
COLD = []; MC.LAYOUTS_V2["ferguson"] = layout_ferguson; MC.DEFAULT_SIZE_V2["ferguson"] = 330.0 * FQ; MC.DEFAULT_FIRES_V2["ferguson"] = 0
cim, (ccx, ccy), _g = MC.render_camp(1780, kind="ferguson", orientation=math.degrees(ridge_ang), flag=False, ppu=PPU, obj_scale=1.0, soft=.05)
ca = np.asarray(cim).astype(np.float32); x0, y0 = int(camp[0] - ccx), int(camp[1] - ccy); xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + cim.width), min(H, y0 + cim.height)
sub = ca[ya - y0:yb - y0, xa - x0:xb - x0]; om = (((sub[..., :3].max(2) > 112) | (sub[..., 0] - sub[..., 2] > 70)) & (sub[..., 3] > 60)).astype(np.uint8); om = cv2.morphologyEx(om, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
reg = img[ya:yb, xa:xb]; pl_ = plat[ya:yb, xa:xb]
reg[:] = reg * (1 - (sub[..., 3:] / 255 * .14 * pl_[..., None])) + sub[..., :3] * (sub[..., 3:] / 255 * .14 * pl_[..., None])                                    # the trodden patch, light, only on the top
cast = soft(np.roll(np.roll(om, 5, 0), 5, 1), 2.2) * (1 - om); reg *= (1 - .50 * cast)[..., None]                                                               # cast shadows to the south-east, as under the trees
oa = soft(om, .6)[..., None]; reg[:] = reg * (1 - oa) + sub[..., :3] * oa
ring = (cv2.dilate(om, np.ones((3, 3), np.uint8)) - cv2.erode(om, np.ones((3, 3), np.uint8))).astype(np.float32); ring = soft(ring, .7)[..., None] * .75; reg[:] = reg * (1 - ring) + np.float32([34, 34, 16]) * ring      # the trees' ink edge on tents and wagons
ct_, st_ = math.cos(ridge_ang), math.sin(ridge_ang); rc = np.random.default_rng(9)
for u, v in COLD:                                                                    # cold cook fires: grey ash and a few stones (it is three in the afternoon)
    fx, fy = camp[0] + (u * ct_ - v * st_) * PPU, camp[1] + (u * st_ + v * ct_) * PPU
    cv2.ellipse(img, (int(fx), int(fy)), (9, 7), 0, 0, 360, (112, 108, 96), -1, cv2.LINE_AA); cv2.ellipse(img, (int(fx), int(fy)), (4, 3), 0, 0, 360, (70, 64, 54), -1, cv2.LINE_AA)
    for a_ in rc.uniform(0, 6.28, 6): cv2.ellipse(img, (int(fx + math.cos(a_) * 11), int(fy + math.sin(a_) * 9)), (3, 2), float(rc.uniform(0, 180)), 0, 360, (150, 146, 126), -1, cv2.LINE_AA); cv2.ellipse(img, (int(fx + math.cos(a_) * 11), int(fy + math.sin(a_) * 9)), (3, 2), 0, 0, 360, (34, 34, 16), 1, cv2.LINE_AA)

sm = np.zeros((H, W), np.float32); rs_ = np.random.default_rng(12)
for u, v in COLD[:2]:
    fx, fy = camp[0] + (u * ct_ - v * st_) * PPU, camp[1] + (u * st_ + v * ct_) * PPU
    for t_ in np.linspace(0, 1, 26): cv2.circle(sm, (int(fx + t_ * 150 + rs_.normal(0, 3) + 14 * math.sin(t_ * 5)), int(fy - t_ * 46 + rs_.normal(0, 3))), int(4 + 15 * t_), float(.5 * (1 - t_) ** 1.3 + .04), -1, cv2.LINE_AA)
sm = np.clip(soft(sm, 7) * (.75 + .5 * np.clip(fbm(18, 77), -1, 1)), 0, .34); img = img * (1 - sm[..., None]) + np.float32([196, 194, 182]) * sm[..., None]

os.makedirs(f"{K_}/build", exist_ok=True); out = f"{K_}/build/ridge_bake{'_' + TAG if TAG else ''}.jpg"; Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(out, quality=93)
from collections import Counter
print("baked ->", out, "clumps", len(clumps), dict(Counter(c[3][0] for c in clumps)), "trees", len(trees), "stones", n_st)
