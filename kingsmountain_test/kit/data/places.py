"""Kings Mountain TEST (7 Oct 1780) map kit (Marion places.py format; copy of the Little Bighorn kit): every baked river, road, relief and wood.
  kmwide   z11 lowcountry (+ blackmingo)  the Carolina border country: Gilbert Town .. Biggerstaff's .. Cowpens .. Cherokee Ford .. Kings Mountain .. the Catawba
  km14     z14 santee (+ congaree)        the battlefield country, dive landing = the exact 8x close of kmwide
  kmridge  z16 blackriver (+ edisto)      the battle ridge
Sources: research/GEO.json (each point src + acc_m). Rivers: NHD flowlines by GNIS name (kit/fetch_rivers.py; artificial paths = the old channels).
1780: NO reservoirs (nosea: only the named rivers are water), NO railroads, NO modern roads or towns, NO baked names. ONE rut road: the NPS historic
route of the Overmountain men, Cowpens -> Cherokee Ford -> Kings Mountain (kmwide + km14). The NC / SC line = tools/draw_border_km.py (kmwide).
Woods: the locked woods style; km14 / kmridge = the old-growth hardwood slopes, `keep` circles along the crest line keep the ridge top bare."""
import json as _json, os as _os
_D = _os.path.dirname(_os.path.abspath(__file__))
_G = _json.load(open(_os.path.join(_D, "..", "..", "research", "GEO.json")))
G = lambda k: tuple(_G["points"][k]["ll"])
GL = lambda k: [tuple(p) for p in _G["lines"][k]["ll"]]
W2 = lambda f, p: dict(forest=f, patches=p)
KM = G("kmw/kings_mountain"); COW = G("kmw/cowpens"); GILB = G("kmw/gilbert_town"); BIGG = G("kmw/biggerstaffs"); CHERF = G("kmw/cherokee_ford")
CREST = GL("km/crest"); OVT = GL("kmw/ovt_cowpens_kings_mountain"); NCSC = GL("kmw/nc_sc_line")
OVT = [p for p in OVT if ((p[0] - CHERF[0]) * 111) ** 2 + ((p[1] - CHERF[1]) * 91) ** 2 > 1.2 ** 2 or p[1] < CHERF[1] - 0.009]   # the traced line runs along the river at the ford: cross it squarely
_i = next(i for i, p in enumerate(OVT) if p[1] > CHERF[1]); OVT.insert(_i, CHERF)
_A = (34.5, 36.0, -83.0, -80.3)
crest_keep = lambda r: [(la, lo, r) for la, lo in CREST]
MAPS = {
    "kmwide": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True),
        nhd=["Broad River", "Catawba River", "French Broad River", "Green River", "First Broad River", "Second Broad River", "Pacolet River", "North Pacolet River",
             "South Pacolet River", "South Fork Catawba River", "Buffalo Creek", "Kings Creek", "Clark Fork", "Bullock Creek", "Thicketty Creek", "Cane Creek", "Sandy Run",
             "Enoree River", "South Tyger River", "Middle Tyger River", "North Tyger River", "Tyger River", "Lawsons Fork Creek", "Fairforest Creek", "Turkey Creek",
             "Fishing Creek", "Allison Creek", "Crowders Creek", "Sugar Creek", "Henry Fork", "Jacob Fork", "Saluda River", "North Saluda River", "South Saluda River",
             "Swannanoa River", "Rocky River", "Knob Creek", "Cove Creek"],
        rivers=[("Broad River", 3.6, _A), ("Catawba River", 3.8, _A), ("French Broad River", 3.0, _A), ("Pacolet River", 2.4, _A), ("Green River", 2.2, _A),
                ("First Broad River", 2.2, _A), ("Second Broad River", 2.2, _A), ("South Fork Catawba River", 2.5, _A), ("Saluda River", 2.4, _A), ("Enoree River", 1.9, _A),
                ("Tyger River", 2.1, _A), ("South Tyger River", 1.6, _A), ("Middle Tyger River", 1.5, _A), ("North Tyger River", 1.6, _A), ("North Pacolet River", 1.6, _A),
                ("South Pacolet River", 1.6, _A), ("Henry Fork", 1.6, _A), ("Jacob Fork", 1.5, _A), ("North Saluda River", 1.6, _A), ("South Saluda River", 1.6, _A),
                ("Rocky River", 1.7, (34.9, 35.6, -80.8, -80.3)), ("Swannanoa River", 1.5, _A),
                ("Buffalo Creek", 1.6, (35.0, 35.7, -81.65, -81.30)), ("Kings Creek", 1.5, (34.95, 35.3, -81.6, -81.3)), ("Clark Fork", 1.2, (34.95, 35.25, -81.5, -81.2)),
                ("Bullock Creek", 1.3, (34.8, 35.2, -81.6, -81.2)), ("Thicketty Creek", 1.4, (34.85, 35.2, -82.0, -81.45)), ("Sandy Run", 1.2, (35.1, 35.5, -81.9, -81.5)),
                ("Lawsons Fork Creek", 1.3, _A), ("Fairforest Creek", 1.3, _A), ("Turkey Creek", 1.2, (34.75, 35.1, -81.6, -81.1)), ("Fishing Creek", 1.3, (34.7, 35.1, -81.4, -80.8)),
                ("Allison Creek", 1.2, (34.95, 35.2, -81.4, -80.9)), ("Crowders Creek", 1.3, (35.0, 35.35, -81.4, -80.9)), ("Sugar Creek", 1.3, (34.9, 35.35, -81.0, -80.75)),
                ("Knob Creek", 1.1, (35.3, 35.7, -81.7, -81.4)), ("Cove Creek", 1.1, (35.3, 35.6, -82.3, -81.9)), ("Cane Creek", 1.2, (35.4, 35.65, -82.0, -81.75))],
        creeks=0, swamp=None, towns={}, ford=True, roads=[("ovt", OVT)], rails=[], ferries=[], relief=[], mounds=[], keep=[(*KM, 900), (*COW, 1500), (*BIGG, 900), (*GILB, 900)], w_args=W2(0.46, 5),
    ),
    "km14": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Kings Creek", "Clark Fork", "Long Branch", "Stonehouse Branch", "Garner Branch", "Ponders Branch", "Dixon Branch", "Bullock Creek", "South Crowders Creek",
             "South Fork Crowders Creek", "Buffalo Creek", "Broad River", "Beason Creek", "Jennings Branch"],
        rivers=[("Broad River", 9.0, _A), ("Kings Creek", 3.6, _A), ("Clark Fork", 3.0, (35.0, 35.3, -81.5, -81.2)), ("Buffalo Creek", 3.6, (35.0, 35.3, -81.65, -81.3)), ("Bullock Creek", 2.8, _A),
                ("Beason Creek", 2.2, _A), ("Long Branch", 1.9, (35.09, 35.20, -81.42, -81.32)), ("Stonehouse Branch", 1.9, _A), ("Garner Branch", 1.8, _A), ("Ponders Branch", 1.8, _A),
                ("Dixon Branch", 1.8, (35.05, 35.25, -81.5, -81.25)), ("South Crowders Creek", 2.2, _A), ("South Fork Crowders Creek", 2.2, _A), ("Jennings Branch", 1.7, (35.05, 35.25, -81.5, -81.25))],
        creeks=0, swamp=None, towns={}, ford=True, roads=[("ovt", OVT)], rails=[], ferries=[], relief=[], mounds=[], keep=crest_keep(55), w_args=W2(0.74, 6),
    ),
    "kmridge": dict(
        s=2.2, ferry_scale=2.2, label_k=1.0, relief_ex=4.0, tie=200,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Long Branch", "Stonehouse Branch"],
        rivers=[("Long Branch", 3.0, (35.11, 35.17, -81.42, -81.34)), ("Stonehouse Branch", 3.0, _A)],
        creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=crest_keep(42), w_args=W2(0.72, 5),
    ),
}
PLACES = {
    "kings_mountain": KM, "cowpens": COW, "gilbert_town": GILB, "biggerstaffs": BIGG, "cherokee_ford": CHERF, "alexanders_ford": G("kmw/alexanders_ford"),
    "charlotte": G("kmw/charlotte"), "kings_pinnacle": G("kmw/kings_pinnacle"),
    "ridge_sw_end": G("km/ridge_sw_end"), "ridge_high_point": G("km/ridge_high_point"), "ridge_centre": G("km/ridge_centre"), "ridge_ne_end": G("km/ridge_ne_end"),
    "ferguson_camp": G("km/ferguson_camp"), "ferguson_cairn": G("km/ferguson_cairn"), "ferguson_fell": G("km/ferguson_fell"), "chronicle_marker": G("km/chronicle_marker"),
    "long_branch_head": G("km/long_branch_head"),
}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
