"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from littlebighorn/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1[, max chaining gap deg])   (Battle 27: lbh from Custer #23, lbwide / plains / hills / usa new)
    "little_bighorn": ("lbh", "Little Bighorn River", 45.45, 45.62, -107.50, -107.30),
    "little_bighorn_w": ("lbwide", "Little Bighorn River", 45.00, 45.75, -107.70, -107.20), "bighorn_w": ("lbwide", "Bighorn River", 45.10, 45.80, -108.10, -107.50),
    "rosebud_w": ("lbwide", "Rosebud Creek", 45.00, 45.80, -107.10, -106.50), "tongue_w": ("lbwide", "Tongue River", 45.00, 45.80, -106.90, -106.20),
    "reno_creek_w": ("lbwide", "Reno Creek", 45.40, 45.56, -107.40, -107.15),
    "missouri_p": ("plains", "Missouri River", 42.5, 48.5, -110.5, -97.5, 0.08), "yellowstone_p": ("plains", "Yellowstone River", 45.5, 48.2, -110.0, -103.9, 0.08),
    "powder_p": ("plains", "Powder River", 44.0, 46.8, -106.8, -105.0, 0.08), "tongue_p": ("plains", "Tongue River", 44.8, 46.5, -107.2, -105.8, 0.08),
    "bighorn_p": ("plains", "Bighorn River", 44.0, 46.2, -108.5, -107.2, 0.08), "rosebud_p": ("plains", "Rosebud Creek", 45.0, 46.3, -107.0, -106.4, 0.08),
    "little_missouri_p": ("plains", "Little Missouri River", 44.6, 47.6, -104.8, -102.2, 0.08), "cheyenne_p": ("plains", "Cheyenne River", 43.2, 45.0, -104.5, -100.6, 0.08),
    "belle_fourche_p": ("plains", "Belle Fourche River", 44.3, 44.9, -104.5, -102.4, 0.08), "white_p": ("plains", "White River", 43.0, 44.0, -103.5, -99.5, 0.08),
    "north_platte_p": ("plains", "North Platte River", 41.0, 42.9, -106.0, -101.0, 0.08), "niobrara_p": ("plains", "Niobrara River", 42.3, 43.0, -103.5, -98.3, 0.08),
    "milk_p": ("plains", "Milk River", 47.9, 49.0, -112.0, -106.2, 0.08),
    "cheyenne_h": ("hills", "Cheyenne River", 43.0, 44.8, -104.5, -101.0, 0.04), "belle_fourche_h": ("hills", "Belle Fourche River", 44.3, 45.0, -104.5, -102.0, 0.04),
    "white_h": ("hills", "White River", 42.8, 44.0, -103.6, -100.5, 0.04), "french_creek_h": ("hills", "French Creek", 43.55, 43.85, -103.85, -103.10, 0.03),
    "rapid_creek_h": ("hills", "Rapid Creek", 43.95, 44.20, -103.90, -102.90, 0.03), "niobrara_h": ("hills", "Niobrara River", 42.0, 43.0, -104.2, -100.5, 0.04),
    "missouri_u": ("usa", "NE Missouri", 38.5, 48.5, -112.0, -90.0, 0.15), "mississippi_u": ("usa", "NE Mississippi", 29.0, 47.5, -96.0, -88.5, 0.15),
    "ohio_u": ("usa", "NE Ohio", 36.8, 40.8, -89.3, -80.0, 0.15), "yellowstone_u": ("usa", "NE Yellowstone", 45.5, 48.2, -110.0, -103.9, 0.15),
}
HAND = {}
D = lambda a, b: math.hypot(a[0] - b[0], (a[1] - b[1]) * 0.83)
out = {}
for key, (m, nm, la0, la1, lo0, lo1, *gap) in SRC.items():
    GAP = gap[0] if gap else 0.02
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
        if best[0] > GAP: break
        _, i, q, end = best; segs.pop(i); chain = chain + list(q) if end == "tail" else list(q) + chain
    tot = L(chain); step = tot / 60; res = [chain[0]]; acc = 0
    for a, b in zip(chain, chain[1:]):
        acc += D(a, b)
        if acc >= step: res.append(b); acc = 0
    res.append(chain[-1]); out[key] = [[round(a, 5), round(b, 5)] for a, b in res]; print(key, len(chain), "->", len(res), "len %.2f deg" % tot)
out.update(HAND)
json.dump(out, open("kit/data/river_lines.json", "w"))
