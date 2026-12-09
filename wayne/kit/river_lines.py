"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from wayne/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1)   (Wayne #24)
    "powhatan_creek": ("green", "Powhatan Creek", 37.21, 37.28, -76.84, -76.76), "college_creek": ("green", "College Creek", 37.20, 37.28, -76.74, -76.66),
    "cedar_pond_brook": ("stony", "Cedar Pond Brook", 41.22, 41.27, -74.05, -73.97), "minisceongo": ("stony", "Minisceongo Creek", 41.20, 41.24, -74.05, -73.96),
    "croton": ("hwide", "Croton River", 41.17, 41.224, -73.90, -73.855),
    "ohio": ("east", "Ohio River", 38.0, 41.0, -86.0, -79.9), "allegheny": ("east", "Allegheny River", 40.4, 42.2, -80.1, -78.5),
    "monongahela": ("east", "Monongahela River", 39.4, 40.5, -80.3, -79.8), "delaware": ("east", "Delaware River", 39.6, 41.4, -75.6, -74.6),
    "susquehanna": ("east", "Susquehanna River", 39.5, 41.0, -77.1, -76.0), "potomac": ("east", "Potomac River", 38.4, 39.7, -78.3, -77.0),
"hudson_e": ("east", "Hudson River", 40.7, 42.7, -74.1, -73.6),
    "maumee_e": ("east", "Maumee River", 41.2, 41.7, -84.4, -83.4), "great_miami": ("east", "Great Miami River", 39.1, 40.4, -84.9, -84.1),
    "auglaize": ("east", "Auglaize River", 40.5, 41.3, -84.5, -84.0), "wabash": ("east", "Wabash River", 40.3, 41.0, -85.9, -84.6),
}
# hand centre-lines where the river is an AREA (TIGER polygons / the DEM) and has no named line: hudson (hwide + stony), maumee (the
# rapids, maumee map), james (green map); row/column mid-points of the water polygons (see PLACES_NOTES)
HAND = {
    "james_e": [[37.4138, -79.1423], [37.6000, -78.8500], [37.7800, -78.5000], [37.7500, -78.1600], [37.6500, -77.8500], [37.5500, -77.5000], [37.5385, -77.4343],
                [37.4500, -77.3900], [37.3700, -77.3600], [37.3100, -77.2700], [37.3100, -77.1500], [37.2600, -77.0000], [37.2100, -76.7800]],
    "hudson": [[41.4358, -73.9785], [41.4152, -73.9655], [41.3946, -73.9478], [41.3740, -73.9570], [41.3534, -73.9596], [41.3327, -73.9756], [41.3121, -73.9795],
               [41.2915, -73.9452], [41.2708, -73.9641], [41.2502, -73.9718], [41.2399, -73.9634], [41.2295, -73.9524], [41.2089, -73.9322], [41.1882, -73.9237],
               [41.1675, -73.8992], [41.1469, -73.8896], [41.1262, -73.8880], [41.1055, -73.8918], [41.0848, -73.8959], [41.0641, -73.8947], [41.0434, -73.8849]],
    "maumee": [[41.4788, -83.7427], [41.4845, -83.7358], [41.4884, -83.7182], [41.4942, -83.7136], [41.5000, -83.7140], [41.5077, -83.7110], [41.5154, -83.7105],
               [41.5231, -83.7093], [41.5289, -83.7043], [41.5347, -83.6995], [41.5405, -83.6911], [41.5462, -83.6802], [41.5520, -83.6687], [41.5579, -83.6497],
               [41.5636, -83.6367], [41.5694, -83.6269], [41.5751, -83.6092], [41.5809, -83.6059]],
    "james": [[37.2254, -76.8663], [37.2242, -76.8460], [37.2249, -76.8254], [37.2219, -76.8048], [37.2106, -76.7945], [37.1987, -76.7842], [37.1903, -76.7739],
              [37.1848, -76.7636], [37.1812, -76.7533], [37.1825, -76.7430]],
}
D = lambda a, b: math.hypot(a[0] - b[0], (a[1] - b[1]) * 0.83)
out = {}
for key, (m, nm, la0, la1, lo0, lo1) in SRC.items():
    segs = [[tuple(p) for p in s if la0 <= p[0] <= la1 and lo0 <= p[1] <= lo1] for s in json.load(open(f"kit/data/rivers_{m}.json")).get(nm, [])]
    segs = [s for s in segs if len(s) > 1]
    if not segs: print("none", key); continue
    L = lambda s: sum(D(s[i], s[i + 1]) for i in range(len(s) - 1))
    segs.sort(key=L, reverse=True); chain = list(segs.pop(0))
    while segs:
        best = None
        for i, s in enumerate(segs):
            for rev in (False, True):
                q = s[::-1] if rev else s
                for end in ("head", "tail"):
                    d = D(chain[-1], q[0]) if end == "tail" else D(chain[0], q[-1])
                    if best is None or d < best[0]: best = (d, i, q, end)
        if best[0] > 0.02: break
        _, i, q, end = best; segs.pop(i); chain = chain + list(q) if end == "tail" else list(q) + chain
    tot = L(chain); step = tot / 60; res = [chain[0]]; acc = 0
    for a, b in zip(chain, chain[1:]):
        acc += D(a, b)
        if acc >= step: res.append(b); acc = 0
    res.append(chain[-1]); out[key] = [[round(a, 5), round(b, 5)] for a, b in res]; print(key, len(chain), "->", len(res), "len %.2f deg" % tot)
out.update(HAND)
json.dump(out, open("kit/data/river_lines.json", "w"))
