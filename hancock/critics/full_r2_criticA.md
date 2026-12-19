# Hancock #26 FULL FILM r2: Critic A (look + realism), round 2

**Film:** `hancock/build/hancock_r2a.mp4` (730.4 s).

**Method:**
- 0.5 fps contact sheets over the whole film (`/tmp/claude-0/critA_hc_r2/sheet_0..6.jpg`).
- A 0.1 s strip of the seam from 7.9 to 10.1 s (`seam.jpg`).
- Full-res stills at every r1 beat (`f_*.jpg`, montages `A.jpg` to `H.jpg`).
- A 0.5 s plaque crop scan from 120 to 320 s (`plaqscan.jpg`).
- A dark-pixel scan from 276 to 294 s.
- Volley strips (`vol1.jpg`, `vol2.jpg`), the charge strip (`charge.jpg`) and the m3f trail strip (`redlines.jpg`).
- Compared against `drift_full_r2.jpg` and the r22 look.

Excluded as already known:
- the m2-1 gatehouse timing (~332 s);
- the method-card dark panels;
- the locked ~0.2 s plaque ghost / double "Gettysburg" in the dive crossfade.

## Scores
- **LOOK: 8.1 / 10** (r1 7.4).
  - **Better than r1:**
    - The black-unit bug is gone.
    - The seam is clean.
    - There is one basemap style through Gettysburg.
    - Most of the card collisions are gone.
    - The m2a plaque fits its text.
    - The hook trace now sits behind the line.
    - The volleys read as bands.
  - **Holding it under 8.5:**
    - A broken pocket-watch plaque for ~113 s in move 1 (new, very visible HUD defect).
    - Clipped PETTIGREW / TRIMBLE tags.
    - Leftover red trail lines in m3a / m3e / m3f.
    - Two small card/banner contacts.
- **REALISM: 8.2 / 10** (r1 6.8).
  - **Better than r1:**
    - Painted relief now exists. Cemetery Hill is a clear knob at 12.5 s and 367 s, and the Cemetery Ridge spine with its shaded east side runs behind the wall.
    - The Pickett field is open.
    - The creek at the Angle is gone.
    - The salient is hatched red and pulled back at Plum Run.
    - The charge is one front with the "mile" bracket.
  - **Holding it under 8.5:**
    - The Emmitsburg Road is drawn hugging the wall at the Angle.
    - m2a opens on a conifer-studded map unlike every other Gettysburg shot.
    - The charge barely advances during its own scene.
    - The ridge shading reads in places as a dark smear more than a slope.
- **VERDICT: YES-with-fixes.** Fix 1 is a real bug that a viewer sees for almost two minutes. Fixes 1-4 should take LOOK to about 8.6. Fixes 5-6 take REALISM to about 8.5.

## r1 fix status
1. **Black units at "That night" (m1f): FIXED.** The dark-pixel count falls smoothly from 160 to 10 across 281-283 s. There is no spike, and the units stay blue.
2. **Seam (mirrored plaque, two plaques, double labels): FIXED.** In the 0.1 s strip from 8.0 to 10.1 s there is one plaque throughout, nothing mirrored and no grey band. Only the known locked ghost remains: "July 1863" doubled at ~9.1 s, ≤0.2 s.
   - Small residual: the hook-a units are not carried through the white. They fade in at 9.35-9.55 s, about 0.4 s after the map appears. Acceptable.
3. **Two Gettysburg basemaps: FIXED.** The paired frames at 365/367, 424.5/426, 487/489 and 545-640 s all use the same canopy style and grade. The 560/562 texture jump is gone.
   - Exception: the m2a opening frames (322-326 s) still show conifer stands (see N5).
4. **No high ground: PARTLY FIXED.**
   - Cemetery Hill reads clearly at 12.5 s, 330 s and 367 s.
   - The Cemetery Ridge spine is visible at 545-640 s, with the wall on its west slope.
   - Seminary Ridge is a faint pale streak only.
   - The Round Tops relief is never in frame when "Round Tops" is labelled (376 s: the label sits on flat ground at the frame edge).
   - At 552-600 s the ridge shading is a near-black band that reads as smoke or a burn scar rather than a lit slope.
5. **Card collisions: MOSTLY FIXED.**
   - "HANCOCK THE SUPERB" (292 s) sits clear of the banner.
   - The m1c order card (204-214 s) is top-left and clear.
   - The m2a plaque reads "Summer" inside the plate.
   - **Partly fixed:** at 386 s Meade's banner is now SE of Hancock's, but Meade's name tag touches Hancock's flag (gap ~0 px).
   - **New contact** in m2e: see N4.
