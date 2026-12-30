"""Builds stark/research/GEO.json, ROADS_home.json, ROADS_hudson.json and WATER_1775.json from sourced inputs. python3 stark/research/make_geo.py (repo root)
Town points: USGS GNIS (public domain). Roads: the villages printed along each road of the period map, at their true positions. Plans: digitised on the
1600 px wide scan of the Boston Public Library (Leventhal Map Center, digitalcommonwealth IIIF) and fitted on places that still exist (residuals printed)."""
import json, math, os
import numpy as np
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
H = os.path.dirname(os.path.abspath(__file__)); P, L = {}, {}
GN = "USGS GNIS (position of the village today)"
PAGE = "Lieut. Page R.E., A plan of the action at Bunkers-Hill, 17 June 1775, ground from Capt. Montresor's survey (Boston Public Library, commonwealth:z603vj304)"
ENV = "Lieut. Page R.E., Boston its environs and harbour, 1775 (Boston Public Library, commonwealth:z603vj614)"
DUR = "Lieut. Durnford, Position of the detachment under Lieut. Col. Baum, 16 August 1777, Faden 1780 (Boston Public Library, commonwealth:z603vr61c)"
FAD = "Plan of the position which the army under Lt. Gen. Burgoyne took at Saratoga, Faden 1780 (Boston Public Library, commonwealth:z603vn27f)"
MED = "Medcalfe, A map of the country in which the army under Lt. General Burgoyne acted in the campaign of 1777, Faden 1780 (Boston Public Library, commonwealth:z603vq305)"
HOL = "Holland, A topographical map of the Province of New Hampshire, surveyed before 1775, Faden 1784 (Boston Public Library, commonwealth:z603vs65p)"
JEF = "Jefferys, A map of the most inhabited part of New England, 1774 (Boston Public Library, commonwealth:3f462v77c)"
SEA = "The seat of war in New England, by an American volunteer, Sayer and Bennett 1775 (Boston Public Library, commonwealth:z603vr778)"
def pt(k, la, lo, src=GN, acc=400, note=""): P[k] = {"ll": [round(la, 5), round(lo, 5)], "src": src, "acc_m": acc, "note": note}
# ---- the region
for k, la, lo, n in [
    ("home/bennington", 42.88341, -73.21344, "Old Bennington, the 1777 village on the hill; the storehouse the British wanted"),
    ("home/albany", 42.65258, -73.75623, "city on the Hudson, Burgoyne's goal"), ("home/fort_edward", 43.26702, -73.58456, "old fort at the bend of the Hudson; Burgoyne here from 30 July 1777"),
    ("home/saratoga", 43.10008, -73.58178, "the hamlet of Saratoga (today Schuylerville), Schuyler's house at Fish Creek"),
    ("home/stillwater", 42.93841, -73.65317, "village on the Hudson, the American camp near by"), ("home/bemis_heights", 42.98928, -73.63164, "the American lines, September 1777"),
    ("home/manchester_vt", 43.16369, -73.07233, "village; Lincoln and Warner's regiment here, August 1777"),
    ("home/concord_nh", 43.20814, -71.53757, "village on the Merrimack (Rumford, Pennicook)"), ("home/no4", 43.23869, -72.42453, "Charlestown, New Hampshire: the old Fort at Number 4, Stark's gathering place"),
    ("home/portsmouth", 43.07176, -70.76255, "seaport and seat of the province"), ("home/exeter", 42.98148, -70.94783, "seat of the revolutionary assembly, July 1777"),
    ("home/boston", 42.35843, -71.05977, "seaport on its peninsula, British garrison to March 1776"), ("home/medford", 42.41843, -71.10616, "village on the Mystic; Stark's quarters in 1775"),
    ("home/charlestown_ma", 42.37787, -71.06200, "the town on the peninsula opposite Boston, burnt 17 June 1775"), ("home/lexington", 42.44732, -71.22450, "first shots, 19 April 1775"),
    ("home/haverhill", 42.77620, -71.07728, "town on the Merrimack"), ("home/newburyport", 42.81259, -70.87728, "seaport at the mouth of the Merrimack"), ("home/salem", 42.51954, -70.89672, "seaport"),
    ("home/ticonderoga", 43.8416, -73.3876, "the fort, taken 6 July 1777"), ("home/skenesborough", 43.55562, -73.40372, "Skenesborough (today Whitehall), head of Lake Champlain"),
    ("home/cambridge_ny", 43.02813, -73.38122, "Cambridge: Baum's road"), ("home/arlington", 43.07480, -73.15400, "village on the Batten Kill"), ("home/shaftsbury", 43.00869, -73.19122, "village"),
    ("home/sancoick", 42.92813, -73.34289, "Sancoick, Van Schaick's mill (today North Hoosick): Baum's report on the barrel head"), ("home/walloomsac", 42.92424, -73.32372, "St. Croix / Walloomsac: the road Breymann came by"),
    ("home/fort_miller", 43.16091, -73.57789, "Fort Miller, Burgoyne's camp before the Hudson crossing"), ("home/kingsbury", 43.30063, -73.58595, "the falls of the Hudson, road to Fort George")]: pt(k, la, lo, note=n)
