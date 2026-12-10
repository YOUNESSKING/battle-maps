## Maps (Wayne #24; `tools/bake_wy.sh`; 2880 x 1620 map px, basemap image 5760 x 3240)

| map | slot | zoom | centre | m / map px | covers | baked for camera s |
|---|---|---|---|---|---|---|
| `hwide` | lowcountry | 12 | 41.232, -73.950 | 28.7 | Tarrytown / Tappan Zee .. Haverstraw Bay .. Stony Point .. Peekskill .. West Point .. Storm King (top edge) | 0.8 |
| `stony` | santee | 15 | 41.238, -73.982 | 3.6 | the fort, the marsh + causeway, King's Ferry, Verplanck's Point / Fort Lafayette, Springsteel's farm, Haverstraw Bay (N part) | 1.6 |
| `green` | blackriver | 14 | 37.227, -76.755 | 7.6 | Green Spring, the causeway, Jamestown, the James + Cobham, Williamsburg (NE) | 1.6 |
| `maumee` | blackmingo | 14 | 41.5295, -83.678 | 7.2 | Fort Deposit / Roche de Boeuf (SW) .. Fallen Timbers .. Fort Miamis (NE) | 1.6 |
| `paoli` | congaree | 14 | 40.035, -75.515 | 7.3 | Wayne's camp, the Admiral Warren + Paoli taverns, Waynesborough, Tredyffrin (Howe's camp), Swedesford + Lancaster roads | 1.6 |
| `east` | edisto | 8 | 39.95, -78.80 | 469 | New York .. Philadelphia .. Williamsburg .. Pittsburgh .. Cincinnati .. Detroit / Lake Erie | 0.8 |

