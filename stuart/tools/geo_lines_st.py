"""STUART: period roads + railroads as lat/lon polylines from the Census TIGERweb Transportation layers (the modern road or track that
follows the 1862-64 route), chained between two end points (Dijkstra over the fetched segments, ends snapped within 40 m) and simplified
(Douglas-Peucker) -> research/geo_lines.json {key: {"ll": [[lat, lon], ...], "src": ...}} (merged into research/GEO.json `lines`).
usage (from stuart/): python3 tools/geo_lines_st.py [key ...]   (cache: research/cache/tiger_*.json)"""
import hashlib, heapq, json, math, os, sys, time, urllib.parse, urllib.request
OUT = "research/geo_lines.json"; GAP = 60
def fetch(layer, where, bb):
    k = hashlib.md5(f"{layer}|{where}|{bb}".encode()).hexdigest()[:12]; f = f"research/cache/tiger_{k}.json"
    if os.path.exists(f): return json.load(open(f))
    la0, lo0, la1, lo1 = bb; segs, off = [], 0
    while True:
        q = {"where": where, "geometry": f"{lo0},{la0},{lo1},{la1}", "geometryType": "esriGeometryEnvelope", "inSR": 4326, "outSR": 4326,
             "spatialRel": "esriSpatialRelIntersects", "outFields": "NAME", "returnGeometry": "true", "f": "geojson", "resultOffset": off, "resultRecordCount": 1000}
        u = f"https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/{layer}/query?" + urllib.parse.urlencode(q)
        for a in range(6):
            try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=180)); break
            except Exception as e: print("retry", e, flush=True); time.sleep(5 + 5 * a)
        fs = d.get("features", [])
        for ft in fs:
            g = ft["geometry"]
            if not g: continue
            for l in (g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]): segs.append([[round(la, 6), round(lo, 6)] for lo, la in l])
        off += len(fs)
        if len(fs) < 1000 and not d.get("exceededTransferLimit"): break
    json.dump(segs, open(f, "w")); return segs
def dist(a, b):
    return math.hypot((a[0] - b[0]) * 111.2, (a[1] - b[1]) * 111.2 * math.cos(math.radians(a[0]))) * 1000
def route(segs, A, B):
    nodes, adj = [], {}
    def nid(p):
        key = (round(p[0] / 0.0003), round(p[1] / 0.0003))   # ~30 m snap grid
        if key not in grid: grid[key] = len(nodes); nodes.append(p)
        return grid[key]
    grid = {}
    for s in segs:
        for a, b in zip(s, s[1:]):
            i, j = nid(a), nid(b); w = dist(a, b)
            adj.setdefault(i, []).append((j, w)); adj.setdefault(j, []).append((i, w))
    # bridge small gaps (< 60 m) between segment ends
    ends = [i for i in adj if len(adj[i]) == 1]; cell = {}
    for i in ends: cell.setdefault((round(nodes[i][0] / 0.002), round(nodes[i][1] / 0.002)), []).append(i)
    for i in ends:
        cy, cx = round(nodes[i][0] / 0.002), round(nodes[i][1] / 0.002)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                for j in cell.get((cy + dy, cx + dx), []):
                    if i < j and dist(nodes[i], nodes[j]) < GAP:
                        w = dist(nodes[i], nodes[j]); adj[i].append((j, w)); adj[j].append((i, w))
    s = min(adj, key=lambda i: dist(nodes[i], A)); t = min(adj, key=lambda i: dist(nodes[i], B))
    D, prev, pq = {s: 0}, {}, [(0, s)]
    while pq:
        d, i = heapq.heappop(pq)
        if i == t: break
        if d > D.get(i, 1e18): continue
        for j, w in adj[i]:
            if d + w < D.get(j, 1e18): D[j] = d + w; prev[j] = i; heapq.heappush(pq, (d + w, j))
    if t not in D: return None, dist(nodes[s], A), dist(nodes[t], B)
    path = [t]
    while path[-1] != s: path.append(prev[path[-1]])
    return [nodes[i] for i in path[::-1]], dist(nodes[s], A), dist(nodes[t], B)
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; best, bi = 0, 0
    for i in range(1, len(pts) - 1):
        p = pts[i]; ax, ay = 0, 0
        bx, by = (b[1] - a[1]) * 111200 * math.cos(math.radians(a[0])), (b[0] - a[0]) * 111200
        px, py = (p[1] - a[1]) * 111200 * math.cos(math.radians(a[0])), (p[0] - a[0]) * 111200
        L = math.hypot(bx, by) or 1; d = abs(bx * py - by * px) / L
        if d > best: best, bi = d, i
    return dp(pts[:bi + 1], tol)[:-1] + dp(pts[bi:], tol) if best > tol else [a, b]
