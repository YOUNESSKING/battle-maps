# Pilot critic A: the look against r22, realism and "cool" (Custer #23)

Pilot: `custer/build/pilot.mp4` (43.66 s, 1080p30). Reference: r22 (`stylew_borrow_test_r22_share.mp4`) + `research/look_lock_stylew/golden/`.
I pulled my own frames and side-by-sides at the LOCK.md section 5 moments (scratch: `/tmp/claude-0/criticA_pilot/`). Judged against r22 only. The pocket-watch plaque and THE ARMIES are the chosen HUD; I do not flag the black date plate or the side key.

## Scores
- **(1) LOOK MATCH vs r22: 6.5 / 10.** The dive, the white-out, the plaque, THE ARMIES and the cannon all match r22 closely. Four things pull the score down:
  - the plaque doubles in the seam;
  - the dive's trace line is drawn on top of the white-out;
  - the dive's town name and anchor building are far bigger than anything in r22's dive;
  - the musket burst columns at +0.5 s are about 2.5x r22's depth.
- **(2) REALISM + COOL: 5.5 / 10.** The opening dive into Gettysburg is strong. After it:
  - the landing frame is an empty pasture;
  - the cannon fires through its own line;
  - two cuts on the same framing jump: units teleport, the woods change style and the cannon cloud pops off;
  - the close map is a nearly blank green field with no named landmarks, so the hook reads thinner than r22's fort and ferry.

## Verdict: render the full film: NO
Fix F1 to F4 first. That means re-running the plate track and seam, and re-rendering hook-a, then rendering a short re-pilot of 0-21 s. Fold F5 to F8 into the same pass. None of the fixes touches a locked value.

## What matches r22 (keep)
- **Dive at 1 / 4 / 6.3 / 6.6 / 7.0 s.** Same v6 cumulus, deck and push.
  - Fade-in: frame 0 mean 25 against 23 in r22.
  - White-out: frames 206 / 210 / 214 mean 191 / 197 / 198, against 191 / 198 / 198 in r22. The brightness curve is the same.
- **Seam brightness.** It tracks r22 with no dark frame. The 2D plate comes in at the same place and size as r22's (x 60-366, y 66-154 at 1080p).
- **Cannon at 25.73 s (frames 772 / 773).** The r15 fireball sits on the sound frame, then its 60 % second frame. The 5-lobe cloud sits behind the gun at +1 s and drifts away from the target by +3 s, and it is the same size relative to the gun box as `cannon_1s` / `cannon_3s`. The small dark impact dust shows near the red boxes at +1 s.
- **Hook-d smoke.** Flashes are on their frames. The haze at +2 s is a thin band, and it is gone at +5 s (`haze_5s`).
- **HUD.**
  - The plaque rolls 1863, then 1863 / July, then 1863 / Afternoon on the spoken words.
  - THE ARMIES matches r22's key exactly.
  - The 3,500 HORSEMEN card is in the Longstreet card style.
  - The banners (Jeb Stuart, the "?" banner) and the 4 DAYS tag are clean.
- **Sharpness.** BW.tilt is off. Edge sharpness is steady from hook-a through hook-d (4.8-6.4), with no one-frame blur jump of the Longstreet D1 kind.
  - The landed hold (frames 260-300) is softer (2.9-3.8) because the gettys raster is magnified at SP(3.38). That is acceptable, as r22's landing is also soft.
- **Unit legibility at the hook-a scale (point e).** Boxes are about 52 x 32 px at the volleys, which is r22's size. During the settle-back (10-13 s, CW) they are about 40 x 24 px and still readable. No fix needed.

## The coordinator's questions
- **(a) "Gettysburg" grows huge, frames 189-205: FIX IT.**
  - At 6.3-6.6 s the letters are about 270 px tall, soft and cut by the frame edge.
  - A single dark slab-roofed building on a sand pad, the v6 anchor house model at K = 1.2, sits at the bottom right from 0 to 6 s. It is about 2.5x the size of r22's brown house cluster and reads as a black warehouse.
  - Neither happens in r22. Both come from the low K. See F4.
- **(b) Dive pins visible from frame 0: ACCEPT.** r22 also shows its boxes and flags in the first second, and Pickett's drop is timed (2.62 s). One small mismatch: the blue pins are flat `blue_box.png` flags without the XX echelon ticks the red pins carry. Use the same box kind and XX ticks for both sides.
- **(c) Hook-a ink art after the landing, then the close look in hook-c / hook-d: DEFECT.**
  - At the 24.07 s cut (frames 721 to 722) the framing is the same, but the woods switch from ink clusters to soft green blobs in one frame. The flags also change. It reads as a different map (the Longstreet D8 pattern).
  - A second continuity jump comes at 28.77 s (frames 863 to 864). See F5.
