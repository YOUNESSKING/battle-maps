"""FULL FILM: adds the carolinas + east places and the 1780 colony lines to research/GEO.json (the test's entries are kept as they are).
usage (from kingsmountain/): python3 tools/geo_full_km.py"""
import json, math, time, urllib.parse, urllib.request
import numpy as np
from scipy.spatial import cKDTree
F = "research/GEO.json"; G = json.load(open(F)); P, L = G["points"], G["lines"]
def pt(k, la, lo, acc, src, note): P[k] = dict(ll=[la, lo], src=src, acc_m=acc, note=note)
H = "hmdb.org m="
pt("ca/sycamore_shoals", 36.34321, -82.25064, 400, H + "157870 (36 20.593 N, 82 15.039 W: the shoals lie just north of the marker); tnstateparks.com 36.343921,-82.252801", "1780: ford and flats on the Watauga, beside Fort Watauga; the Overmountain men mustered here on 25 Sept 1780.")
pt("ca/yellow_mountain_gap", 36.12455, -82.05345, 200, H + "3269 (36 7.473 N, 82 3.207 W, on the Appalachian Trail in the gap)", "1780: a bald gap on Bright's Trace over the Roan / Yellow Mountain ridge; the column crossed on 27 Sept 1780. (The brief's 36.11 is about 1.6 km south of the gap.)")
pt("ca/quaker_meadows", 35.75399, -81.71674, 400, H + "210352 Council Oak (35 45.239 N, 81 43.005 W); amrevnc.com 35.7539,-81.7163; NC marker N-3 " + H + "99602", "1780: the McDowell family farm on the upper Catawba, not a town; camp of 30 Sept 1780. Exact oak position lost by 1914.")
pt("ca/bethabara", 36.15430, -80.30033, 200, "USGS GNIS via topozone (Historic Bethabara Park 36.1543044,-80.3003288); NRHP 78001948 36.15444,-80.29861", "1780: Moravian village (founded 1753); the prisoners were held here from late Oct 1780.")
pt("ca/salem", 36.08683, -80.24109, 300, "NPS NRHP GIS, ref. 66000591 Old Salem Historic District centre point", "1780: the chief Moravian town (begun 1766).")
pt("ca/hillsborough", 36.09300, -79.09857, 300, "NPS NRHP GIS, ref. 71000611 Old Orange County Courthouse (on the old courthouse square, King St)", "1780: town and seat of Orange County; headquarters of Gates's army after Camden. (The brief's 36.075 is about 2 km south of the old town.)")
pt("ca/winnsboro", 34.38070, -81.08648, 300, "geonames 4601335 (GNIS); " + H + "14313 British Headquarters 34.3835,-81.0853", "1780: Winnsborough, a village of about twenty houses (Fairfield County marker); Cornwallis's winter quarters Oct 1780 - Jan 1781.")
pt("ca/camden", 34.23389, -80.60333, 300, "NRHP 69000170 Historic Camden 34.23389,-80.60333; " + H + "48897 34.23338,-80.60347", "1780: fortified British post and village (the 1780 town site, about 1.5 km south of the modern centre).")
pt("ca/ninety_six", 34.14700, -82.02408, 400, "nps.gov/nisi directions (visitor centre 34 08.820 N, 82 01.445 W; the village and Star Fort lie a few hundred metres south-east)", "1780: village, courthouse and jail, held by a Loyalist garrison.")
pt("ca/waxhaws", 34.74189, -80.62591, 400, "thelibertytrail.org Waxhaws (Buford battleground 34.7418985,-80.6259618)", "Buford's defeat, 29 May 1780. The Waxhaws were a loose settlement along the Catawba, not one point: the battleground stands for it.")
pt("ca/waxhaws_settlement", 34.78300, -80.85000, 8000, "Wikipedia 'Waxhaws' 34 47 N 80 51 W (centre of a loosely defined area)", "LOW: the Waxhaws settlement as an area on the east bank of the Catawba; use for a region label only.")
pt("ca/block_house", 35.18950, -82.20500, 1500, "NC marker O-38 (US 176 SE of Tryon at the state line; stood half a mile east): placed on the line by hand", "LOW: western end of the 1772 NC/SC survey; the line west of it was only run in 1815.")
pt("ea/kings_mountain", *P["km/ridge_centre"]["ll"], 40, "= km/ridge_centre", "The battle of 7 Oct 1780.")
pt("ea/yorktown", 37.23279, -76.50535, 700, H + "11035 (Main St, 37 13.967 N, 76 30.321 W); recreation.gov battlefield 37.2195,-76.4983", "1781: tobacco port; Cornwallis surrendered 19 Oct 1781.")
pt("ea/guilford_courthouse", 36.13126, -79.84645, 500, H + "218338 (36 7.875 N, 79 50.787 W); recreation.gov 36.13226,-79.84246", "1781: a county courthouse hamlet in the woods; battle of 15 March 1781.")
pt("ea/jonesborough", 36.29427, -82.47348, 300, "USGS GNIS 1328594 (36.2942722,-82.4734787)", "Laid out 1779, seat of Washington County NC; first capital of the State of Franklin (1784).")
pt("ea/knoxville", 35.96290, -83.91226, 700, "OSM way 741772366, James White's Fort (a moved reconstruction)", "Not there in 1780: White's Fort began 1786, Knoxville 1791.")
pt("ea/nashville", 36.16417, -86.77444, 300, "nashvillesites.org Fort Nashborough 36.16411,-86.77534; Wikipedia 36.16417,-86.77444", "1780: Fort Nashborough, a new log stockade on the Cumberland; Nashville from 1784.")
pt("ea/danville", 37.64514, -84.77026, 300, "Constitution Square Historic Site, map listing 37.64514,-84.77026", "Not a town in 1780 (laid out in the 1780s); the Kentucky conventions met here from 1784.")
pt("ea/frankfort", 38.20091, -84.87328, 500, "geonames 4292188 (GNIS)", "Not there in 1780 (founded 1786); capital of Kentucky from 1792.")
pt("ea/thames", 42.56427, -81.93075, 1000, H + "309270 (42 33.856 N, 81 55.845 W); battlefields.org 42.56116,-81.93744", "Battle of the Thames, 5 Oct 1813, Upper Canada (Isaac Shelby led the Kentuckians).")
for k, t in {"kmw/cowpens": "1780: an open cattle-grazing ground, not a town; the riders were picked here on 6 Oct 1780.", "kmw/gilbert_town": "1780: seat of Rutherford County, a handful of buildings; Ferguson's September headquarters.",
             "kmw/biggerstaffs": "1780: a farm; the trial and hangings of 14 Oct 1780.", "kmw/cherokee_ford": "1780: a ford, no settlement."}.items():   # one line added to the test's notes
    if t not in P[k].get("note", ""): P[k]["note"] = (t + " " + P[k].get("note", "")).strip()
