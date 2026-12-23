"""PRINT B of the carolinas sheet: the period roads, traced from sources and moved onto our map -> research/ROADS_carolinas_B.json (map px of `carolinas` + lat/lon,
each road with its source and accuracy). usage (from kingsmountain/): python3 tools/print_roads_km.py OVT.geojson
Sources: (M) Henry Mouzon, An Accurate Map of North and South Carolina, London 1775, Library of Congress, item 74692513, the DOUBLE-LINE roads, traced on full-resolution
crops in two scans: L = our crop loc_mouzon1775_crop_kingsmountain.jpg (px + 2883,1897), B = IIIF image ar139402. Each scan is tied to our map by control
points (towns + river mouths) with a thin-plate spline, then the ends are put on the true places. (N) the NPS Overmountain Victory NHT historic route."""
import json, math, sys
import numpy as np
from scipy.interpolate import RBFInterpolator
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from proj import ll2px, px2ll
G = json.load(open("research/GEO.json"))["points"]; R = json.load(open("kit/data/rivers_carolinas.json")); M = "carolinas"
P = lambda k: np.array(ll2px(M, *G[k]["ll"]), float)
SAL = np.array([1542.8, 623.5])
def line(n): return max(([np.array([ll2px(M, *q) for q in s], float) for s in R[n]]), key=len)
def mouth(a, b):
    B = line(b); A = min((np.array([ll2px(M, *q) for q in s], float) for s in R[a]), key=lambda A: min(np.hypot(*(B - e).T).min() for e in (A[0], A[-1]))); D = np.hypot(*(A[:, None] - B[None]).transpose(2, 0, 1)); i = np.unravel_index(D.argmin(), D.shape); print("mouth", a, "/", b, B[i[1]].round(), "gap %.1f" % D.min()); return B[i[1]]
CL = [((6920, 2495), SAL), ((6185, 3510), P("kmw/charlotte")), ((5780, 3840), mouth("South Fork Catawba River", "Catawba River")), ((5095, 4585), mouth("Pacolet River", "Broad River")),
      ((4650, 3795), mouth("First Broad River", "Broad River")), ((4290, 3650), mouth("Second Broad River", "Broad River")), ((4240, 3540), mouth("Green River", "Broad River")), ((4450, 2280), P("ca/quaker_meadows"))]
CB = [((7037, 2525), SAL), ((9640, 1575), P("ca/hillsborough")), ((7440, 1435), P("ca/bethabara")), ((7545, 1570), P("ca/salem")), ((6975, 2230), mouth("South Yadkin River", "Yadkin River")),
      ((9850, 2710), mouth("Deep River", "Haw River")), ((6948, 6140), P("ca/camden")), ((6375, 5485), mouth("Fishing Creek", "Catawba River")), ((4480, 6510), P("ca/ninety_six")),
      ((5271, 5898), mouth("Enoree River", "Broad River")), ((5263, 5726), mouth("Tyger River", "Broad River")), ((6125, 6830), mouth("Saluda River", "Broad River")), ((8260, 730), mouth("Mayo River", "Dan River"))]
# the two scans of the same print differ by (+100, +95) px at the centre: a few points of each serve the other, so both warps agree in the overlap
CL += [((x - 100, y - 95), t) for (x, y), t in CB if (x, y) in ((6375, 5485), (6948, 6140), (5263, 5726), (7440, 1435), (4480, 6510))]
CB += [((x + 100, y + 95), t) for (x, y), t in CL[:8] if (x, y) in ((6185, 3510), (5780, 3840), (4240, 3540), (4450, 2280))]
def tps(C, nm):
    a = np.array([c[0] for c in C], float); b = np.array([c[1] for c in C], float); f = RBFInterpolator(a / 1000, b, kernel="thin_plate_spline", smoothing=0.02); e = np.hypot(*(f(a / 1000) - b).T)
    lo = [];                                                               # leave-one-out = the honest accuracy of the trace between the control points
    for i in range(len(a)): k = np.arange(len(a)) != i; lo.append(np.hypot(*(RBFInterpolator(a[k] / 1000, b[k], kernel="thin_plate_spline", smoothing=0.02)(a[i:i + 1] / 1000)[0] - b[i])))
    print(nm, "fit max %.1f px, leave-one-out median %.1f max %.1f px (4 px = 1 km)" % (e.max(), np.median(lo), max(lo))); return (lambda p: f(np.asarray(p, float) / 1000)), float(np.median(lo))
