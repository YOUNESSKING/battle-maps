"""Longstreet #22 map kit (copy of the Marion kit's places.py format): every baked place, road, railroad and river, in lat/lon.
Sources: research/FACTCHECK_A/B/C.md + research/GEO.json (OSM / Nominatim / Wikipedia, verified points); rivers = NHD by name (kit/fetch_rivers.py).
Keys per map as in the Marion kit (marion/kit/data/places.py docstring), plus NEW `rails`: (id, [(lat, lon), ...], kind) with kind
"rail" (a working line: iron + ties) or "grade" (an UNFINISHED railroad: a pale graded bank, no track) -> baked by our kit/make_m.py.
Map names: nva (z10 wide), manassas (z13), fredsburg (z14), wilderness (z14), chicka (z13), southeast (z8). No swamps (swamp=None).
"""
import json as _json, os as _os
_G = {}
try: _G = _json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "..", "research", "GEO.json")))
except Exception: pass
def G(key, default):
    """a verified point from research/GEO.json if present, else the fact-check estimate"""
    p = _G.get("points", {}).get(key)
    return tuple(p["ll"]) if p else default
def GL(key, default):
    l = _G.get("lines", {}).get(key)
    return [tuple(p) for p in l["ll"]] if l else default

# ---------------------------------------------------------------- wide Virginia (towns, lat/lon)
DC = (38.8951, -77.0364); ALX = (38.8048, -77.0469); FXB = (38.3032, -77.4605); RICH = (37.5407, -77.4360)
CULP = (38.4732, -77.9966); GORD = (38.1368, -78.1894); ORANGE = (38.2459, -78.1122); WARR = (38.7135, -77.7954)
TGAP = G("manassas/thoroughfare_gap", (38.8246, -77.7158)); GAINES = G("manassas/gainesville", (38.7961, -77.6126)); HAYM = G("manassas/haymarket", (38.8121, -77.6368))
CENT = G("manassas/centreville", (38.8388, -77.4316)); MJCT = G("manassas/manassas_junction", (38.7509, -77.4753)); FAIRFAX = (38.8462, -77.3064)
GERMANNA = G("wilderness/germanna_ford", (38.3790, -77.7840)); ELYS = G("wilderness/elys_ford", (38.3620, -77.6740)); WTAV = G("wilderness/wilderness_tavern", (38.3220, -77.7220))
SPOTS = (38.2014, -77.5896); CHANC = G("wilderness/chancellorsville_crossroads", (38.3110, -77.6340)); DUMF = (38.5676, -77.3281); OCCO = (38.6837, -77.2600)
RAPSTA = (38.5530, -77.7800)   # Rappahannock Station (the O&A bridge)

ROAD_PIKE_WIDE = [WARR, (38.745, -77.740), (38.775, -77.660), GAINES, (38.8126, -77.5483), (38.8245, -77.5035), CENT, FAIRFAX, (38.835, -77.200), (38.815, -77.100), ALX]
ROAD_TGAP = [WARR, (38.790, -77.840), (38.865, -77.830), TGAP, HAYM, GAINES]
ROAD_FXB_DC = [FXB, (38.380, -77.420), (38.480, -77.380), DUMF, (38.620, -77.290), OCCO, (38.740, -77.180), ALX]
ROAD_FXB_ORANGE = [FXB, (38.300, -77.540), CHANC, (38.300, -77.700), (38.300, -77.760), (38.300, -77.880), (38.270, -78.000), ORANGE]   # Orange Plank Road / Turnpike (one painted route on the wide map)
ROAD_ORANGE_GORD = [ORANGE, (38.190, -78.150), GORD]
ROAD_FXB_RICH = [FXB, (38.200, -77.450), (38.050, -77.430), (37.900, -77.450), (37.750, -77.450), RICH]
ROAD_CULP_WARR = [CULP, (38.560, -77.900), RAPSTA, (38.650, -77.800), WARR]
ROAD_CULP_ORANGE = [CULP, (38.400, -78.020), (38.330, -78.060), ORANGE]
ROAD_GERMANNA = [CULP, (38.430, -77.900), (38.400, -77.830), GERMANNA, WTAV, CHANC]
RAIL_OA = [ALX, (38.800, -77.200), FAIRFAX, (38.780, -77.380), MJCT, (38.700, -77.550), (38.650, -77.650), (38.600, -77.730), RAPSTA, (38.500, -77.930), CULP, (38.350, -78.050), ORANGE, GORD]
RAIL_MGAP = [MJCT, (38.780, -77.540), GAINES, HAYM, (38.826, -77.700), TGAP, (38.880, -77.900)]
RAIL_RFP = [(38.770, -77.100), (38.600, -77.300), (38.420, -77.420), FXB, (38.150, -77.450), (37.900, -77.470), RICH]