def W(*names): return "(" + " OR ".join(f"NAME LIKE '{n}'" for n in names) + ")"
# key: (vias [(lat, lon), ...], local road names (TIGER layer 8) added to the S1200 network of layer 6 | "rail:<NAME LIKE>", bbox la0 lo0 la1 lo1, tol m, note)
RICH = (37.5390, -77.4300); MECH = (37.6040, -77.3717); SEVENP = (37.5205, -77.3030); HANCH = (37.7665, -77.3703); ASHL = (37.7595, -77.4790)
OLDCH = (37.6445, -77.2211); TUNST = (37.5963, -77.1025); TALLEY = (37.5245, -77.0752); CCCH = (37.3436, -77.0711); PFORGE = (37.4424, -77.0440)
SPEC = {
  # ---- Richmond / the Chickahominy (rich, ride, penwide)
  "rich/mechanicsville_turnpike": ([(37.5520, -77.4150), MECH], ["Mechanicsville Tpke", "Mechanicsville Tpk%"], (37.53, -77.45, 37.63, -77.33), 15, "US 360 Mechanicsville Turnpike (the 1862 turnpike)"),
  "rich/nine_mile_road": ([(37.5404, -77.4100), (37.5505, -77.3390), (37.5320, -77.3150), SEVENP], ["%Nine Mile Rd"], (37.50, -77.45, 37.56, -77.28), 15, "VA 33 Nine Mile Road, Richmond - Fair Oaks - Seven Pines"),
  "rich/williamsburg_road": ([(37.5260, -77.4100), SEVENP, (37.5060, -77.1900)], ["%Williamsburg Rd"], (37.47, -77.45, 37.56, -77.15), 15, "US 60 Williamsburg Road, Richmond - Seven Pines - Bottom's Bridge"),
  "rich/old_cold_harbor_road": ([MECH, (37.5736, -77.2906), (37.5850, -77.2640)], ["%Cold Harbor Rd", "Watt House Rd"], (37.54, -77.38, 37.62, -77.24), 15, "VA 156 Cold Harbor Road, Mechanicsville - Gaines' Mill - Cold Harbor"),
  "rich/charles_city_road": ([(37.5200, -77.3900), (37.4600, -77.2000)], ["Charles City Rd"], (37.44, -77.45, 37.53, -77.15), 20, "Charles City Road"),
  "rich/darbytown_road": ([(37.5150, -77.4000), (37.4650, -77.3000)], ["Darbytown Rd"], (37.44, -77.45, 37.53, -77.25), 20, "Darbytown Road"),
  "rich/rr_york_river": ([(37.5330, -77.4150), (37.5080, -77.2660), TUNST, (37.5800, -77.0240), (37.5320, -76.8000)], "rail:Norfolk Southern%", (37.48, -77.46, 37.62, -76.78), 25,
                        "the Richmond & York River RR = the Norfolk Southern York River line (Richmond - Fair Oaks - Savage's - Dispatch - Tunstall - White House - West Point)"),
  # ---- the Ride (ride)
  "ride/brook_turnpike": ([(37.5530, -77.4380), (37.6430, -77.4601), ASHL], ["Brook Rd", "%Washington Hwy"], (37.53, -77.50, 37.80, -77.42), 40, "US 1 Brook Road / Washington Highway (the Brook Turnpike), Richmond - Yellow Tavern - Ashland"),
  "ride/ashland_hanover": ([ASHL, HANCH], ["%Patrick Henry Rd", "England St"], (37.73, -77.49, 37.79, -77.36), 40, "VA 54, Ashland - Hanover Court House"),
  "ride/hanover_mechanicsville": ([HANCH, MECH], ["Hanover Courthouse Rd", "Mechanicsville Tpke", "%Hwy 301"], (37.58, -77.42, 37.79, -77.33), 40, "US 301 Hanover Court House - Mechanicsville"),
  "ride/studley_road": ([HANCH, (37.6700, -77.3000), OLDCH], ["Studley Rd", "Old Church Rd", "Hanover Courthouse Rd", "%Hwy 301"], (37.62, -77.40, 37.79, -77.20), 40, "VA 606 Studley Road, US 301 - Haw's Shop - Totopotomoy Creek - Linney's - Old Church"),
  "ride/old_church_road": ([MECH, OLDCH], ["Old Church Rd", "%Cold Harbor Rd"], (37.58, -77.38, 37.66, -77.20), 40, "Old Church Road, Mechanicsville - Old Church"),
  "ride/old_church_tunstall": ([OLDCH, TUNST], ["Old Church Rd", "Tunstall Rd", "Tunstall Station Rd", "Kenmore Rd"], (37.55, -77.25, 37.66, -77.05), 40, "Old Church - Tunstall"),
  "ride/new_kent_route": ([TUNST, TALLEY], ["Old Church Rd", "Talleysville Rd", "Tunstall Rd"], (37.50, -77.15, 37.62, -77.02), 40, "Tunstall - Talleysville"),
  "ride/courthouse_road": ([TALLEY, PFORGE, CCCH], ["%Courthouse Rd", "Roxbury Rd"], (37.33, -77.15, 37.55, -76.95), 40, "VA 155 Talleysville - Providence Forge - Forge Bridge - Charles City Court House"),
  "ride/river_road": ([CCCH, (37.4300, -77.3200), (37.5260, -77.4100)], ["New Market Rd", "%Osborne Tpke"], (37.30, -77.45, 37.55, -77.05), 40, "VA 5 the River Road (New Market Road), Charles City Court House - Richmond"),
  "ride/rr_rfp": ([(37.5450, -77.4400), ASHL, (37.8601, -77.4641)], "rail:Csx%", (37.52, -77.52, 37.88, -77.40), 30, "RF&P = the CSX line Richmond - Ashland - Doswell (Hanover Junction)"),
  "ride/rr_vc": ([(37.5950, -77.4110), (37.6760, -77.3960), (37.7446, -77.3610), (37.7840, -77.4000)], "rail:Csx%", (37.50, -77.60, 37.90, -77.20), 30, "the Virginia Central RR = the CSX (ex-C&O) line Richmond - Atlee - Peake's - by Hanover Court House - Hanover Junction"),
  # ---- Chancellorsville (chanc): VA 3 = the Orange Turnpike; the period lanes by their modern / NPS names
  "chanc/turnpike": ([(38.3215, -77.7330), (38.3117, -77.6707), (38.3085, -77.6344), (38.2914, -77.5733), (38.2880, -77.5050)], ["Plank Rd"], (38.26, -77.75, 38.34, -77.49), 15,
                     "VA 3 = the Orange Turnpike (+ the Plank Road, together from Wilderness Church to Chancellorsville), Wilderness Church - Dowdall's - Chancellorsville - Zoan Church"),
  "chanc/plank_sw": ([(38.3110, -77.6640), (38.2800, -77.7400)], ["Orange Plank Rd", "Co Rd 621", "State Rte 621"], (38.26, -77.76, 38.33, -77.64), 15, "Orange Plank Road (VA 621) SW from Dowdall's"),
  "chanc/plank_east": ([(38.3070, -77.6320), (38.2820, -77.5900)], ["Old Plank Rd", "Plank Rd", "Co Rd 610", "State Rte 610"], (38.25, -77.65, 38.32, -77.49), 15, "the Orange Plank Road east of Chancellorsville (Old Plank Road)"),
  "chanc/elys_ford_road": ([(38.3085, -77.6344), (38.3172, -77.6374), (38.3590, -77.6852)], ["Elys Ford Rd", "Old Elys Ford Rd", "Bullock Rd", "Co Rd 610", "State Rte 610"], (38.30, -77.70, 38.37, -77.62), 15, "Ely's Ford Road (VA 610), Chancellorsville - Bullock house - Ely's Ford"),
  "chanc/us_ford_road": ([(38.3172, -77.6374), (38.3330, -77.6350), (38.3700, -77.6150)], ["US Ford Rd", "Us Ford Rd", "Bullock Rd", "Co Rd 610", "Elys Ford Rd"], (38.30, -77.66, 38.38, -77.58), 15, "United States Ford Road (Bullock road north to the ford)"),
  "chanc/furnace_road": ([(38.2820, -77.5900), (38.2887, -77.6482), (38.2700, -77.6800)], ["Furnace Rd", "Jackson Trl%", "Old Plank Rd", "Catharpin Rd", "Brock Rd"], (38.25, -77.72, 38.31, -77.58), 15, "Furnace Road + Jackson Trail (the flank march past Catharine Furnace)"),
  "chanc/hazel_grove_lane": ([(38.2887, -77.6482), (38.3036, -77.6516), (38.3072, -77.6431)], ["Stuart Dr", "Sickles Dr", "Slocum Dr", "Furnace Rd", "Hooker Dr"], (38.28, -77.67, 38.32, -77.63), 15, "the lane Catharine Furnace - Hazel Grove - Fairview (NPS Stuart Drive)"),
  "chanc/mine_road": ([(38.3000, -77.6000), (38.3216, -77.5980), (38.3400, -77.5500)], ["Co Rd 618", "State Rte 618", "Mine Rd", "Old Mineral Springs Rd"], (38.29, -77.62, 38.36, -77.50), 20, "Mine Road (VA 618) north from the Turnpike"),
  # ---- Brandy Station (brandy): the O&A = the Norfolk Southern line; the fords by their roads
  "brandy/rr_oa": ([(38.4600, -78.0300), (38.4733, -77.9961), (38.5018, -77.8936), (38.5337, -77.8081), (38.5800, -77.7600)], "rail:Norfolk Southern%", (38.40, -78.10, 38.62, -77.62), 15,
                   "the Orange & Alexandria RR = the Norfolk Southern line (Culpeper - Brandy Station - Rappahannock Station / Remington)"),
  "brandy/culpeper_road": ([(38.4733, -77.9961), (38.5018, -77.8936), (38.5337, -77.8081)], ["James Monroe Hwy", "%Hwy 29", "%Hwy 15", "Brandy Rd", "Alanthus Rd", "Main St"], (38.44, -78.05, 38.56, -77.78), 25,
                         "the road Culpeper - Brandy Station - Rappahannock Station beside the railroad (US 15/29 + Brandy Rd)"),
  "brandy/beverly_ford_road": ([(38.5018, -77.8936), (38.5095, -77.8795), (38.5217, -77.8657), (38.5374, -77.8519)], ["Beverly Ford Rd", "St James Church Rd", "Fleetwood Heights Rd", "Alanthus Rd", "Brandy Rd"], (38.49, -77.91, 38.56, -77.83), 15,
                              "Beverly Ford Road: Brandy Station - Fleetwood Hill - St. James Church - Beverly's Ford"),
  "brandy/kellys_ford_road": ([(38.5018, -77.8936), (38.4773, -77.7800)], ["Kellys Ford Rd", "Brandy Rd", "Edwards Shop Rd", "Carrico Mills Rd", "Stevensburg Rd", "Alanthus Rd", "Main St", "James Monroe Hwy", "%Hwy 29", "%Hwy 15", "Elkwood Rd", "Old Kellys Ford Rd"], (38.42, -77.95, 38.53, -77.74), 20, "Brandy Station - Kelly's Ford"),
  "brandy/stevensburg_road": ([(38.5018, -77.8936), (38.4432, -77.8997)], ["Stevensburg Rd", "Brandy Rd", "Germanna Hwy", "Alanthus Rd", "Main St", "James Monroe Hwy", "%Hwy 29", "%Hwy 15", "Batna Rd"], (38.42, -77.95, 38.53, -77.84), 20, "Brandy Station - Stevensburg"),
  "brandy/stevensburg_culpeper": ([(38.4733, -77.9961), (38.4432, -77.8997), (38.4500, -77.8000)], ["Germanna Hwy", "Carrico Mills Rd", "Kellys Ford Rd", "Raccoon Ford Rd"], (38.40, -78.05, 38.50, -77.76), 25, "Culpeper - Stevensburg - toward Kelly's Ford (VA 3)"),
  "brandy/welford_road": ([(38.5217, -77.8657), (38.5600, -77.8900)], ["Welfords Ford Rd", "St James Church Rd", "Beverly Ford Rd", "Freemans Ford Rd"], (38.50, -77.95, 38.62, -77.83), 25, "the road St. James Church - Welford's Ford (Hazel River)"),
  # ---- the Peninsula (penwide, z11)
  "penwide/williamsburg_road": ([(37.5260, -77.4100), (37.5060, -77.1900), (37.5179, -76.9784), (37.2712, -76.7000), (37.2379, -76.5081)], ["%Williamsburg Rd", "Pocahontas Trl", "New Kent Hwy", "Richmond Rd", "%Hwy 60"], (37.15, -77.50, 37.60, -76.45), 120,
                                "US 60 the Williamsburg Road + the Stage road, Richmond - Bottom's Bridge - New Kent CH - Williamsburg - Yorktown"),
  "penwide/yorktown_hampton": ([(37.2379, -76.5081), (37.1000, -76.4300), (37.0264, -76.3443), (37.0043, -76.3070)], ["George Washington Memorial Hwy", "Mercury Blvd", "Big Bethel Rd", "Kecoughtan Rd", "%Hwy 17", "Victoria Blvd", "Mallory St", "Fort Monroe Rd"], (36.95, -76.60, 37.30, -76.25), 120, "Yorktown - Big Bethel - Hampton - Fort Monroe"),
  "penwide/rr_petersburg": ([(37.5300, -77.4300), (37.2279, -77.4019)], "rail:Csx%", (37.15, -77.50, 37.56, -77.30), 120, "the Richmond & Petersburg RR (CSX)"),
}
def network(loc, bb):
    if isinstance(loc, str): return fetch(9, f"NAME LIKE '{loc[5:]}'", bb)
    return fetch(6, "1=1", bb) + (fetch(8, W(*loc), bb) if loc else [])
if __name__ == "__main__":
    out = json.load(open(OUT)) if os.path.exists(OUT) else {}
    for k, (vias, loc, bb, tol, note) in SPEC.items():
        if sys.argv[1:] and k not in sys.argv[1:]: continue
        segs = network(loc, bb); p = []; bad = False
        for A, B in zip(vias, vias[1:]):
            q, da, db = route(segs, A, B)
            if not q: print("NO ROUTE", k, A, B, int(da), int(db)); bad = True; break
            if max(da, db) > 300: print("  far snap", k, A, B, int(da), int(db))
            p += q if not p else q[1:]
        if bad: continue
        where = loc if isinstance(loc, str) else "S1200 + " + ", ".join(loc)
        s = dp(p, tol); da = db = 0; L = sum(dist(a, b) for a, b in zip(p, p[1:]))
        out[k] = {"ll": [[round(a, 5), round(b, 5)] for a, b in s], "src": f"TIGERweb Transportation ({where}), routed + simplified {tol} m", "note": note}
        print(f"{k}: {len(segs)} segs -> {len(p)} pts -> {len(s)}  {L/1000:.1f} km  snap A {da:.0f} m B {db:.0f} m", flush=True)
    json.dump(out, open(OUT, "w"), indent=0)
