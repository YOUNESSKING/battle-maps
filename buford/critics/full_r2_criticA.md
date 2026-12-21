# Full film critic A, round 2: look vs r22, realism, cool

Film: `buford/build/buford.mp4` (1080p, 13:10.6). Compared with r22 (`research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`), `drift_full_r2.jpg` and the round-1 report. Scratch files are in `/tmp/claude-0/s/817947058975/scratchpad/critA2/`.

What I checked:
- **Whole film:** contact sheets every 3 s (264 frames).
- **Hook:** 0-42 s at 1 fps and 58-84 s at 2 fps, covering the snap cuts, the dips and the motion in the dead stretches.
- **Dive/map seam:** every frame from 7.35 to 7.95 s on the plaque, every frame from 7.75 to 8.35 s on the Gettysburg label and town, and 8.0-8.8 s at 10 fps for the blue pins.
- **Archive block:** 84-120 s at 1 fps.
- **Brandy haze:** full frames at 333, 340 and 347 s.
- **Contact gaps:** 27.5, 29.5, 600.5, 606 and 612 s.
- **Ridge labels:** 549 and 552.5 s.
- **m3e and m3f:** 637.2, 663.5-665.5, 676.5 and 678.5 s.
- **Ending:** the statue shot (738 s) and the poll card (766 s).
- **m1d hand-off:** 222.4-225.4 s at 4 fps.
- **Waud sketch:** 433 s.
- **Flash-gate failures:** 240 px crops from N-4 to N+2 for 6528, 6957, 7039, 19111, 19125, 19294, 19302, 19928 and 19931, plus the full frame at 664.3 s.

## Scores
- **LOOK vs r22: 8.4 / 10 (round 1: 8.0).**
  - **Matches r22:** the locked blocks are unchanged and on-reference: dive, clouds, the pocket-watch plaque, THE ARMIES, volleys, cannon, the gold title, the ledger and the method cards.
  - **Seam:** the plaque hand-off is now a clean one-frame swap.
  - **Brandy haze:** reads as river mist laid along the Rappahannock, not a smear.
  - **What still drifts:**
    - For about 5 frames right after the plaque swap, the Gettysburg label, the town and the roads are doubled (new must-fix 1).
    - The 2D Gettysburg map is still much barer than the dive's 3D map a second earlier and than r22's 2D frames. That is declined art, so it is not scored down further.
- **REALISM: 8.5 / 10 (round 1: 7.5).**
  - **Contact gaps:** now about one box width at hook-c and m3g. That reads as a carbine skirmish line, not melee.
  - **Ridges:** Herr Ridge is west of Willoughby Run, McPherson's Ridge is east of it, and the vedettes are out on Marsh Creek. This is right.
  - **Placement:** the Buford banner is now among his brigades, NW of town, in hook-d. CEMETERY HILL is labelled and correctly placed south of town. The statue ring sits on McPherson's Ridge at the pike, with four gold markers for the guns. The archive Pope portrait is correct.
  - **Remaining:**
    - At evening, three blue cavalry boxes stay NE of town on Rock Creek, trading smoke with Early, after the narration has the Union corps broken and Buford's troopers fallen back to Cemetery Hill (must-fix 3).
    - Some legend sub-lines don't match the boxes on screen (nice-to-have).
- **COOL: 8.2 / 10 (round 1: 7.5).**
  - **Better:** the hook snap cuts are tighter, and the Brandy and Manassas snaps now carry action. The poll card dims the units. The Waud sketch now reads, and the 3 July and Cemetery Hill beats land well.
  - **Flat spots still there:**
    - The archive block at 1:27-2:00 spends about 10 s on one Buford photo and about 11 s on one near-static Waud sketch, right where viewers decide whether to stay into move 1.
    - At 11:04 the dispatch card covers the top of the battle line, and the volley there starts hidden under it.
- **OVERALL: 8.3 / 10 (round 1: 7.8).**
  - Not yet 8.5. Four cheap fixes remain: a seam ghost, the archive pacing, the dispatch card collision and the evening NE boxes.
  - None needs a re-bake or a restyle. With them done I expect about 8.6-8.7.

## Round-1 must-fix verification
1. **Doubled plaque at the seam: FIXED.**
   - Frame by frame from 7.35 to 7.95 s, the 3D plaque swaps to the 2D plaque in one frame (about 7.58 s) with no ghost. The text shifts by a few px at the swap, which is not noticeable at speed.
   - Partly carried over: the same crossfade still doubles the map label and roads a moment later (new must-fix 1).
   - The blue pins now fade in over about 0.4 s from 8.3 s instead of popping. That is acceptable.
2. **Headless archive portrait: FIXED.**
   - Item 5 is now the LoC Pope portrait (102-108 s), on the "Pope gave him a star" line.
   - Buford's chin is in frame at 87-97 s.
   - New small issue: Heth (98 s) opens cropped at the moustache for about 1 s before the pan reaches his eyes.
   - The 9 s Pope-retreat sketch was not split; it now runs about 11 s (new must-fix 2).
