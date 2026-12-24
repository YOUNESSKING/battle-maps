# Inputs of bake_ridge.py (the bake window only)

Run from `kingsmountain_test/`: `python3 battle_desk/bake_ridge.py --tag NAME` -> `battle_desk/build/ridge_bake_NAME.jpg` (5760 x 3240).
It also reads `research/style_tests/map_six_places/print_base.jpg`, `research/style_tests/roads_towns/texture/make_texture.py`,
`research/style_tests/banners_units_camps/camps/make_camp.py` and `battle_desk/ground.json` (all in the repository).

| File | What | Grid |
|---|---|---|
| `kmridge_elev_window.npz` | array `elev`, int16, height in metres x 20 (0.05 m steps): USGS 3DEP surface, the film's kmridge grid (public domain) | 1920 x 1080 cells, 0.975 m per cell, north up; covers kmridge map px x 960 to 1920, y 470 to 1010 (2 cells per map px; 1 map px = 1.95 m) |
| `woods_w_window.png` | the film's own woods mask for kmridge (white = wood), same window and grid | 1920 x 1080 |
| `rivers_kmridge.json` | the film's stream lines (USGS NHD flowlines, public domain), name -> lines of [lat, lon] | web mercator zoom 16; map px = world px minus (4594501, 6636551) |

The print is 5760 x 3240: 6 print px per map px, 0.325 m per print px. Modern cuts in the surface (park road, car park, visitor
centre) are smoothed out inside the script (`mod_line`).
