# Pilot critic A: look vs r22 + realism (Battle 29, Geronimo)

Pilot: `geronimo/build/pilot.mp4` (71.08 s, 1920x1080, 30 fps). Dive + seam + c1 0-18.46 s, c2 18.46-50.79 s, c3 50.79-71.08 s.
I compared it with `research/look_lock_stylew/golden/`, `build/drift_pilot.jpg` and the r22 clip, and checked it against #27's pilot critique.
Frames inspected: a 1 fps contact sheet of the whole pilot, every frame of the seam from 9.8 to 11.0 s (a crop on the plaque), and full-res frames at
3.0, 10.3, 11.5, 14, 15.3, 17.5, 20, 25, 31.2, 36, 43.5, 47.5, 50, 55, 58.5, 60.5, 62, 64.5, 67 and 70 s.
Gates as reported: LOOK LOCK OK, 0 dark frames, flash sync 12/12, -14.0 LUFS. What I see agrees with them.

## Scores
- **LOOK (match to r22): 7 / 10.** These locked pieces render as in r22: the v6 cumulus deck, the white-out and the emerge (our 8.7 s matches
  r22 dive_6s6 at SW+63 frames), the pocket-watch plaque and its rolls (1886, then MAY 1886, then SEPT 1886), THE ARMIES (it gains a grey third row on
  time), the wax seal, the black cards, the white musket bursts, the tongues and the drifting haze in c2, and the vignette and afternoon light.
  The c2 border map (painted relief, river lines, oak clumps, pines towards the Sierra Madre) is the closest any borrow film has come to r22's
  painted density. Four things cost points:
  - (a) The dive plaque ghost in the seam lasts about 0.8 s. It shows mirrored "1886" text and a third sliver at the left edge. r22 has one plaque, and
    the known artifact is about 0.2 s.
  - (b) The Skeleton Canyon close (`skel`) is flat felt. There is no relief, no canyon and no road, so the landing (10.7 s) and c3 (51-59 s) look
    bare next to r22's seam_8s6 (a painted wood, a road, a carved name).
  - (c) Two pull-backs show the `border` base up-scaled and soft: 16.3-18.4 s and 59.3-61.0 s.
  - (d) Smaller defects: the MEXICAN TROOPS tag is blue, the 3,000-mile trace is invisible, and the seal floats on a tree clump.
- **REALISM: 6 / 10.** The large-scale geography is right, and in places it is very good:
  - The border has its bootheel step, and the AZ/NM line meets it correctly (36 s, 43.5 s, 62 s).
  - The May fights sit just south of the line in northern Sonora (Santa Cruz, the Pinito Mountains).
  - The heliograph glints are all on the US side.
  - The Mexican troops close from the south.
  - The train follows the Southern Pacific east from Bowie through Deming to El Paso, where the rail meets the Rio Grande at the end of the border (62-64 s).

  What pulls the score down:
  - Skeleton Canyon is not a canyon.
  - The "came down and stopped beside the soldiers" beat reads as two lines standing 190 px apart.
  - In the dive, the 5 blue column pins stand still for 9 s, although the script says "moving".
  - The box symbols switch from X to the cavalry slash at the seam.
  - The Fort Apache arrow (65-67 s) reads as a second railway.
  - NEVER JOINED THE BREAKOUT sits in Chihuahua, labelling nothing.

## Verdict: **YES-with-fixes.**
The locked look is intact, and no fix below touches the lock. Fixes 1-5 are content, map and scene fixes. Make them before the full render, then
re-pilot the seam (9.5-12 s) and c3.

## Drift sheet (r22 golden vs ours, `build/drift_pilot.jpg`)
- **dive_1s0 / 4s0 (our 3.1 / 6.1 s):** the camera, clouds and pin style match. r22's wide map carries roads, towns, a coast and carved names. Ours carries
  relief, oaks, rivers and the faint border, but no labels or roads. The border dashed line (the subject of the sentence "along the Mexican border") is
  barely visible at phone size (3.0 s: y about 455, very faint).
