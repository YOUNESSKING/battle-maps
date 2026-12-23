# Pilot critic A: LOOK + REALISM (Battle 30, Kings Mountain)

Pilot: `kingsmountain/build/KM_pilot_A.mp4` (107.2 s, 1920x1080, 30 fps). Drift sheet: `kingsmountain/build/sheets/drift_pilot.jpg` (14 pairs: V6, V7 and r22 beside ours).
Inspected: 1 fps contact sheets of the whole pilot; the dive (16.4-20.4 s, every 4 frames), the rise (76.4-78.4 s, every 2 frames) and the s1 -> s2 join
(20.4-22.4 s, every 3 frames); about 20 single frames enlarged. Judged on the drawn desk, as asked.
Look lock run on `build/battle_only.mp4` (1,722 frames, not the pilot file itself): LOOK LOCK OK, 0 dark frames, render checks PASS. Flash sync NOT checked (no shots file passed).

## Scores
- **LOOK 7.5 / 10.** The desk matches V6 (sheet, margin, candle, real pages, dividers, slips) and improves on it: larger reading text, whole lines, a clear Biggerstaff's layout.
  The banners match V7 and no longer hide the neighbouring boxes once settled. Battle boxes are 2h: about 80 x 53 px with the edge, measured red (210,70,47), blue (33,62,148).
  Volley, haze and light are close to r22. No old-size boxes and no Style W plaque in the dive. Points lost: names, the 21 s join, night colours, two crosses, two typefaces.
- **REALISM 7 / 10.** The ridge runs SW-NE with a bare crest and wooded slopes. The columns follow Draper: Virginia at the SW end, Carolinians up the SE side,
  over-mountain men on the NW. Campbell has no face, his flag has 13 stars, Ferguson has the miniature. Points lost: the army that vanishes, December prisoners at Gilbert Town,
  invented Loyalist positions, flags on the wrong boxes.

## Verdict: YES-with-fixes
The mix works and reads as one film. Fix the MUSTs before the full render, because 1, 4, 5, 6 and 7 come from shared code or habits that will repeat in every chapter.

## Name density, every desk shot (the owner's remark)
| time | printed names on screen | spoken here? | verdict |
|---|---|---|---|
| 0-1 s | Gilbert Town, Charlotte, Cherokee Ford | none | one too many |
| 1-4.5 s | Cherokee Ford, small, under 1780 / THE CAROLINAS | no | remove |
| 5-7 s | Gilbert Town, Charlotte, The Cowpens; Cherokee Ford returns at 7 s | none | too many |
| **8-12 s** | **Gilbert Town, Charlotte, Alexander's Ford, The Cowpens** + 7 boxes + a card across the frame | none | **the crammed shot** |
| 13-17 s | The Cowpens, Cherokee Ford + KINGS MOUNTAIN | only Kings Mountain | keep Kings Mountain only |
| 78-82 s | The Cowpens, Cherokee Ford, then Gilbert Town (half faded), Alexander's Ford | none; **Kings Mountain is absent** | wrong names |
| 83-87 s | Gilbert Town, Charlotte, The Cowpens, Cherokee Ford | none | two too many |
| **88-93 s** | **Gilbert Town, Alexander's Ford, The Cowpens, Cherokee Ford** (+ Charlotte at 93 s) + two counters | none | **crammed** |
| 94-107 s | BIGGERSTAFF'S only | yes | **right: the model for the film** |

Names also blink on and off as the overlap rule tests them (Cherokee Ford: on at 0-4, off at 5-6, on at 7, off at 8-13, on at 14 s). That restlessness adds to the crowded feeling.

## MUST
1. **0-17 s and 78-93 s: too many names, and the wrong ones.** Printed names in the cold open: Gilbert Town and Charlotte only. Remove the text of Alexander's Ford, Cherokee Ford and
   The Cowpens (drop the two ford symbols too; the small Cowpens homestead may stay unnamed). Kings Mountain and Biggerstaff's land on their words. Make visibility a fixed list per shot, so
   a name never blinks. For the film: at most 3 printed names per desk shot, and only places the current chapter uses. The "about 6" in OWNER_DECISIONS 14 is too loose for this remark.
2. **20.9-22.2 s: the blue army vanishes and reappears.** At 20.4 s eight blue boxes ring three red ones. The dissolve at 21.0-21.3 s ghosts blue over red, and from 21.3 to 21.6 s there is no blue at all.
   Blue then fades in on open ground west of the ridge, and red has become seven boxes. Fix: land the dive with the red boxes and NO ring, so blue first enters from the west frame edge on
   "They were hunted"; or carry the ring over, matched in position. Use the same number of red boxes on both sides of the join and a clean cut, not a dissolve.
