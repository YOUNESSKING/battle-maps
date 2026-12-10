"""Stuart #25 map kit (copy of the Wayne #24 / Custer #23 kit; Marion places.py format): every baked place, road, railroad and river, in lat/lon.
Sources: research/GEO.json (OSM API / Nominatim / HMdb markers / research/FACTS_A.md + FACTS_B.md, every point with src + accuracy; notes in
research/GEO_NOTES.md); period roads + railroads = the modern road / track that follows the 1862-64 route, from the Census TIGERweb Transportation
layers (tools/geo_lines_st.py -> GEO.json `lines`, read here with GL()); rivers = NHD flowlines by name (kit/fetch_rivers.py) + TIGERweb water
AREAS (kit/fetch_areas.py -> kit/data/areas_<map>.json, fed to water.py as `ponds`, maps with water.nosea) for the tidal James / York /
Pamunkey / Chesapeake (the DEM water is patchy there and Chickahominy Lake, a 1943 reservoir, is NOT water).
Keys per map as in the Marion kit (marion/kit/data/places.py docstring) + the Longstreet / Custer `rails` key (id, [(lat, lon), ...], "rail").
Map names: penwide (z11 wide, the dive start; centre 37.51,-77.22, Fort Monroe off the SE edge), rich (z14, the dive landing 8x inside penwide), ride (z12), chanc (z14), brandy (z13), east (z8
overview). Slots (tools/map_slots.py): lowcountry=penwide, santee=rich, blackriver=ride, blackmingo=chanc, congaree=brandy, edisto=east.
Only names true for 1862-64 are baked (Richmond, Williamsburg, Yorktown, Petersburg, Culpeper, Ashland, Washington, Baltimore ...); battlefield
features, farms, churches, taverns, fords and stations are PLACES (live labels). Woods: ONE make_w style; density per map in w_args
(chanc dense = the Wilderness; rich / ride medium + the Chickahominy swamp; brandy light; penwide / east light).
"""
import json as _json, os as _os, math as _m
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
def _d(a, b): return _m.hypot(a[0] - b[0], (a[1] - b[1]) * 0.79)
def _ni(line, p): return min(range(len(line)), key=lambda i: _d(line[i], p))
def CUT(line, a, b):
    """the part of a polyline between its vertices nearest to a and b (in that order)"""
    i, j = _ni(line, a), _ni(line, b)
    return line[i:j + 1] if i <= j else line[j:i + 1][::-1]
def NEAR(line, p): return line[_ni(line, p)]
def _areas(m, drop=(), only=None):
    """TIGERweb water polygons for map m (kit/fetch_areas.py), minus any named in drop (modern reservoirs); only = keep just these names"""
    f = _os.path.join(_D, f"areas_{m}.json")
    if not _os.path.exists(f): return []
    def lake(a):   # modern reservoirs TIGER draws as river areas: Chickahominy Lake (Walkers Dam 1943; the named + unnamed polygons above the
        # dam) and Lake Chesdin (Appomattox, 1968: every Appomattox polygon above the Petersburg fall line)
        la = sum(p[0] for p in a["ll"]) / len(a["ll"]); lo = sum(p[1] for p in a["ll"]) / len(a["ll"]); nm = a.get("name") or ""
        return (nm in ("Chickahominy", "") and 37.34 < la < 37.46 and -77.06 < lo < -76.89) or (nm == "Appomattox" and lo < -77.45) \
            or (nm == "Chickahominy" and lo < -77.15)   # the upper Chickahominy = a stream in its wooded swamp (the TIGER pools read as lakes)
    return [[tuple(p) for p in a["ll"]] for a in _json.load(open(f)) if not any(d in (a.get("name") or "") for d in drop) and (only is None or (a.get("name") or "") in only)
            and not lake(a)]
NOLAKE = ("Chickahominy Lake", "Lake", "Reservoir", "Pond", "Swift Creek", "Diascund")   # modern impoundments never baked as water