pt("home/derryfield", 43.0118, -71.4690, HOL + ' prints "Cap. Jno. Stark" on the east bank above Namaskeag Falls; the General John Stark house site and Stark Park, Manchester', 900, "Derryfield (today Manchester, New Hampshire): Stark's farm and sawmill by the Merrimack")
pt("home/baum_hill", 42.9378, -73.3055, "the hill above the Walloomsac where Baum dug in (" + DUR + ")", 300, "the battle")
# ---- roads (villages printed on them)
R = {}
def road(k, src, ll, acc=2500, **kw): R[k] = {"source": src + "; the vertices are the villages printed along the road, at their true positions", "acc_m": acc, "ll": [[round(a, 5), round(b, 5)] for a, b in ll], **kw}
g = lambda k: P[k]["ll"]
road("albany_saratoga", MED + " and " + JEF + " (west bank)", [g("home/albany"), [42.7926, -73.6870], [42.9029, -73.6935], g("home/stillwater"), [42.9712, -73.6365], [43.0400, -73.6000], g("home/saratoga")])
road("saratoga_fort_edward", MED + " (the march of 1777: over the Hudson above Saratoga, up the east bank)", [g("home/saratoga"), [43.1235, -73.5900], [43.1609, -73.5735], [43.2150, -73.5780], g("home/fort_edward")])
road("fort_edward_skenesborough", MED + " (the march of 1777: Skenesborough, Fort Ann, Kingsbury, Fort Edward)", [g("home/fort_edward"), g("home/kingsbury"), [43.34368, -73.5315], [43.41424, -73.48761], g("home/skenesborough")])
road("saratoga_cambridge", MED + " (Batten Kill to Cambridge)", [g("home/saratoga"), [43.0790, -73.5000], g("home/cambridge_ny")])
road("cambridge_bennington", MED + " (Cambridge, Sancoick, Walloomsac, Bennington: Baum's road)", [g("home/cambridge_ny"), g("home/sancoick"), g("home/walloomsac"), [42.9340, -73.3003], [42.9200, -73.2560], g("home/bennington")])
road("bennington_manchester", MED + " (Shaftsbury, Arlington, Manchester)", [g("home/bennington"), g("home/shaftsbury"), g("home/arlington"), g("home/manchester_vt")])
road("manchester_no4", MED + " (over the mountains to Rockingham and Springfield, opposite Number 4)", [g("home/manchester_vt"), [43.2298, -72.89788], [43.22646, -72.80649], [43.26285, -72.59509], [43.2650, -72.4700], g("home/no4")])
road("no4_concord", HOL, [g("home/no4"), [43.21785, -72.29203], [43.23841, -72.21064], [43.30119, -72.14786], [43.32146, -72.03592], [43.33424, -71.95147], [43.28063, -71.81675], [43.19147, -71.67535], g("home/concord_nh")])
road("concord_derryfield", HOL + " (east bank: Pembroke, Hooksett)", [g("home/concord_nh"), [43.14675, -71.45757], [43.09675, -71.4595], [43.0300, -71.4600], g("home/derryfield")])
road("derryfield_haverhill", HOL + " (Londonderry, Hampstead, Haverhill)", [g("home/derryfield"), [42.9880, -71.4400], [42.89175, -71.31201], [42.87453, -71.18117], [42.83842, -71.147], g("home/haverhill")])
road("haverhill_medford", SEA + ' (Andover, Wilmington, Woburn, Medford; the road is printed "March of the New Hampshire Troops")', [g("home/haverhill"), [42.6987, -71.13506], [42.65843, -71.137], [42.54648, -71.17367], [42.47926, -71.15228], g("home/medford")])
road("medford_boston", ENV + " (Medford, Winter Hill, Charlestown Neck, the ferry)", [g("home/medford"), [42.39537, -71.0995], [42.3838, -71.0745], [42.3720, -71.0615], g("home/boston")], 300)
road("portsmouth_boston", JEF + " (the eastern post road: Hampton, Newbury, Ipswich, Beverly, Salem, Lynn, Medford)", [g("home/portsmouth"), [42.93759, -70.83894], [42.89481, -70.87116], g("home/newburyport"), [42.71676, -70.87866], [42.67926, -70.84116], [42.55843, -70.88005], g("home/salem"), [42.46676, -70.94949], [42.4251, -71.06616], g("home/medford")])
hd = {k: R[k] for k in ("albany_saratoga", "saratoga_fort_edward", "fort_edward_skenesborough", "saratoga_cambridge", "cambridge_bennington", "bennington_manchester", "manchester_no4")}
# the Hudson road beside its river: below about 2 km the small scale map cannot place it, so it is kept on the bank the sources give (east side above Saratoga, west side below), well inside acc_m
import copy
_HR = max(json.load(open(f"{H}/../kit/data/rivers_home.json"))["Hudson River"], key=len) if 0 else [p for s in json.load(open(f"{H}/../kit/data/rivers_home.json"))["Hudson River"] for p in s]
def bank(ll, side, km, free=2.2):      # side -1 west, +1 east; the first and last points stay, the road meets them over `free` km
    out = []; n = 14; pts = [[a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n] for a, b in zip(ll, ll[1:]) for i in range(n)] + [ll[-1]]; kx = 81.3
    for q in pts[1:-1]:
        near = [r for r in _HR if abs(r[0] - q[0]) < .008]
        if near and min(math.dist(q, r) for r in (pts[0], pts[-1])) * 100 > free:
            e = (max if side > 0 else min)(r[1] for r in near if abs(r[1] - q[1]) < .06) if any(abs(r[1] - q[1]) < .06 for r in near) else None
            if e is not None and (q[1] - e) * side * kx < km: q = [q[0], e + side * km / kx]
        out.append(q)
    out = [[round(v, 5) for v in q] for q in [pts[0]] + out[2::5] + [pts[-1]]]; return out
