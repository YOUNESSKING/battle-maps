# Pilot critic A: the look against r22, realism and "cool"

Pilot: `longstreet/build/pilot.mp4` (42.1 s). Reference: r22 (`stylew_borrow_test_r22_share.mp4`) and `research/look_lock_stylew/golden/`.
I pulled my own frames and side-by-side images (scratch: `/tmp/claude-0/criticA/`). The pocket-watch plaque and THE ARMIES key are the chosen HUD, so I do not flag them as missing.

## Scores
- **(1) LOOK MATCH vs r22: 5 / 10.** The dive, the seam and the cannon match r22 well (about 9). Two things drift badly: the musket smoke is about 4-5x r22's size compared with the unit boxes, and the whole map goes blurry for 1.4 s before the cut.
- **(2) REALISM + COOL: 5 / 10.** The dive is exciting. The landing frame is empty. The volley reads as a puff of cloud. Hook-c is 19 s of an almost static wide map.

## Verdict: NO. The pilot is not fit for the full render.
D1 and D2 are blockers. D3 to D5 should be fixed in the same pass.

## What matches r22 (keep)
- **Dive at 1 / 4 / 6.3 / 6.6 / 7.0 s.** Same cumulus, same deck, same white-out (7.0 s, mean 193 against 194 in r22). Same plaque style, same map grade, same ink-stamp style ("SPLIT IN TWO" in the "ONE ROAD" style).
- **Seam 7.0-8.7 s, checked frame by frame at 30 fps.**
  - The brightness curve tracks r22 almost exactly: 7.40 s 168/168, 7.60 s 121/116, 8.00 s 94/89.
  - No dark frame, no jump, no doubled plate.
  - The plaque grows onto the 2D plate as it does in r22.
  - Our landing is brighter (73 against 60) because the field is more open. That is content, not drift.
- **Cannon at 29.6 / 30.6 / 32.6 s.** r15 fireball on the flash frame, then the 5-lobe engine cloud drifting away from the target. Matches `cannon_flash` / `cannon_1s` / `cannon_3s`.
- **HUD.** Plaque, THE ARMIES, the 25,000 card and the fonts all match. Rout splinters match `rout_crop`.

## Defects (time, what, fix: content only)

### D1. BLOCKER, 21.5-22.9 s: the whole map goes blurry
- **What.** At 21.5 s the whole map layer turns blurry in one frame.
  - Edge sharpness drops from 9.4 to 2.1 and stays there until the cut.
  - The woods, the rivers and the "Centreville" label all go soft.
  - Some blue boxes blur too, while other boxes stay sharp.
  - This is the "world layer rasterised blurry" bug that the comment in `hook-a.js` line 140 notes for `BW.wipe`. It is now in the mp4 itself, triggered at about T_RUN + 0.35 (the first `BW.rout` and the march trails).
- **Fix.** Find which call triggers it by bisecting from T_RUN: the `rout` calls, then the `arw` PIKE_E arrow, then the `march` of u0/u3/u4. Re-render hook-a with that call changed or moved. If it is a GPU raster issue, re-render with WORKERS=2. Accept only when frames 21.5-22.9 s are as sharp as 21.4 s.

### D2. BLOCKER (look drift), 19.2-22.9 s: the musket smoke is far bigger than r22's
- **What.**
  - **Size.** At shot +0.5 s (19.67 s) the smoke is a white mass about 4-5 box-heights tall that swallows a blue box. In r22 (`volley_0s5`) it is a low band about one box-height deep, about 20 px in front of the line.
  - **Tongues.** At +0.1 s (19.27 s) they fly about 100 px as long orange streaks, like comets, and point SE, away from the red boxes, which are NE.
  - **Position.** At +2 s (21.17 s) the smoke is a column BEHIND the advancing blue boxes, because the muzzles stay where the boxes were while the boxes march on.
- **Fix (content only).**
  - Check the scale inputs of `BW.gl` in hook-a. It uses `mpu: 128` and `K: 1/SP(1.74)`, where r22's m3f uses `mpu: 16` and `K: 1/3.1`. `K` must be 1 / the camera scale at the volley in the same units r22 used. The 8x inset conversion looks like it is multiplying the smoke.
  - Fire each volley from where the boxes ARE at the shot time: the front edge of the marched positions HM/HE at T_SMASH+0.9 and T_RUN-0.1, about 20 px ahead of each box. You can also stop the march during the volley.
  - Give an explicit `target`/`aim` (the u1/u2 positions) so the tongues point at the red line.
  - Pass when the pilot's +0.1 / +0.5 / +2 / +5 s crops look like `volley_*` / `haze_5s` with boxes at the same size.

