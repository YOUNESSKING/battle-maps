"""Battle 27 (pilot critic A fix 2): painted relief (STYLE_LOCK 2e item 4, research/style_tests/roads_towns/hills/make_hill.py, the look
Hancock #26 baked into gburg/gettys with tools/hills_hc.py) baked into the two Little Bighorn maps lbh (z14) and lbwide (z11).

Same method as hills_hc.py: make_hill.render_hills paints the relief onto a FLAT turf plate; the per-pixel ratio painted / flat (light, shade,
halo, crumple) is multiplied into the finished basemap, so the rivers, cottonwoods and every other pixel keep their detail and nothing moves
(pixel geometry identical: every scene and the dive closeBox depend on it). Water stays untouched.

Difference from Hancock: the hill SHAPE is the real ground. Instead of hand-placed Blob/Ridge outlines, one DEM shape per region feeds
render_hills: the height above the local valley floor (assets/src/<map>_hd_elev.npy, the bake's own DEM, same pixel grid), smoothed and
compressed, so the east bluffs of the Little Bighorn, Battle Ridge (Last Stand Hill .. Calhoun Hill), Weir Point and the coulees cut into
them (Medicine Tail, Deep Coulee, Deep Ravine) sit exactly where they are; the valley floor west of the river (the village) stays flat.
lbwide: the Wolf Mountains divide, the bluffs along the Little Bighorn / Bighorn, the north end of the Bighorn Mountains (SW corner), and
gentle rolling plains elsewhere. Painted at map-px resolution (2880 x 1620), the ratio field upsampled to the 5760 x 3240 art.

usage (from littlebighorn/):  nice python3 tools/relief_lb.py lbh|lbwide [preview]
  reads build/relief_src/<map>_m(_close).jpg (the pre-relief art, backed up once) ->
  lbh   : assets/lbh_m.jpg, assets/lbh_m_close.jpg + ../marion/assets/lbh_m.jpg, ../marion/assets/lbh_m2.jpg (dive close texture)
  lbwide: assets/lbwide_m.jpg, assets/lbwide_m_close.jpg + ../marion/assets/lbwide_m.jpg, ../marion/assets/lbwide_m_close.jpg
Always reads the pre-relief sources, so re-running never stacks the relief. Then: (cd dive && python3 tools/make_assets.py films/littlebighorn.json)."""
import os, sys, inspect, shutil
import numpy as np, cv2
from PIL import Image
LB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(LB, "..", "research", "style_tests", "roads_towns", "hills"))
import make_hill as MH  # noqa
Image.MAX_IMAGE_PIXELS = None
m = sys.argv[1]; PREVIEW = "preview" in sys.argv[2:]

# render_hills sizes everything (vertical exaggeration, noise, halo) by the typical radius of its shapes; a DEM shape covers a whole region,
# so the radius is given explicitly (RSZ). Only that one line of the locked painter is changed.
_src = inspect.getsource(MH.render_hills)
_src = _src.replace("rsz = float(np.median(", "rsz = RSZ if RSZ else float(np.median(")
assert "RSZ if RSZ" in _src
MH.RSZ = None
exec(compile(_src, MH.__file__, "exec"), MH.__dict__)


class Dem:
    """a render_hills shape from a height field hn (0..1, map px): field() returns d such that render_hills' (1 - d^2)^1.25 == hn."""
    def __init__(self, hn, anchors):
        self.hn = hn; self.p = np.asarray(anchors, np.float32)
        ys, xs = np.nonzero(hn > 0.01); self.ext = (xs.min(), ys.min(), xs.max(), ys.max())
    def extent(self): return self.ext
    def field(self, X, Y, wx, wy):
        h = self.hn[np.clip(Y.astype(int), 0, self.hn.shape[0] - 1), np.clip(X.astype(int), 0, self.hn.shape[1] - 1)]
        d = np.sqrt(np.clip(1 - np.clip(h, 0, 1) ** 0.8, 0, 1))
        return d, np.ones_like(X), np.zeros_like(X)


