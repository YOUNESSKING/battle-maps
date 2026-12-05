# Pilot 2, critic A: the look against r22, realism and "cool" (Custer #23, round 2)

Pilot: `custer/build/pilot2.mp4` (43.66 s, 1080p30). Reference: r22 + `research/look_lock_stylew/golden/`. I read `drift_pilot2.jpg` in six crops and pulled my own frames (every frame of the seam, 222-262; volley offsets; both cuts). Scratch files are in `/tmp/claude-0/criticA_pilot2/` (`seam_plq.jpg`, `volleys_a.jpg`, `cut1.jpg`, `cut2.jpg`, `sheet.jpg`).
The gate was taken as given: LOOK LOCK OK, 0 dark frames, flash sync 74/74. I do not flag the plaque or THE ARMIES (they are the chosen HUD) or the known lock limits: dive pins can't be timed per flag, box pins draw only the X/W symbols, a scene carries one smoke preset, and the red-at-blue burst length (OWNER_DECISIONS 17).

## Scores
- **(1) LOOK MATCH vs r22: 7.5 / 10** (was 6.5)
- **(2) REALISM + COOL: 6.5 / 10** (was 5.5)

## Verdict: render the full film: YES
Both round-1 blockers are solved or nearly solved:
- **F2:** hook-a's volleys are now r22 size.
- **F1:** the plaque no longer doubles for 4 frames or snaps. What is left is a 0.3 s sliver.

The open items are content fixes inside hook-a and hook-c only (R1-R4 below). They need a re-render of those two scenes, not a third pilot. Body scenes can go ahead.

## Round-1 items re-checked
| # | Item | Status | Evidence |
|---|------|--------|----------|
| F1 | Plaque doubles in the seam | **PARTLY** | The track is smooth now (y 64 to 18, no frame step). One plaque reads through 222-240. Three faults remain, each 0.1-0.35 s: (a) frames 242-246 show a ghosted "1863" (a second set of numerals about 3-5 px off); (b) frames 246-252 show a doubled bottom border on the plaque; (c) frames 247-256 show a second plaque's lower edge as a sliver across the top edge. The top strip is 120-160 brightness against about 82 for the map, so it is visible on a normal screen. r22 shows only a 2-3 px ghost. |
| F2 | Hook-a bursts 2.5x r22's depth | **FIXED** | The red boxes halt about 40-50 px from the Michigan line, which is r22's gap. At +0.1 s, one tongue with a fireball sits at the box (`volley_0s1`). At +0.5 s the puffs are about 1.5-2 box heights, sitting between the lines (`volley_0s5`). At +2 s, thin grey haze columns rise between the lines (`volley_2s`). At V2+5 s (frame 740) the smoke is gone. One difference: at V1+5 s (frame 652) the haze stands as 4 tall vertical pillars (about 100 px) rather than r22's low band. That is minor. |
| F3 | Trace drawn over the white-out | **FIXED** | The trace ends before the clouds, and frames 198-215 are clean. The three timed red pins carry Stuart's ride. |
| F4 | Giant "Gettysburg" and the black anchor house | **MOSTLY** | At K 2.0 the label is about 60-75 px tall at 6.3-6.6 s (was 270), still about 2x r22's "Georgetown". The anchor houses are still dark slabs on sand pads, about 1.5-2x r22's brown house clusters (3-4 of them on screen at 1-6 s). This is a lock-side limit of the low K, so I accept it. |
| F5 | Cut jumps at 721/722 and 863/864 | **PARTLY** | **863/864: FIXED.** The frames are identical (mean diff 0.4), the cannon cloud no longer pops, and no flag pops in. **721/722: the woods style is fixed** (one close look). But there is a new **GRADE POP**: the frame mean jumps from RGB 88/91/50 to 96/102/58, about +9 % brightness, with the map unmoved (best offset 0,0). The red boxes also nudge about 10-14 px, and V2's last haze is cut. See R1. |
| F6 | Cannon fires through its own line | **PARTLY** | The gun is now east of the line on open ground, and the line of fire clears every blue box. The fireball is on 772/773, and a small 5-lobe cloud is beside the gun at +1 s. But the camera stays wide (no push-in), so the gun is a small box in the lower right. At +3 s (frame 862) the camera has panned north and the gun is off-frame, so the `cannon_3s` moment can't be shown. See R3. |
| F7 | Empty landing frame | **PARTLY** | "THREE MILES EAST" arrives at about 9.3 s, but frame 258 is still a blank pasture with no place name. The three red boxes are clipped at the top edge (y about 15-40) for 8.6-9.5 s. See R2. |
| F8 | US flag and stamp placement | **FIXED** | The flag is south-east of the hub by the blue boxes. "PICKETT'S CHARGE" sits between the lines at 4.0 s. |
| F9a | "Gettysburg" clipped during the CW settle-back | **NOT** | Frame 330 shows "ttysburg" cut by the left edge. |
| F9b | Michigan boxes without the "X" echelon mark | **NOT** | The 4 boxes of the blue firing line have no "X". The red boxes and the two lower blue boxes have one. |
| F9c | THE ARMIES subtitle changes | **NOT** | It reads "Lee's cavalry" at frames 300 and 502, then "Stuart's cavalry" at frame 721 and through hook-c / hook-d. The change happens inside hook-a while the key is hidden behind the 3,400 card. |
| F9d | Hook-d "great column" | **NOT** | It is now 7 boxes in a loose diagonal scatter with impact dust. It moves about 20-30 px in 7 s (frames 900 to 1124) and does not read as a charging column. See R4. |
| F9e | Stuart's banner in the charge | **FIXED** | The banner stays on Cress Ridge. |
| F9f | Red arrow starts as a blob | **NOT** | Frame 280 still shows a dark red capsule near the boxes before the arrow draws. |

