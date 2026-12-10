# Pilot round 2, critic A: the look against r22, realism and "cool"

**Pilot:** `longstreet/build/pilot.mp4` (46.1 s, 1080p, 30 fps).

**References:**
- r22 share
- `research/look_lock_stylew/LOCK.md`
- the golden stills
- `longstreet/build/drift_pilot.jpg`

My frames, crops and measurements are in `/tmp/claude-0/criticA2/`. The pocket-watch plaque and THE ARMIES key are the chosen HUD, so I do not flag them as missing.

## Scores

**(1) LOOK MATCH vs r22: 7 / 10** (round 1: 5).
- **What now matches.**
  - The dive matches r22, and so does the seam, checked frame by frame.
  - The blur is gone.
  - Hook-a and hook-c now use the same basemap.
  - The cannon fireball and the lobed cloud match r22.
- **What still drifts.**
  - Volley 1's smoke is still too big.
  - Volley 2's muzzle flashes ("tongues") point the wrong way.
  - The retreat arrow is too heavy.
  - The march trails are still there.
  - The carved railroad label is upside down.

**(2) REALISM + COOL: 6.5 / 10** (round 1: 5).
- **Better.**
  - The dive now shows both armies.
  - Hook-a reads as halt, volley, push on, rout.
  - Hook-d has two real waves that halt and fire, Jackson answers, and his banner is readable.
- **Worse.**
  - The cannon beat is cut off after 0.6 s.
  - At the hook-c to hook-d cut the gun and the Union boxes vanish.
  - The cut lands on a pink hit flash.

## Verdict: YES, conditionally. The pilot is fit to proceed to the FULL render.

No systemic look problem is left; the blur is gone, and the volley smoke is now a tuning value rather than a 4-5x drift. Before the full render, fix N1 (upside-down label), N2 (hook-c cannon timing and continuity) and N3 (volley-2 aim). They need content edits to hook-a, hook-c and hook-d only, plus a re-render of those three scenes. You do not need to resubmit the pilot for them. Fix the rest in the same pass if it is cheap.

## Round-1 defects: status

| # | Defect | Status | Evidence |
|---|---|---|---|
| D1 | Blur at the end of hook-a | **FIXED** | Laplacian mean, 1500x700 map crop at 10 fps, 18.0-26.5 s: steady 4.6-5.5 with no step. The woods tile stays at 5.1-6.2 to 26.5 s and only changes at the cut (26.6 s, a new scene). Round 1 had a single-frame drop from 9.4 to 2.1. `BW.rout`/`BW.wipe` were removed (hook-a.js line 153). |
| D2 | Smoke far bigger than r22 | **MOSTLY FIXED** | Whitish smoke px in a 4-box window, boxes the same size as r22 (about 55 px): volley 1 +0.5 s (20.82) **24.7k against r22 9.3k (about 2.7x)**; volley 2 +0.5 s (23.73) **14.0k (about 1.5x)**; hook-d about 1-2x. At +2 s the haze is a band about 1.3 boxes deep (r22 about 1). Fired from the halted boxes, which is correct now. See N3 and N4. |
| D3 | Red pins pop through the seam; the landing frame is empty | **PARTLY FIXED** | No pop at 7.9-8.3 s. The landed frame at 8.6 s is still empty: the blue column enters from the left edge at 8.7-9.0 s, and "Manassas" is carved only at about 11 s. r22 lands on two markers and "Nelson's Ferry". |
| D4 | No Confederates in the dive | **FIXED** | Blue boxes and the Confederate flag are visible at 1, 4 and 6.3 s, red boxes and the US flag too, and the trace carries units. |
| D5 | Railroad reads as a route | **FIXED in hook-d, but see N1** | The carved "Unfinished Railroad" label appears on its word. All of Jackson's boxes are west of the grade in hook-c and hook-d. The line is still the same cream as the dive trace, which is acceptable now that it is labelled. |
| D6 | Cannon staged badly | **FIXED** | The gun is on open ground behind the red infantry, about 270 px east, and fires west at Jackson's XX on the grade. The camera pushes to 1.5. r15 fireball, then lobed puffs, and the box is the same size as r22's. |
| D7 | Hook-c was 19 s of one wide frame | **FIXED** | Hook-d has two waves that march, halt and fire, Jackson answers, the camera always moves, and the Stonewall Jackson banner name plate is readable. |
| D8 | Woods change style at the cut | **FIXED** | Same ink-cluster woods and pines in hook-a, hook-c and hook-d. |
| D9 | Plaque, trails, key | **PARTLY FIXED** | Plaque: "1862 / August" now rolls at about 9.5 s (fixed). The march trails are still there (N5). THE ARMIES still dips at the 26.6 s cut (N6). |

