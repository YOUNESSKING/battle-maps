"""Battle 27 "After the Little Bighorn" map kit (Marion places.py format; copy of the Hancock #26 / Custer #23 kits): every baked place, river and
relief area, in lat/lon. Six slots (2880 x 1620 map px; tools/map_slots.py writes Marion's slot files):
  lbwide  z11 lowcountry  NEW: the Little Bighorn valley in its region (dive start): LBH mouth .. battlefield .. Wolf Mountains .. Rosebud battlefield
  lbh     z14 santee      REUSED Custer #23 (dive landing; relief + json copied from custer/assets, entry below = Custer's verbatim)
  plains  z7  blackriver  NEW: the Great Sioux War theatre 1876-81 (Fort Walsh / Wood Mountain .. Black Hills .. Fort Robinson .. Fort Randall)
  hills   z9  blackmingo  NEW: the Black Hills close + Camp Robinson, Red Cloud / Spotted Tail Agencies
  usa     z6  congaree    NEW: the news chapter (Montana / Dakota .. St. Paul .. Chicago .. Washington / Philadelphia / New York)
  lbh     --  edisto      = a copy of lbh (tools/map_slots.py)
Sources: research/GEO.json (Custer lbh/* verbatim + our lbw/ pl/ hl/ us/ points, each with src + acc_m). Rivers: NHD flowlines by GNIS name
(kit/fetch_rivers.py; lbwide, hills, plains) + Natural Earth 10m (kit/fetch_rivers_ne.py: the Canadian Milk River + Frenchman River on plains, the
big rivers + Great Lakes on usa). 1876: NO roads, NO railroads, NO reservoirs (Yellowtail / Bighorn Lake, Fort Peck, Sakakawea, Oahe, Angostura,
Pactola, Sheridan Lake are land: the land mask is elevation > 0.5 m and NHD artificial paths give the old channel), NO baked names at all: every
town (painted, unlabelled), fort, agency and battlefield is a PLACE (live label). Woods: the locked woods style ONLY inside `woods` polygons (the
pine-dark Black Hills; the eastern woodlands on usa); lbwide / lbh = Custer's light river cottonwoods (forest 0.03).
"""
import json as _json, os as _os
_D = _os.path.dirname(_os.path.abspath(__file__))
_G = {}
try: _G = _json.load(open(_os.path.join(_D, "..", "..", "research", "GEO.json")))
except Exception: pass
def G(key, default):
    """a verified point from research/GEO.json if present, else the estimate given here"""
    p = _G.get("points", {}).get(key)
    return tuple(p["ll"]) if p else default
def GL(key, default):
    l = _G.get("lines", {}).get(key)
    return [tuple(p) for p in l["ll"]] if l else default
W2 = lambda f, p: dict(forest=f, patches=p)
def _ne_lakes(names):
    """Natural Earth 10m natural lakes (kit/data/ne_lakes.json, kit/fetch_rivers_ne.py) by name -> pond polygons"""
    f = _os.path.join(_D, "ne_lakes.json")
    if not _os.path.exists(f): return []
    return [[tuple(p) for p in ring] for nm, rings in _json.load(open(f)).items() if nm in names for ring in rings]

