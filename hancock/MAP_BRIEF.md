# Map agent brief: Hancock #26 basemaps (Style W borrow look, LOCK v2 = r22)

You prepare the six basemaps for "Winfield Scott Hancock's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/hancock/`.
`hancock/` is a fresh copy of the Stuart #25 pipeline (`stuart/`), itself Wayne -> Custer -> Longstreet. Its `kit/data/` still holds Stuart's
places/rivers/masks: replace with ours. Never edit anything under `marion/` (except the dive copies below), `research/`, `stuart/`, `custer/`,
`longstreet/` (read freely). `hancock/kit/js` and `hancock/kit/yt_kit.js` are symlinks to marion's LOCKED files: never write through them.
Do not commit or push (the coordinator does). Disk is tight: delete tile caches / scratch at the end (keep final outputs).

## Read first
- `stuart/MAP_BRIEF.md` (the previous brief: same rules, same tools), `stuart/tools/bake_st.sh`, `stuart/OWNER_DECISIONS.md` item 4,
  `custer/OWNER_DECISIONS.md` (maps: gwide/gettys, dive K, void above the wide map), `custer/kit/data/places.py` (the Gettysburg places:
  copy its Gettysburg region verbatim where it fits), `custer/research/GEO.json` + `GEO_NOTES.md`, `stuart/kit/data/places.py`.
- Kit docs: `hancock/kit/README.md`, `hancock/kit/PLACES.md`, `hancock/kit/PLACES_NOTES.md`.

## The six maps (all 2880x1620)
| name | zoom | source | what must be on it | slot |
|---|---|---|---|---|
| `gwide` | z11 | REUSE Custer's (dive start). `custer/assets/gwide.json` etc. + `marion/assets/gwide_m.jpg` / `gwide_m_close.jpg` (Custer's final art). Copy into hancock/assets as `gwide_m.jpg` / `gwide_m_close.jpg` + the json files. Re-bake only if the art is missing. | lowcountry |
| `gettys` | z14 | REUSE Custer's (dive landing; the hook's 2D scene lands on CEMETERY HILL, 39.8218,-77.2295). `marion/assets/gettys_m.jpg` + `gettys_m2.jpg` (= its close art) -> hancock `gettys_m.jpg` / `gettys_m_close.jpg` + jsons. | santee |
| `gburg` | z15 | NEW BAKE: the Gettysburg battlefield close, centre about (39.809, -77.238): Gettysburg town at the top, Cemetery Hill, Culp's Hill, Cemetery Ridge, the Copse of Trees / the Angle, the Emmitsburg Road, the Taneytown Road, the Baltimore Pike, Seminary Ridge + the Lutheran Seminary, the Peach Orchard, the Wheatfield, Devil's Den, Little Round Top, Big Round Top (bottom edge), Plum Run, the Codori farm, the Klingle farm, the Trostle farm. Move 2 (2 Jul: the 1st Minnesota at Plum Run) and move 3 (3 Jul: Pickett's Charge, Seminary Ridge -> the Angle) both play here. Open farmland between the ridges (that's the story: the charge crossed ~1.3 km of open fields); woods on Culp's Hill, the Round Tops, Seminary Ridge (Spangler's / McMillan woods), Rose Woods; light elsewhere. MUST use the SAME woods style / w_args family as Custer's `gettys` so the hook and the moves look like one region. | blackriver |
| `wburg` | z14 | NEW BAKE: Williamsburg, 5 May 1862, centre about (37.262, -76.675): Williamsburg town (1862 extent small), Fort Magruder on the Williamsburg/Yorktown road fork (~37.255,-76.69), the line of redoubts across the Peninsula, Cub Dam Creek / Cub Creek dam + Jones's Mill pond on the Confederate left (the redoubts Hancock took, ~2.5-4 km NE of Fort Magruder), Queens Creek to the north (to the York), College Creek to the south, the Yorktown Road, the Hampton (Lee's Mill) Road. Woods + open fields; the York River upper right if in frame. Same woods style family (light-medium). Get the redoubt / dam coordinates from the research files if present (`hancock/research/FACTS_A.md`), else NPS/ABT/HMDB. | blackmingo |
| `penwide` | z11 | REUSE Stuart's (`stuart/assets/penwide*` incl. _m / _m_close, tracked in git): the Peninsula wide, for the McClellan advance Yorktown -> Williamsburg. | congaree |
| `east` | z8 | REUSE Stuart's (`stuart/assets/east*`): overview Virginia-Maryland-Pennsylvania for transitions (Peninsula -> Gettysburg; Spotsylvania 1864 line). | edisto |

## Rules
- Only names true for 1862-64 baked (no modern towns, roads, reservoirs, golf courses, the modern Williamsburg sprawl or Busch Gardens).
  Battlefield features (farms, ridges, the Copse of Trees, the Angle, redoubts, dam, mill) = PLACES (live labels, not baked). Period roads (hand-pressed
  ruts), period railroads where true (Gettysburg Railroad east-west through the town + the unfinished railroad cut west of town; no railroad at
  Williamsburg in 1862). No trees beyond the locked woods; no modern reservoirs (STYLE_LOCK 2c).
- Bake chain = Stuart's: copy `tools/bake_st.sh` to `tools/bake_hc.sh` with our two new maps; `tools/bake.py`, `tools/bake_hd.py`, `tools/make_land.py`,
  `kit/fetch_rivers.py` / `kit/fetch_rivers_tiger.py`, `kit/fetch_areas.py`, `kit/river_lines.py`, `tools/make_w_all.sh` (`kit/make_w.py` + `kit/make_m.py`),
  `tools/map_slots.py`, `tools/maps_proof.py`. `kit/data/places.py`: REPLACE with ours (same format: MAPS + PLACES + RIVER_LINES; points via `G()` from
  `hancock/research/GEO.json`, which you write, Custer format, each point with src + acc_m). The reused maps still need their MAPS/PLACES entries.
- The DIVE reads maps from `marion/assets/` only. gwide_m.jpg / gettys_m.jpg / gettys_m2.jpg are ALREADY there (Custer's): use them, never overwrite.
- Update `tools/map_slots.py` (SLOTS: lowcountry gwide, santee gettys, blackriver gburg, blackmingo wburg, congaree penwide, edisto east) and run it.
  Write `kit/PLACES.md` (the PLACE keys + px coordinates per map, for the scene agents), and in it the px position of: Cemetery Hill, Culp's Hill,
  Cemetery Ridge (a line), the Angle, the Copse of Trees, Seminary Ridge (a line), Spangler's woods (Pickett's start), the Emmitsburg Road (a line),
  Plum Run, Little Round Top, Peach Orchard, Wheatfield on gburg (+ Cemetery Hill on gettys and gwide); Fort Magruder, the redoubts, Cub Dam Creek,
  Williamsburg on wburg.
- Proof: `tools/maps_proof.py` -> `hancock/build/maps_proof.jpg`. LOOK at every map: rivers/creeks in place, names right, no modern features,
  roads with no dead ends, labels not on water, gburg's open fields between the ridges clearly open.

## Report (under 250 words)
Each map: centre, zoom, px per km, what is on it, anything LOW accuracy. The proof sheet path.
