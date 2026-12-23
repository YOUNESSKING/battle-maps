"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from kingsmountain/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1[, max chaining gap deg])   _w = kmwide, _c = carolinas, _e = east
    "broad_w": ("kmwide", "Broad River", 34.6, 35.6, -82.4, -81.2), "catawba_w": ("kmwide", "Catawba River", 34.7, 35.9, -82.3, -80.7, 0.05), "green_w": ("kmwide", "Green River", 35.1, 35.4, -82.6, -81.9),
    "first_broad_w": ("kmwide", "First Broad River", 35.1, 35.7, -81.9, -81.4), "second_broad_w": ("kmwide", "Second Broad River", 35.1, 35.7, -82.1, -81.6),
    "pacolet_w": ("kmwide", "Pacolet River", 34.7, 35.3, -82.2, -81.4), "buffalo_creek_w": ("kmwide", "Buffalo Creek", 35.0, 35.7, -81.65, -81.30), "kings_creek_w": ("kmwide", "Kings Creek", 34.95, 35.3, -81.6, -81.3),
    "south_fork_w": ("kmwide", "South Fork Catawba River", 35.0, 35.7, -81.5, -80.9), "kings_creek": ("km14", "Kings Creek", 35.0, 35.3, -81.6, -81.3), "clark_fork": ("km14", "Clark Fork", 35.0, 35.3, -81.5, -81.2),
    "long_branch": ("kmridge", "Long Branch", 35.11, 35.17, -81.42, -81.34),
    "watauga_c": ("carolinas", "Watauga River", 36.0, 36.6, -82.7, -81.6, 0.05), "nolichucky_c": ("carolinas", "Nolichucky River", 35.8, 36.4, -83.4, -82.1, 0.05), "holston_c": ("carolinas", "Holston River", 35.8, 36.7, -84.2, -82.4, 0.06),
    "french_broad_c": ("carolinas", "French Broad River", 35.0, 36.1, -84.0, -82.3, 0.06), "catawba_c": ("carolinas", "Catawba River", 34.4, 35.9, -82.3, -80.7, 0.06), "wateree_c": ("carolinas", "Wateree River", 33.7, 34.6, -81.0, -80.4, 0.06),
    "yadkin_c": ("carolinas", "Yadkin River", 35.3, 36.4, -81.8, -80.0, 0.06), "pee_dee_c": ("carolinas", "Pee Dee River+Great Pee Dee River", 33.36, 35.4, -80.4, -79.0, 0.06), "broad_c": ("carolinas", "Broad River", 33.9, 35.6, -82.4, -80.9, 0.06),
    "pacolet_c": ("carolinas", "Pacolet River", 34.7, 35.3, -82.2, -81.4, 0.05), "saluda_c": ("carolinas", "Saluda River", 33.9, 35.0, -82.6, -81.0, 0.06), "haw_c": ("carolinas", "Haw River", 35.5, 36.4, -80.1, -79.0, 0.05),
    "eno_c": ("carolinas", "Eno River", 35.9, 36.3, -79.3, -78.7, 0.05), "dan_c": ("carolinas", "Dan River", 36.3, 36.9, -80.6, -78.6, 0.06), "savannah_c": ("carolinas", "Savannah River", 33.4, 34.6, -83.0, -81.4, 0.06), "tyger_c": ("carolinas", "Tyger River", 34.4, 35.0, -82.2, -81.3, 0.05),
    "ohio_e": ("east", "NE Ohio", 36.8, 40.8, -89.3, -80.0, 0.15), "tennessee_e": ("east", "NE Tennessee", 34.3, 37.1, -88.7, -83.8, 0.15), "cumberland_e": ("east", "NE Cumberland", 36.0, 37.2, -88.5, -83.0, 0.15), "kentucky_e": ("east", "NE Kentucky", 37.4, 38.8, -85.3, -83.6, 0.15),
    "potomac_e": ("east", "NE Potomac", 37.9, 39.8, -78.9, -76.2, 0.15), "james_e": ("east", "James River", 36.9, 38.0, -79.9, -76.2, 0.15), "thames_e": ("east", "NE Thames", 42.2, 43.4, -82.7, -80.5, 0.15), "yadkin_e": ("east", "NE Yadkin", 35.3, 36.4, -81.8, -80.0, 0.15),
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
