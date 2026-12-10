"""STUART: NHD flowlines (layer 6) for a few names merged into kit/data/rivers_<map>.json (the TIGERweb linear layer has no line for a river it
draws as an area: the Rappahannock, Rapidan, Hazel, James, York). usage (from stuart/): python3 tools/nhd_merge_st.py <map> "Name" ..."""
import json, math, sys, time, urllib.parse, urllib.request, os
m = sys.argv[1]; J = json.load(open(f"assets/{m}.json")); z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
la1, lo0 = p2l(-200, -200); la0, lo1 = p2l(3080, 1820)
f = f"kit/data/rivers_{m}.json"; out = json.load(open(f)) if os.path.exists(f) else {}
for nm in sys.argv[2:]:
    q = {"where": f"gnis_name='{nm}'", "geometry": f"{lo0},{la0},{lo1},{la1}", "geometryType": "esriGeometryEnvelope", "inSR": 4326, "outSR": 4326,
         "spatialRel": "esriSpatialRelIntersects", "outFields": "gnis_name", "returnGeometry": "true", "maxAllowableOffset": J["meters_per_px"] / 111000 / 3, "f": "geojson"}
    u = f"https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/{4 if z <= 10 else 6}/query?" + urllib.parse.urlencode(q); d = None
    for k in range(3):
        try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=600)); break
        except Exception as e: print("retry", nm, e, flush=True); time.sleep(5)
    if not d: continue
    segs = []
    for ft in d.get("features", []):
        g = ft["geometry"]
        if g: segs += [[[round(la, 5), round(lo, 5)] for lo, la in l] for l in (g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]])]
    out[nm] = segs; print("nhd", m, nm, len(segs), sum(len(s) for s in segs), flush=True)
    json.dump(out, open(f, "w"))