# ---------------------------------------------------------------- points
RICH = G("penwide/richmond", (37.5388, -77.4336)); FTMON = G("penwide/fort_monroe", (37.0043, -76.3069)); YORKT = G("penwide/yorktown", (37.2379, -76.5081))
WBURG = G("penwide/williamsburg", (37.2712, -76.7000)); HANCH = G("penwide/hanover_ch", (37.7665, -77.3703)); WHOUSE = G("penwide/white_house", (37.5800, -77.0238))
WPOINT = G("penwide/west_point", (37.5315, -76.7964)); HAMPT = G("penwide/hampton", (37.0264, -76.3443)); NKENT = G("penwide/new_kent_ch", (37.5179, -76.9784))
MALV = G("penwide/malvern_hill", (37.3971, -77.2403)); HARLAND = G("penwide/harrisons_landing", (37.3154, -77.1808)); GLOUP = G("penwide/gloucester_point", (37.2540, -76.4969))
PETE = G("penwide/petersburg", (37.2279, -77.4019)); JTOWN = G("penwide/jamestown", (37.2097, -76.7790)); BETHEL = G("penwide/big_bethel", (37.0950, -76.4290))
MECH = G("rich/mechanicsville", (37.6040, -77.3717)); BDAM = G("rich/beaver_dam_creek", (37.5985, -77.3599)); ELLER = G("rich/ellersons_mill", (37.5966, -77.3516))
SEVENP = G("rich/seven_pines", (37.5206, -77.3028)); WATT = G("rich/watt_house", (37.5737, -77.2906)); GMILL = G("rich/gaines_mill", (37.5876, -77.3014))
DABBS = G("rich/dabbs_farm", (37.5560, -77.3980))
YTAV = G("ride/yellow_tavern", (37.6615, -77.4535)); ASHL = G("ride/ashland", (37.7594, -77.4807)); KILBY = G("ride/kilbys_station", (37.7230, -77.5100))
HAWS = G("ride/hawes_shop", (37.6700, -77.3000)); OLDCH = G("ride/old_church", (37.6446, -77.2211)); LINNEY = G("ride/linneys_corner", (37.6600, -77.2700))
GARLICK = G("ride/garlicks_landing", (37.6330, -77.1240)); TALLEY = G("ride/talleysville", (37.5245, -77.0752)); PFORGE = G("ride/providence_forge", (37.4424, -77.0440))
CCCH = G("ride/charles_city_ch", (37.3436, -77.0711))
CHANC = G("chanc/chancellorsville", (38.3087, -77.6347)); FAIRV = G("chanc/fairview", (38.3072, -77.6431)); HAZEL = G("chanc/hazel_grove", (38.3036, -77.6516))
WCHURCH = G("chanc/wilderness_church", (38.3117, -77.6707)); DOWDALL = G("chanc/dowdalls_tavern", (38.3118, -77.6625)); FURNACE = G("chanc/catharine_furnace", (38.2887, -77.6482))
ZOAN = G("chanc/zoan_church", (38.2914, -77.5733)); BULLOCK = G("chanc/bullock_house", (38.3172, -77.6374)); ELYS = G("chanc/elys_ford", (38.3590, -77.6852))
BSTA = G("brandy/brandy_station", (38.5018, -77.8936)); FLEET = G("brandy/fleetwood_hill", (38.5110, -77.8830)); STJAMES = G("brandy/st_james_church", (38.5217, -77.8657))
KELLY = G("brandy/kellys_ford", (38.4773, -77.7800)); RAPSTA = G("brandy/rappahannock_station", (38.5337, -77.8081)); STEV = G("brandy/stevensburg", (38.4432, -77.8997))
CULP = G("brandy/culpeper", (38.4734, -77.9961))
# derived (tools/geo_derive_st.py: crossings + stations snapped onto the track)
TUNST = G("ride/tunstalls_station", (37.5880, -77.1000)); SAVAGE = G("rich/savage_station", (37.5115, -77.2660)); FAIROAKS = G("rich/fair_oaks_station", (37.5330, -77.3330))
FORGE = G("ride/forge_bridge", (37.4130, -77.0580)); BOTTOMS = G("rich/bottoms_bridge", (37.5060, -77.1900)); MECHBR = G("rich/mechanicsville_bridge", (37.5800, -77.3880))
USFORD = G("chanc/us_ford", (38.3480, -77.6180)); BEVFORD = G("brandy/beverlys_ford", (38.5440, -77.8460))

