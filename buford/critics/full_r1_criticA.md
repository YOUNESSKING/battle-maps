# Full film critic A, round 1: look vs r22, realism, cool

Film: `buford/build/buford.mp4` (1080p, 13:10.6). Compared with r22 (`stylew_borrow_test_r22_share.mp4`), `research/look_lock_stylew/golden/` and `drift_full_r1.jpg`.

What I checked:
- contact sheets every 3 s over the whole film (264 frames)
- the dive and seam at 5 fps (5.5-9.5 s), plus a full-res crop of the plaque at 10 fps (6.8-8.4 s)
- blackdetect over the whole film
- the hook-d arrows (41-60 s)
- the archive block at 1 fps (99-108 s)
- the m1d hand-off at 4 fps (222.6-225.6 s)
- the m3g first cannon at 5 fps (609.6-612 s)
- full-res crops at frames N-2 to N+2 for the six flash-sync failures, plus four shots that pass the gate as a control
- full frames at 7.6, 8.3, 28.5, 75, 87, 91, 102, 222, 334, 432, 433.5, 441, 600.5, 609.7, 611, 645, 676, 765 and 766.5 s.

## Scores
- **LOOK vs r22: 8.0 / 10.** These locked blocks match r22: the dive (clouds, white-out, emerge), the plaque and THE ARMIES, the gold title (84 s matches `gold_title`), the volley tongues and smoke (17-19 s matches `volley_0s5` / `volley_2s`), the cannon cloud (610-613 s matches `cannon_1s` / `cannon_3s`), the ledger and method cards, and the pocket-watch plaque in m3. Three things drift from r22:
  - The plaque is ghosted at the seam.
  - The Gettysburg close map is still much emptier than r22's 2D frames.
  - A smear-like white blob sits at Brandy Station.
- **REALISM: 7.5 / 10.** Clearly better than the pilot:
  - Buford's hook-c line is now east of Willoughby Run.
  - Herr Ridge and McPherson's Ridge are labelled.
  - The m3g gun now hits Heth's lead box.
  - The m1 (Second Manassas) Longstreet hatching and the m3f captured-town hatching are correct.

  What still costs points:
  - The sides are nearly touching at contact.
  - Buford's hook-d banner sits south of town, away from his brigades.
  - The archive block shows a headless portrait.
- **COOL: 7.5 / 10.** Volleys, the cannon, the clouds and the decision card ("WHAT WOULD YOU DO?") work well. Some stretches are flat:
  - 9 s on one sketch (108-117 s).
  - A near-blank sketch (431.5-435 s).
  - The "1, 2 OR 3?" end card collides with the units.
- **OVERALL: 7.8 / 10.** Not ship yet. Every fix below is cheap: scene-script positions, archive.json, or an audio-only offset. No re-bake and no restyle.