# ---------------------------------------------------------------- Second Manassas field
GROV = G("manassas/groveton", (38.8126, -77.5483)); BRAWN = G("manassas/brawner_farm", (38.8160, -77.5655)); DEEP = G("manassas/deep_cut", (38.8255, -77.5530))
SUDLEY = G("manassas/sudley_church", (38.8407, -77.5380)); CHINN = G("manassas/chinn_ridge", (38.8095, -77.5327)); HENRY = G("manassas/henry_hill", (38.8132, -77.5213))
STONEH = G("manassas/stone_house", (38.8124, -77.5278)); STONEB = G("manassas/stone_bridge", (38.8245, -77.5035)); STUART = G("manassas/stuarts_hill", (38.8112, -77.5610))
DAWK = G("manassas/dawkins_branch_crossing", (38.7990, -77.5680))
M_PIKE = GL("manassas/warrenton_pike", [GAINES, (38.8000, -77.5950), (38.8055, -77.5790), (38.8100, -77.5650), GROV, STONEH, STONEB, (38.8330, -77.4700), CENT])
M_SUDLEY = GL("manassas/sudley_road", [MJCT, (38.7900, -77.5150), STONEH, (38.8252, -77.5321), SUDLEY, (38.8600, -77.5450), (38.9300, -77.5600)])
M_TGAP = GL("manassas/thoroughfare_road", [(38.8400, -77.8300), (38.8300, -77.7450), TGAP, HAYM, GAINES])
M_MANGAINES = GL("manassas/manassas_gainesville_road", [GAINES, (38.7870, -77.5850), DAWK, (38.7800, -77.5300), (38.7650, -77.5000), MJCT])
M_RR_UNF = GL("manassas/unfinished_railroad", [(38.8395, -77.5405), (38.8350, -77.5440), (38.8300, -77.5490), DEEP, (38.8225, -77.5580), (38.8190, -77.5640), (38.8165, -77.5700), (38.8120, -77.5810), (38.8060, -77.5950)])
M_RR_MGAP = GL("manassas/manassas_gap_railroad", [MJCT, (38.7700, -77.5150), (38.7800, -77.5500), (38.7900, -77.5900), GAINES, HAYM, (38.8240, -77.7000), TGAP, (38.8300, -77.7700)])

# ---------------------------------------------------------------- Fredericksburg
MARYE = G("fredericksburg/maryes_heights_gnis", (38.2985, -77.4720)); WALL = G("fredericksburg/stone_wall_center", (38.2975, -77.4685))
F_SUNKEN = GL("fredericksburg/sunken_road", [(38.3010, -77.4690), (38.2990, -77.4688), (38.2970, -77.4685), (38.2950, -77.4680)])
F_TELEGRAPH = GL("fredericksburg/telegraph_road", [(38.3010, -77.4690), (38.2950, -77.4680), (38.2850, -77.4700), (38.2700, -77.4750), (38.2500, -77.4800)])
F_PLANK = GL("fredericksburg/plank_road", [FXB, (38.3020, -77.4700), (38.3010, -77.4800), (38.2990, -77.5000), (38.2980, -77.5300)])
F_TOWN_ROAD = [(38.3010, -77.4690), (38.3015, -77.4640), FXB]

