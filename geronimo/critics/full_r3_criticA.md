# Full film round 3 (final), critic A: look vs r22 + realism (Battle 29, Geronimo)

**Film:** `geronimo/build/geronimo.mp4` (1608.1 s = 26:48, 1080p, built 23 Dec 09:32). The timing is unchanged since r2, so r2 timestamps carry over 1:1.

**Method:**
- **Contact sheets:** a frame every 4 s across the whole film (402 frames, 9 sheets).
- **Full-res frames:** about 45 of them. They cover every r2 fix spot, all 8 chapter cards, the archive (Kayitah and Martine), the `sill` close, p-1 / p-2 and the end screen (1592 s vs 1607.5 s).
- **Top-strip sequence:** 624-631 s, to check the Miles banner crop.
- **Drift sheet:** `geronimo/build/drift_full_r3.jpg`.
  - Top row, r22 golden: dive_1s0, dive_6s6, seam_8s6, volley_0s5, plaque_key_day, ledger, focus_circle, gold_title.
  - Bottom row, ours: 3.0, 8.0, 10.2, 33.4, 200, 468, 1220 and 96 s.

**Gate**, `check_look_lock.py --mp4 … --shots build/full_shots.json --film`, run on this master:
- **LOOK LOCK OK (v2: r22)**;
- dark-frame detector: 0 of 48,243 frames;
- flash sync: 10 of 10 shot frames with their flash on the frame;
- render checks: PASS, exit 0.

## Drift vs r22
**These match r22:**
- the cloud dive (0-10 s);
- the seam;
- the c2 carbine flash and smoke (33.4 s);
- the plaque, with the two-line day form (`1885 / 17 May`);
- THE ARMIES key, with the grey third row;
- the banners on poles;
- the ledger card (468 s, LAWTON'S COLUMN, a near-copy of r22's ledger);
- the focus ring (1220 s);
- the gold title (96 s);
- the vignette and the warm afternoon light.

**The r2 drift items:**
- **(b) The block arrow is gone.** c3 now uses a thin dark ink trace from the north edge, down to the rail and east along it, which is r22 grammar.
- **(c) The `sill` night close is now at native scale and sharp,** with the carved *Fort Sill* name and the villages in frame.
- **(a) The density gap is still there.** The `border` scenes (5:45-11:00) remain mostly plain relief with boxes; r22 has roads, towns and names in nearly every frame. This is the one drift left. It is lock-compliant and does not block.

## Scores
- **LOOK: 8.5 / 10** (r1 7.8 → r2 8.1).
  - Better since r2:
    - the off-style arrow is replaced;
    - the soft close is fixed;
    - the end screen now moves (a slow push-in: mean pixel diff of 7.3 between 1592 and 1607.5 s; r2 was pixel-identical);
    - the edge crops are fixed;
    - the plaque reads MAR. 1851.
  - Still costs points:
    - the density gap in the border scenes;
    - THE ARMIES italic sub-lines (about 11 px), still in the border, Florida and `sill` scenes;
    - the Fort Apache dot cluster riding the top frame edge at about 596-600 s.
- **REALISM: 8.6 / 10** (r1 7.0 → r2 7.8).
  - All three r2 realism must-fixes landed:
    - the 1854 border is absent under 1820s, 1835 and MAR. 1851, and appears from 1877 on (112 / 126 / 147 / 172 s);
    - Fort Sill is now an edge pointer, FORT SILL, OKLAHOMA → in a gold ring at the right frame edge, with no label or dots inside New Mexico (1540, 1576 s);
    - the St. Augustine "room for about 150" grid sits on land at the Fort Marion town (912 s).
  - Geography is otherwise true:
    - Pensacola, with Fort Pickens on Santa Rosa Island;
    - the gold border step under "the American side";
    - the Fort Sill Apache Reservation shown near Deming, NM (correct);
    - Cochise Stronghold in 2026.
  - The archive is correctly labelled and framed.

## Verdict: **SHIP YES**
- This is at the #27 bar (8.7 / 8.6): look is 0.2 below it, realism matches it.
- No must-fixes remain. The items below are nice-to-have polish, not blockers.