6. **Static holds: PARTLY FIXED.**
   - Armistead m3-7 is now ~6 s (617-623 s).
   - The Grant quote is ~4 s with bigger type (~36-40 px measured; the 42 px target is close enough).
   - Still over 4 s:
     - the Los Angeles lithograph, 89.5-97 s (~7.5 s on one image with a slow push);
     - the end screen, a 22 s static map (689-711 s; normal for an end screen).
7. **No territory change at Gettysburg: FIXED.**
   - At 412-420 s red hatching on a rust wash covers the Peach Orchard / Wheatfield salient.
   - At 440-466 s it reaches Plum Run and stops there.
8. **Charge as a blob: FIXED, with a weak spot.**
   - At 548-559 s the 9 red boxes form one even front, roughly parallel to the Union line.
   - The red "mile wide" bracket shows at 552-554 s.
   - The fences are not distinguishable at feed size.
   - The front only moves about 100 px in 13 s, so the "crossing" happens off-scene (see N6).
9. **Creek in front of the wall: FIXED.** No water within 300 px west of the wall at 580-640 s.
10. **Debug-like traces: PARTLY FIXED.**
    - The hook-c trace now runs east of the boxes (18 s).
    - The m2e blue trails are gone by 466 s.
    - Still there: a thin blue path line in m2d at 420 s (from the top box down to the box at about 495,330). Red trail lines are new: see N3.
11. **Glyph-like smoke: FIXED.** The m2e 1st Minnesota volley (458-459 s) is a stacked band along the creek. The m2a 1 July fire is lines and puffs, with no "V/Y" glyphs.
12. **Cannon impact dust in front of the red line (hook-c): NOT FIXED, low priority.** At 19-27 s the puffs still sit on the blue gun boxes, and no dust lands in front of the red line.
13. **Lee's banner under the plaque (m3b): FIXED.** At 520 s Lee is at about 1190,650, well clear.
14. **Flat blue slivers: FIXED / not an issue.** They are full cavalry boxes (diagonal bar) with their type symbol.

## New issues

### N1. HIGH (look, ~113 s on screen): the pocket watch vanishes and a blank date-plate stub shows behind the time plaque (183-296 s, m1c, m1d, m1e, m1f)
- **What.**
  - From 183 s (the m1c cut) to the end of move 1 at ~296 s, the top-left plaque has no watch.
  - In its place an empty grey stub plate (the old date plate) sticks out to the left of the time plaque (`zplaq.png`, `zplaq2.png`, `plaqscan.jpg`).
  - m1b (145-183 s), m2d, m2e and m3b show the watch correctly. The plaque visibly changes design at the cut into m1c.
- **Cause (code).** `scenes-src/m1c.js:70` and the identical copies in m1d, m1e and m1f:

  ```js
  const CLOCK0 = (hands) => { BW.time(0, {...}); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); [pc, pc.previousElementSibling].forEach(NOW0); };
  ```

  In `dive/overlay.js:335-338` the watch element (`clockEl`) is appended after `.pclock`. So `pc.previousElementSibling` is the **date plate** (`.pdate`): CLOCK0 forces the date plate visible and leaves the watch hidden.
- **Fix.** Replace CLOCK0 with the m2e pattern (`scenes-src/m2e.js:85`): find the watch by walking up from `.hh` to `.pclock`'s parent, and NOW0 `[pc, watch]`.
- **Effort.** A scene re-render of m1c, m1d, m1e and m1f, then re-assembly.
- **Pass.** Every 0.5 s from 183 to 296 s shows the watch plus the time plaque, with no stub plate.

### N2. MEDIUM (look): PETTIGREW / TRIMBLE tags clipped by unit boxes (520-547 s, m3b and the start of m3c)
- **What.**
  - The red name tags are drawn under or against the boxes. They read "PETTIGR…" with a gun box over the W, and "TRIMBL" with an infantry box over the E.
  - Seen at 520 s, 528 s and 545 s (`G.jpg`, `E.jpg`). At 548 s, after the reshuffle, PETTIGREW is whole.
- **Fix.** Offset the tags about 40 px to the left of their anchor box, or raise the tag z-index above the units and nudge the overlapping box.
- **Effort.** A scene re-render of m3b (and m3c if the tags start there).
- **Pass.** Both names are fully legible in every frame where they show.

### N3. MEDIUM (look): red "trail" lines left behind in m3a / m3e / m3f (489 s, 600 s, 637-648 s, 655 s)
- **What.**
  - Thin straight red lines are left on the map behind moving red boxes, like the r1 blue trails:
    - 489 s: a short stub east of a box under Lee;
    - 600 s: a line ending at the Angle;
    - 637-648 s: 4-5 long rays from the retreating boxes back toward the wall (`redlines.jpg`);
    - 655 s: two detached red dashes on "4 July", no longer attached to any unit.
  - They read as debug paths, and Style W says no dashed arrows.
