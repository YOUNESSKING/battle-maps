"""Custer #23 map kit (copy of the Longstreet #22 kit) (copy of the Marion kit's places.py format): every baked place, road, railroad and river, in lat/lon.
Sources: research/FACTCHECK_A/B/C.md + research/GEO.json (OSM / Nominatim / Wikipedia, verified points); rivers = NHD by name (kit/fetch_rivers.py).
Keys per map as in the Marion kit (marion/kit/data/places.py docstring), plus NEW `rails`: (id, [(lat, lon), ...], kind) with kind
"rail" (a working line: iron + ties) or "grade" (an UNFINISHED railroad: a pale graded bank, no track) -> baked by our kit/make_m.py.
Map names: gwide (z11 wide), gettys (z14), east (z9), cedar (z13), appo (z14), lbh (z14). No swamps (swamp=None).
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


def L(k, d=None): return GL(k, d or [])
# ---------------------------------------------------------------- Gettysburg region (gwide z11) + the field (gettys z14)
GBURG = G("ecf/gettysburg_town_centre", (39.8308, -77.2313)); HANOVER = G("ecf/hanover_pa", (39.8005, -76.9833)); YORK = G("east/york_pa", (39.9625, -76.7277))
WESTM = (39.5754, -76.9958); BALT = G("east/baltimore", (39.2909, -76.6108)); FRED = G("east/frederick_md", (39.4158, -77.4128)); HAGER = G("east/hagerstown", (39.6431, -77.7191))
CHAMB = G("east/chambersburg", (39.9375, -77.6613)); EMMITS = (39.7045, -77.3272); TANEY = (39.6579, -77.1742); LITTLES = (39.7448, -77.0880); HUNTERS = G("ecf/hunterstown", (39.8823, -77.1603))
G_BALTPIKE = [GBURG, (39.8000, -77.2000), (39.7750, -77.1630), LITTLES, (39.6600, -77.0300), WESTM, (39.4500, -76.8100), BALT]
G_HANOVER = [GBURG, (39.8170, -77.1650), (39.8050, -77.0700), HANOVER, (39.8800, -76.8600), YORK]
G_YORK = [GBURG, (39.8700, -77.1000), (39.9200, -76.9000), YORK]
G_CHAMB = [GBURG, (39.8800, -77.4500), CHAMB]
G_EMMITS = [GBURG, EMMITS, (39.5500, -77.3800), FRED]
G_TANEY = [GBURG, TANEY, (39.5700, -77.1000), WESTM]
G_FREDBALT = [FRED, (39.3600, -77.1000), BALT]
G_FAIRFIELD = [GBURG, (39.7900, -77.3700), (39.7000, -77.5500), HAGER, (39.5000, -77.6000), FRED]
G_RR_WM = [BALT, (39.4500, -76.8000), WESTM, (39.5600, -77.1200)]
G_RR_GBURG = [GBURG, (39.8100, -77.1200), HANOVER, (39.8600, -76.7300)]
G_RR_NC = [BALT, (39.6000, -76.6800), (39.8600, -76.7300), YORK]

# the field: OSM lines (GEO.json), extended to the map edges / junctions (no dead ends)
E_HANOVER = L("ecf/hanover_road", [(39.8144, -77.1497), (39.8310, -77.2268)])
E_HANOVER[:] = [(39.8000, -77.0700)] + E_HANOVER if E_HANOVER[0][1] > E_HANOVER[-1][1] else E_HANOVER + [(39.8000, -77.0700)]
E_LOWDUTCH = [(39.7860, -77.1800), (39.8000, -77.1720)] + L("ecf/low_dutch_road", [(39.8169, -77.1657), (39.8468, -77.1460)]) + [(39.8700, -77.1200), (39.8950, -77.0950)]
E_LANE = L("ecf/gregg_avenue") + L("ecf/confederate_cavalry_avenue")[1:] + [(39.8500, -77.1650), (39.8650, -77.1500)]          # the farm lane: Low Dutch Road -> the Rummel farm -> Cress Ridge
E_BALTPIKE = [GBURG] + list(reversed(L("ecf/baltimore_pike"))) + [(39.7860, -77.1800), (39.7750, -77.1630), (39.7550, -77.1100)]
E_YORK = L("ecf/york_pike") + [(39.8650, -77.1500), (39.8800, -77.1100)]
E_EMMITS = [GBURG, (39.8150, -77.2420), (39.8000, -77.2520), (39.7800, -77.2650), (39.7600, -77.2800)]
E_CHAMB = [GBURG, (39.8340, -77.2500), (39.8400, -77.2800), (39.8480, -77.3200), (39.8560, -77.3600)]
E_TANEY = [GBURG, (39.8100, -77.2320), (39.7900, -77.2330), (39.7600, -77.2250)]
E_HARRIS = [GBURG, (39.8500, -77.2220), (39.8750, -77.2100), (39.8800, -77.1950)]
E_RR = [GBURG, (39.8260, -77.2050), (39.8200, -77.1750), (39.8130, -77.1400), (39.8050, -77.1000)]
RUMMEL = G("ecf/rummel_farm", (39.8327, -77.1705)); CRESS = G("ecf/cress_ridge", (39.8390, -77.1688)); LOTT = G("ecf/lott_farm", (39.8240, -77.1643))
SPANG = G("ecf/spangler_farm_hanover_rd", (39.8167, -77.1666)); LITTLE = G("ecf/little_farm", (39.8187, -77.1710)); REEVER = G("ecf/reever_farm_barn", (39.8177, -77.1696))
JCT = G("ecf/hanover_lowdutch_junction", (39.8169, -77.1657)); MICH = G("ecf/custer_monument_michigan", (39.8262, -77.1653))
CEMR = G("ecf/cemetery_ridge", (39.8112, -77.2350)); COPSE = G("ecf/copse_of_trees", (39.8124, -77.2359)); SEMR = G("ecf/seminary_ridge", (39.8215, -77.2473))
CEMH = G("ecf/cemetery_hill", (39.8218, -77.2295)); CULPS = G("ecf/culps_hill", (39.8198, -77.2212)); LRT = G("ecf/little_round_top", (39.7911, -77.2357))

# ---------------------------------------------------------------- overview (east z9)
DC = G("east/washington", (38.8951, -77.0364)); RICH = G("east/richmond", (37.5385, -77.4343)); PETE = G("east/petersburg", (37.2279, -77.4019))
WINCH = G("east/winchester", (39.1852, -78.1652)); STRAS = G("cedar/strasburg", (38.9887, -78.3623)); MIDDLE = G("cedar/middletown", (39.0276, -78.2806))
LYNCH = G("east/lynchburg", (37.4138, -79.1423)); FARMV = G("east/farmville", (37.3025, -78.3924)); APPOT = G("east/appomattox", (37.3536, -78.8273))
BURKE = G("east/burkeville", (37.1877, -78.2014)); AMELIA = (37.3426, -77.9806); SAILOR = (37.3045, -78.2350); FXB = G("east/fredericksburg", (38.3001, -77.4572))
HARRIS = G("east/harrisburg", (40.2663, -76.8861)); CHARLOT = G("east/charlottesville", (38.0293, -78.4767)); STAUN = G("east/staunton", (38.1496, -79.0726))
MARTINS = G("east/martinsburg", (39.4563, -77.9640)); NEWMKT = (38.6479, -78.6714); DANV = G("east/danville", (36.5880, -79.3917)); PAMPLIN = G("appo/pamplin_city", (37.2635, -78.6825))
X_VALLEY = [HAGER, MARTINS, WINCH, (39.0830, -78.2180), MIDDLE, STRAS, NEWMKT, (38.4500, -78.8700), STAUN]
X_RETREAT = [PETE, (37.3000, -77.7500), AMELIA, (37.3000, -78.1000), SAILOR, FARMV, (37.3600, -78.6000), APPOT, LYNCH]
X_DCRICH = [DC, (38.6000, -77.3000), FXB, (37.9000, -77.4500), RICH]
X_GBDC = [GBURG, FRED, (39.1000, -77.2000), DC]
X_BALTDC = [BALT, (39.0500, -76.8500), DC]
X_WINDC = [WINCH, (39.1000, -77.7500), (39.0000, -77.4000), DC]
X_RICHPETE = [RICH, PETE]
X_CHARLYN = [STAUN, CHARLOT, (37.7000, -78.8000), LYNCH]
X_CHARRICH = [CHARLOT, (37.9000, -78.0000), RICH]
X_HARRGB = [HARRIS, (40.0500, -77.1000), GBURG]
X_RR_SS = [PETE, (37.1500, -77.8500), BURKE, (37.2500, -78.3000), FARMV, PAMPLIN, APPOT, LYNCH]
X_RR_RD = [RICH, AMELIA, BURKE, (36.8000, -79.0000), DANV]
X_RR_RFP = [(38.7700, -77.1000), (38.6000, -77.3000), FXB, (37.9000, -77.4700), RICH]

# ---------------------------------------------------------------- Cedar Creek (cedar z13)
BELLE = G("cedar/belle_grove", (39.0208, -78.3037)); HUPP = G("cedar/hupps_hill", (38.9994, -78.3475)); FISHER = G("cedar/fishers_hill", (38.9896, -78.4148))
NEWTOWN = G("cedar/stephens_city_newtown", (39.0832, -78.2183)); CCBRIDGE = G("cedar/cedar_creek_valley_pike_bridge", (39.0063, -78.3190)); SIGNAL = G("cedar/signal_knob", (38.9612, -78.3310))
FRONTROYAL = (38.9179, -78.1918)
C_PIKE = L("cedar/valley_pike", [STRAS, MIDDLE, NEWTOWN])
C_PIKE[:] = [(38.9500, -78.4600)] + C_PIKE + [(39.1600, -78.1800)] if C_PIKE[0][0] < C_PIKE[-1][0] else C_PIKE
C_BACK = L("cedar/back_road", [(39.0100, -78.4190), (39.0370, -78.3830)]) + [(39.0700, -78.3600), (39.1100, -78.3300), (39.1500, -78.3000)]
C_BACK[:] = [(38.9950, -78.4400)] + C_BACK
C_MIDDLE = [MIDDLE, BELLE, (39.0300, -78.3300), (39.0370, -78.3830)]
C_FRONTROYAL = [STRAS, (38.9800, -78.3100), (38.9600, -78.2400), FRONTROYAL]
C_RR_MGAP = [(38.9967, -78.3785), STRAS, (38.9850, -78.3200), (38.9650, -78.2500), FRONTROYAL]

# ---------------------------------------------------------------- Appomattox (appo z14)
MCLEAN = G("appo/mclean_house", (37.3772, -78.7974)); COURT = G("appo/courthouse_1846", (37.3776, -78.7961)); STATION = G("appo/appomattox_station_depot", (37.3532, -78.8273))
WALKER = G("appo/walker_artillery_park_approx", (37.3525, -78.8365)); NEWHOPE = G("appo/new_hope_church", (37.4178, -78.7617))
A_STAGE = [(37.3950, -78.9400), (37.3800, -78.8800), (37.3730, -78.8450), (37.3720, -78.8200), (37.3755, -78.8050), COURT, (37.3800, -78.7930), (37.3950, -78.7750), NEWHOPE, (37.4300, -78.7300)]
A_STATIONRD = [STATION, (37.3600, -78.8230), (37.3720, -78.8200)]
A_LEGRAND = [STATION, (37.3400, -78.8100), (37.3200, -78.7900), (37.3100, -78.7700)]
A_RR = L("appo/south_side_railroad", [(37.3578, -78.8993), (37.2939, -78.7431)])

# ---------------------------------------------------------------- Little Bighorn (lbh z14; no roads in 1876)
LSH = G("lbh/last_stand_hill", (45.5703, -107.4271)); RENOH = G("lbh/reno_hill", (45.5206, -107.3770)); FORDA = G("lbh/ford_a_reno_crossing", (45.5016, -107.3803))
WEIR = G("lbh/weir_point", (45.5341, -107.3929)); FORDB = G("lbh/ford_b_medicine_tail", (45.5475, -107.4165)); CALHOUN = G("lbh/calhoun_hill", (45.5639, -107.4174))
VSOUTH = G("lbh/village_south_hunkpapa_approx", (45.5096, -107.3839)); VCENT = G("lbh/village_centre_approx", (45.5236, -107.4031)); VNORTH = G("lbh/village_north_cheyenne_approx", (45.5454, -107.4140))

W2 = lambda f, p: dict(forest=f, patches=p)
MAPS = {
    "gwide": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000),
        nhd=["Potomac River", "Monocacy River", "Susquehanna River", "Conococheague Creek", "Antietam Creek", "Patapsco River", "Codorus Creek", "Conewago Creek", "Marsh Creek"],
        rivers=[("Potomac River", 3.4, (38.9, 40.3, -78.3, -75.8)), ("Susquehanna River", 4.0, (38.9, 40.3, -78.3, -75.8)), ("Monocacy River", 2.2, (39.1, 40.0, -77.6, -76.9)),
                ("Conococheague Creek", 1.6, (39.5, 40.1, -78.0, -77.5)), ("Antietam Creek", 1.5, (39.4, 39.9, -77.8, -77.5)), ("Patapsco River", 1.8, (39.1, 39.5, -77.1, -76.4)),
                ("Codorus Creek", 1.4, (39.7, 40.1, -77.0, -76.6)), ("Conewago Creek", 1.6, (39.7, 40.1, -77.3, -76.6)), ("Marsh Creek", 1.3, (39.7, 39.95, -77.35, -77.2))],
        creeks=0, swamp=None,
        towns={"gettysburg": ("Gettysburg", *GBURG, 18, True, "N", 1786), "baltimore": ("Baltimore", *BALT, 40, True, "E", 1729), "frederick": ("Frederick", *FRED, 18, True, "W", 1745),
               "hanover": ("Hanover", *HANOVER, 12, False, "", 1763), "westminster": ("Westminster", *WESTM, 12, False, "", 1764), "york": ("York", *YORK, 16, False, "", 1741),
               "hagerstown": ("Hagerstown", *HAGER, 14, False, "", 1762), "chambersburg": ("Chambersburg", *CHAMB, 14, False, "", 1764), "emmitsburg": ("Emmitsburg", *EMMITS, 8, False, "", 1785),
               "taneytown": ("Taneytown", *TANEY, 8, False, "", 1754), "littlestown": ("Littlestown", *LITTLES, 8, False, "", 1760)},
        roads=[("baltpike", G_BALTPIKE), ("hanover", G_HANOVER), ("york", G_YORK), ("chamb", G_CHAMB), ("emmits", G_EMMITS), ("taney", G_TANEY), ("fredbalt", G_FREDBALT), ("fairfield", G_FAIRFIELD)],
        rails=[("wm", G_RR_WM, "rail"), ("gburg", G_RR_GBURG, "rail"), ("nc", G_RR_NC, "rail")],
        ferries=[], relief=[], mounds=[], keep=[], w_args=W2(0.10, 14),
    ),
    "gettys": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Rock Creek", "Marsh Creek", "Willoughby Run", "Plum Run", "White Run", "Cress Run"],
        rivers=[("Rock Creek", 3.0, (39.70, 39.95, -77.35, -77.05)), ("Marsh Creek", 3.0, (39.70, 39.95, -77.35, -77.05)), ("Willoughby Run", 2.0, (39.70, 39.95, -77.35, -77.05)),
                ("Plum Run", 1.6, (39.70, 39.95, -77.35, -77.05)), ("White Run", 1.6, (39.70, 39.95, -77.35, -77.05)), ("Cress Run", 1.6, (39.70, 39.95, -77.35, -77.05))],
        creeks=0, swamp=None,
        towns={"gettysburg": ("Gettysburg", *GBURG, 30, True, "N", 1786), "rummel": ("Rummel farm", *RUMMEL, 5, False, "", 1840), "lott": ("Lott farm", *LOTT, 5, False, "", 1841),
               "spangler": ("Spangler farm", *SPANG, 5, False, "", 1842), "reever": ("Reever farm", *REEVER, 5, False, "", 1843)},
        roads=[("hanover", E_HANOVER), ("lowdutch", E_LOWDUTCH), ("lane", E_LANE), ("baltpike", E_BALTPIKE), ("york", E_YORK), ("emmits", E_EMMITS), ("chamb", E_CHAMB), ("taney", E_TANEY), ("harris", E_HARRIS)],
        rails=[("gburg", E_RR, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*RUMMEL, 700), (*JCT, 500), (*LOTT, 500), (39.8170, -77.2410, 900), (*CEMR, 500), (*GBURG, 600)],
        w_args=W2(0.14, 18),
    ),
    "east": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=2.0, pier=1, chan=2, island=800, lake=8000),
        nhd=["Potomac River", "James River", "Rappahannock River", "Shenandoah River", "North Fork Shenandoah River", "South Fork Shenandoah River", "Appomattox River", "Susquehanna River", "Rapidan River", "Pamunkey River", "Mattaponi River", "York River"],
        rivers=[("Potomac River", 3.0, (36.5, 40.6, -82.0, -73.5)), ("James River", 3.0, (36.5, 40.6, -82.0, -73.5)), ("Rappahannock River", 2.2, (36.5, 40.6, -82.0, -73.5)),
                ("Shenandoah River", 2.0, (36.5, 40.6, -82.0, -73.5)), ("North Fork Shenandoah River", 1.6, (36.5, 40.6, -82.0, -73.5)), ("South Fork Shenandoah River", 1.6, (36.5, 40.6, -82.0, -73.5)),
                ("Appomattox River", 1.8, (36.5, 40.6, -82.0, -73.5)), ("Susquehanna River", 3.0, (36.5, 40.6, -82.0, -73.5)), ("Rapidan River", 1.5, (36.5, 40.6, -82.0, -73.5)),
                ("Pamunkey River", 1.6, (36.5, 40.6, -82.0, -73.5)), ("Mattaponi River", 1.5, (36.5, 40.6, -82.0, -73.5)), ("York River", 3.0, (36.5, 40.6, -82.0, -73.5))],
        creeks=0, swamp=None,
        towns={"washington": ("Washington", *DC, 40, True, "N", 1790), "richmond": ("Richmond", *RICH, 32, True, "E", 1737), "baltimore": ("Baltimore", *BALT, 26, False, "", 1729),
               "gettysburg": ("Gettysburg", *GBURG, 12, False, "", 1786), "winchester": ("Winchester", *WINCH, 14, False, "", 1744), "petersburg": ("Petersburg", *PETE, 16, False, "", 1748),
               "lynchburg": ("Lynchburg", *LYNCH, 16, False, "", 1786), "fredericksburg": ("Fredericksburg", *FXB, 14, False, "", 1728), "harrisburg": ("Harrisburg", *HARRIS, 18, False, "", 1791),
               "charlottesville": ("Charlottesville", *CHARLOT, 12, False, "", 1762), "farmville": ("Farmville", *FARMV, 8, False, "", 1798), "appomattox": ("Appomattox", *APPOT, 6, False, "", 1845),
               "staunton": ("Staunton", *STAUN, 12, False, "", 1747), "frederick": ("Frederick", *FRED, 12, False, "", 1745)},
        roads=[("valley", X_VALLEY), ("retreat", X_RETREAT), ("dcrich", X_DCRICH), ("gbdc", X_GBDC), ("baltdc", X_BALTDC), ("windc", X_WINDC), ("richpete", X_RICHPETE),
               ("charlyn", X_CHARLYN), ("charrich", X_CHARRICH), ("harrgb", X_HARRGB)],
        rails=[("southside", X_RR_SS, "rail"), ("danville", X_RR_RD, "rail"), ("rfp", X_RR_RFP, "rail")],
        ferries=[], relief=[], mounds=[], keep=[], w_args=W2(0.08, 10),
    ),
    "cedar": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Cedar Creek", "North Fork Shenandoah River", "Meadow Brook", "Passage Creek", "Opequon Creek", "Crooked Run"],
        rivers=[("North Fork Shenandoah River", 5.0, (38.85, 39.20, -78.60, -78.00)), ("Cedar Creek", 3.6, (38.85, 39.20, -78.60, -78.00)), ("Meadow Brook", 2.0, (38.85, 39.20, -78.60, -78.00)),
                ("Passage Creek", 2.2, (38.85, 39.20, -78.60, -78.00)), ("Opequon Creek", 2.2, (38.85, 39.20, -78.60, -78.00)), ("Crooked Run", 1.8, (38.85, 39.20, -78.60, -78.00))],
        creeks=0, swamp=None,
        towns={"strasburg": ("Strasburg", *STRAS, 16, True, "S", 1761), "middletown": ("Middletown", *MIDDLE, 12, True, "E", 1796), "newtown": ("Newtown", *NEWTOWN, 10, False, "", 1758),
               "belle_grove": ("Belle Grove", *BELLE, 6, False, "", 1797)},
        roads=[("pike", C_PIKE), ("back", C_BACK), ("middle", C_MIDDLE), ("frontroyal", C_FRONTROYAL)],
        rails=[("mgap", C_RR_MGAP, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*BELLE, 700), (*MIDDLE, 700), (39.0400, -78.2900, 900), (*CCBRIDGE, 400)], w_args=W2(0.16, 18),
    ),
    "appo": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Appomattox River", "Rocky Run", "Wolf Creek"],
        rivers=[("Appomattox River", 2.6, (37.25, 37.50, -79.00, -78.60)), ("Rocky Run", 1.6, (37.25, 37.50, -79.00, -78.60)), ("Wolf Creek", 1.6, (37.25, 37.50, -79.00, -78.60))],
        creeks=0, swamp=None,
        towns={"courthouse": ("Appomattox Court House", *COURT, 10, False, "", 1846), "station": ("Appomattox Station", *STATION, 7, False, "", 1855)},
        roads=[("stage", A_STAGE), ("stationrd", A_STATIONRD), ("legrand", A_LEGRAND)],
        rails=[("southside", A_RR, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*STATION, 600), (*WALKER, 500), (*COURT, 500), (37.3650, -78.8150, 700)], w_args=W2(0.30, 14),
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
}

PLACES = {
    "gettysburg": GBURG, "hanover": HANOVER, "york": YORK, "westminster": WESTM, "baltimore": BALT, "frederick": FRED, "hagerstown": HAGER, "chambersburg": CHAMB,
    "emmitsburg": EMMITS, "taneytown": TANEY, "littlestown": LITTLES, "hunterstown": HUNTERS,
    "rummel_farm": RUMMEL, "cress_ridge": CRESS, "lott_farm": LOTT, "spangler_farm": SPANG, "little_farm": LITTLE, "reever_farm": REEVER, "hanover_lowdutch": JCT,
    "michigan_monument": MICH, "cemetery_ridge": CEMR, "copse_of_trees": COPSE, "seminary_ridge": SEMR, "cemetery_hill": CEMH, "culps_hill": CULPS, "little_round_top": LRT,
    "washington": DC, "richmond": RICH, "petersburg": PETE, "winchester": WINCH, "strasburg": STRAS, "middletown": MIDDLE, "lynchburg": LYNCH, "farmville": FARMV,
    "appomattox_town": APPOT, "burkeville": BURKE, "amelia": AMELIA, "sailors_creek": SAILOR, "fredericksburg": FXB, "harrisburg": HARRIS, "charlottesville": CHARLOT,
    "staunton": STAUN, "martinsburg": MARTINS, "new_market": NEWMKT, "front_royal": FRONTROYAL,
    "belle_grove": BELLE, "hupps_hill": HUPP, "fishers_hill": FISHER, "newtown": NEWTOWN, "cedar_creek_bridge": CCBRIDGE, "signal_knob": SIGNAL,
    "mclean_house": MCLEAN, "courthouse": COURT, "appomattox_station": STATION, "walker_park": WALKER, "new_hope": NEWHOPE,
    "last_stand_hill": LSH, "reno_hill": RENOH, "ford_a": FORDA, "weir_point": WEIR, "ford_b": FORDB, "calhoun_hill": CALHOUN,
    "village_south": VSOUTH, "village_centre": VCENT, "village_north": VNORTH,
}
_rl = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}

