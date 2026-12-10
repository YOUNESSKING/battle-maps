# Pilot critic A: the look against r22, drift, realism (Anthony Wayne #24)

Pilot: `wayne/build/pilot.mp4` (51.4 s, 1080p30). Reference: r22 (`stylew_borrow_test_r22_share.mp4`) + `research/look_lock_stylew/golden/`, plus `drift_pilot.jpg`.
I pulled my own frames: every 0.5-1 s, every frame of the seam (237-272), full-res crops of the cannon, both volleys, the plaque and one close frame.
The sheets are in `/tmp/claude-0/s/447378330611/scratchpad/ca/`: `dive.jpg`, `seam2.jpg`, `seamplq.jpg`, `hooka.jpg`, `hookc.jpg`, `hookd.jpg`, `cannon.jpg` and `volleys.jpg`.
I took the gate as given: LOOK LOCK OK, 0 dark frames, flash sync 19/19. I do not flag the plaque or THE ARMIES, because they are the chosen HUD.

## Scores
- **LOOK vs r22: 7 / 10.**
  - **Matches r22:** the dive world, clouds and white-out curve; the seam's brightness ramp; the cannon fireball and its 5-lobe cloud; THE ARMIES; and the HUD.
  - **Lowers the score:** the plaque doubles for about 0.5 s in the seam (F1), the KF trace floats over solid cloud (F2) and the cannon cloud pops off at the hook-c/d cut (F3).
- **REALISM: 6.5 / 10.**
  - **Right:** the river, both coves, the neck on the west, the two abatis rows with their spikes pointing west, the centre party on the causeway road, the columns round both ends and the 600+ / 15 cannon numbers.
  - **Weak:** the "rock" fort is a flat meadow with no works. The "silent" columns throw dust in open water, and the general's banner stands in the river.

## Verdict: YES (the full render may go), with conditions
Body scenes may render now. Before the final splice, re-make the opening window: plate track + seam (F1), the dive frames (F2), and hook-c/hook-d with F3-F6. Then run the gate (`--mp4 --film --shots`) and one frame sheet of 7-10 s and 34-40 s. No third pilot is needed. Every fix is content only.

