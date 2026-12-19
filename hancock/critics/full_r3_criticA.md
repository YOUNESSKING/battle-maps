# Hancock #26 FULL FILM r3: Critic A (look + realism), round 3 (final)

**Film:** `hancock/build/hancock_r3.mp4` (730.4 s).

**Method:**
- Contact sheets at 0.5 fps over the whole film (`/tmp/claude-0/critA_hc_r3/sheet_0..6.jpg`).
- Full-res stills at every r2 beat. Montages: `plaq.png`, `seam.png`, `arch.png`, `arm.jpg`, `m2a.png`, `m2ce.png`, `m3bc.png`, `tags.jpg`, `trails.png`, `m1f.png`, `misc.png`.
- A 1 s tag scan from 512 to 528 s.
- Spot checks of the gate log: flash frame 15897 (`flash.jpg`) and dark frame 8819 (`dark.jpg`).
- The drift sheet `drift_full_r3.jpg`.
- Word timing from `audio/timing.json`. Film time matches voice time to within about a second through 656 s.

## Scores
- **LOOK: 8.5 / 10** (r2 8.1).
  - The ~113 s watch defect is gone.
  - The seam is clean.
  - The card/banner contacts are gone.
  - The archive crops now hold the faces.
  - The m3 retreat rays are gone.
  - What holds it at 8.5: clipped tags in the m3a tail, red march rays in m2a, and the conifer opening of m2a.
- **REALISM: 8.3 / 10** (r2 8.2).
  - The Cemetery Hill ring and label are back on the word, and the volley is visible.
  - The REGRET note is sourced and correctly hedged ("AS REMEMBERED").
  - The known, accepted gaps are unchanged: the Emmitsburg Road hugs the wall, the charge barely advances, and the ridge shading is near-black.
- **VERDICT: SHIP YES-with-fixes.** Nothing left is a blocker. Fixes 1-2 below are cheap single-scene re-renders worth doing if a render slot exists. Otherwise it ships as is.

## r2 fixes: status in r3
| # | r2 item | r3 status | Evidence |
|---|---|---|---|
| N1 | Watch missing and stub date plate showing, m1c-m1f (183-296 s) | **FIXED** | Watch + plaque at 160, 190, 215, 240, 270, 285 and 290 s. Rolls 11:00 MORNING to 5:10 EVENING; no stub plate (`plaq.png`). |
| N2 | PETTIGREW / TRIMBLE clipped by boxes | **PARTLY FIXED** | Clean from 522 s (m3b) on. **Still clipped from ~507 to 521 s** (end of m3a, ~14 s): "PETTIGR…" under a gun box, "TRIMBL" under an infantry box (`tags.jpg`, `f_516.png`). The tags enter in m3a, which got no fix. |
| N3 | Red trails in m3a / m3e / m3f | **FIXED** | 600 and 637-648 s are clean. The red lines at 490/514-516 s and 654-656 s are arrowheaded plan / retreat arrows (intended), not trails. **But:** see new issue R1 (red approach rays in m2a). |
| N4 | m2e order card touching Hancock's banner | **FIXED** | 454 s: a clear gap of about 50 px (`m2ce.png`). |
| N5 | m2a opening conifer map (322-326 s) | **NOT FIXED** (not in the r3 list) | 323 s: spiky conifer stands under "MOVE 2 · THE FIVE MINUTES" (`misc.png`). |
| N6 | Emmitsburg Road at the Angle; charge advance | **NOT DONE (declared, item 22)** | 560 s: the road label still runs along the wall. |
| N7a | Meade's tag touching Hancock's flag (386 s) | **FIXED** | 386 s: Meade sits clearly below. |
| N7b | Blue box over the left end of Hancock's name tag (376-386 s) | **NOT FIXED** | 376, 382 and 386 s: a box covers the "W" of WINFIELD. |
| N7c | Grey parallelogram markers in the salient (412 s) | **NOT FIXED** | Still unexplained. |
| N7d | Banner name text wider than its scroll | **NOT DONE (kit, declared)** | |
| r3 | Opening seam (8-10 s): dark box / stray "G" | **FIXED** | 8.6, 9.0, 9.2 and 9.6 s: one plaque, no box, no G. Only the locked ~0.2 s "July 1863" ghost at 9.2 s remains. |
| r3 | Archive face crops | **FIXED** | Hancock at 86 s: full face, eyes in the upper third. Armistead at 98-106 s and 617-623 s: face centred, with only a slight forehead trim late in the push. |
| r3 | m3e Armistead message note | **FIXED** | "ARMISTEAD'S MESSAGE · AS REMEMBERED / a grievous injury, which he would always regret" at ~628-631 s, on the spoken words, and out before "died two days later". |
| r3 | m2a Cemetery Hill ring + label; volley not hidden | **FIXED** | 334 s: ring on the hill and volley puffs visible before the photo (334.5-340 s). 342 s: ring plus the carved label "Cemetery Hill". |
| r3 | m2c Meade banner moved | **FIXED** | See N7a. |
| Gate | Dark frames / flash-sync fails | **Confirmed false positives** | 8819 (294 s) is the method-card fade-in panel. 15897 shows a real muzzle flash on a red gun box: camera-pan detection noise. |