- **Fix.**
  - Fade the trails out within 1 s of the move's end, or switch them off for retreats.
  - The m2e fix from r1 already shows how.
- **Effort.** A scene re-render of m3a, m3e and m3f.
- **Pass.** No red or blue line on screen more than 1 s after its move ends.

### N4. LOW-MEDIUM (look): Hancock's order card touches his banner (452-455 s, m2e)
- **What.** "HANCOCK'S ORDER · advance, and take those colors" ends at x about 1265. It covers the "W" of Hancock's name tag, and its edge touches the portrait frame (`ord2.jpg`).
- **Fix.** Shift the card about 120 px left or about 80 px down.
- **Effort.** A scene re-render of m2e, or bundle it with the next render of that scene.
- **Pass.** ≥20 px gap between the card and the banner.

### N5. LOW-MEDIUM (realism + consistency): the m2a opening map has conifer stands (322-326 s)
- **What.** The opening "Summer / about 11,000 men" frames show dozens of spiky conifer trees and dense clumps (`B.jpg` 326 s, `H.jpg` 323.5 s). This is the look r1 asked to remove. By 327.5 s the same scene shows the clean canopy style.
- **Fix.** Bake the m2a approach map from the new gettys canopy layer, or crop that wide frame to the gettys art.
- **Effort.** An m2a re-render with the map swap.

### N6. LOW-MEDIUM (realism): Emmitsburg Road and the Angle; the charge barely advances (556-600 s)
- **What.**
  - At 557-560 s the "Emmitsburg Road" label and the double road line run right along the wall.
  - At 600 s the road crosses the wall line just south of "The Angle".
  - In 1863 the road ran about 200-300 m (about 100-150 px here) west of the Angle, and the charge crossed it before reaching the wall.
  - In m3c the front moves only about 100 px in 13 s, so the "mile of open ground" crossing is not shown.
- **Fix.**
  - Move the road bake (or the scene's road overlay) 100-150 px west at the Angle.
  - In m3c, give the front a steady eastward tween of about 300 px across the paragraph, so it reaches the road on "two fences".
- **Effort.** A basemap tweak plus an m3c re-render. A medium job; do it only if time allows.

### N7. LOW (look): small ones
- At 386 s Meade's tag touches Hancock's flag (r1 #5 residual): about 30 px more SE.
- At 376 s a blue box overlaps the left end of Hancock's name tag.
- At 412 s two grey parallelogram markers sit inside the hatched salient with no meaning given on screen. Name them or remove them.
- The banner name tag "WINFIELD SCOTT HANCOCK" is slightly wider than its scroll (the W clips at the left edge; `rain.jpg`). This is a kit tag width issue, so fix it only if the kit allows.
- At 238 s the m1d rain is present but very faint at feed size. It is acceptable, since it is sourced and shouldn't be exaggerated.

## Top fixes ranked by score gain per effort
1. **N1, the watch / stub plaque in m1c-m1f.** Swap CLOCK0 for the m2e `.hh` pattern; 4 scene re-renders plus re-assembly. LOOK +0.3. The most visible defect left (~113 s).
2. **N3, the red trail lines in m3a / m3e / m3f.** A trail fade or off switch; scene re-renders. LOOK +0.15.
3. **N2, the PETTIGREW / TRIMBLE clipping in m3b / m3c.** A tag offset; a scene re-render, which can be batched with fix 2 since m3c is nearby. LOOK +0.1.
4. **N4 plus the Meade-tag residual.** Small offsets in m2e and m2c; scene re-renders. LOOK +0.05.
5. **N5, the m2a conifer opening.** A map swap; an m2a re-render, batchable with the known m2-1 timing fix. REALISM +0.1, LOOK +0.05.
6. **N6, the road at the Angle and the charge advance.** A basemap tweak plus an m3c re-render. REALISM +0.2.
7. **r1 #4 residual, the relief read.** Lighten the near-black east-slope shading on Cemetery Ridge to a warm shadow, and frame the Round Tops knob on "Round Tops" (376 s). A basemap re-bake plus the affected re-renders. REALISM +0.15. The highest effort.

**Assembly-only options:**
- Trim the Los Angeles lithograph hold (89.5-97 s) to ≤5 s, or add a second still via `archive_inserts.json`.
- Nothing else above can be fixed by re-assembly alone; every N-item needs a scene re-render.
