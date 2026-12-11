# Stuart #25 FULL FILM r2: Critic A (look and drift vs r22, realism, "cool")

Film v2: `stuart/build/stuart.mp4` (12:51). Method: 720p contact sheets every 2 s (`/tmp/claude-0/critA_r2/sheet_01-09.jpg`), plus full-res pulls at every changed beat and every battle beat (`f_*.jpg`, and the grids `hook.jpg`, `m1d.jpg`, `chanc.jpg`, `brandy*.jpg`, `end.jpg`, `misc.jpg`, `mc.jpg`). Compared with `drift_full_r2.jpg` and r22 `golden/`.

## Scores
- **LOOK vs r22: 8.6 / 10** (r1: 7.8).
  - The black-unit defect is gone. The Brandy cloud shadows are now about haze level. Hazel Grove reads as an open clearing. The e2 opening and the plaque are right.
  - Still below r22: the end recap plays over the 1862 Peninsula map. The Fleetwood relief is a pale, rocky blotch rather than r22-style painted relief. The m2f dusk (488-492 s) is a brown speckled jump.
- **REALISM: 8.4 / 10** (r1: 7.6).
  - Fixed: the hill exists, the tag reads H. B. McCLELLAN, the Chancellorsville sides are separated, and the Richmond gap is clear.
  - Remaining: Fleetwood Hill reads as a rock outcrop more than a long N-S ridge. The end recap shows McClellan's 1862 corps under the CHANCELLORSVILLE and BRANDY STATION banners.
- **VERDICT: NO, by a hair.** Look passes 8.5. Realism is 0.1 short.
  - Fixes 1 and 2 are cheap and short, and they clear the target. Spend round 3 on them only.

## Round-1 fix status
| # | r1 item | Status | Evidence |
|---|---|---|---|
| 1 | m1d black units (208-210 s) | **FIXED** | Dark-pixel count in the units: 3-29 from 208.0 to 209.0 s (r1 peak was 2158). The rise after 209.5 s is the dusk grade on tree ink, not on the units. Boxes and banner keep their colour. |
| 2 | THE HILL has no hill | **MOSTLY FIXED** | Painted relief under the ring, label "Fleetwood Hill" held through m3c/m3d, Stuart's units on it. The relief is pale/whitish and blobby (584, 600, 620 s), so it reads as rock rubble, not a ridge. |
| 3 | Heavy Brandy cloud shadows | **FIXED (acceptable)** | 500/518/642 s: soft shading on about a third of the frame, no black-outs. Still a little stronger than r22's haze. |
| 4 | McCLELLAN tag | **FIXED** | "H. B. McCLELLAN" (600 s). |
| 5 | Chancellorsville interleave + Hazel Grove clearing | **FIXED** | Blue XX now south of the red line end with a clear gap (425/432 s). There is a pale open clearing under Hazel Grove, and the guns sit in it (438 s). |
| 6 | End recap map / plaque | **PARTIAL** | The plaque is hidden and the move stamps are now banners. But the recap is still the 1862 Peninsula loop with four red XXX of McClellan's army under the CHANCELLORSVILLE / BRANDY STATION banners (724-735 s). A faint red XXX ghost remains at 721 s. |
| 7 | e2 opening | **FIXED** | The plaque reads 1864 / 11 May, and Sheridan's red column is in by 696.5 s. |
| 8 | Richmond contact | **FIXED** | 26 s: about 2 box widths between the blue XX and the first red XXX. One red XXX still sits close above the city (minor). |
| 9 | LOW items | **OPEN** | Seam landing: 8.6 s is still bare, with the plaque ghost (locked). The e1 labels are still clipped ("Harrisbu...", "Harrist..." 676-690 s). The m2f dusk speckle jump (488-492 s) remains. |

## Remaining fixes, ranked (content only)
1. **End recap units (720.5-736 s, scene `end`)**
   - Fade the four red XXX and the 721 s ghost out before the first banner (by about 726 s).
   - Under CHANCELLORSVILLE / BRANDY STATION keep only the dimmed map, or the gold loop.
   - Short local re-render. **Worth round 3.**
2. **Method recap item 3 (737.5-738.5 s, `end`)**
   - "HOLD THE HILL" holds only about 1 s before the WHICH WAS HIS GREATEST MOVE? card crossfades over it.
   - Hold 3 items for at least 2.0 s before the question fades in.
   - Same scene as fix 1, so it costs nothing extra. **Worth round 3.**
3. **Fleetwood relief (`m3b`-`m3e`, 518-660 s)**
   - Tone down the highlight on the hill (less white, more ochre/green, like the 2e relief).
   - Stretch it N-S into a ridge.
   - Move the "Fleetwood Hill" label so the red boxes at 600/620 s do not sit right under its text.
   - Long re-render (4 scenes). Worth it only if a pod is available.
4. **e1 clipped carved names (676-690 s, `e1`)**
   - Pull the "Harrisburg" anchor about 150 px inward.
   - Keep "Washington" clear of the banners.
5. **m2f dusk ramp (488-492 s, `m2f`)**
   - Cap the dusk at 0.25 so the brown speckle does not jump before m3a.
6. **Seam landing (8.4-8.9 s, `hook-a`)**
   - Fade in the boxes from SW+0.6. Skip this: the seam code is locked and the gain is tiny.

**Recommendation:** run round 3 on `end` only (fixes 1 and 2). That lifts REALISM to about 8.5-8.6 and LOOK to about 8.7. Fixes 3-6 are optional polish and not worth the slow local re-renders.