- **(d) Smoke size per volley: hook-d is close to r22, hook-a is not.** See F2.
- **(e) Legibility:** OK (above).
- **(f) Cheap, broken or out of the r22 look:** F1, F3, F4, F6, F7.

## Fixes, ranked (time / frame, what, CONTENT-ONLY fix)

### F1. BLOCKER: the plaque doubles and pops in the seam (7.87-8.23 s, frames 236-247)
- **What.**
  - From frame 236 a second plaque slides down from the top edge (rows 0-20, x 150-300, brightness about 207 against 70-95 for the map).
  - At frame 245 it snaps away.
  - Frames 244-247 show "1863" twice, about 12 px apart. r22's ghost in its seam is 2-3 px at most.
- **Cause.** `custer/dive/plate_track.json` drifts y 63.4 to 32.6 over frames 219-244, then jumps to 42.8 at 245 and 47.9 at 246. r22's track (`plate_track_r22.json`) moves smoothly from 72 to 104 and back, with no jump. The tracked dive plaque is being pushed up off its 2D box.
- **Fix.**
  1. Re-run `plate_track_r22.py` against the exact hook-a mp4 that is spliced (check S0 and that its plate is static from 0.45 s).
  2. Accept only a track that moves toward the 2D plate with no frame step over about 2 px.
  3. Re-render the dive frames from SW-1.0 with `PLQ=`, then re-make the seam.
- **Pass.** Frames 236-247 show one plaque and one "1863".

### F2. BLOCKER (look drift): hook-a's musket bursts are about 2.5x r22's depth (16.73-17.4 s and 19.65-20.3 s)
- **What.**
  - At +0.5 s (frame 516) the white bursts stand as columns 130-140 px tall in front of boxes 32 px tall. That is about 4 box heights, with puffs blending into one wall that covers half the gap to the red line.
  - r22 `volley_0s5` is a band about 50 px deep against 30 px boxes, about 1.7 box heights.
  - The tongues at +0.1 s stand straight up like candle flames.
  - Hook-d's bursts are about 110 px long along the line of fire (horizontal "sausages", 40 px deep). That is still longer than r22's, but they read as a band.
  - The box sizes match r22, so this is the smoke, not the camera.
- **A difference that matters.**
  - In r22 the target sits about 45 px from the firing line.
  - In hook-a it sits 150-250 px away: the red boxes are on Cress Ridge, the Michigan line on the Hanover Road side.
  - The muzzles (`MUZ`, 16 gettys px = about 31 screen px north of the boxes) sit on the boxes' top edge.
- **Fix (content only).**
  - Close the gap as the narration allows ("In one afternoon": the red boxes come down to the Rummel fields). Stop the red march (RF) about 70-90 px (screen) from the Michigan line before V1.
  - Or pass an explicit `aim` point about 50 px ahead of each muzzle.
  - Re-check the scale inputs: `BW.gl({ mpu: 64, ... K: 1 / SP(1.95) })`. K must equal 1 / the camera's gwide-px-to-screen scale at V1 / V2. Confirm the camera really is at CH2 (not still easing from CW) at 16.70 and 19.62 s, and if not, take K from `camAt(V1)`.
  - Use 18-22 shots for this 4-box front, as in hook-d. 30 shots on two muzzles stacks the puffs into towers.
- **Pass.** The +0.1 / +0.5 / +2 / +5 s crops at 16.73 / 17.20 / 18.70 / 21.70 s look like `volley_0s1` / `volley_0s5` / `volley_2s` / `haze_5s` with boxes of the same size: a band of 1.5-2 box heights, not columns.

### F3. The dive's trace line is drawn on top of the cloud and the white-out (6.7-7.0 s, frames 198-212)
- **What.** The `trace` (road SR, t0 6.0 / t1 6.9) draws a hard cream line across the cloud wall and the pure white-out (clearly visible at frames 202 and 206). The lock says overlays are hidden in the white-out, and r22's white-out is clean.
- **Also.** The line starts only at 6.0 s, has no unit on it, and runs as a straight scratch north-east from the town hub. It does not read as "Lee's cavalry rode around".
- **Fix (films/custer.json).**
  - Drop the trace: hook-a's red arrow from 9.13 s already carries the ride to the rear.
  - Or move it earlier, on "Lee's cavalry rode around", with t1 at 6.4 s or earlier, and put a red cavalry `box` pin on it (r22 put wagons on its ONE ROAD trace).

