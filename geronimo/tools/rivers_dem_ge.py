"""Battle 29: dry washes traced from the bake's own DEM (D8 flow accumulation, pysheds; method of tools/make_rivers_dem.py) for maps where NHD names
no flowlines (skel: Skeleton Canyon, Black Draw, Guadalupe Canyon, the San Simon draws). Merged into kit/data/rivers_<map>.json as "DEM o2" (drainage
>= A2 km2) and "DEM o3" (>= A3 km2), lat/lon segments, so places.py `rivers` draws them like any river.
usage (from geronimo/): python3 tools/rivers_dem_ge.py <map> [A2_km2 A3_km2]   (run AFTER kit/fetch_rivers.py <map>, which rewrites the json)"""
import sys, os, json, numpy as np, cv2
if not hasattr(np, "in1d"): np.in1d = np.isin
from affine import Affine
from pysheds.grid import Grid
from pysheds.sview import Raster, ViewFinder
sys.path.insert(0, "kit")
from proj import px2ll, meta
m = sys.argv[1]; A2 = float(sys.argv[2]) if len(sys.argv) > 2 else 4.0; A3 = float(sys.argv[3]) if len(sys.argv) > 3 else 40.0
e = np.load(f"assets/src/{m}_hd_elev.npy").astype(np.float32)
e = cv2.resize(e, (2880, 1620), interpolation=cv2.INTER_AREA).astype(np.float64)   # map px grid
cell_km2 = (meta(m)["meters_per_px"] / 1000) ** 2
vf = ViewFinder(affine=Affine(1, 0, 0, 0, 1, 0), shape=e.shape, nodata=-9999.0)
dem = Raster(e, viewfinder=vf); g = Grid(viewfinder=vf)
d = g.resolve_flats(g.fill_depressions(g.fill_pits(dem)))
fdir = g.flowdir(d); acc = np.asarray(g.accumulation(fdir))
rj = f"kit/data/rivers_{m}.json"; out = json.load(open(rj)) if os.path.exists(rj) else {}
for key, a0, a1 in (("DEM o2", A2, A3), ("DEM o3", A3, 1e12)):
    mk = (acc * cell_km2 >= a0)
    fc = g.extract_river_network(fdir, Raster(mk.astype(bool), viewfinder=ViewFinder(affine=vf.affine, shape=e.shape, nodata=False)))
    segs = []
    for f in fc["features"]:
        pts = f["geometry"]["coordinates"]
        if len(pts) < 4: continue
        # keep only the part whose drainage is in this class (o2 segments stop where o3 begins)
        keep = [p for p in pts if a0 <= acc[min(int(p[1]), 1619), min(int(p[0]), 2879)] * cell_km2 < a1 * 1.05]
        if len(keep) < 4: continue
        segs.append([[round(v, 5) for v in px2ll(m, x + 0.5, y + 0.5)] for x, y in keep[::2]])
    out[key] = segs; print(m, key, len(segs), sum(len(s) for s in segs), flush=True)
json.dump(out, open(rj, "w"))
