# Critic B: battle scenes, Kings Mountain (KM, reference) against Antietam cut 2 (AN)

Files watched: `KingsMountain_preview_720p.mp4`, `antietam_cut2_view.mp4` (both 1280x720). All pixel sizes are at 720p; multiply by 1.5 for the 1080p master.
Commander times: 0.25 to 0.5 s strips; AN edges and some KM edges are refined with the scene sources (error about 0.3 s).

**Verdict.** AN's boxes and banners are the same size as KM's. The battle looks cheap because (1) the commanders are almost never there, (2) the camera stands about twice as far off, (3) the ground is bright and flat, with no edge shading, (4) the places the story is about (corn, lane, bridge) are not on the map, and (5) few boxes do little while paper cards carry the story.

**Warning: the repo is newer than the film.** Cut 2 is of 06:28 on 26 Dec. Commit 6a2de81 (09:43) already changes s1 to s5: a LOWER BRIDGE slip, a corrected flank attack in the West Woods, no "82 %", two smaller Georgian boxes. None of that is in the film judged here, and none of it fixes commanders, camera or light.

## 1. Measured numbers

| | KM | AN |
|---|---|---|
| Battle-map screen time | 247 s (0:18.5-1:17, 5:49.5-8:58, incl. chapter card and Waxhaws inset) | 239 s (0:28.3-1:05, 2:20-5:42) |
| Time with at least one commander | about 100 s = **41 %** | about 33 s = **14 %** |
| Same, fighting paragraphs only | h-1 to h-4: 76 of 87 s = **88 %** | h-2 to h-7: 33 of 173 s = **19 %** |
| Sum of all banner seconds | about 180 s | about 33 s |
| Most banners at once | 3 (6:16-6:54) | 1 |
| Longest gap without a commander during fighting | about 3.4 s | **106 s** (2:38.7-4:24.8) |
| Commanders shown | 5 (Ferguson, Campbell, Shelby, Sevier, De Peyster) + 4 name tags (Cleveland, Williams, Winston, Col. James Williams) | 4 (Hooker, Jackson, Burnside, A. P. Hill), no name tags |
| Banner height, finial to pole foot | 234-235 px | 234-235 px (same) |
| Full unit box | 47 x 29 px, never shrunk | 47 x 29 px, but "thinned" to 32-36 x 24 and as small as about 20 x 14 px |
| Camera scale (scene keys) | **2.4 to 4.05** | **1.12 to 2.25**; field map 1.12-1.95 |
| Ground across the frame | about 0.95-1.6 km | north/lane/bridge about 1.6-2.9 km; field about **7-12.6 km** |
| Median picture brightness (0-255) | **58-63** by day | **89-95** by day, 73-74 at "night" |
| Brightness of the right-hand corners | 33-40 | 74-104 |
| Median colour | 60, 62, 37 | 95, 98, 56 |

"Night" in AN is brighter than KM's afternoon.

**Likely cause of the flat picture (read in code, not rendered).** `window.__NOLENS = true` (`antietam/scenes-src/_common.js.txt`, line 2) was added so that close-up trees match the overview. In `lens()` (`antietam/tools/vx_bc_kit.js`, about line 306) it forces `kc = 0`. That hides the soft trees **and** sets `#vignette` opacity to 0. So the tree fix also removed KM's dark edges. Even without it, the vignette only starts at scale 1.5 and is full at 2.2, so AN's wide framings would still get little of it.

## 2. Commanders per battle scene

### Kings Mountain
| Scene | Commander | On screen | Seconds | Height | Moves with a unit? |
|---|---|---|---|---|---|
| k-1, k-2 | none | 0:18.5-0:46 | 0 | | |
| k-3 | Ferguson (portrait) | 0:46.4-0:58.4 | 12 | 234 | Yes. Planted on his own box, rides for the gap, topples when he is shot |
| k-4 | Campbell (no face known) | 1:12.2-1:17 | 5 | 234 | Stands on his box, with his quote |
| h-1 | Ferguson | 5:54-6:10 | 16 | 234 | On his box, in the camp |
| h-2, h-3 | Campbell | 6:13.4-6:54.7 | 41 | 234 | Beside his box, travels with it |
| h-2, h-3 | Shelby (portrait) | 6:14-6:54.7 | 41 | 235 | Same |
| h-2, h-3 | Sevier (portrait) | 6:16.4-6:54.7 | 38 | 234 | Same |
| h-4 | Ferguson | 6:55-7:08.7 | 14 | 234 | Rides, is shot, topples |
| h-4 | De Peyster (portrait) | 7:11.4-7:16.7 | 5 | 234 | Takes over; white flag beside him |
| h-5, q-1, q-2 | none | 7:17-8:24 | 0 | | Aftermath |
| q-3 | Campbell | 8:38-8:45 | 7 | 234 | Beside his firing boxes |

