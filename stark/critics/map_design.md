# Map design critic: the three desk sheets (30 Dec 2026)
Compared with `map_six_places/out_whole_sheet_2700.jpg` (9). Positions = px on the 2700 x 1717 stills. 1 map px = 1.5 still px on home.
dx / ldx numbers are estimates from the still: check them on the next still. Looked at stills only; no gate was run.

| sheet | score | verdict |
|---|---|---|
| home | 8.0 | close; label and town nudges only |
| hudson | 7.0 | fails: ring, cut town, town on river |
| closeb | 5.5 | fails: ring, Boston label, water shapes |

## home: 8.0
Good: seven names, clear hierarchy, both halves used, joined road, coast gives a strong shape, matches the reference paint.
1. MUST. "Bennington": the g (1430, 1010) touches the Massachusetts border and the name sits low against its ring. `ldy` 40 -> about 5.
2. MUST. Derryfield (1875, 810) is painted over the Merrimack; its river goes in at the top and comes out below. Move the town to the east bank: `dx` about +24, with a `why`; keep the name on the left, clear of the water.
3. MUST. "Fort Edward": the last d (715, 620) sits on the Hudson and its crossing marks. `ldx` about -20.
4. SHOULD. "Concord, N.H.": the C (1875, 665) touches the river and crossing marks. `ldx` about +20.
5. NICE. Haverhill (2095, 985) is painted over the border dashes, which zigzag round it. Move the picture a few px south-east or make `k` 0.36.
6. NICE. The key (1850-2650, 55-335) hides part of the big lake and the coast. It is still the best corner: leave it unless the window moves.

## hudson: 7.0
Good: roads and names are readable, the Hudson is a clear spine, woods as in the reference.
1. MUST. The red ring is on Bennington town (1648, 1147), but at this scale the battle is a separate place: the Walloomsac dot (1408, 1025). The ring means "the battle" in the reference. Put the ring on `walloomsac` and leave Bennington as a painted town with its name.
2. MUST. The ring also covers its own painted town: red and brown scraps stick out at (1642, 1090) and (1675, 1195). Fix 1 cures it.
3. MUST. Fort Edward is cut by the top edge (865, 20): half a town, no name. Move this view north about 110 still px so town and name are whole, or south until the town is out.
4. MUST. Stillwater (668, 985) is painted over the Hudson, which disappears under it. `dx` -26 -> about -50.
5. MUST. "Stillwater" lies on a pond (blue behind the "ll", 402, 995) and a stream. Shift with `ldy` about -45, then check it is clear of the road.
6. MUST. The mill and Walloomsac dots (1366, 1013) and (1408, 1025) overlap into one blob and hide the road. Show each only on its word; with the ring on Walloomsac, use a smaller or offset mill mark.
7. SHOULD. Saratoga (850, 455-505): two river crossings about 55 px apart, a tight kink. On home the Fort Edward road stays on the east bank and joins the Cambridge road. Check the source and make both sheets agree.
8. SHOULD. No key or scale. Add the plate bottom right, "THE UPPER HUDSON, 1777", Road + miles; or show this sheet only in closer views.

## closeb: 5.5
Good: the peninsula, Neck and harbour are understood at once.
1. MUST. The red ring is on Boston (1407, 1333). The battle was on the Charlestown peninsula. Ring on `redoubt` (1387, 906); Boston is a plain painted town.
2. MUST. "Boston" (1035-1345, 1333) runs across water, shore and the town's roofs; the "ton" is lost on houses. `side` "r": open harbour from about x 1630.
3. MUST. Boston's picture spills over the east shore (1600, 1360): houses stand on water. `k` 1.5 -> about 1.15, and `dx` about -25.
4. MUST. Charlestown's picture hangs off the south tip into the river (1390, 1060). `dy` about -20, or `k` 0.62 -> 0.52.
5. MUST. The Charles (45-370, 1105-1180) starts as a square-ended slab with a right-angle corner, and a modern stream runs beside it as a second channel (400, 1150-1390). In `research/WATER_1775.json` carry the river past the frame edge and add bank points from the Page map; drop the duplicate stream.
6. MUST. The stream at (930-1145, 350-485) stops dead in open grass. Extend it to the Mystic or drop it.
7. MUST. The hill road ends in the open at (1540, 895), against R6. Its trace is sourced, so end it at a painted feature the source shows, or cut it and note it in `_not_drawn`.
8. SHOULD. Shores and islands are long straight facets (1770-2660, 355-1070; 2230-2390, 1430-1585). Trace more points; at this zoom they read as cut paper.
9. SHOULD. The needle inlet (745-1040, 900-945) ends under a clump of trees. Taper it from the source and clear the woods with `keep`.
10. SHOULD. "Charlestown" (805-1290, 1007) crosses two shorelines. `size` 170 -> 150 and `ldy` about +45 puts most of it on water.
11. SHOULD. No key or scale, and half the sheet is empty. Add the plate bottom right over the harbour, clear of the island at (2310, 1505): "BOSTON, JUNE 1775", Road + a one-mile scale.
