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
MAPS = {
    # nhd = the GNIS river names to fetch; rivers = (name, half width in map px, keep box), big rivers first; keep = (lat, lon, metres) kept free of woods
    # THE HOME MAP (STYLE_LOCK 2j recipe): name EVERY river of the region, big rivers first (the Carolinas: the list _CA of kingsmountain/kit/data/places.py); fewer than 20 = a bare sheet.
    # keep = 6500 m round every painted place, wider under a stockade, and under a town picture that stands beside its river
    "home": dict(**_Z9, **_NONE, nhd=[], rivers=[], keep=[], w_args=W2(0.54, 5)),
    "field": dict(**_Z16, **_NONE, nhd=[], rivers=[], keep=[(la, lo, 42) for la, lo in CREST], w_args=W2(0.72, 5)),
    # the cloud dive's pair (maps.json "wide" and "close"; make_maps.py works out the close window, checks it is exactly 8x inside the wide one and writes the dive film file)
    "wide": dict(**_Z11, **_NONE, nhd=[], rivers=[], keep=[], w_args=W2(0.46, 5)),
    "close": dict(**_Z14, **_NONE, nhd=[], rivers=[], keep=[], w_args=W2(0.74, 6)),
}
PLACES = {k.split("/")[-1]: tuple(v["ll"]) for k, v in _G["points"].items()}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
