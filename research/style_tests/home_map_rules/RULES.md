# The home map: rules to remake it (25 Dec 2026)

**Status: LOCKED by the owner on 25 Dec 2026 ("lets make them in style lock") after he saw `compare_sheet.jpg`. The rule is STYLE_LOCK 2j, "THE RECIPE"; this file is its full text and worked example. New films start with it (`tools/film_maps/` templates) and `tools/pipeline_check.py` runs the check as the gate `home`.**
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
  of the width, names on both halves (not all the weight on one side), no road skimming an edge of the window, one corner
  left empty for the key. The rest of the 2880 x 1620 sheet is room for the camera to travel.
  (A story wider than about 400 km gets a second, far sheet with the zoom 7 recipe; the home map stays zoom 9.)
- **R3. Every river of the region is named** in `places.py` (`nhd` + `rivers`, big rivers first; for the Carolinas the 84
  names of `kingsmountain/kit/data/places.py`). Fewer than 20 = a bare sheet. No reservoirs.

**What is laid on it** (the ten rules of STYLE_LOCK 2j, with their numbers)
- **R4. Five to seven printed names, no more.** The battle is the one red ring, its name at rank 1.30; towns 1.0; lesser
  places 0.9 (`size` 240 / 185 / 165 in `desk/places_home.json`). One lettering. Any other name the script speaks is in the
  config with `"hidden": true` and lands on its word. A place nobody speaks has no name. **A name never lies on a road, a
  junction, the border or a river mouth:** move it with `side` or `ldx` / `ldy` until it stands on open ground.
- **R5. Painted towns, each one different, at least three.** One line per town in `desk/towns_2j/make_towns_2j.py`: the house
  count of the date, its streets, what it was, and the source. A camp, a ford or a pasture is a dot, never a town.
  **Drawn as it was on the date:** a fortified post gets its palisade, with a gate where each road passes (`palisade2` in
  the town tool); two posts of the same kind are drawn the same way. **A town on a big river stands beside the river,
  never over it:** move its picture with `dx` / `dy` and say so in `why` (film overlays then aim at the picture); its roads
  end at its gate, the wall is open only where a road passes, it hugs the houses, and the woods are cleared under it
  (`keep` in `places.py`). A dot for a camp stands on the camp's own bank (`xy`).
- **R6. One joined road network from sourced traces** (`research/ROADS_home.json`: `source`, `acc_m`, `ll`; "no source, no
  road"). Every painted town is on it, or its entry says `"no_road": "why"`. No road ends in the open: it ends at a town, at
  a junction or at the sheet's edge (so a town at a road's end is painted, and named if it is inside the home window).
  Nothing is bent toward a marker. Lanes through woods are cut by the painter. **A trace is read against its own source
  note:** if the note says "south side of the river" and the line clips the river, the vertex is moved inside `acc_m` and
  the entry gets a `fix` line. **A road that reads as an error is left out** (a hairpin in open country whose other branch
  is not traced) and goes in `_not_drawn` with the reason.
- **R7. Crossings checked against the date.** Every river that was forded or ferried goes in `big_rivers`: the road bed stops
  at each bank. A bridge only with a source.