## r2 checklist
| r2 # | Item | Status |
|---|---|---|
| 1 | "Fort Sill, Oklahoma" label and dots inside the apacheria map (1536-1580 s) | **FIXED.** Edge pointer FORT SILL, OKLAHOMA → at the right edge (1540, 1576 s), with no map label or dots. |
| 2 | 1854 Gadsden border under 1820s / MAR. 1851 | **FIXED.** No line at 112, 126 or 147 s. A thin dashed overlay comes in from 1877 (172 s) and is on the p-scenes. |
| 3 | St. Augustine dot grid in the Atlantic (906-916 s) | **FIXED.** The grid and box sit on the peninsula at the Fort Marion town. The right column is close to the shore but on land. |
| 4 | Fat red block arrow at 48-55 s | **FIXED.** A thin ink trace (north edge → rail → east), with the TRAIN mark and the ALMOST EVERY CHIRICAHUA / NEVER JOINED THE BREAKOUT tags beside it. |
| 5 | `sill` night close soft and empty (1366-1400 s) | **FIXED (mostly).** Native scale and sharp: the carved Fort Sill name, the village dots, the creek, and the blue and red marks. Lawton is not carved, but it is not needed. |
| 6a | Boxes cut by the bottom edge at 488-492 s | **FIXED.** The boxes leave while the camera is north, and come back on "find Geronimo". |
| 6b | Miles banner head cut at about 627 s | **FIXED.** The banner sits fully in frame at 624-626 s. At 627-628 s it leaves the top edge only because the camera is panning south. |
| 6c | End-card line on the tract (about 1590 s) | **FIXED.** NEXT: AFTER THE LITTLE BIGHORN sits well above the red tract. |
| 6d | Kayitah and Martine names cut (928 s) | **FIXED.** The crop now sits below the handwriting; faces and label are clean. |
| 7 | "the American side" floating (622 s) | **FIXED.** The gold stepped border glows under the phrase. |
| 8a | Sparse border scenes | **NOT FIXED** (nice-to-have; see N1). |
| 8b | THE ARMIES italic sub-lines about 11 px | **NOT FIXED** (N2). |
| 8c | Frozen end screen | **FIXED.** A slow push-in. |
| 8d | MARCH 1851 touching the plaque edge | **FIXED.** Now MAR. 1851. |
| Seam | Doubled plaque at 10.2 s | Same as before: a faint ghost "1886" inside the known locked seam artifact. **Accepted.** |

## Remaining items
**Must-fix:** none.

**Nice-to-have**, in order:
1. **N1, about 5:45-11:00 (k2*/k3* border scenes):** add standing carved names on their words (Fronteras, Bavispe, Fort Bowie, the Sierra Madre) and one faint trail, to close the density gap vs r22.
2. **N2, THE ARMIES sub-lines:** either drop the italic second lines or set them at 18 px or more. Examples:
   - "Gatewood + Lawton's column" and "the band" (596-640 s);
   - "the post", "the prisoners' villages" and "the Fort Sill garrison" (1346-1390 s).
3. **N3, about 596-600 s (k3a/k3b):** the FORT APACHE, FARTHER NORTH dot cluster sits on the top frame edge. Drop it about 40 px or pan up 40 px.
4. **N4, about 1544-1546 s (p-1):** the thin red trace from the Fort Sill edge runs through the carved "FORT SILL APACHE RESERVATION · 2011" text. Bend the trace in below the label, or start it after the label fades.
5. **N5, 732-740 s:** the plaque steps back from SEPT. 1886 to AUG. 1886 for the Cleveland note. This is defensible (it is the date of the note), but a reader may see it as a jump. Optional: keep SEPT. and date the note on its card.

## Already right (keep)
- The dive, cloud entry and landing.
- The c2 carbine fight is the only gunfire.
- The grey MEXICAN TROOPS, with their key row.
- The heliograph chain stops at the gold border.
- All 8 chapter cards read cleanly: 103, 340, 524, 657, 824, 980, 1172 and 1366 s.
- The dark cards: A PROMISE, LOZEN, NEVER PROVED and "GERONIMO!".
- The archive set:
  - the Fly 1886 set, Naiche 1898 and the Nueces train;
  - Carlisle arrival and four months later;
  - Walter Reed (labelled as a later photograph);
  - Buffalo 1901, Roosevelt 1905 and the Curtis parade;
  - the Ardmoreite page, the Daklugie 1906 family and the grave (2020);
  - the paratroopers.
- The Pensacola geography, and the Washington beat at map scale.
