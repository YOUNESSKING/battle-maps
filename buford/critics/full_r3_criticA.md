# Full film critic A, round 3 (final): look vs r22, realism, cool

Film: `buford/build/buford.mp4` (1080p, 13:10.6, built Dec 21 15:14). I compared it with r22, my round-2 report and OWNER_DECISIONS item 20. `drift_full_r3.jpg` did not exist yet, so I made my own frames. Scratch files are in `/tmp/claude-0/s/817947058975/scratchpad/critA3/`.

What I checked:
- **Whole film:** contact sheets every 3 s (`sheet/s01-s09.jpg`, 264 frames).
- **Seam:** every frame from 7.30 to 8.47 s, both as full frames (`seam_tile.jpg`) and as a 540x240 crop of the Gettysburg label, town and roads (`seam_crop2.jpg`).
- **Archive block:** 84-120 s, about every 2 s.
- **m1c:** 183-195 s at 1 fps, 187.2-190.2 s at 5 fps cropped on McDowell, and the full frame at 188.8 s.
- **m3d:** 589.5, 590.3, 591.0, 591.6 and 592.3 s.
- **m3e:** 632, 634 and 636.5 s.
- **m3f:** 662-688 s, about every 2-4 s.
- **e1:** 736-744 s, plus a crop at 741 s.
- **Ending:** 766-774.5 s at 2 fps.
- **Waud Brandy sketch:** 432-435 s.

## Scores
- **LOOK vs r22: 8.6 / 10 (round 2: 8.4).**
  - The seam is clean now. There is one label, one town and one set of roads on every frame, and the dissolve reads as a plain camera settle.
  - The locked blocks are unchanged and on-reference: dive, clouds, the pocket-watch plaque, THE ARMIES, volleys, ledger, method cards and poll.
  - **What still drifts:**
    - The m1c "road to Pope" is a bare straight gold stick through McDowell's portrait (new must-fix 1).
    - The 2D Gettysburg map is still barer than the dive. That is declined art and is not scored down.
- **REALISM: 8.7 / 10 (round 2: 8.5).**
  - In m3f, Devin's boxes leave the NE edge and ride round east and south to the Union left. By 11:24 the cavalry sits SW of Cemetery Hill. The NE firefight with Early is gone. This is right.
  - The e1 ring sits on McPherson's Ridge at the pike, between Willoughby Run and the town.
  - Pope's portrait is on his name and the Waud sketch is on Second Manassas.
  - Remaining weakness: in m1c the road to Pope points at empty field. Pope is off-screen until about 194 s, so the geography of "sending it on to Pope" isn't shown.
- **COOL: 8.4 / 10 (round 2: 8.2).**
  - The archive block now moves the whole way:
    - Buford push-in, then a punch-in to the eyes (88-97 s).
    - Heth opens on his eyes (97.8 s).
    - Waud sketch in two moves (103-111 s).
    - Pope (112-119 s).
    - There is no static 10 s hold left before move 1.
  - The m3f dispatch card no longer hides the volley, and the e1 push-in gives the statue beat life.
- **OVERALL: 8.5 / 10 (round 2: 8.3).** This is the 8.5 target. All four round-2 must-fixes landed. One new defect came in with the m1c re-voice, and it is a quick fix.

## Round-2 must-fix verification
1. **Doubled Gettysburg label, town and roads (7.98-8.12 s): FIXED.**
   - I checked every frame from 7.30 to 8.47 s on a crop of the label and town. There is a single "Gettysburg" with no "Ggettysbuurg", a single town block and single roads throughout.
   - The 3D reed and tree sprites fade out cleanly over about 0.15 s around 8.05 s.
   - The flow bend is not visible as a warp.
2. **Archive stills (87-97 s and 109-120 s): FIXED.**
   - Buford now runs a push-in (88-92 s) and then a punch-in toward the eyes (94-96 s).
   - Heth's first frame (97.8 s) shows his eyes, and the label fades in.
   - The Waud sketch (103-111 s) has its label "SECOND MANASSAS, 30 AUGUST 1862 · SKETCHED BY A. WAUD". It pushes onto the smoke and officer, then pans wide right.
   - Pope arrives at 112.5 s, and his label appears at about 116 s, on his name.