# ---------------------------------------------------------------- Little Bighorn (lbh z14; no roads in 1876) -- Custer #23 verbatim
LSH = G("lbh/last_stand_hill", (45.5703, -107.4271)); RENOH = G("lbh/reno_hill", (45.5206, -107.3770)); FORDA = G("lbh/ford_a_reno_crossing", (45.5016, -107.3803))
WEIR = G("lbh/weir_point", (45.5341, -107.3929)); FORDB = G("lbh/ford_b_medicine_tail", (45.5475, -107.4165)); CALHOUN = G("lbh/calhoun_hill", (45.5639, -107.4174))
VSOUTH = G("lbh/village_south_hunkpapa_approx", (45.5096, -107.3839)); VCENT = G("lbh/village_centre_approx", (45.5236, -107.4031)); VNORTH = G("lbh/village_north_cheyenne_approx", (45.5454, -107.4140))
RBDEF = G("lbh/reno_benteen_defense_site", (45.5206, -107.3770)); DEEPR = G("lbh/deep_ravine", (45.5652, -107.4306)); KEOGH = G("lbh/keogh_crazy_horse_fight", (45.5670, -107.4214))
TIMBER = G("lbh/timber_reno_retreat", (45.5216, -107.3880)); RETREAD = G("lbh/retread_ford", (45.5208, -107.3855)); FORDC = G("lbh/ford_c_deep_coulee", (45.5487, -107.4200))
SHARPS = G("lbh/sharpshooter_ridge", (45.5270, -107.3817)); NYE = G("lbh/nye_cartwright_ridge", (45.5563, -107.3967)); LUCE = G("lbh/luce_ridge", (45.5562, -107.3820))
BATTLER = G("lbh/battle_ridge", (45.5676, -107.4231)); GREASY = G("lbh/greasy_grass_ridge", (45.5592, -107.4234)); WOODLEG = G("lbh/wooden_leg_hill", (45.5729, -107.4286))

# ---------------------------------------------------------------- the region (lbwide z11)
CROWS = G("lbw/crows_nest", (45.4459, -107.1396)); ROSEBUDB = G("lbw/rosebud_battlefield", (45.2203, -106.9759)); WOLFM = G("lbw/wolf_mountains", (45.1961, -107.1408))
DIVIDE = G("lbw/davis_reno_divide", (45.475, -107.170)); LBHMOUTH = G("lbw/lbh_mouth", (45.7330, -107.6080))
WOLF_RELIEF = [(45.50, -107.24), (45.47, -107.10), (45.30, -107.02), (45.08, -107.00), (45.00, -107.05), (45.00, -107.30), (45.15, -107.28), (45.35, -107.30)]
PRYOR_RELIEF = [(45.30, -108.30), (45.30, -108.05), (45.12, -108.00), (45.00, -108.05), (45.00, -108.30)]   # Bighorn Canyon / Pryor Mtns at the SW edge

# ---------------------------------------------------------------- the theatre (plains z7) + the Black Hills (hills z9)
BISM = G("pl/bismarck", (46.8083, -100.7837)); FTLINC = G("pl/fort_abraham_lincoln", (46.756, -100.845)); FTBUF = G("pl/fort_buford", (47.9864, -104.0003))
FTKEO = G("pl/fort_keogh", (46.38, -105.85)); SLIMB = G("pl/slim_buttes", (45.5434, -103.1248)); WOLFB = G("pl/wolf_mountain_battle_butte", (45.2859, -106.5806))
LAMED = G("pl/lame_deer_fight", (45.615, -106.678)); DULLK = G("pl/dull_knife_fight", (43.76, -106.9486)); FTROB = G("pl/fort_robinson", (42.6667, -103.4667))
REDCL = G("pl/red_cloud_agency", (42.6708, -103.4367)); SPOTT = G("pl/spotted_tail_agency", (42.852, -102.7442)); STROCK = G("pl/standing_rock", (46.087, -100.630))
FTRAND = G("pl/fort_randall", (43.04, -98.56)); WOODMTN = G("pl/wood_mountain", (49.3158, -106.3789)); FTWALSH = G("pl/fort_walsh", (49.5727, -109.8815))
WKNEE = G("pl/wounded_knee", (43.1425, -102.3647)); BHILLS = G("pl/black_hills", (44.0, -103.75)); DEADW = G("pl/deadwood", (44.3767, -103.7296))
RUSHM = G("pl/mount_rushmore", (43.8791, -103.4591)); POWDER = G("pl/powder_river", (46.30, -105.20)); BIGHORNM = G("pl/bighorn_mountains", (44.60, -107.30))
HARNEY = G("hl/harney_peak", (43.8658, -103.5315)); BEARB = G("hl/bear_butte", (44.4753, -103.4269)); FRENCHG = G("hl/french_creek_gold", (43.765, -103.605))
STOCKADE = G("hl/custer_stockade", (43.7434, -103.5612))
BLACK_HILLS = [(44.70, -103.88), (44.62, -103.62), (44.45, -103.45), (44.20, -103.30), (43.95, -103.22), (43.65, -103.22), (43.45, -103.33), (43.38, -103.55),
               (43.45, -103.85), (43.62, -104.05), (43.90, -104.10), (44.20, -104.12), (44.45, -104.08), (44.62, -104.02)]          # the pine-covered uplift inside the hogback