## Seam, frame by frame (7.0-8.7 s)
- **Brightness.**
  - White-out holds at mean 198 from 7.17 to 7.33 s.
  - Then 7.40 = 174, 7.60 = 129, 8.00 = 104, 8.30 = 90, 8.60 = 83.
  - The largest change between two frames is 22.9 (7.43 s), which is the same shape as r22's curve.
- **No defects.** No dark frame, no jump, no doubled plate, no pop. The plaque and THE ARMIES grow onto the 2D plate.
- **Clean.**

## Smoke vs r22 at shot +0.1 / +0.5 / +2 s (volley 1 at 20.32 s, volley 2 at 23.23 s)

**+0.1 s (20.42 / 23.33).** r22 has short tongues of about 25 px plus white bursts, aimed at the red boxes.
- Volley 1: about 2 tongues, pointing E/SE. Acceptable.
- Volley 2: the tongues point **north, along the line**, not east at the red boxes (N3).

**+0.5 s (20.82 / 23.73).**
- Volley 1: a stacked lobe mass about 3 boxes deep (about 170 px) and about 5 boxes tall. r22's band is about 1 box deep, so ours is about 2.7x the area.
- Volley 1: one tongue at the bottom box flies SE, away from the red line.
- Volley 2: about 1.5x r22. Acceptable.

**+2 s (22.32).**
- A grey band about 1.3 boxes deep along the halt line. That is r22-like.
- The boxes have marched east out of it. That is realistic (they advance through their own smoke), so it is not a defect.