W, H = 2880, 1620                                      # painting grid = map px
dem = np.load(f"{LB}/assets/src/{m}_hd_elev.npy").astype(np.float32)
dem = cv2.resize(dem, (W, H), interpolation=cv2.INTER_AREA)
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)


def rel_height(dem, floor_r, smooth):
    """height above the local valley floor (metres): floor = the lowest ground within floor_r px, smoothed."""
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * floor_r + 1, 2 * floor_r + 1))
    floor = cv2.erode(dem, k)
    floor = cv2.GaussianBlur(floor, (0, 0), floor_r * 0.8)
    floor = np.minimum(floor, cv2.GaussianBlur(dem, (0, 0), floor_r * 0.8))
    return np.maximum(cv2.GaussianBlur(dem, (0, 0), smooth) - floor, 0)


def soft_poly(pts, feather):
    mk = np.zeros((H, W), np.uint8); cv2.fillPoly(mk, [np.int32(pts)], 1)
    return cv2.GaussianBlur(mk.astype(np.float32), (0, 0), feather)


B, R_ = MH.Blob, MH.Ridge
if m == "lbh":
    # 6.69 m / map px. Shapes traced on this map's DEM (crest lines; research/GEO.json points via kit/PLACES.md px), map px.
    # BACKGROUND: the real ground east of the valley (and the benches beyond the village flats, softer) as gentle rolling relief.
    rel = rel_height(dem, 90, 5.0)                       # floor within ~600 m: coulee bottoms count as floor
    hn = 1 - np.exp(-np.maximum(rel - 4, 0) / 45.0)      # 4 m dead band: the valley floor stays flat
    east = soft_poly([(980, 0), (1240, 0), (1400, 380), (1560, 700), (1800, 1000), (1780, 1300), (1720, 1620), (2880, 1620), (2880, 0)], 40)
    west = soft_poly([(0, 0), (700, 0), (760, 300), (900, 700), (1100, 1000), (1300, 1250), (1450, 1620), (0, 1620)], 60)
    REG = np.clip(east + 0.6 * west, 0, 1)
    BG = (hn * REG, [(2400, 600), (300, 900), (1182, 224)], 34.0, 0.45)      # (field, anchors, rsz, gain)
    BLUFF = [(1040, 160), (1100, 270), (1175, 380), (1280, 480), (1360, 590), (1440, 670), (1500, 750), (1600, 830), (1680, 910), (1750, 1000),
             (1810, 1090), (1820, 1200), (1810, 1310)]
    BLUFF_H = [0.75, 0.8, 0.55, 0.85, 0.45, 0.8, 0.85, 1.0, 0.9, 0.95, 0.9, 0.75, 0.6]   # notches at Deep Ravine (3) and Medicine Tail / Ford B (5)
    BLUFF_W = [60, 60, 54, 60, 48, 60, 62, 66, 64, 64, 62, 58, 52]
    GROUPS = [
        # the east bluffs of the Little Bighorn: steep west face over the river, Weir Point .. Sharpshooter Ridge .. Reno Hill on top
        (lambda: [R_(BLUFF, 60, widths=BLUFF_W, heights=BLUFF_H, irregular=0.18, steep_west=0.6)], 31, dict(gain=1.1, crest=0.3, lit=1.25)),
        # Battle Ridge (Custer Ridge): Last Stand Hill (NW) .. Keogh .. Calhoun Hill (SE)
        (lambda: [R_([(1170, 212), (1210, 248), (1249, 279), (1295, 329), (1332, 372)], 40, widths=[36, 34, 32, 36, 30], heights=[1.0, 0.85, 0.78, 0.95, 0.6], irregular=0.15),
                  B(1180, 222, 34, 30, rot=30, height=1.1, irregular=0.2), B(1297, 330, 38, 32, rot=40, height=1.05, irregular=0.2)], 32,
         dict(crest=0.45, lit=1.3, gain=1.1)),
        # Greasy Grass Ridge (low, west of Calhoun, above the river)
        (lambda: [R_([(1180, 372), (1225, 409), (1268, 452)], 26, heights=[0.5, 0.6, 0.45], irregular=0.2)], 33, dict(gain=0.7)),
        # Weir Point (the high knob), Sharpshooter Ridge, Reno Hill
        (lambda: [B(1581, 825, 44, 52, rot=-30, height=1.3, irregular=0.2), B(1711, 944, 36, 46, rot=-35, height=1.0, irregular=0.22),
                  B(1768, 1048, 46, 40, rot=-20, height=1.05, irregular=0.2)], 34, dict(crest=0.45, lit=1.3, gain=1.05)),
        # Nye-Cartwright Ridge and Luce Ridge (east of Medicine Tail Coulee)
        (lambda: [R_([(1440, 520), (1536, 457), (1640, 405)], 34, heights=[0.5, 0.75, 0.55], irregular=0.2),
                  R_([(1650, 525), (1708, 459), (1775, 395)], 32, heights=[0.5, 0.7, 0.5], irregular=0.2)], 35, dict(gain=0.75)),
    ]
    SLOPE = (4.0, 6.69, 0.35, 0.18)                      # steep-face shade: (DEM smoothing px, m per px, slope for full shade, strength)