3. **m3f Union cavalry NE of town: FIXED.**
   - At 676 s the three Devin boxes are E/NE of town, outside the red hatch, with no smoke. At 680 s they are moving south, east of Cemetery Hill. By 684-688 s there are 4-5 cavalry boxes SW of the hill and nothing NE.
4. **m3f dispatch card over the fight: FIXED.**
   - At 662-664 s the card sits lower right over empty ground SE of town, and no box is under it. The muzzle flashes at 666 s are visible.

Other items from item 20:
- **m3d (589-593 s): OK.** There is no ripple at 590.3 s. The volley lands at 591.6 s and the smoke line follows at 592.3 s. It reads as one volley.
- **m3e (632-637 s): OK.** The top red box is about 60-90 px inside the frame at 632, 634 and 636.5 s, and the red line is no longer cut by the top edge.
- **e1 statue (736-741 s): OK.** There is a real push from 738 to 740 s. The McPherson's Ridge label sits above the gold gun markers with clear space, then fades during the push.
- **End: OK.** THE ARMIES returns briefly with the subscribe button at about 771 s, is gone by about 773 s, and the end-screen hold (about 774-790 s) is clean.
- **m1c: Porter is gone and the road draws on cue, but the road itself is a new defect** (see must-fix 1).

## NEW must-fixes
1. **QUICK (one m1c scene tweak and a re-render of that scene). m1c, about 188.2-189.6 s (frames ~5646-5688): the "road toward Pope" reads as a stray stick through McDowell's portrait.**
   - Problem:
     - The gold line is a straight stroke of about 230 px at 1080p. It starts at the note, lower left of the banner, crosses diagonally behind McDowell's portrait and flag, and ends about 80 px above the banner's name tag in empty field. See `m1c_1888.jpg` and `m1c_road.jpg`.
     - It doesn't follow any road on the map. The real road north runs about 150 px to the right.
     - Pope is off-screen, and his banner only appears at about 194 s, NE.
     - At speed it looks like a spear or a broken banner pole stuck through the portrait, not "sending it on to Pope".
   - Fix in the m1c scene script (no re-voice):
     - Start the gold road from the note on the side away from the portrait, so it never crosses the banner.
     - Route it along the existing north road and run it to the top or right frame edge, in the direction where Pope's banner later appears. Give it the kit arrowhead, or a small "TO POPE" tag at the edge.
     - Alternatively, start the 193-195 s camera move about 1.5 s earlier, so that Pope's banner is in frame when the line stops "on Pope".
     - Either way, keep the halt pulse and the note greying as they are.

No other new defects found in the 3 s scan. The archive, Brandy, the move-2 battle, m3a-m3g, the ledger, the method cards, the poll and the end screen show no regressions.

## Nice-to-haves (all small, none blocking)
1. **8.1-8.5 s:** the gold ring around Gettysburg crosses the "urg" of the carved label. Nudge the ring about 15 px right, or move the label about 15 px left in the hook-c 2D map. This needs a hook-c re-render, so only do it if hook-c is re-rendered for another reason.
2. **About 771-773 s:** THE ARMIES pops back in for about 2 s with the subscribe button after the poll card, then leaves again. Keeping it hidden from the poll card onward would make the end calmer. Cosmetic.
3. **Still open (declined, not re-asked):**
   - hook-c "infantry division" legend
   - the m3e 19125 SFX nudge
   - Gettysburg 2D tree overlays
   - hook-d sweep arrows

## Verdict
**8.5 / 10. This meets the target.** Every round-2 must-fix is verified fixed, frame by frame where it mattered (the seam). The one new must-fix is a quick m1c scene tweak: reroute or extend the gold road so it doesn't stab through McDowell's portrait and actually points toward Pope. With it done, I'd score the film 8.6.
