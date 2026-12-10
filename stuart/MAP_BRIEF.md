# Map agent brief: Stuart #25 basemaps (Style W borrow look, LOCK v2 = r22)

You bake the six basemaps for "Jeb Stuart's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/stuart/`.
`stuart/` is a fresh copy of the Wayne #24 pipeline (`wayne/`), which is a copy of Custer #23 (`custer/`) and Longstreet #22 (`longstreet/`).
Never edit anything under `marion/`, `research/`, `wayne/`, `custer/`, `longstreet/` (read them freely). `stuart/kit/js` and
`stuart/kit/yt_kit.js` are symlinks to marion's LOCKED files: never write through them. Do not commit or push (the coordinator does).
Disk is tight: delete tile caches / scratch you no longer need at the end (keep the final outputs).

## Read first
- `wayne/README.md` (pipeline section), `wayne/OWNER_DECISIONS.md` items 2-3 + 6, `custer/OWNER_DECISIONS.md` items 4-5, 9, 14, 18, 19
  (dive K / void above the wide map / close-look art for the dive landing), `longstreet/OWNER_DECISIONS.md` item 7 (Virginia maps, `rails` key).
- The bake chain: `stuart/tools/bake_wy.sh` (copy it to `tools/bake_st.sh` with our maps), `tools/bake.py`, `tools/bake_hd.py`,
  `tools/make_land.py`, `kit/fetch_rivers.py` / `kit/fetch_rivers_tiger.py` / `kit/fetch_areas.py`, `tools/make_w_all.sh` (`kit/make_w.py` + `kit/make_m.py`),
  `tools/map_slots.py`, `tools/maps_proof.py`. `kit/data/places.py` is Wayne's: REPLACE its content with ours (same format: MAPS + PLACES + RIVER_LINES,
  `G()` points from `stuart/research/GEO.json`). Longstreet's Virginia places.py (`longstreet/kit/data/places.py`: nva, fredsburg, wilderness) and
  Custer's (`custer/kit/data/places.py`: east, rails with ties) are the closest models (period railroads, Virginia rivers, woods).
- Kit docs: `stuart/kit/README.md`, `stuart/kit/PLACES.md`, `stuart/kit/PLACES_NOTES.md`.

