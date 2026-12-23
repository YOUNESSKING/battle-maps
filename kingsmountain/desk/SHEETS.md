# The three desk sheets: cameras and place keys

Proof: `../build/sheets/sheets_proof.jpg`. Coordinates = map px, ready for `D.cam(t,dur,{...})`. Sources and what each printed place was in 1780: `was` / `src` in `places_<map>.json`.

HOME, the same on all three sheets (kit default): `{x:1440,y:850,s:.285,tilt:25,rot:-2}`
FIRST FRAME (whole sheet, papers, candle and dividers all in view): `{x:1440,y:780,s:.243,tilt:27,rot:-2.5}`, then ease to HOME.

Rule 1c (nothing before it is spoken): every printed name is there from frame 0. Where the name should land on its word use `D.place("sycamore_shoals",{name:t})`, or `{t}` for symbol + name. This also works for the range, river and sea names.
On a phone the town names read at HOME; the smaller names (gap, rivers, lakes, scale bars) need a closer view.

## kmwide (the dive plate; same file as `assets/kmwide_m.jpg`)

| view | camera | shows |
|---|---|---|
| gilbert_town | `{x:1080,y:680,s:.55,tilt:19,rot:-1}` | Gilbert Town, Biggerstaff's, Alexander's Ford |
| ridge_charlotte | `{x:1900,y:980,s:.5,tilt:20,rot:-1}` | Cowpens, Cherokee Ford, the ridge, Charlotte |

- Printed name (`D.place` works on all of them): `gilbert_town`, `charlotte`, `cowpens`, `cherokee_ford`, `alexanders_ford`
- Symbol, no name: `biggerstaffs`
- Key only, nothing on the sheet (camera, pins, tags, paths): `kings_mountain`, `kings_pinnacle`, `ridge_sw_end`, `ridge_high_point`, `ridge_centre`, `ridge_ne_end`, `ferguson_camp`, `ferguson_cairn`, `ferguson_fell`, `chronicle_marker`, `long_branch_head`, `block_house`
- For the ridge and Biggerstaff's use `D.to("kings_mountain",t,dur,.9)` / `D.to("biggerstaffs",t,dur,.9)` (kit defaults, as in the demo; not stilled again here).
- The 10-mile scale bar (the approved test's size) does not read on a phone.

## carolinas (4.00 px per km)

| view | camera | shows |
|---|---|---|
| west | `{x:900,y:520,s:.5,tilt:20,rot:-1}` | the Watauga, the gap, Quaker Meadows, Gilbert Town (f-3 to f-6) |
| centre | `{x:1170,y:830,s:.56,tilt:19,rot:-1}` | Gilbert Town, the Cowpens, the ridge, Charlotte (f-7, f-8, r-7, p-1) |
| north | `{x:1830,y:560,s:.5,tilt:20,rot:-1}` | Bethabara, Salem, Salisbury, Hillsborough, Charlotte (p-3 to p-6) |
| south | `{x:1230,y:1110,s:.5,tilt:20,rot:-1}` | Ninety Six, Winnsboro, Camden, Charlotte (f-1, f-2, c-1 to c-3) |

- Printed name (`D.place` works on all of them): `jonesborough`, `sycamore_shoals`, `yellow_mountain_gap`, `quaker_meadows`, `gilbert_town`, `cowpens`, `charlotte`, `salisbury`, `bethabara`, `salem`, `hillsborough`, `winnsboro`, `camden`, `ninety_six`, `waxhaws_name`, `blue_ridge`, `river_catawba`, `river_yadkin`, `river_broad`
- Symbol, no name: `biggerstaffs`
- Key only, nothing on the sheet (camera, pins, tags, paths): `kings_mountain`, `cherokee_ford`, `alexanders_ford`, `waxhaws`, `waxhaws_settlement`, `block_house`, `guilford_courthouse`, `knoxville`
- Biggerstaff's (small homestead) and Kings Mountain (bare ground) have no printed name: `D.tag` on the word. The free ground for a Kings Mountain tag is below the ridge, between The Cowpens and Winnsboro.
- The Waxhaws' name stands just east of the settlement because the Catawba runs through it: use `waxhaws` (Buford's field) or `waxhaws_settlement` for pins, `waxhaws_name` only to show or hide the name.
- Bethabara and Salem are 9 km apart: their drawings are pushed apart a little, the keys stay on the true spots.

## east (1.04 px per km)

| view | camera | shows |
|---|---|---|
| chesapeake | `{x:1880,y:920,s:.55,tilt:20,rot:-1}` | Guilford Courthouse, Yorktown, the bay, New York (c-4, c-5) |
| frontier | `{x:1120,y:960,s:.5,tilt:20,rot:-1}` | Tennessee, Kentucky, the Ohio, Jonesborough (m-2 to m-4) |
| south | `{x:1420,y:1180,s:.6,tilt:18,rot:-1}` | Kings Mountain, Charlotte, Guilford, Charleston (c-4, m-1) |
| lakes | `{x:1240,y:620,s:.42,tilt:22,rot:-1.5}` | from Jonesborough up to Lake Erie and the Thames (m-4) |

- Printed name (`D.place` works on all of them): `charlotte`, `guilford_courthouse`, `yorktown`, `jonesborough`, `charleston`, `philadelphia`, `new_york`, `chesapeake_name`, `atlantic_name`, `lake_erie_name`, `lake_michigan_name`, `mississippi_name`, `river_ohio`, `kings_mountain`
- Symbol, no name: none
- Key only, nothing on the sheet (camera, pins, tags, paths): `cowpens`, `gilbert_town`, `sycamore_shoals`, `yellow_mountain_gap`, `quaker_meadows`, `bethabara`, `hillsborough`, `winnsboro`, `camden`, `ninety_six`, `waxhaws`, `knoxville`, `nashville`, `danville`, `frankfort`, `thames`
- Not printed because they were not there, or barely founded, in 1780: Knoxville, Nashville, Danville, Frankfort. The Cowpens and the Thames are also left to `D.tag` on their word.
- Hillsborough is a key only (it would crowd Guilford Courthouse).
- Kings Mountain and Charlotte are 98 plate px apart: Charlotte's drawing is pushed east, the key is on the true spot.