# ---------------------------------------------------------------- the Wilderness
TAPP = G("wilderness/tapp_field_on_road", (38.2830, -77.7430)); BROCKJ = G("wilderness/brock_plank_junction", (38.2857, -77.7137)); PARKERS = G("wilderness/parkers_store", (38.2750, -77.7790))
WOUND = G("wilderness/longstreet_wounded", (38.2850, -77.7330)); SAUND = G("wilderness/saunders_field", (38.3190, -77.7470))
W_PLANK = GL("wilderness/orange_plank_road", [PARKERS, (38.2770, -77.7650), TAPP, (38.2845, -77.7300), BROCKJ, (38.2880, -77.6950)])
W_BROCK = GL("wilderness/brock_road", [(38.2370, -77.6820), (38.2600, -77.7000), BROCKJ, (38.3050, -77.7200), (38.3220, -77.7220)])
W_PIKE = GL("wilderness/orange_turnpike", [(38.3350, -77.8100), (38.3250, -77.7700), SAUND, WTAV])
W_GERMANNA = GL("wilderness/germanna_plank_road", [(38.3790, -77.7840), (38.3500, -77.7500), WTAV])
W_RR_UNF = GL("wilderness/unfinished_railroad", [(38.2740, -77.7600), (38.2770, -77.7450), (38.2790, -77.7300), (38.2805, -77.7200), (38.2810, -77.7100)])

# ---------------------------------------------------------------- Chickamauga
BROTH = G("chickamauga/brotherton_cabin", (34.9205, -85.2555)); DYER = G("chickamauga/dyer_house", (34.9180, -85.2650)); KELLY = G("chickamauga/kelly_field", (34.9345, -85.2560))
SNOD = G("chickamauga/snodgrass_hill", (34.9300, -85.2730)); GLENN = G("chickamauga/widow_glenn_house", (34.9020, -85.2640)); LEEG = G("chickamauga/lee_gordons_mill", (34.8820, -85.2650))
MCFAR = G("chickamauga/mcfarlands_gap", (34.9450, -85.3100)); ROSSV = G("chickamauga/rossville_gap", (34.9800, -85.2900)); VIN = G("chickamauga/viniard_field", (34.9060, -85.2530))
C_LAF = GL("chickamauga/lafayette_road", [LEEG, VIN, BROTH, (34.9280, -85.2550), KELLY, (34.9500, -85.2580), (34.9650, -85.2650), ROSSV])
C_DRY = GL("chickamauga/dry_valley_road", [GLENN, (34.9150, -85.2750), (34.9300, -85.2900), MCFAR, (34.9650, -85.3000), ROSSV])
C_GLENNKELLY = GL("chickamauga/glenn_kelly_road", [GLENN, DYER, (34.9260, -85.2650), KELLY])

# ---------------------------------------------------------------- the rail journey (Sep 1863)
PETE = (37.2279, -77.4019); WELD = (36.4199, -77.5958); WILM = (34.2257, -77.9447); FLOR = (34.1954, -79.7626); KINGS = (33.8000, -80.7400)
COLA = (34.0007, -81.0348); AUG = (33.4735, -82.0105); ATL = (33.7490, -84.3880); DALT = (34.7698, -84.9702); RING = (34.9159, -85.1091)
CHATT = (35.0456, -85.3097); KNOX = (35.9606, -83.9207); BRIS = (36.5951, -82.1887); LYNCH = (37.4138, -79.1422); CHAR = (32.7765, -79.9311)
RAIL_JOURNEY = [ORANGE, (37.900, -77.800), RICH, PETE, WELD, (35.600, -77.800), WILM, FLOR, KINGS, COLA, AUG, ATL, DALT, RING]
RAIL_KNOX = [LYNCH, (37.000, -80.400), BRIS, KNOX, CHATT]
RAIL_RICH_LYNCH = [RICH, (37.400, -78.300), LYNCH]
RAIL_ATL_CHATT = [ATL, DALT, RING, CHATT]

