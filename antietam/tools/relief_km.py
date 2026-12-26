"""Kings Mountain TEST: painted relief baked into the finished maps (copy of tools/relief_lb.py: the same painter, make_hill.render_hills on a flat
turf plate; the ratio painted / flat is multiplied into the art, water untouched, pixel geometry identical). The hill SHAPE = the real DEM
(assets/src/<map>_hd_elev.npy; kmridge = USGS 3DEP) + the battle ridge as a named Ridge along the traced crest line (research/GEO.json km/crest).
usage: nice python3 tools/relief_km.py kmwide|km14|kmridge [preview]   (always reads the pre-relief backup in build/relief_src, never stacks)
 -> assets/<map>_m(.jpg, _close.jpg); kmwide / km14 also the dive art ../marion/assets/kmwide_m.jpg, kmwide_m_close.jpg, km14_m.jpg, km14_m2.jpg"""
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


sys.path.insert(0, f"{LB}/kit"); sys.path.insert(0, f"{LB}/kit/data")
from proj import ll2px  # noqa
from places import CREST  # noqa
B, R_ = MH.Blob, MH.Ridge
if m == "km14" and A_ == m:                               # modern open-pit mines NW of the battlefield + the mined Henry Knob: ground rebuilt from its surroundings
    from scipy.interpolate import griddata
    for x0, y0, x1, y1 in [(655, 425, 945, 610), (425, 590, 610, 715), (2635, 905, 2755, 1040)]:
        cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
        r2 = np.hypot((X - cx) / rx, (Y - cy) / ry); ring = (r2 > 1.1) & (r2 < 1.35); ins = r2 < 1.2
        d0 = cv2.GaussianBlur(dem, (0, 0), 6); ys, xs = np.nonzero(ring); ys, xs = ys[::40], xs[::40]
        fill = griddata((xs, ys), d0[ys, xs], (X[ins], Y[ins]), method="linear", fill_value=float(d0[ys, xs].mean())); a = np.clip((1.18 - r2[ins]) / 0.15, 0, 1)
        dem[ins] = dem[ins] * (1 - a) + fill.astype(np.float32) * a
A_ = os.environ.get("RELIEF_AS", m)                      # NEW FILM: the painter settings of the Kings Mountain map of the same scale (kmridge, km14, kmwide, carolinas, east); see tools/film_maps/README.md
CP = [tuple(map(float, ll2px(m, la, lo))) for la, lo in CREST]; CP = CP[::2] if len(CP) % 2 else CP
if A_ != m or os.environ.get("RELIEF_CREST") == "0":    # another film's crest line: 7 evenly spaced points, as the widths below expect; no crest = no named ridge
    if CREST:
        _p = np.array([ll2px(m, la, lo) for la, lo in CREST], float); _d = np.r_[0, np.cumsum(np.hypot(*np.diff(_p, axis=0).T))]
        CP = [(float(np.interp(t, _d, _p[:, 0])), float(np.interp(t, _d, _p[:, 1]))) for t in np.linspace(0, _d[-1], 7)]
    else: CP = [(400.0 + 340 * i, 810.0) for i in range(7)]
REG = np.ones((H, W), np.float32)
if A_ == "kmridge":                                      # 1.95 m / map px
    rel = rel_height(dem, 130, 5.0)
    hn = 1 - np.exp(-np.maximum(rel - 3, 0) / 26.0)
    BG = (hn, [CP[0], CP[3], (700, 300), (2300, 1200)], 60.0, 0.95)
    GROUPS = [(lambda: [R_(CP, 56, widths=[84, 90, 84, 78, 72, 68, 58], heights=[0.95, 1.1, 1.0, 0.95, 0.9, 0.85, 0.7], irregular=0.16)], 71,
               dict(crest=0.3, lit=1.15, gain=0.72))]
    SLOPE = (4.0, 1.954, 0.40, 0.22)
elif A_ == "km14":                                       # 7.81 m / map px
    rel = rel_height(dem, 90, 3.0)
    hn = 0.75 * (1 - np.exp(-np.maximum(rel - 4, 0) / 32.0)) + 0.25 * np.clip(rel / 120.0, 0, 1)
    BG = (hn, [CP[3], (700, 1200), (2200, 400), (600, 300)], 30.0, 0.8)
    GROUPS = [(lambda: [R_(CP, 17, widths=[22, 23, 22, 21, 20, 18, 16], heights=[1.0, 1.15, 1.05, 1.0, 0.95, 0.9, 0.75], irregular=0.14)], 72,
               dict(crest=0.3, lit=1.25, gain=1.0))]
    SLOPE = (2.0, 7.81, 0.30, 0.18)
