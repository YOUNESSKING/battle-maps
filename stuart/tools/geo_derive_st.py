"""STUART: derived GEO points -> research/geo_derived.json (merged into research/GEO.json by tools/geo_build_st.py): road x river crossings
(bridges, fords) and stations snapped onto the period track. Inputs: research/geo_lines.json + kit/data/rivers_<map>.json (NHD).
usage (from stuart/): python3 tools/geo_derive_st.py"""
import json, math
L = {k: v["ll"] for k, v in json.load(open("research/geo_lines.json")).items()}
def riv(m, nm): return [s for s in json.load(open(f"kit/data/rivers_{m}.json")).get(nm, [])]
def xy(p, la0=37.5): return (p[1] * 111.2 * math.cos(math.radians(la0)), p[0] * 111.2)
def segx(a, b, c, d):
    (x1, y1), (x2, y2), (x3, y3), (x4, y4) = xy(a), xy(b), xy(c), xy(d)
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    if abs(den) < 1e-12: return None
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den; u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den
    return (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])) if 0 <= t <= 1 and 0 <= u <= 1 else None
def cross(line, segs, hint=None):
    hits = []
    for a, b in zip(line, line[1:]):
        for s in segs:
            for c, d in zip(s, s[1:]):
                p = segx(a, b, c, d)
                if p: hits.append(p)
    if not hits: return None
    return min(hits, key=lambda p: dkm(p, hint)) if hint else hits[0]
def dkm(a, b): x1, y1 = xy(a); x2, y2 = xy(b); return math.hypot(x1 - x2, y1 - y2)
def snap(p, lines):
    best = None
    for s in lines:
        for a, b in zip(s, s[1:]):
            (ax, ay), (bx, by), (px, py) = xy(a), xy(b), xy(p)
            L2 = (bx - ax) ** 2 + (by - ay) ** 2 or 1e-12; t = max(0, min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / L2))
            q = (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]))
            if best is None or dkm(q, p) < best[1]: best = (q, dkm(q, p))
    return best
out = {}
def put(k, p, src, acc, note=""):
    out[k] = {"ll": [round(p[0], 5), round(p[1], 5)], "src": src, "acc_m": acc}
    if note: out[k]["note"] = note
    print(k, out[k]["ll"], src[:90])
RR = [L["rich/rr_york_river"]]
q, d = snap((37.5963, -77.1025), RR); put("ride/tunstalls_station", q, f"derived: Tunstall hamlet (osm node 158271998) snapped onto the R&YR track ({d*1000:.0f} m)", 1000, "LOW-MED")
q, d = snap((37.5078, -77.2656), RR); put("rich/savage_station", q, f"derived: FACTS_A marker 37.50775,-77.26561 snapped onto the R&YR track ({d*1000:.0f} m)", 300)
p = cross(L["rich/nine_mile_road"], RR, (37.5330, -77.3330)); put("rich/fair_oaks_station", p, "derived: Nine Mile Road x the R&YR (Fair Oaks Station stood at this crossing)", 250)
for k, m, line, nm, what in [("ride/forge_bridge", "ride", "ride/courthouse_road", "Chickahominy River", "VA 155 (the Forge road) x the Chickahominy"),
                             ("rich/bottoms_bridge", "ride", "rich/williamsburg_road", "Chickahominy River", "US 60 the Williamsburg Road x the Chickahominy"),
                             ("rich/mechanicsville_bridge", "rich", "rich/mechanicsville_turnpike", "Chickahominy River", "the Mechanicsville Turnpike x the Chickahominy"),
                             ("ride/totopotomoy_crossing", "ride", "ride/studley_road", "Totopotomoy Creek", "Studley Road x the Totopotomoy")]:
    p = cross(L[line], riv(m, nm))
    if p: put(k, p, f"derived: {what} (TIGER road line x NHD flowline)", 200)
    else: print("NO CROSSING", k)
# Sycamore Springs: ~1 mile upstream of the Forge Bridge (FACTS_A), along the NHD channel
if "ride/forge_bridge" in out:
    f = tuple(out["ride/forge_bridge"]["ll"]); segs = riv("ride", "Chickahominy River")
    pts = sorted([tuple(p) for s in segs for p in s if 1.3 < dkm(p, f) < 1.9 and p[1] < f[1] + 0.005], key=lambda p: abs(dkm(p, f) - 1.6))
    if pts: put("ride/sycamore_springs", pts[0], "derived: the Chickahominy channel ~1.6 km upstream (NW) of the Forge Bridge (FACTS_A: 'about a mile upstream')", 800, "LOW")
# fords at the end of their roads
for k, m, nm, p0, what in [("chanc/us_ford", "chanc", "Rappahannock River", tuple(L["chanc/us_ford_road"][-1]), "the end of the United States Ford Road"),
                           ("brandy/beverlys_ford", "brandy", "Rappahannock River", (38.5374, -77.8522), "the Beverly Ford Road (HMdb marker 317580)")]:
    s = riv(m, nm)
    if s: q, d = snap(p0, s); put(k, q, f"derived: nearest Rappahannock channel point (NHD) to {what} ({d*1000:.0f} m)", 300 if d < 1 else 700)
    else: print("no river", k)
json.dump(out, open("research/geo_derived.json", "w"), indent=1)
