# Full film, round 3 (final), critic A: the look against r22, realism and "cool" (Custer #23)

Film: `custer/build/custer.mp4` (711.7 s, 1080p30). Reference: r22 + `research/look_lock_stylew/golden/`; drift sheet `build/drift_full_r3.jpg`.
Frames: every 2 s (12 contact sheets) plus full-res pulls at every changed beat, in `/tmp/claude-0/criticA_full_r3/`
(`sheet_00..11.jpg`, `hookd.jpg`, `a_91.5.png`, `tb.jpg`, `br.jpg`, `tr.jpg`). Luma trace across the m1a cut (97-101 s).
The gate is taken as given. Not scored: OWNER_DECISIONS 15, 17, 21, 23, the plaque + THE ARMIES HUD, one smoke preset per scene,
the frame-0 fade, the baked gettys woods mix.

## Scores
- **(1) LOOK MATCH vs r22: 8.6 / 10** (r2 8.3, r1 7.8).
  - **Better:**
    - Both capture cards now sit in the lower third: m2c ABOUT 40 GUNS at 7:26-7:34 and m3b ABOUT 25 GUNS · NEARLY 1,000 PRISONERS at
      9:28-9:33. They no longer cover the units.
    - The captured trains roll out along the railway (549-550.5 s) instead of popping.
    - The m1a cut (99.5 s) is clean: luma goes 64 -> 94 with no black frame.
    - The m3c ledger stands alone (10:20-10:24) before the method card. That is r22 pacing.
    - Dive, white-out, seam, gold title, plaques, ledgers and method cards still match the drift sheet.
  - **Still below r22 (small):**
    - **Near-empty openings** (unchanged from r2 polish items 7-8): 2:10-2:16 (one box + Gregg), 8:40-8:43 (nothing, then one blue box),
      10:30-10:35 (village marks only).
    - **Soft archive photo.** The new Custer-only shot (90-98 s) is a crop of an 894 x 670 source shown ~1480 px wide. It is visibly
      soft/JPEG-y next to the 2575 px Brady photo before it. It is acceptable under the film grain.
- **(2) REALISM + COOL: 8.5 / 10** (r2 8.1, r1 7.3).
  - **Hook-d is fixed** (29.5-42 s): the blue carbine line holds on the Hanover Road while the 2 x 4 red column comes down with dust. Contact
    and smoke land at 33.5 s, on "straight at the Union guns". Only then do the flank boxes close on both sides, which matches the
    history (the flank fire into Hampton/Fitz Lee). The highlighted fresh box (36 s), then the "?" banner (40-42 s), sit square in the
    column's path. That is the danger beat the hook needed.
  - **Archive:** the label lands on Custer's face (CUSTER IN NEW YORK · 1864, out-move). No more headless coat.
  - **m2c:** Dusk on "Near dark" (7:10), the bridge X + splinters, the trapped guns and wagons greyed, the 40 guns / 300 wagons line. The
    stampede now reads end to end.
  - **m3b:** the trains drive off, a 3-charge night fight, a clean capture card. Strong.
  - **Weak spot left:** Tom's Brook (5:16-5:23) is better but still not a chase. See issue 1.

## Verdict: ship YES
Both scores meet the 8.5 target. What is left is polish, not a blocker.

## Round-2 items: status
| Item | Status | Evidence |
|---|---|---|
| 1 Hook-d flank timing + "?" in front | **FIXED** | `hookd.jpg`: the line holds at 29.5/31/32.5 s. Contact is at 33.5 s. The flanks close from 34.5 s. The "?" box/banner is in front of the column at 36-42 s. |
| 2 Archive Libbie shot | **FIXED** | 90-98 s: Custer-only crop, out-move, label over his face. Shot 2 (group, 82-88 s) is still labelled "CUSTER IN UNIFORM · BRADY STUDIO, 1864". That is acceptable, and the label is now distinct from shot 3. New nit: the crop is soft (894 px source). |
| 3 Tom's Brook pursuit | **PARTLY** | `tb.jpg`: after the volley (318 s) both lines drift SW together. A blue arrow points at the red boxes, red debris drops, and a THE WOODSTOCK RACES card shows at 322.5 s. But the red boxes stay BESIDE the blue (south of them, same speed, same spacing). There are still only 3 red boxes and they are never ahead or opening the gap, so it reads as two columns marching in parallel, not a rout. |
| 4 m3b capture card over units | **FIXED** | 9:28-9:33: lower third, the park and banner are clear. Same for m2c 7:26-7:34. |
| 5 Trains pop out | **FIXED** | 549.5 s: the trains roll SE along the rail and are off by 550.5 s. |
| 6 m2c watch through dusk | **FIXED** | It reads "Dusk" from 7:10 (430.7 s). |
| 7 Empty openings 8:40 / 10:30 | **OPEN** | 8:40 is empty map, 8:42 has one blue box; 10:30-10:35 has village only. |
| 8 Empty 2:10 open | **OPEN** | 2:10-2:16: two blue boxes + Gregg banner, then the line builds. |
| 9 Arc reads as L | **OPEN (optional)** | 9:10-9:22 is the same L shape. |
| m1a black flash | **FIXED** | No dark frame at 99.5 s. |
| m3c ledger alone | **FIXED** | 10:20-10:24. |

## No regressions found
- The plaques, keys and tail are clean.
- The m2a plaque rolls to 19 October at 5:23 on "Ten days later". That is correct.
- The SUBSCRIBED/SUBSCRIBE CTAs at 5:00-5:04 and 11:32 are intended.

## Remaining issues, ranked (all optional polish)
1. **Tom's Brook, 5:18-5:23 (`scenes-src/m2a.js`, after the volley):**
   - **Fix:** make the red boxes (3-4) rout SW at roughly twice the blue speed, starting AHEAD of (west of) the blue line, not beside it.
     The gap should open, then blue follows with dust.
   - **Why:** this is the one beat where the picture still does not do what the words say ("chased his men so far").
2. **Near-empty openings, 8:40-8:43, 10:30-10:35 and 2:10-2:16:**
   - **Fix:** pre-place the first units 1-2 s earlier.
3. **Soft archive crop, 90-98 s:**
   - **Fix:** if a higher-res scan of LoC 2021630259 exists, use it. Otherwise end the out-move a little wider so the upscale is smaller.
4. **The m2c tail (7:50-7:55) shows APRIL 1865 on the Cedar Creek map, with Cedar units.** It is spoken ("By the spring...") so it is
   correct, but it reads oddly for 5 s before the Move 3 card. Optional: start the cut to the `east` map on "spring".
5. **The 9:10 park reads as an L, not an arc.** Optional.

## What is good (keep)
- **The hook (0-71 s):** this is now the strongest part of the film. The dive, Stuart blocked, the 3,500 card, the column on Cress Ridge,
  the gun, the descent onto a thin line, the "?" in its path, LAST, the name slam and three snap cuts.
- **m1-3 to m1-6:** the fence fight, the Wolverines card, the 3 PM crash and the rout west.
- **m2c:** the sweep, the stream to Strasburg, the bridge break at dusk, the greyed trains, the ledger, the Waud print, the method card.
- **m3b/m3c:** the trains driven off, the night charges on the park, the lower-third capture card, the stage-road block, the white towel,
  the Lee quote, the McLean print, the ledger and then the 3-line method card.
- **End:** 1876 / 25 June, the split, the encirclement, ABOUT 210 KILLED, the Black Hills card, the recap poll, and a clean tail.
