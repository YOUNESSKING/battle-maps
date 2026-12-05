"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from custer/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1)   (Custer #23)
    "cedar_creek": ("cedar", "Cedar Creek", 38.97, 39.10, -78.45, -78.25), "north_fork": ("cedar", "North Fork Shenandoah River", 38.90, 39.05, -78.50, -78.15),
    "little_bighorn": ("lbh", "Little Bighorn River", 45.45, 45.62, -107.50, -107.30), "rock_creek": ("gettys", "Rock Creek", 39.75, 39.88, -77.25, -77.17),
    "appomattox": ("appo", "Appomattox River", 37.33, 37.42, -78.90, -78.70), "potomac": ("east", "Potomac River", 38.2, 39.7, -78.5, -76.9),
    "shenandoah": ("east", "North Fork Shenandoah River", 38.5, 39.1, -78.9, -78.1), "james": ("east", "James River", 37.3, 37.8, -79.2, -77.2),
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
json.dump(out, open("kit/data/river_lines.json", "w"))