### Antietam
| Scene | Commander | On screen | Seconds | Height | Moves with a unit? |
|---|---|---|---|---|---|
| k-2, k-3 | **none** | 0:28-1:05 | 0 | | |
| h-2 | Hooker | 2:21.8-2:30.2 | 8.4 | 234 | Follows box b1, but planted low and left: its foot is level with the RED line. At 2:24 its finial and part of its name plate are hidden by the date slip |
| h-2 | Jackson | 2:31.4-2:38.7 | 7.3 | 234 | Follows r1. Leaves while his men still fight |
| h-3 | **none** | 2:59-3:18 | 0 | | |
| h-4 | **none** | 3:18-3:36 | 0 | | |
| h-5 | **none** | 3:36-4:05 | 0 | | |
| h-6 | Burnside | 4:24.8-4:30.4 | 5.6 | 235 | No. Fixed point beside the creek; his corps walks away from him. Arrives AFTER the bridge is taken |
| h-7 | A. P. Hill | 4:50-5:01.5 | 11.4 | 234 | Yes, but floats well above his column and then stands beside Sharpsburg |
| h-8 | **none** | 5:15-5:42 | 0 | | |

KM too never shows both sides' commanders at the same moment (apart from a fraction of a second). Showing both in AN would beat the reference, not only match it.

## 3. The differences

