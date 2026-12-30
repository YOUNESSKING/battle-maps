"""What each map of this film shows (read by kit/make_w.py, make_m.py, water.py, swamp.py, relief_km.py). The windows are in ../../maps.json.
Every coordinate comes from research/GEO.json (each point: ll, src, acc_m, note). Full worked example: kingsmountain/kit/data/places.py."""
import json as _json, os as _os
_D = _os.path.dirname(_os.path.abspath(__file__))
_G = _json.load(open(_os.path.join(_D, "..", "..", "research", "GEO.json")))
G = lambda k: tuple(_G["points"][k]["ll"])
GL = lambda k: [tuple(p) for p in _G["lines"][k]["ll"]]
W2 = lambda f, p: dict(forest=f, patches=p)            # f = share of woods (kmridge .72, km14 .74, kmwide .46, carolinas .54, east .52), p = open patches
CREST = []                                             # the battle height's crest line [(lat, lon), ...], or []
BORDERS = {}                                           # {map: [line, ...]} for the faint dashed line (maps.json "border": true)
_A = (-90, 90, -180, 180)                              # keep box: lat0, lat1, lon0, lon1
# one entry per map; the numbers below are the Kings Mountain ones for that scale, keep them
_Z16 = dict(s=2.2, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z14 = dict(s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200, water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True))
_Z11 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60, water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True))
_Z9 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=6.0, tie=24, water=dict(blur=2.0, pier=1, chan=2, island=600, lake=30000))
_Z7 = dict(s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=20.0, tie=16, water=dict(blur=1.6, pier=1, chan=1, island=400, lake=30000))
_NONE = dict(creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[])
_R = lambda s: [(n, float(w), _A) for n, w in (x.rsplit(" ", 1) for x in s.split("; "))]
_N = lambda r: [x[0] for x in r]
_W = lambda f: _json.load(open(_os.path.join(_D, "..", "..", "research", f)))
BAY = [[tuple(p) for p in q] for q in _W("WATER_1775.json")["polys"]]                      # the water round Boston in 1775 (Page's two plans); today much of it is filled
LAKES = [[tuple(p) for p in q] for n, v in _W("LAKES.json")["lakes"].items() for q in v]   # natural lakes, USGS NHD
_HOME = _R("Hudson River 4.6; Connecticut River 4.6; Merrimack River 4.2; Mohawk River 3.8; Delaware River 3.4; Susquehanna River 3.4; Housatonic River 3.2; Kennebec River 3.8; Androscoggin River 3.6; Saco River 3.2; Hoosic River 2.8; Walloomsac River 2.0; Batten Kill 2.4; Otter Creek 2.8; Winooski River 2.8; Lamoille River 2.6; White River 2.6; "
    "Black River 2.0; West River 2.4; Williams River 1.8; Saxtons River 1.7; Ottauquechee River 2.1; Deerfield River 2.6; Westfield River 2.5; Farmington River 2.5; Chicopee River 2.4; Millers River 2.2; Ashuelot River 2.2; Sugar River 2.0; Mascoma River 1.9; Cold River 1.8; Ammonoosuc River 2.2; Quaboag River 1.8; Ware River 1.9; Swift River 1.8; Green River 1.6; "
    "Contoocook River 2.5; Pemigewasset River 2.8; Winnipesaukee River 2.2; Blackwater River 1.8; Warner River 1.7; Suncook River 1.9; Soucook River 1.7; Piscataquog River 2.0; South Branch Piscataquog River 1.6; Souhegan River 2.0; Nashua River 2.3; Concord River 2.2; Sudbury River 2.0; Assabet River 1.9; Shawsheen River 1.7; Spicket River 1.5; Powwow River 1.5; Smith River 1.7; Baker River 1.8; Beaver Brook 1.4; Cohas Brook 1.4; "
    "Piscataqua River 3.0; Lamprey River 2.0; Exeter River 1.9; Squamscott River 1.9; Cocheco River 1.9; Salmon Falls River 2.0; Isinglass River 1.6; Oyster River 1.5; Ossipee River 1.8; Little Ossipee River 1.7; Mousam River 1.6; York River 1.6; Presumpscot River 1.9; "
    "Charles River 2.4; Mystic River 1.8; Ipswich River 2.0; Parker River 1.6; Neponset River 1.8; Saugus River 1.5; Taunton River 2.4; Blackstone River 2.4; Quinebaug River 2.2; Shetucket River 2.0; Thames River 2.8; Willimantic River 1.8; French River 1.7; Pawtuxet River 1.8; Naugatuck River 2.0; Quinnipiac River 1.9; "
    "Schoharie Creek 2.4; Sacandaga River 2.4; Schroon River 2.0; Kayaderosseras Creek 1.8; Fish Creek 1.7; Kinderhook Creek 1.9; Catskill Creek 1.8; Esopus Creek 2.0; Rondout Creek 2.0; Normans Kill 1.7; Poesten Kill 1.5; Little Hoosic River 1.5; Roeliff Jansen Kill 1.6; Wappinger Creek 1.6; Mettawee River 2.0; Poultney River 2.0; Castleton River 1.6; Wood Creek 2.0; Halfway Creek 1.5; "
    "Boquet River 1.9; Ausable River 1.9; Mad River 1.7; Dog River 1.6; Lemon Fair River 1.5; New Haven River 1.6; Lewis Creek 1.5; Moose River 1.7; Green River 1.5; Little White Creek 1.4; Owl Kill 1.4; Moses Kill 1.4")
