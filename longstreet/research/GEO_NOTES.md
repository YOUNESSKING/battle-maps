# GEO notes (geo-data agent, 2026-12-01)

Coordinates are [lat, lon]. File: GEO.json (114 points, 22 lines; keys "area/name").

## Method
- Road, rail, river and trail lines come from the OpenStreetMap API (`/map?bbox=` tiles, parsed in Python). The route was found by shortest path over the ways that carry the right name or ref (SR 621, SR 613, VA 20, VA 3, US 29, VA 234, VA 55, NS rail, Lafayette Road). Lines were simplified with Douglas-Peucker to 10-40 points, keeping the shape within ~2-20 m.
- Battlefield points are the NPS-tagged OSM nodes (Tapp Field, Longstreet's Wounding, Brock/Plank Intersection, Stone House, Brotherton House, Snodgrass House, Kelly House, Viniard House, Alexander's Bridge ...), GNIS peaks carried in OSM (Chinn Ridge, Battery Heights, Stuarts Hill, Snodgrass Hill) and Nominatim town centres. The Wikipedia API was rate-limited (429) and not used.
- Every point has `src` and `acc_m`. Lines have `src` and `note`.

## Large corrections to the fact-check tables (km off)
- Wilderness: Parker's Store 38.2751,-77.7572 (was 4 km N); Orange Plank Road runs 38.2696,-77.7776 -> 38.3010,-77.7094 (Brock junction), as you said; Tapp Field 38.2943,-77.7247 (was 2 km N); Longstreet's wounding 38.2980,-77.7144 (was 1.3 km N); Todd's Tavern 38.2477,-77.6688 (1.7 km); Rapidan/Rappahannock confluence 38.3677,-77.6180 (was 2.3 km S).
- Manassas: Stone House 38.8188,-77.5260 (was 700 m S); Stuart's Hill 38.799,-77.572 (was 1.5 km N); Deep Cut is on the bed at ~38.8206,-77.5527 (was 500 m N).
- Chickamauga: Snodgrass House 34.9292,-85.2683 (was 3.6 km S); Brotherton cabin 34.9177,-85.2610 (1.5 km); Dyer house 34.9180,-85.2701 (2.2 km); Widow Glenn ~34.9107,-85.2704 (1.8 km); Alexander's Bridge 34.9067,-85.2296 and Reed's Bridge 34.9298,-85.2182 (each ~3 km); Lee & Gordon's Mill 34.8834,-85.2668 was close (150 m). Kelly Field was close.

## Accuracy by item
- A (10-60 m, OSM geometry or NPS node): all roads/rails/rivers listed in `lines` except the two flagged below; Tapp Field node, Longstreet wound, Brock junction, Saunders Field, Wilderness Tavern, Stone House, Henry House, Sudley church, Brotherton/Snodgrass/Kelly/Viniard houses, Alexander's Bridge, Reed's Bridge, Sunken Road, Original Wall, Brompton.
- B (100-300 m): towns, Chinn Ridge etc. (GNIS summit points), Jackson wounding site, Chancellorsville crossroads, Germanna Ford (VA 3 x Rapidan, 80 m), Manassas Junction (depot).
- C (400 m or more, treat as approximate): Widow Glenn house, Poe/Kelly/Viniard/Brotherton field centres (derived from houses), Horseshoe Ridge, McFarland's Gap, Rossville Gap, upper/middle pontoon crossings and Franklin's Crossing (derived from the river bank and street ends), Bristoe Station, Manassas-Gainesville Road, Dawkins Branch crossing.

## Sanity checks run
- Tapp Field node lies 361 m N of the Orange Plank Road line (the field straddled the road; use `tapp_field_on_road` for the road point). Longstreet's wounding is 12 m from the road; Brock junction 3 m.
- Wilderness unfinished railroad (OSM railway=abandoned, no name tag) is 0.8 km south of the Plank Road at Tapp Field and 1.7 km south at the Brock Road, running WNW-ESE and roughly parallel. This is farther than FACTCHECK_C's 500 m; it is the only railroad bed in OSM there and it starts at Parker's hamlet as the Orange & Fredericksburg grade should. Accuracy ~100 m for position, but the match to the historic bed is by inference.
- Manassas unfinished railroad (way 151965339, note "never completed") passes 1 m from the Deep Cut point, ~400 m N of Brawner farm, ~1 km N of the Dogan house, and Pike checks: 22 m from Stone House, 25 m from Dogan house, 34 m from Groveton.
- Longstreet wound -> Jackson wound site straight line is 5.8 km (3.6 miles), not ~4 miles; the Jackson site is 100 m from VA 3.
- LaFayette Road line is 23-33 m from the Viniard, Brotherton, Kelly houses; the Dyer and Snodgrass houses lie ~850 m and ~790 m west of it.

## Could not verify (check before use)
- `manassas/manassas_gainesville_road`: no OSM way for the 1862 road; the line is waypoints through NPS nodes (Stuart's Hill, Meadowville, Brownsville), ~600 m.
- `manassas/dawkins_branch_crossing` and the Porter position: OSM Dawkins Branch is 2 km SE of FACTCHECK_A's guess; the exact crossing is not tagged.
- `chickamauga/dry_valley_road`: only the named OSM way (west of Missionary Ridge) is given; the road's connections to Rossville/McFarland's Gap and to the Glenn house are not in OSM.
- `chickamauga/glenn_kelly_road` has 4 gaps (160-655 m) in OSM bridged by straight segments.
- Widow Glenn house, Horseshoe Ridge, both Missionary Ridge gaps, the three Fredericksburg pontoon sites, Catoosa Platform (value from FACTCHECK_B memory), Spotsylvania C.H. (not re-snapped), Robertson's Tavern (Locust Grove village point used), Bristoe Station.
- Brock Road line starts at 38.267,-77.6745 (edge of the downloaded tile); Todd's Tavern (38.2477,-77.6688) is 2.5 km further south and not on the line. Orange Turnpike line starts at 38.3067,-77.8023.
- Towns for the rail journey are Nominatim centres (~500-1000 m), not depots. "Kingsville" is Kingville, SC (33.8057,-80.6976); "Weldon" is Weldon NC (36.4266,-77.5967).
