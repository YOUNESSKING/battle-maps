"""Hancock #26 r2 (critic A fix 4): painted relief hills (STYLE_LOCK 2e item 4, research/style_tests/roads_towns/hills/make_hill.py, the
Champion Hill round-5 look) baked into the two Gettysburg basemaps: Cemetery Hill, Culp's Hill, the Cemetery Ridge spine south to the Round Tops
(Little Round Top a sharp knob, Big Round Top larger) and a low Seminary Ridge. No contours, no hachures, no DEM hillshade.

How: make_hill.render_hills paints each hill group onto a FLAT grass plate; the per-pixel ratio painted / flat (light + shade + halo + crumple)
is then multiplied into the finished basemap, so the woods, roads, towns and carved names keep every pixel of detail and are simply lit / shaded
with the ground (no ink is painted out, nothing moves). Water and the baked labels stay untouched. Same shapes (lat/lon + metres) on both maps,
so gettys (z14) and gburg (z15) show the same hills at the same place; positions = research/GEO.json points + the gburg DEM crests
(assets/src/gburg_hd_elev.npy: Cemetery Ridge crest ~25 m E of the wall at the Angle).

usage (from hancock/):  python3 tools/hills_hc.py gettys|gburg [preview]
  gettys: reads assets/_r1_backup/gettys_m(_close).jpg (the r1 art = Custer's) -> assets/gettys_m(_close).jpg + ../marion/assets/gettys_m2.jpg (the dive's close texture)
  gburg : reads build/r2_src/gburg_m(_close).jpg (kit/make_m.py output, r2 woods) -> assets/gburg_m(_close).jpg
Always reads the pre-hill sources, so re-running never stacks the hills."""
import os, sys
import numpy as np, cv2
from PIL import Image
HC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(HC, "kit")); sys.path.insert(0, os.path.join(HC, "kit", "data"))
sys.path.insert(0, os.path.join(HC, "..", "research", "style_tests", "roads_towns", "hills"))
import make_hill as MH  # noqa
from proj import ll2px, px2ll, meta  # noqa
Image.MAX_IMAGE_PIXELS = None
m = sys.argv[1]; PREVIEW = "preview" in sys.argv[2:]
MPP = meta(m)["meters_per_px"] / 2                     # metres per IMAGE px (images are 2 x map px)
G = lambda x, y: px2ll("gburg", x, y)                  # shapes are traced on the gburg map (z15) + its DEM, stored as lat/lon
P = lambda ll: tuple(v * 2 for v in ll2px(m, *ll))      # lat/lon -> this map's image px
M = lambda metres: metres / MPP
BS = 1.45 if m == "gettys" else 1.0                  # the knobs drawn 1.45x on the z14 map (else Cemetery Hill is ~70 px there: too small to point to)
MB = lambda metres: metres * BS / MPP

# ---------------------------------------------------------------- the hills (gburg map px from the DEM crests / GEO points)
CEMH = G(1652, 424); ECH = G(1690, 432); CULP = G(1833, 478); CULP_S = G(1905, 600); LRT = G(1490, 1352); BRT = G(1405, 1486)
RIDGE = [G(*p) for p in ((1610, 485), (1568, 555), (1526, 622), (1502, 695), (1500, 765), (1511, 850), (1515, 950), (1514, 1060), (1505, 1170), (1496, 1265))]
RIDGE_W = [330, 320, 305, 290, 280, 270, 260, 255, 260, 280]          # half-widths, metres
RIDGE_H = [1.00, 0.92, 0.88, 0.85, 0.82, 0.78, 0.72, 0.66, 0.70, 0.85]
SEM = [G(*p) for p in ((1296, 150), (1276, 300), (1240, 440), (1196, 560), (1150, 665), (1105, 770), (1062, 880), (1042, 1000), (1046, 1150), (1050, 1300), (1052, 1450))]
SEM_W = [300] * len(SEM); SEM_H = [0.72, 0.75, 0.78, 0.76, 0.74, 0.72, 0.72, 0.74, 0.74, 0.72, 0.68]
GROUPS = [   # (shapes, seed, extra kwargs): one render per group (render_hills sizes its relief / halo by the group's typical radius)
    (lambda: [MH.Blob(*P(CEMH), MB(270), MB(210), rot=8, height=1.1, irregular=0.2), MH.Blob(*P(ECH), MB(160), MB(140), height=0.9, irregular=0.22)], 11, dict(crest=0.45, rough=0.35, shadow=0.55, weight=0.45, lit=1.3, gain=1.15)),
    (lambda: [MH.Blob(*P(CULP), MB(200), MB(235), rot=25, height=1.05, irregular=0.25),
              MH.Ridge([P(CULP), P(CULP_S)], M(150), widths=[MB(170), MB(120)], heights=[0.95, 0.55], irregular=0.25)], 12, dict(gain=0.95)),
    (lambda: [MH.Ridge([P(q) for q in RIDGE], M(140), widths=[M(w) for w in RIDGE_W], heights=RIDGE_H, irregular=0.12)], 13, dict(shadow=0.2, weight=0.2, rough=0.15, crest=0.3, lit=1.4, mass=1.0, gain=0.78)),
    (lambda: [MH.Blob(*P(LRT), MB(125), MB(160), rot=-15, height=1.25, irregular=0.2)], 14, dict(crest=0.45, gain=1.15)),
    (lambda: [MH.Blob(*P(BRT), MB(270), MB(310), rot=10, height=1.35, irregular=0.22)], 15, dict(crest=0.0, lit=1.0, gain=0.9)),
    (lambda: [MH.Ridge([P(q) for q in SEM], M(170), widths=[M(w) for w in SEM_W], heights=SEM_H, irregular=0.12)], 16, dict(weight=0.2, shadow=0.2, rough=0.15, crest=0.25, lit=1.4, mass=1.0, gain=0.5)),
]
KW = dict(clean=False, rough=0.3, blur=1.2, warm=0.9, crest=0.25, lit=1.12, hi_desat=0.45, mass=1.0, weight=0.6, rim=0.6, shadow=0.8)   # tuned from Champion Hill r5 (soft_hills.py CH_KW): more body + shade, softer crest
GAIN = float(os.environ.get("HILL_GAIN", 1.0))          # global strength of the relief (1 = the 2e look)