hd["saratoga_fort_edward_west"] = {"source": FAD + " (Road to Fort Miller, west bank, to 43.160) and " + MED + "; from there to the ford opposite Fort Edward the west bank road Burgoyne sent men to repair in October 1777 (Drake, Burgoyne's Invasion of 1777: the retreat by the west bank); its course there is ours, kept on the bank", "acc_m": 2500, "ll": [g("home/saratoga"), [43.1175, -73.5872], [43.1260, -73.5915], [43.1420, -73.5945], [43.1600, -73.5900], [43.2150, -73.5880], [43.2560, -73.5960], g("home/fort_edward")]}
hd["battenkill_cambridge"] = {"source": MED + " (the road down the east bank and over the Batten Kill to Cambridge: Baum's march did not cross the Hudson)", "acc_m": 2500, "ll": [[43.11346, -73.5700], [43.1010, -73.5520], [43.0790, -73.5000]]}
for D, km in ((R, 2.0), (hd, 0.9)):
    for k, sd in (("albany_saratoga", -1), ("saratoga_fort_edward", 1), ("saratoga_fort_edward_west", -1)):
        if k not in D: continue
        D[k] = copy.deepcopy(D[k]); D[k]["ll"] = bank(D[k]["ll"], sd, km); D[k]["fix"] = f"kept {km} km off the river line on its own bank ({'east' if sd > 0 else 'west'} side), inside acc_m: at this scale the painted road would lie in the painted river"
for k in ("portsmouth_boston", "fort_edward_skenesborough"): R.pop(k)      # nobody speaks of Portsmouth or Skenesborough: their roads and towns stay off the home sheet
json.dump(R, open(f"{H}/ROADS_home.json", "w"), indent=1); json.dump(hd, open(f"{H}/ROADS_hudson.json", "w"), indent=1)
# ---- the Massachusetts line: its north side (with New Hampshire and the Grants) and its west side (with New York, settled 1773)
ring = json.load(open(f"{H}/geo_src/ma_census.json"))["features"][0]["geometry"]["coordinates"][0]; ring = [(b, a) for a, b in ring]
nw = min(range(len(ring)), key=lambda i: abs(ring[i][0] - 42.746) + abs(ring[i][1] + 73.265)); sw = min(range(len(ring)), key=lambda i: abs(ring[i][0] - 42.05) + abs(ring[i][1] + 73.4874)); se = min(range(len(ring)), key=lambda i: abs(ring[i][0] - 41.4928) + abs(ring[i][1] + 71.1211)); ne = min(range(len(ring)), key=lambda i: abs(ring[i][0] - 42.872) + abs(ring[i][1] + 70.817))
def arc(a, b):
    f = [ring[i % len(ring)] for i in range(a, b if b >= a else b + len(ring))] + [ring[b]]; r = [ring[i % len(ring)] for i in range(b, a if a >= b else a + len(ring))] + [ring[a]]; ln = lambda q: sum(math.dist(x, y) for x, y in zip(q, q[1:])); return f if ln(f) < ln(r) else r[::-1]
