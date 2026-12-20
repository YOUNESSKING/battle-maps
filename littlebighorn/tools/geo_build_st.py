"""STUART: writes research/GEO.json (points: ll + src + acc_m + note; lines from research/geo_lines.json (tools/geo_lines_st.py) + derived
crossings; bbox; meta), Wayne/Custer schema. Points: OSM (Nominatim / API 0.6, ids given), HMdb markers, research/FACTS_A.md + FACTS_B.md
([V] verified / [C] / [H] tags kept in the src), and DERIVED points (a road x river crossing, a station snapped onto the period track: see
`derived` below, computed from the fetched lines + kit/data/rivers_<map>.json). usage (from stuart/): python3 tools/geo_build_st.py"""
import json, math, os
P = {}
def pt(k, la, lo, src, acc, note=""):
    P[k] = {"ll": [round(la, 5), round(lo, 5)], "src": src, "acc_m": acc}
    if note: P[k]["note"] = note
# ---------------- the Peninsula (penwide)
pt("penwide/richmond", 37.5388, -77.4336, "osm way 45088494 (Virginia State Capitol, Nominatim)", 30, "1862 town centre: Capitol Square; the 1862 town = Shockoe Creek .. the Capitol .. Broad St (~2 x 1.5 km)")
pt("penwide/fort_monroe", 37.0043, -76.3069, "osm way 51064272 (Fort Monroe, Nominatim)", 50)
pt("penwide/yorktown", 37.2379, -76.5081, "osm node 158555944", 50)
pt("penwide/williamsburg", 37.2712, -76.7000, "osm relation 206807 (Nominatim)", 200)
pt("penwide/hanover_ch", 37.7665, -77.3703, "osm node 158552648 (Hanover village); FACTS_A 37.76611,-77.37000 [V]", 100)
pt("penwide/white_house", 37.5800, -77.0238, "osm node 1657093340 (White House hamlet, New Kent); FACTS_A 37.57222,-77.04167 [V] (1.9 km WSW)", 600, "White House Landing on the Pamunkey, at the R&YR bridge")
pt("penwide/west_point", 37.5315, -76.7964, "osm relation 206971", 300, "West Point (the R&YR terminus at the head of the York)")
pt("penwide/hampton", 37.0264, -76.3443, "osm relation 3864703", 300, "burned by the Confederates Aug 1861")
pt("penwide/new_kent_ch", 37.5179, -76.9784, "osm node 158517937 (New Kent)", 300)
pt("penwide/malvern_hill", 37.3971, -77.2403, "osm node 356586828 (GNIS peak Malvern Hill)", 200)
pt("penwide/harrisons_landing", 37.3154, -77.1808, "osm way 966826587 (Berkeley Plantation)", 200)
pt("penwide/gloucester_point", 37.2540, -76.4969, "osm node 158552583", 200)
pt("penwide/petersburg", 37.2279, -77.4019, "osm relation 206598", 300)
pt("penwide/jamestown", 37.2097, -76.7790, "wayne/research/GEO.json green/jamestown", 100)
pt("penwide/big_bethel", 37.0950, -76.4290, "estimate (Big Bethel church site, now under Big Bethel Reservoir area)", 1500, "LOW")
# ---------------- Richmond close (rich)
pt("rich/mechanicsville", 37.6040, -77.3717, "osm node 3729914594 (Mechanicsville); FACTS_A 37.60389,-77.37222 [V]", 150, "the 1862 crossroads village on the turnpike")
pt("rich/beaver_dam_creek", 37.5985, -77.3599, "FACTS_A [V] (Porter's V Corps line, NPS Beaver Dam Creek unit)", 200)
pt("rich/ellersons_mill", 37.5966, -77.3516, "osm way 20282412 (Ellerson Mill Road) - estimate on the creek", 300, "LOW-MED")
pt("rich/seven_pines", 37.5206, -77.3028, "FACTS_A 37.52056,-77.30278 [V]; osm way 762116502 Seven Pines National Cemetery 37.5205,-77.3017", 100)
pt("rich/savage_station_marker", 37.5078, -77.2656, "FACTS_A 37.507750,-77.265611 [V] (marker)", 200, "the station itself is snapped onto the R&YR track: rich/savage_station")
pt("rich/watt_house", 37.5737, -77.2906, "osm way 553263066 (Watt House, Gaines' Mill battlefield)", 30)
pt("rich/gaines_mill", 37.5876, -77.3014, "osm node 158299722 (Gaines Mill neighbourhood)", 400)
pt("rich/dabbs_farm", 37.5560, -77.3980, "FACTS_A [C] (Lee's HQ on the Mechanicsville Turnpike)", 600, "LOW")
pt("rich/fair_oaks_marker", 37.5330, -77.3330, "estimate on the R&YR near Nine Mile Road (Fair Oaks Station)", 400, "snapped onto the track: rich/fair_oaks_station")
# ---------------- the Ride (ride) + Yellow Tavern
pt("ride/yellow_tavern", 37.6615, -77.4535, "FACTS_B: HMdb Telegraph Rd marker 37 39.689 N 77 27.211 W = the Stuart monument (Henrico County 37.66148,-77.453494) [V]", 300,
   "where Stuart was shot, 11 May 1864; the tavern itself stood ~0.5 km W at the Brook Turnpike / Mountain Road (osm locality 37.6347,-77.4597 is the modern name area)")
