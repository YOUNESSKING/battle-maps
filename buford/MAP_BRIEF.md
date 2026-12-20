# Map agent brief: Buford #28 basemaps (Style W borrow look, LOCK v2 = r22) — ALL REUSED, no new bake unless a check fails

You prepare the six basemaps for "John Buford's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/buford/`.
`buford/` is a fresh copy of the Hancock #26 pipeline (`hancock/`, itself stuart -> wayne -> custer -> longstreet). Its `kit/data/places.py`
holds Hancock's places (Gettysburg + Williamsburg + Peninsula + east). Never edit anything under `marion/`, `research/`, `hancock/`, `stuart/`,
`longstreet/`, `custer/`, `meade/` (read freely). `buford/kit/js` and `buford/kit/yt_kit.js` are symlinks to marion's LOCKED files: never write
through them. Do not commit or push (the coordinator does). Disk: delete scratch at the end.

## The six maps (all 2880x1620, ALL ALREADY BAKED in sibling films: copy, do not re-bake)
| name | zoom | copy from | used for | slot |
|---|---|---|---|---|
| `gwide` | z11 | already in buford/assets (Hancock's copy of Custer's) | the dive start: the roads converging on Gettysburg | lowcountry |
| `gettys` | z14 | already in buford/assets | dive landing + move 3 (30 Jun-1 Jul: Herr Ridge, McPherson's Ridge, Seminary Ridge, the Chambersburg Pike, the railroad cut, the town, Cemetery Hill, Oak Hill / the Mummasburg and Carlisle roads north of town where Devin fought Ewell) | santee |
| `manassas` | z13 | `longstreet/assets/manassas*` (json, _hd_lift.json, _m.jpg, _m.json, _m_close.jpg) | move 1 close: Gainesville, Groveton, Warrenton Turnpike, Thoroughfare Gap road, Bull Run, Lewis Ford, Henry Hill, Stone Bridge, Chinn Ridge | blackriver |
| `brandy` | z13 | `stuart/assets/brandy*` | move 2: Beverly's Ford, St. James Church, Fleetwood Hill, Yew Ridge, Brandy Station, Kelly's Ford, the Rappahannock | blackmingo |
| `nva` | z10 | `longstreet/assets/nva*` | move 1 wide: Thoroughfare Gap, Gainesville, Manassas, Warrenton, Centreville; plus the bridge north | congaree |
| `east` | z8 | already in buford/assets | overview Virginia-Maryland-Pennsylvania for transitions (Manassas -> Brandy -> Gettysburg) | edisto |

Delete from buford/assets the maps we do not use (wburg*, penwide*, gburg* ONLY IF no Gettysburg place we need lives only on gburg — keep gburg if in doubt; it is harmless).

## Tasks
1. Copy the three maps' files (and any `<map>_m_{water,land,swamp}.png` masks if they exist in the source folder; if the masks are missing,
   rebuild them the way Hancock did (OWNER_DECISIONS item 10: approximated from the basemap colours; look at `hancock/tools/make_masks.py` /
   `buford/tools/make_masks.py`)). Hancock's gettys/gwide/east masks: check they exist in buford/assets; rebuild if not.
2. `buford/kit/data/places.py`: keep the Gettysburg + east entries, REMOVE wburg/penwide-only entries, ADD the MAPS + PLACES + RIVER_LINES entries for
   `manassas` and `nva` from `longstreet/kit/data/places.py` and for `brandy` from `stuart/kit/data/places.py` (verbatim where possible; their GEO
   points from `longstreet/research/GEO.json` / `stuart/research/GEO.json` into a new `buford/research/GEO.json` together with Hancock's Gettysburg
   points from `hancock/research/GEO.json`). ADD these places if missing (each with src + acc_m in GEO.json; NPS / ABT / HMDB / USGS GNIS):
   - Gettysburg (gettys): Herr Ridge (line ~39.836,-77.268 N-S), Herr's Tavern (39.8363,-77.2668), McPherson's Ridge (line), McPherson barn (39.8366,-77.2525),
     Herbst Woods / McPherson Woods (Reynolds killed, ~39.8347,-77.2531), Willoughby Run (creek line), the Lutheran Seminary + cupola (39.8327,-77.2448),
     the railroad cut (exists: RRCUT), Chambersburg Pike (road), Fairfield (Hagerstown) Road, Mummasburg Road, Carlisle Road, Harrisburg Road, Oak Hill
     (39.8444,-77.2446), Marsh Creek crossing on the Chambersburg Pike (~39.8414,-77.2935; the first shot / Knoxlyn Ridge marker), Cashtown direction
     arrow point at the map west edge on the Chambersburg Pike, Cemetery Hill (exists), the town square/Diamond.
   - Manassas: Gainesville, Haymarket, Thoroughfare Gap road, Lewis Ford (Bull Run, ~38.8285,-77.5305), Ball's Ford, Stone Bridge, Henry Hill, Groveton,
     Brawner farm, Warrenton Turnpike, Sudley Springs, Centreville (if on the map). Lewis Ford is the 30 Aug rearguard fight.
   - Brandy: Beverly's Ford, St. James Church, Fleetwood Hill, Yew Ridge, Cunningham farm, Brandy Station (village + depot), Kelly's Ford, the Rappahannock (river line),
     Hazel River if in frame, the Orange & Alexandria Railroad.
3. `tools/map_slots.py`: SLOTS = lowcountry gwide, santee gettys, blackriver manassas, blackmingo brandy, congaree nva, edisto east. Run it.
4. Write `buford/kit/PLACES.md` (replace Hancock's): the PLACE keys + px coordinates per map for the scene agents, and in it the px position on gettys
   of every Gettysburg place above (+ the ridges as lines), on manassas/nva/brandy of the places above.
5. Proof: `tools/maps_proof.py` -> `buford/build/maps_proof.jpg` (adapt the map list). LOOK at every map with the labels: names right, positions on
   the right side of each creek/ridge, no modern features. Report anything LOW accuracy.
6. The DIVE reads its maps from `marion/assets/` only: gwide_m.jpg / gettys_m.jpg / gettys_m2.jpg are already there. Do NOT touch marion/assets.

## Report (under 250 words)
Each map: centre, zoom, px per km, its key place px; anything missing / LOW accuracy; the proof sheet path.