L["home/massachusetts_line"] = {"ll": [[round(a, 5), round(b, 5)] for a, b in arc(ne, nw) + arc(nw, sw)[1:] + [q for q in arc(sw, se)[1:] if not (-72.8175 < q[1] < -72.755 and q[0] < 42.0345)]], "src": "US Census TIGERweb state boundary of Massachusetts: the north line run in 1741 (printed on Holland 1784 and Jefferys 1774) and the New York line of 1773; the south side with Connecticut and Rhode Island without the Southwick jog of 1804", "acc_m": 300}
_vt = json.load(open(f"{H}/geo_src/vt_census.json"))["features"][0]["geometry"]["coordinates"][0]; _vt = [(b, a) for a, b in _vt]
_a = min(range(len(_vt)), key=lambda i: abs(_vt[i][0] - 42.746) + abs(_vt[i][1] + 73.265)); _b = min(range(len(_vt)), key=lambda i: abs(_vt[i][0] - 43.60) + abs(_vt[i][1] + 73.35)); _q = [_vt[i % len(_vt)] for i in (range(_a, _b + 1) if _b > _a else range(_a, _b + len(_vt) + 1))]; _q2 = [_vt[i % len(_vt)] for i in (range(_a, _b - 1, -1) if _a > _b else range(_a + len(_vt), _b - 1, -1))]; _q = min(_q, _q2, key=len)
L["home/vermont_line"] = {"ll": [[round(a, 5), round(b, 5)] for a, b in _q], "src": "US Census TIGERweb state boundary of Vermont: it follows the west lines of the towns granted by New Hampshire (Pownal, Bennington, Shaftsbury, Arlington, 1749 to 1764), the ground Vermont claimed when it declared itself independent in January 1777; New York claimed all of it to the Connecticut", "acc_m": 1000}
# ---- fits
def fit(ctrl, name):
    A = np.array([[x, y, 1] for x, y, *_ in ctrl], float); B = np.array([[la, lo] for *_, la, lo in ctrl]); M, *_ = np.linalg.lstsq(A, B, rcond=None); r = A @ M - B; m = np.hypot(r[:, 0] * 111100, r[:, 1] * 82000)
    print(name, "fit: residuals m", [round(v) for v in m]); return lambda x, y: tuple(np.array([x, y, 1.0]) @ M)
