# Full film round 3 (final), critic A: look vs r22 + realism

**Film:** `build/littlebighorn.mp4` (1684.9 s, built 20 Dec 13:17).

**Method:**
- Contact sheets from the 720p copy at every r2 defect time and across every scene changed since r2: k6b, the hatch scenes (c3, k3c, k4a-d, k6a, p2), k1c, k3c, c5, k8a, k7c, and archive blocks 20, 22, 46, 48, 52 and p-1.
- Full-res crops at 952, 1055, 1122 and 1268 s.
- Scene start times come from `build/seg`.

**Drift sheet:** r22 golden stills (top row) against film frames at 14, 220, 822, 935, 1290 and 1455 s (bottom row). It is in the scratchpad (`drift_r3.jpg`). The plaque, THE ARMIES key, box style, banners, vignette, light, smoke and the green ground all match r22. I see no new drift. The 1877 winter scene (935 s) uses the snow palette on purpose.

**Gate:** `check_look_lock.py --mp4 --film` printed **LOOK LOCK OK (v2: r22)**, but its render checks say **MP4 FAIL: 982 dark (compositor) frames**. I re-ran the same detector at low resolution to list the windows: 170.6-177.3 s, 794.4 s (1 frame), 1010.6-1021.3 s and 1077.1-1092.3 s.
- I looked at every window. Each is the intentional warm-charcoal "CRAZY HORSE / NO PHOTOGRAPH OF HIM EXISTS" card. Its background happens to be the exact detector colour (26,20,16). At 794.4 s it is the black CHAPTER 5 card.
- None of them is Chrome checkerboarding, so this is a **false positive. Do not re-render.**
- To make the gate pass, lift the card background a few levels (for example to (30,24,19)), or whitelist those windows. Flash sync was not checked (no `--shots`).
- Side note: the same Crazy Horse card is used 3 times (171, 1011 and 1077 s; the third has dates and "burial place unknown"). That is acceptable, but the second could be a Camp Robinson image instead.

## Scores
- **LOOK: 8.7 / 10** (r2: 8.3).
  - Better: the Camp Robinson buildings are now neutral brown timber. The hatch now reads red, not rust. The police marks are blue, and HOSTILE sits on clear ground. Reno Hill has a push, and the monuments scene has camera moves and beats.
  - Still costs points: p2 is near-static (1590-1640 s), the c1 tipi rows (known), and the locked seam ghost (known).
- **REALISM: 8.6 / 10** (r2: 8.2).
  - Better: Sitting Bull's camp is now north of the Medicine Line. The Walsh block uses the skulls once, then the lodges, then Notman. The 1876 editorial is now an attributed quote card instead of a borrowed headline.
  - Still costs points: the second Buffalo Bill entry still crops off both heads, and Tom Custer is headless again in the second 1864 entry.

## Verdict: **SHIP YES-with-fixes**
Nothing blocks release. Fixes 1-2 are archive.json focus values: a re-cut of two archive blocks, with no map render.

## Did the r2 fixes land?
| # | r2 fix | Status |
|---|---|---|
| 1 | Camp Robinson red buildings | **LANDED.** Brown timber with light ridge lines (1045-1077 s). They read as buildings, not unit boxes. |
| 2 | Buffalo Bill torsos (ch7-5) | **NOT LANDED.** At 1250.0-1254.0 s the second entry is still torsos and hands. The heads are cut off at the top for about 4 s; faces show only from 1255 s on. |
| 3 | George and Elizabeth Custer 1864, head cut off | **HALF.** The first entry (1382-1386 s) shows all three faces. In the second entry (1387-1390.5 s) the standing Tom Custer's head is off the top for about 3.5 s. |
| 4 | Walsh block: one skull photo cut four times | **LANDED.** One skull shot (about 1176-1189 s), then the Lakota lodges (1190 s), then Notman (1196 s). There is still no Walsh portrait (known, Commons throttled). |
| 5 | Hatch colour | **LANDED.** The hatch reads red with a red boundary at 40, 578, 606, 614 and 758 s. At 662 s (the 1874 Black Hills overlay) it is still slightly orange over the brown hills, but acceptable. |
| 6 | Seam "1876" ghost (about 9.4 s) | Known, locked, not changed. |
| 7 | Tipi drill rows | Known, not changed. |
| 8 | Near-static holds | **MOSTLY.** Reno Hill 270-300 s has a slow push. The monuments (1480-1535 s) move, with markers and the 1991 seal. p2 (1590-1640 s) is still near-static: one small red box creeps in the top-right corner. |
| 9 | Boxes straddling the Medicine Line (k7a) | **LANDED.** The boxes now sit north of the dashed line (1122 s). The SITTING BULL tag still touches the line (fine). |
| 10 | Lame Deer tag covered (952 s) | **NOT LANDED.** A red box and the tipi marks sit on top of the faded LAME DEER tag. |
| 11 | AMERICAN HORSE tag jitter (820.8 s) | Looks steady in the samples. A red box still touches it (minor). |
| 12 | HOSTILE stamp on boxes (695 s) | **LANDED** (clear ground). |
| 13 | Police marks grey (1268 s) | **LANDED** (blue). |

**Other changes since r2, checked:**
- The masthead-only *Bismarck Weekly Tribune* crop (460-473 s) is clean and correctly labelled. It is a thin strip in a lot of black for 13 s, using the same image twice.
- The "greatest slaughter" quote card (525 s) is attributed "A NEWSPAPER EDITORIAL · JULY 1876". Good.
- The p-1 headline lands after the treaty pan (1546 s). Good.
- The k1c columns and banners are clean (128-150 s).
- c5 has a focus ring, then the gold title (80-88 s). Good.

## Remaining fixes (most important first)
1. **1250-1254 s, archive block 48 (ch7-5), second Buffalo Bill entry: both heads are cut off for about 4 s.** Set focus and `start` to [0.5, 0.2] and use a "right" or "left" move instead of "in", or delete the entry and give its time to the first shot (1248-1249 s frames are perfect).
2. **1387-1390.5 s, archive block 52 (ch8-3), second 1864 entry: Tom Custer's head is off the top of the frame.** Set focus and `start` to [0.5, 0.12] with a gentle move, or reuse the first entry's framing.
3. **About 952 s, k5e, Lame Deer: a red box and the tipis cover the LAME DEER tag.** Offset the tag about 40 px below the tipi cluster.
4. **1590-1640 s, p2: about 50 s on one static map with cards only.** Add a slow push toward the Black Hills, or a pulse on the blue hatch per date. Either move the lone red corner box toward the hills, or drop it, since it reads as stray.

**Polish:**
- The masthead strip (460-473 s): use it once (6.5 s), or add a small push so 13 s on a thin strip in black does not drag.
- The 662 s hatch: a little more red.
- The known items stay as they are: the seam ghost, the tipi rows, the lack of roads, the missing Walsh photo.