fL, eL = tps(CL, "L"); fB, eB = tps(CB, "B")
def snap(p, a=None, b=None, reach=45):   # put the ends on the true places, the correction fades along the road
    p = np.array(p); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    if a is not None: p = p + (np.array(a) - p[0]) * np.clip(1 - d / max(reach, 3 * math.dist(a, p[0])), 0, 1)[:, None]
    if b is not None: p = p + (np.array(b) - p[-1]) * np.clip(1 - (d[-1] - d) / max(reach, 3 * math.dist(b, p[-1])), 0, 1)[:, None]
    return p
MZ = "Mouzon 1775 (LoC 74692513), double-line road"; acc = round(max(eL, eB) / 4 * 1000)
X, src = {}, {}
def add(k, p, s, a=acc): X[k] = np.array(p); src[k] = (s, a)
wag = fB([(7037, 2525), (7170, 2390), (7290, 2370), (7345, 2300), (7335, 2230), (7400, 2130), (7480, 2010), (7462, 1820), (7455, 1700), (7470, 1615), (7545, 1570)])
add("wagon_road_salem_salisbury", snap(wag, SAL, P("ca/salem")), MZ + ": Salisbury, the Yadkin crossing (Trading Ford), Swearing and Abbots Creek, Salem. The Great Wagon Road (SC Encyclopedia; NC Way We Lived map).")
jW = X["wagon_road_salem_salisbury"][-2]
add("wagon_road_bethabara", snap(fB([(7470, 1615), (7440, 1560), (7400, 1470), (7440, 1435)]), jW, P("ca/bethabara")), MZ + ": the branch to Bethabara.")
jT = X["wagon_road_salem_salisbury"][6]
tr = fB([(7480, 2010), (7495, 2180), (7570, 2225), (7700, 2190), (7900, 2190), (8050, 2270), (8200, 2230), (8330, 2200), (8440, 2160), (8540, 2090), (8600, 2020), (8720, 2100), (8850, 2060), (8960, 2030), (9060, 1995), (9150, 1940), (9160, 1860), (9190, 1800), (9290, 1670), (9400, 1650), (9430, 1622), (9500, 1632), (9600, 1620), (9640, 1575)])
add("trading_path_hillsborough", snap(tr, jT, P("ca/hillsborough")), MZ + ', printed "Trading Path" and "The Western or Trading Path": Yadkin, Carraway Mountains, the Haw at Armstrong\'s Mill, Hillsborough.')
add("salem_new_garden_haw", snap(fB([(7440, 1435), (7545, 1465), (7590, 1430), (7680, 1445), (7750, 1480), (7830, 1570), (7960, 1685), (8137, 1587), (8330, 1590), (8460, 1628), (8620, 1590), (8800, 1650), (8900, 1710), (9000, 1740), (9110, 1720), (9190, 1800)]), P("ca/bethabara"), X["trading_path_hillsborough"][17]), MZ + ': Bethabara, New Garden Meeting House, "Buffaloe Road", the Haw.')
add("salisbury_charlotte", snap(fL([(6920, 2495), (6860, 2540), (6700, 2670), (6650, 2790), (6615, 2850), (6605, 2950), (6615, 3060), (6500, 3055), (6400, 3090), (6310, 3250), (6280, 3350), (6250, 3430), (6185, 3510)]), SAL, P("kmw/charlotte")), MZ + ', printed "Trading Path": Salisbury to Charlottesburg (Charlotte).')
wx = np.vstack([fL([(6185, 3510), (6250, 3430), (6262, 3600), (6275, 3700), (6245, 3800), (6250, 3950), (6280, 4050), (6330, 4160), (6320, 4300), (6300, 4420), (6330, 4480), (6400, 4580)]), fB([(6560, 4770), (6590, 4900), (6640, 5010), (6740, 5120), (6810, 5190), (6850, 5330), (6890, 5440), (6930, 5540), (6890, 5720), (6930, 5850), (7000, 5970), (6990, 6060), (6948, 6140)])])
wx = np.delete(wx, 1, 0)   # the printed fork lies 4 km N of the town: the road is started in the town itself
add("wagon_road_charlotte_waxhaws_camden", snap(wx, P("kmw/charlotte"), P("ca/camden")), MZ + ": Charlotte, Sugar Creek, the Waxhaw settlement, Hanging Rock Creek, Camden court house. The Great Wagon Road's Camden arm (SC Encyclopedia).")
kmx = fL([(5275, 3700)])[0]
ch = fL([(6185, 3510), (6145, 3620), (6130, 3700), (6030, 3850), (5900, 3990), (5860, 4040), (5800, 4110), (5740, 4210), (5560, 4390)]); add("charlotte_catawba_path", snap(ch, P("kmw/charlotte")), MZ + ": Charlotte, the Catawba crossing above the Catawba Nation, the crossroads on Fishing Creek.")
xr = X["charlotte_catawba_path"][-1]
add("path_to_king_mountain", snap(fL([(5560, 4390), (5500, 4290), (5440, 4230), (5390, 4190), (5385, 4120), (5330, 4030), (5300, 3965)]), xr), MZ + ": from that crossroads north-west to the King Mountain road.")
kf = X["path_to_king_mountain"][-1]; B = P("km/ridge_centre")
ov = json.load(open(sys.argv[1])); E = []
for f in ov["features"]:
    g = f["geometry"]
    for l in (g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]): E.append([tuple(ll2px(M, la, lo)) for lo, la in l])
