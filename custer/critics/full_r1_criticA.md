# Full film, round 1, critic A: the look against r22, realism and "cool" (Custer #23)

Film: `custer/build/custer.mp4` (711.7 s, 1080p30; clean tail after 695.7 s). Reference: r22 + `research/look_lock_stylew/golden/`.
Frames: every 2 s (12 contact sheets) plus full-res pulls at every suspect moment, in `/tmp/claude-0/criticA_full_r1/`
(`sheet_00..11.jpg`, `g1..g7.jpg`, `drift_0..5.jpg`, `cut548.jpg`, `endcard.jpg`).
Gate taken as given (LOOK LOCK OK, flash sync 217/224 with the 7 known ripple-first sparks, dark frames = cards/night). I do not flag the
plaque/THE ARMIES HUD (chosen) or known lock limits (OWNER_DECISIONS 17, 21).

## Scores
- **(1) LOOK MATCH vs r22: 7.8 / 10.**
  - **Matches r22:** the drift sheet's locked blocks: the dive (1.0-6.6 s), the white-out (7.0 s), the seam (7.6-8.6 s) and the plaque through
    it (one faint ghost "1863" at 8.2 s, as pilot 2). Also the hook-a volleys at +0.1 and +0.5 s (one box deep, band between the lines), the
    hook-c fireball and its +1 / +3 s cloud (about 1.2-1.5 gun boxes), the gold title, the ledger plate, the method cards and the focus light.
    Sharpness is good everywhere (no tilt blur).
  - **Below r22:**
    - **Oversized cannon clouds in the body.** In m1-5 (3:32-3:42) and m3-3 (9:18-9:28) the clouds are about 2-3 boxes tall. In m3-3 the
      cloud sits over the gun on the side away from the target.
    - **Woods style.** It changes inside a region. The gettys close look has light, rounded painted canopies. The gettys wide look (1:57, 4:04)
      and cedar/appo mix ink clusters, spiky pines and painted canopies in one frame. r22 keeps one dark ink-cluster tier per map.
    - **Two same-map cut jumps:** 548.3 s (m3-2 to m3-3) and 4:03 to 4:04 (m1-6). The framing and units shift.
- **(2) REALISM + COOL: 7.3 / 10.**
  - **Strong:** move 1's 3 PM column (2 wide x 4 deep, guns firing, head-on crash, flank hits), the Pickett/Cemetery Ridge wide with Union
    wagons on the Baltimore Pike, the Cedar Creek counterattack, the Appomattox stage-road block with the white-flag rider, the LBH village as
    lodge rows on the west bank and the three-way split. The ledgers carry the right numbers.
  - **Weak:** the hook's danger beat is the weakest part of the film, and that is where the most viewers are. The wrong archive label (R1)
    is a credibility hit in the first 1:40.

## Verdict: ship NO (round 2 needed)
R1-R4 are visible to any viewer in the first 5:30. All fixes are content-only: hook-c/hook-d, m2-1, m3-3 re-renders, plus `archive.json` /
`archive_inserts.json` edits.

## Fixes, ranked (content-only)
1. **R1. 1:30-1:39 (archive para 6, shot 3 `arch_libbie.jpg`).**
   - **Problem:** the frame shows Libbie's face. Custer is a headless coat on the right, and the label says "CUSTER · BRADY STUDIO, NEW YORK,
     1864". It plays under "black velvet, gold braid... Michigan cavalry".
   - **Fix:** re-focus the shot so Custer's face is in frame (focus y about 0.1-0.15, or zoom out), and label it "GEORGE AND LIBBIE CUSTER ·
     BRADY, NEW YORK, 1864". Or drop the shot and give its 8.6 s to shot 2 (the Brady group, where his face is centred) plus a re-cut of the
     Harper's engraving.
   - **Also:** shot 2's label could add "WITH LIBBIE AND TOM CUSTER" (true per SOURCES.md).
2. **R2. 28.8-43.6 s (hook-d) "one great column".**
   - **Problem:** the red boxes stand in a loose checkerboard with blue boxes already on both sides inside it (31, 35, 39 s). It reads as a
     muddle, not a column coming off the ridge at the guns. The blue gun box sits far off at the bottom right.
   - **Fix:** build it like m1-5 at 3:30: 2 wide x 4-5 deep, coming down from Cress Ridge toward the gun / fresh-regiment box. The blue
     carbine boxes stand OUTSIDE the column's flanks, about 70-90 px off. The "?" banner box sits in front of the column's path.
3. **R3. 24.05-28.8 s (hook-c) "it looked like Stuart had already won".**
   - **Problem:** there is no red on screen. One red box is clipped at the top edge at 24 s; from 26 s there is only blue and one gun.
   - **Fix:** frame Cress Ridge in the top third with the red column forming (6-8 boxes). Keep the gun and its cloud in the lower right, as now.
