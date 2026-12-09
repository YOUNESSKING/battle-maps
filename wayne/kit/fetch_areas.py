"""WAYNE: NHD water AREAS (polygons) for a map -> kit/data/areas_<map>.json [{"name", "ftype", "ll": [[lat, lon], ...]}, ...] (outer rings).
usage (from wayne/): python3 kit/fetch_areas.py <map>
Why: the Terrarium DEM is broken on the tidal Hudson (rectangular tile patches of 'land' in the river, river reaches at +1..13 m), so the
river is drawn from the NHD 'StreamRiver' / 'Estuary' / 'SeaOcean' polygons instead (places.py feeds them to water.py as `ponds`;
the map sets water.nosea so the DEM's own sea mask is not used). Layers: 9 = Area Large Scale (FTYPE 460 StreamRiver, 445 SeaOcean),
12 = Waterbody Large Scale (FTYPE 493 Estuary, 390 LakePond only when named in places.py `area_lakes`)."""
import json, math, sys, time, urllib.parse, urllib.request
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from places import MAPS   # noqa
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); C = MAPS[m]
z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
la1, lo0 = p2l(-200, -200); la0, lo1 = p2l(3080, 1820)
JOBS = [(9, "ftype in (460, 445)"), (12, "ftype = 493")] + ([(12, "gnis_name in (%s)" % ",".join("'%s'" % s for s in C["area_lakes"]))] if C.get("area_lakes") else [])
out = []
for layer, where in JOBS:
    off = 0
    while True:
        q = {"where": where, "geometry": f"{lo0},{la0},{lo1},{la1}", "geometryType": "esriGeometryEnvelope", "inSR": 4326, "outSR": 4326,
             "spatialRel": "esriSpatialRelIntersects", "outFields": "gnis_name,ftype", "returnGeometry": "true",
             "maxAllowableOffset": J["meters_per_px"] / 111000 / 4, "f": "geojson", "resultOffset": off, "resultRecordCount": 500}
        u = f"https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/{layer}/query?" + urllib.parse.urlencode(q)
        d = None
        for k in range(8):
            try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=180)); break
            except Exception as e: print("retry", layer, e, flush=True); time.sleep(5 + 5 * k)
        if d is None: raise SystemExit("NHD failed")
        fs = d.get("features", [])
        for f in fs:
            g = f["geometry"]
            if not g: continue
            polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
            for p in polys:
                out.append({"name": f["properties"].get("gnis_name"), "ftype": f["properties"].get("ftype"), "ll": [[round(la, 5), round(lo, 5)] for lo, la in p[0]]})
        off += len(fs); print(m, layer, where, "features", len(fs), flush=True)
        if len(fs) < 500 and not d.get("exceededTransferLimit"): break
json.dump(out, open(f"kit/data/areas_{m}.json", "w")); print(m, "polygons", len(out), "pts", sum(len(o["ll"]) for o in out))