MAPS = {
    "nva": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000),
        nhd=["Potomac River", "Rappahannock River", "Rapidan River", "Bull Run", "Occoquan River", "North Anna River", "Hazel River",
             "Mattaponi River", "Pamunkey River", "Shenandoah River", "Robinson River"],
        rivers=[("Potomac River", 3.6, (37.5, 39.6, -79.6, -75.5)), ("Rappahannock River", 3.0, (37.5, 39.6, -79.6, -75.5)),
                ("Rapidan River", 2.4, (37.5, 39.6, -79.6, -75.5)), ("Bull Run", 1.8, (38.6, 39.0, -77.8, -77.2)),
                ("Occoquan River", 2.0, (38.5, 38.8, -77.6, -77.2)), ("North Anna River", 2.0, (37.5, 38.4, -78.4, -77.0)),
                ("Hazel River", 1.6, (38.4, 38.8, -78.3, -77.8)), ("Mattaponi River", 2.0, (37.5, 38.3, -77.8, -76.5)),
                ("Pamunkey River", 2.2, (37.5, 38.0, -77.6, -76.5)), ("Shenandoah River", 2.4, (38.6, 39.4, -78.4, -77.6)),
                ("Robinson River", 1.6, (38.2, 38.6, -78.4, -78.0))],
        creeks=0, swamp=None,
        towns={"washington": ("Washington", *DC, 56, True, "N", 1790, [(20, -62), (100, -74), (190, -74), (275, -62)]), "fredericksburg": ("Fredericksburg", *FXB, 30, True, "SE", 1728),
               "alexandria": ("Alexandria", *ALX, 22, False, "", 1749), "culpeper": ("Culpeper", *CULP, 18, False, "", 1759),
               "warrenton": ("Warrenton", *WARR, 14, False, "", 1810), "gordonsville": ("Gordonsville", *GORD, 14, False, "", 1813),
               "orange": ("Orange", *ORANGE, 12, False, "", 1749), "centreville": ("Centreville", *CENT, 10, False, "", 1792),
               "manassas_jct": ("Manassas Junction", *MJCT, 10, False, "", 1851)},
        roads=[("pike", ROAD_PIKE_WIDE), ("tgap", ROAD_TGAP), ("fxb_dc", ROAD_FXB_DC), ("fxb_orange", ROAD_FXB_ORANGE), ("orange_gord", ROAD_ORANGE_GORD),
               ("fxb_rich", ROAD_FXB_RICH), ("culp_warr", ROAD_CULP_WARR), ("culp_orange", ROAD_CULP_ORANGE), ("germanna", ROAD_GERMANNA)],
        rails=[("oa", RAIL_OA, "rail"), ("mgap", RAIL_MGAP, "rail"), ("rfp", RAIL_RFP, "rail")],
        ferries=[], relief=[], mounds=[], keep=[], w_args=dict(forest=0.10, patches=14),
    ),
    "manassas": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Bull Run", "Young's Branch", "Youngs Branch", "Catharpin Run", "Little Bull Run", "Broad Run", "Holkums Branch", "Chinn Branch"],
        rivers=[("Bull Run", 4.2, (38.70, 38.95, -77.85, -77.30)), ("Catharpin Run", 2.6, (38.80, 38.95, -77.75, -77.50)),
                ("Little Bull Run", 2.4, (38.78, 38.92, -77.75, -77.50)), ("Broad Run", 3.2, (38.70, 38.92, -77.85, -77.40)),
                ("Young's Branch", 2.2, (38.79, 38.84, -77.60, -77.50)), ("Youngs Branch", 2.2, (38.79, 38.84, -77.60, -77.50))],
        creeks=0, swamp=None,
        towns={"centreville": ("Centreville", *CENT, 18, True, "N", 1792), "gainesville": ("Gainesville", *GAINES, 10, False, "", 1830),
               "haymarket": ("Haymarket", *HAYM, 10, False, "", 1799), "groveton": ("Groveton", *GROV, 6, False, "", 1850),
               "manassas_jct": ("Manassas Junction", *MJCT, 16, False, "", 1851), "henry": ("Henry House", *HENRY, 5, False, "", 1825),
               "stonehouse": ("Stone House", *STONEH, 5, False, "", 1848), "brawner": ("Brawner farm", *BRAWN, 5, False, "", 1840)},
        roads=[("pike", M_PIKE), ("sudley", M_SUDLEY), ("tgap", M_TGAP), ("man_gaines", M_MANGAINES)],
        rails=[("unfinished", M_RR_UNF, "grade"), ("mgap", M_RR_MGAP, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*BRAWN, 500), (*GROV, 400), (*CHINN, 600), (*HENRY, 600), (*DEEP, 400)],
        w_args=dict(forest=0.16, patches=20),
    ),
    "fredsburg": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Rappahannock River", "Hazel Run", "Deep Run"],
        rivers=[("Rappahannock River", 9.0, (38.20, 38.40, -77.65, -77.30)), ("Hazel Run", 2.4, (38.26, 38.33, -77.60, -77.44)), ("Deep Run", 2.2, (38.24, 38.30, -77.50, -77.40))],
        creeks=0, swamp=None,
        towns={"fredericksburg": ("Fredericksburg", *FXB, 30, True, "E", 1728)},
        roads=[("sunken", F_SUNKEN), ("telegraph", F_TELEGRAPH), ("plank", F_PLANK), ("town", F_TOWN_ROAD)],
        rails=[("rfp", [(38.350, -77.440), (38.315, -77.452), FXB, (38.280, -77.455), (38.230, -77.455)], "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*MARYE, 500), (38.3000, -77.4640, 600)], w_args=dict(forest=0.10, patches=14),
    ),
    "wilderness": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Wilderness Run", "Po River", "Ni River", "Russells Run"],
        rivers=[("Wilderness Run", 2.6, (38.22, 38.37, -77.85, -77.60)), ("Po River", 2.6, (38.22, 38.37, -77.85, -77.60)),
                ("Ni River", 2.4, (38.22, 38.37, -77.85, -77.60))],
        creeks=0, swamp=None,
        towns={"tapp": ("Widow Tapp farm", *TAPP, 5, False, "", 1810), "wtav": ("Wilderness Tavern", *WTAV, 5, False, "", 1810)},
        roads=[("plank", W_PLANK), ("brock", W_BROCK), ("pike", W_PIKE), ("germanna", W_GERMANNA)],
        rails=[("unfinished", W_RR_UNF, "grade")],
        ferries=[], relief=[], mounds=[], keep=[(*TAPP, 380), (*SAUND, 350), (*WTAV, 250)], w_args=dict(forest=0.62, patches=10),
    ),
    "chicka": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.5,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["West Chickamauga Creek", "Chickamauga Creek"],
        rivers=[("West Chickamauga Creek", 5.0, (34.80, 35.02, -85.40, -85.10)), ("Chickamauga Creek", 5.0, (34.80, 35.05, -85.40, -85.10))],
        creeks=0, swamp=None,
        towns={"brotherton": ("Brotherton", *BROTH, 5, False, "", 1850), "snodgrass": ("Snodgrass", *SNOD, 5, False, "", 1851),
               "glenn": ("Widow Glenn", *GLENN, 5, False, "", 1852), "kelly": ("Kelly", *KELLY, 5, False, "", 1853), "dyer": ("Dyer", *DYER, 5, False, "", 1854)},
        roads=[("lafayette", C_LAF), ("dry_valley", C_DRY), ("glenn_kelly", C_GLENNKELLY)],
        rails=[], ferries=[], relief=[], mounds=[],
        keep=[(*BROTH, 450), (*DYER, 500), (*KELLY, 500), (*VIN, 400)], w_args=dict(forest=0.42, patches=14),
    ),
    "southeast": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=2.0, pier=1, chan=2, island=800, lake=8000),
        nhd=[], rivers=[], creeks=0, swamp=None,
        towns={"richmond": ("Richmond", *RICH, 36, True, "E", 1737), "wilmington": ("Wilmington", *WILM, 24, False, "", 1739),
               "augusta": ("Augusta", *AUG, 22, False, "", 1736), "atlanta": ("Atlanta", *ATL, 26, False, "", 1847),
               "chattanooga": ("Chattanooga", *CHATT, 22, False, "", 1839), "knoxville": ("Knoxville", *KNOX, 20, False, "", 1791),
               "charleston": ("Charleston", *CHAR, 22, False, "", 1670), "columbia": ("Columbia", *COLA, 18, False, "", 1786),
               "petersburg": ("Petersburg", *PETE, 14, False, "", 1748)},
        roads=[],
        rails=[("journey", RAIL_JOURNEY, "rail"), ("knox", RAIL_KNOX, "rail"), ("rich_lynch", RAIL_RICH_LYNCH, "rail"), ("atl_chatt", RAIL_ATL_CHATT, "rail")],
        ferries=[], relief=[], mounds=[], keep=[], w_args=dict(forest=0.08, patches=10),
    ),
}