- **dive_6s3 / 6s6 / 7s0 (our 8.4 / 8.7 / 9.1 s):** these match, including the cloud entry and the white-out with the plaque.
- **seam_7s6 (our 9.7 s):** matches. **seam_8s2 (our 10.3 s):** at this moment r22 shows one plaque. Ours shows the 2D plaque, the dive plaque sliding
  down from the top edge with mirrored "1886", and a sliver of a third at x 0. **seam_8s6 (our 10.7 s):** r22 lands on a painted wood with a road and a
  carved name. We land on plain grass with one wash and two oak clumps.
- **plaque_key_day / ledger:** the plaque and THE ARMIES match in style and placement. The plaque shows "SEPT 1886" with no full stop (the brief says SEPT.).
- **volley 0s1 / 0s5 / 2s (our 30.97 / 31.37 / 32.87 s):** the tongues, the white bursts and the small haze match, at our smaller scale. The bursts sit on
  the target boxes with no lavender wash (the #27 defect is not repeated). **haze_5s (35.87 s):** the haze has gone by this point. That is acceptable
  for three short carbine exchanges.

## Fixes (most important first)
1. **Seam 10.0-10.9 s (frames about 301-327): the doubled date plaque lasts about 0.8 s, with mirrored text and a sliver of a third plaque at the left
   edge.** From about 10.0 s the dive's plaque slides down from the top edge onto the 2D one. Its "1886" reads mirrored and upside down, and a third
   plaque's edge ("I") sits at x 0 until about 10.85 s. In r22 there is one plaque. Fix: re-run `plate_track_r22.py` against c1's actual 2D plate box at the
   1920 layout (position and scale), re-render the dive frames from SW-1.0 with `PLQ=`, and re-run the seam. Accept only if no more than about 6 frames
   show two plaques, with no mirrored text and nothing at the frame edge. Check frames 295-335 one by one. (The brief allows about 0.2 s. This is 4x that.)
2. **Skeleton Canyon has no canyon (the skel map; 10.7-16 s and 51-59 s).** The red boxes "come down the canyon" along a thin creek on flat grass, and
   the carved name "Skeleton Canyon" floats over grass (55 s). Fix: bake painted relief into `skel` (the Peloncillo ridges north and south of a canyon
   running east from the surrender bluff at about 1460,675, a rocky canyon floor along the wash, and the San Bernardino valley floor open to the west).
   Then rebuild the dive's close asset from the same base so the seam still matches (the dive json `closeBox` is unchanged). Keep `RS`/`RF` in c3.js inside
   the new canyon floor, and the carved label on its north wall (PP(1610,640) still works if the wall is there).
3. **c2 47-50 s: the "one column alone, 3,000 miles" route is not visible.** The `inkTrace` (c2.js, the long snaking route from Huachuca, width 4.2) draws
   nothing readable at this scale (47.5 s full frame: no line around the boxes, and the card covers the bottom). Fix: widen it to about 8-9 map px, use
   the side's blue ink or the kit's dark ink at full opacity, start it at `W_.col + 0.1`, and keep the part that matters (south from Huachuca, the loop
   round the band) above y about 560 screen px so the card does not cover it. Or raise the card to `GG.card` top 120 instead.
4. **c2 43.5-50 s: the MEXICAN TROOPS tag is blue.** The grey side is created with `UNIT(id, "allies", ...)` plus a grayscale filter on `.blk` only, so the
   name tag keeps the US blue. That contradicts THE ARMIES (grey row) and the brief ("grey boxes + tag"). Fix in c2.js after the UNIT loop:
   `B.units.m1.el.querySelector('.name')` (the kit's tag element) gets background `#8d8a82` (the legend's grey) and a dark border. Or apply the same
   `grayscale(1) brightness(1.12)` filter to the tag.
5. **c3 51-58.5 s: the surrender beat reads as a standoff, and the seal floats away from it.** (a) The red boxes stop in a line about 190 screen px east
   of the blue camp. The script says "stop beside the soldiers". Bring `RF` in to about 80-100 screen px (for example r0 [1440,700], r1 [1490,712],
   r2 [1540,700] skel px), with no box on another box and none on the woods. Turn the red box blocks a touch greyer or lower their opacity on "laid down his
   rifle" if the kit allows it without a slam, so the act of laying down arms is visible. (b) The wax seal A PROMISE (`left:1420px;top:250px`) stamps
   onto a tree clump at the top right, far from both sides (58.5 s). Move it to about `left:900px;top:300px` (above the meeting point, clear of boxes
   and label).
6. **16.3-18.4 s (c1 end) and 59.3-61.0 s (c3 pull-back): soft, up-scaled map.** Once the skel inset fades out, the camera is still close on `border`
   (17.5 s and 60.5 s: blurred grass, rivers, a dark vignette and nothing in frame for about 2 s each). Fix: keep the skel inset until the border scale
   is near native (`INSET("skel", { s0: 1.5, s1: 1.9 })` in c1 and c3, from 2.2/2.8), or shorten the pull-back so it passes the soft scales in under
   0.5 s. In c1, also keep the boxes (or the greyed GERONIMO box) on screen through "more than twenty-two years later" instead of fading them at 16.1 s.
   As it stands the last line plays over an empty soft frame.
7. **c3 64-67 s: the Fort Apache arrow reads as a second railway, and 70 s: NEVER JOINED THE BREAKOUT labels nothing.** The red `arw` from the north
   edge runs straight across the top, parallel to the Southern Pacific, so viewers read two trains. The stamp (`wstampL` at 2120,610 border px) lands
   south of the border in Chihuahua. Fix: (a) give the arrow a clearly separate entry, from the top edge heading south-east ([1160,40] -> [1500,120]
   -> ... east), and keep it the side's red arrow style, not a thin line. (b) Move the stamp onto that arrow (about 1700,170 border px, above it). The
   people who "never joined the breakout" are the Fort Apache people that arrow shows (c3.js FACTS note), so the stamp then labels them.
8. **Dive 0-9 s: the blue column pins stand still for 9 s, and the box symbols switch at the seam.** The script asks for "blue column pins moving". The
   5 `blue_box.png` flag pins are static (the json notes that flag pins take no times), so only the red pins move. At 10.7 s the dive's X boxes
   become the 2D cavalry slash. Fix inside the lock: render the blue columns as box pins with stepped positions like the red band (2-3 steps south and
   south-east, +6 to +10 map px each, 0-2.6 / 2.45-5.1 / 4.95-SW-0.4). Log the X/slash symbol mismatch in LOCK 6 (a pin with the cavalry slash) for the
   owner. Do not change the lock here.
9. **Dive 2-9 s: the border is nearly invisible.** The dashed international line on `border` is about 1 px of faint brown at the dive scale (3.0 s).
   Fix: re-bake the border line on the `border` map at about 2.5x its current width and darker ink (the same dashed style), then rebuild the dive wide
   asset from it. The first sentence is about "the Mexican border", so the border has to read on a phone.
10. **c2 18.5-26 s: the blue column rides along the dashed border line** (25 s: both cavalry boxes and the pack train sit on the line), and the "Sonora"
   label (31 s) touches the line. Fix: start `BS` about 40 map px north (Huachuca is about 25 km north of the line) so the crossing is visible as a
   move. Nudge `PLACE_LABEL("Sonora")` to [1110,800], clear south of the line.
11. **c3 51-71 s: plaque text.** "SEPT 1886" has no full stop. The brief's abbreviation convention is "SEPT." (`BW.date("SEPT. 1886", ...)`). Check
    that it fits the locked plaque; MAY needs no stop.
12. **c2 36 s and 62 s: the Southern Pacific is drawn with sharp zigzag kinks** (it looks like a fence line). The 1880s SP ran in long straight
    tangents (Benson-Willcox-Bowie-Lordsburg-Deming). If the rail is re-baked for fix 9, smooth the polyline into 3-4 long straight runs with gentle
    curves. In c3.js, update `RAIL` to the same points so the train stays on the track.

## What is already right (keep)
- The dive's timing vs r22 (SW 9.1, cloud entry at 8.7 s, white-out at 9.1 s), and the landing in the pause after "about to fail".
- The carbine fights: short, auto-aimed, the bursts on the target, no hit shake, no deaths shown. The family marks travel with the band.
- The heliograph chain is on the US side, with a focus pulse. The grey THE ARMIES row arrives on "Mexican troops".
- The train follows the real SP route to El Paso. The red train is a sensible choice for "the prisoners on board".
- No cannon, no unit flags on the red side, and the 38-star question does not arise (there are no flag pins in the pilot).
