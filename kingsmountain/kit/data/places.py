"""Kings Mountain (Battle 30) map kit (Marion places.py format; the test's three maps + two overview sheets): every baked river, road, relief and wood.
  kmwide   z11 lowcountry (+ blackmingo)  the Carolina border country: Gilbert Town .. Biggerstaff's .. Cowpens .. Cherokee Ford .. Kings Mountain .. the Catawba
  km14     z14 santee (+ congaree)        the battlefield country, dive landing = the exact 8x close of kmwide
  kmridge  z16 blackriver (+ edisto)      the battle ridge
  carolinas z9                        FULL FILM: the overview sheet, Sycamore Shoals .. Hillsborough .. Camden .. Ninety Six (kmwide = 1/4 scale inside it)
  east     z7                         FULL FILM: the last chapters, Nashville .. Yorktown .. the Thames (carolinas = 1/4 scale inside it)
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
# ---------------------------------------------------------------- the two overview sheets (full film)
LL = lambda k: tuple(_G["points"][k]["ll"])
NCSC_FULL = GL("ca/nc_sc_line"); NCVA = GL("ca/nc_va_line")
BORDERS = {"kmwide": [NCSC], "carolinas": [NCSC_FULL, NCVA]}          # tools/draw_border_km.py
_C = (32.5, 38.0, -86.0, -75.5)
_E = (28.0, 46.5, -98.5, -65.0)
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
_EA = [("NE Mississippi", 3.6, _E), ("NE Ohio", 3.4, _E), ("NE Tennessee", 3.0, _E), ("NE Cumberland", 2.6, _E), ("NE Kentucky", 2.2, _E), ("NE Green", 2.0, (36.8, 38.0, -88.0, -84.5)), ("NE Licking", 1.7, (37.5, 39.3, -84.8, -83.0)),
    ("NE Salt", 1.5, (37.5, 38.2, -86.2, -84.7)), ("NE Big Sandy", 1.7, (37.8, 38.6, -82.8, -82.4)), ("NE Kanawha", 2.0, _E), ("NE New", 2.0, (36.2, 38.3, -81.6, -80.3)), ("NE Holston", 2.2, _E), ("NE S.  Fk.  Holston", 1.6, _E),
    ("NE French Broad", 2.0, _E), ("NE Clinch", 1.9, _E), ("NE Nolichucky", 1.6, _E), ("NE Catawba", 2.0, _E), ("NE Wateree", 2.0, _E), ("NE Santee", 2.2, _E), ("NE Congaree", 2.0, _E), ("NE Broad", 1.9, (33.9, 35.8, -82.4, -80.9)),
    ("NE Saluda", 1.7, _E), ("NE Yadkin", 2.0, _E), ("NE Great Pee Dee", 2.2, _E), ("NE Cape Fear", 2.0, _E), ("NE Haw", 1.6, _E), ("NE Deep", 1.4, _E), ("NE Neuse", 1.8, _E), ("NE Tar", 1.6, _E), ("NE Roanoke", 2.2, _E), ("NE Dan", 1.8, _E),
    ("James River", 2.4, (36.9, 38.0, -79.9, -76.2)), ("NE York", 2.0, (37.0, 37.8, -77.2, -76.2)), ("NE Rappahannock", 1.8, _E), ("NE Potomac", 2.2, _E), ("NE Shenandoah", 1.6, _E), ("NE Susquehanna", 2.4, _E), ("NE W. Branch Susquehanna", 1.7, _E),
    ("NE Delaware", 2.0, _E), ("NE Hudson", 2.4, _E), ("NE Mohawk", 1.7, _E), ("NE Connecticut", 2.0, _E), ("NE Allegheny", 2.0, _E), ("NE Monongahela", 1.9, _E), ("NE Muskingum", 1.8, _E), ("NE Scioto", 1.8, _E), ("NE Great Miami", 1.7, _E),
    ("NE Wabash", 2.4, _E), ("NE White", 1.7, (38.3, 40.3, -87.8, -84.8)), ("NE Maumee", 2.0, _E), ("NE Illinois", 2.0, (38.9, 41.6, -90.7, -88.0)), ("NE Thames", 1.9, (42.2, 43.4, -82.7, -80.5)), ("NE Niagara", 2.2, _E), ("NE St. Clair", 2.2, _E),
    ("NE St. Lawrence", 3.2, _E), ("NE Savannah", 2.0, _E), ("NE Altamaha", 2.0, _E), ("NE Ocmulgee", 1.6, _E), ("NE Oconee", 1.6, _E), ("NE Chattahoochee", 1.8, _E), ("NE Alabama", 2.0, _E), ("NE Tallapoosa", 1.5, _E), ("NE Tombigbee", 1.8, _E),
    ("NE Black Warrior", 1.6, _E), ("NE Missouri", 2.6, _E), ("NE Duck", 1.5, _E), ("NE Elk", 1.3, (34.7, 35.5, -87.4, -85.8)), ("NE Hiwassee", 1.5, _E), ("NE Edisto", 1.5, _E), ("NE Muskegon", 1.5, _E), ("NE Grand", 1.6, (42.5, 43.3, -86.4, -84.0))]
_LAKES = ("Lake Erie", "Lake Ontario", "Lake Huron", "Lake Michigan", "Georgian Bay", "Saginaw Bay", "Lake Saint Clair", "Lake Champlain", "Lake Winnebago", "Lake Simcoe", "Cayuga Lake", "Seneca Lake", "Keuka Lake", "Oneida Lake", "Lake George")
MAPS["carolinas"] = dict(
    s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=6.0, tie=24,
    water=dict(blur=2.0, pier=1, chan=2, island=600, lake=30000),
    nhd=[r[0] for r in _CA if not r[0].endswith("1780")],
    county={"Santee 1780": [("Sumter", "Calhoun"), ("Clarendon", "Calhoun"), ("Clarendon", "Orangeburg"), ("Clarendon", "Berkeley"), ("Williamsburg", "Berkeley"), ("Georgetown", "Berkeley")],
            "Congaree 1780": [("Calhoun", "Richland"), ("Lexington", "Richland")]},
    rivers=_CA, creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[],
    keep=[(*v, 6500) for v in map(LL, ("ca/sycamore_shoals", "ca/quaker_meadows", "kmw/gilbert_town", "kmw/cowpens", "ca/bethabara", "ca/hillsborough", "ca/winnsboro", "ca/camden", "ca/ninety_six", "kmw/charlotte", "km/ridge_centre", "ca/waxhaws"))], w_args=W2(0.54, 5),
)
MAPS["east"] = dict(
    s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=20.0, tie=16,
    water=dict(blur=1.6, pier=1, chan=1, island=400, lake=30000),
    wet=[(6, [(38.90, -77.04), (38.70, -77.05), (38.55, -77.24), (38.38, -77.29), (38.36, -77.10), (38.33, -76.98), (38.22, -76.92), (38.12, -76.55)]),   # the tidal reaches the 1 km land mask loses: Potomac,
         (4, [(38.31, -77.46), (38.18, -77.20), (38.08, -77.02), (37.93, -76.86), (37.80, -76.72), (37.65, -76.55), (37.60, -76.38)]),                       # Rappahannock,
         (5, [(37.53, -76.80), (37.43, -76.70), (37.32, -76.60), (37.24, -76.51), (37.24, -76.38)]),                                                         # York (Yorktown),
         (6, [(40.21, -74.77), (40.08, -74.87), (39.95, -75.13), (39.86, -75.33), (39.74, -75.49), (39.58, -75.57), (39.42, -75.52)]),                       # Delaware,
         (5, [(34.24, -77.95), (34.08, -77.93), (33.93, -77.98)])],                                                                                          # Cape Fear
    nhd=["James River"], rivers=_EA, creeks=0, swamp=None, ponds=_ne_lakes(_LAKES), towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[],
    keep=[(*v, 16000) for k, v in ((k, LL(k)) for k in _G["points"]) if k.startswith("ea/")], w_args=W2(0.52, 5),
)
PLACES = {
    "kings_mountain": KM, "cowpens": COW, "gilbert_town": GILB, "biggerstaffs": BIGG, "cherokee_ford": CHERF, "alexanders_ford": G("kmw/alexanders_ford"),
    "charlotte": G("kmw/charlotte"), "kings_pinnacle": G("kmw/kings_pinnacle"),
    "ridge_sw_end": G("km/ridge_sw_end"), "ridge_high_point": G("km/ridge_high_point"), "ridge_centre": G("km/ridge_centre"), "ridge_ne_end": G("km/ridge_ne_end"),
    "ferguson_camp": G("km/ferguson_camp"), "ferguson_cairn": G("km/ferguson_cairn"), "ferguson_fell": G("km/ferguson_fell"), "chronicle_marker": G("km/chronicle_marker"),
    "long_branch_head": G("km/long_branch_head"),
}
PLACES.update({k.split("/")[1]: LL(k) for k in _G["points"] if k[:3] in ("ca/", "ea/") and k.split("/")[1] not in PLACES})
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
