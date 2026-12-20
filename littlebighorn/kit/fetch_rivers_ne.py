"""Battle 27: Natural Earth 10m rivers (+ natural lakes) for the small-scale maps (z6 usa, z7 plains), merged into kit/data/rivers_<map>.json
under keys "NE <name>" (places.py `rivers` entries pick them with a keep box; NHD has no Canadian rivers and is heavy at z6).
usage (from littlebighorn/): python3 kit/fetch_rivers_ne.py <map>     (run AFTER kit/fetch_rivers.py <map>, which rewrites the json)
Source (public domain): github.com/nvkelso/natural-earth-vector geojson ne_10m_rivers_lake_centerlines + ne_10m_rivers_north_america
(+ ne_10m_lakes / ne_10m_lakes_north_america -> kit/data/ne_lakes.json {name: [[[lat, lon], ...], ...]}, natural lakes only, no reservoirs);
cached in kit/data/ne_src/ (downloaded once if missing)."""
import json, math, os, sys, urllib.request
sys.path.insert(0, "kit/data")
from places import MAPS   # noqa
SRC = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/{}.geojson"
def load(n):
    f = f"kit/data/ne_src/{n}.geojson"
    if not os.path.exists(f):
        os.makedirs("kit/data/ne_src", exist_ok=True); open(f, "wb").write(urllib.request.urlopen(SRC.format(n), timeout=300).read())
    return json.load(open(f))["features"]
ALIAS = {"Red River of the North": "Red"}
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); C = MAPS[m]
z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
la1, lo0 = p2l(-300, -300); la0, lo1 = p2l(3180, 1920)
rj = f"kit/data/rivers_{m}.json"; out = json.load(open(rj)) if os.path.exists(rj) else {}
want = {k[3:]: k for k, *_ in C["rivers"] if k.startswith("NE ")}
feats = load("ne_10m_rivers_lake_centerlines") + load("ne_10m_rivers_north_america")
for nm, key in want.items():
    segs = []
    for f in feats:
        if (f["properties"].get("name") or "") != ALIAS.get(nm, nm) or not f["geometry"]: continue
        g = f["geometry"]; ls = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
        for l in ls:
            s = [[round(la, 5), round(lo, 5)] for lo, la in l if la0 <= la <= la1 and lo0 <= lo <= lo1]
            if len(s) > 1: segs.append(s)
    out[key] = segs; print("ne", key, len(segs), sum(len(s) for s in segs), flush=True)
json.dump(out, open(rj, "w"))
lk = {}
for f in load("ne_10m_lakes") + load("ne_10m_lakes_north_america"):
    p = f["properties"]; nm = p.get("name") or ""
    if not nm or "eservoir" in (p.get("featurecla") or "") or not f["geometry"]: continue
    g = f["geometry"]; polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    for poly in polys:
        ring = poly[0]
        if not any(la0 <= la <= la1 and lo0 <= lo <= lo1 for lo, la in ring): continue
        lk.setdefault(nm, []).append([[round(la, 4), round(lo, 4)] for lo, la in ring])
old = json.load(open("kit/data/ne_lakes.json")) if os.path.exists("kit/data/ne_lakes.json") else {}
old.update(lk); json.dump(old, open("kit/data/ne_lakes.json", "w")); print("lakes", len(lk), sorted(lk)[:40])
