# The sheet: the battle on our painted map (Kings Mountain test)

`battle_map_sheet.jpg` is the sheet for the owner (no animation, no desk). Build it from `kingsmountain_test/` with
`python3 battle_desk/make_sheet.py`. **The map underneath is one file:** `battle_desk/sheet.json`, key `map` (5760 x 3240, the kmridge
window 960,470 + 960 x 540). Change it and run again; every panel follows. The two real smoke stills need
`python3 battle_desk/scene_on_map.py s2 MAP.jpg battle_desk/build/engine_stills 14.6,19.2` first (about four minutes).

The map shown now is a STAND-IN (my bake b5, scored 7 and 7.5 by my two critics). The final map is being painted by the orchestrator.

| Panel | What it shows | Real or mock-up |
|---|---|---|
| A | the map, whole sheet (the battle's wide view, where the dive lands) | real (the baked map) |
| B1, B2 | the two closest framings, print pixels 1:1 | real |
| C 1 to 6 | six moments at the film's own positions and words: the ring closes; Campbell and Shelby go up; the bayonet charge; they come back; Ferguson falls; white flags | mock-up: boxes, ink and flags composed on the still map |
| C smoke | the approved gun smoke, unchanged, on this map | real: the film's own battle scene and engine with the new map laid in |
| Boxes | option 1 (the desk scenes' box) and option 2 (the same box as a thin counter), each straight down and with a slight tilt; phone size; both at 2.2x | mock-up. The tilt is a perspective view of the flat sheet with the boxes lying on it: it costs nothing to render, no desk in frame, but it flattens the side-view tree glyphs and the smoke has not been tried in it |
| D1 | ink drawn live: the arrow of each charge and a bar where it was stopped | mock-up |
| D2 | Ferguson's whistle as a ripple (sourced: Draper 1881 has him rallying his men with a whistle; "silver" is tradition and is not shown or said) | mock-up |
| D3 | white pennants on the boxes that gave up; grey boxes for men out of the fight | mock-up |
| D4 | the losses as an inked ledger slip, one stroke for ten men (about 160 killed, about 160 badly wounded, over 600 prisoners; 28 and 62) | mock-up; numbers from the film's sources |
| D5 | the time the film's way: the date slip and the hour slip | real slips, cut from the finished test film's frame |
| D6 | the light circle tightening on the action | mock-up |
| E | the dive's end frame now, beside the same framing on the new map | left real (test film, 22 s); right mock-up. The dive's last frames would have to be made again on the new map |
| F | the map's rounds and the critics' scores | record |
| G | the voice: version A with real pauses | a note; the sound is in `battle_desk/voice_test/` (wav files not in git), nobody has listened yet |

Not shown or not done: the smoke in the tilted view; an animated test (only after the owner's yes; nothing is rendered or spent before
that); the road and the spring are drawn from the Park Service texts and the surface model and are approximate (`GROUND_SOURCES.md`).