BIGHORN_MTNS = [(45.15, -108.05), (45.00, -107.75), (44.60, -107.20), (44.20, -106.95), (43.85, -106.95), (43.55, -107.15), (43.75, -107.45), (44.30, -107.75), (44.75, -107.95)]
# the US - Canada boundary (49th parallel, surveyed 1872-74) = tools/draw_border.py (faint dashed line on plains)
BORDER_49 = [(49.0, -125.0), (49.0, -95.15)]

# ---------------------------------------------------------------- the news chapter (usa z6)
STPAUL = G("us/st_paul", (44.9537, -93.09)); CHIC = G("us/chicago", (41.8781, -87.6298)); WASH = G("us/washington", (38.8951, -77.0364))
PHILA = G("us/philadelphia", (39.9526, -75.1652)); EXPO = G("us/centennial_expo", (39.979, -75.209)); NYC = G("us/new_york", (40.7128, -74.006))
SLC = G("us/salt_lake_city", (40.7608, -111.891)); HELENA = G("us/helena", (46.5891, -112.0391))
EAST_WOODS = [(49.0, -95.5), (46.5, -95.5), (44.5, -94.0), (41.5, -92.5), (39.0, -94.5), (36.5, -95.5), (33.5, -96.2), (30.0, -96.0), (29.0, -94.0), (30.0, -89.0),
              (30.0, -82.0), (25.5, -80.5), (30.5, -81.3), (35.0, -76.2), (38.5, -75.0), (41.0, -72.0), (43.5, -70.0), (45.0, -66.9), (47.5, -68.5), (47.5, -78.0), (49.0, -85.0)]
LAKES_US = ("Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario", "Lake of the Woods", "Great Salt Lake", "Lake Winnipeg", "Lake Nipigon",
            "Lake Champlain", "Lake Winnebago", "Red Lake", "Lake St. Clair", "Lake Okeechobee", "Lake Pontchartrain", "Lake Manitoba", "Lake Winnipegosis")