### F4. The town name and the anchor house are oversized because of K = 1.2 (0-6.9 s; worst at 6.3-6.6 s, frames 189-205)
- **What.**
  - The baked "Gettysburg" runs straight along the dive path east of the hub, so the dive flies through letters about 270 px tall.
  - The anchor house is a black slab on a sand pad, about 2.5x r22's house cluster.
- **Fix (content).**
  - Re-bake `gwide` with more map above Gettysburg: pad the top, or re-centre on the town. K can then return to the Longstreet range (about 2.9) without the void at the top edge.
  - If a re-bake is not possible, bake the "Gettysburg" label west of the hub, or smaller, so it is off the dive line (target 1266,411), and accept the house.
  - Re-measure `landKey` / `gradeMatch` after any change, then lint-dive.

### F5. Two cuts on the same framing jump (24.07 s, frames 721 to 722; 28.77 s, frames 863 to 864)
- **24.07 s.** The woods switch from ink clusters to soft green (point c).
- **28.77 s.**
  - The red column changes from 7 boxes to 6 and every box moves (the bottom-right one moves about 60 px).
  - The cannon cloud vanishes in one frame. Its +3 s golden moment is the last frame before the cut.
  - A Confederate flag pops in at the right edge.
- **Fix.**
  - Use one basemap look for hook-a after the landing and for hook-c / hook-d. Either bake the close look into the inset that hook-a uses from SW+1.6 (re-measure gradeMatch), or keep the ink look in hook-c / hook-d.
  - Start hook-d's units exactly where hook-c's end (copy the coordinates).
  - Carry the cannon cloud: fire about 1 s earlier in hook-c's pause, or re-declare the cloud at the head of hook-d so it fades out instead of vanishing.
  - Place the Confederate side flag from frame 0 of hook-d where hook-c had it, or not at all.

### F6. The cannon shot fires through its own line (25.73 s, frame 772)
- **What.**
  - The gun box sits about 55 px south of the blue line, so the fireball fills the gap between two blue boxes and touches both.
  - The shot crosses about 500 px of its own line to reach the red column.
  - The script asks for "Pennington's battery on open ground by the Hanover Road, camera pushed in". The camera stays wide.
- **Fix (hook-c source).**
  - Move `GUN` to the east end of the blue line on open ground, so the line of fire to `TGT` clears every blue box by at least 40 px.
  - Push the camera in (about 1.4x) for the shot so the fireball, the cloud and the impact dust are on screen together, as r22's cannon framing is.

### F7. The landing frame is empty (8.6 s, frame 258)
- **What.**
  - r22 lands on its two markers and the carved "Nelson's Ferry".
  - We land on a blank pasture with two tiny farm pads. Three red boxes fade in clipped at the top edge, with no place name.
  - The narration has just said "three miles east of the town".
- **Fix (hook-a).**
  - Carve "Hanover Road" (or "Cress Ridge" over the red boxes) on its word at the landing.
  - Bring the RC boxes about 60 px down so they sit fully inside the frame by SW+1.6.

### F8. Map placement in the dive and hook-a
- **What.**
  - The US flag pin (1335,362) sits north-east of the town, in the direction Stuart came from, while all the Union boxes are south of it.
  - The "PICKETT'S CHARGE" stamp (1010,318) is placed far north-west, away from the ridge where the charge "hit the Union front".
- **Fix.**
  - Move the US flag south of the town by the blue boxes, about (1230,520), in both `films/custer.json` and hook-a's SIDEFLAG.
  - Move the stamp to about (1110,470), between `pk` and the blue ridge.

### F9. Smaller items
- **"Gettysburg" clipped.** The label is cut by the left frame edge during the CW settle-back (10-13 s). Shift CW about 80 px east, or crop the town fully out.
- **Echelon marks.** The Michigan boxes (m0-m3) have no "X" echelon mark, while every other cavalry box has one. Give them `ech: "X"`.
- **THE ARMIES subtitle.** It changes from "Lee's cavalry" (hook-a) to "Stuart's cavalry" (hook-c) at the cut. Pick one.
- **The red "great column".** In hook-d it is a 2 x 3 grid that barely moves in 14 s (about 80 px), and it reads as a block formation (STYLE_LOCK 2f). Stagger it as a column of twos with offsets, and let it cover about 200 px toward the guns by the end of hook-d.
- **Stuart's banner.** It rides in the middle of the charging column, but Hampton and Fitz Lee led it. Leave the Stuart banner on Cress Ridge.
- **The red arrow's start (9.3 s, frame 280).** It first appears as a dark capsule blob before it draws. Start it with the head already in frame, or fade it in.

## Backlog (owner): nothing here needs a lock change
- A pipeline note for the dive block: a low film K (below about 2) magnifies the v6 anchor house and the baked labels. Note in LOCK section 3 that the wide map should be cut so that K stays at 2-3.
