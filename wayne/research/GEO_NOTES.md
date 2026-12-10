# GEO notes (map agent, Wayne #24, 2026-12-09)

Coordinates are [lat, lon]. File: `GEO.json` (points with `ll`, `src`, `acc_m`, `note`; `lines`; `bbox`; same schema as `custer/research/GEO.json`).
Keys "area/name": areas `stony` (Stony Point 1779), `hwide` (Hudson Highlands), `paoli` (1777), `green` (Green Spring 1781), `maumee` (Fallen Timbers 1794),
`east` (overview + the Northwest Indian War forts). `kit/data/places.py` reads it through `G("key", default)`.

## Method
- Overpass was down (every mirror 403/500/504). Points come from the OpenStreetMap API `/map?bbox=` (0.03-degree tiles, cached, UA "battle-maps-geo/1.0",
  1.2 s between requests; it throws 429 when pushed), Nominatim (1 req/s), historical-marker listings (HMdb / Historical Marker Project / FortWiki)
  and Wikipedia infobox coordinates (the Wikipedia API itself returned 429 for this sandbox; coordinates read from search results).
- Water: the Terrarium DEM is broken on the tidal Hudson (rectangular tiles of "land" at +1..13 m inside the river, quarry pits below 0 m), and NHD
  (hydro.nationalmap.gov) timed out for hours and has no area polygon for the tidal Hudson. The Hudson, Haverstraw Bay and the Maumee are the Census
  TIGERweb Areal Hydrography polygons (`kit/fetch_areas.py`); named creeks are TIGERweb Linear Hydrography (`kit/fetch_rivers_tiger.py`, same output
  format as `kit/fetch_rivers.py`). On `east` the big rivers are Natural Earth 10m (`rivers_east_ne.json`), the Great Lakes the Natural Earth 10m lake
  polygons (`lakes_east.json`) and the James a hand line (Lynchburg - Richmond - Hampton Roads).

## Corrections to the brief's estimates
- **Paoli camp**: the brief's 40.0306,-75.5225 is ~700 m W of the battlefield park (OSM relation 4769332, centroid 40.0305,-75.5149) and the Paoli Massacre
  Monument (40.0297,-75.5185). Used 40.0303,-75.5165 (HMdb: 2 mi SW of the Paoli tavern, 1 mi S of the Admiral Warren: consistent).
- **Admiral Warren tavern** = the General Warren Inne building, 9 Old Lancaster Road (OSM way 75820217, 40.0428,-75.5245), 1.4 km N of the camp.
- **Paoli tavern**: no building in OSM; the Paoli village node on the Lancaster Road (40.0418,-75.4839) +-400 m (brief's 40.042,-75.477 is 700 m E of it).
- **Green Spring house**: 37.2575,-76.8031 (Wikipedia 37 15 27 N 76 48 11 W; NPS "junction of Va. 5 and 614"), ~1.5 km W of the brief's 37.2554,-76.7861.
  The 1781 causeway is today's Greensprings Road (Virginia marker), from the house SE 3.4 km to the Jamestown Road (37.2278,-76.7827).
- **Fort Miamis**: OSM node 41.5723,-83.6258 sits on the edge of the TIGER river polygon; nudged 150 m NW onto the north bank (41.5735,-83.6275). The brief's
  41.5665,-83.6316 is in the river.
- **Fallen Timbers**: the 1794 fighting ground (Pratt 1995) is the NPS/Metroparks "Fallen Timbers Battlefield" upland N of US 24 (41.5520,-83.6942), ~0.25 mi
  (some sources: up to a mile) NNW of the old State Memorial (41.5438,-83.6973, where Turkey Foot Rock now stands; the rock was moved there from the foot of
  Presque Isle Hill). The battle was above the flood plain, not on it.
- **Fort Deposit**: 41.4883,-83.7306 (FortWiki; marker HM1R77 41 29.282 N 83 43.882 W, now missing), on the north bank opposite Roche de Boeuf (OSM islet
  41.4867,-83.7284). The whole Legion approach (Fort Deposit -> Fallen Timbers -> Fort Miamis) is on the north-west (left) bank.
- **Stony Point**: the fort summit is the lighthouse knoll (41.2414,-73.9725); the point's tip is 250 m further E. The surviving marsh pond (OSM way
  106134085, 41.2396-41.2416 N, -73.979..-73.983) marks the 1779 marsh; the causeway = Battlefield Road between the pond and the wetland.

## Could not verify (check before captioning)
- **Springsteel's farm**: only "a mile and a half west of the works" (Wikipedia; Johnston 1900). Placed on the road west (today's Wayne Avenue) at
  41.2410,-74.0010, +-600 m.
- **Abatis lines, the south-beach wading point, Butler's north-side route, King's Ferry landings, Fort Lafayette**: derived from the shoreline and the
  standard plan by eye (150-300 m).
- **HMS Vulture in July 1779**: no source found for its anchorage that night (its documented anchorage off Teller's Point is Sept 1780). The point is a
  placeholder (1.5 km) - do not caption.
- **Grey's route at Paoli**: Swedesford Road (OSM) is sure; the "Longford Road" turn south to the Admiral Warren is not identified (800 m).
- **Green Spring**: Cornwallis's hidden line and Wayne's line are approximate (500-600 m); "Powhatan Creek" is not named in the battle sources fetched
  (FACTS_B), so do not caption the marsh as Powhatan Creek. Cobham = mouth of Grays Creek (Wikipedia), +-500 m.
- **Fallen Timbers lines** (Legion front, timber belt): from the accounts, 500-600 m.
- **Legionville**: mouth of Legionville Run on the Ohio, +-800 m. **Fort Hamilton**: +-600 m. **Fort Greene Ville**: town centre, +-500 m.
- **Sandy Beach** (where the Stony Point column assembled, near Fort Montgomery) and **McKee's trading post** (near Fort Miamis): not located; not used.
- Newburgh Bay does not fit on `hwide` with Tarrytown (the z12 frame is 46.5 km tall; Tarrytown - Newburgh is 47.6 km): the frame runs Tarrytown -> West
  Point -> Storm King at the top edge.