_BOX_MT = (44.0, 47.5, -110.0, -104.5)
MAPS = {
    "lbwide": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60,   # tie 60: no creek is tied across the Wolf Mountains divide
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True),
        nhd=["Little Bighorn River", "Bighorn River", "Rosebud Creek", "Tongue River", "Reno Creek", "Lodge Grass Creek", "Pass Creek", "Owl Creek", "Tullock Creek",
             "Muddy Creek", "Lame Deer Creek", "Rotten Grass Creek", "Beauvais Creek", "Soap Creek"],
        rivers=[("Bighorn River", 3.6, (44.9, 45.9, -108.4, -107.3)), ("Little Bighorn River", 2.8, (44.9, 45.9, -107.8, -107.0)), ("Tongue River", 2.8, (44.9, 45.9, -106.9, -106.1)),
                ("Rosebud Creek", 1.9, (44.95, 45.9, -107.2, -106.4)), ("Reno Creek", 1.4, (45.35, 45.6, -107.4, -107.1)), ("Lodge Grass Creek", 1.3, (44.95, 45.5, -107.8, -107.3)),
                ("Pass Creek", 1.3, (44.95, 45.4, -107.5, -107.1)), ("Owl Creek", 1.1, (45.3, 45.7, -107.5, -107.1)), ("Tullock Creek", 1.2, (45.4, 45.95, -107.6, -107.2)),
                ("Muddy Creek", 1.1, (45.4, 45.8, -106.9, -106.6)), ("Lame Deer Creek", 1.1, (45.5, 45.7, -106.8, -106.5)),
                ("Rotten Grass Creek", 1.1, (45.1, 45.5, -107.9, -107.5)), ("Beauvais Creek", 1.1, (45.3, 45.6, -107.9, -107.5)), ("Soap Creek", 1.1, (45.2, 45.5, -108.0, -107.7))],
        creeks=0, swamp=None, towns={}, roads=[], rails=[],
        ferries=[], relief=[WOLF_RELIEF, PRYOR_RELIEF], mounds=[], keep=[(*LSH, 2500), (*RENOH, 2000), (*CROWS, 2500), (*ROSEBUDB, 2500)], w_args=W2(0.03, 6),
    ),
    "lbh": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Little Bighorn River", "Reno Creek", "Medicine Tail Coulee"],
        rivers=[("Little Bighorn River", 4.0, (45.40, 45.70, -107.60, -107.20)), ("Reno Creek", 1.8, (45.40, 45.70, -107.60, -107.20)),
                ("Medicine Tail Coulee", 1.4, (45.40, 45.70, -107.60, -107.20))],
        creeks=0, swamp=None, towns={}, roads=[], rails=[],
        ferries=[], relief=[], mounds=[], keep=[(*LSH, 1500), (*CALHOUN, 1200), (*WEIR, 1200), (*RENOH, 1000)], w_args=W2(0.03, 6),
    ),
    "plains": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=40.0, relief_feather=5, relief_gain=1.8, tie=120,
        water=dict(blur=2.0, pier=1, chan=2, island=800, lake=8000, nosea=True),
        nhd=["Missouri River", "Yellowstone River", "Powder River", "Tongue River", "Bighorn River", "Little Bighorn River", "Rosebud Creek", "Little Missouri River",
             "Cheyenne River", "Belle Fourche River", "White River", "North Platte River", "Platte River", "Niobrara River", "Milk River", "Frenchman River", "Musselshell River"],
        rivers=[("Missouri River", 2.6, (38.5, 53.0, -116.0, -94.0)), ("Yellowstone River", 2.3, (44.0, 48.5, -111.5, -103.5)), ("Platte River", 1.8, (40.4, 41.6, -101.5, -96.0)),
                ("North Platte River", 1.8, (40.4, 43.2, -107.5, -100.5)), ("Powder River", 1.5, (43.3, 46.9, -107.2, -105.0)), ("Tongue River", 1.4, (44.3, 46.5, -107.6, -105.7)),
                ("Bighorn River", 1.8, (43.5, 46.2, -108.8, -107.0)), ("Little Bighorn River", 1.2, (44.9, 45.8, -107.8, -107.1)), ("Rosebud Creek", 1.1, (44.95, 46.3, -107.2, -106.4)),
                ("Little Missouri River", 1.4, (44.4, 47.7, -105.0, -102.0)), ("Cheyenne River", 1.6, (42.8, 45.2, -105.8, -100.5)), ("Belle Fourche River", 1.4, (44.2, 45.0, -105.5, -102.3)),
                ("White River", 1.4, (42.6, 44.3, -103.9, -99.0)), ("Niobrara River", 1.4, (42.0, 43.2, -104.2, -98.0)), ("Milk River", 1.5, (47.8, 49.0, -113.0, -105.9)),
                ("Frenchman River", 1.2, (48.3, 49.0, -108.0, -106.5)), ("Musselshell River", 1.3, (46.0, 47.8, -110.5, -107.5)),
                ("NE Milk", 1.5, (49.0, 49.7, -113.5, -110.0)), ("NE Frenchman", 1.2, (49.0, 50.0, -109.8, -106.5))],
        creeks=0, swamp=None,
        towns={"bismarck": ("Bismarck", *BISM, 5, False, "", 1872), "deadwood": ("Deadwood", *DEADW, 4, False, "", 1876)},
        roads=[], rails=[], ferries=[], relief=[BLACK_HILLS, BIGHORN_MTNS], mounds=[], keep=[], woods=[BLACK_HILLS], w_args=W2(0.30, 6), ponds=_ne_lakes(LAKES_US + ("Devils Lake",)),
    ),
    "hills": dict(
        s=1.0, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=12.0, relief_feather=7, relief_gain=1.6, tie=150,
        water=dict(blur=2.5, pier=2, chan=2, island=1200, lake=12000, nosea=True),
        nhd=["Belle Fourche River", "Cheyenne River", "White River", "French Creek", "Rapid Creek", "Spearfish Creek", "Whitewood Creek", "Box Elder Creek",
             "Battle Creek", "Beaver Creek", "Niobrara River", "Redwater River", "Hat Creek", "Wounded Knee Creek", "White Clay Creek", "Bear Butte Creek", "Elk Creek"],
        rivers=[("Cheyenne River", 2.6, (42.0, 45.5, -105.5, -99.0)), ("Belle Fourche River", 2.2, (43.9, 45.5, -105.5, -99.0)), ("White River", 2.0, (42.4, 44.2, -104.0, -99.0)),
                ("Niobrara River", 1.8, (42.0, 43.0, -104.2, -99.0)), ("French Creek", 1.3, (43.5, 43.9, -103.9, -103.0)), ("Rapid Creek", 1.3, (43.9, 44.3, -103.95, -102.8)),
                ("Spearfish Creek", 1.2, (44.1, 44.6, -104.0, -103.7)), ("Whitewood Creek", 1.2, (44.2, 44.8, -103.9, -103.3)), ("Box Elder Creek", 1.1, (43.9, 44.4, -103.9, -102.8)),
                ("Battle Creek", 1.1, (43.7, 44.0, -103.7, -102.9)), ("Beaver Creek", 1.1, (42.7, 43.9, -104.4, -102.6)), ("Redwater River", 1.3, (44.3, 44.8, -104.5, -103.7)),
                ("Hat Creek", 1.1, (42.5, 43.4, -104.4, -103.8)), ("Wounded Knee Creek", 1.1, (42.9, 43.6, -102.7, -102.0)), ("White Clay Creek", 1.1, (42.7, 43.5, -103.0, -102.3)),
                ("Bear Butte Creek", 1.1, (44.3, 44.6, -103.7, -103.2)), ("Elk Creek", 1.1, (44.1, 44.4, -103.8, -102.8))],
        creeks=0, swamp=None,
        towns={"deadwood": ("Deadwood", *DEADW, 6, False, "", 1876)},
        roads=[], rails=[], ferries=[], relief=[BLACK_HILLS], mounds=[], keep=[(*FTROB, 3000), (*REDCL, 2500), (*SPOTT, 3000), (*WKNEE, 3000)],
        woods=[BLACK_HILLS], w_args=W2(0.30, 6),
    ),
    "usa": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=1.6, tie=100,
        water=dict(blur=2.0, pier=1, chan=2, island=600, lake=6000),
        nhd=[],
        rivers=[("NE Missouri", 2.4, (36.0, 50.0, -115.0, -89.0)), ("NE Mississippi", 2.6, (28.0, 48.0, -96.0, -88.0)), ("NE Ohio", 2.2, (36.5, 41.0, -89.5, -79.5)),
                ("NE Yellowstone", 1.8, (44.0, 48.5, -111.5, -103.5)), ("NE Hudson", 1.8, (40.6, 43.5, -74.5, -73.5)), ("NE Platte", 1.6, (40.5, 41.6, -101.0, -95.8)),
                ("NE North Platte", 1.5, (41.0, 43.0, -107.0, -100.5)), ("NE Arkansas", 1.6, (33.5, 39.0, -106.0, -91.0)), ("NE Red", 1.5, (31.0, 34.5, -100.0, -91.5)),
                ("NE Tennessee", 1.5, (34.5, 37.2, -88.5, -83.5)), ("NE Potomac", 1.5, (38.0, 39.8, -78.5, -76.2)), ("NE Susquehanna", 1.5, (39.5, 42.5, -77.5, -75.5)),
                ("NE Illinois", 1.4, (38.9, 41.6, -90.5, -88.0)), ("NE Red River of the North", 1.5, (45.9, 50.5, -97.5, -96.5))],
        creeks=0, swamp=None, ponds=_ne_lakes(LAKES_US),
        towns={"bismarck": ("Bismarck", *BISM, 4, False, "", 1872), "st_paul": ("St. Paul", *STPAUL, 6, False, "", 1841), "chicago": ("Chicago", *CHIC, 9, False, "", 1833),
               "washington": ("Washington", *WASH, 7, False, "", 1790), "philadelphia": ("Philadelphia", *PHILA, 9, False, "", 1682), "new_york": ("New York", *NYC, 10, False, "", 1624),
               "salt_lake": ("Salt Lake City", *SLC, 5, False, "", 1847), "helena": ("Helena", *HELENA, 4, False, "", 1864)},
        roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=[], woods=[EAST_WOODS], w_args=W2(0.30, 6),
    ),
}