## New issues (r3)
### R1. MEDIUM (look): red approach rays in m2a (~328-334 s)
- **What.** Long, thin, straight red lines run from the frame edge into each red corps box north and west of Gettysburg: 4 rays at 332 s, and 5 at 334 s (`m2a.png`).
- **Why it matters.** This is the same "debug path" read that r2 N3 flagged in m3. The m3 fix wasn't carried over to m2a, which was re-rendered this round anyway.
- **Fix.** Trails off or faded within 1 s, as in m3a / m3f. One m2a re-render.

### R2. LOW (realism): the clock says 5:10 EVENING on "That night" (m1f, ~281-296 s)
- **What.** The plaque stays on 5:10 in the evening through "That night, the Confederates abandoned the whole Williamsburg line" and "Hancock the Superb".
- **Fix.** Optional: roll the clock to NIGHT, or hide it on "That night". m1f re-render, or leave it.

### R3. LOW (look): Pickett's banner cut by the bottom edge (~535 s, m3b)
- **What.** The portrait is half off-frame for a moment during the camera move.
- **Fix.** Cosmetic. Leave it unless m3b is re-rendered anyway.

## Phone-size read (640x360)
- The watch plaque, the cards (262 MEN, A MILE OF OPEN GROUND, 150 GUNS) and the method card all read.
- The red name tags read once they are unclipped.
- The banner name scrolls ("WINFIELD SCOTT HANCOCK") are illegible at phone size. This is a kit limitation, as in r2.

## Top remaining fixes, ranked by gain per effort
1. **m3a tag clip (N2 residual).** Apply the m3b tag offset / z-order to m3a; one scene re-render. LOOK +0.1. About 14 s of a visibly broken name at the start of move 3.
2. **m2a red approach rays (R1).** Trails off; one m2a re-render. LOOK +0.1. Can be batched with fix 3.
3. **m2a conifer opening (N5).** Bake the approach frames from the gettys canopy layer, in the same m2a re-render. LOOK +0.05, REALISM +0.05.
4. **Box over Hancock's name tag at 376-386 s (N7b)** plus the grey markers at 412 s (N7c). Nudge the boxes in m2c / m2d. LOOK +0.05.
5. **"That night" clock (R2).** m1f re-render. REALISM +0.03.
6. *(Declared out of scope; listed for the record.)* The Emmitsburg Road west of the Angle, a 300 px charge advance in m3c, and lighter ridge shading. REALISM +0.3. High effort.

If only one render slot is available, re-render m2a (fixes 2 + 3) and m3a (fix 1) together, then re-assemble. That takes LOOK to about 8.7.