## Pilot fixes: did they land?
1. **Ruler lines in hook-d: mostly landed.** The white debug line is gone. The 44 s blue march arrows are still thin, almost ruler-straight strokes (nice-to-have 1).
2. **Seam: partly landed.** The red column now tracks through the emerge. The blue boxes are still absent from 7.3 to 8.2 s and pop in at about 8.3 s. There is also a new defect: a doubled plaque (must-fix 1).
3. **Ground and creek: partly landed.** The Union line now stands behind the creek, and the ridges have carved names (Herr Ridge 9:09, McPherson's Ridge 9:12). Herbst Woods and the Seminary are still not painted on the close map. The basemap is not to be re-baked, so this is left as a nice-to-have.
4. **Gaps between sides: partly landed.** See must-fix 3.
5. **m3g cannon: landed for aim.** At 610.0 s, Heth's lead box on the pike flashes when the shot lands. The gun is on the rear ridge, which is acceptable if that ridge is meant to be McPherson's, with the cavalry skirmishers forward toward Herr Ridge.
6. **Dip: landed.** There are three identical clean 5-frame dips at 65.27, 69.40 and 76.43 s, each pure black with luma ≤ 7/255 and no ghosting.
7. **Brandy white blob: not landed** (must-fix 4).
8. **Grey wash at 22 s: landed.** Mean luma is flat at 88-90 from 21 to 23.5 s.
9. **Flag clipped by the plaque: landed** (32-36 s is clean).
10. **Date continuity: landed.** The plaque reads "1863" through the dive, then 1 July, then 3 July, then 30 June, and the narration says "on the thirtieth of June".
11. **"?" banner: landed.** It is now a dark silhouette with no question marks.

## Flash-sync gate: the six failures
Verdict: **these are not six special early flashes.** The flash comes 1-2 frames before the listed shot frame across the film.
- **Control shots that pass the gate behave the same way.** 5855 (m1c), 6943 (m1d), 11730 (m2c) and 17572 (m3d) all show their muzzle tongue on frame N-1. So `shots_full.json`, and therefore the audio placement, lags the picture by 1 frame (33 ms) everywhere. The six fail only because their tongue happens to clear the warm-pixel threshold.
- **6528, 6957 and 7039 (m1d):** a real tongue at the shot point on N-1, one frame early, the same as every other shot. None of them is a camera-pan or smoke false positive. At 33 ms nobody will hear the difference.
- **19223 and 19294 (m3e):** the tongue is already at its peak on **N-2** and fading on N-1, so the flash is 2 frames early. m3e has a slow camera drift. Either the scene's film offset rounds differently, or these first muzzles fire one frame before their registered `SFX` time. At 67 ms this is borderline audible on a solo first shot.
- **19302 (m3e): false positive.** The warm pixels on N-1 and N-2 come from the shots at 19299-19301 on the same muzzle point (958,466), not from an early 19302 flash.

## Must-fix (most important first)
1. **3-6 s at about 7.7-7.9 s (hook-a to hook-c seam): doubled plaque.**
   - Problem: for about 3 frames the year plaque shows "1863" twice, ghosted and offset by about 20 px. The 3D plaque scales up while the camera emerges (7.1-7.7 s) and cross-fades into the 2D plaque, which has a different scale and position. This is the mirrored/doubled-plaque defect the dive lock warns about.
   - Fix: in `dive_v6copy/films/buford.json` (or the hook-c start), hide the 3D plaque on one exact frame and show the 2D plaque on the same frame, with no crossfade. Or match the plaque's scale and position at the hand-off.
   - Same place: put the blue pins at the 2D landKey positions with the cavalry symbol, so the blue boxes are visible from the emerge frame instead of popping in at 8.3 s.
2. **102.0-105.0 s (archive after hook-b, `archive.json` para 5, item 5): headless portrait.**
   - Problem: `arch_buford.jpg` with `move: up` starts on the chest, so for about 3 s Buford has no head on screen. It is also the third use of the same Buford photo in this 35-second block (it appears again at 11:45). Separately, item 2 at 88-96 s crops his chin at the bottom of the frame.
   - Fix:
     - Replace item 5 with John Pope's portrait. The narration is "John Pope gave him a general's star" at that moment, and Pope's banner portrait already exists.
     - If you keep it, set `start`/`focus` y to about 0.18 so it opens on the face.
     - Raise item 2's focus to about 0.35 so the chin stays in frame.
     - Split the 9.1 s Pope-retreat sketch (108-117 s) into two moves, or shorten it.
3. **Contact gaps, 27-31 s (hook-c) and 600-620 s (m3g): sides nearly touching.**
   - Problem: red and blue boxes stand about ⅓ to ½ of a box width apart. At 600.5 s each Heth box is about 20 px from Buford's dismounted boxes and their horse-holder minis. That reads as melee, not a skirmish line holding at carbine range.
   - Fix: in the hook-c and m3g `B.move` targets, pull Heth's line back about 1 box width (≈60 px at 1080p) to the west. Keep the smoke between the lines, as m3e at 645 s already does well.
4. **5:30-5:52 (m2b, Beverly's Ford at dawn): white blob still there.**
   - Problem: a flat, soft white ellipse sits over the ford and Buford's boxes, and it still reads as a render smear, not river mist.
   - Fix: replace it with low haze laid along the Rappahannock bank through the locked haze/smoke path (elongated, at about 40% opacity, following the river line), or delete it. Fog at Beverly's Ford is attested, so the idea is fine; only the shape is wrong.
5. **12:44-12:50 (end poll card): "1, 2 OR 3?" overlaps units.**
   - Problem: the gold "1, 2 OR 3?" line and the small "tell us…" line are drawn straight over the red and blue boxes and Buford's banner (12:45-12:48).
   - Fix: move the line up under the three cards (y about 0.45), or dim the units to about 25% while the poll card is up, as the decision card does at 8:42.
6. **431.5-435.5 s (m2 archive): Waud Brandy Station sketch nearly blank.**
   - Problem: the drawing is so faint that for 4 s the frame reads as empty paper.
   - Fix: apply a levels/contrast lift to `assets/media/` (gamma about 0.6, so the pencil lines come up to dark sepia), or swap in a stronger sketch.
7. **Flash sync, audio-only fix (no re-render).**
   - Fix: shift the musket and cannon SFX 1 frame earlier film-wide, so `shots_full.json` matches the picture, and shift the two m3e ripple-first shots (19223 and 19294) 2 frames earlier. Then re-run `assemble_full.py --audio-only` and `flash_check` or the gate. Record 19302 as a gate false positive (same-muzzle repeat) in OWNER_DECISIONS.

## Nice-to-haves
1. **41-46 s, hook-d:** route the two blue march arrows along the Emmitsburg and Taneytown roads with the kit sweep arrow and its head. They are still thin, near-straight lines.
2. **52-62 s, hook-d:** Buford's silhouette banner sits on the hills south of town, but his brigades are west and north of it. Pin it among his boxes, NW of town.
3. **222.8-223.8 s, m1d:** a ghosted half-dissolve while the camera slides to Lewis Ford. The Longstreet hatching and red boxes fade at about 50%, and the legend drops out for about 1.5 s. Cut the units out before the slide starts, or keep them fully on.
4. **Plaque format:** m2a/m2e (4:45-5:39 and 7:18-7:21) use a big caps "JUNE 1863" plaque, while every other scene uses the two-line "1863 / 9 June" form. Use the two-line form with the year only until the day is spoken.
5. **84 s, gold title:** r22 keeps the plaque on screen under the gold title, but ours drops it. If that is our choice it is harmless; otherwise show "1863" there.
6. **Gettysburg close map:** add a Herbst Woods tree clump and a small Seminary building on the ridge as scene overlays, not a re-bake, so the landing and m3 close shots are less bare next to r22's 2D frames.
7. **676 s, m3f:** two blue boxes NE of town, outside the hatching, at evening. By then the XI Corps was on Cemetery Hill, so move them there or fade them.

## Verdict
**7.8 / 10, not ready to ship.** The locked look is intact. The pilot's biggest problems (the creek line, the ruler lines, the dip, the wash, the "?" banner, the cannon aim) are fixed. Must-fixes 1-6 are scene-script and `archive.json` edits on short windows, and 7 is audio-only. With them done, I expect about 8.6.