pg = fit([(818, 908, 42.37635, -71.06078), (215, 325, 42.38341, -71.07161), (1100, 1675, 42.36737, -71.05620), (420, 865, 42.37623, -71.06768), (775, 1245, 42.37172, -71.06176), (868, 1075, 42.37433, -71.05992)], "Page plan")
en = fit([(620, 442, 42.36737, -71.0562), (577, 340, 42.37635, -71.06078), (967, 790, 42.3381, -71.0105), (328, 903, 42.3252, -71.0953), (1000, 1015, 42.3170, -71.0090), (120, 325, 42.3750, -71.1205), (490, 240, 42.3845, -71.0735), (272, 255, 42.3816, -71.0935)], "Page environs")
PEN = [(228,245),(262,215),(285,192),(310,190),(350,208),(400,228),(455,262),(500,292),(560,322),(610,358),(650,395),(696,440),(754,481),(795,513),(840,548),(876,569),(910,587),(945,616),(994,664),(1030,692),(1075,715),(1110,725),(1150,722),(1200,712),(1250,708),(1310,712),(1360,722),(1410,740),(1450,765),(1480,795),(1505,825),(1540,835),(1505,862),(1480,905),(1440,955),(1400,985),(1350,1020),(1300,1055),(1250,1085),(1215,1098),(1190,1098),(1222,1118),(1195,1140),(1165,1160),(1130,1185),(1085,1205),(1040,1235),(1000,1262),(950,1300),(900,1335),(860,1350),(800,1385),(775,1400),(735,1370),(690,1350),(640,1345),(608,1328),(590,1300),(560,1250),(530,1220),(500,1180),(460,1140),(420,1110),(370,1100),(310,1085),(275,1065),(268,1030),(285,985),(270,955),(225,930),(262,920),(330,918),(400,925),(480,940),(540,936),(480,918),(420,905),(375,890),(355,865),(375,835),(395,800),(420,785),(400,770),(375,745),(360,705),(345,680),(310,655),(240,658),(243,625),(225,600),(235,560),(205,540),(160,510),(140,480),(150,440),(160,400),(158,350),(150,310),(182,255)]
pen = Polygon([pg(*p)[::-1] for p in PEN]).buffer(0)
E = lambda q: Polygon([en(*p)[::-1] for p in q]).buffer(0)
neck = Polygon([pg(*p)[::-1] for p in [(150,315),(185,250),(232,248),(195,215),(160,180),(150,120),(145,40),(-60,-60),(-160,60),(-160,330),(45,400),(100,330)]]).buffer(0)       # the mainland at the Neck, on the plan's own sheet
north = E([(355,40),(360,90),(390,125),(440,150),(462,158),(480,200),(500,220),(540,225),(600,232),(660,240),(700,240),(760,235),(820,240),(850,225),(885,205),(900,165),(890,120),(930,95),(975,92),(1015,115),(1040,148),(1120,145),(1165,170),(1200,170),(1190,250),(1120,300),(1085,330),(1065,380),(1080,430),(1130,438),(1180,425),(1225,378),(1232,400),(1245,430),(1215,490),(1218,540),(1250,580),(1285,560),(1283,490),(1298,450),(1280,410),(1245,365),(1235,300),(1250,180),(1285,90),(1290,-300),(355,-300)])
south = E([(-200,-300),(338,-300),(340,40),(340,90),(370,130),(410,165),(440,185),(465,215),(486,245),(470,262),(455,290),(440,310),(420,330),(375,328),(275,316),(370,342),(420,352),(470,347),(460,365),(440,390),(410,400),(400,420),(370,445),(355,465),(320,475),(330,490),(300,505),(255,520),(290,560),(300,588),(250,588),(195,583),(150,563),(132,530),(127,470),(120,423),(70,406),(-200,380)])
roxb = E([(-200,404),(60,418),(103,432),(113,470),(116,532),(138,572),(190,602),(250,607),(285,612),(300,650),(310,690),(300,720),(340,725),(345,700),(330,670),(335,640),(360,632),(385,655),(398,690),(405,725),(430,713),(470,712),(498,725),(515,690),(520,665),(505,650),(492,620),(485,580),(478,545),(483,500),(487,465),(497,447),(510,455),(525,470),(545,468),(575,470),(590,460),(600,440),(615,428),(635,432),(650,440),(668,465),(672,490),(650,520),(640,545),(635,560),(645,580),(640,610),(620,630),(590,640),(560,645),(545,655),(535,680),(525,705),(520,740),(512,785),(530,803),(558,790),(575,760),(580,725),(590,702),(620,715),(660,740),(700,755),(740,752),(790,748),(830,755),(860,775),(880,810),(870,840),(835,855),(800,865),(770,855),(720,835),(680,838),(655,845),(660,880),(675,920),(700,945),(740,950),(765,970),(770,1000),(745,1015),(715,1012),(712,1030),(745,1045),(760,1060),(750,1085),(780,1105),(800,1400),(-200,1400)])
isl = [E(q) for q in ([(735,405),(720,388),(725,360),(745,320),(735,300),(760,285),(800,285),(850,280),(880,260),(920,240),(950,240),(970,270),(965,300),(940,310),(905,305),(890,330),(850,345),(830,380),(780,400),(760,418)], [(915,165),(950,160),(1010,180),(1050,160),(1090,155),(1125,170),(1140,210),(1135,240),(1100,250),(1080,270),(1070,310),(1030,310),(985,290),(960,250),(925,215)],
        [(740,428),(780,425),(820,450),(850,490),(820,485),(780,465)], [(955,610),(985,605),(1015,615),(1045,630),(1035,660),(1015,680),(1000,660),(970,645)], [(1085,540),(1105,530),(1125,535),(1115,555),(1092,560)], [(952,760),(975,755),(992,775),(985,800),(975,822),(962,815),(955,790)])]
# the environs map gives these shores as a few points: the corners between them are rounded (Chaikin, three passes); the peninsula of Charlestown keeps its finer trace
def soften(g, n=3):
    q = list(g.exterior.coords)[:-1]
    for _ in range(n): q = [v for a, b in zip(q, q[1:] + q[:1]) for v in ((.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1]))]
    return Polygon(q).buffer(0)
