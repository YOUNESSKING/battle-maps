"""What each map of this film shows (read by kit/make_w.py, make_m.py, water.py, swamp.py, relief_km.py). The windows are in ../../maps.json.
Every coordinate comes from research/GEO.json (each point: ll, src, acc_m, note). Full worked example: kingsmountain/kit/data/places.py."""
import json as _json, os as _os
_D = _os.path.dirname(_os.path.abspath(__file__))
_G = _json.load(open(_os.path.join(_D, "..", "..", "research", "GEO.json")))
G = lambda k: tuple(_G["points"][k]["ll"])
GL = lambda k: [tuple(p) for p in _G["lines"][k]["ll"]]
W2 = lambda f, p: dict(forest=f, patches=p)            # f = share of woods (kmridge .72, km14 .74, kmwide .46, carolinas .54, east .52), p = open patches
CREST = []                                             # the battle height's crest line [(lat, lon), ...], or []
                                           # {map: [line, ...]} for the faint dashed line (maps.json "border": true)
_A = (-90, 90, -180, 180)                              # keep box: lat0, lat1, lon0, lon1
# one entry per map; the numbers below are the Kings Mountain ones for that scale, keep them
_Z16 = dict(s=2.2, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z14 = dict(s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z11 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60, water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True))
_Z9 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=6.0, tie=24, water=dict(blur=2.0, pier=1, chan=2, island=600, lake=30000))
_Z7 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=20.0, tie=16, water=dict(blur=1.6, pier=1, chan=1, island=400, lake=30000))
_NONE = dict(creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[])
_C = (32.5, 38.0, -86.0, -75.5)
def _ne_lakes(names):
    f = _os.path.join(_D, "ne_lakes.json")
    return [[tuple(p) for p in ring] for nm, rings in _json.load(open(f)).items() if nm in names for ring in rings] if _os.path.exists(f) else []
