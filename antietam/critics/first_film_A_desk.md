# Critic A: desk, camera, marches, joins, opening, ending
REF = Kings Mountain (23:03). NEW = Antietam cut 2 (23:35). Times are film time.

## Verdict
The owner is right. NEW starts like REF for 28 seconds, then stops being a film about armies on a desk. REF spends 3:26 marching people to the battle before its chapter-2 dive; NEW spends 31 s. In that dive the camera does not dive. Four separate fights are joined by cross-dissolves. After 5:42 the desk is mostly a green background for text slips.

## Measured
Method: 5 frames/s at 640 px; camera from feature tracking; boxes by colour and size. "Moving" = more than about 0.7 px per 0.2 s after the camera is removed. Slow marches are undercounted in both films, so use the ratios, not the exact seconds.

| Measure | REF | NEW |
|---|---|---|
| Desk narration leading up to the chapter-2 battle | 206 s (2:18-5:45) | 31 s (1:49-2:19) |
| Unit boxes moving on the desk, whole film | ~228 s of 1127 s (20 %) | ~30 s of 1166 s (2.6 %) |
| At least 2 boxes on the desk, after the battle | 56 % of the time | 7 % |
| Faster camera moves on the desk | 103 | 90 (similar) |
| Camera clearly moving, share of desk time | 19 % | 16 % |
| Held 4 s or more (camera only drifting, no box moving) | 414 s, 37 % of desk time | 671 s, 58 % |
| Held 8 s or more | 17 times | 35 times |
| Truly near-frozen picture on the desk | 10 s | 47 s |
| Desk edge or wood in frame (sampled every 2 s, some false hits) | ~170 s | ~80 s |
| Coded text slips / camera moves in desk scenes | 133 / 126 | 258 / 74 |
| Dives and rises | 2 + 2 | 2 + 2 |
| Different battle maps / dives in chapter 1-2 fighting | 1 / 1 | 4 / 1 |
| Cross-dissolves between different battle maps | 0 | 3 (3:36, 4:06, 4:46), ~0.33 s each |
| Sideways blur swings between desk scenes, after the opening | 3 | 6 |
| First unit box on screen | 0:07.3 | 0:28.4 |
| Time in battle scenes | 249 s | 244 s (equal) |

Dives and rises, seconds:

| Pass | REF | NEW |
|---|---|---|
| Opening dive | push from 17.0, full cloud 18.2, clear ~19.3: ~2.3 s | push from 26.7, clear ~29.0: ~2.3 s, equal |
| Rise 1 | clouds 1:17.2-1:17.8, 0.6 s; card and reading at once, desk edge by 1:18.4, column marching by 1:22 | clouds 1:05.0-1:05.5, 0.55 s; then no pull-back and no desk edge |
| Dive 2 | cloud closes over the map in 7-8 frames (5:49.1-5:49.5), open by 5:50.0: ~0.9 s | camera at rest, then clean map to FULL cloud in ONE frame (2:20.23 to 2:20.27), open by 2:20.8: 0.55 s |
| Rise 2 | cloud, then a real pull-back 8:58.3-~9:02, sheet shrinks to ~0.28 of its size, desk edge and dark room in view: ~4 s | clouds ghost under the chapter card (5:44.9-5:45.4), desk fades up almost still (net zoom 1.01): no visible rise |

## Differences

