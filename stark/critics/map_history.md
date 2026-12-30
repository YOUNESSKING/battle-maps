# Map critic: viewer and history (30 Dec 2026)

Looked at: the three `build/sheets/*_whole.jpg` beside the 2j reference, close crops, and the full baked `desk/sheets/*/sheet.jpg` (the "whole" pictures show only the middle window: Fort Edward, Albany and No. 4 on `hudson`, and Medford on `closeb`, are baked outside it). Coordinates "at (x, y)" are on the still at 2000 px wide.
The Page and Pelham maps could not be opened here: the shoreline is judged from the general shape of 1775 Boston and from the notes in `make_geo.py`, not side by side with the scans.

| Sheet | Score | Pass 8.5 |
|---|---|---|
| home | 8.0 | no |
| hudson | 7.5 | no |
| closeb | 6.5 | no |

## MUST
1. **closeb: the Charles is drawn twice.** At (35..560, 710..1110) the wide 1775 river and today's thin survey line run side by side, with an invented island between them, and the wide one starts in a square end at (35, 820). Fix: cut `Charles River` out of the closeb river input from the point where the 1775 water starts, and taper the top of that polygon to the thin river's width.
2. **closeb: the Mystic has a false branch, and the Malden River ends in a field.** At (690..845, 255..360) today's Mystic line leaves the 1775 water, hooks east and stops on dry land; the Malden River runs into that stub. Cause: the 1775 channel lies about 700 m west of the survey line there. Fix: end the Mystic line where the 1775 water begins, and either carry the Malden River to the 1775 bank or move that bank to the true confluence (42.394, -71.075). This is the river of Move 1.
3. **closeb: the red ring is on Boston.** The ring means "the battle"; this one was on Breed's Hill, across the water. Fix: `redoubt` first in `places_closeb.json`, as the ring; Boston a plain town. Check that the scene does the same.
4. **closeb: the shoreline looks cut with scissors.** Long straight edges and sharp corners at (490..610, 900..1080), (780..870, 560..680), Noddle's Island and the harbour islands, beside a finely traced Charlestown. Fix: re-trace the environs shores with more points, at least from the Neck to Lechmere Point and both sides of the Charles, then smooth lightly. Do not smooth Charlestown.
5. **closeb: the Boston picture hides Boston.** It covers most of the peninsula, runs over the east shore at (1190, 960), and hides most of the Mill Pond side: the shape a viewer knows is lost. Charlestown also hangs over the water at (1030, 790). Fix: `boston.k` 1.5 to about 1.0, moved toward the east shore so the Common side stays green; Charlestown `k` 0.62 to about 0.5, a little north.
6. **hudson: Burgoyne's last road is missing.** c-3 to c-7 are about the way north from Saratoga to Fort Edward. The only road drawn crosses the Hudson at once and goes up the EAST bank. The last way out ran up the WEST bank (Drake, *Burgoyne's Invasion of 1777*: "continue the retreat by the west bank", pioneers sent to make it passable), and that is the road below Stark's Knob. Our own `GEO.json` line `road/saratoga` has it to 43.160, -73.586. Fix: add it to `ROADS_hudson.json`, continued on the west bank to the ford opposite Fort Edward once that stretch is traced on Medcalfe; c-3 must light this road.
7. **hudson: Baum has to cross the Hudson twice.** East bank road and Cambridge road meet only through Saratoga on the west bank, at (627, 333) and (635, 373). He came down the east side. Fix: carry the east bank road over the Batten Kill near its mouth, straight into the Cambridge road; check the join on Medcalfe.
8. **home + hudson: no line between New York and Vermont.** The film says "in New York", "Vermont" and "New Hampshire", but only Massachusetts has a border. The battle hill was in New York, the town in Vermont: nobody can see it. Fix: a light dashed line from the north-west corner of Massachusetts to Lake Champlain, key row "Vermont line, claimed 1777". It was disputed: New York claimed all land to the Connecticut River (royal order of 1764), and Vermont declared itself independent in January 1777. Find a source for the 1777 line before drawing it; I did not confirm its exact course. The Connecticut River is the New Hampshire side: no extra line.

## SHOULD
9. **hudson: two dots touch** at (1012, 750) and (1043, 760), the mill and Walloomsac; two names will not fit. Keep the mill; move the second to Baum's hill (42.9325, -73.306), where the dive goes. The ring sits on the town, about 6 miles from the fight: put it on the hill, or say "town" in the scene.
10. **hudson: no key and no scale.** Marches are judged by distance here. Add a small key (road, Vermont line, 10 miles) in an empty corner.
11. **home: the invasion has no path.** k-1 and b-2 bring the red column from Canada by Ticonderoga, but nothing is drawn above Fort Edward. Fix: put the sourced `fort_edward_skenesborough` road back (`make_geo.py` drops it); the lake carries the rest.
12. **home: Boston covers Charlestown and Medford.** Keep their names for `closeb`, or make Boston smaller (`k` 0.66 to about 0.5).
13. **places_home.json** says the battle was "9 miles west" of Bennington. From Old Bennington to the hill it is about 6 miles in a straight line, north-west. Correct it before it reaches the screen.

## NICE
14. closeb: the hill road stops dead at (1140, 662). Carry it to the landing at Moulton's Point if Page shows it, or end it at the hill.
15. closeb: open sea separates Pullen Point (Winthrop) from the Chelsea shore on the full sheet. I believe a beach joined them; check on Page. Outside the middle window.
16. hudson: the Fort Miller dot sits on the river at (630, 235); move it onto the bank the source gives.

## Right, leave alone
- Towns on `home` and `hudson` sit where they should: Derryfield, Concord and No. 4 on the correct banks; Saratoga, Stillwater and Albany west of the Hudson, Fort Edward east.
- The Massachusetts north line three miles above the Merrimack, and the New York line of 1773. No modern reservoirs seen.
- The road chain Boston, Haverhill, Derryfield, Concord, No. 4, Manchester, Bennington is plausible and each leg names a period map (I did not check the scans). It carries Stark's story at a glance.
- Charlestown peninsula: narrow Neck, Mystic beach side and Moulton's Point read well. Boston on its thin neck, with wide water to the west, is right for 1775.