north, south, roxb, isl = soften(north), soften(south), soften(roxb), [soften(q) for q in isl]
CHW = -71.1125      # west of this the Charles is the surveyed river with tapering banks (tidal() below): the traced strip ended square
bx = box(en(-20, 500)[1], 42.300, -70.978, 42.402)
near = unary_union([pen, neck]); land = unary_union([north, south, roxb, *isl]).buffer(0)
land = unary_union([land, near, north, box(-71.20, 42.3485, CHW, 42.3765)]).buffer(0.00001)
water = bx.difference(land)
def split(g, d=0):   # a polygon with islands -> pieces without holes
    if g.is_empty: return []
    if g.geom_type != "Polygon": return [q for h in g.geoms if h.geom_type in ("Polygon", "MultiPolygon", "GeometryCollection") for q in split(h, d)]
    if not g.interiors: return [g] if g.area > 2e-8 else []
    c = Polygon(g.interiors[0]).centroid; a, b, x, y = g.bounds; o = 2e-5
    return split(g.intersection(box(a, b, c.x + o, y)), d + 1) + split(g.intersection(box(c.x - o, b, x, y)), d + 1)
W = [[[round(y, 6), round(x, 6)] for x, y in q.exterior.coords] for q in split(water)]
json.dump({"_": "Water around Boston in 1775 (today much of it is filled): the peninsula of Charlestown from " + PAGE + "; the rest from " + ENV + ". The shore of the peninsula is the outer edge of the beach strip on the plan.", "polys": W}, open(f"{H}/WATER_1775.json", "w"))
print("water polygons", len(W), "peninsula km2", round(pen.area * 111.1 * 82.1, 2))
# ---- Charlestown, 17 June 1775 (Page plan)
def pp(k, x, y, note, acc=40): la, lo = pg(x, y); pt("charlestown/" + k, la, lo, PAGE, acc, note)
for k, x, y, n in [("redoubt", 818, 908, "the redoubt on Breed's Hill"), ("breastwork", 850, 860, "breastwork north of the redoubt"), ("bunker_hill", 300, 350, "Bunker Hill, the higher hill behind"), ("fence_south", 760, 730, "south end of the rail fence"), ("fence_north", 864, 571, "north end of the rail fence, at the top of the bank"),
    ("wall_beach", 873, 566, "the stone wall across the beach"), ("light_infantry", 985, 690, "light infantry on the plan's second position"), ("grenadiers", 937, 765, "grenadiers"), ("moultons_point", 1390, 800, "Moulton's Point, the landing"), ("first_position", 1290, 830, "first position of the king's troops"),
    ("neck", 205, 250, "Charlestown Neck"), ("neck_in", 150, 180, "road from Medford"), ("town", 780, 1230, "Charlestown, burnt that day"), ("lively", 905, 1530, "HMS Lively"), ("falcon", 1255, 1340, "HMS Falcon"), ("gunboat", 95, 860, "gun vessel firing on the Neck"), ("second_landing", 1080, 1215, "landing of the reinforcement"), ("copps", 1100, 1675, "Copp's Hill battery")]: pp(k, x, y, n)