# ---------------------------------------------------------------- named story points (lat, lon) for PLACE("...") in the scenes
PLACES = {
    "washington": DC, "alexandria": ALX, "fredericksburg": FXB, "richmond": RICH, "culpeper": CULP, "gordonsville": GORD, "orange": ORANGE,
    "warrenton": WARR, "thoroughfare_gap": TGAP, "gainesville": GAINES, "haymarket": HAYM, "centreville": CENT, "manassas_junction": MJCT,
    "germanna_ford": GERMANNA, "elys_ford": ELYS, "wilderness_tavern": WTAV, "chancellorsville": CHANC, "spotsylvania": SPOTS,
    "groveton": GROV, "brawner_farm": BRAWN, "deep_cut": DEEP, "sudley_church": SUDLEY, "chinn_ridge": CHINN, "henry_hill": HENRY,
    "stone_house": STONEH, "stone_bridge": STONEB, "stuarts_hill": STUART, "dawkins_branch": DAWK,
    "maryes_heights": MARYE, "stone_wall": WALL,
    "tapp_field": TAPP, "brock_plank_junction": BROCKJ, "parkers_store": PARKERS, "longstreet_wounded": WOUND, "saunders_field": SAUND,
    "jackson_wounded": G("wilderness/jackson_wounded", (38.3040, -77.6830)),
    "brotherton": BROTH, "dyer_field": DYER, "kelly_field": KELLY, "snodgrass_hill": SNOD, "widow_glenn": GLENN, "lee_gordons_mill": LEEG,
    "mcfarlands_gap": MCFAR, "rossville_gap": ROSSV, "viniard_field": VIN,
    "petersburg": PETE, "weldon": WELD, "wilmington": WILM, "florence": FLOR, "kingsville": KINGS, "columbia": COLA, "augusta": AUG,
    "atlanta": ATL, "dalton": DALT, "ringgold": RING, "chattanooga": CHATT, "knoxville": KNOX, "bristol": BRIS, "lynchburg": LYNCH, "charleston": CHAR,
}
_rl = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}