### D3. 7.9-8.6 s, seam: two red markers pop out, and the landing frame is empty
- **What.**
  - Two red Union boxes show through the cloud at 7.9-8.3 s, then vanish when the crossfade hands over to the 2D scene.
  - The landed frame at 8.6 s is an empty field with a cream line: no units, no place name.
  - r22 lands on its two markers plus the carved "Nelson's Ferry".
- **Fix.** Either drop the two red `pins` from `dive/films/longstreet.json`, or place matching red boxes in hook-a at the landing positions from SW+0.5. Also land on content: Jackson's blue column arriving, plus the carved place name. "Manassas" now appears only at about 13 s.

### D4. 0-7 s, dive: the "split" has no Confederates
- **What.** Every unit in the dive is red (Union XX and guns). Narration: "Lee split his army in two". There is no blue box anywhere, and the cream march trace has no unit on it. In r22 both sides are visible in the dive.
- **Fix.** Add blue `pins` in `films/longstreet.json`:
  - Longstreet's wing west of Warrenton;
  - a Jackson column box that rides the trace through Thoroughfare Gap (box times like the r22 wagons).

### D5. 8.6-42 s: the unfinished railroad reads as a march route
- **What.** The unfinished railroad is drawn as the same cream line as the dive's march trace. Viewers will read it as a route, not as Jackson's cover.
- **Fix.** Use the map's railroad / embankment symbol for it, or carve "Unfinished Railroad" on the word.
- **Hook-c only.** Two of the four "Jackson's line" boxes, at about (1100,230) and (980,400) at 960-wide scale, sit EAST of the railroad, on the Union side. Move all of Jackson's boxes onto the west edge of the cut.

### D6. 29.6 s: the Union cannon shot is staged badly
- **What.**
  - The gun stands among the Confederate boxes, almost inside Jackson's right, and fires point-blank about 70 px at a blue box.
  - The impact dust cannot be seen at this camera scale.
  - The gun sits inside woods.
- **Fix.**
  - Put the gun on open ground about 250-350 px east of the line, behind the attacking red infantry.
  - Push the camera in for the shot (r22's cannon is a close framing) so the fireball, the cloud and the impact dust are all on screen together.
  - Aim at a box ON the railroad.

### D7. 23-42 s, hook-c: about 19 s of one locked wide frame
- **What.** The waves of red boxes ("wave after wave") shuffle a few px and are hard to read. There is no camera move after the first second, and the Jackson banner title is about 7 px tall and unreadable.
- **Fix.**
  - Have each wave march about 150 px from the east up to the railroad, with `BW.hit` on contact, then recoil.
  - Push the camera in on wave 1 and pull back for "all day".
  - Frame the banner so its name plate is at least as large as "HENRY LEE" in r22's `cannon_flash`.

### D8. 22.9 s cut: the woods change style on the same ground
- **What.** Same field, but hook-a draws ink-cluster woods and hook-c draws soft green woods, so the cut reads as a different map. (Both exist in r22, but never on the same place.)
- **Fix.** Use the same Manassas basemap bake in hook-a and hook-c.

### D9. Smaller items
- **Plaque.** "In August eighteen sixty-two" is spoken at about 1 s, but the hook-a plaque shows "1862" only. "August" first appears at 22.95 s. Roll "August" on its word in hook-a, as the comment in `hook-a.js` says.
- **March trails.** The `DUST` marches leave long straight thin blue lines behind the blue boxes, like wires (19-21.4 s). r22 has nothing like them. Use `trail: false` or shorten them.
- **THE ARMIES at the cut.** The key dips to half opacity at 22.95 s and comes back. Keep it at full opacity across the cut.

## Backlog (owner): ideas that would touch the lock (not to be applied)
- None of the defects above needs a lock change.
- If the owner wants it: when the dive lands on a film whose landing map has a different tree style from the wide map, the lock could add a note on matching the landing map to the wide map. That would be a pipeline note only.