else:
    # 53.67 m / map px.
    rel = rel_height(dem, 70, 2.5)
    r = np.maximum(rel - 10, 0)
    hn = 0.72 * (1 - np.exp(-r / 160.0)) + 0.28 * np.clip(r / 900.0, 0, 1)   # mountains keep rising above the saturating hills
    REG = np.ones((H, W), np.float32)
    BG = (hn, [(1600, 1233), (1183, 457), (300, 1400), (2400, 500), (700, 300)], 26.0, 0.5)
    WOLF = [(1580, 690), (1596, 840), (1618, 1000), (1604, 1160), (1582, 1320), (1562, 1480), (1580, 1640)]
    LBHB = [(1022, 120), (1090, 220), (1140, 330), (1172, 420), (1220, 500), (1262, 545)]       # east bluffs, LBH mouth .. the battlefield
    LBHS = [(1300, 640), (1306, 760), (1312, 880), (1316, 1000)]                                   # east bluffs above Reno Creek's mouth, south
    GROUPS = [
        # the Wolf Mountains: the divide between Rosebud Creek and the Little Bighorn (Crow's Nest at its north end), with its high massifs
        (lambda: [R_(WOLF, 100, widths=[85, 120, 135, 130, 130, 120, 105], heights=[0.75, 0.95, 1.05, 1.0, 1.0, 0.9, 0.85], irregular=0.25),
                  B(1602, 715, 40, 34, rot=10, height=0.95, irregular=0.25), B(1640, 1050, 90, 120, rot=-10, height=1.1, irregular=0.3)], 41,
         dict(crest=0.35, lit=1.25, gain=0.8)),
        # the bluffs along the east bank of the Little Bighorn (steep west face over the river)
        (lambda: [R_(LBHB, 30, widths=[36, 42, 46, 46, 44, 38], heights=[0.55, 0.7, 0.75, 0.8, 0.85, 0.7], irregular=0.2, steep_west=0.6),
                  R_(LBHS, 28, widths=[40, 44, 44, 36], heights=[0.7, 0.75, 0.7, 0.55], irregular=0.2, steep_west=0.6)], 42, dict(gain=0.85, crest=0.45, lit=1.35, shadow=0.35, weight=0.45)),
        # the west edge of the Bighorn valley (the bench between the Bighorn and the Little Bighorn's mouth)
        (lambda: [R_([(705, 60), (695, 200), (680, 330), (640, 480)], 30, heights=[0.5, 0.6, 0.55, 0.45], irregular=0.25)], 43, dict(gain=0.6)),
        # the north end of the Bighorn Mountains (SW corner) and the Pryor hills beyond the Bighorn (left edge)
        (lambda: [R_([(250, 1100), (340, 1260), (440, 1420), (530, 1640)], 120, widths=[90, 130, 140, 140], heights=[0.9, 1.2, 1.35, 1.35], irregular=0.25),
                  B(40, 1420, 80, 130, rot=10, height=0.8, irregular=0.3)], 44, dict(crest=0.4, lit=1.25, gain=1.0)),
    ]
    SLOPE = (2.0, 53.67, 0.25, 0.15)