| # | KM: time, what it does | AN: time, what it does | Why it reads as cheaper | Concrete fix | Severity |
|---|---|---|---|---|---|
| 1 | 5:54-7:17: a commander is up 88 % of the time | 2:38.7-4:24.8: no commander for 106 s; none in h-3, h-4, h-5, h-8, k-2, k-3 | Anonymous boxes; exactly the owner's complaint | One banner per side in every battle paragraph (names in section 4). Each stays until its scene ends or the man falls. Target: at least 85 % of h-2 to h-7 with a commander, no gap over 5 s | **MUST** |
| 2 | 6:55-7:08: Ferguson's banner is planted on his box, rides, is shot, topples | 2:24 Hooker's pole at the red line; 4:26 Burnside fixed on the creek bank; 4:50 Hill floats above his column | Portraits read as stickers, not as men leading units | Plant each banner on or right beside its own lead box, attached to that unit id. Hooker behind the blue line; Burnside from the east bank over the bridge with the 51sts; Hill on the head box of the column | **MUST** |
| 3 | Camera scale 2.4-4.05; the fight fills the frame, about 1-1.6 km of ground | 1.12-2.25; at 4:48 and 5:00 the frame is about 7 km wide or more, empty land around tiny lines | The dive lands on another overview, not in a battle: "we actually dive into that map" is missing | h-2 to h-6: hold 2.4-3.2, with one push to about 3.5 on the crisis (corn, flank, lane break, bridge). h-7: play Hill's blow on the `bridge` map (zoom 16), with one short field shot for the march. Check sharpness on stills first | **MUST** |
| 4 | Dark, deep ground, dark edges, lit crest; median 60 | Bright even olive, median 94, corners as bright as the centre | Looks like an unlit game board; red, blue and smoke do not glow | Separate the two switches: keep the inked trees, but let `#vignette` follow the scale again, starting earlier for AN's framings. Then grade the battle scenes to KM's levels (median 58-68, corners 33-45). Test on one still per map | **MUST** |
| 5 | The ridge is the subject: carved name, relief, 600-yard measure (5:50-5:57) | Cornfield 2:29 = two words on plain grass; the men are not in corn. Sunken Road 3:38 = thin white line, then a faint hairline while 2,200 men use it "as a trench" (3:41-3:57). Bridge 4:06-4:22 = no bridge and no label in this cut | The narration names three famous places and the picture has none of them | Corn: a field with standing rows, flattened as the lines cross it. Lane: a cut-in road, readable for the whole scene, red boxes IN it. Bridge: a stone three-arch bridge on the creek, named on its word. Make them as small painted objects from sourced positions (GEO.json), not a repaint of the locked map; show the owner one still, because STYLE_LOCK 2f says no farms or fields | **MUST** |
| 6 | 6:10-6:30: nine blue boxes split, walk round and close a ring; 6:31-6:54 charge, fall back, return, tighten | 3:18-3:27: three blue boxes slide in, three red come up from below, blue shrinks and leaves. 3:36-3:55: a row meets a row | No manoeuvre to follow. The flank attack looks like a frontal one in this cut | h-4: a column in three lines goes west over the pike; red strikes its south end and wraps round it; it folds from left to right (the newer source starts this). h-5: French's brigades one after another, then Richardson on the left, one box turning onto the end of the lane and firing along it, then the break | **MUST** |
| 7 | 12 red and 9 blue boxes at full size all the time; casualties leave whole | Boxes shrink to 32-36 px and less (2:57-3:17, 3:55-4:05, 5:03-5:30) | Mixed tiny pale boxes look like a scaling fault and break the 2h size rule | Never below 47 x 29 px. Show loss by a box leaving, or by its strength bar. Raise each main fight to about 8-12 boxes a side; the armies were far larger than at Kings Mountain | **MUST** |
| 8 | 0:44.5-0:45 and 6:51-6:52: the whole ring fires in one ripple; smoke wraps the ridge | 2:55, 3:14, 3:26: two to four separate puffs with clear gaps. h-5 has five firing events in 28 s of "more than three hours" | The bloodiest day in American history fires less densely than a militia fight of about 900 against 1,000 men | Fire by line, like KM's `VFRONT` (one joined front, both sides), in the voice pauses; at least one full-line exchange every 4-5 s in h-2, h-5, h-6; let smoke hang over corn and lane. Locked smoke itself unchanged | **MUST** |
| 9 | One slip at a time in a clear corner; the map stays the hero | 2:38-2:58: a full-width reading covers the bottom quarter for 20 s. 0:36-1:05 and 5:16-5:42: a card beside frozen boxes | Slides with a map behind them | Move the action up and keep it firing under the readings, KM scale 2.6 or more; shorten each reading to its marked line. In k-3 and h-8 let boxes leave or dim row by row as the numbers fall | should |
| 10 | 7:08: Ferguson's fall is the emotional peak | 5:07-5:14: "Six generals ... dead or dying" = a slip with six small rectangles | The one line about commanders is told with boxes | Six name banners, three blue and three red, at the places they were hit; each topples (KM's own move). Union: Mansfield, Richardson, Rodman. Confederate: Starke, G. B. Anderson, Branch | **MUST** |
| 11 | Red and blue stay in contact to the end | About 3:59.5-4:05: no Confederate on screen; blue boxes stand on empty grass while BLOODY LANE is named | The climax of the lane is an empty field | Keep the broken red line in the south of the frame, one fallen red banner (G. B. Anderson) by the lane | should |
| 12 | Banner clear of the date slip | 2:24: Hooker's plate runs under the date slip | Plain layout fault | Tilt or start the camera lower; a clear zone under the slips for banners (the newer source moves the banner down, not verified) | **MUST** |
| 13 | 6:09-6:13: the boxes walk as separate units | 4:50: Hill's column overlaps, two boxes piled on one another | Looks like a mistake | One box length between boxes (the newer source does this, not verified) | **MUST** |
| 14 | No roads needed at Kings Mountain | Pike, lane and bridge road are 1-2 px dark hairlines, while the desk map has wide tan roads (1:10) | The same road changes look between desk and battle; the story's roads vanish | Draw only the story's roads (Hagerstown Pike, the lane, the bridge road) in the desk's road style, from the same sourced trace. Changes the 2g look: owner's yes on a still first | should |
| 15 | 6:58-7:09: white flags, focus on one man | 3:29-3:35: "a young captain ... Remember him" = one box with a spotlight | The person who carries the film's human line has no face or name | A small young Holmes likeness if one from about 1862 is cleared, else a tag A YOUNG CAPTAIN; keep the name for w-5 | should |
| 16 | THE CAMP and KINGS MOUNTAIN carved large along the ground | 2:24 HAGERSTOWN PIKE tiny and vertical; 2:26-2:29 the church is an unnamed icon about 25 px wide | Too small to read on a phone | Church at about twice the size, named DUNKER CHURCH if the voice says it (it says only "a small white church") | nice |

## 4. Who belongs on each side

Sources: "FN" = `antietam/research/FACT_NOTES_part1.md`; "GK" = my general knowledge, confident, but check before the script uses it. Doubt is marked.

