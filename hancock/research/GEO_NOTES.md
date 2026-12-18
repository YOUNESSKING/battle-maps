# GEO notes (map agent, Hancock #26, 2026-12-18)

Coordinates are [lat, lon]. File: `GEO.json` = Custer's `ecf/*` + `east/*` points (gwide, gettys art) + Stuart's points / lines (penwide, east art;
Stuart wins on `east/*`) + NEW `gburg/*` and `wburg/*` points and lines. Every new point has `src` + `acc_m`; "derived LOW" = an estimate.
Overpass was not used. New data: OpenStreetMap API `/map?bbox=` tiles (0.02 deg gburg, 0.03 deg wburg, cached in the scratchpad, 1.2 s apart),
Nominatim, Wikipedia (Fort Magruder, Battle of Williamsburg), Historical Marker Project / HMdb snippets (HMdb itself is behind a Cloudflare wall).
Roads = OSM ways by name, routed (Dijkstra) between two end points and Douglas-Peucker simplified (6 m); joined exactly in `kit/data/places.py`.

## gburg (Gettysburg field, z15)
- All ridges / farms / hills are NPS-tagged OSM nodes or buildings (acc 20-120 m): Cemetery Hill, East Cemetery Hill, Culp's Hill, the Copse of
  Trees (tree node), the Bloody Angle (locality), High Water Mark, Ziegler's Grove, Leister house (Meade HQ), Codori barn, Klingel house (OSM
  spelling; the farm is "Klingle" in most books), Rogers orchard, Sherfy house, the Peach Orchard, Trostle barn, Stony Hill, Rose house, Houck's Ridge,
  Devil's Den, both Round Tops (peaks), Spangler's Woods (locality, Pickett's start), the Virginia monument, Schmucker Hall (Lutheran Seminary).
- `hancock_wounded` = the "US General Hancock wounded" marker (39.8088,-77.2370), 3 Jul.
- MEDIUM / LOW: `wheatfield` (no OSM polygon; NPS park map, +-150 m), `first_minnesota` (the 2 Jul monument on Hancock Avenue, not tagged in OSM;
  +-150 m), `plum_run` (the OSM Plum Run stream way where the 1st Minnesota struck; the run is a line, the point is its mid-reach).
- Roads: Baltimore Street / Pike, Steinwehr Avenue + Emmitsburg Road (Steinwehr Ave IS the 1863 Emmitsburg Road in town), Taneytown Road +
  S. Washington St, Fairfield (Hagerstown) Road, Chambersburg Pike, Mummasburg, Carlisle, Harrisburg (hand, LOW, only ~0.5 km in frame), York Pike,
  Hanover Road, Millerstown + Wheatfield Road (W end past -77.266 hand LOW), the Trostle lane (United States Ave line, +60 m), Granite Schoolhouse Lane.
  No park avenues (Hancock / Sedgwick / Confederate Aves are post-war).
- Railroads: the 1858 Gettysburg Railroad = the OSM Hanover Subdivision E of the depot (Lincoln station, 39.8320,-77.2310) = `rail`;
  W of the depot the track runs on the 1863 unfinished grade through the Railroad Cut = `grade` (the cut is ~240 m N of gburg's top edge).
- Woods (`gburg/woods_*` lines): 33 OSM natural=wood / landuse=forest polygons on the park (the NPS keeps the 1863 woodlot outlines: Rose Woods,
  Biesecker, Trostle, Pitzer / Spangler's, McMillan, Herbst, Culp's Hill, Powers Hill, Wolf Hill ...) + Big Round Top (380 m circle) and Little Round
  Top's east slope (its west face was cleared in 1863). Left out on purpose: the brush along Plum Run in the charge field (OSM 795888923) and
  small modern patches by Cemetery Hill / the Seminary, so the fields of the charge stay open.
- Modern features in the DEM relief: the Valley Quarries pit by the Baltimore Pike (39.800,-77.205) and the US 15 bypass embankment E of Culp's
  Hill show as faint relief only (the Style W art hides most of it); nothing modern is drawn.

## wburg (Williamsburg 5 May 1862, z14)
- `fort_magruder` = Redoubt 6: Wikipedia 37.26397,-76.66630 (remnant on Penniman Road's SE side at Queens Creek Road); the Yorktown and Hampton
  (Lee's Mill) roads "converged about 600 feet southeast of the fort" -> `FORK` (37.2628,-76.6650) in places.py, LOW +-150 m.
- `cub_creek_dam` = OSM Jones Mill Pond Dam (way 984368036, under the Colonial Parkway; HAER VA-48-G: the parkway rides the colonial mill dam).
  Wikipedia: Hancock "crossed Cub's Creek at the point where it was dammed to form the Jones' Mill pond". `jones_mill_pond` polygon from OSM (TIGER
  has none) is baked as water. Cub Creek ("Cub Dam Creek") runs N from the dam to Queens Creek.
- `redoubt_12` = Historical Marker Project "Redoubt 12" (37.28297,-76.65067, New Quarter Park), acc ~120 m.
- `redoubt_11` LOW (+-300 m): HMdb text puts it "across the Colonial Parkway from Redoubt 12" (the parkway runs 150 m S of R12); the redoubt Hancock held.
- `redoubt_14` LOW (+-300 m): placed at the W end of the dam (it guarded the crossing). `redoubt_13` LOW (+-400 m): a marker says R13 "faces along
  Cub Dam Creek ... extreme northern end", ~half a mile N of R12. Sources disagree on which of 13 / 14 sat on the creek.
- `redoubt_1/2`: Redoubt Park (OSM way 576150200, where 1 and 2 survive; R1 "behind Quarterpath Road"). `redoubt_3..5` and `redoubt_7..10` are
  evenly spaced between R2, R6 and R11 (14 redoubts 600-800 yd apart, Wikipedia): LOW +-500 m, no survey found. `early_attack_field` = derived
  (the field between R9 and R11).
- Roads LOW where noted: York Street + Penniman Road = the Yorktown road to the fort (OSM); E of the fork the Yorktown road is a hand line to the
  Old Williamsburg Road (OSM) and on toward Yorktown; the Hampton road = the US 60 line from the fork S (Hooker's road); Quarterpath Road, Capitol
  Landing Road, Richmond Road, Jamestown Road, Duke of Gloucester Street (OSM / hand); `hancock_dam_road` is a hand LOW trace (Yorktown road -> E side
  of the pond -> over the dam -> R14 -> R11 -> back to the fork). No railroad (none in 1862).
- Water: the James and the York are TIGERweb areas (the DEM is broken there, -24000 m pits); creeks from TIGER lines ("Queen Creek" = Queens Creek,
  College, Cub, Kings, Mill, Skiffes, Halfway, Felgates, Indian Field). Dropped as modern: Waller Mill Reservoir, Queens Lake, Lake Powell, Lake
  Matoaka, the Kingsmill / country club ponds. Kept: Tutters Neck Pond (named in the Fort Magruder accounts) + Jones's Mill pond.
