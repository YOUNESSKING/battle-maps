# Maps for a new film (THE MAP LOCK, STYLE_LOCK 2k)

One chain makes every map; nobody paints. All commands from the repo root. `FILM` = the film's folder.

```bash
pip install scikit-image opencv-python-headless scipy pillow fonttools brotli    # scikit-image is not in setup.sh
bash tools/film_maps/new_film.sh FILM        # 1. clone the map part (existing files are kept)
#    2. FILM/research/GEO.json, 3. FILM/maps.json, 4. FILM/kit/data/places.py, 5. FILM/desk/places_<sheet>.json (below)
python3 tools/film_maps/make_maps.py FILM    # 6. everything, in order, with the bake record (or: ... FILM MAP for one map)
#    7. LOOK at FILM/build/maps_proof.jpg and at every desk/sheets/<sheet>/sheet.jpg
python3 tools/check_map_lock.py FILM --deep  # 8. must print MAP LOCK OK
```

**2. `research/GEO.json`**: `{"points": {"key": {"ll": [lat, lon], "src": "...", "acc_m": 300, "note": "what it was on the date"}}, "lines": {"key": {"ll": [[lat, lon], ...], "src": "..."}}}`. No place without a source.

**3. `maps.json`** (example: `kingsmountain/maps.json`). Per map: `kind`, `lat`, `lon`, `zoom`, and
- `survey_dem`: true for the closest battle map (USGS 3DEP; needed above zoom 14, the open tiles end at zoom 15). USA only.
- `hu4`: the USGS subregions (4 digits) the map touches; find them on the USGS "hydrologic unit" map. Empty = no river fetched, and then the map comes out BLACK: the locked painter needs at least one river or creek inside every map (`nhd` + `rivers` in places.py). On a zoom 16 field name several creeks: only some are in the data under that name (the chain prints which were not found).
- `smooth`: 2.2 at zoom 9, 1.4 at zoom 7, nothing closer. `natural_earth`: true at zoom 7 or wider, or outside the USA.
- `border`: true draws the lines of `BORDERS` (places.py).
- `relief_as`: the Kings Mountain map of the same scale: `kmridge` z16, `km14` z14, `kmwide` z11, `carolinas` z9, `east` z7.
- `crest`: true = the battle height is painted along `CREST` (places.py); false = only the real ground. Applies to `kmridge` / `km14`.
- `art`: a committed picture that IS the map (the dive art); then only its masks are made.
- `dive`: `{"wide": map, "onto": map}` = this map is the cloud dive's close map (below, "The cloud dive's pair"); its `lat`, `lon`, `zoom` are written by the chain.
- `sheets`: the maps that also become desk sheets. `slots`: the six file names the scene builder knows -> your maps (see `kingsmountain/tools/map_slots.py`).

**4. `kit/data/places.py`**: per map the river names to fetch and their widths, woods share, circles kept free of woods, `CREST`, `BORDERS`. The template holds the locked numbers per scale: keep them.
River names for lettering: `SRC` in `kit/river_lines.py`.

**5. The home sheet** (the map on the desk): `desk/places_home.json`, started for you by `new_film.sh` with what each entry wants. **The rules are STYLE_LOCK 2j, "THE RECIPE" (R1 to R15, worked example and inputs: `research/style_tests/home_map_rules/`).** It is the map `home` of `maps.json`: always zoom 9, its centre chosen so the story's five to seven places fill the middle 1800 x 1145 map px; never the dive's zoom 11 map (few rivers, thin woods: a bare sheet). After the bake: `python3 tools/check_home_map.py FILM` = `HOME MAP OK`, then `python3 tools/film_maps/show_home.py FILM home OUT.jpg` and look at it beside `research/style_tests/map_six_places/out_whole_sheet_2700.jpg`. Handwork that no script does:
- places: five to seven, each a point of `GEO.json` with its source; the battle first.
- rivers: every river of the region in `kit/data/places.py` (the Carolinas: the list `_CA` of the Kings Mountain file).
- roads: trace them from a sourced period map and write `research/ROADS_<name>.json` = `{"id": {"source": "...", "acc_m": 5000, "ll": [[lat, lon], ...]}}`; name it in `"roads_file"`. No source, no road.
- towns: one line per town in `desk/towns_2j/make_towns_2j.py` (house count of the date, a palisade for a fortified post), run it; each town a different picture, beside its river, never over it.
- `ridge.at` = the GEO.json point the small painted ridge starts from; the key plate's empty corner, title and scale.
`desk/make_sheet.py SHEET` and `... SHEET --no-key` (the same sheet without the key, for plates that would cut it) run inside step 6.
Then the 3D desk plates: `desk/README.md`, "Plate mode" (Blender + the licensed kit, outside git).