PLACES = {
    # lbh (Custer #23 keys)
    "last_stand_hill": LSH, "reno_hill": RENOH, "ford_a": FORDA, "weir_point": WEIR, "ford_b": FORDB, "calhoun_hill": CALHOUN,
    "village_south": VSOUTH, "village_centre": VCENT, "village_north": VNORTH,
    "reno_benteen_defense": RBDEF, "deep_ravine": DEEPR, "keogh_ridge": KEOGH, "reno_timber": TIMBER, "retreat_ford": RETREAD, "ford_c": FORDC,
    "sharpshooter_ridge": SHARPS, "nye_cartwright_ridge": NYE, "luce_ridge": LUCE, "battle_ridge": BATTLER, "greasy_grass_ridge": GREASY, "wooden_leg_hill": WOODLEG,
    # lbwide
    "crows_nest": CROWS, "rosebud_battlefield": ROSEBUDB, "wolf_mountains": WOLFM, "davis_reno_divide": DIVIDE, "lbh_mouth": LBHMOUTH,
    # plains / hills
    "bismarck": BISM, "fort_abraham_lincoln": FTLINC, "fort_buford": FTBUF, "fort_keogh": FTKEO, "slim_buttes": SLIMB, "wolf_mountain_battle": WOLFB,
    "lame_deer_fight": LAMED, "dull_knife_fight": DULLK, "fort_robinson": FTROB, "red_cloud_agency": REDCL, "spotted_tail_agency": SPOTT,
    "standing_rock": STROCK, "fort_randall": FTRAND, "wood_mountain": WOODMTN, "fort_walsh": FTWALSH, "wounded_knee": WKNEE, "black_hills": BHILLS,
    "deadwood": DEADW, "mount_rushmore": RUSHM, "powder_river": POWDER, "bighorn_mountains": BIGHORNM,
    "harney_peak": HARNEY, "bear_butte": BEARB, "french_creek_gold": FRENCHG, "custer_stockade": STOCKADE,
    # usa
    "st_paul": STPAUL, "chicago": CHIC, "washington": WASH, "philadelphia": PHILA, "centennial_expo": EXPO, "new_york": NYC, "salt_lake_city": SLC, "helena": HELENA,
}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