3. **86-93 s, DECEMBER 1780: the last prisoners stand beside Gilbert Town.** Under the counter 130 a red box sits between two guards near Gilbert Town. The fact notes have the remaining men at Hillsborough by
   22-23 November and at Salisbury jail, both off this sheet; the column has also barely moved when the date flips at 86 s. Fix: march the column NE along the thread and off the sheet edge before the
   December slip, then let the counter carry the 130 (or cut to the wide Carolinas sheet). The thread must run to the edge too: at 88 s its end hangs loose in the woods.
4. **97-107 s: the boxes lose their side colours by torchlight.** Red measures about (210,120,52), orange; blue turns pale sky blue; the cream crosses go tan. Put the torch glow under the boxes, or cap its
   effect on them, so the 2h red and navy survive. The night belongs on the ground.
5. **60.9-71 s: white flags sit on the neighbouring boxes.** At 62 s the NE flag touches the BLUE box, so the Patriots seem to surrender, and four others cover the edge of the next red box.
   Fix: shorter pole, a flag about 60 % of the size, standing straight above its own box and leaning away from its neighbour. Check every flag against every box.
6. **24.7-28.5 s: VIRGINIA / THE CAROLINAS / BEYOND THE MOUNTAINS are too small for a phone,** and like AMERICANS · ON BOTH SIDES (52 s) and HIT BY AT LEAST SIX BULLETS (58 s) they use a
   condensed sans that appears nowhere on the desk. Fix: the desk slip style (Cinzel on paper), the three origin tags at least 1.6x larger.
7. **15.8-17 s and 78-82 s: Kings Mountain itself is badly marked.** At 15.8 s its slip covers the corner of a red box and the pin is stuck through another box. After the rise the sheet has no unit, no pin
   and no name at the ridge for about 4 s, although "that ridge" is the subject. Fix: pin on bare ground at the ridge with the boxes beside it, the slip clear of all boxes; keep pin and name on the sheet from the rise until the column leaves.

## NICE
8. **7.5-15 s:** six Loyalist boxes drop at places no source gives (one on the Cherokee Ford symbol, one west of the Cowpens), then slide to the ridge under 7 OCTOBER, as if six columns converged that day. Fade the scattered boxes out as the date changes and drop the ridge boxes in place.
9. **1-6 s:** THE CAROLINAS and THE AMERICAN SOUTH label a sheet that only reaches from Gilbert Town to Charlotte. Use the wide `carolinas` sheet here if the orbit title does not replace the shot.
10. **Two crosses:** the X on desk boxes is about twice as thick as on battle and dive boxes (compare 15.9 and 17.6 s). Use one drawing.
11. **17.0-17.3 s:** one blue box west of the ridge dissolves into eight around it, with KINGS MOUNTAIN ghosting over them. Clear the slip first; bring the ring in under the first cloud. (Moot if fix 2 removes the ring.)
12. **18.3-18.9 s:** the white-out is flat grey, then jumps to warm cream halfway through. Match the two tones and keep some cloud texture. **19.6-19.9 s:** the ridge is bare before the boxes fade in; start them as the cloud opens.
13. **94-97 s:** almost three seconds of dark map with only a pin and slip. Bring the torch glow and the boxes in earlier, on "the victors".
14. **35-36, 45 and 64 s:** the first smoke puffs read as hard-edged pale clods, more so than in r22 because this map is darker. Soften their edges or lower their opacity a little, only within the lock.
15. **55-60 s:** a red box is sliced by the bottom frame edge. Pan slightly less, or fade it before the edge.
16. **77.3-77.6 s:** the Campbell banner and the quote card ghost through the cloud. Clear both before the rise starts.
17. **78-93 s:** the counters cover the compass rose and Charlotte's houses, leaving a town with no name. Shift the camera or the card.
18. **79-81 and 100-107 s:** the readings are very readable, but cut mid-word at both edges ("ferty", "Augu", "bagga"). A slightly smaller crop with whole words would look less like a torn strip.
19. **All battle shots:** the stream north of the ridge ends in a blunt stub. Taper it into the slope.

## Known flaws of the test
| flaw | now |
|---|---|
| boxes and commander tags in close-ups | fixed (Ferguson 47-60 s, Campbell 72-77 s) |
| carved place names large enough | fixed on the battle map; on the desk, fewer names is the answer |
| old-size boxes and plaque in the dive | fixed |
| seconds of bare map | mostly fixed; still 78-79 s and 94-97 s |
| diary text for a phone | fixed |
| red army back in one cut at 21 s | **not fixed** (MUST 2) |
