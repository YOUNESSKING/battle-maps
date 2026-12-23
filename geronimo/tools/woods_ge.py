"""Battle 29: the woods polygons for the arid maps = the real pine / oak high country from the bake's own DEM (sky islands: Chiricahuas, Huachucas,
Pinaleños, the Sierra Madre, the Mogollon Rim / White Mountains), so the locked woods style sits ONLY there and the desert basins stay open.
usage (from geronimo/): python3 tools/woods_ge.py <map> [min_elev_m]  -> kit/data/woods_<map>.json [[[lat, lon], ...], ...] (places.py _woods)"""
import sys, json, numpy as np, cv2
sys.path.insert(0, "kit")
from proj import px2ll
m = sys.argv[1]
TH = {"border": 1950, "skel": 1750, "apacheria": 2150}
th = float(sys.argv[2]) if len(sys.argv) > 2 else TH[m]
e = np.load(f"assets/src/{m}_hd_elev.npy").astype(np.float32)
e = cv2.resize(e, (1440, 810), interpolation=cv2.INTER_AREA)      # 2 map px per cell
e = cv2.GaussianBlur(e, (0, 0), 1.5)
mk = (e > th).astype(np.uint8)
mk = cv2.morphologyEx(mk, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
cs, _ = cv2.findContours(mk, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
out = []
for c in cs:
    if cv2.contourArea(c) < 12: continue
    c = cv2.approxPolyDP(c, 1.0, True)[:, 0, :]
    if len(c) < 3: continue
    out.append([[round(v, 5) for v in px2ll(m, x * 2.0, y * 2.0)] for x, y in c])
json.dump(out, open(f"kit/data/woods_{m}.json", "w"))
print(m, "woods polygons", len(out), "cover %.1f%%" % (100 * mk.mean()), "above", th, "m")