| Para | Union | Confederate | Doubt, notes |
|---|---|---|---|
| k-2, k-3 (whole field) | **McClellan** (Pry house, east of the creek, GK) | **Lee** (the ridge by Sharpsburg) | Best pair for the first battle shot: the two men who command. FN has both as army commanders |
| h-2, Cornfield, dawn to about 9 | **Hooker** (FN). Mansfield brings up the XII Corps about 7:30 and is mortally wounded (FN), Alpheus Williams takes over (FN) | **Jackson** (FN), **Hood** counter-attacks about 7 (FN) | Exact hour of Mansfield's arrival disputed (FN). Hooker was wounded about 9 (GK) |
| h-3, 1st Texas, 12th Massachusetts | **Hooker**; the 12th was in Ricketts' division (FN in the scene notes) | **Hood**, whose division held the 1st Texas | Do not leave Hooker up past 9:30 |
| h-4, West Woods, about 9-9:45 | **Sumner**, leading **Sedgwick's** division (FN); Sedgwick was wounded there (GK) | **McLaws** and **Walker** struck the flank (FN); **Jackson** commanded the wing (GK) | Early's brigade also fought here (GK). Simplest pair: Sumner and Jackson or McLaws |
| h-5, Sunken Road, about 9:30-1 | **French**, then **Richardson** (FN); Col. Barlow fired along the lane (FN) | **D. H. Hill**, with **Rodes** and **G. B. Anderson** (FN); Col. **John B. Gordon** (FN) | Gordon returns in e-6 "hit five times in the Sunken Road": plant him here. R. H. Anderson's men came later (FN); Longstreet was near the centre (GK) |
| h-6, bridge, morning to about 1, then the climb | **Burnside** from the first second. Jacob Cox led the IX Corps under him (GK); Rodman went round by Snavely's Ford (FN) | **Toombs** (FN); above him D. R. Jones (GK); Col. Benning directed the bridge defence itself (GK) | Toombs is safe as the brigade commander |
| h-7, late afternoon | **Burnside**; Rodman mortally wounded (FN) | **A. P. Hill** (FN); Branch killed (FN); D. R. Jones's line beside him (GK) | Show Burnside and Hill together: the collision of two named men |
| h-8, the count | **McClellan** | **Lee** | At dusk, on their own lines, still there |

**Portraits already in the repo** (`*_head.png`; open each file before use): Hooker, Jackson, Burnside, A. P. Hill, Lee, McClellan, Gordon in `antietam/desk/assets/`; Hood, Longstreet, Sedgwick, Franklin, Porter, Meade in older film folders. **Found none by file name** for Sumner, Mansfield, Richardson, French, McLaws, D. H. Hill, Toombs, Rodes, Cox. They need cleared photographs, or KM's faceless name banner. `walker_head.png` in `peng/` is another man.

**A rule conflict to settle first.** STYLE_LOCK 1c says no name appears before the voice says it. The narration names only Hooker, Jackson, Burnside and A. P. Hill in the fighting. Either add short spoken names ("Sumner's division marched into the West Woods", "D. H. Hill's Confederates used it as a trench", "Toombs' Georgians"), which needs a small re-voice, or the owner allows banners as unit identification. I recommend the spoken names. Hooker, Jackson, Burnside and Hill can be fixed without any new voice.

## 5. Planned in script.md, not on screen in cut 2

1. h-2: carved label DUNKER CHURCH (only an unnamed icon, 2:26-2:29).
2. h-2: "red boxes in the corn": no corn is drawn.
3. h-4: the division marches west across the pike and is struck on its LEFT flank; on screen red comes up in a row below it.
4. h-5: THE SUNKEN ROAD label during the fight; it comes only at about 4:01.8, after the fight, then becomes BLOODY LANE.
5. h-5: time slip 9:30 AM TO 1 PM (replaced by MORE THAN 3 HOURS).
6. h-6: carved label THE LOWER BRIDGE; also no bridge symbol.
7. h-6: Burnside's banner "held on the east bank" during the failed attacks (arrives 4:24.8).
8. h-8: a READ of Surgeon Child's page (a typed quote card instead, 5:32-5:42).
9. h-8: "MISSING 1,771" as planned became "MISSING OR CAPTURED" (correct, better).

## 6. Where AN is as good or better

- Trees: close-ups now carry the same inked trees as the overview, as the owner asked. KM does not. **Keep this.**
- Few names on the battle maps, each on its word.
- The Potomac and Antietam Creek are clear and handsome (0:30, 4:07, 4:50); better geography than KM's single stream.
- 1st Texas and 12th Massachusetts strength bars (2:59-3:15): a strong new device, better than any KM card.
- Hooker's and Dawes' real pages, marked in time with the voice.
- Both flags right in the frames I opened: US flag, Confederate First National.
- Dusk and night light tell the day's passing (idea good, too bright).
- The McKinley wagon (4:31-4:44) is a clear small story.
- Portrait quality equals KM's, and AN has no faceless banner.

## 7. Not verified

- No sound was heard; nothing here judges guns, voice or music.
- The newer sources after cut 2 were read, not seen rendered.
- The vignette cause is read from code; I did not render with the switch changed. How sharp the maps stay at scale 2.4-3.5 is also untested.
- Ground widths are computed from the map scales in the scene files (AN 1.84 and 7.38 m per map px, KM taken as about 2).
- Historical notes marked GK were not checked against a source here.
- 720p previews only, not the masters.

Pictures behind this report: `/home/user/ref/critB/` c1.jpg to c7.jpg (side by side), c6.png (1:1 ground), c8.png (banner ruler), kA/kB/aA/aB and dA/dK sheets.