## Checks at the LOCK section 5 moments
- **Dive (SW = 7.4 vs r22's 7.0).** At the same seconds from the start, ours runs 0.4 s "behind" r22, which is correct for the later SW. Compared at SW-relative times (ours 1.4 / 4.4 / 6.7 / 7.0 / 7.4 against r22 1.0 / 4.0 / 6.3 / 6.6 / 7.0), the push, the in-cloud stage and the flat ivory white-out all match.
  - The pins (5 blue, 2 red, the flags) read like r22's.
  - The geography is right: West Point at the top, Peekskill on the east bank, Haverstraw on the west, Stony Point on the west bank facing Verplanck's.
  - "Haverstraw" grows to about 60 px tall by 6.6-7.0 s. r22's Georgetown also grows, so this is minor.
  - The plain white "Hudson" label beside the carved names is backlog item 6a (known).
- **Seam at SW+0.6 / 1.2 / 1.6 (8.0 / 8.6 / 9.0 s).** The mean brightness falls smoothly from 129 to 76, with the same shape as r22's 123 to 60, and there is no dark frame. The emerge stage (8.0) has the cloud over the map, as r22's 7.6. The landing (9.0) is the close stony map with the works.
  - Defects: the plaque (F1) and the empty landing (F7).
- **Cannon at 34.55 s (+0 / +1 / +3).**
  - The fireball is on its frame, points west at the marsh and is r22-sized against the gun box.
  - At +1 s, a white 5-lobe cloud sits on the gun box and drifts east, away from the target. That matches `cannon_1s` in size; ours reads a little whiter at night.
  - At +2.5 s (37.1) it is a fuller billow, as in `cannon_3s`. At 37.17 it vanishes in one frame (F3), so +3 s cannot be shown.
- **Volleys at 40.67 / 42.47 (+0.1 / +0.5 / +2 / +5).**
  - The flashes are on their frames. Volley 1 fires from the centre party across the outer abatis at the pickets, about 60 px away. Volley 2 is the pickets' answer back west. Both are r22's distance.
  - At +0.5 the bursts are small grey-blue puffs stacked on the abatis line, about 1.5 box heights. That is fainter than `volley_0s5`'s white band, because this is the locked `musket.night` preset under LIGHT night. That is not a scene fault (backlog B2).
  - At +2 s, a thin haze sits on the abatis. At +5 s it is gone, as in `haze_5s`.
- **HUD.** The plaque rolls Summer 1779 (on "seventeen seventy-nine"), then 1779 / Night, then 1779 / Midnight with ticks. THE ARMIES comes on "American light infantry" with the right subtitles, and the 600+ card fills in line by line on its words. All of them are clean.
- **Sharpness.** A 100 % crop at 12.0 s (the works and abatis) is crisp: hairline abatis spikes and clean box edges, with no tilt blur.
- **Cuts.** At 25.8 s the dip to black is clean. At 37.17 s the mean frame difference is 1.3: no grade pop and no unit jump, except the cloud (F3).

## Defects, ranked (content-only fixes)

### F1. HIGH: the plaque doubles in the seam (8.43-8.90 s, frames 253-267)
- **What.**
  - Frames 253-260 show "Summer 1779" twice. The 2D plate's text is wider-tracked than the dive plaque's, so the two strings sit about 15-25 px apart. The ghost is worst on "1779".
  - Frames 261-267 then show a doubled border (a second plate edge 5-10 px up and right).
  - It lasts about 0.5 s in the hook's first 9 s. r22 shows at most a 2-3 px ghost.
- **Fix.**
  1. Re-run `plate_track_r22.py` on the exact hook-a render that is spliced, so the tracked box width and height follow the 2D plate. The 2D plate is wider: "Summer 1779" is a long string, while r22's was "1780".
  2. Re-render the dive from SW-1.0 with `PLQ=`, then re-make the seam.
  3. If the text tracking still differs, set the dive plaque's `month` and the 2D `B.date` to the identical string and case.
- **Pass.** One plaque and one text in every frame 245-270.

### F2. HIGH: the KF ferry trace is drawn over solid cloud (about 6.9-7.3 s)
- **What.** At 7.2 s (SW-0.2) a cream polyline floats on a full-frame cumulus, with no map visible. This is the same fault as Custer pilot F3.
- **Fix.** In `dive/films/wayne.json`, set `trace.t1` to 6.6 or earlier, so it finishes before the camera enters the cloud. "the ferry" starts at 6.12, so `t0` 6.15 to `t1` 6.6 still lands on its word. If the draw is too fast, start at 6.12.
- **Pass.** Frames 200-222 show no trace.

### F3. MEDIUM: the cannon cloud pops off at the hook-c/hook-d cut (37.17 s)
- **What.** The cloud is at full billow at 37.1 and gone at 37.2, while the gun stays in frame on the same framing.
- **Fix.** In hook-d, carry the cloud over at the gun: `BW.soot([GUN[0]-10, GUN[1]+4], 0, 2.2, { wind: [15, -6] })` from frame 0 (content: position, times and wind only). Or move `T_SHOT` earlier, so the cloud has faded before 11.35 s of hook-c. The voice pause after "worse," at 8.69 limits this, so prefer the soot.
- **Pass.** At 37.1 / 37.2 the gun area differs by less than 3 levels.

### F4. MEDIUM (realism): the "silent" columns kick up dust in open water (hook-d 43.3-50 s; also hook-a 19.4-22)
- **What.** Both columns throw tan dust puffs, `dustSize` 22, while wading the coves (45.7 s, 47.5 s). At this scale they read as gun smoke right under "IN SILENCE", and dust off water is wrong.
- **Fix.** Use `{ dust: false, trail: false }` on every wading leg, as hook-c does, and keep the water rings instead. Keep dust only on dry-ground legs (the centre party on the causeway road, the final climb onto the works).

### F5. MEDIUM (realism): the "rock" fort has no works and no rock (9-51 s)
- **What.** The point is a flat green meadow with boxes on it. Nothing reads as a fort on a 150-ft rock: the narration says "a British fort on a rock", while r22's Fort Motte has a drawn earthwork.
- **Fix (content).** On "a British fort" (9.65), draw the upper works as an earthwork outline round the summit boxes: a closed rampart ring or a bastioned trace in the r22 Fort Motte ink style, behind the r0 / r1 / g2 boxes. Carry it identically into hook-c and hook-d. The relief is map-side (see backlog B3).

### F6. LOW: the general's banner stands in the river (51 s)
- **What.** The "?" banner's pole foot is in open water about 60 px south-east of the lead box.
- **Fix.** Pin it to the lead box `s0` (offset 0), so pole and box move together.

### F7. LOW: the landing frame is bare (8.8-9.6 s)
- **What.** The red boxes and the two abatis rows pop in during the 0.2 s crossfade, at SW+0.3, so the units are absent at 8.6 and present at 9.0. No place name comes until "Stony Point" (11.52).
- **Fix.** Fade the garrison boxes in from SW+1.6 (after the seam) with the usual 0.3 s, rather than under the white-out. Optionally carve "Stony Point" on "a rock called Stony Point" in the land, not out in the river where it now floats small.

### F8. LOW: continuity in hook-c / hook-d
- **What.** The British pole flag that hook-a planted on the works ("a British fort") is missing in hook-c and hook-d, which rewind to before the capture.
- **Fix.** Add `SIDEFLAG("gb", "r0", 0)` to both.

## Owner backlog (look / map, no action by scenes)
- **B1.** 6a again: one place-label style across the dive ("Hudson" v6 label vs the carved labels).
- **B2.** Night musket bursts under `musket.night` + LIGHT night read as faint grey-blue puffs, much weaker than r22's day `volley_0s5`. Should a night volley keep the white bursts brighter? This needs an owner test.
- **B3.** The stony bake: the Stony Point knoll relief (PLACES_NOTES says it is painted) is not visible at s 3.1-3.3. `MARSH_N` / `MARSH_S` read as open-water coves, and the neck west of the abatis reads as dry woods. A marsh texture plus a visible knoll would sell "a rock" and "a flooded marsh". It is a map rebake, so the owner decides.
