# Skeletons: the first film's own scenes, to start from

The quality of Kings Mountain (#30) lives in its scene files. A scene written from nothing comes out poorer each time (owner, 26 Dec 2026: "every other video that I make, it just gets sloppier").
So **copy the skeleton that does your job, then change its content**: `cp skeletons/battle/h3.js scenes-src/<scene>.js`, `cp skeletons/desk/f2.js desk/scenes-src/<scene>.js`.

**Keep:** the structure, the number of units and moves, the banners planted beside their own boxes, the camera's travel, the pull-back to the whole map on the desk, the helpers at the top.
**Change:** every phrase in `P("k-1", "...")`, `D.P`, `at(...)`, every place, path, unit, name, portrait, date, number, card and source. No fact of Kings Mountain may stay. A phrase or place that is not in your script stops the build; a slip's text does not, so read them all.

| Skeleton | The job it does in the first film |
|---|---|
| `desk/d0.js` | the cold open on the desk: whole map, two armies approach, the camera goes down on the place; later the rise back with the numbers |
| `desk/f1.js` | who is where: the armies and their commanders on the whole map, then each one marches; a threat read from a real page |
| `desk/f2.js` | **the march to the battle**: columns cross the mountains, join, ride through the night; the camera ends on the battlefield, ready for the dive |
| `desk/q4.js` | after the rise: the whole map again, the losses counted, the column of prisoners leaves |
| `desk/r1.js` | a long march with a story: one column on its road, readings laid over it |
| `desk/s8b.js` | the last scene: back over all the places, out to the whole map, then the 3D pull-back |
| `battle/h1.js` | landing from the dive: the ground, the enemy in position, its commander |
| `battle/h2.js` | the attackers come up and surround: one banner for each commander on his word |
| `battle/h3.js` | **the main fight**: charge, retreat, counter-attack, three commanders on screen from the first frame to the last |
| `battle/h4.js` | the end of the fight: the ring closes, a commander falls, the white flag, five commanders |
| `battle/s2.js` | the whole battle in 25 seconds, for a cold open |
| `battle/s4.js` | one man stops the killing: a banner that moves with its box |
| `edit.json` | the shape of the whole film: opening, battle, rise, desk, **real dive (`"kind": "dive"`)**, battle, **3D rise**, desk ..., **3D pull-back** |

The numbers these scenes add up to are in `research/first_film/reference.json`; `python3 tools/check_first_film.py @FILM@` (root) counts yours.
In every battle scene of a new film at least one commander stands with his units: five scenes of the first film have none, and the owner asked for it after that film.