**The cloud dive's pair** (a wide map and a close map exactly 8x inside it): the chain makes it. In `maps.json` the close map is `"close": {"kind": "dive", "dive": {"wide": "wide", "onto": "field"}, "hu4": [...], "relief_as": "km14", "crest": false}`: no `lat`, `lon`, `zoom`. `make_maps.py` computes them (the centre of `onto`, the zoom of `wide` + 3 = exactly 8x) and writes them into `maps.json`; it stops before baking if that window would leave the wide map. When every map is made it checks the pair and prints `DIVE PAIR OK` (or `DIVE PAIR BROKEN: ...`: not 8x, outside the wide map, a picture missing or black), copies `assets/<wide>_m.jpg`, `<wide>_m_close.jpg`, `<close>_m.jpg` and `<close>_m_close.jpg` to `marion/assets/FILM_<wide>_m.jpg`, `FILM_<wide>_m_close.jpg`, `FILM_<close>_m.jpg`, `FILM_<close>_m2.jpg` (where the dive page's `make_assets.py` reads them; the film's name is in the file name, so no other film's art is touched) and writes `maps.wide`, `maps.wideSize`, `maps.close`, `maps.closeBox` and `target` into `FILM/dive/films/FILM_clean.json`. The rule: `closeBox` = the close map's window in wide-map px = `[close origin / 8 - wide origin, 360, 202.5]` (origins = `origin_world_px` of `assets/<map>.json`), `target` = its centre. `gradeMatch` and `landKey` of that file stay measured by hand (`research/look_lock_stylew/LOCK.md`). Only the pair again: `make_maps.py FILM --finish-only`. Both maps need water inside, like every map.
Kings Mountain's own pair (`kmwide`, `km14`) was NOT made this way: both are pictures the test film baked into `marion/assets` (their river file is lost), copied in as `art`.

## What is fetched, and from where
| What | From | Note |
|---|---|---|
| relief tiles | s3.amazonaws.com/elevation-tiles-prod (open data) | cached in `tools/.tiles` |
| survey DEM | elevation.nationalmap.gov 3DEPElevation (public domain) | `survey_dem` maps |
| rivers | prd-tnm.s3.amazonaws.com NHD GeoPackages (public domain), 0.2-0.5 GB each, deleted after reading | the older `kit/fetch_rivers.py` asks the map service, which was down on 2026-12-23 |
| rivers and lakes, small scale | Natural Earth 10m on raw.githubusercontent.com (public domain) | `natural_earth` maps |
| period maps for roads | Library of Congress: slow, one request at a time | by hand |

Generic User-Agent (`map-kit`), nothing about the project in a request, one fetcher at a time, back off on HTTP 429. Wikimedia Commons is not fetched.

## What repeats
Every random number has a fixed seed. **The same inputs give the same file, byte for byte.** The woods are placed around the rivers, so a river file with other vertices moves every clump: same look, other trees.
So `kit/data/rivers_*.json` and `ne_lakes.json` are committed with the film (add them to its `.gitignore` exceptions with `maps.json` and `maps_record.json`), and `make_maps.py` uses them unless told `--fetch-rivers`.
Other versions of numpy / scipy / OpenCV / Pillow may change pixels; the versions are in `maps_record.json`.

## When the check fails
- *missing files*: maps are not in git. Run `make_maps.py FILM`.
- *a black map* (`make_maps.py` stops on it since 2026-12-25; the lock check does NOT see it): no water inside the map. Name a creek, delete `kit/data/rivers_<map>.json`, run the map again.
- *not the file the chain wrote* / *changed after the maps were made*: run `make_maps.py FILM MAP` again. Never repair a map by hand.
- *not the locked painter*: take the file back from `kingsmountain/` or `littlebighorn/`. A new painter needs the owner.
- *the scene shows another version*: build that scene again.

## Tried on a new place (2026-12-24)
An empty folder for the Cowpens ran through these steps to `MAP LOCK OK`: a zoom 16 battle map without a crest line, a zoom 11 map with its desk sheet, one road from `roads_file` (about 5 minutes a map on 4 cores).
Not covered by the script: finding the sources and the river names, tracing roads, choosing towns, the 3D desk plates (the dive pair is covered since 2026-12-25).
Second pass (2026-12-25, from PIPELINE.md alone): a zoom 16 field with no creek named came out black with `MAP LOCK OK`; with creeks named, the field (4 to 6 min) and a zoom 11 map with its sheet (one place, no road, no town; 5 min) passed `--deep`.