## New checks asked for
- **Dive at K 2.0 vs r22 (1.0 / 4.0 / 5.9 / 6.3 / 6.6 / 7.0 s).**
  - **Matches r22:** the cumulus, deck, push and white-out (7.0 s: flat ivory, as r22). The fade-in from frame 0 is dark, as r22's. The plaque shows from the spoken "1863" (r22 has its plaque from 0 s; ours follows our text rule, which is fine). The blue pins now carry the X tick, as asked in round 1.
  - **Differences:**
    - The map reads about 1.4x larger than r22's, so the pins bunch within about 250 px of the hub while r22 spreads its pins across the map.
    - The dive ends on a town hub plus a big label, where r22 ends on open fields.
    - At 6.3 s the red pins are half transparent (timed fade). r22's are solid at this moment. Acceptable.
- **Plaque through the seam (226-260):** see F1. It is clean except 242-256.
- **Hook-a volley smoke at +0.1 / +0.5 / +2 / +5 s after 16.73 and 19.65 s:** matches the golden frames, except the V1+5 s pillars (minor). One more point: at V1+2 s (frame 562) the 4 blue boxes carry a gold focus outline. It is not in r22's volley stills, but it is a kit device, so it is fine.
- **Woods continuity:** one woods style across 721/722 and 863/864, so the woods are fixed. The 721/722 grade pop is new (R1).
- **Cannon cloud:** the size is right (about 1.2-1.5 gun boxes at +1 s), and it no longer pops at the cut. It has no stage at +3 s because the camera leaves it (R3).
- **Hook-d volleys:**
  - The bursts are band-like along the line (r22-like).
  - But the target is about 300 px away. Decision 14's 70-90 px rule was applied to hook-a, not to hook-d.
  - The smoke fills a gap between two boxes about 160 px apart where no troops stand, so it reads as a wall of smoke with no line behind it.
  - The US flag pops in at about 34.4 s (frames 1000 to 1034).

## Remaining fixes, ranked (content-only; hook-a and hook-c re-render)
1. **R1 (721/722 grade pop, hook-a to hook-c).**
   - **Problem:** the frame gets about 9 % brighter in one frame while the framing is identical, so it reads as a flicker. Units also nudge 10-14 px, and V2's tail haze is cut.
   - **Fix:** give hook-c the same grade and vignette values hook-a ends on, or ease hook-a's grade to hook-c's over its last ~1 s. Copy hook-a's last unit positions into hook-c exactly. Either let V2's haze finish before 24.07 s (move V2 or the cut) or re-declare the haze at the head of hook-c.
   - **Pass:** mean diff over 721/722 is below 2, as at 863/864.
2. **R2 (landing, 8.6-9.5 s).**
   - **Fix:** bring the three RC boxes 60-80 px down so they sit fully in frame from SW+1.6. Carve "Cress Ridge" (over the red boxes) or "Hanover Road" on its word at the landing, or move "THREE MILES EAST" to land with the frame, as r22's "Nelson's Ferry" does.
   - **Also:** fade the red arrow in with its head already drawn (F9f).
3. **R3 (cannon framing, 25.7-28.7 s).**
   - **Fix:** push the camera about 1.4x toward the gun for the shot, so the fireball, the gun box and the target direction share the frame as in r22's `cannon_flash`. Hold the camera until about +3 s before the pan north, so the cloud drifts and fades on screen (`cannon_3s`).
4. **R4 (hook-d).**
   - **Fix:** make the "great column" a column of twos that covers about 150-200 px toward the guns during hook-d, so the charge moves. Add 1-2 blue boxes in the gap that the volley smoke fills, so the smoke has a firing line. Bring the nearest red to about 120 px or less from the firing blue line for the first volley. Place the US flag from frame 0 of hook-d, or keep it off.
5. **R5 (small, any order).**
   - **Echelon marks:** give the Michigan line `ech: "X"`.
   - **Key subtitle:** use one THE ARMIES subtitle for the whole hook ("Stuart's cavalry").
   - **CW settle-back:** shift it about 80 px east so "Gettysburg" isn't clipped.
6. **R6 (plaque sliver, frames 242-256).** If one more plate-track pass is cheap, push the dive plaque's track ~6-10 px lower over 240-256, so the second plaque sits under the 2D plate instead of peeking out at the top edge. Otherwise accept it: it lasts 0.35 s inside the brightest part of the seam.

## Backlog (owner, lock-side, no action)
- A low dive K (2.0) still magnifies the v6 anchor houses and the baked labels about 1.5-2x r22's. As in round 1, note in LOCK section 3 that the wide map should be cut so the dive K stays at 2-3.