# ---------------------------------------------------------------- lines (TIGER, routed: tools/geo_lines_st.py)
L_MTPK = GL("rich/mechanicsville_turnpike", [(37.5510, -77.4132), MECH])
L_NINE = GL("rich/nine_mile_road", [(37.5304, -77.4168), SEVENP])
L_WBRD = GL("rich/williamsburg_road", [(37.5261, -77.4097), SEVENP, BOTTOMS])
L_CCRD = GL("rich/charles_city_road", [(37.5172, -77.3883), (37.4539, -77.1986)])
L_DARBY = GL("rich/darbytown_road", [(37.5145, -77.3966), (37.4557, -77.3070)])
L_RRYR = GL("rich/rr_york_river", [(37.5269, -77.4210), FAIROAKS, SAVAGE, TUNST, WHOUSE, WPOINT])
L_BROOK = GL("ride/brook_turnpike", [(37.5528, -77.4411), YTAV, ASHL])
L_ASHHAN = GL("ride/ashland_hanover", [ASHL, HANCH])
L_STUDLEY = GL("ride/studley_road", [(37.6719, -77.3365), HAWS, OLDCH])
L_OLDCH = GL("ride/old_church_road", [MECH, OLDCH])
L_OCTUN = GL("ride/old_church_tunstall", [OLDCH, TUNST])
L_NKENT = GL("ride/new_kent_route", [TUNST, TALLEY])
L_CTHSE = GL("ride/courthouse_road", [TALLEY, PFORGE, FORGE, CCCH])
L_RIVER = GL("ride/river_road", [CCCH, (37.4300, -77.3200), (37.5261, -77.4097)])
L_RFP = GL("ride/rr_rfp", [(37.5546, -77.4417), ASHL, (37.8625, -77.4629)])
L_VC = [(37.5480, -77.4240), (37.5620, -77.4180), (37.5780, -77.4130)] + GL("ride/rr_vc", [(37.5945, -77.4081), (37.6760, -77.3960), (37.7816, -77.4076)])
L_PWB = GL("penwide/williamsburg_road", [(37.5261, -77.4097), BOTTOMS, NKENT, WBURG, YORKT])
L_YHAM = GL("penwide/yorktown_hampton", [YORKT, BETHEL, HAMPT, FTMON])
L_RRPET = GL("penwide/rr_petersburg", [(37.5300, -77.4315), PETE])
# roads + tracks that start at the edge of modern downtown: run them on into the 1862 town centre (no dead ends at Richmond)
_RC = lambda line: [RICH] + line if _d(line[0], RICH) < 0.05 else line + [RICH] if _d(line[-1], RICH) < 0.05 else line
L_MTPK, L_NINE, L_WBRD, L_CCRD, L_DARBY, L_BROOK, L_RIVER, L_PWB = map(_RC, (L_MTPK, L_NINE, L_WBRD, L_CCRD, L_DARBY, L_BROOK, L_RIVER, L_PWB))
L_RRYR, L_RFP, L_RRPET = map(_RC, (L_RRYR, L_RFP, L_RRPET)); L_VC = [RICH] + L_VC
# the Hanover CH - Studley Road link (US 301 south to the Studley Road fork; the routed Studley line starts at the fork)
L_HANSTUD = [HANCH, (37.7480, -77.3660), (37.7200, -77.3600), (37.6950, -77.3480), L_STUDLEY[0]]
# Chancellorsville
C_PIKE = [(38.3270, -77.7600)] + GL("chanc/turnpike", [(38.3223, -77.7333), WCHURCH, DOWDALL, CHANC, ZOAN, (38.2961, -77.5052)])   # W: on to Wilderness Tavern (off the map edge)
C_PLANKSW = [NEAR(C_PIKE, (38.3110, -77.6640))] + GL("chanc/plank_sw", [(38.3101, -77.6650), (38.2796, -77.7397)]) + [(38.2740, -77.7550)]   # on SW to Parker's Store (off the map edge)
C_PLANKE = GL("chanc/plank_east", [(38.3075, -77.6325), (38.2860, -77.5914)])
C_PLANKE = C_PLANKE + [(38.2880, -77.5820), NEAR(C_PIKE, (38.2910, -77.5650))]      # rejoins the Turnpike just E of Zoan Church (LOW)
C_ELYS = GL("chanc/elys_ford_road", [CHANC, BULLOCK, ELYS]) + [(38.3700, -77.6900), (38.3800, -77.6950)]   # through Ely's Ford over the Rapidan, on N (off the map edge)
C_USFORD = GL("chanc/us_ford_road", [BULLOCK, (38.3427, -77.6252)]) + [USFORD]
C_FURNACE = GL("chanc/furnace_road", [(38.2860, -77.5914), FURNACE, (38.2717, -77.6780)])
C_FURNACE = C_FURNACE + [(38.2640, -77.6950), (38.2560, -77.7100)]                  # Jackson Trail on SW to the Brock Road (off the map edge)
C_HAZEL = GL("chanc/hazel_grove_lane", [FURNACE, HAZEL, FAIRV])
C_MINE = GL("chanc/mine_road", [(38.2964, -77.6005), (38.3265, -77.5639)]) + [(38.3420, -77.5380), (38.3600, -77.5000)]   # on NE to Banks' / US Ford roads (LOW)
# Brandy Station
B_RR = GL("brandy/rr_oa", [CULP, BSTA, RAPSTA, (38.5758, -77.7576)])
B_RR = [(38.4400, -78.0500), (38.4560, -78.0150)] + B_RR                            # on SW toward Orange (off the map edge)
B_CULP = GL("brandy/culpeper_road", [CULP, BSTA, RAPSTA])
B_BEV = GL("brandy/beverly_ford_road", [BSTA, FLEET, STJAMES, (38.5374, -77.8522)]) + [BEVFORD]
B_KELLY = GL("brandy/kellys_ford_road", [BSTA, KELLY])
B_STEV = [BSTA, (38.4930, -77.8950), (38.4800, -77.8940), (38.4640, -77.8960), STEV]   # Brandy Station - Stevensburg (LOW: the routed TIGER line detours via Culpeper)
B_STCU = [CULP] + CUT(GL("brandy/stevensburg_culpeper", [CULP, STEV]), CULP, STEV)[1:-1] + [STEV]
B_STKE = [STEV, (38.4500, -77.8700), (38.4580, -77.8350), (38.4680, -77.8050), KELLY]   # Stevensburg - Kelly's Ford (LOW, Gregg's road 9 Jun)
B_WELF = [STJAMES, (38.5330, -77.8800), (38.5480, -77.8900), (38.5650, -77.8950), (38.5900, -77.9000), (38.6200, -77.9100)]   # St. James Church - Welford's Ford on the Hazel (LOW)
B_EAST = [RAPSTA, (38.5500, -77.7900), (38.5700, -77.7600), (38.6000, -77.7300), (38.6200, -77.7100)]       # on NE to Bealeton / Warrenton Junction (beside the railroad)