3. **Contact gaps: FIXED.** At 27.5 s and 600.5-612 s, Heth's boxes stand about one box width off, with smoke between the lines. m3e already matched this.
4. **Brandy white blob: FIXED.** At 5:33-5:48 (333-348 s) an elongated haze follows the river bend at Beverly's Ford. It still has a bright core but reads as river mist.
5. **"1, 2 OR 3?" over the units: FIXED.** At 766 s the units are dimmed to about 25% under the poll cards.
6. **Waud Brandy sketch nearly blank: FIXED.** At 433 s the pencil lines read dark sepia and the buildings and flag are clear.
7. **Flash sync: MOSTLY FIXED. Judged by eye at N-4 to N+2:**
   - **m1d 6528, 6957 and 7039:** the tongue peaks on N. With SFX one frame early, the sound leads by 1 frame (33 ms). That is inaudible, so these are gate noise.
   - **m3e 19111 and 19294:** the tongue appears on N-1. That is in sync.
   - **m3e 19302:** a same-muzzle repeat of 19299-19301, which is a known false positive.
   - **m3e 19125:** the tongue appears on **N-3** and peaks on N-2, so the sound is still about 2 frames (50-70 ms) late on a solo, prominent shot. It is borderline audible, so it goes in the nice-to-haves.
   - **m3f 19926-19930:** the first muzzles flash under the bottom edge of the dispatch card. Sound and picture are in sync, but the flash is hidden, so it is a layout issue, not a timing one (new must-fix 4).

Round-1 nice-to-haves:
- **Fixed:**
  - #2: the hook-d banner sits among the brigades.
  - #3: the m1d hand-off is now a clean fade out and in, with no ghosted half state.
  - #6: CEMETERY HILL is labelled (Herbst Woods and the Seminary art were declined).
- **Not fixed:**
  - #1: the hook-d arrows are still thin, straight strokes, but they serve as a "far to the south" pointer, which is acceptable.
  - #7: the evening NE boxes are still there (promoted to must-fix 3).

## NEW must-fixes (most important first)
1. **About 7.98-8.12 s (frames ~239-243), hook-a to hook-c seam: doubled map.**
   - Problem: about 5 frames after the plaque swap, the 3D and 2D map layers cross-fade with a small offset, so the "Gettysburg" carved label shows twice. The letters are offset by about 10 px and read "Ggettysbuurg". The town block and the road lines are also doubled, and the 3D reed and tree sprites ghost out over it. It is the same family of defect as the old doubled plaque, and the eye sits on the town at this moment because the gold ring appears there.
   - Fix (in `dive_v6copy/films/buford.json` or the hook-c start), either:
     - hard-swap the 3D label, town and roads to the 2D ones on one frame, as was done for the plaque; or
     - hide the 3D label for the crossfade, and let only the 2D label fade in after the swap.
2. **1:49-2:00 (about 109-120 s) and 1:27-1:37 (87-97 s), archive block after hook-b: two long static stills.**
   - Problem:
     - The Waud "Pope's army" sketch holds about 11 s with a barely visible drift.
     - The Buford portrait holds about 10 s.
     - Together that is 21 of the archive block's 33 s on two stills, just before move 1, which is the retention-critical stretch.
   - Fix in `archive.json`:
     - Split the sketch into two moves: a push-in on the officer and the smoke at the left, then a pan right across the burning line. Or trim it to about 6 s.
     - Cut the Buford hold to about 6 s, or give it a second move (slow push to the eyes).
     - Also start Heth's pan at focus y about 0.25, so the first frame at 98 s shows his eyes, not just the moustache.
3. **11:16-11:30 (about 676-690 s), m3f evening wide shot: Union cavalry NE of town.**
   - Problem: three blue cavalry boxes sit on Rock Creek east of the town and trade smoke with the red XX boxes (Early). This comes after the narration says the two Union corps broke and Buford's troopers fell back onto Cemetery Hill. Historically, by then Buford's division was on the Union left (south-west, toward the Emmitsburg Road). The two blue cavalry boxes SW of Cemetery Hill are already right.
   - Fix (m3f scene script): move the three NE boxes to the south-west flank, beside the other two, or onto the ridge south of Cemetery Hill. Drop the smoke puffs on that NE edge.
4. **11:03-11:07 (about 663-667 s), m3f: dispatch card covers the fight.**
   - Problem: the "BUFORD'S DISPATCH · 1 JULY 1863" card sits over the north end of the battle line. One blue box is under it, and the first volley (19926-19930) fires under its bottom edge, so the viewer hears a volley and sees only a glow leaking under the paper.
   - Fix, either:
     - move the card up so that its bottom edge clears the top unit row (card y about 40-60 px higher at 1080p, or shift it right over the empty ground east of town); or
     - delay that volley's `SFX` and muzzle until the card leaves.

## Nice-to-haves
1. **m3e 19125 (about 637.5 s):** move this one shot's SFX 2 more frames earlier. Its tongue peaks on N-2.
2. **Gettysburg 2D map density:** the dive shows trees and buildings around the town, and the 2D map a second later is bare (8.2 s, and in all m3 shots). This is declined art, but even a few existing kit tree-clump sprites west of town as overlays would close most of the r22 gap.
3. **Legend sub-lines vs the boxes on screen:**
   - At 31 s the legend says "infantry division" for Heth, but the boxes carry X (brigade) marks.
   - At 637 s it says "Buford + Reynolds's corps" while only cavalry and gun boxes are on screen, until the infantry arrive at about 10:39.
   - Word them to match the boxes on screen, or bring the first I Corps box in on "Reynolds".
4. **12:13-12:20, statue shot:**
   - The "McPherson's Ridge" label overlaps the gold gun markers. Nudge the label up or left by about 20 px.
   - The frame is otherwise empty for about 5 s. A slow push-in onto the ring would give it motion.
5. **Hook-d arrows (43 s):** still thin, straight strokes, and one has no head. The kit sweep arrow along the Emmitsburg and Taneytown roads would look better.

## Verdict
**8.3 / 10, close but not at the 8.5 target.** All seven round-1 must-fixes landed or are acceptable, and realism is now solid. The remaining four must-fixes are a 5-frame seam ghost, archive pacing, one card layout and one unit placement. All are scene-script or `archive.json` edits with no re-bake.
