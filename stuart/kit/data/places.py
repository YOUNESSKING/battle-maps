"""Wayne #24 map kit (copy of the Custer #23 kit; Marion places.py format): every baked place, road, ferry and river, in lat/lon.
Sources: research/GEO.json (OSM API / Nominatim / TIGERweb / historical markers, every point with src + accuracy; notes in
research/GEO_NOTES.md and kit/PLACES_NOTES.md); rivers = NHD flowlines by name (kit/fetch_rivers.py) + TIGERweb water AREAS
(kit/fetch_areas.py -> kit/data/areas_<map>.json, fed to water.py as `ponds`) where the DEM water is wrong (the tidal Hudson, the
Maumee) + Natural Earth lake polygons for the Great Lakes on `east` (kit/data/lakes_east.json; the land mask is elevation > 0.5 m and
the lakes sit at 75-175 m, so they are NEVER water without this).
Keys per map as in the Marion kit (marion/kit/data/places.py docstring) + the Custer `rails` key (EMPTY everywhere here: no railways
1777-1794). Map names: hwide (z12 wide, the dive start), stony (z15, the dive landing 8x inside hwide), green (z14), maumee (z14),
paoli (z14), east (z8 overview). Slots (tools/map_slots.py): lowcountry=hwide, santee=stony, blackriver=green, blackmingo=maumee,
congaree=paoli, edisto=east. Only names true for 1777-1794 are baked; forts, farms, taverns and battlefields are PLACES (live labels).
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
def _areas(m, drop=()):
    """TIGERweb water polygons for map m (kit/fetch_areas.py), minus any named in drop (modern reservoirs)"""
    f = _os.path.join(_D, f"areas_{m}.json")
    if not _os.path.exists(f): return []
    return [[tuple(p) for p in a["ll"]] for a in _json.load(open(f)) if (a.get("name") or "") not in drop]
def _lakes():
    f = _os.path.join(_D, "lakes_east.json")
    return [[tuple(p) for p in a["ll"]] for a in _json.load(open(f))] if _os.path.exists(f) else []

# ---------------------------------------------------------------- the Hudson Highlands (hwide z12) + Stony Point (stony z15)
FORT = G("stony/fort_summit", (41.2414, -73.9725))              # the British works on the rocky summit (lighthouse knoll)
SP_LAND = G("stony/kings_ferry_west", (41.2438, -73.9705))      # King's Ferry, Stony Point landing (north side of the point)
VP_LAND = G("stony/kings_ferry_east", (41.2490, -73.9650))      # King's Ferry, Verplanck's Point landing
FTLAF = G("stony/fort_lafayette", (41.2497, -73.9640))          # Fort Lafayette on Verplanck's Point
SPRING = G("stony/springsteel_farm", (41.2410, -74.0010))       # Springsteel's farm, ~1.5 mi W of the works (LOW)
CAUSE = G("stony/marsh_causeway", (41.2405, -73.9805))          # the causeway / bridge over the marsh (Murfree's feint)
SOUTHB = G("stony/south_beach_wade", (41.2388, -73.9755))       # where Wayne's right column waded round the abatis (south side)
NORTHB = G("stony/north_side_butler", (41.2447, -73.9762))      # Butler's left column (north side)
WESTPT = G("hwide/west_point", (41.3951, -73.9550)); PEEK = G("hwide/peekskill", (41.2898, -73.9205)); HAVER = G("hwide/haverstraw", (41.1977, -73.9641))
TARRY = G("hwide/tarrytown", (41.0762, -73.8587)); FTMONT = G("hwide/fort_montgomery", (41.3236, -73.9874)); NYACK = (41.0907, -73.9180)
# the west-shore road (Haverstraw - the King's Ferry - the Highlands - West Point) and the Albany Post Road on the east shore
H_WEST = [(41.0000, -73.9420), (41.0450, -73.9330), NYACK, (41.1500, -73.9350), HAVER, (41.2150, -73.9850), (41.2280, -73.9920), (41.2405, -73.9950),
          (41.2560, -73.9880), (41.2750, -73.9890), (41.2960, -73.9920), FTMONT, (41.3450, -73.9800), (41.3690, -73.9660), WESTPT, (41.4150, -73.9900), (41.4400, -74.0150), (41.4700, -74.0250)]   # on to New Windsor
H_POST = [(41.0000, -73.8640), TARRY, (41.1300, -73.8660), (41.1650, -73.8750), (41.2050, -73.8850), (41.2450, -73.9050), (41.2680, -73.9130), PEEK,
          (41.3250, -73.9280), (41.3650, -73.9350), (41.4100, -73.9300), (41.4550, -73.9200)]
H_FERRY_W = [(41.2405, -73.9950), (41.2416, -73.9900), (41.2410, -73.9845), CAUSE, (41.2410, -73.9768), FORT, SP_LAND]
H_FERRY_E = [VP_LAND, (41.2486, -73.9513), (41.2497, -73.9420), (41.2525, -73.9325), (41.2600, -73.9200), (41.2680, -73.9130)]
S_WEST = [(41.2050, -73.9800), (41.2150, -73.9850), (41.2280, -73.9920), (41.2405, -73.9950), (41.2560, -73.9880), (41.2750, -73.9890)]
S_SPRING = [(41.2330, -74.0500), (41.2370, -74.0200), SPRING, (41.2405, -73.9950)]
S_POINT = [(41.2405, -73.9950), (41.2416, -73.9900), (41.2410, -73.9845), CAUSE, (41.2410, -73.9768), FORT, SP_LAND]
S_VERP = [VP_LAND, (41.2525, -73.9580), (41.2530, -73.9500), (41.2525, -73.9325), (41.2560, -73.9100)]
# the 1779 marsh west of the summit (flooded at high tide: the point was nearly an island): the OSM marsh pond + wetland, widened
# north and south to the two coves; the causeway (Battlefield Road line) is left dry between the two lobes
MARSH_N = [(41.2448, -73.9772), (41.2446, -73.9790), (41.2438, -73.9805), (41.2428, -73.9818), (41.2420, -73.9822), (41.2416, -73.9812), (41.2420, -73.9795),
           (41.2428, -73.9782), (41.2436, -73.9768), (41.2445, -73.9760)]
MARSH_S = [(41.2395, -73.9818), (41.2390, -73.9800), (41.2386, -73.9782), (41.2380, -73.9765), (41.2376, -73.9752), (41.2385, -73.9748), (41.2392, -73.9762),
           (41.2396, -73.9780), (41.2398, -73.9798), (41.2397, -73.9814)]

# ---------------------------------------------------------------- Green Spring (green z14)
GSPR = G("green/green_spring_house", (37.2575, -76.8031)); WBURG = G("green/williamsburg", (37.2708, -76.7005)); JTOWN = G("green/jamestown", (37.2097, -76.7790))
COBHAM = G("green/cobham_landing", (37.1830, -76.8040)); NECK = G("green/jamestown_neck", (37.2160, -76.7870)); GLASS = G("green/glasshouse_point", (37.2205, -76.7911))
FERRY_N = G("green/ferry_landing_mainland", (37.2256, -76.7876))   # the mainland landing at Glasshouse Point, set inland (snap_bank finds the shore)
G_JAMES = [WBURG, (37.2573, -76.7287), (37.2526, -76.7332), (37.2397, -76.7455), (37.2364, -76.7537), (37.2394, -76.7613), (37.2385, -76.7661),
           (37.2330, -76.7765), (37.2281, -76.7823), FERRY_N]
G_CAUSE = GL("green/causeway_greensprings_road", [(37.2281, -76.7823), (37.2297, -76.7811), (37.2327, -76.7839), (37.2375, -76.7865), (37.2407, -76.7901),
          (37.2429, -76.7941), (37.2458, -76.7961), (37.2500, -76.7986), (37.2532, -76.8004)]) + [GSPR]
G_NORTH = [GSPR, (37.2640, -76.8050), (37.2747, -76.8075), (37.2900, -76.8010)]
G_WEST = [GSPR, (37.2620, -76.8200), (37.2760, -76.8350), (37.2900, -76.8450)]
G_RT5 = [GSPR, (37.2540, -76.7904), (37.2525, -76.7823), (37.2497, -76.7700), (37.2533, -76.7589), (37.2528, -76.7522), (37.2548, -76.7469), (37.2590, -76.7430),
         (37.2650, -76.7200), WBURG]
G_YORK = [WBURG, (37.2680, -76.6800), (37.2620, -76.6500), (37.2580, -76.6200)]
G_RICH = [WBURG, (37.2800, -76.7150), (37.2950, -76.7300)]
G_SURRY = [COBHAM, (37.1792, -76.8005), (37.1744, -76.7971), (37.1680, -76.7930)]

# ---------------------------------------------------------------- Fallen Timbers (maumee z14; 1794: no towns, one trace)
MIAMIS = G("maumee/fort_miamis", (41.5723, -83.6258)); DEPOSIT = G("maumee/fort_deposit", (41.4883, -83.7306)); ROCHE = G("maumee/roche_de_boeuf", (41.4867, -83.7284))
NPSFT = G("maumee/fallen_timbers_nps", (41.5520, -83.6942)); MEMOR = G("maumee/fallen_timbers_memorial", (41.5438, -83.6973)); TURKEY = G("maumee/turkey_foot_rock", (41.5436, -83.6968))
PRESQ = G("maumee/presque_isle_hill", (41.5450, -83.6930))
# the Legion's line of march down the north-west (left) bank: hand-set 0.4-1.1 km NW of the TIGER river polygon's centre-line (PLACES_NOTES)
M_TRACE = GL("maumee/legion_trace", [(41.4740, -83.7760), (41.4800, -83.7650), (41.4870, -83.7460), DEPOSIT, (41.4960, -83.7222), (41.5050, -83.7194),
          (41.5140, -83.7182), (41.5225, -83.7170), (41.5300, -83.7125), (41.5360, -83.7080), (41.5425, -83.7000), (41.5470, -83.6925), (41.5525, -83.6850),
          (41.5560, -83.6800), (41.5600, -83.6730), (41.5640, -83.6600), (41.5700, -83.6480), (41.5750, -83.6380), MIAMIS, (41.5800, -83.6170), (41.5880, -83.6050)])

# ---------------------------------------------------------------- Paoli (paoli z14)
CAMP = G("paoli/wayne_camp", (40.0303, -75.5165)); WARREN = G("paoli/admiral_warren_tavern", (40.0428, -75.5245)); PAOLIT = G("paoli/paoli_tavern", (40.0421, -75.4855))
WBORO = G("paoli/waynesborough", (40.0322, -75.4732)); HOWELL = G("paoli/howe_camp_tredyffrin", (40.0597, -75.4695))
P_LANC = [(40.0300, -75.6400), (40.0357, -75.5694), (40.0395, -75.5471), (40.0430, -75.5293), WARREN, (40.0438, -75.5190), (40.0432, -75.5122), (40.0425, -75.4950),
          PAOLIT, (40.0440, -75.4610), (40.0470, -75.4457), (40.0500, -75.4200), (40.0540, -75.3900)]
P_SWEDE = [(40.0450, -75.6400), (40.0432, -75.5704), (40.0425, -75.5626), (40.0461, -75.5516), (40.0467, -75.5385), (40.0521, -75.5281), (40.0549, -75.5199),
           (40.0576, -75.5118), (40.0596, -75.5045), (40.0623, -75.4964), (40.0637, -75.4857), (40.0632, -75.4755), HOWELL, (40.0658, -75.4571), (40.0707, -75.4440), (40.0800, -75.3800)]
P_LONGFORD = [(40.0549, -75.5199), (40.0490, -75.5215), WARREN]      # the lane Grey's column took from the Swedesford Road to the Admiral Warren (LOW)
P_CAMP = [(40.0438, -75.5190), (40.0390, -75.5180), (40.0340, -75.5170), CAMP, (40.0262, -75.5220), (40.0252, -75.5232)]
P_SUGAR = [(40.0430, -75.5293), (40.0363, -75.5308), (40.0304, -75.5270), (40.0252, -75.5232), (40.0202, -75.5216), (40.0130, -75.5190), (40.0050, -75.5123),
           (39.9940, -75.5040), (39.9800, -75.4940)]
P_WBORO = [PAOLIT, (40.0390, -75.4802), (40.0355, -75.4765), WBORO, (40.0280, -75.4800), (40.0240, -75.4858), (40.0050, -75.4900), (39.9800, -75.4900)]

# ---------------------------------------------------------------- overview (east z8)
NYC = G("east/new_york", (40.7075, -74.0110)); PHILA = G("east/philadelphia", (39.9500, -75.1450)); PITT = G("east/fort_pitt", (40.4407, -80.0097))
WMSB = WBURG; YORKT = G("east/yorktown", (37.2379, -76.5081)); RICHM = G("east/richmond", (37.5385, -77.4343)); DETR = G("east/detroit", (42.3290, -83.0450))
CINC = G("east/fort_washington", (39.0995, -84.5070)); BALTI = (39.2904, -76.6122); LANCA = (40.0379, -76.3055); ALBANY = (42.6526, -73.7562)
CARLI = (40.2015, -77.1889); BEDF = (40.0187, -78.5039); TRENT = (40.2206, -74.7597); ALEX = (38.8048, -77.0469); FXBG = (38.3032, -77.4605)
X_NYPH = [NYC, (40.7300, -74.1700), (40.4900, -74.4500), TRENT, PHILA]
X_FORBES = [PHILA, PAOLIT, LANCA, CARLI, BEDF, (40.2434, -79.2370), PITT]
X_KINGS = [PHILA, (39.7400, -75.5500), (39.5000, -76.0000), BALTI, ALEX, FXBG, RICHM, (37.4000, -77.0500), WMSB, YORKT]
X_POST = [NYC, TARRY, PEEK, (41.7000, -73.9300), (42.2500, -73.7900), ALBANY]

W2 = lambda f, p: dict(forest=f, patches=p)
BOX = lambda c, dla, dlo: (c[0] - dla, c[0] + dla, c[1] - dlo, c[1] + dlo)
MAPS = {
    "hwide": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True), area_min=0.3,
        nhd=["Hudson River", "Croton River", "Popolopen Creek", "Minisceongo Creek", "Peekskill Hollow Creek"],
        rivers=[("Croton River", 2.0, (41.17, 41.224, -73.90, -73.855)), ("Popolopen Creek", 1.4, (41.30, 41.36, -74.06, -73.98)),
                ("Minisceongo Creek", 1.3, (41.18, 41.24, -74.06, -73.97)), ("Peekskill Hollow Creek", 1.3, (41.27, 41.40, -73.93, -73.80))],
        ponds=_areas("hwide", drop=("New Croton", "Croton Falls", "Cross River", "Titicus", "Muscoot", "Amawalk", "Candlewood", "Playland")),
        creeks=0, swamp=None,
        towns={"peekskill": ("Peekskill", *PEEK, 12, True, "E", 1764), "haverstraw": ("Haverstraw", *HAVER, 9, True, "W", 1777), "tarrytown": ("Tarrytown", *TARRY, 10, True, "E", 1779)},
        roads=[("west", H_WEST), ("post", H_POST), ("ferry_w", H_FERRY_W), ("ferry_e", H_FERRY_E)],
        rails=[], ferries=[("kings_ferry", SP_LAND, VP_LAND)], mounds=[], keep=[], w_args=W2(0.14, 14),
        relief=[[(41.4450, -74.0900), (41.4450, -73.9300), (41.3900, -73.9050), (41.3200, -73.9000), (41.2850, -73.9400), (41.2600, -73.9900), (41.2500, -74.0600), (41.2900, -74.1000)]],   # the Hudson Highlands
    ),
    "stony": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True), area_min=0.02,
        nhd=["Cedar Pond Brook", "Minisceongo Creek"],
        rivers=[("Cedar Pond Brook", 2.2, (41.22, 41.27, -74.05, -73.97)), ("Minisceongo Creek", 2.2, (41.20, 41.24, -74.05, -73.96))],
        ponds=_areas("stony") + [MARSH_S, MARSH_N],
        creeks=0, swamp=None, towns={},
        roads=[("west", S_WEST), ("spring", S_SPRING), ("point", S_POINT), ("verp", S_VERP)],
        rails=[], ferries=[("kings_ferry", SP_LAND, VP_LAND)],
        relief=[[(41.2448, -73.9790), (41.2452, -73.9700), (41.2425, -73.9672), (41.2385, -73.9690), (41.2378, -73.9770)],   # the Stony Point knoll
                [(41.2700, -74.0500), (41.2700, -73.9880), (41.2560, -73.9860), (41.2470, -73.9950), (41.2330, -74.0050), (41.2250, -74.0500)]], mounds=[],   # Buckberg / the Highland foothills W
        keep=[(*FORT, 260), (*FTLAF, 220), (*CAUSE, 120)], w_args=W2(0.16, 18),
    ),
    "green": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000),
        nhd=["Powhatan Creek", "College Creek", "Back River", "Mill Creek", "Grays Creek"],
        rivers=[("Powhatan Creek", 2.4, (37.20, 37.29, -76.84, -76.76)), ("College Creek", 2.2, (37.20, 37.29, -76.74, -76.66)), ("Back River", 2.6, (37.19, 37.23, -76.80, -76.73)),
                ("Mill Creek", 1.8, (37.22, 37.27, -76.80, -76.74)), ("Grays Creek", 2.2, (37.15, 37.19, -76.84, -76.78))],
        creeks=0, swamp=None,
        towns={"williamsburg": ("Williamsburg", *WBURG, 20, True, "S", 1699)},
        roads=[("james", G_JAMES), ("cause", G_CAUSE), ("north", G_NORTH), ("west", G_WEST), ("rt5", G_RT5), ("york", G_YORK), ("rich", G_RICH), ("surry", G_SURRY)],
        rails=[], ferries=[("jamestown_cobham", FERRY_N, COBHAM)], relief=[], mounds=[],
        keep=[(*GSPR, 450), (*WBURG, 700), (*JTOWN, 350)], w_args=W2(0.20, 16),
    ),
    "maumee": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=5.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True), area_min=0.02,
        nhd=["Maumee River", "Grassy Creek", "Swan Creek", "Granger Ditch"],
        rivers=[("Grassy Creek", 1.8, (41.48, 41.58, -83.80, -83.58)), ("Swan Creek", 2.0, (41.48, 41.60, -83.80, -83.58))],
        ponds=_areas("maumee", drop=("Quarry", "Lake")),
        creeks=0, swamp=None, towns={},
        roads=[("trace", M_TRACE)],
        rails=[], ferries=[], relief=[[(41.5480, -83.7010), (41.5470, -83.6890), (41.5420, -83.6880), (41.5400, -83.6990)]], mounds=[],
        keep=[(*MIAMIS, 260)], w_args=W2(0.34, 10),
    ),
    "paoli": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Valley Creek", "Little Valley Creek", "Crum Creek", "Ridley Creek", "Darby Creek"],
        rivers=[("Valley Creek", 2.2, (39.97, 40.10, -75.64, -75.38)), ("Little Valley Creek", 1.6, (39.97, 40.10, -75.64, -75.38)), ("Crum Creek", 1.8, (39.97, 40.10, -75.64, -75.38)),
                ("Ridley Creek", 1.8, (39.97, 40.10, -75.64, -75.38)), ("Darby Creek", 1.6, (39.97, 40.10, -75.64, -75.38))],
        creeks=0, swamp=None, towns={},
        roads=[("lancaster", P_LANC), ("swedesford", P_SWEDE), ("longford", P_LONGFORD), ("camp", P_CAMP), ("sugartown", P_SUGAR), ("wboro", P_WBORO)],
        rails=[], ferries=[], relief=[], mounds=[], keep=[(*WARREN, 180), (*PAOLIT, 180), (*WBORO, 220)], w_args=W2(0.18, 16),
    ),
    "east": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=2.0, pier=1, chan=2, island=800, lake=8000), ponds=_lakes(),
        wet=[(3.0, [(37.4138, -79.1423), (37.6000, -78.8500), (37.7800, -78.5000), (37.7500, -78.1600), (37.6500, -77.8500), (37.5500, -77.5000), RICHM, (37.4500, -77.3900), (37.3700, -77.3600), (37.3100, -77.2700), (37.3100, -77.1500), (37.2600, -77.0000), (37.2100, -76.7800),
                    (37.1500, -76.6800), (37.0500, -76.5500), (36.9800, -76.4300), (36.9500, -76.3300)])],   # the James, Lynchburg - Richmond - Hampton Roads (TIGER has only broken bits, NE 10m none; hand line on the river)
        nhd=["Hudson River", "Mohawk River", "Delaware River", "Schuylkill River", "Susquehanna River", "West Branch Susquehanna River", "Juniata River",
             "Potomac River", "Shenandoah River", "Ohio River", "Allegheny River", "Monongahela River", "Muskingum River", "Scioto River",
             "Great Miami River", "Little Miami River", "Maumee River", "Auglaize River", "Wabash River", "Sandusky River"],
        rivers=[(r, w, (35.0, 44.5, -88.0, -70.0)) for r, w in (("Hudson River", 3.2), ("Mohawk River", 2.0), ("Delaware River", 3.0), ("Schuylkill River", 1.8),
                ("Susquehanna River", 3.2), ("West Branch Susquehanna River", 2.2), ("Juniata River", 1.8), ("Potomac River", 3.0), ("Shenandoah River", 1.8),
                ("Ohio River", 3.6), ("Allegheny River", 2.6), ("Monongahela River", 2.4), ("Muskingum River", 2.0), ("Scioto River", 2.0),
                ("Great Miami River", 2.0), ("Little Miami River", 1.6), ("Maumee River", 2.4), ("Auglaize River", 1.8), ("Wabash River", 2.2), ("Sandusky River", 1.6))],
        creeks=0, swamp=None,
        towns={"new_york": ("New York", *NYC, 30, True, "E", 1625), "philadelphia": ("Philadelphia", *PHILA, 30, True, "S", 1682),
               "pittsburgh": ("Pittsburgh", *PITT, 16, True, "S", 1758), "detroit": ("Detroit", *DETR, 14, True, "N", 1701),
               "williamsburg": ("Williamsburg", *WMSB, 12, False, "", 1699), "richmond": ("Richmond", *RICHM, 12, False, "", 1737),
               "baltimore": ("Baltimore", *BALTI, 16, False, "", 1729), "lancaster": ("Lancaster", *LANCA, 10, False, "", 1730), "albany": ("Albany", *ALBANY, 12, False, "", 1686),
               "yorktown": ("Yorktown", *YORKT, 8, False, "", 1691)},
        roads=[("nyph", X_NYPH), ("forbes", X_FORBES), ("kings", X_KINGS), ("post", X_POST)],
        rails=[], ferries=[], relief=[], mounds=[], keep=[], w_args=W2(0.08, 10),
    ),
}

PLACES = {
    # Hudson / Stony Point (1779)
    "stony_point": FORT, "stony_fort": FORT, "kings_ferry_w": SP_LAND, "kings_ferry_e": VP_LAND, "verplanck": G("stony/verplanck_point", (41.2496, -73.9654)),
    "fort_lafayette": FTLAF, "springsteel": SPRING, "marsh_causeway": CAUSE, "south_beach": SOUTHB, "north_side": NORTHB,
    "abatis_outer": G("stony/abatis_outer_mid", (41.2410, -73.9768)), "abatis_inner": G("stony/abatis_inner_mid", (41.2413, -73.9742)),
    "vulture": G("stony/vulture_anchorage", (41.2370, -73.9650)), "west_point": WESTPT, "peekskill": PEEK, "haverstraw": HAVER, "tarrytown": TARRY,
    "fort_montgomery": FTMONT,
    # Paoli (1777)
    "paoli_camp": CAMP, "admiral_warren": WARREN, "paoli_tavern": PAOLIT, "waynesborough": WBORO, "howe_camp": HOWELL,
    "paoli_monument": G("paoli/paoli_monument", (40.0297, -75.5185)), "swedesford_turn": (40.0549, -75.5199),
    # Green Spring (1781)
    "green_spring": GSPR, "causeway_south": (37.2297, -76.7811), "causeway_mid": (37.2407, -76.7901), "jamestown": JTOWN, "jamestown_neck": NECK,
    "glasshouse_point": GLASS, "cobham": COBHAM, "williamsburg": WBURG, "british_line": G("green/british_line_approx", (37.2245, -76.7865)),
    "wayne_line": G("green/wayne_line_approx", (37.2320, -76.7835)),
    # Fallen Timbers (1794)
    "fallen_timbers": NPSFT, "ft_memorial": MEMOR, "turkey_foot_rock": TURKEY, "presque_isle_hill": PRESQ, "fort_miamis": MIAMIS,
    "roche_de_boeuf": ROCHE, "fort_deposit": DEPOSIT,
    "legion_line": G("maumee/legion_line_mid", (41.5480, -83.7030)), "timber_line": G("maumee/timber_belt_mid", (41.5510, -83.6975)),
    # overview
    "new_york": NYC, "philadelphia": PHILA, "pittsburgh": PITT, "fort_pitt": PITT, "yorktown": YORKT, "richmond": RICHM, "detroit": DETR,
    "cincinnati": CINC, "fort_washington": CINC, "baltimore": BALTI, "albany": ALBANY,
    "fort_recovery": G("east/fort_recovery", (40.4148, -84.7780)), "fort_greene_ville": G("east/fort_greene_ville", (40.1030, -84.6330)),
    "fort_defiance": G("east/fort_defiance", (41.2890, -84.3590)), "fort_jefferson": G("east/fort_jefferson", (40.0264, -84.6552)),
    "fort_hamilton": G("east/fort_hamilton", (39.4000, -84.5620)), "kekionga": G("east/kekionga", (41.0830, -85.1320)),
    "legionville": G("east/legionville", (40.6330, -80.2240)), "presque_isle": G("east/presque_isle_erie", (42.1401, -80.0744)),
    "stclair_field": G("east/fort_recovery", (40.4148, -84.7780)), "monmouth": G("east/monmouth", (40.2702, -74.3175)),
    "valley_forge": G("east/valley_forge", (40.0966, -75.4440)), "fallen_timbers_e": NPSFT, "paoli_e": CAMP, "stony_point_e": FORT,
}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