- **R8. The border of the date, whole,** from the researched line in `GEO.json` (`"border": {"line": ...}`), light dashes.
- **R9. A small painted ridge only when the battle was fought on a height** (`ridge`). The Cowpens was a pasture: none.
- **R10. The key plate sits in an empty corner of the home window** (not of the sheet), about 30 % of the window wide
  (`k` 0.95, the reference's width), clear of every name and town. Title = region and year; rows = only the line kinds really printed; the scale is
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
- **R14. Look.** `python3 tools/film_maps/show_home.py FILM home OUT.jpg` (whole view) and
  `... --win X Y 900 506.25 --out 1920 1080 --font 60 --ring 29` (closer view), beside the reference picture.
- **R15. Two critics** (map design; viewer and history) score the still against the reference before any scene uses the
  sheet. Below 8.5 from either: fix what is laid on the map and ask again. The base is not repainted.

## What stays handwork (no script does it)
Choosing the five to seven places; a source for every point; tracing the roads from a period map; one line per town.

## The test: a new battle by these rules
The Carolinas in January 1781, the Cowpens as the ring: `cowpens_whole_2700.jpg`, `cowpens_closer_1920.jpg`,
`cowpens_closer_south_1920.jpg`, and beside the reference in `compare_sheet.jpg`. Made in a scratch film folder with
`tools/new_film.sh`, the inputs in `cowpens_inputs/`, the Kings Mountain film's committed river file, its sourced road
traces and town pictures, and nothing else. A bake is about 6 minutes, the sheet 90 seconds. `MAP LOCK OK`, `HOME MAP OK`.
- Places (7 names): The Cowpens (ring), Charlotte, Winnsboro, Camden, Ninety Six (painted towns), Gilbert Town (hamlet),
  Cheraw (dot: Greene's camp across the Pee Dee, hmdb.org marker 38044). Painted without a name, off the home window,
  because a road ends there: Hillsborough and Bethabara.
- Towns as they were that winter: Camden inside its log palisade, set beside the Wateree with both roads at its west gate;
  Ninety Six in its stockade with the gate on the Congarees road (the Star Fort was still being dug: not drawn).
- Roads: the twelve Mouzon 1775 traces the Kings Mountain film prints. One vertex pair of the Ninety Six road moved 3.3 km
  south so the road stays south of the Saluda, as its source says (`fix` in `cowpens_inputs/ROADS_home.json`).
- Honest gaps (`_not_drawn`): no road is drawn to the Cowpens (the Green River Road has no sourced trace in hand; a Cowpens
  film traces it first), none to Cheraw, and Mouzon's "Path from the Cherokees" is left out (its sharp bend in open country
  read as an error). No march is printed (R12).

## The critics on the test
Two fresh critics (map design; viewer and history), told that the reference is 9.
| round | design | viewer + history | what changed before it |
|---|---|---|---|
| 1 | 7.5 | 8 | first picture: six places, fourteen roads, key at k 1.12 |
| 2 | 8.5 | 8.5 | view re-centred; the film's twelve roads (no hairpin); names clear of roads; Gilbert Town named; key at the reference's width; Camden in its palisade beside the river; Ninety Six's gate on its road; that road south of the Saluda; Cheraw's dot on its own bank |
| 3 | not scored | not scored | the two faults both critics named in round 2: Camden's palisade made tight, with one opening where both roads arrive, and the woods cleared under it; the view moved a little south so no road fork is cut by the top edge |

Round 2, both critics: Cheraw, Gilbert Town, Ninety Six, the names and the border now stand at the reference's level, and
nothing on the map is false. **What still keeps it half a point under the reference: the ring is joined to nothing.** The
reference has a road beside its ring, a ridge and the march; the Cowpens has no sourced road in hand. A real Cowpens film
traces the Green River Road first and lays its march over the sheet.

Round 1 found nothing wrong with the paint. Every fault was a placement or a fact, and each became a line in the rules
above: the main name on a road crossing; the weight all on one side and a road skimming the top edge; the key too heavy;
a hairpin that read as an error; Camden painted over its river and without its palisade; a stockade gate facing no road;
a road clipping a river its source keeps it south of; a camp's dot standing in the water.

**Left alone on purpose (the painter's behaviour, the same in the 9 out of 10 reference; changing it is a painter change
and needs the owner):** border dashes are dim where they pass under woods, a dash greys where the line crosses a road in
a wood, and the "Road" swatch in the key is flat stripes.

## To make the test again
`bash tools/film_maps/new_film.sh zz_homemap_test`; from `cowpens_inputs/` copy `GEO.json` and `ROADS_home.json` to
`research/`, `maps.json` to the folder, `places.py` to `kit/data/`, `places_home.json` to `desk/`, `make_towns_2j.py` and
the two `_1781.png` towns to `desk/towns_2j/`; copy `kingsmountain/kit/data/rivers_carolinas.json` to
`kit/data/rivers_home.json` and `kingsmountain/desk/towns_2j/*.png` to `desk/towns_2j/`; then R13 and R14
(closer views: `--win 1000 290 900 506.25` and `--win 1130 670 900 506.25`).
