# Hancock #26 FULL FILM r1: Critic A (look and drift vs r22, realism, "cool")

Film: `hancock/build/hancock.mp4` (12:04.5). Method: 720p-class contact sheets every 2 s over the whole film (`/tmp/claude-0/critA_hc_r1/sheet_00..12.jpg`), full-res pulls at every battle beat (`p_*.png`, pairs `q1-q12.jpg`, `r1-r6.jpg`), a 0.1 s strip of the seam (`seam_strip.jpg`), and a dark-pixel scan of 278-286 s. Compared with `drift_full_r1.jpg` and r22 `golden/`.

## Scores
- **LOOK vs r22: 7.4 / 10.**
  - These match r22: the dive (field, push, deck, white-out), the gold title (now whole), the pocket-watch plaque, THE ARMIES, the ledgers, the method cards, the decision card, the headline/archive frame, the m3b cannon clouds and the m1 rain grade.
  - These pull it down:
    - a render defect: black units at 281.6-283.2 s;
    - a seam that is worse than r22: a mirrored, upside-down plaque, two plaques and two "Gettysburg" labels for about 1.3 s;
    - two different Gettysburg basemaps that alternate on hard cuts;
    - three long static archive or quote holds;
    - a few card collisions.
- **REALISM: 6.8 / 10.**
  - Right:
    - Williamsburg: the redoubt chain, Fort Magruder, the dam pond on the Union right, the 75-yard dam crossing, Early out of the woods, and the line abandoned at night (redoubts flip blue).
    - Gettysburg: Culp's Hill, the fish-hook trace, the Round Tops, the Emmitsburg Road, the Peach Orchard, the Wheatfield, Plum Run, the 1st Minnesota against 3 red boxes at the creek, the Vermont flank, the Angle with Armistead past the wall, and Hancock's banner lowered.
    - Pickett's Charge now starts about 1 mile (about 500 px at 1080p) from the wall and visibly crosses the open ground (542-560 s). Pass.
  - Wrong or weak:
    - Still no high ground anywhere: Cemetery Hill, Cemetery Ridge and Seminary Ridge are flat grass, although the film is about "one hill".
    - The gburg basemap is pocked with hundreds of brown tree clumps and conifer stands. The 1863 field between the ridges was open farmland.
    - No hatching when ground changes hands at Gettysburg (Sickles' salient).
    - The charge moves as a loose two-column blob, not a line.
    - A creek runs in front of the wall at the Angle.
- **VERDICT: NO (target 8.5 on both).** Fixes 1-5 are content or one-line fixes and should lift LOOK past 8.5. REALISM needs fix 4 (relief) plus fix 3 (one basemap look).

## Pilot-fix status (pilot_criticA.md)
1. **Gold title clipped:** FIXED. 58 s and 78-80 s read WINFIELD SCOTT HANCOCK in full, with margin.
2. **hook-c charge does not cross:** PARTIAL. The red line moves about 160 px east (14 s to 26.5 s), meets the blue line at 28 s and breaks at 30 s. That reads as action now. No Emmitsburg Road is shown in the hook (acceptable).
3. **No painted relief on the Gettysburg maps:** NOT FIXED. Cemetery Hill at 12.5 s is a label below a gold ring on flat grass. Cemetery Ridge at 372 s is a label beside a gold line. Seminary Ridge is never visible. This is the biggest realism gap left (fix 4).
4. **Ridge labels in hook-c:** CHANGED. A gold trace replaces the labels (no unspoken labels). Acceptable. But the trace is drawn over the blue boxes, so it reads as a glowing debug line joining the units (18 s, `q2.jpg` left). See fix 10.
5. **Fish-hook as one straight line:** FIXED. There is a curved trace round the hill at 52-56 s and in m2c at 368-380 s. The "COULD FIGHT HERE" note shows at 56 s.
6. **"?" banner stops south of the hill:** PARTIAL. At 48-56 s the banner sits under the rallying cluster, but without relief there is still no hill to end on (fix 4).
7. **Seam double "Gettysburg":** NOT FIXED, and worse than the known ~0.3 s ghost. See fix 2.
8. **Units carry over at the seam:** FIXED. 9.6 s shows red and blue boxes in place, with no pop-in.
9. **THE FIVE MINUTES snap:** FIXED. At 68-72 s one big red box faces small blue boxes, and there is no thick glowing trace.
10. **THE ARMIES "the same army":** FIXED. It reads "defending" / "Pickett's Charge".
11. **Volley pillars:** FIXED in hook-d (35-37 s shows a band). The same glyph-like bursts are back in **m2a at 332 s** (white "V/Y" curls) and **m2e at 458 s** (one tall white pillar). See fix 11.
12. **No cannon impact dust near the red line:** PARTIAL. hook-c 22-28 s: the clouds sit on the blue boxes. No dust lands on the open ground in front of the red line.
13. **Dive town drawn as forest:** OK. There is a brown town cluster, and the label is clear of the boxes.
14. **The dam snap:** FIXED. The banner is on the dam and the redoubt fills blue at 66 s.
15. **Locked-code notes:** the plaque ghost and dark band at the seam are still there (part of fix 2).

## Fixes ranked by impact

### 1. CRITICAL: units turn BLACK (281.6-283.2 s, scene `m1f`, "That night")
- **What.** On "That night", every unit box, Hancock's and McClellan's banners and all the redoubt marks render as black silhouettes for about 1.6 s (`q6.jpg` right).
- **Measured.** Dark-pixel count (<30, 480x270) in the frame: about 1390 up to 281.4 s, then 3277 at 281.6 s, 2377 at 282.2 s, 848 at 283.0 s and about 100 from 283.6 s.
- **Cause.** This is the same bug as Stuart m1d. `m1f.js:82` `LIGHT("night", T_NIGHT + 0.05, 2.2)` ramps from 0, which spikes the unit tint.
- **Fix.** Replace it with `LIGHT("dusk", T_NIGHT + 0.05, 2.2, 0.5)` (the Stuart fix), or start the night ramp from the current light value.
- **Pass.** Re-scan 281-284 s. No unit-area pixels below 35, and the dark count stays at or below 1.2x the 280 s baseline.

### 2. HIGH (look, first 10 s): the seam shows a mirrored plaque, two plaques and two town labels (8.4-9.7 s, dive -> `hook-a`)
- **What** (0.1 s strip, `seam_strip.jpg`, `q1.jpg`):
  - From 8.6 to 9.3 s an upside-down, mirrored copy of "July 1863" floats above the real plaque. This is the 3D plate seen from behind or flipped.
  - From 8.4 to 9.7 s two plaques are on screen.
  - From 9.3 to 9.7 s a grey band sits behind the plaque with a ghost "July 1863" inside it.
  - From 8.9 to 9.4 s an upside-down "Gettysburg" shows at the top, then "Getty / Getty" doubles at 9.6-9.7 s.
  - r22 `seam_7s6` / `seam_8s2` show one plaque only. This is drift, not the known 0.3 s ghost.
- **Fix.**
  - In `dive/films/hancock.json` "plaque", end the dive's own plaque before SW (alpha 0 by SW-0.1). The 2D plaque from `hook-a.js:58` (`B.date("July 1863", TP)`) then carries alone. Or hide the 3D plate's back face (`side: FrontSide`) so it cannot mirror.
  - For the baked map name, fade the 2D carved "Gettysburg" in only after SW+0.9.
- **Pass.** At every 0.1 s frame from 8.0 to 10.0 s there is one plaque, no mirrored text, no grey band, and at most one "Gettysburg" for at most 0.3 s.

### 3. HIGH (look + realism): two Gettysburg basemaps alternate on hard cuts
- **The two looks.**
  - `gettys`: green rounded woods (hook, m2a, m2b, m2e, m3d, m3e).
  - `gburg`: hundreds of small brown hex clumps plus conifer stands, with an olive grade (m2c, m2d, m3a-m3c, m3f, end).
- **Hard switches.**
  - 365.8 s (m2b -> m2c), 433 s (m2d -> m2e) and 467 -> 476 s (m2e -> m2f).
  - **560 -> 562 s (m3c -> m3d)**: the same ground, mid-charge, changes texture.
  - 631 -> 633 s (m3e -> m3f) and 689 s (end).
- **Why it is wrong.** The gburg clumps cover the open farmland between Seminary and Cemetery Ridge, where Pickett's men crossed "open ground" (`q11.jpg`, `r6.jpg`). It looks noisy next to r22's few large dark forest masses.
- **Fix (preferred).** Re-bake `gburg` from the same tree layer as `gettys`: a few woodlots only (Spangler's / Seminary Ridge woods, Ziegler's Grove, the copse, the Rose woods and Wheatfield woods, Culp's Hill, the Round Tops), the rest open, and the same grade.
- **Fix (minimum).** Thin the gburg clumps by at least 70 % between the ridges, and match its colour grade to `gettys`.
- **Pass.** Paired frames 560/562 and 467/476 show the same woods style and colour (mean RGB within 4). The ground between the wall and Seminary Ridge is clear grass with at most 3 woodlots.

### 4. HIGH (realism, carried from pilot 3): no high ground (all Gettysburg scenes)
- **What.** "One hill away", "rode up the hill", "Cemetery Ridge", "the Round Tops", "down the slope" (1st Minnesota) and "behind the wall" on the crest all play on flat grass (12.5 s, 48 s, 346-390 s, 433-466 s, 562-631 s).
- **Fix.**
  - Use the 2e painted relief tool to bake into `gettys` and `gburg`:
    - Cemetery Hill;
    - Culp's Hill;
    - the Cemetery Ridge spine down to the Round Tops (Little Round Top a sharp knob, Big Round Top larger);
    - a low Seminary Ridge.
  - Re-bake the dive map from the same base so the seam stays matched.
- **Pass.**
  - At 12.5 s, 372 s and 600 s, a viewer with the sound off can point to Cemetery Hill and the ridge.
  - The wall at 562-631 s sits on visible high ground, with a slope falling west.

### 5. MEDIUM-HIGH (look): card collisions and text overflow
- **285-296 s, `m1f`: the "HANCOCK THE SUPERB" headline (`m1f.js:122-125`, `top:160px`) covers the top of Hancock's banner** (292 s, `q7.jpg` left), the man the headline names. Fix: set `top:60px`, or keep the card centred and move it left of x 900. Pass: at 292 s the card and the banner have no overlap.
- **204-206 s and 214 s, `m1c`: the "fall back to your first position" order card is drawn over Hancock's banner and his boxes** (`q5.jpg` right). Fix: place it lower left (about y 640) or in empty ground. Pass: no overlap with the banner.
- **322-328 s, `m2a`: the plaque "SUMMER 1863" overflows; the "3" sits on the plaque's right edge** (`q7.jpg` right). Fix: `m2a.js:65` uses "1863" or "JUNE 1863", or let the kit size the plate to the text. Pass: all text sits inside the plate with ≥12 px margin.
- **386-390 s, `m2c`: Meade's banner climbs onto Hancock's and the two overlap** (`q8.jpg` right). Fix: stop Meade's rider about 70 px SE of Hancock. Pass: the two banners do not touch.

### 6. MEDIUM ("cool"/retention): long static holds over 4 s
- **612-630 s (m3-7): one Armistead photo for 18 s.** The same photo was already used at 100-106 s. Fix: split the paragraph into 2-3 shots (the Armistead photo about 6 s, then a High Water Mark / copse photo or the Bachelder map, then a short return to the map with Armistead's greyed banner). Or let the map play the staff officer's ride with the belongings.
- **90-99 s (archive): one Los Angeles lithograph for 9-10 s.** Fix: cut at the halfway point to a second shot (Hancock and Armistead in the 1850s, or a Los Angeles street detail at a different zoom).
- **682-689 s (e-1): the Grant quote, small (about 28 px) italic over a darkened static map for 7 s.** Fix: bigger type (≥44 px), a slow push-in on the map, and Hancock's banner glowing at Gettysburg.
- **216-222 s (m1-6 before the decision card): an almost static map for 6 s.** Fix: a slow camera push onto the dam, or the rain arriving.
- **Pass.** In a 1 s difference scan, no map or archive stretch longer than 4 s without a new element or a camera move.

### 7. MEDIUM (realism): no territory change at Gettysburg (m2d / m2e)
- **What.** Sickles' salient (the Peach Orchard and the Wheatfield) is lost on 2 July, and the red brigades reach Plum Run, but no ground changes colour. Rule 2c/2d: hatching when ground changes hands.
- **Fix.** Add red hatching over the Peach Orchard and Wheatfield ground on "fell back" (m2d), and pull it back west of Plum Run after "stopped it at the creek" (m2e).
- **Pass.** At 420 s, hatching covers the salient. At 466 s, it ends at Plum Run.

### 8. MEDIUM (realism): Pickett's Charge moves as a blob, not a line (542-560 s, `m3c`)
- **What.** The 9-12 red boxes advance as a staggered two-column cluster. "A line about a mile wide" is spoken, but the planned thin red bracket does not show, and neither do the two fence lines at the road (`r6.jpg`).
- **Fix.** Set the red boxes on one front (shallow arc, even spacing about 55 px) from Pettigrew/Trimble in the north to Pickett's brigades in the south. Pickett's should converge NE (the left oblique) as they near the road.
  - Show the "about a mile wide" bracket for about 2.5 s.
  - Draw the two fence ticks either side of the Emmitsburg Road on "two fences".
- **Pass.** At 546 s the red boxes form one line within ±25 px of a smooth curve. The bracket shows at "a mile wide". The fences show at "two fences".

### 9. MEDIUM (realism): a stream runs in front of the wall at the Angle (562-631 s, `m3d` / `m3e`)
- **What.** A blue creek runs just west of the wall (`r4.jpg` right, `r5.jpg`). There was no stream at the Angle; Plum Run is far south.
- **Fix.** Remove or reroute that stream segment in the `gettys` bake, or check GEO_NOTES.
- **Pass.** No water within about 300 px west of the wall in the 600 s frame.

### 10. LOW-MEDIUM: trace and leftover lines read as debug
- **hook-c 16-24 s (`hook-c.js:66`, `goldTrace(... 2.4)`): the gold ridge trace runs over the blue boxes.** Fix: offset it about 40 px east, behind the line, at ink width 1.6. Or draw it under the unit layer.
- **m2e 462-468 s: thin straight blue lines left on the map** (from the 1st Minnesota box to the NE, and a horizontal one at about 1540,710; `q10.jpg` left). They look like move trails left behind. Fix: fade them by the end of the move.
- **Pass.** No line wider than 2 px crosses a unit box, and no trail is still on screen more than 1 s after its move ends.

### 11. LOW-MEDIUM: glyph-like smoke (332 s `m2a`, 458 s `m2e`)
- **What.** The 1 July volleys at 332 s show white curly "V/Y" shapes. The 1st Minnesota clash at 458 s shows one tall vertical pillar. hook-d was fixed by spreading the shot points along the front. Do the same here; geometry only, no smoke tuning.
- **Pass.** Each burst reads as a puffy band along the line, as in r22 `volley_0s5`.

### 12. LOW: cannon dust (hook-c 19-28 s), pilot 12 carry-over
- **What.** The clouds sit on the blue gun boxes, and no impact dust lands in front of the red line.
- **Fix.** Set `impactOff` toward the red front.
- **Pass.** At +1 s after each cannon flash, dust shows on open ground ≤60 px in front of the red line.

### 13. LOW: Lee's banner fades out under the plaque (526-530 s, `m3b`)
- **What.** A ghost Lee portrait sits half-faded beneath the clock plaque (`q10.jpg` right).
- **Fix.** Fade the banner out before the camera move brings it under the HUD, or place it lower.

### 14. LOW: flat blue slivers on the Union line (528-560 s, `m3b` / `m3c`)
- **What.** About 7 Union units render as thin flat blue rectangles with a white dash, beside normal boxes with the gun symbol. If they are batteries, rule 2f says to use the kit gun box. If they are a squash or scale glitch, restore full boxes.
- **Pass.** Every unit on the line is a full box with its type symbol.

## Not issues (checked)
- Union = blue, Confederates = red everywhere.
- The redoubts flip blue at night (m1f).
- Williamsburg geography: the dam on the Union right, NE of Fort Magruder.
- Armistead's banner falls past the wall at the Angle. Hancock's banner is lowered on "bullet".
- Labels come on their word (Peach Orchard, Wheatfield, Plum Run, Emmitsburg Road, The Angle, Culp's Hill, Cemetery Ridge, Round Tops).
- The end screen and NEXT card are fine.
- The 9 dark-frame hits are method cards (gate already cleared).
