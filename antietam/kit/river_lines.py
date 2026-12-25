"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from kingsmountain/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (map, "GNIS name", lat0, lat1, lon0, lon1[, largest gap to chain, degrees])
    "potomac_h": ("home", "Potomac River", 37.9, 39.8, -78.8, -76.2, 0.1), "susquehanna_h": ("home", "Susquehanna River", 39.4, 41.3, -77.2, -75.9, 0.1), "shenandoah_h": ("home", "Shenandoah River", 38.8, 39.4, -78.3, -77.7, 0.05),
    "antietam_h": ("home", "Antietam Creek", 39.3, 39.9, -77.9, -77.4, 0.05), "monocacy_h": ("home", "Monocacy River", 39.1, 39.8, -77.6, -77.1, 0.05), "patapsco_h": ("home", "Patapsco River", 39.1, 39.5, -77.0, -76.4, 0.05),
    "potomac_w": ("wide", "Potomac River", 39.0, 39.8, -78.8, -76.7, 0.05), "antietam_w": ("wide", "Antietam Creek", 39.3, 39.9, -77.9, -77.4, 0.05), "monocacy_w": ("wide", "Monocacy River", 39.1, 39.8, -77.6, -77.1, 0.05), "shenandoah_w": ("wide", "Shenandoah River", 39.0, 39.4, -78.1, -77.7, 0.05),
    "potomac_f": ("field", "Potomac River", 39.40, 39.52, -77.87, -77.60), "antietam_f": ("field", "Antietam Creek", 39.40, 39.52, -77.80, -77.60),
    "antietam_n": ("north", "Antietam Creek", 39.465, 39.50, -77.78, -77.71), "antietam_l": ("lane", "Antietam Creek", 39.455, 39.49, -77.78, -77.70), "antietam_b": ("bridge", "Antietam Creek", 39.43, 39.47, -77.78, -77.70),
}
HAND = {}
D = lambda a, b: math.hypot(a[0] - b[0], (a[1] - b[1]) * 0.83)
out = {}
for key, (m, nm, la0, la1, lo0, lo1, *gap) in SRC.items():
    GAP = gap[0] if gap else 0.02
    if not __import__("os").path.exists(f"kit/data/rivers_{m}.json"): print("no map", key); continue
    segs = [[tuple(p) for p in s if la0 <= p[0] <= la1 and lo0 <= p[1] <= lo1] for n_ in nm.split("+") for s in json.load(open(f"kit/data/rivers_{m}.json")).get(n_, [])]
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
        if best[0] > GAP: break
        _, i, q, end = best; segs.pop(i); chain = chain + list(q) if end == "tail" else list(q) + chain
    tot = L(chain); step = tot / 60; res = [chain[0]]; acc = 0
    for a, b in zip(chain, chain[1:]):
        acc += D(a, b)
        if acc >= step: res.append(b); acc = 0
    res.append(chain[-1]); out[key] = [[round(a, 5), round(b, 5)] for a, b in res]; print(key, len(chain), "->", len(res), "len %.2f deg" % tot)
out.update(HAND)
json.dump(out, open("kit/data/river_lines.json", "w"))
