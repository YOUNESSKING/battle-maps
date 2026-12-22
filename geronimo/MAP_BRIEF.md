# Map agent brief: Battle 29 "Geronimo was never caught: so why did he die a prisoner?" basemaps (Style W borrow look, LOCK v2 = r22)

You prepare the basemaps for our second In The Margins-format film (the 1886 hunt for Geronimo, then the 27 prisoner years, 1886-1914).
Work ONLY in `/home/user/battle-maps/geronimo/`. It is a fresh copy of the Little Bighorn #27 pipeline (`littlebighorn/`, itself hancock ->
stuart -> wayne -> custer -> longstreet). Its `kit/data/` still holds Little Bighorn's places/rivers/masks: replace with ours. Its tools still
say `cd /home/user/battle-maps/littlebighorn` in places: make `_ge` copies (e.g. `tools/bake_ge.sh`, `tools/places_md_ge.py`) that point at
`geronimo/`, and fix any copied tool you run that hard-codes littlebighorn (map_slots, maps_proof, river_lines, draw_border, fetch_rivers_ne...).
Never edit anything under `marion/` (except ADDING new dive art files below, never overwriting), `research/`, `littlebighorn/`, `hancock/`,
`custer/` (read freely). `geronimo/kit/js` and `kit/yt_kit.js` are symlinks to marion's LOCKED files: never write through them. Do not commit
or push (the coordinator does). Disk is tight: delete tile caches / scratch at the end (keep final outputs).

## Read first
- `littlebighorn/MAP_BRIEF.md` + `littlebighorn/tools/bake_lb.sh` + `littlebighorn/OWNER_DECISIONS.md` + `littlebighorn/kit/PLACES.md` (same rules,
  same tools; the newest map work), `littlebighorn/tools/relief_lb.py` (painted relief: the critics asked for it on the pilot; do the same on our
  mountain maps from the start), `hancock/MAP_BRIEF.md`. Kit docs: `geronimo/kit/README.md`, `kit/PLACES.md`, `kit/PLACES_NOTES.md`.

