# The Carolinas, six places: a map look test (23 Dec 2026)

**Status: APPROVED by the owner on 23 Dec 2026 ("Yes the film shoud take the new look") and now the rule for the map on the desk: STYLE_LOCK 2j. Kings Mountain #30 is the first film to use it.** Until that approval it was a picture only, as the next paragraph says.
The owner asked for it while looking at the Kings Mountain tests ("just me and you chatting"), then asked for it to be run
through two critic agents until both gave 9 out of 10. It is kept here so the work is not lost; the film's maps take this
look only if the owner says so.

## What the owner asked for, in order
1. The wide Carolinas sheet looked "crammed with names": only the important names and places.
2. Rivers kept (they add texture); then the symbols of the big towns and the roads between them.
3. The towns must be different from each other, not one symbol at several sizes.
4. Polish it, and run it through critics; then: keep going until 9 out of 10.

## What is in the picture
- **Six places only:** Kings Mountain (ring), Charlotte, Hillsborough, Bethabara, Gilbert Town (painted towns, drawn by plan
  at honest house counts with `research/style_tests/roads_towns/towns/make_town.py`), Sycamore Shoals (dot).
- **Roads:** one joined rut-road network traced from Mouzon 1775 (LoC 74692513), good to about 10 km. Nothing is bent: the
  Gilbert Town road passes the "King Mountain" junction north-east of the ridge and runs on to the Salisbury junction.
- **The riflemen's march:** the NPS Overmountain Victory historic route as warm dots (Sycamore Shoals, Quaker Meadows,
  Gilbert Town, the Cowpens, Cherokee Ford, the ridge).
- **The state line:** the whole North/South Carolina line from the film's researched boundary (`ncsc_print.json`, made from
  `kingsmountain/research/GEO.json` on the film branch through a projection fitted from `roads.json`), including the notch
  round the Catawba lands. The base already paints it as faint dashes in one rhythm (period 86.17 print px); every new dash
  sits on a painted one.
- **Fords, no bridges:** in 1780 the Catawba, the Yadkin and the South Fork were forded; the road bed stops at each bank.
- **A small painted ridge** north-east of the ring for the Kings Mountain range; **a key plate** bottom left.

## Critic scores (map design critic / viewer-and-accuracy critic, the same two agents throughout)
| round | design | viewer | what changed before it |
|---|---|---|---|
| 1 | 5.5 | 6 | first six-places picture with towns and roads |
| 2 | 7 | 7 | towns by plan, clean road joins, scale bar |
| 3 | 7.5 | 8 | rut roads joined into one network, whole march route, leftovers erased |
| 4 | 8 | 8 | one painted size for every view, lanes through woods, key plate, longer lens on the desk |
| 5 | 8.5 | 8.5 | whole border with the notch, bridges, bigger key, ridge, desk light evened |
| 6 | 9 | 9 | fords instead of bridges, compact key clear of the hero name |

Left as optional by the critics after round 6: the notch is fainter than the rest of the border on the whole view; the key
could be a quarter larger; the south-east corner of the desk render is dim.

## Lessons worth keeping
- The faint "ghost road" south of Charlotte in the base painting was the border's notch. Check a faint line against the
  researched lines before erasing it.
- Do not run a border on past where the base and the researched line take it.
- Bridges on the big rivers were wrong for 1780 (fords). Check crossings against the story before drawing them.
- Paint roads, lanes, routes, borders and towns at ONE size for every view; only names and markers follow the view.
- A road through a wood gets a lane with an inked edge; do not erase whole woods for it.

## Files
`make_map.py` (the script), `print_base.jpg` (our painted base, no names), `places.json`, `roads.json`, `ncsc_print.json`,
`towns2/` (the four painted towns), `out_whole_sheet_2700.jpg`, `out_closer_view_1920.jpg`.

```
python3 make_map.py . whole.jpg 2.1
python3 make_map.py . close_print.jpg 0.69 1.25     # then cut the window named in the script
```

Not here: the picture of the sheet lying on the 3D desk. It is a render of the licensed kit's desk set, and kit renders
do not go into this repo (`tools/first_light/kingsmountain/render_plate.sh PRINT.jpg OUT --view whole --sheet print
--props off --lens 90` makes it in a session that has the kit).