## The six maps (all 2880x1620; zoom = the bake zoom)
| name | zoom | what must be on it | slot |
|---|---|---|---|
| `penwide` | z11 | the dive START (hook). The Virginia Peninsula: Richmond, the Chickahominy, the Pamunkey, the York and the James, White House Landing, Williamsburg, Yorktown, Fort Monroe at the tip; Hanover Court House inside the top. McClellan's road up the Peninsula. Centre about (37.35, -76.95), adjust so Richmond and Fort Monroe both sit well inside. | lowcountry |
| `rich` | z14 | the dive LANDING (8x inside penwide: the close map's box must lie inside penwide). Richmond (the city on the James, east edge of town in frame), the Chickahominy swamp line north/east of the city, Mechanicsville, Beaver Dam Creek, Seven Pines / Fair Oaks, the Mechanicsville Turnpike, the Nine Mile Road, the Williamsburg Road, the Richmond & York River Railroad. Centre about (37.57, -77.36); Richmond's centre ~6 km west of it. | santee |
| `ride` | z12 | the Ride around McClellan, 12-15 Jun 1862 + Yellow Tavern 1864: Richmond, Yellow Tavern (37.64,-77.45 approx.), Ashland, Hanover Court House, Haw's Shop, the Totopotomoy Creek, Old Church, Tunstall's Station, White House Landing + Garlick's Landing on the Pamunkey, Talleysville, the Chickahominy with the Forge Bridge / Sycamore Springs crossing (~37.40, -77.05), the River Road along the James to Richmond, Charles City Court House if it fits. Centre about (37.56, -77.21); Hanover CH near the top is fine. | blackriver |
| `chanc` | z14 | Chancellorsville, 3 May 1863: the Chancellor house crossroads (38.311, -77.634), Fairview, Hazel Grove (~38.303, -77.655), Wilderness Church (~38.315, -77.69), Dowdall's Tavern, Catharine Furnace, the Orange Turnpike, the Orange Plank Road, the Ely's Ford road (to the Rapidan), the Mine Road, the Zoan Church ridge to the east (~-77.57), the Rappahannock / United States Ford at the north edge if it fits. THE WILDERNESS: dense second-growth woods everywhere except the clearings (Hazel Grove, Fairview, Chancellorsville, Dowdall's, Wilderness Church). | blackmingo |
| `brandy` | z13 | Brandy Station, 9 Jun 1863: the Rappahannock with Beverly's Ford and Kelly's Ford (+ Rappahannock Station / the railroad bridge), St. James Church, Fleetwood Hill, Brandy Station on the Orange & Alexandria Railroad, Yew Ridge, Stevensburg, Culpeper Court House at the west edge, the Hazel River north. Open rolling farm country with woods patches. Centre about (38.50, -77.87). | congaree |
| `east` | z8 | overview Virginia-Maryland-Pennsylvania 1862-64: Richmond, Fredericksburg, Culpeper, Washington, Rockville, Hanover (PA), Carlisle, Gettysburg, Harrisburg if it fits; the Potomac, the Rappahannock, the James, the Susquehanna; Chesapeake Bay. Centre about (38.75, -77.4). | edisto |

## Rules
- Only names true for 1862-64 are baked (no modern towns, interstates, reservoirs such as Lake Anna or the modern Richmond suburbs; Richmond's 1862
  extent is small: the town between Shockoe Creek and the James, about 1.5 x 2 km). Battlefield features, farms, churches, taverns, fords = PLACES
  (live labels, not baked). Period roads (hand-pressed ruts), period railroads (`rails`, kind "rail" with ties): Richmond & York River RR (Richmond -
  Tunstall's - White House), Virginia Central (Richmond - Hanover Junction - Gordonsville), RF&P (Richmond - Ashland - Fredericksburg), Orange & Alexandria
  (Alexandria - Manassas - Brandy Station - Culpeper - Gordonsville). No trees on maps other than the locked woods (STYLE_LOCK 2c: no trees, no reservoirs).
- ONE woods style for every map (make_w, the Custer / Wayne look); density differs only (`w_args`): `chanc` dense (the Wilderness), `rich`/`ride` medium
  (the Chickahominy swamps wooded), `brandy` light, `penwide`/`east` light. The hook goes penwide -> rich -> (later) ride: keep their looks consistent.
- The DIVE (hook): the locked dive block reads maps from `marion/assets/` only (see Custer decision 19 / Wayne decision 6): copy `penwide_m.jpg`, `rich_m.jpg`,
  and `rich_m_close.jpg` as `marion/assets/rich_m2.jpg` there at the end (these copies are the ONE exception to "never write under marion/"; name them
  exactly so, they are new files, never overwrite an existing marion file). Avoid void above the wide map at the dive's start: Richmond and the
  landing box should sit near the middle of penwide (Custer had to re-centre gwide for this).
- Rivers: NHD flowlines by name + TIGERweb areas where the DEM water is wrong (the tidal James and York are wide: make sure they read as water).
  Swamps: the Chickahominy bottom is a wooded swamp (the kit `swamp` key if it helps).
- Write `stuart/research/GEO.json` (points + lines, each with src + accuracy, Wayne/Custer format) and `stuart/research/GEO_NOTES.md`; Nominatim / OSM API /
  historical-marker pages work; Overpass may fail through the proxy. If a research file `stuart/research/FACTS_A.md` / `FACTS_B.md` exists when you start,
  use its coordinates (other agents are writing them now; don't edit them).
- Update `tools/map_slots.py` (SLOTS above) and run it; write `kit/PLACES.md` (the PLACE keys per map, for the scene agents).
- Proof: `tools/maps_proof.py` (or a PIL sheet) -> `stuart/build/maps_proof.jpg` (each `_m.jpg` and `_m_close.jpg` small, with the PLACES dots
  and names). LOOK at every map: rivers in the right place, names spelled right, no modern features, roads with no dead ends, labels not on water.

## Report (under 250 words)
Each map: centre, zoom, px per km, what is on it, anything you could not place or that is LOW accuracy. The proof sheet path.
