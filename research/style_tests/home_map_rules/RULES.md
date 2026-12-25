# The home map: rules to remake it (25 Dec 2026)

**Status: a PROPOSAL. Nothing here is a lock until the owner approves the picture (`compare_sheet.jpg`).**
Owner, 25 Dec 2026: "the map is not like the first film... we created the map here through critics. We achieved 9 out of 10
from critics. Can you maybe go to those round critics and create rules to remake it, and maybe try to make one sheet or one
map and show it to me here. Then we'll try to lock it."

The map he means: `research/style_tests/map_six_places/out_whole_sheet_2700.jpg` (six critic rounds, 9 and 9; STYLE_LOCK 2j).
The map that was not like it: the desk map of the pipeline's test film (`research/pipeline_proof/opening_proof_sheet.jpg`).

## Why the test film's map came out bare
1. **The new-film template has no home map.** It makes a battle map, the dive's wide map (zoom 11) and the dive's close map,
   and the zoom 11 map was also used as the desk sheet. At zoom 11 the country has few rivers and thin woods: a plain sheet.
   The approved map is a zoom 9 region map (250 m per map px) with every river of the region.
2. **The written minimum was "the least that bakes":** one place, no town, no road. It passed `MAP LOCK OK`, because that
   check only asks whether the locked chain made the file.
3. **No rule gave the numbers:** how wide the view is, how many places, how big the names, where the key goes.

## The rules (R1 to R15)
Each is from the six critic rounds or from this test. The base painting is never touched (STYLE_LOCK 2k): these rules only
choose the window and what is laid on it. Commands are from the repo root; `FILM` = the film's folder.

**The sheet**
- **R1. The home map is its own map, called `home`, with the zoom 9 recipe.** In `maps.json`:
  `"home": {"kind": "desk", "lat": .., "lon": .., "zoom": 9, "border": true, "smooth": 2.2, "hu4": [...], "relief_as": "carolinas"}`
  and `"sheets": ["home"]`. In `kit/data/places.py`: `_Z9`, woods `W2(0.54, 5)`. Never the dive's zoom 11 map.
- **R2. The home view is the middle window, 1800 x 1145 map px (about 450 x 290 km).** Choose `lat`, `lon` so the story's places
  fill it: every named place between 8 % and 92 % of its width and 10 % and 90 % of its height, the battle in the middle 60 %
  of the width, one corner left empty for the key. The rest of the 2880 x 1620 sheet is room for the camera to travel.
  (A story wider than about 400 km gets a second, far sheet with the zoom 7 recipe; the home map stays zoom 9.)
- **R3. Every river of the region is named** in `places.py` (`nhd` + `rivers`, big rivers first; for the Carolinas the 84
  names of `kingsmountain/kit/data/places.py`). Fewer than 20 = a bare sheet. No reservoirs.

**What is laid on it** (the ten rules of STYLE_LOCK 2j, with their numbers)
- **R4. Five to seven printed names, no more.** The battle is the one red ring, its name at rank 1.30; towns 1.0; lesser
  places 0.9 (`size` 240 / 185 / 165 in `desk/places_home.json`). One lettering. Any other name the script speaks is in the
  config with `"hidden": true` and lands on its word. A place nobody speaks has no name.
- **R5. Painted towns, each one different, at least three.** One line per town in `desk/towns_2j/make_towns_2j.py`: the house
  count of the date, its streets, what it was, and the source. A camp, a ford or a pasture is a dot, never a town.
- **R6. One joined road network from sourced traces** (`research/ROADS_home.json`: `source`, `acc_m`, `ll`; "no source, no
  road"). Every painted town is on it, or its entry says `"no_road": "why"`. No road ends in the open: it ends at a town, at
  a junction or at the sheet's edge (so a town at a road's end is painted even if it has no name). Nothing is bent toward a
  marker. Lanes through woods are cut by the painter.
- **R7. Crossings checked against the date.** Every river that was forded or ferried goes in `big_rivers`: the road bed stops
  at each bank. A bridge only with a source.