# ---- colony lines: shared boundary runs of the Census state polygons
def st(ab):
    q = dict(where=f"STUSAB='{ab}'", outFields="STUSAB", outSR=4326, returnGeometry="true", maxAllowableOffset=0.0005, f="geojson")
    u = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/State_County/MapServer/0/query?" + urllib.parse.urlencode(q)
    for k in range(5):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "map-kit"}), timeout=120)); g = d["features"][0]["geometry"]; break
        except Exception as e: print("retry", ab, e, flush=True); time.sleep(8 * (k + 1))
    time.sleep(1); ps = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    return [np.array(p[0]) for p in ps]
S = {a: st(a) for a in ("NC", "SC", "VA", "TN", "KY")}
def dens(r, s=0.01):
    o = []
    for a, b in zip(r, r[1:]): n = max(1, int(np.hypot(*(b - a)) / s)); o += [a + (b - a) * t for t in np.linspace(0, 1, n, endpoint=False)]
    return np.array(o + [r[-1]])
def shared(a, b, tol=0.0035):
    t = cKDTree(np.vstack([dens(r, 0.002) for r in S[b]])); out = []
    for r in S[a]:
        r = dens(r); on = t.query(r)[0] < tol; out += [p for p, o in zip(r, on) if o]
    return np.array(out)
def line(pp): return [[round(float(b), 5), round(float(a), 5)] for a, b in pp]
sc = shared("SC", "NC"); print("SC/NC pts", len(sc), sc[:, 0].min(), sc[:, 0].max())
n = np.array(sc); n = n[np.argsort(n[:, 0])]
old = [p for p in L["kmw/nc_sc_line"]["ll"]]; o0 = min(p[1] for p in old); east = max(p[1] for p in old)
new_e = [p for p in n if p[0] > east]                                      # the 1735-37 / 1764 diagonal to the sea
BH = P["ca/block_house"]["ll"][1]; ol = [p for p in old if p[1] > BH]
if ol[0][1] < ol[-1][1]: ol = ol[::-1]                                     # run east -> west
L["ca/nc_sc_line"] = dict(ll=line(new_e[::-1]) + ol, src="kmw/nc_sc_line + Census TIGERweb NC/SC shared boundary to the coast; cut at the Block House (NC marker O-38)", acc_m=300, note="1735-37, 1764 and 1772 surveys; nothing west of the Block House was surveyed in 1780.")
va = shared("VA", "NC"); tn = shared("VA", "TN"); ky = shared("KY", "TN")
w = np.vstack([va, tn, ky]); w = w[(w[:, 1] > 36.3) & (w[:, 1] < 36.8)]; w = w[np.argsort(-w[:, 0])]
L["ca/nc_va_line"] = dict(ll=line(w), src="Census TIGERweb shared boundaries VA/NC, VA/TN, KY/TN", acc_m=3500, note="1728 + 1749 surveys as far as Steep Rock Creek (about 81.7 W): good. LOW west of it: Walker's and Henderson's lines of 1779-80 ran about 3 km apart, unsettled until 1803. In 1780 the land south of it (now Tennessee) was North Carolina.")
json.dump(G, open(F, "w"), indent=1); print({k: (len(L[k]["ll"]), L[k]["ll"][0], L[k]["ll"][-1]) for k in ("ca/nc_sc_line", "ca/nc_va_line")}, len(P), "points")