def route(a, b, avoid=None):   # shortest way through the NPS pieces (they are cut at sheet edges: ends within 2 px are one node)
    import heapq
    nodes = []; nid = lambda p: next((i for i, q in enumerate(nodes) if math.dist(p, q) < 2.0), None)
    def node(p):
        i = nid(p)
        if i is None: nodes.append(p); i = len(nodes) - 1
        return i
    ad = {}
    for l in E:
        for p, q in zip(l, l[1:]):
            i, j = node(p), node(q); w = math.dist(p, q)
            if i != j: ad.setdefault(i, []).append((j, w)); ad.setdefault(j, []).append((i, w))
    s = min(range(len(nodes)), key=lambda i: math.dist(nodes[i], a)); t = min(range(len(nodes)), key=lambda i: math.dist(nodes[i], b)); D = {s: 0}; pr = {}; h = [(0, s)]
    while h:
        d, u = heapq.heappop(h)
        if u == t: break
        for v, w in ad.get(u, []):
            if d + w < D.get(v, 1e9): D[v] = d + w; pr[v] = u; heapq.heappush(h, (d + w, v))
    if t not in D: raise SystemExit(f"NPS route: no path {a} {b}")
    o = [t]
    while o[-1] != s: o.append(pr[o[-1]])
    print("NPS leg ends off by %.1f / %.1f px" % (math.dist(nodes[s], a), math.dist(nodes[t], b)), len(o)); return [nodes[i] for i in o[::-1]]
NPS = "NPS Overmountain Victory National Historic Trail, historic route (ArcGIS Overmountain_Victory_Trail_Historic_Route)"
for k, a, b in (("ovt_sycamore_shoals_quaker_meadows", "ca/sycamore_shoals", "ca/quaker_meadows"), ("ovt_quaker_meadows_gilbert_town", "ca/quaker_meadows", "kmw/gilbert_town"), ("ovt_gilbert_town_cowpens", "kmw/gilbert_town", "kmw/cowpens"), ("ovt_cowpens_kings_mountain", "kmw/cowpens", "km/ridge_centre")):
    add(k, snap(route(P(a), P(b)), P(a), P(b), 12), NPS, 300)
