"""River centre-lines for the carved river names (RIVER(...) in the kit): chains the fetched segments of each story river into one ordered
polyline (longest chain), resampled to ~60 points -> kit/data/river_lines.json (read by places.py RIVER_LINES).
usage (from geronimo/): python3 kit/river_lines.py   (after kit/fetch_rivers.py for the maps below)"""
import json, math
SRC = {   # key: (rivers_<map>.json, name, keep box lat0, lat1, lon0, lon1[, max chaining gap deg])   (Battle 29 Geronimo: border, apacheria, usa, gulf, sill)
    "san_pedro_b": ("border", "San Pedro River", 31.33, 32.95, -110.9, -110.0, 0.04), "gila_b": ("border", "Gila River", 32.6, 33.2, -110.9, -108.2, 0.04),
    "santa_cruz_b": ("border", "Santa Cruz River", 31.33, 32.6, -111.4, -110.8, 0.04), "san_simon_b": ("border", "San Simon River", 31.9, 32.9, -109.6, -109.0, 0.04),
    "rio_grande_b": ("border", "Rio Grande", 31.0, 33.1, -107.4, -105.3, 0.06), "bavispe_b": ("border", "NE Bavispe", 29.2, 31.2, -109.8, -108.4, 0.08),
    "yaqui_b": ("border", "NE Yaqui", 29.2, 30.5, -110.0, -109.0, 0.08), "agua_prieta_b": ("border", "NE Agua Prieta", 30.3, 31.34, -109.8, -109.0, 0.08),
    "casas_grandes_b": ("border", "NE Casas Grandes", 29.5, 31.3, -108.4, -107.2, 0.08), "sonora_b": ("border", "NE Sonora", 29.2, 31.0, -110.8, -110.0, 0.08),
    "gila_a": ("apacheria", "NE Gila", 32.5, 33.5, -114.6, -108.0, 0.15), "salt_a": ("apacheria", "NE Salt", 33.3, 34.0, -112.1, -109.8, 0.15),
    "san_pedro_a": ("apacheria", "NE San Pedro", 31.0, 33.0, -110.9, -110.0, 0.15), "rio_grande_a": ("apacheria", "NE Rio Grande", 29.5, 37.0, -107.5, -104.0, 0.15),
    "bavispe_a": ("apacheria", "NE Bavispe", 29.0, 31.0, -109.8, -108.3, 0.15), "yaqui_a": ("apacheria", "NE Yaqui", 27.5, 29.5, -110.5, -109.0, 0.15),
    "casas_grandes_a": ("apacheria", "NE Casas Grandes", 29.5, 31.3, -108.4, -107.2, 0.15), "colorado_a": ("apacheria", "NE Colorado", 31.5, 36.5, -115.0, -111.5, 0.15),
    "pecos_a": ("apacheria", "NE Pecos", 29.5, 35.5, -105.5, -101.5, 0.15), "santa_cruz_a": ("apacheria", "NE Santa Cruz", 31.3, 33.0, -112.0, -110.6, 0.15),
    "rio_grande_u": ("usa", "NE Rio Grande", 25.8, 37.0, -107.5, -97.1, 0.2), "red_u": ("usa", "NE Red", 31.0, 34.5, -100.0, -91.5, 0.2),
    "arkansas_u": ("usa", "NE Arkansas", 33.5, 39.0, -106.0, -91.0, 0.2), "mississippi_u": ("usa", "NE Mississippi", 29.0, 47.5, -96.0, -88.5, 0.2),
    "missouri_u": ("usa", "NE Missouri", 38.5, 48.5, -112.0, -90.0, 0.2), "ohio_u": ("usa", "NE Ohio", 36.8, 40.8, -89.3, -80.0, 0.2),
    "gila_u": ("usa", "NE Gila", 32.5, 33.5, -114.6, -108.0, 0.2),
    "mobile_g": ("gulf", "Mobile River", 30.65, 31.2, -88.2, -87.8, 0.03), "tensaw_g": ("gulf", "Tensaw River", 30.65, 31.2, -88.1, -87.7, 0.03),
    "tombigbee_g": ("gulf", "Tombigbee River", 31.0, 32.6, -88.6, -87.6, 0.03), "alabama_g": ("gulf", "Alabama River", 31.0, 32.6, -88.0, -86.0, 0.03),
    "escambia_g": ("gulf", "Escambia River", 30.5, 31.0, -87.5, -87.1, 0.03), "perdido_g": ("gulf", "Perdido River", 30.3, 31.0, -87.6, -87.3, 0.03),
    "east_cache_s": ("sill", "East Cache Creek", 34.47, 34.93, -98.6, -98.2, 0.01), "west_cache_s": ("sill", "West Cache Creek", 34.47, 34.93, -98.95, -98.4, 0.01),
    "medicine_bluff_s": ("sill", "Medicine Creek", 34.60, 34.80, -98.70, -98.36, 0.01), "beef_creek_s": ("sill", "Beef Creek", 34.66, 34.80, -98.45, -98.33, 0.01),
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