pt("ride/ashland", 37.7594, -77.4807, "osm relation 207023", 200)
pt("ride/kilbys_station", 37.7230, -77.5100, "FACTS_A [C]", 800, "LOW")
pt("ride/hawes_shop", 37.6700, -77.3000, "FACTS_A [C] the shop ~37.670,-77.30; battle (1864) 37.6760,-77.3118 [V]", 500, "LOW-MED")
pt("ride/old_church", 37.6446, -77.2211, "osm node 158631899; FACTS_A 37.64472,-77.22111 [V]", 150)
pt("ride/linneys_corner", 37.6600, -77.2700, "FACTS_A [C] (Latane killed; 1 mile down Rt 606 from the Totopotomoy)", 800, "LOW")
pt("ride/garlicks_landing", 37.6330, -77.1240, "FACTS_A [C]", 800, "LOW")
pt("ride/tunstall_hamlet", 37.5963, -77.1025, "osm node 158271998 (Tunstall, New Kent)", 300, "the station is snapped onto the R&YR: ride/tunstalls_station")
pt("ride/talleysville", 37.5245, -77.0752, "FACTS_A 37.5245,-77.0752 [V]", 300)
pt("ride/providence_forge", 37.4424, -77.0440, "osm node 158401487", 200)
pt("ride/charles_city_ch", 37.3436, -77.0711, "FACTS_A 37.34361,-77.07111 [V]", 150)
# ---------------- Chancellorsville (chanc)
pt("chanc/chancellorsville", 38.3087, -77.6347, "osm way 206381021 (Chancellorsville House Site); FACTS_A 38.30833,-77.63444", 30)
pt("chanc/fairview", 38.3072, -77.6431, "osm node 3058253072 (historic=battlefield Fairview)", 100)
pt("chanc/hazel_grove", 38.3036, -77.6516, "osm way 1110431176 (historic=battlefield Hazel Grove)", 100)
pt("chanc/wilderness_church", 38.3117, -77.6707, "osm way 301733388 (Wilderness Baptist Church, 9701 Plank Rd = the 1863 church site); FACTS_A's -77.7215 is ~4.5 km too far W", 80)
pt("chanc/dowdalls_tavern", 38.3118, -77.6625, "estimate: on the Turnpike ~0.7 km E of Wilderness Church (NPS: Howard's HQ, a short distance E of the church)", 300, "LOW-MED")
pt("chanc/catharine_furnace", 38.2887, -77.6482, "osm node 3058253071 (Catharines Furnace Ruins)", 50)
pt("chanc/zoan_church", 38.2914, -77.5733, "osm way 648597621 (Zoan Baptist Church, 5888 Plank Rd)", 80)
pt("chanc/bullock_house", 38.3172, -77.6374, "osm node 3058253070 (Bullock House Site)", 50)
pt("chanc/elys_ford", 38.3590, -77.6852, "osm node 6049150343 (Elys Ford Boat Landing on the Rapidan)", 150)
pt("chanc/jackson_flank_line", 38.3158, -77.6822, "osm node 3058253073 (viewpoint Jackson's Flank Attack)", 200)
pt("chanc/jackson_wounded", 38.3107, -77.6499, "osm node 2167400557 (Jackson Monument)", 50)
pt("chanc/mclaws_line", 38.2983, -77.6182, "osm node 3058253074", 150)
pt("chanc/slocum_line", 38.3038, -77.6395, "osm node 3058253075", 150)
pt("chanc/first_day_site", 38.2985, -77.6053, "osm way 882793679 (First Day of Chancellorsville Site)", 200)
# ---------------- Brandy Station (brandy)
pt("brandy/brandy_station", 38.5018, -77.8936, "osm node 158653072; FACTS_B [V]", 100)
pt("brandy/fleetwood_hill", 38.5110, -77.8830, "derived: HMdb marker Fleetwood Heights Rd/Stuart Ln 38.5095,-77.8795 (FACTS_B [V]) on the ridge NE of the depot; the GNIS 'Fleetwood Hill' peak node 356581839 is 38.5268,-77.8917 (N end of the ridge)", 500)
pt("brandy/st_james_church", 38.5217, -77.8657, "FACTS_B: Waymarking 38 31.300 N 77 51.936 W / HMdb [V]", 300)
pt("brandy/buford_knoll", 38.5315, -77.8582, "FACTS_B Waymarking [V]", 200)
pt("brandy/beverly_ford_marker", 38.5374, -77.8519, "FACTS_B HMdb 317580 (Beverly Ford Rd at Greenhouse Rd)", 100, "the ford itself = the road's end at the river: brandy/beverlys_ford")
pt("brandy/kellys_ford", 38.4773, -77.7800, "osm node 158303217; FACTS_B 38.4769,-77.7800 [V]", 150)
pt("brandy/rappahannock_station", 38.5337, -77.8081, "osm way 1091947799 (Rappahannock Station building, Remington); FACTS_B [H]", 150)
pt("brandy/rr_bridge", 38.5307, -77.8136, "osm node 12092085958 (USGS gauge 'Rappahannock River at Remington' at the crossing)", 150)
pt("brandy/stevensburg", 38.4432, -77.8997, "osm node 158333792; FACTS_B [V]", 150)
pt("brandy/culpeper", 38.4734, -77.9961, "osm relation 207020; FACTS_B [V]", 200)
pt("brandy/graffiti_house", 38.5025, -77.8907, "osm way 494302886 (Graffiti House)", 30)
pt("brandy/yew_ridge", 38.5400, -77.8720, "estimate: the ridge N of St. James Church toward the Hazel River (FACTS_B [H] 38.529,-77.862)", 1200, "LOW")
pt("brandy/hansbrough_ridge", 38.4550, -77.8800, "estimate (the Stevensburg fight, ridge E of the village)", 1000, "LOW")
# ---------------- overview (east)
for k, la, lo, s, a in [("washington", 38.8951, -77.0364, "custer GEO east/washington", 300), ("fredericksburg", 38.3032, -77.4605, "longstreet places.py FXB", 300),
                        ("rockville", 39.0840, -77.1528, "FACTS_B [H] / Wikipedia", 500), ("hanover_pa", 39.8005, -76.9833, "custer GEO ecf/hanover_pa", 300),
                        ("carlisle", 40.2015, -77.1889, "wayne places.py CARLI", 300), ("gettysburg", 39.8308, -77.2313, "custer GEO ecf/gettysburg_town_centre", 200),
                        ("harrisburg", 40.2663, -76.8861, "custer GEO east/harrisburg", 300), ("baltimore", 39.2904, -76.6122, "wayne places.py BALTI", 500),
                        ("alexandria", 38.8048, -77.0469, "longstreet ALX", 300), ("manassas_junction", 38.7509, -77.4753, "longstreet GEO manassas/manassas_junction", 300),
                        ("gordonsville", 38.1368, -78.1894, "longstreet GORD", 300), ("hanover_junction", 37.8601, -77.4641, "osm node 158646340 (Doswell = Hanover Junction)", 300),
                        ("frederick", 39.4143, -77.4105, "custer FRED", 300), ("chambersburg", 39.9376, -77.6611, "Wikipedia", 300), ("york_pa", 39.9625, -76.7277, "custer GEO east/york_pa", 300),
                        ("leesburg", 39.1157, -77.5636, "Wikipedia", 300), ("salem_depot", 38.8630, -77.8590, "FACTS_B [H] (Marshall, VA)", 800), ("dover_pa", 40.0018, -76.8502, "Wikipedia", 500),
                        ("catletts_station", 38.6475, -77.6110, "FACTS_A [C]", 1000), ("winchester", 39.1852, -78.1652, "custer GEO east/winchester", 300),
                        ("sharpsburg", 39.4579, -77.7486, "Wikipedia", 300), ("harpers_ferry", 39.3254, -77.7389, "Wikipedia", 300), ("westminster", 39.5754, -76.9958, "Wikipedia", 300),
                        ("williamsport", 39.6007, -77.8205, "Wikipedia", 300), ("hagerstown", 39.6418, -77.7200, "Wikipedia", 300), ("petersburg", 37.2279, -77.4019, "osm relation 206598", 300)]:
    pt(f"east/{k}", la, lo, s, a)
# ---------------- derived (crossings / stations on the track), written by tools/geo_derive_st.py
D = "research/geo_derived.json"
if os.path.exists(D):
    for k, v in json.load(open(D)).items(): P[k] = v
L = json.load(open("research/geo_lines.json")) if os.path.exists("research/geo_lines.json") else {}
BB = {"penwide": {"center": [37.51, -77.22], "zoom": 11}, "rich": {"center": [37.565, -77.36], "zoom": 14}, "ride": {"center": [37.565, -77.21], "zoom": 12},
      "chanc": {"center": [38.318, -77.63], "zoom": 14}, "brandy": {"center": [38.50, -77.87], "zoom": 13}, "east": {"center": [38.75, -77.40], "zoom": 8}}
json.dump({"points": P, "lines": L, "bbox": BB, "meta": {"made": "2026-12-10", "by": "map agent (stuart #25)", "schema": "wayne/research/GEO.json",
           "tools": "tools/geo_lines_st.py (TIGERweb lines), tools/geo_build_st.py (this file)"}}, open("research/GEO.json", "w"), indent=1)
print(len(P), "points", len(L), "lines")