km = np.vstack([fL([(5275, 3700)]), [B + (0, -3)], fL([(5300, 3965)])]); add("king_mountain_road", snap(np.array([km[0], (km[0] + B) / 2, B, (B + kf) / 2, kf])), MZ + ": the N-S road over King Mountain between the two forks; led over the battle ridge (it is printed within about 5 km of it), so the Overmountain route and the road join.", 5000)
gt = fL([(5275, 3700), (5210, 3650), (5130, 3630), (5000, 3580), (4900, 3585), (4750, 3580), (4650, 3575), (4580, 3550), (4500, 3520), (4380, 3500), (4300, 3470), (4230, 3440), (4250, 3350), (4300, 3240)])
add("king_mountain_gilbert_town", snap(gt, kmx, P("kmw/gilbert_town")), MZ + ": King Mountain, Buffalo Creek, First and Second Broad, then north to the Rutherford settlements (Gilbert Town, not printed in 1775).")
sf = fL([(6920, 2495), (6760, 2470), (6650, 2480), (6420, 2480), (6300, 2540), (6150, 2520), (5997, 2515), (5790, 2656), (5682, 2808), (5650, 3025), (5671, 3199), (5660, 3416), (5552, 3568), (5400, 3620), (5275, 3700)])
add("salisbury_catawba_king_mountain", snap(sf, SAL, kmx), MZ + ": Salisbury, Oliphant's Mill on the Catawba, down the South Fork to King Mountain.")
wn = np.vstack([fL([(5300, 3965), (5265, 4020), (5262, 4140), (5295, 4300), (5320, 4500), (5400, 4670)]), fB([(5570, 4865), (5670, 4905), (5690, 5000), (5730, 5140), (5800, 5300), (5810, 5430), (5870, 5520), (5890, 5750), (5950, 5860), (5945, 5980), (6030, 6100), (6150, 6170), (6185, 6260), (6270, 6390), (6335, 6530), (6390, 6560)])])
i = int(np.hypot(*(wn - P("ca/winnsboro")).T).argmin()); print("Winnsboro is %.1f px from the traced road" % np.hypot(*(wn[i] - P("ca/winnsboro"))))
add("king_mountain_winnsboro", np.vstack([snap(wn[:i], kf), [P("ca/winnsboro")]]), MZ + ": King Mountain, Turkey Creek, between Broad and Wateree. Winnsborough is not printed in 1775: the road is led through it.", 5000)
add("winnsboro_congaree_road", np.vstack([[P("ca/winnsboro")], wn[i + 1:]]), MZ + ": the same road on to the crossroads above the Congarees.", 5000)
cr = X["winnsboro_congaree_road"][-1]
add("crossroads_camden", snap(fB([(6390, 6560), (6500, 6390), (6640, 6290), (6790, 6250), (6850, 6180), (6948, 6140)]), cr, P("ca/camden")), MZ + ": the crossroads to the Wateree ferry and Camden.")
sw = lambda L_: [(3000 + 1.636 * x, 5500 + 1.636 * y) for x, y in L_]
add("ninety_six_congarees", snap(np.vstack([fB(sw([(905, 617), (1000, 628), (1060, 632), (1190, 660), (1290, 725), (1420, 760), (1550, 815), (1700, 870), (1770, 885), (1860, 870), (1945, 878)])), fB([(6265, 6890), (6310, 6720), (6390, 6560)])]), P("ca/ninety_six"), cr), MZ + ": Ninety Six court house, south side of the Saluda, St John's and the old fort at the Congarees, over the river to the crossroads.")
add("path_from_the_cherokees", snap(np.vstack([fL([(5560, 4390), (5420, 4460), (5310, 4495), (5110, 4595), (4900, 4690), (4650, 4810), (4440, 4920), (4250, 4985), (4000, 5020), (3870, 5070), (3700, 5155), (3500, 5195), (3300, 5240), (3140, 5290)]), fB([(3330, 5530), (3450, 5650), (3560, 5770), (3640, 5845), (3730, 5990), (3800, 6020), (4000, 6020), (4080, 6110), (4150, 6210), (4250, 6340), (4350, 6430), (4400, 6495), (4480, 6510)])]), xr, P("ca/ninety_six")), MZ + ', printed "Path from the Cherokees": over the Broad at the Pacolet, Tyger, Enoree, Reedy, then Duett\'s Corner to Ninety Six.')
OUT = {k: dict(source=src[k][0], acc_m=src[k][1], map_px=[[round(float(a), 1), round(float(b), 1)] for a, b in v], ll=[[round(float(c), 4) for c in px2ll(M, *q)] for q in v]) for k, v in X.items()}
OUT["_not_drawn"] = "Jonesborough - Sycamore Shoals (no source with a line found); the NPS branches to Abingdon and to Elkin / Wilkesboro (they would end in the open on this window); the Island Ford road."
json.dump(OUT, open("research/ROADS_carolinas_B.json", "w"), indent=1)
from PIL import Image, ImageDraw
im = Image.open("assets/carolinas_m.jpg").resize((2880, 1620)); d = ImageDraw.Draw(im)
for k, v in X.items(): d.line([tuple(q) for q in v], fill=(255, 235, 120) if "ovt" not in k else (255, 120, 90), width=3)
for k in G:
    if k[:2] in ("ca", "km") and k.split("/")[0] in ("ca", "kmw", "ea"): x, y = P(k); d.ellipse((x - 5, y - 5, x + 5, y + 5), fill=(255, 0, 0)); d.text((x + 7, y - 7), k.split("/")[1], fill=(255, 255, 255), font_size=16)
im.crop((500, 100, 2400, 1520)).save(sys.argv[2] if len(sys.argv) > 2 else "/tmp/roads.jpg")