W2 = lambda f, p: dict(forest=f, patches=p)
_R = lambda names, box: [(n, w, box) for n, w in names]
MAPS = {
    "penwide": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True), area_min=0.4,
        nhd=["James River", "York River", "Pamunkey River", "Mattaponi River", "Chickahominy River", "Appomattox River", "Warwick River", "Poquoson River", "Back River"],
        rivers=_R([("Pamunkey River", 2.4), ("Mattaponi River", 2.0), ("Chickahominy River", 2.2), ("Appomattox River", 2.0), ("James River", 3.2)], (36.8, 38.0, -78.2, -75.8)),
        ponds=_areas("penwide", drop=NOLAKE),
        creeks=0, swamp=dict(on=["Chickahominy River"], hand=3.0, dist=1500, close=4),   # the Chickahominy swamp, as on rich (the dive lands there)
        towns={"richmond": ("Richmond", *RICH, 20, True, "W", 1737), "williamsburg": ("Williamsburg", *WBURG, 12, True, "N", 1699),
               "yorktown": ("Yorktown", *YORKT, 9, True, "S", 1691), "petersburg": ("Petersburg", *PETE, 16, True, "W", 1748),
               "west_point": ("West Point", *WPOINT, 6, False, "", 1691), "hanover_ch": ("Hanover Court House", *HANCH, 5, False, "", 1735),
               "new_kent_ch": ("New Kent Court House", *NKENT, 4, False, "", 1691)},
        roads=[("williamsburg", L_PWB), ("yorktown_hampton", L_YHAM), ("mech_turnpike", L_MTPK), ("hanover_mech", [MECH, (37.6500, -77.3650), (37.7100, -77.3600), HANCH]),
               ("brook", L_BROOK), ("ashland_hanover", L_ASHHAN), ("old_church", L_OLDCH), ("old_church_tunstall", L_OCTUN), ("new_kent", L_NKENT),
               ("courthouse", L_CTHSE), ("river", L_RIVER), ("nine_mile", L_NINE)],
        rails=[("ryr", L_RRYR, "rail"), ("rfp", L_RFP, "rail"), ("vc", L_VC, "rail"), ("rpet", L_RRPET, "rail")],
        ferries=[], relief=[], mounds=[], keep=[], w_args=W2(0.10, 12),
    ),
    "rich": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=4.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True), area_min=0.02,
        nhd=["Chickahominy River", "Beaverdam Creek", "Upham Brook", "White Oak Swamp", "Gillies Creek", "Powhite Creek", "Boatswain Creek", "Almond Creek", "Stony Run"],
        rivers=_R([("Chickahominy River", 3.4), ("Beaverdam Creek", 2.2), ("Upham Brook", 2.0), ("White Oak Swamp", 2.4), ("Gillies Creek", 1.8), ("Powhite Creek", 1.8),
                   ("Boatswain Creek", 1.8), ("Almond Creek", 1.6), ("Stony Run", 1.6)], (37.45, 37.68, -77.55, -77.15)),
        ponds=_areas("rich", drop=NOLAKE),
        creeks=0, swamp=dict(on=["Chickahominy River", "White Oak Swamp"], hand=3.0, dist=1300, close=8),
        towns={"richmond": ("Richmond", *RICH, 110, True, "E", 1737), "mechanicsville": ("Mechanicsville", *MECH, 6, False, "", 1840)},
        roads=[("mech_turnpike", L_MTPK), ("nine_mile", L_NINE), ("williamsburg", L_WBRD), ("charles_city", L_CCRD), ("darbytown", L_DARBY),
               ("old_church", L_OLDCH), ("cold_harbor", [MECH, (37.5980, -77.3550), (37.5900, -77.3300), GMILL, (37.5850, -77.2700), (37.5880, -77.2400), (37.5900, -77.2200)]),
               ("brook", L_BROOK), ("river", L_RIVER), ("new_bridge", [NEAR(L_NINE, (37.5500, -77.3350)), (37.5600, -77.3220), (37.5750, -77.3080), GMILL])],
        rails=[("ryr", L_RRYR, "rail"), ("rfp", L_RFP, "rail"), ("vc", L_VC, "rail"), ("rpet", L_RRPET, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*RICH, 1400), (*MECH, 300), (*WATT, 350), (*SEVENP, 350)], w_args=W2(0.22, 16),
    ),
    "ride": dict(
        s=1.2, ferry_scale=1.8, roads_k=1.2, label_k=1.05, meander_k=0.5, relief_ex=3.0,
        water=dict(blur=4.0, pier=3, chan=3, island=2000, lake=30000, nosea=True), area_min=0.1,
        nhd=["Chickahominy River", "Pamunkey River", "James River", "Totopotomoy Creek", "Matadequin Creek", "Black Creek", "Beaverdam Creek", "Crump Creek",
             "Upham Brook", "White Oak Swamp", "Chickahominy River", "Diascund Creek", "Herring Creek"],
        rivers=_R([("Chickahominy River", 3.0), ("Pamunkey River", 3.4), ("Totopotomoy Creek", 2.0), ("Matadequin Creek", 1.6), ("Black Creek", 1.6), ("Beaverdam Creek", 1.4),
                   ("Crump Creek", 1.4), ("Upham Brook", 1.4), ("White Oak Swamp", 1.8), ("Diascund Creek", 1.4), ("Herring Creek", 1.4)], (37.30, 37.82, -77.75, -76.65)),
        ponds=_areas("ride", drop=NOLAKE),
        creeks=0, swamp=dict(on=["Chickahominy River", "White Oak Swamp"], hand=3.0, dist=1500, close=6),
        towns={"richmond": ("Richmond", *RICH, 40, True, "W", 1737), "ashland": ("Ashland", *ASHL, 8, True, "W", 1858),
               "hanover_ch": ("Hanover Court House", *HANCH, 5, False, "", 1735), "mechanicsville": ("Mechanicsville", *MECH, 5, False, "", 1840),
               "old_church": ("Old Church", *OLDCH, 4, False, "", 1720), "talleysville": ("Talleysville", *TALLEY, 4, False, "", 1800),
               "charles_city_ch": ("Charles City Court House", *CCCH, 4, False, "", 1730), "new_kent_ch": ("New Kent Court House", *NKENT, 4, False, "", 1691),
               "white_house": ("White House", *WHOUSE, 4, False, "", 1700)},
        roads=[("brook", L_BROOK), ("ashland_hanover", L_ASHHAN), ("hanover_studley", L_HANSTUD), ("studley", L_STUDLEY), ("old_church", L_OLDCH),
               ("old_church_tunstall", L_OCTUN), ("new_kent", L_NKENT), ("courthouse", L_CTHSE), ("river", L_RIVER), ("mech_turnpike", L_MTPK),
               ("hanover_mech", [MECH, (37.6500, -77.3650), (37.7100, -77.3600), HANCH]), ("nine_mile", L_NINE), ("williamsburg", L_PWB),
               ("white_house", [L_NKENT[0], (37.5900, -77.0700), (37.5800, -77.0450), WHOUSE])],
        rails=[("ryr", L_RRYR, "rail"), ("rfp", L_RFP, "rail"), ("vc", L_VC, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*RICH, 1500), (*OLDCH, 300), (*HANCH, 300), (*TUNST, 300), (*WHOUSE, 500)], w_args=W2(0.22, 14),
    ),
    "chanc": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=6.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Rappahannock River", "Rapidan River", "Wilderness Run"],   # Hunting Run / Motts Run / Lewis Run dropped: their TIGER lines trace the modern reservoirs
        rivers=_R([("Rappahannock River", 7.0), ("Rapidan River", 5.5), ("Wilderness Run", 2.0)], (38.22, 38.42, -77.80, -77.45)),
        ponds=_areas("chanc", only=("Rappahannock", "Rapidan")), area_min=0.02,
        creeks=0, swamp=None,
        towns={"chancellorsville": ("Chancellorsville", *CHANC, 6, False, "", 1816), "wilderness_church": ("Wilderness Church", *WCHURCH, 4, False, "", 1853),
               "dowdall": ("Dowdall's Tavern", *DOWDALL, 4, False, "", 1820), "fairview": ("Fairview", *FAIRV, 4, False, "", 1830), "bullock": ("Bullock house", *BULLOCK, 4, False, "", 1830),
               "hazel_grove": ("Hazel Grove", *HAZEL, 4, False, "", 1830), "furnace": ("Catharine Furnace", *FURNACE, 5, False, "", 1837)},
        roads=[("turnpike", C_PIKE), ("plank_sw", C_PLANKSW), ("plank_east", C_PLANKE), ("elys", C_ELYS), ("usford", C_USFORD), ("furnace", C_FURNACE),
               ("hazel", C_HAZEL), ("mine", C_MINE)],
        rails=[], ferries=[], relief=[], mounds=[],
        keep=[(*CHANC, 450), (*FAIRV, 380), (*HAZEL, 420), (*WCHURCH, 380), (*DOWDALL, 350), (*BULLOCK, 260), (*FURNACE, 220), (38.3120, -77.6800, 300)],   # the clearings (Talley / Hawkins farms W of the church)
        w_args=W2(0.90, 8),
    ),
    "brandy": dict(
        s=1.6, ferry_scale=2.2, label_k=1.0, relief_ex=3.0,
        water=dict(blur=5.0, pier=4, chan=4, island=3000, lake=40000, nosea=True),
        nhd=["Rappahannock River", "Hazel River", "Mountain Run", "Muddy Run", "Flat Run", "Jonas Run", "Ruffans Run", "Marsh Run", "Elkrun Creek"],
        rivers=_R([("Rappahannock River", 6.0), ("Hazel River", 4.2), ("Mountain Run", 2.6), ("Muddy Run", 1.8), ("Flat Run", 1.6), ("Jonas Run", 1.6), ("Ruffans Run", 1.4),
                   ("Marsh Run", 1.6)], (38.36, 38.66, -78.20, -77.55)),
        ponds=_areas("brandy", only=("Rappahannock", "Rapidan", "Hazel")), area_min=0.02,
        creeks=0, swamp=None,
        towns={"culpeper": ("Culpeper", *CULP, 18, True, "S", 1759), "brandy_station": ("Brandy Station", *BSTA, 7, False, "", 1854),
               "stevensburg": ("Stevensburg", *STEV, 6, False, "", 1782), "rapsta": ("Rappahannock Station", *RAPSTA, 5, False, "", 1853),
               "st_james": ("St. James Church", *STJAMES, 4, False, "", 1840), "fleetwood": ("Fleetwood", *FLEET, 4, False, "", 1840)},
        roads=[("culpeper", B_CULP), ("beverly", B_BEV), ("kelly", B_KELLY), ("stevensburg", B_STEV), ("stev_culp", B_STCU), ("stev_kelly", B_STKE),
               ("welford", B_WELF), ("east", B_EAST)],
        rails=[("oa", B_RR, "rail")],
        ferries=[], relief=[], mounds=[], keep=[(*BSTA, 400), (*FLEET, 600), (*STJAMES, 500), (*CULP, 800), (*STEV, 300)], w_args=W2(0.12, 14),
    ),
}
# ---------------------------------------------------------------- overview (east z8)
DC = G("east/washington", (38.8951, -77.0364)); FXB = G("east/fredericksburg", (38.3032, -77.4605)); ROCKV = G("east/rockville", (39.0840, -77.1528))
HANPA = G("east/hanover_pa", (39.8005, -76.9833)); CARL = G("east/carlisle", (40.2015, -77.1889)); GBURG = G("east/gettysburg", (39.8308, -77.2313))
HARR = G("east/harrisburg", (40.2663, -76.8861)); BALT = G("east/baltimore", (39.2904, -76.6122)); ALEX = G("east/alexandria", (38.8048, -77.0469))
MJCT = G("east/manassas_junction", (38.7509, -77.4753)); GORD = G("east/gordonsville", (38.1368, -78.1894)); HJCT = G("east/hanover_junction", (37.8601, -77.4641))
FRED = G("east/frederick", (39.4143, -77.4105)); CHAMB = G("east/chambersburg", (39.9376, -77.6611)); YORKPA = G("east/york_pa", (39.9625, -76.7277))
LEES = G("east/leesburg", (39.1157, -77.5636)); WINCH = G("east/winchester", (39.1852, -78.1652)); HAGER = G("east/hagerstown", (39.6418, -77.7200))
WESTM = G("east/westminster", (39.5754, -76.9958)); DOVER = G("east/dover_pa", (40.0018, -76.8502))
X_DCRICH = [ALEX, (38.6000, -77.3000), FXB, (38.0500, -77.4300), HJCT, ASHL, RICH]
X_PIKE = [RICH, WBURG, YORKT, HAMPT, FTMON]
X_CULP = [DC, ALEX, (38.8000, -77.2500), MJCT, (38.6500, -77.6500), RAPSTA, CULP, (38.3000, -78.0800), GORD, (38.0293, -78.4767)]
X_FXCU = [FXB, CHANC, (38.4000, -77.8000), CULP]
X_GBDC = [GBURG, (39.6000, -77.3000), FRED, ROCKV, DC]
X_ROCKH = [ROCKV, (39.3500, -77.0000), WESTM, HANPA, DOVER, CARL]   # Stuart's ride Jun-Jul 1863 (Rockville - Westminster - Hanover - Dover - Carlisle)
X_HARR = [CARL, HARR, YORKPA, HANPA]
X_BALTDC = [BALT, (39.0500, -76.8500), DC]
X_WINCH = [WINCH, LEES, DC]
X_VALLEY = [HARR, CARL, CHAMB, HAGER, WINCH, (38.6000, -78.6000), (38.1496, -79.0726)]   # to Staunton
X_CHAMB = [CHAMB, GBURG, HANPA, YORKPA, (40.0000, -76.5000), (40.0379, -76.3055)]   # to Lancaster
X_RR_OA = [ALEX, MJCT, (38.6000, -77.7300), RAPSTA, BSTA, CULP, (38.3000, -78.0800), GORD]
X_RR_RFP = [(38.7700, -77.1000), (38.6000, -77.3000), FXB, (38.0500, -77.4500), HJCT, ASHL, RICH]
X_RR_VC = [RICH, (37.7000, -77.4000), HJCT, (37.9500, -77.8000), GORD, (38.0293, -78.4767)]
X_RR_RYR = [RICH, TUNST, WHOUSE, WPOINT]
X_RR_BO = [BALT, (39.3000, -76.9000), (39.3800, -77.2600), FRED, (39.3200, -77.7300), (39.4600, -77.9600), (39.6500, -78.7600)]
X_RR_NC = [BALT, (39.6000, -76.6700), YORKPA, HARR]
MAPS["east"] = dict(
    s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3,
    water=dict(blur=2.0, pier=1, chan=2, island=800, lake=8000),
    nhd=["Potomac River", "James River", "Rappahannock River", "Rapidan River", "Shenandoah River", "North Fork Shenandoah River", "South Fork Shenandoah River",
         "Susquehanna River", "Juniata River", "Pamunkey River", "Mattaponi River", "York River", "Appomattox River", "Monocacy River", "Patuxent River", "North Anna River"],
    rivers=[(r, w, (34.0, 43.0, -86.0, -69.0)) for r, w in (("Potomac River", 3.0), ("James River", 3.0), ("Rappahannock River", 2.2), ("Rapidan River", 1.5),
            ("Shenandoah River", 2.0), ("North Fork Shenandoah River", 1.6), ("South Fork Shenandoah River", 1.6), ("Susquehanna River", 3.2), ("Juniata River", 1.8),
            ("Pamunkey River", 1.6), ("Mattaponi River", 1.5), ("York River", 3.0), ("Appomattox River", 1.8), ("Monocacy River", 1.5), ("Patuxent River", 1.6), ("North Anna River", 1.4))],
    creeks=0, swamp=None,
    towns={"washington": ("Washington", *DC, 16, True, "N", 1790), "richmond": ("Richmond", *RICH, 14, True, "E", 1737), "baltimore": ("Baltimore", *BALT, 12, False, "", 1729),
           "fredericksburg": ("Fredericksburg", *FXB, 6, False, "", 1728), "harrisburg": ("Harrisburg", *HARR, 8, True, "E", 1791), "gettysburg": ("Gettysburg", *GBURG, 5, False, "", 1786),
           "culpeper": ("Culpeper", *CULP, 4, False, "", 1759), "frederick": ("Frederick", *FRED, 5, False, "", 1745), "petersburg": ("Petersburg", *PETE, 6, False, "", 1748),
           "winchester": ("Winchester", *WINCH, 5, False, "", 1744), "carlisle": ("Carlisle", *CARL, 4, False, "", 1751), "hanover_pa": ("Hanover", *HANPA, 4, False, "", 1763),
           "york_pa": ("York", *YORKPA, 5, False, "", 1741), "alexandria": ("Alexandria", *ALEX, 4, False, "", 1749), "rockville": ("Rockville", *ROCKV, 3, False, "", 1801),
           "chambersburg": ("Chambersburg", *CHAMB, 4, False, "", 1764), "hagerstown": ("Hagerstown", *HAGER, 4, False, "", 1762), "williamsburg": ("Williamsburg", *WBURG, 4, False, "", 1699),
           "staunton": ("Staunton", 38.1496, -79.0726, 4, False, "", 1747), "charlottesville": ("Charlottesville", 38.0293, -78.4767, 4, False, "", 1762),
           "lancaster": ("Lancaster", 40.0379, -76.3055, 4, False, "", 1730)},
    roads=[("dcrich", X_DCRICH), ("pike", X_PIKE), ("culpeper", X_CULP), ("fxcu", X_FXCU), ("gbdc", X_GBDC), ("rockh", X_ROCKH), ("harr", X_HARR), ("baltdc", X_BALTDC),
           ("winch", X_WINCH), ("valley", X_VALLEY), ("chamb", X_CHAMB)],
    rails=[("oa", X_RR_OA, "rail"), ("rfp", X_RR_RFP, "rail"), ("vc", X_RR_VC, "rail"), ("ryr", X_RR_RYR, "rail"), ("bo", X_RR_BO, "rail"), ("nc", X_RR_NC, "rail"),
           ("rpet", [RICH, PETE], "rail")],
    ferries=[], relief=[], mounds=[], keep=[], w_args=W2(0.08, 10),
)