line = lambda k, q, f, src, acc=40: L.__setitem__(k, {"ll": [[round(v, 5) for v in f(*p)] for p in q], "src": src, "acc_m": acc})
line("road/charlestown_main", [(40,130),(130,185),(200,245),(215,280),(212,325),(240,400),(330,560),(440,745),(540,865),(600,950),(630,1010),(690,1090),(725,1130),(760,1200)], pg, PAGE); line("road/charlestown_hill", [(212,325),(280,330),(350,390),(450,490),(560,580),(700,665),(760,725),(900,800),(1010,880),(1160,880),(1290,930)], pg, PAGE)
line("road/charlestown_back", [(440,745),(520,705),(640,695),(715,672)], pg, PAGE)
line("charlestown/fence", [(760,730),(800,680),(840,615),(864,571)], pg, PAGE, 25); line("charlestown/bank", [(560,335),(650,405),(696,452),(745,490),(790,525),(835,562),(872,582),(908,602),(942,630),(990,678),(1030,707),(1075,728)], pg, PAGE, 25)
line("charlestown/beach_wall", [(858,585),(874,566)], pg, PAGE, 25)
# ---- Walloomsac, 16 August 1777: plan turned (its top is west), fitted on the two bends of the river and the creek mouth
du = fit([(1070, 490, 42.9383, -73.2985), (545, 495, 42.9302, -73.3000), (795, 500, 42.9340, -73.3003), (820, 200, 42.9345, -73.3067), (1000, 720, 42.9372, -73.2950)], "Durnford plan (turned a quarter)")
def ww(k, x, y, note, acc=150): la, lo = du(x, y); pt("walloomsac/" + k, la, lo, DUR + "; the plan is a sketch turned a quarter, fitted on the river bends", acc, note)
for k, x, y, n in [("dragoon_redoubt", 1055, 330, "the dragoons' work on the hill: Baum's main post"), ("bridge", 795, 500, "the bridge over the Walloomsac"), ("tory_redoubt", 645, 548, "the smaller work across the river, held by Loyalists"), ("grenadiers", 870, 278, "German grenadiers and volunteers by the Saratoga road"), ("nichols", 1130, 260, "attack from the rear, north side"), ("rear", 900, 220, "attack from the rear"), ("herrick_rear", 1015, 250, "attack from the rear"), ("stark_front", 1035, 735, "the front, on the Bennington road"), ("tory_attack", 555, 560, "attack on the smaller work")]: ww(k, x, y, n)
pt("walloomsac/breymann_fight", 42.9252, -73.3160, "Wasmus and Breymann's report (NY State Parks source book): on the road west of Baum's hill, about a mile; placed on the river road", 700, "the second fight, late afternoon")
pt("walloomsac/warner_in", 42.9225, -73.2790, "Warner came down from Manchester by Bennington", 1500, "the road from Bennington, east")
L["road/walloomsac"] = {"ll": [list(g("home/sancoick")), [42.9262, -73.3330], list(g("home/walloomsac")), [42.9262, -73.3150], [42.9302, -73.3105], [42.9322, -73.3062], [42.9340, -73.3003], [42.9348, -73.2960], [42.9330, -73.2880], [42.9285, -73.2790], [42.9215, -73.2650], [42.9100, -73.2450], list(g("home/bennington"))], "src": MED + " and " + DUR + ": from Sancoick along the river, over the bridge under the hill, to Bennington; between the named points the line follows the river side", "acc_m": 400}
# ---- Saratoga, October 1777: plan has north to the right, 4.0 m to the px, on Fish Creek's mouth and the bend at the bridge of boats
sa = fit([(585, 680, 43.0967, -73.5768), (1322, 545, 43.1236, -73.5866), (600, 345, 43.0983, -73.5945), (700, 700, 43.1010, -73.5748)], "Faden Saratoga plan (north to the right)")
def ss(k, x, y, note, acc=200): la, lo = sa(x, y); pt("saratoga/" + k, la, lo, FAD, acc, note)
for k, x, y, n in [("camp_main", 990, 535, "the fortified camp: Germans and British"), ("camp_light", 600, 345, "camp of the light infantry and grenadiers"), ("park", 880, 600, "artillery park"), ("morgan", 900, 365, "Morgan's riflemen, west"), ("gates", 480, 470, "the American army south of the Fish Kill"), ("fellows", 850, 838, "Fellows's guns across the Hudson"), ("bridge_boats", 1322, 545, "where the army crossed in September"), ("schuyler_house", 595, 545, "Schuyler's house, burnt")]: ss(k, x, y, n)
pt("saratoga/starks_knob", 43.1183, -73.5877, "Stark's Knob, New York State Museum geological site (Wikipedia coordinates); the name of the place", 150, "a dark knob of rock by the river road")
pt("saratoga/rafts", 43.1170, -73.5805, "Riedesel's memoirs: rafts near the Battenkill, during the night of 12 to 13 October; the mouth of the Batten Kill from USGS NHD", 700, "the crossing")
pt("saratoga/surrender", 43.1005, -73.5790, "the flat by old Fort Hardy at the mouth of the Fish Kill, " + FAD, 200, "where the arms were laid down")
L["road/saratoga"] = {"ll": [[43.0600, -73.5930], [43.0800, -73.5880], [43.0960, -73.5835], [43.1035, -73.5850], [43.1120, -73.5850], [43.1175, -73.5862], [43.1260, -73.5905], [43.1420, -73.5925], [43.1600, -73.5860]], "src": FAD + " (Road from Albany, Road to Fort Miller) and " + MED, "acc_m": 200}
L["road/saratoga_east"] = {"ll": [[43.1236, -73.5838], [43.1300, -73.5800], [43.1450, -73.5790], [43.1609, -73.5735], [43.2000, -73.5760]], "src": MED + " (east bank, Fort Miller to Fort Edward)", "acc_m": 400}
json.dump({"points": P, "lines": L}, open(f"{H}/GEO.json", "w"), indent=1); print(len(P), "points", len(L), "lines", len(R), "roads")
json.dump({"penland": [list(map(list, pen.exterior.coords))]}, open("/tmp/pen.json", "w"))