_CA = [  # (GNIS name, half width, keep box): order = big first (a later river's mouth is tied to the water drawn before it)
    ("Catawba River", 4.2, _C), ("Yadkin River", 4.2, _C), ("Pee Dee River", 4.4, (33.0, 35.6, -80.6, -79.0)), ("Great Pee Dee River", 4.4, _C), ("Broad River", 4.2, (33.9, 35.8, -82.4, -80.9)), ("Saluda River", 3.4, _C),
    ("Santee 1780", 4.6, _C), ("Congaree 1780", 4.2, (33.4, 34.0, -81.2, -80.4)), ("Wateree River", 4.2, _C), ("Savannah River", 4.4, _C), ("Pacolet River", 2.6, _C), ("Enoree River", 2.2, _C), ("Tyger River", 2.4, _C),
    ("Green River", 2.2, (35.1, 35.4, -82.7, -81.9)), ("First Broad River", 2.2, _C), ("Second Broad River", 2.0, _C), ("South Fork Catawba River", 2.6, _C), ("Linville River", 1.7, _C),
    ("Johns River", 1.7, (35.7, 36.2, -81.9, -81.5)), ("Reedy River", 1.8, (34.2, 34.95, -82.5, -82.0)), ("Watauga River", 3.2, _C), ("Nolichucky River", 3.2, _C), ("Holston River", 3.8, _C),
    ("South Fork Holston River", 3.0, _C), ("North Fork Holston River", 2.6, _C), ("Middle Fork Holston River", 1.9, _C), ("French Broad River", 3.4, _C), ("Tennessee River", 4.4, _C), ("Clinch River", 2.8, _C),
    ("Powell River", 2.2, (36.2, 37.1, -84.2, -82.5)), ("Little Tennessee River", 2.8, _C), ("Hiwassee River", 2.6, _C), ("Pigeon River", 2.0, (35.4, 36.1, -83.4, -82.7)), ("Tuckasegee River", 2.0, _C),
    ("North Toe River", 1.9, _C), ("Toe River", 1.9, _C), ("Cane River", 1.6, (35.7, 36.1, -82.5, -82.1)), ("Doe River", 1.6, (36.0, 36.4, -82.3, -82.0)), ("New River", 3.4, (36.3, 37.5, -81.9, -80.4)),
    ("South Fork New River", 2.2, _C), ("North Fork New River", 2.0, _C), ("Cumberland River", 3.0, _C), ("Dan River", 3.2, _C), ("Roanoke River", 3.8, _C), ("Staunton River", 3.8, _C), ("Banister River", 1.9, _C),
    ("Smith River", 1.9, (36.4, 37.1, -80.3, -79.6)), ("Mayo River", 1.6, (36.3, 36.7, -80.2, -79.8)), ("Haw River", 3.0, _C), ("Eno River", 2.4, _C), ("Flat River", 1.8, (36.0, 36.4, -79.1, -78.7)),
    ("Neuse River", 3.4, _C), ("Deep River", 2.6, (35.3, 36.2, -80.2, -78.9)), ("Cape Fear River", 3.8, _C), ("Uwharrie River", 1.9, _C), ("Rocky River", 2.2, (35.0, 35.65, -80.95, -80.0)),
    ("South Yadkin River", 2.0, _C), ("Tar River", 3.0, _C), ("Lumber River", 2.2, _C), ("Little Pee Dee River", 2.4, _C), ("Lynches River", 2.4, _C), ("Black River", 2.0, _C), ("Waccamaw River", 2.0, _C),
    ("Northeast Cape Fear River", 2.2, _C), ("South River", 1.7, (34.5, 35.5, -78.8, -78.2)), ("Meherrin River", 1.9, _C), ("Nottoway River", 1.9, _C), ("Contentnea Creek", 1.6, _C),
    ("Seneca River", 2.2, _C), ("Keowee River", 2.2, _C), ("Tugaloo River", 2.4, _C), ("Chattooga River", 1.8, (34.7, 35.1, -83.5, -83.0)), ("Chattahoochee River", 2.8, _C), ("Oconee River", 2.4, _C),
    ("Etowah River", 2.0, _C), ("Coosawattee River", 1.8, _C), ("Conasauga River", 1.8, _C), ("North Fork Edisto River", 1.8, _C), ("South Fork Edisto River", 1.9, _C), ("Edisto River", 2.2, _C), ("Salkehatchie River", 1.7, _C),
    ("Stevens Creek", 1.6, (33.5, 34.1, -82.5, -81.9)), ("Fishing Creek", 1.5, (34.5, 35.05, -81.4, -80.8)), ("Waxhaw Creek", 1.4, (34.7, 34.95, -80.95, -80.5))]
LL = lambda k: tuple(_G["points"][k]["ll"])
BORDERS = {"home": [GL("ca/nc_sc_line"), GL("ca/nc_va_line")]}
MAPS = {
    "home": dict(**_Z9, **_NONE, nhd=[r[0] for r in _CA if not r[0].endswith("1780")],
        county={"Santee 1780": [("Sumter", "Calhoun"), ("Clarendon", "Calhoun"), ("Clarendon", "Orangeburg"), ("Clarendon", "Berkeley"), ("Williamsburg", "Berkeley"), ("Georgetown", "Berkeley")],
                "Congaree 1780": [("Calhoun", "Richland"), ("Lexington", "Richland")]},
        rivers=_CA, keep=[(*LL(k), 6500) for k in ("kmw/cowpens", "kmw/charlotte", "kmw/gilbert_town", "ca/winnsboro", "ca/camden", "ca/ninety_six", "ca/cheraw", "ca/hillsborough", "ca/bethabara")]
             + [(*LL("ca/ninety_six"), 9500), (LL("ca/camden")[0] - 0.088, LL("ca/camden")[1] + 0.100, 12500)], w_args=W2(0.54, 5)),   # the two stockades are wider than the 6.5 km circle; the picture of Camden stands 13 km south-east of its spot (desk/places_home.json, towns.camden)
}
PLACES = {k.split("/")[-1]: tuple(v["ll"]) for k, v in _G["points"].items()}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