PLACES = {
    # the Peninsula 1862 (penwide)
    "richmond": RICH, "fort_monroe": FTMON, "yorktown": YORKT, "williamsburg": WBURG, "hanover_ch": HANCH, "white_house": WHOUSE, "west_point": WPOINT,
    "hampton": HAMPT, "new_kent_ch": NKENT, "malvern_hill": MALV, "harrisons_landing": HARLAND, "gloucester_point": GLOUP, "petersburg": PETE, "jamestown": JTOWN,
    "big_bethel": BETHEL,
    # Richmond / the Chickahominy (rich)
    "mechanicsville": MECH, "beaver_dam_creek": BDAM, "ellersons_mill": ELLER, "seven_pines": SEVENP, "fair_oaks": FAIROAKS, "savage_station": SAVAGE,
    "watt_house": WATT, "gaines_mill": GMILL, "dabbs_farm": DABBS, "bottoms_bridge": BOTTOMS, "mechanicsville_bridge": MECHBR,
    # the Ride around McClellan 12-15 Jun 1862 + Yellow Tavern 1864 (ride)
    "yellow_tavern": YTAV, "ashland": ASHL, "kilbys_station": KILBY, "hawes_shop": HAWS, "old_church": OLDCH, "linneys_corner": LINNEY,
    "garlicks_landing": GARLICK, "tunstalls_station": TUNST, "talleysville": TALLEY, "providence_forge": PFORGE, "forge_bridge": FORGE,
    "sycamore_springs": G("ride/sycamore_springs", (37.4200, -77.0700)), "charles_city_ch": CCCH, "totopotomoy_crossing": G("ride/totopotomoy_crossing", (37.6650, -77.2900)),
    "hanover_junction": HJCT,
    # Chancellorsville 1-3 May 1863 (chanc)
    "chancellorsville": CHANC, "fairview": FAIRV, "hazel_grove": HAZEL, "wilderness_church": WCHURCH, "dowdalls_tavern": DOWDALL, "catharine_furnace": FURNACE,
    "zoan_church": ZOAN, "bullock_house": BULLOCK, "elys_ford": ELYS, "us_ford": USFORD, "jackson_flank_line": G("chanc/jackson_flank_line", (38.3158, -77.6822)),
    "jackson_wounded": G("chanc/jackson_wounded", (38.3107, -77.6499)), "mclaws_line": G("chanc/mclaws_line", (38.2983, -77.6182)),
    "slocum_line": G("chanc/slocum_line", (38.3038, -77.6395)), "first_day_site": G("chanc/first_day_site", (38.2985, -77.6053)),
    # Brandy Station 9 Jun 1863 (brandy)
    "brandy_station": BSTA, "fleetwood_hill": FLEET, "st_james_church": STJAMES, "beverlys_ford": BEVFORD, "kellys_ford": KELLY, "rappahannock_station": RAPSTA,
    "stevensburg": STEV, "culpeper": CULP, "yew_ridge": G("brandy/yew_ridge", (38.5400, -77.8720)), "buford_knoll": G("brandy/buford_knoll", (38.5315, -77.8582)),
    "graffiti_house": G("brandy/graffiti_house", (38.5025, -77.8907)), "hansbrough_ridge": G("brandy/hansbrough_ridge", (38.4550, -77.8800)),
    "rr_bridge_rappahannock": G("brandy/rr_bridge", (38.5307, -77.8136)),
    # overview (east)
    "washington": DC, "fredericksburg": FXB, "rockville": ROCKV, "hanover_pa": HANPA, "carlisle": CARL, "gettysburg": GBURG, "harrisburg": HARR,
    "baltimore": BALT, "alexandria": ALEX, "manassas_junction": MJCT, "gordonsville": GORD, "frederick": FRED, "chambersburg": CHAMB, "york_pa": YORKPA,
    "leesburg": LEES, "winchester": WINCH, "hagerstown": HAGER, "westminster": WESTM, "dover_pa": DOVER,
    "salem_depot": G("east/salem_depot", (38.8630, -77.8590)), "catletts_station": G("east/catletts_station", (38.6475, -77.6110)),
    "sharpsburg": G("east/sharpsburg", (39.4579, -77.7486)), "harpers_ferry": G("east/harpers_ferry", (39.3254, -77.7389)),
    "williamsport": G("east/williamsport", (39.6007, -77.8205)),
    "chancellorsville_e": CHANC, "brandy_station_e": BSTA, "yellow_tavern_e": YTAV, "fort_monroe_e": FTMON,
}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
