"""Battle 29 "Geronimo was never caught: so why did he die a prisoner?" map kit (Marion places.py format; copy of the Little Bighorn #27 kit):
every baked place, river and relief area, in lat/lon. Six slots (2880 x 1620 map px; tools/map_slots.py writes Marion's slot files):
  border     z9  lowcountry  NEW (dive start): the 1886 hunt borderland, SE Arizona + NE Sonora (+ NW Chihuahua): Fort Bowie .. Skeleton Canyon ..
                             the border (dashed) .. Embudos .. Fronteras .. the Bavispe bend / Sierra de Teras .. Bavispe .. the Sierra Madre
  skel       z12 santee      NEW (dive landing, 8x inside border): Skeleton Canyon in the Peloncillo Mountains, the surrender bluff, San Simon valley
  apacheria  z7  blackriver  NEW: the whole theatre 1851-1886 (AZ / NM / Sonora / Chihuahua)
  usa        z6  blackmingo  NEW: the trains east and the 23 years (Arizona .. Texas .. Florida .. Alabama .. Pennsylvania .. Oklahoma)
  gulf       z9  congaree    NEW: Pensacola / Fort Pickens .. Mobile Bay .. Mount Vernon Barracks
  sill       z12 edisto      NEW: Fort Sill, Medicine Bluff + Cache Creeks, the Apache cemetery, the Wichita Mountains
Sources: research/GEO.json (bd/ ap/ us/ gf/ fs/ points + lines, each with src + acc_m). Rivers: NHD flowlines by GNIS name (kit/fetch_rivers.py; US side)
+ Natural Earth 10m (kit/fetch_rivers_ne.py: Mexico (Bavispe, Yaqui, Agua Prieta, Batepito, Casas Grandes, Sonora ...) and the z6/z7 maps).
1886-1909: NO roads, NO modern towns (no Douglas 1901, no Agua Prieta 1899, no Lawton grid 1901), NO reservoirs (Roosevelt, San Carlos, Elephant Butte,
Lawtonka, Elmer Thomas, Ellsworth, Angostura ... are land: the land mask is elevation > 0.5 m and NHD artificial paths give the old channel), NO baked
names at all: every town (painted, unlabelled), fort, agency and battlefield is a PLACE (live label). The Southern Pacific (1880-81) is baked as a thin
rail on border + apacheria. The 1853/54 US - Mexico boundary = tools/draw_border_ge.py (faint dashed line). Woods: the locked woods style ONLY inside
`woods` polygons = the pine/oak high country from the DEM (kit/data/woods_<map>.json, tools/woods_ge.py); none in the desert basins. Painted relief
= tools/relief_ge.py (real DEM ground, relief_lb.py method) on border / skel / apacheria / sill.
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
    f = _os.path.join(_D, "ne_lakes.json")
    if not _os.path.exists(f): return []
    return [[tuple(p) for p in ring] for nm, rings in _json.load(open(f)).items() if nm in names for ring in rings]
def _woods(m):
    """the high-country woods polygons from the DEM (tools/woods_ge.py -> kit/data/woods_<map>.json)"""
    f = _os.path.join(_D, f"woods_{m}.json")
    return [[tuple(p) for p in ring] for ring in _json.load(open(f))] if _os.path.exists(f) else []

# ---------------------------------------------------------------- the 1886 borderland (border z9, skel z12)
SURR = G("bd/skeleton_canyon_surrender", (31.59972, -109.07333)); SKELC = G("bd/skeleton_canyon", (31.59, -109.0361)); MONUM = G("bd/surrender_monument", (31.6958, -109.1289))
GUADC = G("bd/guadalupe_canyon", (31.38, -108.99)); SANSIMV = G("bd/san_simon_valley", (31.80, -109.17)); EMBUD = G("bd/canyon_embudos", (31.07, -109.22))
CUCHU = G("bd/cuchuverachi", (31.124, -109.296)); SBRANCH = G("bd/san_bernardino_ranch", (31.334, -109.268)); FTBOWIE = G("bd/fort_bowie", (32.146, -109.436))
APASS = G("bd/apache_pass", (32.153, -109.452)); FTHUA = G("bd/fort_huachuca", (31.553, -110.346)); FRONT = G("bd/fronteras", (30.898, -109.564))
BAVISPE = G("bd/bavispe", (30.48, -108.94)); TOMB = G("bd/tombstone", (31.713, -110.068)); BISBEE = G("bd/bisbee", (31.448, -109.928))
BOWIEST = G("bd/bowie_station", (32.32, -109.49)); TERAS = G("bd/sierra_de_teras", (30.7667, -109.0833)); BAVBEND = G("bd/bavispe_bend", (30.827, -109.222))
GATEW = G("bd/gatewood_meeting", (30.86, -109.17)); CHIRI = G("bd/chiricahua_mountains", (31.846, -109.291)); STRONG = G("bd/cochise_stronghold", (31.923, -109.970))
DRAG = G("bd/dragoon_mountains", (31.87, -110.02)); PELON = G("bd/peloncillo_mountains", (31.70, -109.03)); SMADRE = G("bd/sierra_madre", (30.15, -108.55))
TUCSON = G("bd/tucson", (32.2217, -110.9265)); JANOS = G("bd/janos", (30.888, -108.193)); ELPASO = G("bd/el_paso", (31.759, -106.487))
DEMING = G("bd/deming", (32.269, -107.758)); LORDS = G("bd/lordsburg", (32.35, -108.709)); WILLCOX = G("bd/willcox", (32.253, -109.832))
BENSON = G("bd/benson", (31.968, -110.294)); SILVER = G("bd/silver_city", (32.77, -108.28))
BORDER = GL("us_mexico_border", [(31.7833, -106.5283), (31.7833, -108.2083), (31.3333, -108.2083), (31.3333, -111.0747), (32.4875, -114.8126)])
SP_RR = GL("sp_railroad", [])

# ---------------------------------------------------------------- the theatre (apacheria z7)
SCARLOS = G("ap/san_carlos_agency", (33.18, -110.50)); FTAPACHE = G("ap/fort_apache", (33.79, -109.99)); TURKEY = G("ap/turkey_creek", (33.73, -109.85))
CASAS = G("ap/casas_grandes", (30.37, -107.95)); MESCAL = G("ap/mescalero", (33.16, -105.77)); OJOC = G("ap/ojo_caliente", (33.58, -107.60))
STARITA = G("ap/santa_rita", (32.80, -108.07)); MOGRIM = G("ap/mogollon_rim", (34.30, -110.90)); PHOENIX = G("ap/phoenix", (33.448, -112.074))

# ---------------------------------------------------------------- the trains east (usa z6) + the Gulf (gulf z9)
SANANT = G("us/san_antonio", (29.4241, -98.4936)); FTSAM = G("us/fort_sam_houston", (29.4586, -98.44)); PENSA = G("us/pensacola", (30.4213, -87.2169))
FTPICK = G("us/fort_pickens", (30.327, -87.29)); STAUG = G("us/st_augustine", (29.8979, -81.3115)); MTVERN = G("us/mount_vernon_barracks", (31.09, -88.01))
MOBILE = G("us/mobile", (30.6954, -88.0399)); CARLISLE = G("us/carlisle", (40.2015, -77.1889)); WASH = G("us/washington", (38.8951, -77.0364))
FTSILL = G("us/fort_sill", (34.656, -98.40)); LAWTON = G("us/lawton", (34.6036, -98.3959)); OMAHA = G("us/omaha", (41.2565, -95.9345))
STLOUIS = G("us/st_louis", (38.627, -90.1994)); BUFFALO = G("us/buffalo", (42.8864, -78.8784))
PBAY = G("gf/pensacola_bay", (30.40, -87.15)); MBAY = G("gf/mobile_bay", (30.45, -87.98)); FTBARR = G("gf/fort_barrancas", (30.348, -87.296))

# ---------------------------------------------------------------- Fort Sill (sill z12)
GRAVE = G("fs/geronimo_grave", (34.6968, -98.3704)); CHIHC = G("fs/chihuahua_cemetery", (34.6958, -98.3683)); MEDBL = G("fs/medicine_bluffs", (34.672, -98.414))
GVILL = G("fs/geronimo_village", (34.715, -98.355)); AVILL = G("fs/apache_villages", (34.72, -98.38)); MTSCOTT = G("fs/mount_scott", (34.7467, -98.532))
WICHITA = G("fs/wichita_mountains", (34.76, -98.68))

EAST_WOODS = [(49.0, -95.5), (46.5, -95.5), (44.5, -94.0), (41.5, -92.5), (39.0, -94.5), (36.5, -95.5), (33.5, -96.2), (30.0, -96.0), (29.0, -94.0), (30.0, -89.0),
              (30.0, -82.0), (25.5, -80.5), (30.5, -81.3), (35.0, -76.2), (38.5, -75.0), (41.0, -72.0), (43.5, -70.0), (45.0, -66.9), (47.5, -68.5), (47.5, -78.0), (49.0, -85.0)]
LAKES_US = ("Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario", "Great Salt Lake", "Lake Champlain", "Lake Winnebago", "Lake St. Clair",
            "Lake Okeechobee", "Lake Pontchartrain", "Lake Borgne", "Lake Maurepas", "Lake Nipigon", "Lake of the Woods", "Lake Simcoe", "Lake Nipissing")
SB = (34.3, 35.1, -99.2, -97.8)   # sill keep box
BX = (25.0, 36.0, -116.0, -100.0)   # keep box for the Southwest NE rivers on the small maps

MAPS = {
    "border": dict(
        s=1.0, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=12.0, tie=150,
        water=dict(blur=2.5, pier=2, chan=2, island=1200, lake=12000, nosea=True),
        nhd=["San Pedro River", "Gila River", "Santa Cruz River", "San Simon River", "Whitewater Draw", "Babocomari River", "Aravaipa Creek", "Rio Grande",
             "Mimbres River", "San Bernardino River", "Black Draw", "Sonoita Creek", "Rillito River", "Pantano Wash", "Turkey Creek", "Cave Creek", "Rucker Canyon",
             "Animas Creek", "Gila River"],
        rivers=[("Gila River", 2.4, (32.5, 33.5, -113.5, -105.0)), ("San Pedro River", 2.0, (31.33, 33.0, -110.9, -109.9)), ("Santa Cruz River", 1.6, (31.33, 33.0, -111.8, -110.5)),
                ("Rio Grande", 2.4, (29.0, 33.5, -107.6, -104.5)), ("San Simon River", 1.2, (31.9, 33.0, -109.6, -108.9)), ("Whitewater Draw", 1.2, (31.33, 31.8, -109.9, -109.4)),
                ("Babocomari River", 1.1, (31.45, 31.75, -110.7, -110.1)), ("Aravaipa Creek", 1.1, (32.6, 33.0, -110.9, -110.2)), ("Mimbres River", 1.1, (32.0, 33.2, -108.1, -107.6)),
                ("Black Draw", 1.0, (31.33, 31.7, -109.35, -109.15)), ("San Bernardino River", 1.0, (31.33, 31.6, -109.4, -109.1)), ("Sonoita Creek", 1.0, (31.33, 31.7, -111.1, -110.6)),
                ("Rillito River", 1.0, (32.2, 32.4, -111.1, -110.8)), ("Animas Creek", 1.0, (31.5, 32.2, -108.95, -108.6)),
                # Mexico (Sonora side): the Bavispe / Yaqui / Fronteras / Agua Prieta / San Bernardino / Sonora drainage traced from the bake's DEM (tools/rivers_dem_ge.py
                # border 1200 6000: >= 1200 km2 drainage) - truer courses than Natural Earth 10m at z9; NE keys stay in the json for the carved names only
                ("DEM o3", 2.2, (28.5, 31.334, -111.2, -108.15)), ("DEM o2", 1.3, (28.5, 31.334, -111.2, -108.15)),
                # + the US-side draws NHD does not name at this scale (Whitewater Draw, Black Draw / San Bernardino), so the Mexican rivers don't start AT the line
                ("DEM o3", 2.2, (31.30, 31.85, -109.95, -109.02)), ("DEM o2", 1.3, (31.30, 31.85, -109.95, -109.02)),
                ("NE Casas Grandes", 1.6, (29.5, 31.34, -108.15, -107.0)), ("NE Santa María", 1.3, (29.0, 31.34, -108.15, -106.5)),
                ("NE Rio Grande", 2.4, (29.0, 31.8, -107.0, -104.5))],
        creeks=0, swamp=None,
        towns={"tucson": ("Tucson", *TUCSON, 6, False, "", 1775), "tombstone": ("Tombstone", *TOMB, 4, False, "", 1879), "bisbee": ("Bisbee", *BISBEE, 3, False, "", 1880),
               "fronteras": ("Fronteras", *FRONT, 3, False, "", 1692), "bavispe": ("Bavispe", *BAVISPE, 3, False, "", 1645), "janos": ("Janos", *JANOS, 3, False, "", 1686),
               "silver_city": ("Silver City", *SILVER, 3, False, "", 1870), "deming": ("Deming", *DEMING, 3, False, "", 1881), "el_paso": ("El Paso", *ELPASO, 4, False, "", 1827)},
        roads=[], rails=[("sp", SP_RR, "rail")], ferries=[], relief=[], mounds=[], keep=[(*SURR, 3000), (*FTBOWIE, 3000), (*SBRANCH, 2500)],
        woods=_woods("border"), w_args=W2(0.30, 6),
    ),
    "skel": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True),
        # NHD names none of the draws here (Skeleton Canyon, Black Draw, Guadalupe Canyon have no GNIS flowline): the washes are traced from the bake's
        # own DEM (tools/rivers_dem_ge.py -> rivers_skel.json "DEM o2" / "DEM o3"; dry washes, drawn thin)
        nhd=[],
        rivers=[("DEM o3", 1.5, (31.0, 32.2, -109.8, -108.4)), ("DEM o2", 1.0, (31.0, 32.2, -109.8, -108.4))],
        creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=[(*SURR, 1500), (*SKELC, 1200)],
        woods=_woods("skel"), w_args=W2(0.12, 6),
    ),
    "apacheria": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=40.0, tie=120,
        water=dict(blur=2.0, pier=1, chan=2, island=600, lake=10**8),   # the Pacific + the Gulf of California are in frame (sea kept); lake=huge: the dry Salton Sink + Death Valley (below sea level) stay land
        nhd=[],
        rivers=[("NE Gila", 2.2, BX), ("NE Salt", 1.7, BX), ("NE Verde", 1.4, BX), ("NE San Pedro", 1.4, BX), ("NE Santa Cruz", 1.2, BX), ("NE San Simon", 1.0, BX),
                ("NE Bavispe", 1.7, BX), ("NE Yaqui", 2.2, BX), ("NE Aros", 1.6, BX), ("NE Agua Prieta", 1.1, BX), ("NE Casas Grandes", 1.4, BX), ("NE Sonora", 1.4, BX),
                ("NE Rio Grande", 2.4, (25.0, 38.0, -109.0, -97.0)), ("NE Colorado", 2.4, (30.0, 38.0, -116.0, -108.0)), ("NE Little Colorado", 1.4, BX), ("NE Pecos", 1.6, (28.0, 36.0, -106.0, -100.0)),
                ("NE Conchos", 1.6, (26.0, 30.5, -108.0, -103.0)), ("NE Mayo", 1.3, BX), ("NE Magdalena", 1.1, BX), ("NE Santa María", 1.1, BX), ("NE Papigochi", 1.2, BX),
                ("NE Bill Williams", 1.1, BX), ("NE Puerco", 1.0, BX), ("NE Black", 1.2, (33.3, 34.0, -110.6, -109.3))],
        creeks=0, swamp=None, ponds=_ne_lakes(("Laguna de Guzmán",)),   # no Salton Sea: it formed in 1905 (1886 = the dry Salton Sink)
        towns={"tucson": ("Tucson", *TUCSON, 5, False, "", 1775), "el_paso": ("El Paso", *ELPASO, 5, False, "", 1827), "tombstone": ("Tombstone", *TOMB, 3, False, "", 1879),
               "phoenix": ("Phoenix", *PHOENIX, 3, False, "", 1868), "silver_city": ("Silver City", *SILVER, 3, False, "", 1870)},
        roads=[], rails=[("sp", SP_RR, "rail")], ferries=[], relief=[], mounds=[], keep=[], woods=_woods("apacheria"), w_args=W2(0.30, 6),
    ),
    "usa": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=1.6, tie=100,
        water=dict(blur=2.0, pier=1, chan=2, island=600, lake=6000),
        nhd=[],
        rivers=[("NE Missouri", 2.4, (36.0, 50.0, -115.0, -89.0)), ("NE Mississippi", 2.6, (28.0, 48.0, -96.0, -88.0)), ("NE Ohio", 2.2, (36.5, 41.0, -89.5, -79.5)),
                ("NE Rio Grande", 2.2, (25.0, 38.0, -108.0, -97.0)), ("NE Red", 1.8, (30.5, 35.0, -103.0, -91.5)), ("NE Arkansas", 1.8, (33.5, 39.0, -106.0, -91.0)),
                ("NE Colorado", 2.0, (30.0, 40.0, -116.0, -105.0)), ("NE Gila", 1.6, BX), ("NE Pecos", 1.5, (28.0, 36.0, -106.0, -100.0)), ("NE Brazos", 1.5, (28.5, 34.0, -102.0, -95.0)),
                ("NE Canadian", 1.5, (34.5, 37.0, -105.0, -95.0)), ("NE Tennessee", 1.5, (34.5, 37.2, -88.5, -83.5)), ("NE Alabama", 1.5, (31.0, 33.0, -88.0, -86.0)),
                ("NE Tombigbee", 1.5, (31.0, 34.0, -89.0, -87.5)), ("NE Potomac", 1.5, (38.0, 39.8, -78.5, -76.2)), ("NE Susquehanna", 1.5, (39.5, 42.5, -77.5, -75.5)),
                ("NE Hudson", 1.5, (40.6, 43.5, -74.5, -73.5)), ("NE Platte", 1.5, (40.5, 41.6, -101.0, -95.8)), ("NE Illinois", 1.3, (38.9, 41.6, -90.5, -88.0)),
                ("NE Yaqui", 1.6, BX), ("NE Conchos", 1.4, (26.0, 30.5, -108.0, -103.0)), ("NE Chattahoochee", 1.3, (30.5, 34.5, -86.0, -83.5)), ("NE Savannah", 1.3, (32.0, 34.5, -83.5, -80.8)),
                ("NE St. Johns", 1.3, (28.0, 30.5, -82.0, -80.5))],
        creeks=0, swamp=None, ponds=_ne_lakes(LAKES_US),
        towns={"san_antonio": ("San Antonio", *SANANT, 6, False, "", 1718), "pensacola": ("Pensacola", *PENSA, 5, False, "", 1698), "mobile": ("Mobile", *MOBILE, 5, False, "", 1702),
               "st_augustine": ("St. Augustine", *STAUG, 4, False, "", 1565), "washington": ("Washington", *WASH, 7, False, "", 1790), "st_louis": ("St. Louis", *STLOUIS, 7, False, "", 1764),
               "omaha": ("Omaha", *OMAHA, 5, False, "", 1854), "buffalo": ("Buffalo", *BUFFALO, 5, False, "", 1801), "el_paso": ("El Paso", *ELPASO, 4, False, "", 1827),
               "tucson": ("Tucson", *TUCSON, 4, False, "", 1775), "carlisle": ("Carlisle", *CARLISLE, 3, False, "", 1751)},
        roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=[], woods=[EAST_WOODS], w_args=W2(0.30, 6),
    ),
    "gulf": dict(
        s=1.0, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=12.0, tie=150,
        water=dict(blur=0.7, pier=0, chan=2, island=60, lake=6000),   # land.png rebuilt from the HD DEM (tools/gulf_land_ge.py): blur/pier small so Santa Rosa Island (Fort Pickens) survives
        nhd=["Mobile River", "Tensaw River", "Tombigbee River", "Alabama River", "Escambia River", "Conecuh River", "Blackwater River", "Yellow River", "Perdido River",
             "Fish River", "Pascagoula River", "Escatawpa River", "Shoal River", "Choctawhatchee River", "Styx River", "Dog River", "Chickasaw Creek", "Leaf River", "Chickasawhay River"],
        rivers=[("Mobile River", 2.6, (30.6, 31.3, -88.2, -87.8)), ("Tensaw River", 2.0, (30.6, 31.3, -88.1, -87.7)), ("Tombigbee River", 2.4, (31.0, 33.0, -88.6, -87.6)),
                ("Alabama River", 2.4, (31.0, 33.0, -88.0, -86.0)), ("Escambia River", 2.0, (30.4, 31.1, -87.5, -87.1)), ("Conecuh River", 1.8, (30.9, 32.0, -87.4, -85.5)),
                ("Blackwater River", 1.5, (30.5, 31.1, -87.1, -86.6)), ("Yellow River", 1.6, (30.4, 31.2, -87.0, -86.0)), ("Perdido River", 1.5, (30.3, 31.0, -87.6, -87.3)),
                ("Fish River", 1.2, (30.3, 30.8, -87.9, -87.7)), ("Pascagoula River", 2.0, (30.3, 31.3, -88.9, -88.4)), ("Escatawpa River", 1.4, (30.4, 31.2, -88.6, -88.3)),
                ("Shoal River", 1.2, (30.6, 31.0, -86.8, -86.3)), ("Choctawhatchee River", 2.0, (30.3, 31.3, -86.3, -85.5)), ("Styx River", 1.1, (30.4, 30.8, -87.6, -87.4)),
                ("Leaf River", 1.4, (30.8, 31.8, -89.4, -88.7)), ("Chickasawhay River", 1.4, (30.8, 32.0, -88.9, -88.4))],
        creeks=0, swamp=None,
        towns={"pensacola": ("Pensacola", *PENSA, 6, False, "", 1698), "mobile": ("Mobile", *MOBILE, 7, False, "", 1702)},
        roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=[(*FTPICK, 1500), (*MTVERN, 2000), (*FTBARR, 1200)], w_args=W2(0.30, 6),
    ),
    "sill": dict(
        s=0.8, ferry_scale=1.5, roads_k=1.4, label_k=1.1, meander_k=0.3, relief_ex=3.0, tie=60,
        water=dict(blur=3.0, pier=2, chan=3, island=1500, lake=20000, nosea=True),
        # NHD names: "Medicine Creek" = Medicine Bluff Creek through the post (Lake Lawtonka = land: the artificial path is the old channel);
        # Cache Creek proper is S of Lawton (off-map); East Cache Creek runs past the post, the Apache cemetery on Beef Creek
        nhd=["East Cache Creek", "West Cache Creek", "Medicine Creek", "Little Medicine Creek", "Beef Creek", "Blue Beaver Creek", "Wolf Creek", "Deep Red Creek",
             "Post Oak Creek", "Ninemile Creek", "Chandler Creek", "Crater Creek", "Beaver Creek", "Pecan Creek", "Ninemile Beaver Creek", "Little Beaver Creek"],
        rivers=[("East Cache Creek", 2.6, SB), ("West Cache Creek", 1.9, SB), ("Medicine Creek", 2.2, SB), ("Little Medicine Creek", 1.1, SB), ("Beef Creek", 1.2, SB),
                ("Blue Beaver Creek", 1.3, SB), ("Wolf Creek", 1.2, SB), ("Deep Red Creek", 1.3, SB), ("Post Oak Creek", 1.1, SB), ("Ninemile Creek", 1.0, SB),
                ("Chandler Creek", 1.0, SB), ("Crater Creek", 1.0, SB), ("Beaver Creek", 1.5, SB), ("Pecan Creek", 1.1, SB), ("Ninemile Beaver Creek", 1.0, SB),
                ("Little Beaver Creek", 1.0, SB)],
        creeks=0, swamp=None, towns={}, roads=[], rails=[], ferries=[], relief=[], mounds=[], keep=[(*FTSILL, 1500), (*GRAVE, 800), (*MEDBL, 800)],
        woods=_woods("sill"), w_args=W2(0.12, 6),
    ),
}

PLACES = {
    # border / skel
    "skeleton_canyon_surrender": SURR, "skeleton_canyon": SKELC, "surrender_monument": MONUM, "guadalupe_canyon": GUADC, "san_simon_valley": SANSIMV,
    "canyon_embudos": EMBUD, "cuchuverachi": CUCHU, "san_bernardino_ranch": SBRANCH, "fort_bowie": FTBOWIE, "apache_pass": APASS, "fort_huachuca": FTHUA,
    "fronteras": FRONT, "bavispe": BAVISPE, "tombstone": TOMB, "bisbee": BISBEE, "bowie_station": BOWIEST, "sierra_de_teras": TERAS, "bavispe_bend": BAVBEND,
    "gatewood_meeting": GATEW, "chiricahua_mountains": CHIRI, "cochise_stronghold": STRONG, "dragoon_mountains": DRAG, "peloncillo_mountains": PELON,
    "sierra_madre": SMADRE, "tucson": TUCSON, "janos": JANOS, "el_paso": ELPASO, "deming": DEMING, "lordsburg": LORDS, "willcox": WILLCOX, "benson": BENSON,
    "silver_city": SILVER,
    # apacheria
    "san_carlos_agency": SCARLOS, "fort_apache": FTAPACHE, "turkey_creek": TURKEY, "casas_grandes": CASAS, "mescalero": MESCAL, "ojo_caliente": OJOC,
    "santa_rita": STARITA, "mogollon_rim": MOGRIM, "phoenix": PHOENIX,
    # usa / gulf
    "san_antonio": SANANT, "fort_sam_houston": FTSAM, "pensacola": PENSA, "fort_pickens": FTPICK, "st_augustine": STAUG, "mount_vernon_barracks": MTVERN,
    "mobile": MOBILE, "carlisle": CARLISLE, "washington": WASH, "fort_sill": FTSILL, "lawton": LAWTON, "omaha": OMAHA, "st_louis": STLOUIS, "buffalo": BUFFALO,
    "pensacola_bay": PBAY, "mobile_bay": MBAY, "fort_barrancas": FTBARR,
    # sill
    "geronimo_grave": GRAVE, "chihuahua_cemetery": CHIHC, "medicine_bluffs": MEDBL, "geronimo_village": GVILL, "apache_villages": AVILL,
    "mount_scott": MTSCOTT, "wichita_mountains": WICHITA,
}
_rl = _os.path.join(_D, "river_lines.json")
RIVER_LINES = {k: [tuple(p) for p in v] for k, v in _json.load(open(_rl)).items()} if _os.path.exists(_rl) else {}
