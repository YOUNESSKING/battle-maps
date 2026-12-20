# Map agent brief: Battle 27 "After the Little Bighorn" basemaps (Style W borrow look, LOCK v2 = r22)

You prepare the basemaps for our first In The Margins-format film (what happened after the Little Bighorn, 1876-1881, plus a 1980 epilogue).
Work ONLY in `/home/user/battle-maps/littlebighorn/`. It is a fresh copy of the Hancock #26 pipeline (`hancock/`, itself stuart -> wayne ->
custer -> longstreet). Its `kit/data/` still holds Hancock's places/rivers/masks: replace with ours. Never edit anything under `marion/` (except
ADDING new dive art files below, never overwriting), `research/`, `hancock/`, `custer/`, `stuart/`, `longstreet/` (read freely).
`littlebighorn/kit/js` and `kit/yt_kit.js` are symlinks to marion's LOCKED files: never write through them. Do not commit or push (the
coordinator does). Disk is tight: delete tile caches / scratch at the end (keep final outputs).

## Read first
- `hancock/MAP_BRIEF.md` + `hancock/tools/bake_hc.sh` + `hancock/OWNER_DECISIONS.md` items 4 and 20 (same rules, same tools), `custer/kit/data/places.py`
  (its Little Bighorn region: copy it verbatim for `lbh`), `custer/research/GEO.json` + `GEO_NOTES.md`, `custer/kit/data/lbh_bake.json`,
  `custer/OWNER_DECISIONS.md` (maps, dive K, void above the wide map). Kit docs: `littlebighorn/kit/README.md`, `kit/PLACES.md`, `kit/PLACES_NOTES.md`.

