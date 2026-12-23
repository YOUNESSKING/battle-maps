# Map agent brief: Kings Mountain TEST basemaps (Style W borrow look, LOCK v2 = r22)

Work ONLY in `/home/user/battle-maps/kingsmountain_test/` (a fresh copy of the `littlebighorn/` pipeline, paths already repointed; its
`kit/data/` and `assets/` still hold Little Bighorn's places/rivers/masks/maps: replace with ours, delete the old lb map files at the end).
Never edit `marion/` (except ADDING new dive art files `marion/assets/<map>_m.jpg` etc., never overwriting), `research/`, `littlebighorn/`
or any other film (read freely). `kit/js` and `kit/yt_kit.js` are symlinks to marion's LOCKED files: never write through them.
Do not commit or push. Time-box: about 2.5 hours. It is a 2-minute test film.

## Read first
`littlebighorn/MAP_BRIEF.md` (the same job for the previous film: same rules, same tools), `tools/bake_lb.sh`, `tools/make_w_all.sh`,
`tools/relief_lb.py`, `tools/map_slots.py`, `kit/README.md`, `kit/PLACES.md`, `kit/data/places.py`, `littlebighorn/OWNER_DECISIONS.md`
(map items), `research/look_lock_stylew/LOCK.md` section 3 (the dive block needs `<wide>_m.jpg` + close art in `marion/assets/`).
Reuse hints: `morgan/` (Cowpens), `greene/`, `marion/kit/data` for Carolina river/places conventions.

## The maps (all 2880x1620), 1780
| name | zoom | what must be on it | slot |
|---|---|---|---|
| `kmwide` | z11, centre about (35.27, -81.62) | The Carolina border country, dive start + the march after the battle: Kings Mountain battlefield (35.1413, -81.3774), the Broad River (whole visible course), Catawba River at the east edge if in frame, Kings Creek, Buffalo Creek, First Broad, Second Broad, Green River, Pacolet; the Cowpens (35.137, -81.818), Gilbert Town (near Rutherfordton, ~35.40, -81.93), Biggerstaff's (Bickerstaff's) Old Fields = "Red Chimneys" (Rutherford County NC, near today's Sunshine; verify the coordinates from the NC highway marker / NCpedia, give acc_m), Cherokee Ford on the Broad (~35.07,-81.57 verify), the NC/SC line as a faint dashed boundary if the kit's border tool allows. South Mountains / Blue Ridge foothills relief at the north-west. NO modern towns, roads, railroads, reservoirs (no Lake Wylie, Kings Mountain Reservoir / Moss Lake, Lake Lure etc.: old channels). Period roads only if the kit has a rut-road layer and you can source them (the Overmountain Victory Trail line Cowpens -> Cherokee Ford -> Kings Mountain is acceptable as ONE hand-pressed rut road); else none. | lowcountry |
| `km14` | z14, centre on the battlefield ridge | dive landing map (must be exactly the 8x close of `kmwide`, same look family so the dive lands seamlessly): Kings Mountain ridge (the battle ridge is a ~550 m long SW-NE spur, about 18 m above the surrounding ground; the higher Kings Pinnacle is ~8 km NE in NC and is NOT the battlefield), Kings Creek, Clarks Fork. Wooded: 1780 = open old-growth hardwood forest on the slopes, the ridge top nearly bare: use the locked woods style on the slopes. | santee |
| `kmridge` | z16 (z15 if the bake chain cannot do z16), centre (35.1413, -81.3774) | the battle map: the ridge alone fills about 1/3 of the frame width; painted relief so the SW-NE ridge reads clearly (tools/relief_lb.py pattern); woods on the slopes, bare crest; the spring/branch on the NW side. No monuments, no park roads. | blackriver |
Fill the other three slots with copies (blackmingo = kmwide, congaree = km14, edisto = kmridge) if the builder needs all six files.

## Rules
- Only names true for 1780 baked: in fact NO baked names; every place is a PLACE (live label; px in `kit/PLACES.md`).
- Bake chain as littlebighorn: copy `tools/bake_lb.sh` to `tools/bake_km.sh`; `kit/fetch_rivers.py` (NHD by GNIS name), `kit/river_lines.py`,
  `tools/make_w_all.sh`, painted relief (`tools/relief_lb.py` -> `tools/relief_km.py`), `tools/map_slots.py`, `tools/maps_proof.py`.
- `kit/data/places.py`: REPLACE with ours; write `research/GEO.json` (each point with src + acc_m) and `kit/PLACES.md` with px per map for:
  Kings Mountain battlefield (ridge SW end, crest centre, NE end = Ferguson's camp/HQ end, the Ferguson cairn site), Cowpens, Gilbert Town,
  Biggerstaff's, Cherokee Ford; on `kmridge` also the ridge outline as a polyline (crest line + the 4 attack sides).
- Masks `*_m_{water,land,swamp}.png` must exist for each map. Dive art: `kmwide` + `km14` in `marion/assets/` (new files only).
- Outside requests: generic User-Agent, no project/channel name, one fetcher at a time, back off on HTTP 429.
- Proof: `tools/maps_proof.py` -> `build/maps_proof.jpg`. LOOK at every map (Read the image): rivers in place, ridge readable, no modern features.

## Report (under 300 words)
Each map: centre, zoom, px per km, what is on it, anything LOW accuracy; the km14 closeBox in kmwide px; px of the ridge crest centre on all
three maps; the ridge crest polyline on kmridge; the proof sheet path; what failed.
