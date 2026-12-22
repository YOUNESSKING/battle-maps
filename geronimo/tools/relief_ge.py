"""Battle 29: painted relief (STYLE_LOCK 2e item 4; copy of littlebighorn/tools/relief_lb.py, its DEM 'real ground' layer) baked into the four
mountain maps border (z9), skel (z12), apacheria (z7) and sill (z12): the Chiricahuas, Dragoons, Peloncillos, Huachucas, the northern Sierra Madre and
the Sierra de Teras / El Tigre inside the Bavispe bend (border); the Peloncillo walls of Skeleton Canyon (skel); the Mogollon Rim, the White Mountains,
the sky islands and the Sierra Madre Occidental (apacheria); the Wichita Mountains (sill).
Same method as relief_lb.py: make_hill.render_hills paints the relief onto a FLAT turf plate; the per-pixel ratio painted / flat is multiplied into the
finished basemap (pixel geometry identical: scenes and the dive closeBox depend on it; water untouched). The hill SHAPE is the real ground: the height
above the local valley floor (assets/src/<map>_hd_elev.npy), smoothed and compressed, plus a steep-face shade. No hand-placed groups.
usage (from geronimo/):  nice python3 tools/relief_ge.py border|skel|apacheria|sill [preview]
  reads build/relief_src/<map>_m(_close).jpg (the pre-relief art incl. the dashed border, backed up once) ->
  assets/<map>_m.jpg, assets/<map>_m_close.jpg (+ border: ../marion/assets/border_m.jpg, border_m_close.jpg; skel: ../marion/assets/skel_m.jpg, skel_m2.jpg)
Always reads the pre-relief sources, so re-running never stacks the relief."""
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
dem = np.load(f"{LB}/assets/src/{m}_hd_elev.npy").astype(np.float32); dem[dem < -100] = 0; dem = np.maximum(dem, 0)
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


# (floor radius px, DEM smoothing px, dead band m, saturating scale m, linear scale m, steep-face shade (smooth px, m/px, full-shade slope, strength))
PAR = {"border": (40, 1.5, 40, 380.0, 1600.0, (1.5, 261.7, 0.22, 0.16)),
       "skel": (34, 1.2, 8, 120.0, 600.0, (1.2, 32.6, 0.22, 0.26)),   # pilot critic A fix 2: tighter floor + sharper walls (canyon reads)
       "apacheria": (26, 1.0, 60, 600.0, 2200.0, (1.0, 1033.7, 0.10, 0.14)),
       "sill": (90, 3.0, 8, 110.0, 500.0, (2.5, 31.4, 0.22, 0.15))}
fr, sm_, dead, sat, lin, SLOPE = PAR[m]
rel = rel_height(dem, fr, sm_)
r = np.maximum(rel - dead, 0)
hn = 0.72 * (1 - np.exp(-r / sat)) + 0.28 * np.clip(r / lin, 0, 1)    # mountains keep rising above the saturating hills
REG = np.ones((H, W), np.float32)
BG = (hn, [(400, 300), (1440, 810), (2400, 1300), (2500, 300), (300, 1400)], 26.0, 0.55)
# the mountains themselves (the painted, lit crests of the 2e relief: Hancock/LB's hand-painted hills, here shaped by the DEM): every range whose
# height above the local floor passes MT0 m, full at MT1 m -> one Dem shape painted with crest light and shade, like relief_lb.py's GROUPS
MT = {"border": (140, 1100, 30.0), "skel": (35, 380, 30.0), "apacheria": (180, 1700, 26.0), "sill": (35, 280, 34.0)}
MT0, MT1, MRSZ = MT[m]
hm = np.clip((rel - MT0) / (MT1 - MT0), 0, 1) ** 0.75
hm = cv2.GaussianBlur(hm.astype(np.float32), (0, 0), 1.2)
GROUPS = [(lambda: [Dem(hm, [(400, 300), (1440, 810), (2400, 1300)])], 41, dict(crest=0.35, lit=1.25, gain=0.9, rsz=MRSZ))]
KW = dict(clean=False, rough=0.3, blur=0.7, warm=0.9, crest=0.25, lit=1.12, hi_desat=0.45, mass=1.0, weight=0.6, rim=0.6, shadow=0.8)  # = hills_hc.py
GAIN = float(os.environ.get("RELIEF_GAIN", 1.0))

FLAT = np.array([108, 112, 61], np.float32)            # the Style W turf
plate = np.empty((H, W, 3), np.uint8); plate[:] = FLAT.astype(np.uint8)
logF = np.zeros((H, W, 3), np.float32)
fld, anc, MH.RSZ, g = BG                               # 1. the real ground, soft
_, comp, bb = MH.render_hills(plate, [Dem(fld, anc)], seed=29, **{**KW, "crest": 0.1, "rough": 0.2, "rim": 0.3, "weight": 0.45, "shadow": 0.5, "halo": 0.6})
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
if m == "skel":
    # pilot critic A fix 2 ("Skeleton Canyon has no canyon"): the real DEM canyon carved into the painted relief, same light family:
    # (a) a NW-lit hillshade of the true ground (walls facing the light lit, the far wall in shade), (b) the canyon floor = ground below its
    # surroundings (blur(dem) - dem), darkened as a narrow carved trough; both strongest round Skeleton Canyon (surrender bluff 1460,675 -> E/SE
    # into the Peloncillos), softer across the rest of the range.
    dz = cv2.GaussianBlur(dem, (0, 0), 1.0); gy, gx = np.gradient(dz, 32.6)
    nx, ny, nz = -gx * 2.2, -gy * 2.2, np.ones_like(gx); nn = np.sqrt(nx * nx + ny * ny + nz * nz)
    L = np.array([-0.55, -0.55, 0.63]); L = L / np.linalg.norm(L)
    hs = (nx * L[0] + ny * L[1] + nz * L[2]) / nn; hs = hs - np.median(hs)
    mtn = np.clip(cv2.GaussianBlur(hm, (0, 0), 6) * 1.6, 0, 1)                  # the range only, not the valley floors
    can = soft_poly([(1430, 640), (1560, 660), (1680, 690), (1790, 760), (1820, 840), (1700, 830), (1580, 760), (1460, 730), (1420, 690)], 30)
    wgt = mtn * (0.55 + 0.45 * can)
    logF += (0.55 * hs * wgt)[..., None]
    dep = np.clip((cv2.GaussianBlur(dem, (0, 0), 8) - dz) / 40.0, 0, 1) ** 0.8
    logF += (-0.6 * dep * (0.3 + 0.7 * can) * np.clip(mtn + can, 0, 1))[..., None]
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
DIVE = {"border": ("border_m.jpg", "border_m_close.jpg"), "skel": ("skel_m.jpg", "skel_m2.jpg")}
DST = {"": [f"{LB}/assets/{m}_m.jpg"], "_close": [f"{LB}/assets/{m}_m_close.jpg"]}
if m in DIVE: DST[""].append(f"{MA}/{DIVE[m][0]}"); DST["_close"].append(f"{MA}/{DIVE[m][1]}")
if PREVIEW: DST = {k: [f"{LB}/build/relief_preview_{m}{k}.jpg"] for k in DST}
for k, src in SRC.items():
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    out = np.clip(a * F, 0, 255).astype(np.uint8); del a
    for d in DST[k]:
        Image.fromarray(out).save(d + ".tmp.jpg", quality=92); os.replace(d + ".tmp.jpg", d)   # new inode: hard links keep the old art
        print("wrote", d, flush=True)
