"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from stuart/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1)   (Stuart #25)
    "chickahominy": ("ride", "Chickahominy River", 37.40, 37.66, -77.45, -77.00), "pamunkey": ("ride", "Pamunkey River", 37.52, 37.80, -77.40, -76.95),
    "totopotomoy": ("ride", "Totopotomoy Creek", 37.62, 37.72, -77.40, -77.20), "matadequin": ("ride", "Matadequin Creek", 37.58, 37.70, -77.25, -77.10),
    "black_creek": ("ride", "Black Creek", 37.52, 37.62, -77.20, -77.05), "white_oak_swamp": ("ride", "White Oak Swamp", 37.45, 37.56, -77.35, -77.15),
    "beaverdam_creek": ("rich", "Beaverdam Creek", 37.58, 37.66, -77.38, -77.33), "upham_brook": ("rich", "Upham Brook", 37.56, 37.65, -77.50, -77.38),
    "gillies_creek": ("rich", "Gillies Creek", 37.50, 37.56, -77.43, -77.36), "boatswain_creek": ("rich", "Boatswain Creek", 37.56, 37.60, -77.32, -77.27),
    "james_w": ("penwide", "James River", 37.20, 37.60, -77.50, -76.60), "york": ("penwide", "York River", 37.10, 37.60, -76.85, -76.30),
    "mattaponi": ("penwide", "Mattaponi River", 37.50, 37.90, -77.20, -76.75),
    "rappahannock_c": ("chanc", "Rappahannock River", 38.25, 38.40, -77.65, -77.45), "rapidan": ("chanc", "Rapidan River", 38.30, 38.40, -77.80, -77.60),
    "wilderness_run": ("chanc", "Wilderness Run", 38.28, 38.36, -77.80, -77.68),
    "rappahannock_b": ("brandy", "Rappahannock River", 38.38, 38.62, -78.10, -77.60), "hazel": ("brandy", "Hazel River", 38.50, 38.65, -78.10, -77.80),
    "mountain_run": ("brandy", "Mountain Run", 38.40, 38.50, -78.05, -77.75),
    "potomac": ("east", "Potomac River", 38.2, 39.7, -78.3, -76.2), "susquehanna": ("east", "Susquehanna River", 39.5, 41.0, -77.1, -76.0),
    "rappahannock_e": ("east", "Rappahannock River", 37.6, 38.9, -78.2, -76.3), "james_e": ("east", "James River", 37.0, 37.8, -79.2, -76.4),
    "shenandoah": ("east", "Shenandoah River", 38.9, 39.4, -78.2, -77.7),
}
# hand centre-lines where the river is an AREA and has no named line in the fetched data: the James at Richmond (rich: TIGER area only)
HAND = {
    "james_r": [[37.5360, -77.5000], [37.5300, -77.4800], [37.5280, -77.4600], [37.5300, -77.4400], [37.5250, -77.4280], [37.5100, -77.4230], [37.4900, -77.4220],
                [37.4700, -77.4250], [37.4500, -77.4240]],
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
