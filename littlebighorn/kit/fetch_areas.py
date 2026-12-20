"""WAYNE: water AREAS (polygons) for a map from the Census TIGERweb Areal Hydrography layer -> kit/data/areas_<map>.json
[{"name", "mtfcc", "km2", "ll": [[lat, lon], ...]}, ...] (outer rings only).
usage (from wayne/): python3 kit/fetch_areas.py <map>
Why: the Terrarium DEM is broken on the tidal Hudson (rectangular tile patches of 'land' in the river, river reaches at +1..13 m), and
NHD has no area polygon for the tidal Hudson; TIGER does. places.py feeds the polygons to water.py as `ponds` and the map sets
water.nosea (the DEM sea mask is not used). Kept: MTFCC H3010 stream/river + H2051 bay/estuary + H2053 ocean/sea with area >= the map's
`area_min` km2 (default 0.05), H2030 lakes only when their BASENAME is in places.py `area_lakes` (natural lakes; no reservoirs H2040)."""
import json, math, sys, time, urllib.parse, urllib.request
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from places import MAPS   # noqa
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); C = MAPS[m]
z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
la1, lo0 = p2l(-200, -200); la0, lo1 = p2l(3080, 1820)
amin = C.get("area_min", 0.05) * 1e6; lakes = set(C.get("area_lakes", []))
out = []; off = 0
while True:
    q = {"where": "MTFCC in ('H3010','H2051','H2053','H2030')", "geometry": f"{lo0},{la0},{lo1},{la1}", "geometryType": "esriGeometryEnvelope",
         "inSR": 4326, "outSR": 4326, "spatialRel": "esriSpatialRelIntersects", "outFields": "BASENAME,MTFCC,AREAWATER", "returnGeometry": "true",
         "maxAllowableOffset": J["meters_per_px"] / 111000 / 4, "f": "geojson", "resultOffset": off, "resultRecordCount": 1000}
    u = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Hydro/MapServer/1/query?" + urllib.parse.urlencode(q)
    d = None
    for k in range(6):
        try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=180)); break
        except Exception as e: print("retry", e, flush=True); time.sleep(5 + 5 * k)
    if d is None: raise SystemExit("TIGERweb failed")
    fs = d.get("features", [])
    for f in fs:
        p = f["properties"]; g = f["geometry"]
        if not g: continue
        if p["MTFCC"] == "H2030" and p.get("BASENAME") not in lakes: continue
        if p["MTFCC"] != "H2030" and (p.get("AREAWATER") or 0) < amin: continue
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        for pp in polys:
            out.append({"name": p.get("BASENAME"), "mtfcc": p["MTFCC"], "km2": round((p.get("AREAWATER") or 0) / 1e6, 3),
                        "ll": [[round(la, 5), round(lo, 5)] for lo, la in pp[0]]})
    off += len(fs); print(m, "features", len(fs), flush=True)
    if len(fs) < 1000 and not d.get("exceededTransferLimit"): break
json.dump(out, open(f"kit/data/areas_{m}.json", "w")); print(m, "polygons", len(out), "pts", sum(len(o["ll"]) for o in out), sorted({o["name"] or "-" for o in out}))
