# GEO notes (geo-data agent, custer film, 2026-12-05)

Coordinates are [lat, lon]. File: GEO.json (138 points, 26 lines, 5 bboxes; keys "area/name", areas ecf, cedar, appo, lbh, east). Same schema as `longstreet/research/GEO.json`, plus a top-level `bbox` block (`lat` [min,max], `lon` [min,max], `note`).

## Method
- Overpass was not reachable from the sandbox (tunnel closed). Everything comes from the OpenStreetMap API `/map?bbox=` in 0.03-degree tiles (cached, 1.2 s between requests, UA "battle-maps-geo/1.0") plus Nominatim for town centres. Tiles of dense Winchester (39.17-39.20N, -78.18..-78.12) exceed the API node limit (HTTP 400), so Winchester is a Nominatim point only and the Valley Pike line stops at Kernstown.
- Roads, rail and streams: OSM ways selected by name/ref and joined (greedy chain, or shortest path over `ref=US 11`, `VA 24`, rail name), then Douglas-Peucker simplified to at most 40 points. Short lines keep 2-20 m shape accuracy; the long lines (Valley Pike 25 km, Winchester-Strasburg rail 23 km, North Fork 41 km) are coarser, tens of metres.
- Battlefield points are the NPS-tagged OSM nodes (monuments, "Ford A/B/C", "Retread Ford", "Timber", Calhoun Hill, Deep Ravine, Rummel/Lott/Spangler farm localities, Copse of Trees, High Water Mark, McLean House buildings), GNIS peaks carried in OSM and Nominatim centres. Every point has `src` and `acc_m`; derived ones say "derived".

## Large corrections to commonly quoted positions
- Appomattox Station and the Court House are only ~3.8 km apart in OSM terms (depot point to McLean House). NPS/most books say "3 miles" (4.8 km). The depot point is derived (modern town on the South Side/NS rail, 35 m from Main Street), so +-350 m; do not stretch the distance to 5 km.
- Custer Avenue / Michigan monuments at East Cavalry Field: the Michigan Brigade monument is only ~200 m from the Gregg Cavalry Shaft (both at ~39.826,-77.165), ~1 km N of the Hanover Road. The Rummel farm is 1.8 km N of the Hanover/Low Dutch junction (39.8169,-77.1657). The field is about 3-4 km, not 5 km, between the farms.
- Valley Pike crosses Cedar Creek at 39.0063,-78.3190, ~2.1 km SW of Belle Grove manor (39.0207,-78.3037); the nearest US 11 point to the manor (39.0159,-78.2990) is ~0.67 km E of it; Strasburg-Middletown is 8.3 km straight.
- Little Bighorn: Ford A (Reno's crossing, 45.5016,-107.3803) is 8.5 km from Last Stand Hill; Reno Hill is 6.8 km; Medicine Tail ford (Ford B) is 10 m from the river line at 45.5475,-107.4165. Reno's retreat ford ("Retread Ford") and the "Timber" are NPS nodes, so use them rather than guessed crossings.
- Weir Point and Weir Hill peak are 20 m apart (45.5341,-107.3929).

## Accuracy by item
- A (10-60 m, OSM geometry or NPS node): all Hanover/Low Dutch/Gregg/Baltimore/York lines, Cress Run (upper), Rock Creek, Valley Pike, Cedar Creek, Meadow Brook, South Side rail, Appomattox buildings, McLean House, the stage-road path, Little Bighorn River, the coulees, all NPS monument nodes and fords.
- B (100-300 m): farm localities (Rummel, Lott, Spangler, Little, Reever), Cress Ridge, Belle Grove (60 m), Hupp's Hill, Weir/Reno peaks, Gettysburg ridges.
- C (400 m or more, approximate): all `*_approx` points, Appomattox Station depot site, the village camps, Crow's Nest, towns from Nominatim (centre of boundary, 300-600 m).

## Could not verify (check before use)
- Not in OSM: Walker's artillery park (`appo/walker_artillery_park_approx`), Bowman's Mill ford and Spangler's Mill (`cedar/*_approx`), Middle Marsh Brook, Old Forge Road, Hottle/Stickley farms, Lott/Spangler/Little's woods at East Cavalry Field, the 1865 Appomattox depot building, 1864 Back Road alignment (the modern SR 623 line is given), Crow's Nest (a rough point on the Wolf Mountains divide, 5 km accuracy, from nothing better than the neighbouring NPS "Ridge A/B/C" peaks).
- The Little Bighorn village is not mapped. Three points (`lbh/village_*_approx`) sit on the river centreline at vertices 150/250/375 of way 49286979: the lodges stood on the W-bank flats within ~300 m of the water; circle order S to N was Hunkpapa, Oglala, Minneconjou, Sans Arc, Blackfeet, Two Kettle, Brule, Cheyenne.
- `lbh/custer_ridge_approx` is 5 derived waypoints, not OSM geometry; the 2nd waypoint is interpolated.
- `cedar/valley_pike` ends at Kernstown; the last 5 km to Winchester (39.1402 -> 39.185) are missing. `cedar/winchester_strasburg_rail` follows the modern Shenandoah Subdivision, which uses the old Winchester & Strasburg bed; the Manassas Gap RR to Front Royal is not included.
- `ecf/cress_run` covers the N/mid course only (small gaps S of 39.819).
- `appo/appomattox_river` is only a small stream near the village (a few m wide); OSM's "river" way continues SE.
- New Hope Church (`appo/new_hope_church`) is the modern church on VA 24; the 1865 New Hope Church site is not tagged.
- `east/high_bridge` is the park mid-point (1.5 km), not the bridge itself.

## Suggested bounding boxes (lat, lon)
- ecf: [39.809, 39.846] x [-77.195, -77.141] (4.1 x 4.6 km; widen to 39.808-39.846, -77.197..-77.139 for 5 x 4 km)
- cedar: [38.975, 39.062] x [-78.390, -78.250] (9.7 x 12 km; Fisher's Hill needs lon -78.43)
- appo: [37.338, 37.402] x [-78.865, -78.775] (7.1 x 8.0 km; New Hope: lat to 37.425, lon to -78.755)
- lbh: [45.498, 45.578] x [-107.465, -107.365] (8.9 x 7.8 km)
- east (z7-z8): [36.90, 40.50] x [-80.00, -75.80]