- `stony` is exactly 8x inside `hwide` (z15 vs z12): the dive starts on hwide and lands on stony (Custer's gwide -> gettys pattern). The stony frame is
  hwide map px ~1167..1527 x 686..888 (centre 1347, 787).
- The z12 frame is 46.5 km tall; Tarrytown - Newburgh is 47.6 km, so Newburgh Bay is OFF (top edge ~41.44 = Storm King / Pollepel). West Point is 177 px
  inside the top, Tarrytown 206 px inside the bottom.
- `maumee` is tight N-S: Fort Miamis ~140 px inside the top, Roche de Boeuf ~140 px inside the bottom (the 9.5 km between them fills the frame).
- `green`: Williamsburg ~170 px inside the top, Cobham ~165 px inside the bottom.
- `east`: Lake Ontario's south shore (~43.25 N) is at the very top edge (a sliver of water); a z8 frame centred far enough north to show Ontario loses
  Williamsburg. Lake Erie, Lake St. Clair, the west end of Ontario, Lake Huron/Michigan corners are water (Natural Earth polygons as `ponds`).

## Water (why three sources)
- **The tidal Hudson is broken in the Terrarium DEM** (rectangular z15 tiles of "land" at +1..13 m inside the river, quarry pits below 0 m at Tomkins
  Cove), and NHD has no area polygon for it (and timed out for hours). hwide + stony set `water.nosea` and take the river from the **Census TIGERweb
  Areal Hydrography** polygons (`kit/fetch_areas.py` -> `kit/data/areas_<map>.json`, fed in as `ponds`; reservoirs H2040 and named reservoirs dropped:
  New Croton, Croton Falls, Candlewood, Playland...). maumee: the same (the river with the rapids; nosea).
- **Creeks**: TIGERweb Linear Hydrography by name (`kit/fetch_rivers_tiger.py`, the `kit/fetch_rivers.py` output format). TIGER has no named line for a
  river drawn as an area (Hudson, Maumee): their carved-name lines are hand centre-lines in `kit/river_lines.py` HAND (row mid-points of the polygons).
- **green** keeps the DEM water (the James, the Powhatan / Back River marshes read correctly at z14) + TIGER creeks.
- **east (z8)**: DEM sea (Atlantic, Chesapeake, Delaware Bay); big rivers from Natural Earth 10m (`rivers_east_ne.json`); James from a hand `wet` line
  (Lynchburg - Richmond - Hampton Roads: TIGER had only fragments, NE none); Auglaize + Little Miami from TIGER; Great Lakes from the Natural Earth 10m
  lake polygons (`lakes_east.json`; the DEM puts them at 75-175 m, so they are NEVER water by default).
- **The 1779 Stony Point marsh** (`MARSH_N`, `MARSH_S`): two tidal-marsh lobes from the north and south coves to the surviving marsh pond (OSM way
  106134085) west of the summit, leaving the causeway (today's Battlefield Road line) dry between them: the point reads as "nearly an island".

## Roads (1777-1794 only; no railways anywhere: every `rails` list is empty)
- hwide: the west-shore road (Nyack - Haverstraw - the King's Ferry turn - Doodletown - Fort Montgomery - West Point), the Albany Post Road on the east
  shore (Tarrytown - Croton - Peekskill - the Highlands), the King's Ferry roads on both sides + the ferry (Stony Point - Verplanck's Point).
- stony: the west-shore road (N-S), the road west past Springsteel's farm, the road out over the marsh causeway to the works and the ferry landing,
  Kings Ferry Road east from Verplanck. Ferry landings set ~150 m inland so `snap_bank` finds the shore.
- green: Williamsburg - Jamestown road (OSM Jamestown Road, then over the neck to the island), the causeway = Greensprings Road (Virginia marker) from
  the Jamestown road to Green Spring, Green Spring - Williamsburg (Rt 5 line), north (Centerville Rd), west, Williamsburg - Yorktown / - Richmond exits,
  the Jamestown - Cobham ferry, the Surry road from Cobham.
- maumee: ONE trace, the Legion's line of march down the north-west bank (Fort Deposit - the Fallen Timbers bluff - Fort Miamis - on toward Detroit),
  0.4-1.1 km off the river centre-line. No other roads in 1794.
- paoli: the Lancaster Road (OSM US 30 / Old Lancaster Road line), the Swedesford Road (OSM) from Howe's camp at Tredyffrin, the lane from the Swedesford
  Road to the Admiral Warren (Grey's turn, LOW), the camp lane (Lancaster Road - the camp - the Sugartown road), the Sugartown road, Paoli -
  Waynesborough road south.
- east: New York - Philadelphia (Trenton), Philadelphia - Paoli - Lancaster - Carlisle - Bedford - Pittsburgh (Forbes Road), the King's Highway
  Philadelphia - Baltimore - Alexandria - Fredericksburg - Richmond - Williamsburg - Yorktown, the Albany Post Road. No Ohio military roads baked (Wayne's
  1792-94 road is story: draw it live as a march).

## Towns (baked = permanent names true for the whole period)
- hwide: Peekskill, Haverstraw (small), Tarrytown (small), all labelled. West Point is a fortress, not a town: PLACE "west_point" (live label).
- stony, maumee, paoli: no baked towns (1794 Maumee had none; Paoli was a tavern; no farms baked, STYLE 2f).
- green: Williamsburg (labelled). Jamestown (a few houses in 1781) = PLACE.
- east: New York, Philadelphia, Pittsburgh, Detroit labelled; Williamsburg, Richmond, Baltimore, Lancaster, Albany unlabelled. Cincinnati (founded 1788)
  is NOT baked: PLACE "cincinnati" / "fort_washington" (live), like every fort of the 1790s.

## Relief + woods
- Painted relief only where named: hwide = the Hudson Highlands block; stony = the Stony Point knoll + Buckberg / the Highland foothills to the W;
  maumee = Presque Isle Hill (the bluff at the memorial). green, paoli, east: none (flat / overview).
- ONE woods style (make_w, the Custer look) on every map; density only differs (`w_args` forest: hwide 0.14, stony 0.16, green 0.20, maumee 0.34, paoli
  0.18, east 0.08). Woods kept off: the fort summit, Fort Lafayette, the causeway (stony); Green Spring, Williamsburg, Jamestown; Fort Miamis; the
  two taverns + Waynesborough.

## Uncertain places (see research/GEO_NOTES.md)
Springsteel's farm (+-600 m), the abatis lines, the wading point, Butler's route, the King's Ferry landings, Fort Lafayette (150-300 m), the Vulture
(placeholder, do not caption), Grey's turn at Paoli (800 m), the Paoli tavern (400 m), Green Spring battle lines (500-600 m), Cobham (500 m), the
Fallen Timbers lines (500-600 m), Legionville (800 m), Fort Hamilton (600 m), Fort Greene Ville (500 m).

## Camera scales (checked with the test scenes `scenes-src/test-<map>.js`, one UNIT on a PLACE, snapshot at 2 s)
- hwide: s 0.7-1.4 (wide ink look; tested 0.9 on West Point). The 8x dive lands on stony.
- stony: wide look s 1.2-2.0, close (canopy) look s 2.2-4 (tested 2.6 on the fort). **The fort hill** (land E of the inner abatis) is ~118 x 109 map px
  (~430 x 390 m); the whole peninsula E of the marsh causeway ~253 x 160 map px. At s 2.6 the peninsula fills ~660 x 420 screen px of a 1920 frame.
- green, maumee, paoli: wide look s 1.2-2.0, close look s 2.2-3.5 (tested 2.0 / 2.0 / 2.2).
- east: s 0.7-1.3 (tested 0.9 on Pittsburgh).

## Known compromises
- **Jamestown neck**: the 1781 isthmus to Jamestown Island is drowned in the modern DEM (a ~1.5 km channel); a road ferry there looked wrong, so the
  baked Jamestown road ends at the mainland landing (Glasshouse Point) and the baked ferry runs from there to Cobham. Jamestown Island is a PLACE only.
  If a scene needs the British crossing from the island itself, draw it live.
- Fallen Timbers: the NPS battle ground sits on open ground in the baked woods pattern (density is random); the 1794 forest + storm-felled timber belt
  should be drawn live (or a keep/woods tweak and a re-bake if the owner wants baked timber).
- `south_beach` and `north_side` (stony) sit in the shallow water at the shore (the wading/flank routes), `roche_de_boeuf` is in the river (an islet):
  intended.
- No `Powhatan Creek` caption on the Green Spring marsh (not named in the battle sources); the carved line `powhatan_creek` exists if the facts allow.
