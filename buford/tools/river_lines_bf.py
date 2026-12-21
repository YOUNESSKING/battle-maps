"""BUFORD #28: appends carved-river centre-lines for the new maps to kit/data/river_lines.json (same chain/resample method as kit/river_lines.py).
usage (from buford/): python3 tools/river_lines_bf.py"""
import json, math
SRC = {"marsh_creek": ("gettys", "Marsh Creek", 39.80, 39.87, -77.325, -77.25), "bull_run": ("manassas", "Bull Run", 38.74, 38.90, -77.56, -77.40),
       "broad_run": ("manassas", "Broad Run", 38.74, 38.84, -77.75, -77.60), "bull_run_n": ("nva", "Bull Run", 38.74, 38.90, -77.56, -77.40)}
D = lambda a, b: math.hypot(a[0] - b[0], (a[1] - b[1]) * 0.78)
out = json.load(open("kit/data/river_lines.json"))
for key, (m, nm, la0, la1, lo0, lo1) in SRC.items():
    try: raw = json.load(open(f"kit/data/rivers_{m}.json")).get(nm, [])
    except Exception: print("no file", m); continue
    segs = [[tuple(p) for p in s if la0 <= p[0] <= la1 and lo0 <= p[1] <= lo1] for s in raw]; segs = [s for s in segs if len(s) > 1]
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