## The maps (all 2880x1620)
| name | zoom | source | what must be on it | slot |
|---|---|---|---|---|
| `lbwide` | z11 | NEW BAKE (dive start), centre about (45.38, -107.25) | The Little Bighorn valley in its region: the Little Bighorn River (whole visible course, north to its mouth on the Bighorn near today's Hardin, ~45.73,-107.61), the Bighorn River, Rosebud Creek + the Rosebud battlefield (17 Jun 1876, ~45.09,-106.98) at the south-east, the Wolf Mountains (between the Rosebud and the Little Bighorn; the divide Custer crossed on 25 Jun, the Crow's Nest ~45.50,-107.18), the Little Bighorn battlefield (Last Stand Hill 45.5703,-107.4271). NO towns (1876: none; no Hardin, no Crow Agency, no Lodge Grass), NO roads (no roads in 1876: Custer's lbh has none), no railroads, no reservoirs (no Yellowtail / Bighorn Lake). This map must match the existing `lbh` look (same w_args family) so the dive lands seamlessly: copy `lbh`'s bake/W settings. Also writes the dive art `marion/assets/lbwide_m.jpg` + `lbwide_m_close.jpg` (NEW files; check they don't exist first). | lowcountry |
| `lbh` | z14 | REUSE Custer's (`custer/assets/lbh*` + `custer/kit/data/*lbh*` + masks; final art `marion/assets/lbh_m.jpg`/`lbh_m2.jpg` if present, else custer/assets). Never re-bake. | santee |
| `plains` | z7 | NEW BAKE, centre about (45.6, -104.0) | The Great Sioux War theatre 1876-81: the Missouri, Yellowstone, Powder, Tongue, Bighorn, Little Bighorn, Rosebud, Little Missouri, Cheyenne, Belle Fourche, White, North Platte, Niobrara Rivers, Milk River + Frenchman Creek north of the border; the Black Hills (relief), the Bighorn Mountains (relief). The 49th parallel border line as a faint dashed boundary (it existed). PLACES (live labels, not baked; give px in PLACES.md): Little Bighorn battlefield, Rosebud battlefield, Fort Abraham Lincoln (46.756,-100.845) / Bismarck, Fort Buford (47.986,-104.000), Fort Keogh/Tongue River Cantonment (46.38,-105.85, est. Aug 1876), Slim Buttes battlefield (45.62,-103.15), Wolf Mountain / Battle Butte (45.21,-106.63), Lame Deer fight (45.62,-106.67), Dull Knife (Red Fork) fight (43.88,-106.95? verify), Camp / Fort Robinson (42.667,-103.467), Red Cloud and Spotted Tail Agencies, Standing Rock Agency / Fort Yates (46.09,-100.63), Fort Randall (43.04,-98.56), Wood Mountain NWMP post (49.40,-106.38? verify), Fort Walsh (49.58,-109.89, may be just off-map: say so), Wounded Knee (43.14,-102.37), the Black Hills, Deadwood (1876), Mount Rushmore site (43.879,-103.459), the Powder River. Period towns only (1876-81): Bismarck (1872), Deadwood (1876); no modern towns/states names baked. Straight line US/Canada border; no state lines baked. | blackriver |
| `hills` | z9 | NEW BAKE, centre about (43.75, -103.45) | The Black Hills close with Camp Robinson + the Red Cloud / Spotted Tail Agencies at the south: the Black Hills relief (Harney Peak / Black Elk Peak 43.866,-103.531; Bear Butte 44.477,-103.427 at the north-east edge if in frame), the Belle Fourche and Cheyenne Rivers circling the hills, French Creek (the 1874 gold find near Custer, SD ~43.77,-103.60), White River, Deadwood Gulch (Deadwood 44.376,-103.729), Camp Robinson (42.667,-103.467; check if in frame at this centre; shift the centre south if needed so both the hills and Camp Robinson fit), Mount Rushmore site. Woods: the Black Hills are pine-covered ("Paha Sapa" = black hills): use the locked woods style on the hills (dark), open plains around. No modern roads, reservoirs (no Angostura, Pactola, Sheridan Lake), no interstates. | blackmingo |
| `usa` | z6 | NEW BAKE, centre about (42.0, -91.0) | The news chapter: Montana/Dakota to the East coast. PLACES: Bismarck, Fort Abraham Lincoln, St. Paul, Chicago, Washington, Philadelphia (Centennial Exposition), New York, Salt Lake City / Helena (Helena Herald) if in frame. Missouri / Mississippi / Ohio Rivers, Great Lakes. Coastlines. No state lines baked. | congaree |
| `lbh2` | -- | (optional) If any slot remains, point `edisto` at a copy of `lbh` (same json, name "lbh"), or leave edisto as Hancock's east if the builder needs all six files. | edisto |

## Rules
- Only names true for 1876-81 baked. Battlefield features and forts = PLACES (live labels), not baked. No trees beyond the locked woods; no modern
  reservoirs (STYLE_LOCK 2c). Rivers in the locked carved style; Little Bighorn valley cottonwoods: as Custer's lbh.
- Bake chain = Hancock's: copy `tools/bake_hc.sh` to `tools/bake_lb.sh` with our new maps; `tools/bake.py`, `tools/bake_hd.py`, `tools/make_land.py`,
  `kit/fetch_rivers.py` / `kit/fetch_rivers_tiger.py`, `kit/fetch_areas.py`, `kit/river_lines.py`, `tools/make_w_all.sh` (`kit/make_w.py` + `kit/make_m.py`),
  `tools/map_slots.py`, `tools/maps_proof.py`. For the z6/z7 maps the NHD river fetch may be too heavy: use Natural Earth rivers (10m) if the kit
  supports it, or whatever the east (z8) / earlier wide maps used (check stuart/ and wayne/ tools history).
- `kit/data/places.py`: REPLACE with ours (same format: MAPS + PLACES + RIVER_LINES; points via `G()` from `littlebighorn/research/GEO.json`, which
  you write, Custer format, each point with src + acc_m). Copy Custer's lbh points verbatim.
- Update `tools/map_slots.py` (SLOTS: lowcountry lbwide, santee lbh, blackriver plains, blackmingo hills, congaree usa, edisto lbh-copy or east) and run it.
- Write `kit/PLACES.md` (PLACE keys + px coordinates per map, for the scene agents) incl. on lbwide: Last Stand Hill, Reno Hill, the Crow's Nest,
  the Rosebud battlefield, the LBH mouth; on lbh: Custer's points; on plains/hills/usa: every place above.
- Masks `*_m_{water,land,swamp}.png` must exist for each map (Hancock lesson: they were gitignored and had to be rebuilt).
- Dive needs: `lbwide` + `lbh` art in marion/assets; report the closeBox of lbh inside lbwide (px of lbwide, like hancock/dive/films/hancock.json
  "closeBox") and the px of Last Stand Hill and the Reno-Benteen defence site on lbwide.
- Proof: `tools/maps_proof.py` -> `littlebighorn/build/maps_proof.jpg`. LOOK at every map: rivers in place, names right, no modern features,
  labels not on water, the Black Hills read as dark wooded hills, the border dashed.

## Report (under 300 words)
Each map: centre, zoom, px per km, what is on it, anything LOW accuracy; the lbh closeBox in lbwide; the proof sheet path.