## Cannon (hook-c, shot at 30.83 s)
- **30.83 s.** The r15 fireball on the flash frame points west at the XX on the grade. Matches `cannon_flash`.
- **30.93-31.43 s.** Small lobed puffs around the gun, about 2 boxes wide, growing. Correct style, but the cloud never reaches r22's `cannon_1s` state (the full 5-lobe cloud) or its `cannon_3s` state (thinning and drifting).
- **31.33 s.** The impact (fire + 0.5 s) has **no visible dust** beside the target.
- **31.37-31.43 s.** The target (Jackson's BLUE XX) flashes **pinkish-white**: RGB 219/195/222, then 205/176/193, against base 79/107/193. These are the last 3 frames before the cut.
- **About 31.47 s: hard cut to hook-d.**
  - The cloud is deleted.
  - The camera jumps from about 1.5 to 1.3.
  - **The gun and all three pressing Union boxes disappear.**
- **31.83 s ("cannon +1 s").** This is hook-d, with no cannon in shot.
- **How bad.** Fairly bad: 6/10 severity. The one "cool" artillery beat lasts 0.6 s. The viewer's last image is a blue box turning pink, then the units vanish. It reads as an edit glitch, not a shot.

## New defects (time, what, fix: content only)

### N1. MUST FIX, 35.0-38.3 s: "Unfinished Railroad" is carved upside down
- **What.** The label runs from top-right down to bottom-left with inverted letters. It is readable only with your head tilted.
- **Cause.** `hook-d.js` line 47 adds `+ 180` to the angle, and the render comes out flipped.
- **Fix.**
  - Drop the `+ 180`, or compute the angle from `posOn(RR, 0.75)` to `posOn(RR, 0.55)`, so the text reads from bottom-left to top-right.
  - Check one still before rendering.

### N2. MUST FIX, 30.83-31.47 s: the cannon beat is cut off and the cut breaks continuity (hook-c to hook-d)
- **Fix (content only, one smoke preset per scene kept).**
  1. Fire the gun in the pause after "twenty-ninth of August" (hook-c 1.64-2.05 s, about film 28.3 s), not after "lost". The cloud then lives about 3.1 s and reaches the r22 `cannon_1s` and `cannon_3s` states before the cut. The plaque tick and the shot are on different beats, and "gambled and lost" plays over the drifting cloud. Push the camera in before the shot, not after.
  2. Make sure the impact dust is visible beside the target. If it is not visible at camera 1.5, raise the impact offset or the size within the preset. Otherwise drop `impact` rather than showing nothing.
  3. Keep the target's hit flash at least 0.3 s away from the cut.
  4. In hook-d frame 0, place `rgun` and the three red boxes where hook-c left them, and put Jackson's centre box at the same offset (hook-c uses 9 px from the grade, hook-d uses 30). Then fade or march the gun out on "wave after wave". Nothing should vanish at the cut.
- **Alternative if the timing cannot move.** End hook-c 1.5 s later by moving the hook-c/hook-d boundary into the 0.73 s pause plus a short silent hold.

### N3. 23.27-23.43 s: volley 2's tongues fire north, along the line
- **What.** The red line is east, so the tongues point at nothing.
- **Also.** u1, after being hit, stands about 1 box-width east of a blue box. The engagement is point-blank and the lobes cover the red box.
- **Fix.**
  - Pass an explicit `aim` to both hook-a `musketVolley` calls; the wrapper already supports `o.aim`. Aim at the u1/u2 positions at that moment.
  - In the first `BW.hit`, recoil u1/u2 to about 80 manassas px east of HE, so the halt line has a gap like r22's (about 1.5 box heights).

### N4. 20.6-21.3 s: volley 1's smoke is still about 2.7x r22 at +0.5 s
- **What.** Volley 2 at the same K is about 1.5x. The difference comes from the 28-shot ripple over 3 boxes at the first halt line, where it stacks.
- **Fix (content).**
  - Lower volley 1's shot count (for example 28 to 16) or spread the same front over all 4 boxes.
  - Do not touch the preset or K. Those belong to the lock.
  - Pass when +0.5 s is 1.0-1.5x r22's `volley_0s5` pixel area.

### N5. 9.5-13 s: the march trails are still there
- **What.** Thin blue wires join Jackson's arriving column boxes (clear at 11 s) and run from the left edge.
- **Fix.** Use `trail: false` on Jackson's column march in hook-a, as already done for the h-wing.

### N6. 26.6 s cut: THE ARMIES disappears and fades back
- **What.** Patch mean 164.6 drops to 89.2, back at 161 by 26.87 s.
- **Fix.** In hook-c, hold the legend at full opacity from frame 0, as the plaque already does (kill its entry tween, as done for `PQ`). Do the same in hook-d at 31.47 s.

### N7. 25.4-26.6 s: the "toward Washington" arrow reads as a pipe
- **What.**
  - About 20 px of dark casing with a red core and no visible head, running off frame. It is much heavier than r22's `arw` (`width: 9 / C2[2]` at r22's camera).
  - The retreating Union boxes ride on it and two of them overlap (about 26 s).
- **Fix.**
  - Halve the width (`width: 4.5 / CH4[2]`).
  - End the arrow on screen, before Centreville, so its head shows.
  - Space u0/u3/u4 at least one box-width apart.

### N8. 8.6 s: the landing frame is still empty (left over from D3)
- **Fix.**
  - Start Jackson's column already on the landed framing at SW+1.4 (two boxes in view, no trails).
  - Carve "Manassas" at the landing (it is already spoken at "to Manassas") rather than at about 11 s.

### N9. Minor, 25.2-25.4 s: dark smudges in the haze
- **What.** Two dark purple-brown smudges sit in the volley haze and on the field near (1590,860) and (1700,960) in the crop. They are likely the `BW.hit` marks, which r22 shows as small dark marks. At this scale they read as stains.
- **Fix.** `marks: 1`, or none on the second hit.

## Hook-d unit layout and readability
- **Good.** Jackson's 5 boxes are all west of the grade, with the banner over the centre. The waves halt about 140 screen px off the grade, and the hidden wing is dimmed south-west with the "?" banner.
- **Problem.** At about 39-42 s the field holds 9 red boxes plus the reserve. They are scattered and read as clutter.
- **Fix.** Fade wave 1 out after its recoil (or recoil it off frame) before wave 2 arrives.

## Backlog (owner): would touch the lock, not to be applied
- **Hit flash on a blue box.** `BW.hit` flashes every box pinkish-white (about RGB 220/200/215) for 2-3 frames (31.37 s and 35.93 s on Confederate boxes). On a blue box it reads for an instant as a red/Union tint. A side-tinted flash (pale blue for blue boxes) would be an engine change.
- **One smoke preset per scene.** This is what forces the cannon beat to be short. If the owner allows a cannon plus musket mix in one scene, the cannon could live in hook-d and the cut problem would disappear.