| # | REF: time, what it does | NEW: time, what it does | Why it reads cheaper | Fix | Severity |
|---|---|---|---|---|---|
| 1 | 2:18-5:45. A campaign: Ferguson goes inland, the over-mountain men gather, cross the mountains, turn, ride through the night, close on the ridge. Dates roll, both sides' generals travel with their boxes | 1:49-2:20. Lee crosses, McClellan's boxes nudge and vanish, four red boxes hop to Sharpsburg | The viewer never learns where the armies are heading. The battle just starts | Build a real approach of 90-120 s on the desk: Lee north, the split to Harpers Ferry, McClellan west, both closing on the creek. Needs new narration from sourced facts; 31 s of voice cannot carry it | must |
| 2 | 5:21-5:44. The blue column moves toward the red box until contact, THEN the dive | 1:55-2:01. The Union army appears near Washington, moves a little, is hidden at 2:01 and never reaches Antietam. After the dive five blue boxes are simply there | The most important march of the story is missing. The dive lands on an army that did not arrive | Keep the blue boxes and McClellan's banner on the sheet; march them by road to the creek's east side before the dive. Lee's banner stays with the red boxes too (it leaves at 1:55) | must |
| 3 | 5:49. Cloud gathers over a map, thickens, opens on the ridge | 2:20.2. Camera stopped, whole picture turns to cloud in one frame | It is a cut with a cloud pasted on it. This is the owner's "cheap way" | Push the desk camera onto the red ring for 1.5-2 s, clouds gather over 10+ frames, 0.2 s full, part over the field. Copy the opening's 26.7-29.0 dive, which is good. edit.json now has `gather: 1` for dive2; this cut does not show it. Gather alone is not enough: the camera must push | must |
| 4 | 5:49-8:58. One battle, one ridge, one map, so no change of place | 3:36, 4:06, 4:46. Cornfield to Sunken Road to Bridge to Hill's attack by 10-frame dissolves; boxes of both maps ghost over each other | Reads as a slide show. No idea where the bridge is from the cornfield | At each change: rise to the valley sheet (creek, town, the three places), show the boxes shifting south, push, dive again. ~3-5 s each; ~3 extra dives and rises. If one join stays inside the battle look, fly the camera across the `field` map, never dissolve | must |
| 5 | 8:58-9:02. Cloud opens on the road junction, camera pulls back 4 s until the whole sheet lies in the dark room | 5:42-5:46. Chapter card covers the rise; the desk fades up, still | The film never comes back up to the table | End the battle, rise in clear view, pull back until the desk edge shows (4 s), night falls, THEN the chapter card. `clips` is empty in NEW; REF has `rise_q4` | must |
| 6 | 9:05-15:56 and 20:12-20:40. After the battle boxes still carry the story: the prisoner column shrinks day by day, guards leave, men change colour | 7:16-23:15. Boxes on 7 % of the time. Stacks of slips repeat the narrator's words beside an empty map | Text over wallpaper. This is 75 % of the film | Give every after-battle scene one thing that travels: ambulance trains to Frederick, Lee's wounded over the ford, burial parties along the lane, dead moving to the cemetery and to Hagerstown. Halve the slips; keep numbers, names and dates | must |
| 7 | 0:07.3. Red boxes land on the home map as it is first seen; "about 1,000" by 0:12 | 0:06.5-0:26. Bare map; slips LONDON / WEIGHING A PEACE / BUILT ON SEPARATION, then three more | 21 s without an army. The first thing the viewer does is read | Put Lee's red boxes and the Union's blue boxes on the home map by 0:07 and let them move under the London and Washington lines. At most one slip per line | must |
| 8 | 1:20-1:58, 9:00-9:32, 16:48-17:10, 20:12, 22:14-22:22. Sheet edge, frame and dark room keep returning | After 0:27 the whole desk is not seen again. Slivers of edge at 8:08-8:34, books at 9:34-9:42 | Without the table it is only a flat map | Open and close each chapter on the wide desk (2-3 s, edge and lamp in frame) and travel in from there. Target 150 s+ with the desk visible | must |
| 9 | 1:17-1:26. Rise, reading, pull-back, and the column is already walking | 1:05-1:14. Two rows of boxes stand still, then fade out; NOT ONLY A BATTLE | The rise lands on nothing | Pull back 2-3 s after the cloud. Move the boxes: the armies draw apart, the wounded stream out to the farms | must |
| 10 | 22:14-23:02. Wide desk with boxes, last question, then a pull-back to the lamp-lit table with the title and NEXT | 23:17-23:33. Dark flat valley, one slip THE REST OF THEIR LIVES, held ~16 s | The film stops instead of ending; no end-screen composition | After the candles, pull back to the lamp-lit desk; title and NEXT; keep it moving. Restore REF's `pullback` clip | must |
| 11 | Holds of 8 s+: 17 | 35. Longest 18:25-18:49, 6:03-6:23, 19:08-19:27, 11:30-11:48 | Slide-show rhythm | No hold over 8 s without a travel, a moving mark or a reading being marked | should |
| 12 | 3 swings (17:11, 20:04, 22:06) | 6 (8:34, 12:30, 17:32, 18:06, 19:49, 20:12), all blurs | A blur hides a missing camera path | Between home and valley sheets, push in or pull out through Sharpsburg. Keep at most 2 swings | should |
| 13 | Long marches follow printed roads behind a trail | 2:12-2:13. Red boxes slide straight across country in ~2 s | Pieces being tidied, not an army marching | Road paths, a column with spacing, a trail, 4-8 s per leg | should |
| 14 | Places named as armies reach them | 2:13-2:19. Boxes stand in a tidy stack on a bend, six words of slip around them; the ridge is not visible | The key terrain is described, not shown | Finish on the valley sheet, where the creek, town and river have room; light the ridge | should |
| 15 | Reading scenes still sit over a map with boxes | 12:52-13:10, 16:34-16:44. Heavy black newspaper scans | Dirty, hard to read | Clean the scan or set the quote as a card | nice |

## Where NEW is as good or better
- Title from space, cloud drop to the home map, pin and raised name, and the opening dive: same quality as REF. Do not rebuild them; copy that dive.
- The push from the wide home map to Washington at 0:14-0:15 is a good camera travel.
- 6:49-6:57, Lee's column crossing Boteler's Ford by night: the best desk scene in NEW and the model for the rest.
- 23:03-23:11, the 23,110 candles: a stronger closing image than anything in REF's last chapter.
- 22:30-22:44, the camera over the real 1864 burial map: strong payoff.
- Town names arriving on their word: cleaner than REF.
- Number of camera moves is close to REF. The problem is what moves, not how often the camera moves.

## Do NOT copy from REF
- Its dive 2 starts out of a chapter card onto a close map, not from the desk. NEW should do better: desk, push, cloud, field.
- Its chapter cards sit on the join. Put NEW's cards before the push or after the rise.
- Its four-slip stacks (15:44) and long readings over still boxes (11:20-11:41).
- Its single battle map: Antietam needs several places.
- Its own holds: up to 22 s.

## Not verified
- Sound: I did not listen. Whooshes, music and voice pacing are not judged.
- I sampled frames; I did not watch either film in real time.
- Box and desk-edge numbers are detector results with misses and false hits; boxes under night light are undercounted.
- The cut does not match today's sources: timing.json has a paragraph (b-5) and later times that are not in this cut. Every time here is read from the video; the slip and camera counts are from today's scene files.
- Any new march needs its dates, roads and units checked against the fact notes; I did not check history.
- Commanders and the fighting itself are the other critic's half.