KW = dict(clean=False, rough=0.3, blur=0.7, warm=0.9, crest=0.25, lit=1.12, hi_desat=0.45, mass=1.0, weight=0.6, rim=0.6, shadow=0.8)  # = hills_hc.py
GAIN = float(os.environ.get("RELIEF_GAIN", 1.0))

FLAT = np.array([108, 112, 61], np.float32)            # the Style W turf
plate = np.empty((H, W, 3), np.uint8); plate[:] = FLAT.astype(np.uint8)
logF = np.zeros((H, W, 3), np.float32)
fld, anc, MH.RSZ, g = BG                               # 1. the real ground, soft
_, comp, bb = MH.render_hills(plate, [Dem(fld, anc)], seed=27, **{**KW, "crest": 0.1, "rough": 0.2, "rim": 0.3, "weight": 0.45, "shadow": 0.5, "halo": 0.6})
logF += g * np.log(np.maximum(comp.astype(np.float32), 1) / FLAT)
MH.RSZ = None
for mk, seed, extra in GROUPS:                         # 2. the named ground, Hancock's hand-painted hills
    kw = {**KW, **extra}; gain = kw.pop("gain", 1.0)
    _, comp, bb = MH.render_hills(plate, mk(), seed=seed, **kw)
    x0, y0, x1, y1 = bb
    logF[y0:y1, x0:x1] += gain * np.log(np.maximum(comp[y0:y1, x0:x1].astype(np.float32), 1) / FLAT)
    print("group", seed, "bbox", bb, flush=True)
sm, mpp, s1, sk = SLOPE                                # 3. steep faces read darker whatever way they face (the NW light misses SW-facing bluffs)
dz = cv2.GaussianBlur(dem, (0, 0), sm); gy, gx = np.gradient(dz, mpp)
sl = np.clip(np.hypot(gx, gy) / s1, 0, 1) ** 1.3 * REG
logF += -sk * cv2.GaussianBlur(sl, (0, 0), 1.5)[..., None]
logF *= GAIN
print("logF range", float(logF.min()), float(logF.max()), flush=True)
logF = cv2.resize(logF, (W * 2, H * 2), interpolation=cv2.INTER_CUBIC)
F = np.exp(logF)
water = np.asarray(Image.open(f"{LB}/kit/data/masks_{m}/rivers_w.png").convert("L")) > 127
keep = cv2.dilate(water.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(np.float32)
keep = cv2.GaussianBlur(keep, (0, 0), 2.0)[..., None]
F = F * (1 - keep) + keep
del logF, keep

SRC = {"": f"{LB}/build/relief_src/{m}_m.jpg", "_close": f"{LB}/build/relief_src/{m}_m_close.jpg"}
for k in SRC:                                          # back up the pre-relief art once
    if not os.path.exists(SRC[k]): os.makedirs(os.path.dirname(SRC[k]), exist_ok=True); shutil.copy2(f"{LB}/assets/{m}_m{k}.jpg", SRC[k])
MA = f"{LB}/../marion/assets"
DST = {"": [f"{LB}/assets/{m}_m.jpg", f"{MA}/{m}_m.jpg"],
       "_close": [f"{LB}/assets/{m}_m_close.jpg", f"{MA}/lbh_m2.jpg" if m == "lbh" else f"{MA}/lbwide_m_close.jpg"]}
if PREVIEW: DST = {k: [f"{LB}/build/relief_preview_{m}{k}.jpg"] for k in DST}
for k, src in SRC.items():
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    out = np.clip(a * F, 0, 255).astype(np.uint8); del a
    for d in DST[k]:
        Image.fromarray(out).save(d + ".tmp.jpg", quality=92); os.replace(d + ".tmp.jpg", d)   # new inode: hard links keep the old art
        print("wrote", d, flush=True)