# the tidal Mystic above the plan's edge (Page's environs map shows it as open tidal water winding up to Medford; the widths here, 190 m narrowing to 60 m, are our estimate):
# without it the drawn water ends in a straight line where the traced water stops
def tidal(name, a, b, w0, w1, src="stark/kit/data/rivers_closeb.json"):
    import math
    L = max(json.load(open(src))[name], key=len); L = L if L[0][0] < L[-1][0] or L[-1][0] < L[0][0] else L
    L = [p for p in L if a[0] - .0005 <= p[0] <= b[0] + .0005 or True]; d = lambda p, q: math.hypot((p[0] - q[0]) * 111320, (p[1] - q[1]) * 82200)
    i, j = min(range(len(L)), key=lambda k: d(L[k], a)), min(range(len(L)), key=lambda k: d(L[k], b)); S = L[i:j + 1] if i < j else L[j:i + 1][::-1]; n = len(S) - 1; l, r = [], []
    for k, p in enumerate(S):
        u, v = S[max(0, k - 1)], S[min(n, k + 1)]; ex, ny = (v[1] - u[1]) * 82200, (v[0] - u[0]) * 111320; h = math.hypot(ex, ny) or 1; w = (w0 + (w1 - w0) * (k / n) ** .7) / 2; dx, dy = -ny / h * w, ex / h * w
        l.append([round(p[0] + dy / 111320, 6), round(p[1] + dx / 82200, 6)]); r.append([round(p[0] - dy / 111320, 6), round(p[1] - dx / 82200, 6)])
    return l + r[::-1]
_r = "stark/kit/data/rivers_closeb.json"; _d = json.load(open(_r))
_c = max(_d["Charles River"], key=len); _iw = next((k for k, q in enumerate(_c) if q[1] > CHW - .0005 and 42.34 < q[0] < 42.36), len(_c))
if _iw < len(_c) - 1: _d["Charles River"] = [_c[:_iw + 1]]                                     # the survey line stops where the water of 1775 begins (it was drawn twice)
_m = max(_d["Mystic River"], key=len); _im = min(range(len(_m)), key=lambda k: abs(_m[k][0] - 42.3999) + abs(_m[k][1] + 71.0889)); _d["Mystic River"] = [_m[:_im + 1]]      # today's channel east of the 1775 one was a false branch
_l = max(_d["Malden River"], key=len); _il = min(range(len(_l)), key=lambda k: abs(_l[k][0] - 42.4002) + abs(_l[k][1] + 71.0751)); _d["Malden River"] = [_l[:_il + 1] + [[42.3965, -71.0753], [42.3915, -71.0757]]]      # to the bank of 1775
json.dump(_d, open(_r, "w"))
_p = "stark/research/WATER_1775.json"; _w = json.load(open(_p)); _w["polys"] = [[[min(p[0], 42.4005) if -71.0895 < p[1] < -71.0865 else p[0], p[1]] for p in q] for q in _w["polys"]]; _w["polys"].append(tidal("Mystic River", (42.3990, -71.0880), (42.41843, -71.10616), 200, 60)); _w["polys"].append(tidal("Charles River", (42.3528, CHW), (42.3655, -71.1450), 185, 60))
from shapely import affinity
from shapely.geometry import LineString
_f = lambda g: affinity.scale(g, .7385, 1, origin=(0, 0)); _b = lambda g: affinity.scale(g, 1 / .7385, 1, origin=(0, 0)); _pl = [Polygon([(x, y) for y, x in q]).buffer(0) for q in _w["polys"]]
def _soft(q, n=4):
    for _ in range(n): q = [q[0]] + [v for a, b in zip(q, q[1:]) for v in ((.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]), (.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1]))] + [q[-1]]
    return q
for _cut, _mid, _hw in (((-71.0918, 42.3970, -71.0850, 42.4022), [(-71.0928, 42.4021), (-71.0904, 42.4006), (-71.0889, 42.3995), (-71.0883, 42.3980), (-71.0872, 42.3964)], .00076), ((-71.1149, 42.3500, -71.1098, 42.3560), [(-71.1158, 42.3547), (-71.1138, 42.3534), (-71.1118, 42.35225), (-71.1088, 42.3520)], .00070)):      # where a tapered piece meets the traced water the step is cut out and a short bend of the same width put in, there and nowhere else
    _pl = [g.difference(box(*_cut)) for g in _pl] + [_b(_f(LineString(_soft(_mid))).buffer(_hw, cap_style="flat"))]
_w["polys"] = [[[round(b, 6), round(a, 6)] for a, b in h.exterior.coords] for g in _pl for h in getattr(g, "geoms", [g]) if h.geom_type == "Polygon" and h.area > 1e-8]
json.dump(_w, open(_p, "w"))
