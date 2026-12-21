"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from hancock/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1)   (Hancock #26: penwide + east from Stuart #25, gettys from Custer #23, gburg + wburg new)
    "james_w": ("penwide", "James River", 37.20, 37.60, -77.50, -76.60), "york": ("penwide", "York River", 37.10, 37.60, -76.85, -76.30),
    "mattaponi": ("penwide", "Mattaponi River", 37.50, 37.90, -77.20, -76.75), "pamunkey_p": ("penwide", "Pamunkey River", 37.52, 37.80, -77.40, -76.80),
    "chickahominy_p": ("penwide", "Chickahominy River", 37.25, 37.66, -77.45, -76.75),
    "potomac": ("east", "Potomac River", 38.2, 39.7, -78.3, -76.2), "susquehanna": ("east", "Susquehanna River", 39.5, 41.0, -77.1, -76.0),
    "rappahannock_e": ("east", "Rappahannock River", 37.6, 38.9, -78.2, -76.3), "james_e": ("east", "James River", 37.0, 37.8, -79.2, -76.4),
    "shenandoah": ("east", "Shenandoah River", 38.9, 39.4, -78.2, -77.7),
    "rock_creek": ("gettys", "Rock Creek", 39.75, 39.88, -77.25, -77.17),
    "rock_creek_g": ("gburg", "Rock Creek", 39.77, 39.85, -77.25, -77.17), "plum_run": ("gburg", "Plum Run", 39.78, 39.82, -77.25, -77.225),
    "willoughby_run": ("gburg", "Willoughby Run", 39.78, 39.85, -77.30, -77.24), "white_run": ("gburg", "White Run", 39.77, 39.82, -77.24, -77.17),
    "queens_creek": ("wburg", "Queen Creek", 37.27, 37.33, -76.72, -76.60), "college_creek": ("wburg", "College Creek", 37.20, 37.30, -76.76, -76.68),
    "cub_creek": ("wburg", "Cub Creek", 37.27, 37.30, -76.66, -76.63), "kings_creek": ("wburg", "Kings Creek", 37.24, 37.30, -76.66, -76.58),
}
# hand centre-lines where the river is an AREA with no named line: the tidal James and York on wburg (LOW, mid-channel by eye on the TIGER areas)
HAND = {
    "james_wb": [[37.2050, -76.7950], [37.2080, -76.7600], [37.2150, -76.7200], [37.2160, -76.6900], [37.2120, -76.6600], [37.2050, -76.6300], [37.1980, -76.6000]],
    "york_wb": [[37.3200, -76.6150], [37.3050, -76.5950], [37.2900, -76.5750], [37.2750, -76.5550]],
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