_WIDE = _R("Hudson River 5.0; Connecticut River 5.0; Black River 2.2; Williams River 1.8; Saxtons River 1.7; Cold River 1.8; Sugar River 1.8; Mohawk River 4.0; Hoosic River 3.2; Batten Kill 3.0; Walloomsac River 2.6; Mettawee River 2.2; West River 2.4; Deerfield River 2.6; North Branch Deerfield River 1.8; Little White Creek 1.8; Owl Kill 1.8; White Creek 1.8; Black Creek 1.8; Fish Creek 2.2; Kayaderosseras Creek 2.0; Moses Kill 1.8; Snook Kill 1.8; Anthony Kill 1.7; Tomhannock Creek 1.8; "
    "Little Hoosic River 1.8; Poesten Kill 1.8; Wynants Kill 1.6; Roaring Branch 1.6; Paran Creek 1.6; Furnace Brook 1.4; South Stream 1.4; Jewett Brook 1.4; Green River 1.8; Winhall River 1.8; Mill Brook 1.4; Halfway Creek 1.7; Wood Creek 2.2; Dead Creek 1.4; Camden Creek 1.5; Slocum Creek 1.4; Fryer Brook 1.4; Flatley Brook 1.4; Alplaus Kill 1.6; Mourning Kill 1.5; Drummond Creek 1.4; Steele Brook 1.3; Bromley Brook 1.3; Mad Tom Brook 1.3; Indian River 1.6; Saddles Brook 1.3; Cold Spring Brook 1.4")
_BWIDE = _R("Merrimack River 4.2; Charles River 2.8; Mystic River 2.2; Ipswich River 2.4; Concord River 2.4; Sudbury River 2.2; Assabet River 2.2; Shawsheen River 2.0; Nashua River 2.4; Neponset River 2.2; Saugus River 1.8; Parker River 1.8; Aberjona River 1.7; Malden River 1.7; Alewife Brook 1.5; Spicket River 1.7; Powwow River 1.7; Little River 1.5; Danvers River 2.0; Rowley River 1.6; Egypt River 1.4; Mill River 1.5; "
    "Weymouth Back River 1.8; Weymouth Fore River 1.8; North River 1.8; South River 1.6; Stony Brook 1.5; Muddy River 1.5; Beaver Brook 1.4; Fish Brook 1.4; Souhegan River 1.8; Salmon Brook 1.4; Mother Brook 1.4; Millers River 1.4")
