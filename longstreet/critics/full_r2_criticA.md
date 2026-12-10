# Full film, round 2, critic A: the look against r22, realism and "cool"

Film: `longstreet/build/longstreet.mp4` (667.9 s, 1080p30; 16 s clean end tail after 651.9 s). Reference: r22 + `research/look_lock_stylew/golden/`.
Frames: every 2 s (12 contact sheets) plus full-res pulls at every round-1 fix, in `/tmp/claude-0/criticA_r2/`.
**Drift sheet:** `longstreet/build/drift_full_r2.jpg` (the same 24 ids and frame numbers as round 1, so the two sheets compare row for row).

## Scores
- **(1) LOOK MATCH vs r22: 8.3 / 10** (round 1: 7.5). The locked blocks still match r22: the dive, the seam, the fireball and cloud, the HUD,
  the gold title and the ledger. Smoke is now r22-sized: at br +0.5 s there are three thin streaks about one box deep, about 1.0-1.3x
  `volley_0s5`. m2c is back on the green grade for the ledger and the recap. What is left is the woods-style change between the hook and
  move 1 (item 7, deferred), and banner plates that are small at wide scale (locked kit size).
- **(2) REALISM + COOL: 8.4 / 10** (round 1: 7). The broken archive shot is gone and Fredericksburg has the right date. The Chickamauga
  column now reads as a hammer (2 wide x 4 deep). Porter's pursuit is shown as a unit marching. The Wilderness flank march now plays as action.

## Round-1 fixes: status
| # | Fix | Status | Evidence |
|---|---|---|---|
| 1 | m3-6 portrait | **FIXED** | 10:06-10:10: the face stays centred through the whole push-in; no blank paper |
| 2 | br plaque + card | **FIXED** | 3:34-3:36 shows "1862" only, 13 December from 3:38; "~14 ASSAULTS" now sits under the town label (at 3:48 it still brushes "-ksburg" for a moment: negligible) |
| 3 | m3c flank march / m3b2 press | **FIXED, mostly** | the Union line shifts under the card; the march along the cut from about 8:54 with the B reveal at 8:52. 8:36-8:52 is still a quiet 16 s (small Union shuffles only), see R2 |
| 4 | m2c dusk | **FIXED** | 6:28-7:01 on the green grade, ledger readable; the wide recap uses the ink-woods tier on green, not sand-brown |
| 5 | Washington arrow | **FIXED** | 25.8 / 26.4 s: a thin red arrow with its head on screen before Centreville |
| 6 | smoke counts | **FIXED** | br 6588 / 6633 about r22's band; m1a, m1c and m3c look the same at +0.5 s |
| 7 | woods style (hook vs move 1) | NOT DONE (accepted: needs a re-bake of `manassas`) | 0:44 vs 1:36 |
| 8 | landing | **FIXED** | 8.6 s: two blue Jackson boxes on the landed framing |
| 9 | m2b column | **FIXED** | 5:32-5:56: 2 wide x 4 deep, head toward Brotherton |
| 10 | m1b pursuit | **FIXED** | 2:26-2:28: a red box marches along a short arrow |
| 11 | banner plates | NOT DONE (locked kit size) | accepted |
| 12 | Groveton | **FIXED** | 182.3 s: the label sits clear, east of the banner |
| 13 | ASSAULTS card over the label | FIXED (see 2) | |

No regressions found in the critic-B fixes I saw: the m1c and m2a nights fade without a black snap; the m3a "~120,000 vs ~65,000" card
holds and the Grant pulse is there; the "WOUNDED / THROAT AND SHOULDER" stamp is in m3d; the end tail is clean.

## Remaining fixes (ranked; all content-only, none blocking)
- **R1. 4:12-4:14 (Gettysburg archive, `archive.json` shot `arch_getty_ridge.jpg`):** a photo of a white farmhouse among trees is labelled
  "PICKETT'S CHARGE · 3 JULY 1863". Viewers will read the house as the charge. Fix: relabel it to what the photo shows (for example
  "CEMETERY RIDGE · GETTYSBURG 1863", or the house's name if the source names it). Keep the label on its word.
- **R2. 8:36-8:52 (m3c):** still about 16 s with only small Union shuffles before the B reveal. Fix: start the first leg of the flank
  brigades' march (`B.move`, out of the woods toward the cut) at about 8:44 instead of after the reveal, or push the camera in slowly
  (one `_camH` key) on the Plank Road front through this stretch.
- **R3. 8.6 s landing:** the boxes are there now, but no place name. Carve "Manassas" (or "Unfinished Railroad") at the landing, as in r22's
  "Nelson's Ferry". Small.
- **R4 (deferred, owner backlog). Item 7:** re-bake the `manassas` woods in the `nva` ink-cluster style next time move 1 is re-rendered.
  This is worth +0.3 on LOOK.
- **R5 (locked, backlog). Item 11:** banner plates at wide scale. Only reachable by camera framing, not by plate size.

## Target for 8.5+
- **LOOK:** R4 (one woods style per place) lifts LOOK to about 8.6. Everything else already matches r22.
- **REALISM + COOL:** R1 and R2 lift it to about 8.6.

## Verdict: YES, ship
There are no broken shots, no wrong dates, and no lock drift. The locked blocks match r22 on the drift sheet. R1 is a one-line label edit
and worth doing before upload if an archive re-assembly is cheap. R2-R5 are polish.
