"""WAYNE: the same output as kit/fetch_rivers.py (kit/data/rivers_<map>.json {name: [[[lat, lon], ...], ...]}) from the Census TIGERweb
Linear Hydrography layer instead of NHD (the NHD MapServer timed out for hours on 2026-12-09). The places.py `nhd` names are matched on
TIGER's abbreviated NAME ("Croton River" -> NAME LIKE 'Croton Riv%', "Cedar Pond Brook" -> 'Cedar Pond Brk%', Creek -> Crk, Run -> Run).
usage (from wayne/): python3 kit/fetch_rivers_tiger.py <map> [names ...]   (names default: places.py `nhd`)
`east` (z8): the big rivers come from Natural Earth 10m (kit/data/rivers_east_ne.json, merged here; TIGER has no named line for a river
drawn as an area, e.g. the Ohio, Hudson, Maumee) and TIGER adds the names given on the command line (James, Auglaize, Little Miami)."""
import json, math, sys, time, urllib.parse, urllib.request
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from places import MAPS   # noqa
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); C = MAPS[m]
z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
la1, lo0 = p2l(-200, -200); la0, lo1 = p2l(3080, 1820)
AB = {"River": "Riv", "Creek": "Crk", "Brook": "Brk", "Run": "Run", "Ditch": "Dtch"}
import os
out = json.load(open(f"kit/data/rivers_{m}_ne.json")) if os.path.exists(f"kit/data/rivers_{m}_ne.json") else {}
for nm in (sys.argv[2:] or C.get("nhd", [])):
    w = nm.split(); like = " ".join(w[:-1]) + " " + AB.get(w[-1], w[-1])
    segs, off = [], 0
    while True:
        q = {"where": f"NAME LIKE '{like}%' AND MTFCC = 'H3010'", "geometry": f"{lo0},{la0},{lo1},{la1}", "geometryType": "esriGeometryEnvelope", "inSR": 4326,
             "outSR": 4326, "spatialRel": "esriSpatialRelIntersects", "outFields": "NAME", "returnGeometry": "true",
             "maxAllowableOffset": J["meters_per_px"] / 111000 / 3, "f": "geojson", "resultOffset": off, "resultRecordCount": 1000}
        u = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Hydro/MapServer/0/query?" + urllib.parse.urlencode(q)
        d = None
        for k in range(6):
            try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=180)); break
            except Exception as e: print("retry", nm, e, flush=True); time.sleep(5 + 5 * k)
        if not d: break
        fs = d.get("features", [])
        for f in fs:
            g = f["geometry"]
            if not g: continue
            ls = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
            segs += [[[round(la, 5), round(lo, 5)] for lo, la in l] for l in ls]
        off += len(fs)
        if len(fs) < 1000 and not d.get("exceededTransferLimit"): break
    out[nm] = segs; print("tiger", nm, len(segs), sum(len(s) for s in segs), flush=True)
json.dump(out, open(f"kit/data/rivers_{m}.json", "w"))
