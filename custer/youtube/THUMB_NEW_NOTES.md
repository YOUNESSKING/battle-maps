# Custer #23: three more thumbnails, made in the orchestrator chat (2026-12-24)

Owner: "Can you create a new thumbnails? ... the other versions of the two that he did, and one ... like the guy in the red
background" and "give which title would go with it". These sit beside the film-look set (`thumb_A/B/C.jpg`,
`THUMB_FILM_NOTES.md`); nothing there was changed. The owner chooses; nothing is uploaded.

| File | Look | What it shows |
|---|---|---|
| `thumb_new_1_red_disc.jpg` | In The Margins (Little Bighorn A) | our map of the real ground (stage road, real relief), Lee's column (red) stopped by a Union cavalry wall (blue) west of the court house, labels LEE'S WAY OUT and APPOMATTOX · 1865, plates LAST IN HIS CLASS / HE CORNERED LEE, the 1865 photograph on an oxblood disc |
| `thumb_new_2_painted_place.jpg` | Back Door (published Grant) | a new painted bird's-eye scene (AI image; the invented cupola on the court house is painted out), red column on the road, a blue cavalry wall across it, one sweep arrow, tags APPOMATTOX COURT HOUSE and LEE'S WAY OUT, sepia portrait, red band HE CORNERED LEE. |
| `thumb_new_3_navy_map.jpg` | Grand Maneuver | navy map, colour portrait, HE CORNERED / LEE., THEN CAME THE WHITE FLAG, wax seal with sabres APPOMATTOX STATION -> arrow -> a painted white flag (AI image) 9 APRIL 1865 |

Sheet of all six with the feed sizes: `thumb_new_sheet.jpg`. Code: `tools/make_thumbs_new_cu.py`, `tools/make_thumb_sheet_new_cu.py`.
Inputs in `thumb/`: `custer_1865_cut.png` (the real 1865 Brady photograph, cut out; mirrored on 1 and 2 so he faces the map),
`bg_aerial_new.jpg` and `white_flag_painted.png` (AI images: tick "altered content" in Studio if 2 or 3 is used),
`custer_oil_cut.png` (the colour repaint already in the package; hair lifted toward golden).

## Critics (two, independent), round 1
- Click critic: red disc 6.5, painted place 6, navy map 7. Fixes applied: one clear shape and bigger boxes and plates on 1;
  a wall lying on the ground and one long clean sweep on 2; the word clear of the hair, a bold twist line, a painted flag and
  nothing in the duration-badge corner on 3.
- History critic: no spelling mistake, no stray flag, the map of 1 is right (station south-west of the court house, road from
  the north-east, Confederates east of the cavalry). Applied: the cupola removed, the station tag taken off the painted scene
  (the depot beside the village was 3 miles out in fact), hair toward golden. Not changed: HE CORNERED LEE is the film's own
  word; a knowledgeable viewer may answer "that was Sheridan, Crook and Ord" (on 9 April the line across the road was Smith's
  brigade of Crook's division, then Ord's infantry; Custer was south-east of the village). The film says the result was shared.

## Round 2 (the click critic, all six ranked at feed size)
| | Score | Still hurts most |
|---|---|---|
| 1 red disc | 7 | its words were the smallest of the six |
| 2 painted place | 6.5 | a calm postcard; the story is tiny at feed size |
| 3 navy map | 7.5 | the seal was flat and small; no Lee to look at |
| film-look C (`thumb_C.jpg`) | 8 | the red "EE." sits under YouTube's duration badge (sent to the Custer chat) |
| film-look A | 6.5 | C without the arrows: the boxes say nothing |
| film-look B | 7.5 | smaller words; Lee sinks into the dark side |
Ranking, best first: film-look C, film-look B, navy map, film-look A, red disc, painted place. Test set he would run: film-look C
(starting thumbnail), navy map and red disc: three different looks, and the red disc also tests different words.
After this round, NOT re-scored: on 1 the third strip was removed and the plates enlarged (96 px), the pale hair given depth and a
clean edge; on 2 the unit boxes enlarged and the band edge smoothed; on 3 the wax seal enlarged and shaded.

## Titles (YouTube's limit is 100 characters)
The package's title A is 108 characters and title C is 103: neither can be entered as written.
| Title | vidIQ | Characters |
|---|---|---|
| Custer's Top 3 Legendary Tactical Moves \| You Know How He Lost, Not How He Won (recommended for every thumbnail) | 93 | 78 |
| Custer's Top 3 Legendary Tactical Moves \| The General Last in His Class Who Beat Jeb Stuart | 92 | 91 |
| George Armstrong Custer's Top 3 Legendary Tactical Moves \| You Know How He Lost, Not How He Won | 92 | 95 |
| George Armstrong Custer's Top 3 Legendary Tactical Moves \| Last in His Class, He Beat Jeb Stuart | 87 | 96 |
| George Armstrong Custer's Top 3 Legendary Tactical Moves \| The Boy General Who Beat Jeb Stuart | 83 | 94 |
"How he lost" points at the Little Bighorn without the words "Last Stand" (owner rule). "Beat Jeb Stuart": safer "Stopped".