4. **R4. 5:16-5:24 (m2-1, Tom's Brook).**
   - **Problem:** the chase leaves the frame at the bottom. 5:18-5:22 is an almost empty map with Custer's banner clipped at the bottom-left
     edge. "THE WOODSTOCK RACES" lands on the empty frame and stays over the cut into 19 October (5:24).
   - **Fix:** pan the camera south with the chase so the red boxes are on screen running. Show the card while they are visible, and take it
     off before the date roll.
5. **R5. Stale plaques at scene starts.**
   - **7:56 (m3-1):** it opens on "1864 / 19 October" under MOVE 3. Do the scripted cliffhanger roll on "By the spring" in m2-5 (year 1865),
     or roll at the cut.
   - **10:30-10:34 (end-1):** "1865 / 9 April" sits over the 1876 Little Bighorn map. Roll the year at the cut ("1876"), and roll the day on
     "twenty-fifth of June".
   - **End tail 11:30-11:51:** "1877" stays on the clean end screen. Hide it with THE ARMIES, if the template allows.
6. **R6. 9:08-9:40 (m3-3, Walker's park).**
   - **Problems:**
     - Only 5 gun boxes in a north-south column; the script and voice say "about twenty-five guns".
     - The "WALKER'S ARTI…" label is clipped and overlapped by the boxes.
     - The cannon cloud at 9:22-9:26 is about 3 boxes tall, on the far side of the gun.
   - **Fix:** 7-8 gun boxes in an arc facing SW toward the station, with the label offset clear of the boxes. Use the hook-c cloud size
     (1.2-1.5 boxes, muzzle side).
   - **Also:** m1-5's Union-gun clouds (3:32-3:42) should be the same size.
7. **R7. 3:58-4:04 (m1-6).**
   - **Problems:**
     - On "Pickett's Charge failed" a white-hot burst hits the BLUE Cemetery Ridge line (4:00), so it reads as the Union being hit.
     - THE ARMIES still says "Gregg + Custer / Stuart's cavalry" over the Pickett wide.
     - 4:03 to 4:04 is a framing jump on the same map.
   - **Fix:** put the rout and smoke on the red side (the red boxes fall back west). Use the subtitle "the army on Cemetery Ridge / Lee's
     army", as at 1:57. Continue the camera across the cut.
8. **R8. 4:16-4:23 (m1-6 insert).**
   - **Problem:** the Waud sketch is Falling Waters, 14 Jul 1863. It plays under "the most brilliant charge", so viewers take it for East
     Cavalry Field.
   - **Fix:** relabel it "6TH MICHIGAN AT FALLING WATERS · A. WAUD, 14 JULY 1863".

## Smaller (polish)
- **9. 7:58-8:40 (m3-1):** the narration says Lee's lines at Petersburg broke, but there is no PETERSBURG label, while "Richmond" is huge. Carve
  "Petersburg" on its word, at the red/blue boxes south of Richmond.
- **10. 6:00-7:04 (m2-2/m2-4):** the ~20 lost Union guns are drawn as blue gun boxes sitting among and behind the red line (6:00, 6:54-7:00).
  They read as Union units behind enemy lines. Mark them captured (grey with a red border, as the Appomattox trains at 9:08) or remove them.
- **11. 548.3 s (m3-2 to m3-3):** the framing zooms and shifts by about 5-8 % and the units nudge on a same-map cut. Start m3-3 on m3-2's
  last camera.
- **12. 4:40-4:48 (sub):** the giant "Washington" label dominates the Winchester beat, and there is no "Shenandoah Valley" label on its word.
  Frame further west, or carve the valley name.
- **13. 1:02-1:06 (snap 3):** the captured trains use the wheel glyph, which reads as artillery. The same applies in m3-2 (8:44-8:56).
  Acceptable kit limit.

## What is already good (keep)
- **Hook (0-24 s):** the dive, the seam, the ride trace, the 3,500 card and the volleys are r22-grade. The name slam and gold title match.
- **m1-3 / m1-4 (2:36-3:22):** the 5th MICHIGAN at the fences, the Spencer card, the Wolverines quote, the fence fight. Good unit tags.
- **m1-5 (3:24-3:56):** the best sequence in the film: column, guns, head-on, flank hits, rout.
- **m2-3b decide card, m3-4/m3-5 Appomattox, the LBH split and the encirclement, the end cards:** clean, readable, true to FACT_NOTES.

## Target for 8.5+
- **LOOK:** R6 (cloud sizes) and fix 11 / R7 (cut jumps) give about 8.3. One woods tier per map (backlog: re-bake the gettys wide with the
  close look's canopy, or the reverse) gives about 8.6.
- **REALISM + COOL:** R1-R5 give about 8.5. R6-R8 give about 8.8.