_WF = _R("Walloomsac River 5.0; Hoosic River 7.0; Little White Creek 2.6; White Creek 2.2; Owl Kill 2.4; Cold Spring Brook 2.0; Woods Brook 1.7; Paran Creek 2.2; Little Hoosic River 2.2; Shingle Hollow Brook 1.6; Browns Brook 1.6")
_SF = _R("Hudson River 13; Batten Kill 5.0; Fish Creek 4.0; Pecks Creek 1.8; Slocum Creek 2.0; Van Antwerp Creek 1.8; Hurds Brook 1.7; Cole Brook 1.7; Fryer Brook 1.8; Flatley Brook 1.8; Gavettes Brook 1.6; Tuttle Brook 1.5; Cold Brook 1.5; Snook Kill 2.2; Moses Kill 2.4")
_BF = _R("Mystic River 6.0; Charles River 7.0; Malden River 3.0; Aberjona River 2.6; Alewife Brook 2.2; Saugus River 3.5; Pines River 2.6; Muddy River 2.2; Stony Brook 1.8; Millers River 2.0; Neponset River 4.0; Mill Creek 2.0")
_W16 = _R("Walloomsac River 13; Little White Creek 5.0; Cold Spring Brook 4.0; Hoosic River 20")
_S15 = _R("Hudson River 26; Batten Kill 10; Fish Creek 8; Pecks Creek 3.5; Slocum Creek 3.5; Van Antwerp Creek 3.5; Hurds Brook 3.0; Fryer Brook 3.0; Flatley Brook 3.0")
_B16 = _R("Mystic River 20; Malden River 9; Millers River 6")
_SEA = lambda z: {**z, "water": {**z["water"], "nosea": False}}                             # Boston is on the sea: the coast of the elevation data stays, the 1775 water is laid over it
RD = lambda *k: [(x, GL("road/" + x)) for x in k]
_F = dict(creeks=0, swamp=None, rails=[], ferries=[], relief=[], mounds=[], towns={})
_HK = [(k, 6500) for k in ("bennington", "albany", "fort_edward", "saratoga", "manchester_vt", "concord_nh", "no4", "derryfield", "boston", "portsmouth", "haverhill", "newburyport", "salem", "skenesborough")]
_FARM = [(*G("home/walloomsac"), 420), (42.9285, -73.3120, 260), (42.9340, -73.2985, 330), (42.9365, -73.2945, 420), (42.9310, -73.2960, 260), (42.9320, -73.3060, 160), (42.9255, -73.3300, 300), (42.9380, -73.2880, 300), (42.9381, -73.3040, 95)]          # open ground of the Durnford plan: the river flats, the fields below the hill, the top of the work
_FLATS = [(43.0967, -73.5815, 420), (43.1010, -73.5795, 480), (43.1060, -73.5800, 480), (43.1110, -73.5800, 420), (43.1155, -73.5830, 280), (43.1040, -73.5690, 520), (43.0950, -73.5710, 450), (43.0880, -73.5830, 450), (43.1115, -73.5700, 300), (43.0983, -73.5945, 330), (43.1090, -73.5850, 300), (43.1250, -73.5935, 300), (43.1183, -73.5877, 60)]   # open ground of the Faden plan: river flats and camps
_CLOSEW = [(*G("walloomsac/dragoon_redoubt"), 95)]
_BWOODS = [[(42.3780, -71.1030), (42.3830, -71.1010), (42.3820, -71.0930), (42.3760, -71.0890), (42.3700, -71.0930), (42.3705, -71.1020)], [(42.3945, -71.1110), (42.4010, -71.1070), (42.3990, -71.0985), (42.3930, -71.0990)], [(42.3990, -71.0620), (42.4060, -71.0600), (42.4060, -71.0480), (42.3985, -71.0500)], [(42.3960, -71.0420), (42.4040, -71.0400), (42.4030, -71.0310), (42.3960, -71.0330)]]   # the woods Page prints round Charlestown (environs map, about 200 m); the peninsula was pasture
BORDERS = {"home": [GL("home/massachusetts_line")]}
MAPS = {
    "home": dict(**_Z9, **_NONE, nhd=_N(_HOME), rivers=_HOME, ponds=LAKES + BAY, keep=[(*G("home/" + k), r) for k, r in _HK], w_args=W2(0.54, 5)),
    "hudson": dict(**_Z11, **_NONE, nhd=_N(_WIDE), rivers=_WIDE, ponds=[q for q in LAKES if 42.5 < q[0][0] < 43.9 and q[0][1] < -72.8], keep=[(*G("home/" + k), 1700) for k in ("bennington", "fort_edward", "saratoga", "manchester_vt", "stillwater", "cambridge_ny", "sancoick", "fort_miller")], w_args=W2(0.46, 5)),
    "bayside": dict(**_SEA(_Z11), **_NONE, nhd=_N(_BWIDE), rivers=_BWIDE, ponds=BAY, keep=[(*G("home/" + k), 1700) for k in ("boston", "medford", "charlestown_ma", "lexington", "salem", "haverhill")], w_args=W2(0.46, 5)),
    "closeb": dict(**_SEA(_Z14), **_F, roads=RD("charlestown_main", "charlestown_hill"), nhd=_N(_BF), rivers=_BF, ponds=BAY, woods=_BWOODS, keep=[], w_args=W2(0.74, 6)),
    "closew": dict(**_Z14, **_F, roads=RD("walloomsac"), nhd=_N(_WF), rivers=_WF, keep=_FARM, w_args=W2(0.74, 6)),
    "closes": dict(**_Z14, **_F, roads=RD("saratoga", "saratoga_east"), nhd=_N(_SF), rivers=_SF, keep=_FLATS, w_args=W2(0.74, 6)),
    "charlestown": dict(**_SEA(_Z16), **_F, roads=RD("charlestown_main", "charlestown_hill", "charlestown_back"), nhd=_N(_B16), rivers=_B16, ponds=BAY, woods=_BWOODS, keep=[], w_args=W2(0.72, 5)),
    "walloomsac": dict(**_Z16, **_F, roads=RD("walloomsac"), nhd=_N(_W16), rivers=_W16, keep=_FARM, w_args=W2(0.72, 5)),
    "saratoga": dict(**_Z16, **_F, roads=RD("saratoga", "saratoga_east"), nhd=_N(_S15), rivers=_S15, keep=_FLATS, w_args=W2(0.72, 5)),
}
PLACES = {k.split("/")[-1]: tuple(v["ll"]) for k, v in _G["points"].items()}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