- **R8. The border of the date, whole,** from the researched line in `GEO.json` (`"border": {"line": ...}`), light dashes.
- **R9. A small painted ridge only when the battle was fought on a height** (`ridge`). The Cowpens was a pasture: none.
- **R10. The key plate sits in an empty corner of the home window** (not of the sheet), about a third of the window wide
  (`k` 1.1), clear of every name and town. Title = region and year; rows = only the line kinds really printed; the scale is
  measured (`px_per_km` = 1000 / metres per map px: 3.973 at latitude 34.6, not a round 4). Views that show the whole sheet
  use `sheet_nokey.jpg`.
- **R11. One size.** `fs` 1.0 and `town_k` 1.0: roads, lanes, border and towns are the reference's size in every view. Only
  names and markers follow the view (whole view at 2700 wide: names 103 px at rank 1.0, ring radius 41; closer view at
  1920 wide: 60 px and 29).
- **R12. Nothing false.** Story routes (a march, a pursuit) are the film's overlays on their words; a printed road never
  stands in for one. A road with no sourced trace is not drawn, and the gap is written down (`_not_drawn` in the roads file).

**Proof, in this order**
- **R13.** `python3 tools/film_maps/make_maps.py FILM home` (about 6 minutes), `python3 tools/check_map_lock.py FILM --deep`
  = `MAP LOCK OK`, then `python3 tools/check_home_map.py FILM` = **`HOME MAP OK`** (it counts R1 to R10; on a bare sheet
  like the test film's it prints ten findings).
- **R14. Look.** `python3 research/style_tests/home_map_rules/show_home.py FILM home OUT.jpg` (whole view) and
  `... --win X Y 900 506.25 --out 1920 1080 --font 60 --ring 29` (closer view), beside the reference picture.
- **R15. Two critics** (map design; viewer and history) score the still against the reference before any scene uses the
  sheet. Below 8.5 from either: fix what is laid on the map and ask again. The base is not repainted.

## What stays handwork (no script does it)
Choosing the five to seven places; a source for every point; tracing the roads from a period map; one line per town.

## The test: a new battle by these rules
The Carolinas in January 1781, the Cowpens as the ring: `cowpens_whole_2700.jpg`, `cowpens_closer_1920.jpg`, and beside the
reference in `compare_sheet.jpg`. Made in a scratch film folder with `tools/new_film.sh`, the inputs in `cowpens_inputs/`,
the Kings Mountain film's committed river file, sourced road traces and town pictures, and nothing else. First bake to
picture: about 8 minutes. `MAP LOCK OK`, `HOME MAP OK`.
- Places: The Cowpens (ring), Charlotte, Winnsboro, Camden, Ninety Six (painted towns), Cheraw (dot: Greene's camp across
  the Pee Dee, hmdb.org marker 38044). Painted without a name because a road ends there: Gilbert Town, and Hillsborough and
  Bethabara off the top of the home window.
- Roads: the twelve Mouzon 1775 traces the Kings Mountain film prints, plus the Charlotte path to the Fishing Creek
  crossroads and Mouzon's "Path from the Cherokees" (its sharp bend west of Ninety Six is the source's, by Duett's Corner).
- Honest gaps: no road is drawn to the Cowpens (the Green River Road has no sourced trace in hand; a Cowpens film traces
  it first), and no march is printed (R12).

To make it again: `bash tools/film_maps/new_film.sh zz_homemap_test`, copy `cowpens_inputs/` over it (`GEO.json` to
`research/`, `maps.json` to the folder, `places.py` to `kit/data/`, `places_home.json` to `desk/`), copy
`kingsmountain/kit/data/rivers_carolinas.json` to `kit/data/rivers_home.json`, `kingsmountain/research/ROADS_carolinas_B.json`
to `research/ROADS_home.json` and `kingsmountain/desk/towns_2j/*.png` to `desk/towns_2j/`, then R13 and R14.