# ---------------------------------------------------------------- OSM lines end where the modern way ends: extend them to the map edge / a junction (no dead ends)
M_SUDLEY[:] = M_SUDLEY + [(38.8600, -77.5450), (38.9300, -77.5600)]
M_TGAP[:] = [(38.8500, -77.8600), (38.8400, -77.8300)] + M_TGAP
W_PLANK[:] = [(38.2550, -77.8700)] + W_PLANK + [(38.3150, -77.6000)]
W_BROCK[:] = [(38.2200, -77.6900), (38.2370, -77.6820)] + W_BROCK
W_PIKE[:] = [(38.2900, -77.8700)] + W_PIKE + [(38.3260, -77.7000), (38.3300, -77.6000)]
C_LAF[:] = [(34.8000, -85.2800)] + C_LAF + [(35.0300, -85.2900)]
C_DRY[:] = [(34.8800, -85.3600)] + C_DRY + [MCFAR, (34.9650, -85.3000), ROSSV]
MAPS["chicka"]["roads"].append(("glenn_dry", [GLENN, (34.9100, -85.2850), (34.9150, -85.3100), C_DRY[1]]))
M_MANGAINES[:] = M_MANGAINES + [(38.7650, -77.5000), MJCT]
# r2 (dead ends after the first bake): edges / junctions
C_LAF[0] = (34.7700, -85.2800)
C_DRY[:] = [(34.8600, -85.5000)] + C_DRY[1:] + [(34.9833, -85.2860)]
_tel_near = min(F_TELEGRAPH, key=lambda q: (q[0] - F_SUNKEN[0][0]) ** 2 + (q[1] - F_SUNKEN[0][1]) ** 2)
F_TELEGRAPH[:] = [FXB] + F_TELEGRAPH + [(38.2000, -77.5100)]
F_PLANK[:] = [FXB] + F_PLANK + [(38.2800, -77.6100)]
F_TOWN_ROAD[:] = [F_SUNKEN[-1], (38.3021, -77.4636)]
MAPS["fredsburg"]["roads"].append(("sunken_tel", [F_SUNKEN[0], _tel_near]))
W_BROCK[:] = W_BROCK + [(38.3260, -77.7000)]
C_GLENNKELLY[:] = C_GLENNKELLY + [min(C_LAF, key=lambda q: (q[0] - C_GLENNKELLY[-1][0]) ** 2 + (q[1] - C_GLENNKELLY[-1][1]) ** 2)]
MAPS["chicka"]["roads"] = [r if r[0] != "glenn_dry" else ("glenn_dry", [C_GLENNKELLY[0]] + r[1][1:]) for r in MAPS["chicka"]["roads"]]
