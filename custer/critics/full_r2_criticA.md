# Full film, round 2, critic A: the look against r22, realism and "cool" (Custer #23)

Film: `custer/build/custer.mp4` (711.7 s, 1080p30). Reference: r22 + `research/look_lock_stylew/golden/`; drift sheet `build/drift_full_r2.jpg`.
Frames: every 2 s (12 contact sheets) plus full-res pulls at every suspect moment, in `/tmp/claude-0/criticA_full_r2/`
(`sheet_00..11.jpg`, `hookcd.jpg`, `cutcd.jpg`, `arch.jpg`, `m1f.jpg`, `tb.jpg`, `br.jpg`, `gun.jpg`, `cut548.jpg`, `cut550.jpg`, `recap.jpg`).
The gate is taken as given. I do not score against the known lock limits (OWNER_DECISIONS 15, 17, 21, 23), the plaque + THE ARMIES HUD, one
smoke preset per scene, or the frame 0 fade.

## Scores
- **(1) LOOK MATCH vs r22: 8.3 / 10** (round 1: 7.8).
  - **Better:**
    - Both same-map cut jumps are gone: m1-6 now pans; at the m3-2/m3-3 join (548.3 s) the camera is continuous.
    - The cannon clouds in m3b (563-568 s) sit on the muzzle side, about 1.5-2 boxes. m1-5's clouds (3:36-3:42) read about the same.
    - The plaques are clean at every scene start. The end tail is clean.
    - The opening dive, white-out and seam blocks on the drift sheet still match r22. The gold title, ledgers, method cards and focus light
      are r22-grade.
  - **Still below r22:**
    - **Mixed woods tiers.** The gettys wide (1:42-2:08, 3:58-4:14) mixes ink clusters with painted canopies. This is baked into the map
      (backlog, not a content fix).
    - **Pop-outs.** Small units disappear with a pop instead of a fade or a move: the three captured trains at 550.4 s (detailed below).
    - **Cards over the action.** Two cards sit on top of the units they talk about: 570-574 s, and partly 7:26-7:32.
- **(2) REALISM + COOL: 8.1 / 10** (round 1: 7.3).
  - **Strong now:**
    - **Hook-c:** the column forms on Cress Ridge on "already won", with the gun and its cloud in the same frame. This is real danger.
    - **The m1-6 rout:** it is on the red side, and Pickett's men fall back west.
    - **Tom's Brook:** it stays in frame.
    - **The m2c fugitives:** they stream down the pike to Strasburg, the bridge snaps and the trains are trapped. This is the best "stampede"
      read in the film.
    - **m3b:** a 10-gun artillery park with a clean label, three charges in and back, the night grade, then the break.
    - **LBH:** the 1876 plaque roll is right.
  - **Still weak:**
    - **Hook-d (29-43 s), the most-watched 15 s of the body:** the blue flank lines rush north and wrap the column on three sides within
      1.5 s of "came off the ridge". The red column looks surrounded before it has done anything. That kills the "Stuart is winning" danger
      the hook just built.
    - **Archive (90-94 s):** the label "CUSTER IN UNIFORM" still lands on Libbie's face and Custer's headless coat.
    - **Tom's Brook (5:16-5:23):** there is no chase. The blue boxes stand still while two red boxes drift off.

## Verdict: ship NO. Close: one short content pass (fixes 1-4), then YES
Fixes 1-4 are each a single scene re-render or a json edit. With them, my scores are about 8.5 / 8.6.

## Round-1 items: status
| Item | Status | Evidence |
|---|---|---|
| R1 archive Libbie shot | **PARTLY** | The caption no longer names Libbie, and the shot now ends on Custer's face (95-98 s). But the move is "in" from wide: for its first ~4 s, with the label up (90.5-94 s), the frame is Libbie's face + a headless coat labelled "CUSTER IN UNIFORM". Shots 2 and 3 also carry near-identical labels. |
| R2 hook-d column | **PARTLY** | The column is now 2 x 4 and coming SSE (good). But the flank lines move from the Hanover Road line to both flanks by 30.4 s, before "straight at the Union guns", so it reads as a pocket, not a charge. The "?" box comes from the SE, beside the column, not in front of it. |
| R3 hook-c red on screen | **FIXED** | 26-28.8 s: 8-box column on Cress Ridge + Stuart banner + gun cloud in one frame. |
| R4 Tom's Brook off frame | **PARTLY** | The camera now holds, and the card is off before the date roll. But 5:18-5:23 shows three blue boxes standing still and two red boxes drifting south, with a short blue arrow. "Chased his men so far..." has no pursuit. |
| R5 stale plaques | **FIXED** | 7:50 APRIL 1865 on "spring"; 2 April at m3-1; 1876 at the end-1 cut, 25 June on its words; 1877 on "Within a year"; the plaque leaves before the end screen. |
| R6 Walker's park | **FIXED (mostly)** | 10 gun boxes (reads as an L more than an arc). The label LEE'S RESERVE ARTILLERY is clear of the boxes. The cloud is on the muzzle side. New problem: the card covers the capture (fix 4). |
| R7 m1-6 Pickett | **FIXED** | 4:00-4:02: the smoke is on the contact line, the red boxes rout west with debris, THE ARMIES is re-captioned, and the camera continues. |
| R8 Waud label | **FIXED** | "6TH MICHIGAN AT FALLING WATERS · A. WAUD, 14 JULY 1863". |
| 9 Petersburg | FIXED | Carved at 8:00. |
| 10 lost guns | FIXED | Grey with a red edge, 6:00-7:00. |
| 11 548 s jump | FIXED | Continuous. |
| 12 Washington | Better | Winchester is framed north-west. "Washington" is still big from 4:52 to 5:04, which is acceptable. |