## The maps (all 2880x1620)
| name | zoom | source | what must be on it | slot |
|---|---|---|---|---|
| `border` | z9 | NEW BAKE (dive start), centre about (31.15, -109.25) | The 1886 hunt borderland: SE Arizona + NE Sonora (+ the NW corner of Chihuahua if in frame). The US-Mexico border (1886 = today's line, Gadsden 1854) as a faint dashed boundary. Fort Bowie + Apache Pass (32.146,-109.436), Fort Huachuca (31.55,-110.35), Skeleton Canyon surrender site (about 31.60,-109.07: verify: the Geronimo Surrender Monument at Apache AZ is 31.69,-109.14; the canyon is in the Peloncillo Mtns E of it), Canyon de los Embudos (about 31.33,-109.30?? verify; ~20 km S of the border, W of San Bernardino), San Bernardino Ranch (31.334,-109.268), Fronteras (30.898,-109.564), Bavispe (30.48,-108.94), the Bavispe River, the San Bernardino / Yaqui headwaters, the San Pedro River, Tombstone (1879 town, 31.713,-110.068), Bisbee (1880, 31.448,-109.928), the Chiricahua Mountains, the Dragoon Mountains (Cochise Stronghold), the Peloncillo Mtns, the northern Sierra Madre Occidental (painted relief), the Sierra de Teras / Torres? (where Gatewood found the band, about 30.6,-109.2: verify), Bowie Station on the railroad (32.32,-109.49). NO modern roads/towns/reservoirs (no Douglas (1901), no Agua Prieta (1899), no Willcox lake features beyond the playa); 1886 railroad: the Southern Pacific across S Arizona (Bowie Station) may be drawn as a thin dark rail line if the kit has one; else a PLACE only. Also writes the dive art `marion/assets/border_m.jpg` + `border_m_close.jpg` (NEW files; check they don't exist first). | lowcountry |
| `skel` | z12 | NEW BAKE (dive landing; 8x inside `border`), centre = Skeleton Canyon surrender site | The close landing map: Skeleton Canyon in the Peloncillo Mountains, the mouth of the canyon, Guadalupe Canyon to the south if in frame, the San Simon valley to the west. Painted relief (canyon walls), carved creeks. The dive needs `closeBox` = skel's frame inside border (border map px), so centre skel at a point of border and compute it like lbh in lbwide (8x = z+3). Dive art `marion/assets/skel_m.jpg` + `skel_m2.jpg` (NEW). | santee (+ edisto = a copy, name "skel", UNLESS you need edisto for gulf: see below) |
| `apacheria` | z7 | NEW BAKE, centre about (32.3, -108.6) | The whole theatre 1851-1886: Arizona / New Mexico / Sonora / Chihuahua. San Carlos Agency (33.35,-110.45), Fort Apache (33.79,-109.99), Turkey Creek, Fort Bowie, Skeleton Canyon, Tucson, Tombstone, Janos (30.888,-108.193: the 1851 massacre), Casas Grandes, Fronteras, Bavispe, the Sierra Madre (relief), Mescalero (33.16,-105.77), Ojo Caliente / Warm Springs (33.58,-107.60), Santa Rita del Cobre, Deming, El Paso, the Gila / Salt / San Pedro / Santa Cruz / Bavispe / Yaqui / Rio Grande / Casas Grandes rivers. Border dashed. Period towns only (1886). | blackriver |
| `usa` | z6 | NEW BAKE, centre about (34.5, -96.0) | The trains east and the 23 years: Bowie Station AZ, San Antonio (Fort Sam Houston), Pensacola + Fort Pickens, St. Augustine (Fort Marion), Mount Vernon Barracks AL (31.09,-88.01), Mobile, Carlisle PA (40.20,-77.19), Washington, Fort Sill OK (34.67,-98.40), Lawton (1901), Omaha (1898 fair), St. Louis (1904 fair), Buffalo (1901 fair: if in frame, else note it), Mescalero NM, El Paso. Rivers: Rio Grande, Red, Arkansas, Mississippi, Missouri, Ohio; Great Lakes; Gulf + Atlantic coasts. No state lines baked. Must show from Arizona to the Atlantic in one frame. | blackmingo |
| `gulf` | z9 | NEW BAKE, centre about (30.75, -87.65) | Florida panhandle / Alabama Gulf coast: Fort Pickens on Santa Rosa Island (30.327,-87.290), Pensacola, Pensacola Bay, Mobile, Mobile Bay, Mount Vernon Barracks (31.09,-88.01), the Mobile / Tombigbee / Alabama rivers. St. Augustine is ~500 km east (off-map: a label arrow at the east edge is fine). | congaree |
| `sill` | z12 | NEW BAKE, centre about (34.68, -98.42) | Fort Sill: Medicine Bluff Creek, Cache Creek, the Wichita Mountains (painted relief, N/NW), the old post (34.659,-98.400), the Apache cemetery / Beef Creek area (about 34.70,-98.45: verify the Geronimo grave 34.6966,-98.4425 or similar), the Chiricahua village sites (Geronimo's village on Cache Creek, about 34.67-34.72; verify). No modern Lawton city grid, no lakes Lawtonka/Elmer Thomas (modern reservoirs). | edisto (if `skel` uses only santee) |

If six slots are not enough, drop `sill` (Fort Sill can sit on `usa`) and point edisto at a copy of `skel`. Report which you did.

## Rules
- Only names true for 1886-1909 baked (best: NO baked names at all, every name a live PLACE_LABEL / RIVER, as littlebighorn did).
- Battlefields, forts, agencies = PLACES (live labels), not baked. Arid look: this is desert / sky-island country. Woods only where real and in
  the locked woods style (pine on the high Chiricahuas / Sierra Madre / Mogollon Rim if the kit's areas fetch gives them; none in the desert
  basins). No modern reservoirs (no Roosevelt Lake, San Carlos Lake (1930), Elephant Butte, Lake Lawtonka, Elmer Thomas, Angostura (MX), etc.).
- Painted relief on border / skel / apacheria / sill (Sierra Madre, Chiricahuas, Dragoons, Peloncillos, Wichitas) like `relief_lb.py`.
- Bake chain = Little Bighorn's (`tools/bake.py`, `bake_hd.py`, `make_land.py`, `kit/fetch_rivers.py` (NHD, US only) / `kit/fetch_rivers_ne.py`
  (Natural Earth 10m: needed for Mexico and the z6/z7 maps), `kit/fetch_areas.py`, `kit/river_lines.py`, `tools/make_w_all.sh`, `tools/map_slots.py`,
  `tools/maps_proof.py`, `tools/draw_border.py` for the dashed border). Mexican rivers: NHD has none, so use Natural Earth / OSM (`tools/fetch_osm.py`)
  for the Bavispe, Yaqui, San Bernardino, Fronteras / Agua Prieta creeks.
- `kit/data/places.py`: REPLACE with ours (same format; points via `G()` from `geronimo/research/GEO.json`, which you write, each point with src +
  acc_m). Update `tools/map_slots.py` SLOTS and run it.
- Write `kit/PLACES.md` (PLACE keys + px per map, for the scene agents): every place above on every map where it falls, plus the band's 1886
  route hints (border: Skeleton Canyon, Embudos, Fronteras, Bavispe river bend, Sierra de Teras; Lawton's base / supply camps if you can place them).
- Masks `*_m_{water,land,swamp}.png` must exist for each map.
- Dive: `border` + `skel` art in marion/assets; report skel's closeBox inside border and the px of Skeleton Canyon, Fort Bowie, Embudos, Fronteras
  on border.
- Proof: `tools/maps_proof.py` -> `geronimo/build/maps_proof.jpg`. LOOK at every map: rivers in place, the border dashed and right, names right,
  no modern features, labels not on water, mountains read as painted relief.

## Report (under 300 words)
Each map: centre, zoom, px per km, what is on it, anything LOW accuracy; the skel closeBox in border; the proof sheet path.