if m == "gettys":
    SRC = {"": f"{HC}/assets/_r1_backup/gettys_m.jpg", "_close": f"{HC}/assets/_r1_backup/gettys_m_close.jpg"}
    DST = {"": [f"{HC}/assets/gettys_m.jpg"], "_close": [f"{HC}/assets/gettys_m_close.jpg", f"{HC}/../marion/assets/gettys_m2.jpg"]}
else:
    SRC = {"": f"{HC}/build/r2_src/gburg_m.jpg", "_close": f"{HC}/build/r2_src/gburg_m_close.jpg"}
    DST = {"": [f"{HC}/assets/gburg_m.jpg"], "_close": [f"{HC}/assets/gburg_m_close.jpg"]}
if PREVIEW: DST = {k: [f"{HC}/build/hills_preview_{m}{k}.jpg"] for k in DST}

W, H = 5760, 3240
FLAT = np.array([108, 112, 61], np.float32)            # the Style W turf (median of the open grass on both maps)
plate = np.empty((H, W, 3), np.uint8); plate[:] = FLAT.astype(np.uint8)
logF = np.zeros((H, W, 3), np.float32)
for mk, seed, extra in GROUPS:
    kw = {**KW, **extra}; gain = kw.pop("gain", 1.0)   # gain: this hill's share of the relief (Cemetery Hill clearest, Seminary Ridge low)
    _, comp, bb = MH.render_hills(plate, mk(), seed=seed, **kw)
    x0, y0, x1, y1 = bb
    logF[y0:y1, x0:x1] += gain * np.log(np.maximum(comp[y0:y1, x0:x1].astype(np.float32), 1) / FLAT)
    print("group", seed, "bbox", bb, flush=True)
F = np.exp(logF * GAIN)
# keep off the water (carved rivers) and the baked carved names
water = np.asarray(Image.open(f"{HC}/kit/data/masks_{m}/rivers_w.png").convert("L").resize((W, H), Image.NEAREST)) > 127   # kit/make_m.py water mask (image px)
keep = cv2.dilate(water.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(np.float32)
lab_p = f"{HC}/kit/data/masks_{m}/labels.png"
if os.path.exists(lab_p):
    lab = np.asarray(Image.open(lab_p).convert("L").resize((W, H), Image.BILINEAR)) > 60
    keep = np.maximum(keep, cv2.dilate(lab.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32))
keep = cv2.GaussianBlur(keep, (0, 0), 2.0)[..., None]
F = F * (1 - keep) + keep
for k, src in SRC.items():
    a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
    out = np.clip(a * F, 0, 255).astype(np.uint8)
    for d in DST[k]:
        Image.fromarray(out).save(d + ".tmp.jpg", quality=92); os.replace(d + ".tmp.jpg", d)   # new inode: scenes' hard links keep the old art until rebuilt
        print("wrote", d, flush=True)