elif A_ in ("carolinas", "east"):                         # FULL FILM: 250 m / 979 m per map px. The Appalachian wall = one DEM shape painted as mountains; the Piedmont keeps its soft swells
    # (floor radius px, smoothing px, soft ground: dead band m, saturating m, linear m | mountains: from m, full at m, painter radius px | slope m/px, full-shade slope, strength)
    fr, sm_, dead, sat, lin, MT0, MT1, MRSZ, mpp_, s1_, sk_ = dict(
        carolinas=(40, 1.2, 5, 60.0, 1000.0, 170, 950, 30.0, 249.7, 0.22, 0.22), east=(26, 1.0, 14, 110.0, 1000.0, 170, 850, 26.0, 960.0, 0.09, 0.20))[A_]
    dem = np.maximum(dem, 0); rel = rel_height(dem, fr, sm_)
    r = np.maximum(rel - dead, 0); hn = 0.62 * (1 - np.exp(-r / sat)) + 0.38 * np.clip(r / lin, 0, 1)
    A5 = [(400, 300), (1440, 810), (2400, 1300), (2500, 300), (300, 1400)]
    BG = (hn, A5, 26.0, 0.9)
    hm = cv2.GaussianBlur((np.clip((rel - MT0) / (MT1 - MT0), 0, 1) ** 0.75).astype(np.float32), (0, 0), 1.2)
    GROUPS = [(lambda: [Dem(hm, A5)], 41, dict(crest=0.35, lit=1.25, gain=0.95, rsz=MRSZ))]
    SLOPE = (1.2, mpp_, s1_, sk_)
else:                                                    # 62.4 m / map px
    rel = rel_height(dem, 70, 2.5)
    r = np.maximum(rel - 12, 0)
    hn = 0.6 * (1 - np.exp(-r / 110.0)) + 0.4 * np.clip(r / 700.0, 0, 1)   # low Piedmont hills soft, the South Mountains / Blue Ridge keep rising
    BG = (hn, [(1790, 1040), (400, 300), (1300, 250), (2400, 900), (700, 1200)], 26.0, 0.95)
    GROUPS = []
    SLOPE = (2.0, 62.41, 0.25, 0.15)
KW = dict(clean=False, rough=0.3, blur=0.7, warm=0.9, crest=0.25, lit=1.12, hi_desat=0.45, mass=1.0, weight=0.6, rim=0.6, shadow=0.8)  # = hills_hc.py
if os.environ.get("RELIEF_CREST") == "0" and A_ in ("kmridge", "km14"): GROUPS = []
GAIN = float(os.environ.get("RELIEF_GAIN", 1.0))

FLAT = np.array([108, 112, 61], np.float32)            # the Style W turf
plate = np.empty((H, W, 3), np.uint8); plate[:] = FLAT.astype(np.uint8)
logF = np.zeros((H, W, 3), np.float32)
fld, anc, MH.RSZ, g = BG                               # 1. the real ground, soft
_, comp, bb = MH.render_hills(plate, [Dem(fld, anc)], seed=27, **{**KW, "crest": 0.1, "rough": 0.2, "rim": 0.3, "weight": 0.45, "shadow": 0.5, "halo": 0.6})
logF += g * np.log(np.maximum(comp.astype(np.float32), 1) / FLAT)
MH.RSZ = None
for mk, seed, extra in GROUPS:                         # 2. the named ground, Hancock's hand-painted hills
    kw = {**KW, **extra}; gain = kw.pop("gain", 1.0); MH.RSZ = kw.pop("rsz", None)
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
DST = {"": [f"{LB}/assets/{m}_m.jpg"], "_close": [f"{LB}/assets/{m}_m_close.jpg"]}
if m == "carolinas" and A_ == m: DST[""].append(f"{MA}/carolinas_m.jpg"); DST["_close"].append(f"{MA}/carolinas_m_close.jpg")
if m in ("kmwide", "km14") and A_ == m: DST[""].append(f"{MA}/{m}_m.jpg"); DST["_close"].append(f"{MA}/km14_m2.jpg" if m == "km14" else f"{MA}/kmwide_m_close.jpg")
DST = {k: [d for d in v if not (d.startswith(MA) and os.path.exists(d))] for k, v in DST.items()}   # FULL FILM: the committed dive art is never overwritten
if PREVIEW: DST = {k: [f"{LB}/build/relief_preview_{m}{k}.jpg"] for k in DST}
for k, src in SRC.items():
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    out = np.clip(a * F, 0, 255).astype(np.uint8); del a
    for d in DST[k]:
        Image.fromarray(out).save(d + ".tmp.jpg", quality=92); os.replace(d + ".tmp.jpg", d)   # new inode: hard links keep the old art
        print("wrote", d, flush=True)
