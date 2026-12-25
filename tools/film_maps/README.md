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
- `sheets`: the maps that also become desk sheets. `slots`: the six file names the scene builder knows -> your maps (see `kingsmountain/tools/map_slots.py`).

**4. `kit/data/places.py`**: per map the river names to fetch and their widths, woods share, circles kept free of woods, `CREST`, `BORDERS`. The template holds the locked numbers per scale: keep them.
River names for lettering: `SRC` in `kit/river_lines.py`.

**5. Desk sheets**: `desk/places_<sheet>.json` (copy `kingsmountain/desk/places_carolinas.json`; rules: STYLE_LOCK 2j). The least that bakes: `look` "2j", `plate` ["FILM/assets/<map>_m.jpg"], `fs`, `town_k`, `places` [{"key": a GEO.json point, "name", "side", "size"}], `towns` {}, `roads` [], `big_rivers` [], `ridge` {"at": point, "k", "a"}, `key` {"title", "xy", "k", "rows", "miles", "px_per_km"}. Handwork that no script does:
- roads: trace them from a sourced period map and write `research/ROADS_<name>.json` = `{"id": {"source": "...", "acc_m": 5000, "ll": [[lat, lon], ...]}}`; name it in `"roads_file"`. No source, no road.
- towns: one line per town in `desk/towns_2j/make_towns_2j.py` (house count of the date), run it; each town a different picture.
- `ridge.at` = the GEO.json point the small painted ridge starts from; the key plate's empty corner, title and scale.
`desk/make_sheet.py SHEET` and `... SHEET --no-key` (the same sheet without the key, for plates that would cut it) run inside step 6.
Then the 3D desk plates: `desk/README.md`, "Plate mode" (Blender + the licensed kit, outside git).

**Dive art**: the dive page reads `marion/assets/<wide>_m.jpg`, `<wide>_m_close.jpg`, `<close>_m.jpg`, `<close>_m2.jpg` (= the close map's `_m_close.jpg`). After step 6 copy the finished maps there by hand (new names only, never overwrite) and commit them.
The dive needs the close map to be exactly 8x inside the wide one (three zoom steps).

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
Not covered by the script: finding the sources and the river names, tracing roads, choosing towns, the dive art copy, the 3D desk plates.
Second pass (2026-12-25, from PIPELINE.md alone): a zoom 16 field with no creek named came out black with `MAP LOCK OK`; with creeks named, the field (4 to 6 min) and a zoom 11 map with its sheet (one place, no road, no town; 5 min) passed `--deep`.
