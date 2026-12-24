# The three desk sheets (look 2j): place keys, printed names, desk views

Proof: `../build/sheets/sheets_2j_proof.jpg` (old beside new), `../build/sheets/desk_views_proof.jpg` (on the 3D desk). Coordinates = map px. Sources: `src` / `was` in `places_<map>.json`.
HOME on all sheets: `{x:1440,y:850,s:.285,tilt:25,rot:-2}`; first frame of the film's desk: `{x:1440,y:780,s:.243}`.

**How names work.** Towns, roads, borders and the key plate are painted into `sheet.jpg` at one size. The NAMES are laid over it and keep their screen size. `D.place(key,{name:t})` lands a name on its word; `D.place(key,{hide:t})` takes it away; a name listed as "hidden" is off until the scene lands it. In the scenes the names that are not wanted are switched off on the first lines (`D.place(k).nm.v0=0`). A place without a name is a key only (camera, pins, tags, paths). A white dot (Sycamore Shoals) is the place itself and stays when its name leaves. A name fades when a paper, box or banner comes within about 20 px or when the frame edge would cut it.

**The key plate** (title, line kinds, scale) is part of `sheet.jpg`; `sheet_nokey.jpg` is the same sheet without it. On the 3D desk it shows only in whole-sheet views while it is fully in frame. On the drawn desk keep papers off it at HOME.

**Desk views on the 3D desk** are picked by camera scale: `whole` s < .46, `half` .46-.80, `low` .80-1.72, `top` above 1.72, `desk` when the camera is off the sheet, `corner` only on request. Override: `D.view(t,"low",until)` in the scene, or `plate_views.json`. Details: README, "Plate mode".

## kmwide

- Names that exist: `gilbert_town`, `charlotte`
- Hidden until landed: none
- On the sheet or known, but no name: `cowpens`, `biggerstaffs`, `cherokee_ford`, `alexanders_ford`
- Keys only (from `kit/PLACES.md`): `kings_mountain`, `kings_pinnacle`, `ridge_sw_end`, `ridge_high_point`, `ridge_centre`, `ridge_ne_end`, `ferguson_camp`, `ferguson_cairn`, `ferguson_fell`, `chronicle_marker`, `long_branch_head`, `block_house`
- Painted towns: `gilbert_town`, `charlotte`, `cowpens`, `biggerstaffs`
- Key plate: "THE CAROLINA BORDER, 1780", bottom-left, map px 60,1258 to 1024,1584
- Plates: `whole`, `whole_nokey`, `half_a`, `low_b`, `low_c`, `top_a`
- Scenes: d0, q4, r1, r2, s8a

## carolinas

- Names that exist: `sycamore_shoals`, `gilbert_town`, `charlotte`, `bethabara`, `hillsborough`, `camden`, `winnsboro`, `ninety_six`, `cowpens`, `river_catawba`, `river_broad`, `blue_ridge`
- Hidden until landed: `river_watauga`
- On the sheet or known, but no name: `biggerstaffs`, `quaker_meadows`, `salem`, `salisbury`, `jonesborough`, `yellow_mountain_gap`, `waxhaws_name`, `river_yadkin`
- Keys only (from `kit/PLACES.md`): `kings_mountain`, `cherokee_ford`, `alexanders_ford`, `waxhaws`, `waxhaws_settlement`, `block_house`, `guilford_courthouse`, `knoxville`
- Painted towns: `hillsborough`, `charlotte`, `bethabara`, `gilbert_town`, `camden`, `winnsboro`, `ninety_six`, `cowpens`, `quaker_meadows`, `biggerstaffs`
- Key plate: "THE CAROLINAS, 1780", bottom-left, map px 60,1258 to 783,1583
- Plates: `whole`, `whole_nokey`, `half_a`, `desk`, `low_d`, `half_c`, `low_b`, `low_a`, `top_a`, `half_b`, `low_c`, `corner`
- Scenes: f1, f2, r3, p1, p2, c1, m2, s8b

## east

- Names that exist: `charlotte`, `yorktown`, `philadelphia`, `new_york`, `charleston`
- Hidden until landed: `guilford_courthouse`
- On the sheet or known, but no name: `jonesborough`, `kings_mountain`, `chesapeake_name`, `atlantic_name`, `lake_erie_name`, `lake_michigan_name`, `mississippi_name`, `river_ohio`
- Keys only (from `kit/PLACES.md`): `cowpens`, `gilbert_town`, `sycamore_shoals`, `yellow_mountain_gap`, `quaker_meadows`, `bethabara`, `hillsborough`, `winnsboro`, `camden`, `ninety_six`, `waxhaws`, `knoxville`, `nashville`, `danville`, `frankfort`, `thames`
- Painted towns: `yorktown`, `philadelphia`, `new_york`, `charleston`, `guilford_courthouse`, `jonesborough`, `charlotte`
- Key plate: "EASTERN NORTH AMERICA", bottom-right, map px 1930,1360 to 2820,1550
- Plates: `low_a`, `half_a`, `low_b`, `whole`, `whole_nokey`
- Scenes: c2, m1