## Remaining fixes, ranked (content-only)
1. **Hook-d flank timing, 28.8-36 s (`scenes-src/hook-d.js`, the flank-line `march`es + `camera`).**
   - **Problem:** the six blue carbine boxes leave the Hanover Road line at about 29.2 s and are alongside the column by 30.4 s.
   - **Fix, step 1:** hold them on their road line (or let them step up only ~40 px) until "straight at the Union guns" (T_GUNS).
   - **Fix, step 2:** then bring them up to the column's FRONT HALF on both sides, about 90-120 px off, as the column comes on. Each volley
     follows its box's arrival.
   - **Why:** for the first 3 s the viewer should see a red column descending on a thin blue line and the guns. That is the danger the
     narration promises.
   - **Also:** stage the "?" fresh-regiment box (f0) square IN FRONT of the column's path. It now comes from the SE flank.
   - **Constraint:** keep the flash-sync rule, so firing boxes stand still for at least 0.3 s.
2. **Archive shot 3, 89.6-98 s (`custer/archive.json`, entry `arch_libbie.jpg`).**
   - **Fix:** change `"move": "in"` to `"move": "out"`, starting on the face at focus [0.77, 0.2], so the label appears over Custer's face.
     Or keep "in" and push the focus toward [0.7, 0.3] with a tighter start.
   - **Also:** relabel it so it differs from shot 2, for example "CUSTER, MAJOR GENERAL · BRADY, NEW YORK, 1865" if the date is sourced in
     SOURCES.md. Otherwise keep 1864. Shot 2 could read "WITH LIBBIE AND TOM CUSTER · BRADY, 1864", without naming Libbie, as the makers
     prefer.
3. **Tom's Brook pursuit, 5:16-5:23 (`scenes-src/m2a.js`, after the volley, "Instead, Custer chased his men so far").**
   - **Fix:** the three blue boxes + Custer banner march SOUTH-WEST after the red boxes, dust on, about 150-200 map px. The red boxes rout
     ahead of them (BW.rout, 3-4 boxes, not 2). The camera pans with them within the map edge (y ≤ 1620; the frame can slide west along the
     edge instead).
   - **Why:** "Woodstock Races" must look like a race.
4. **m3b capture card over the units, 570.9-573.4 s (`scenes-src/m3b.js` line ~128, `GG.card(..., 380, ...)`).**
   - **Problem:** the card sits across Custer's banner and the guns being taken.
   - **Fix:** move its y so it clears the park and the banner. Use the lower third (the 25-GUNS card in m2c at 7:26-7:32 has the same
     problem, `m2c.js` "ABOUT 40 GUNS"). Or frame the camera so the action sits in the upper half while the card shows.
5. **Captured trains pop out, 550.4 s (`scenes-src/m3b.js`, `hideU(["t1","t2","t3"], T_SURP + 2.0)`).**
   - **Problem:** the three grey trains vanish in one frame, while the eye is on the station.
   - **Fix:** fade them over ~0.6 s, or (better) let them finish rolling east out of frame before the hide. "Drove them off" is then shown to
     its end.

## Smaller (polish)
- **6. 7:08-7:40 (m2c):** the watch still reads "4:00 in the afternoon" through "Near dark" and the night grade. Roll it to "DUSK" (or
  ~5:30) on "Near dark" (`m2c.js`, T_NEAR).
- **7. 8:40-8:44 (m3b open) and 10:30-10:35 (end-1 open):** each has about 4 s of near-empty map (one blue box / just the village). Bring the
  first units in 1-2 s earlier, or start the camera on the village with the 7th Cavalry column already entering.
- **8. 2:10-2:16 (m1b open):** a near-empty East Cavalry Field before Gregg's boxes arrive. Pre-place Gregg's two boxes at frame 0 (they are
  spoken at 2:10).
- **9. 9:10-9:24:** the "arc" renders as an L (column + row) at this camera tilt. A true SW-facing crescent would read more like a gun line.
  Optional.

## What is good (keep)
- **The hook, 0-28 s:** the dive, white-out, seam, ride trace, 3,500 card and volleys, and now a real red threat on Cress Ridge.
- **m1-3 to m1-5 (2:36-3:56):** the fence fight, the Wolverines card, the 3 PM column, the head-on crash, the flank hits and the rout.
  Still the best sequence.
- **m2c (6:44-7:40):** the sweep behind the Confederate left, the stream to Strasburg, the bridge break, the trapped trains, the ledger.
  Strong.
- **m3c (9:42-10:20):** the stage-road block, the white-towel rider, the Lee quote card, the McLean print, the 3-line method card.
- **End (10:30-11:30):** 1876 / 25 June, the split, the encirclement, "ABOUT 210 KILLED", the Black Hills card, the recap and the poll. The
  tail is clean.
