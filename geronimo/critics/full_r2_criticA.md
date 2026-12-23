# Full film round 2, critic A: look vs r22 + realism (Battle 29, Geronimo)

**Film:** `geronimo/build/geronimo.mp4` (1608.1 s = 26:48, 1080p, built 23 Dec 07:05).

**Note on the proxy:** `geronimo-720p.mp4` was being rewritten while I worked (28 MB at 07:25, with NAL errors), so every frame below comes from the 1080p master.

**Method:**
- **Contact sheets:** a frame every 4 s across the whole film (402 frames, 14 sheets).
- **Full-res frames:** about 85 of them. They cover every chapter card, the archive shots, the end screen, and every r1 timestamp after the retime shift (new = old − 14.4 s in the cold open and ch1, then −0.9 s more per chapter).
- **Frame-by-frame checks:**
  - the seam at 9.9-10.8 s;
  - the old black-flash spot at 299.0-301.4 s, at 10 fps.
- **Drift sheet:** `geronimo/build/drift_full_r2.jpg`.
  - Top row, r22 golden: dive_1s0, dive_6s6, seam_8s6, volley_0s5, plaque_key_day, ledger, focus_circle, gold_title.
  - Bottom row, ours: 3.0, 8.0, 10.5, 31.2, 200, 468, 1220 and 96 s.

**Gate:** `check_look_lock.py --mp4 … --shots build/full_shots.json --film` printed **LOOK LOCK OK (v2: r22)**. The MP4 render pass finished after this report was handed over and **passed**:
- dark-frame detector: 0 of 48,243 frames;
- flash sync: 11 of 11 shot frames have their flash on the frame;
- render checks: PASS.

## Drift vs r22
**These match r22:**
- the cloud dive and cloud entry;
- the pins and boxes;
- the plaque, with the two-line day form (`1885 / 17 May`) as in plaque_key_day;
- THE ARMIES key, with the grey third row;
- the banners on poles, the ledger card (468 s is a near-copy of r22's ledger), the focus ring, the vignette and the afternoon light;
- the gold title treatment.

**This is the drift:**
- **(a) Map density.** r22 carries roads, painted towns and carved names in almost every frame. Our `border` scenes (5:45-11:00) and the `sill` closes (20:00-24:00) are still mostly plain green relief with boxes. This is unchanged from r1.
- **(b) A new generic red block arrow at 0:48-0:55.** It is a fat, solid, PowerPoint-style arrow. That is not r22 grammar, where movement is an ink trace or a moving box.
- **(c) Soft up-scaled frames on the `sill` night close.** These are also unchanged.

None of this breaks the lock.

## Scores
- **LOOK: 8.1 / 10** (r1 7.8).
  - Better since r1:
    - the rail is smooth tangents now;
    - the black flash is gone;
    - the border highlight is placed right;
    - the two ABOUT 110 SENT cards are merged;
    - the Fort Apache tag sits fully in frame;
    - c5 now shows units in the evening light;
    - the open-loop line has its own dark A PROMISE card.
  - Still costs points:
    - the density gap;
    - the soft `sill` night close;
    - the new block arrow;
    - edge crops;
    - a frozen 17 s end screen.
- **REALISM: 7.8 / 10** (r1 7.0).
  - Fixed since r1:
    - no SP rail in the 1820s-1877 scenes;
    - Pensacola: the pass is open and the guard box is on Santa Rosa Island with the men;
    - Washington: the 100 km street parade is gone, replaced by a ring plus the chiefs card;
    - the PROCLAIMED seal is on the reservation ring;
    - the Daklugie label now sits on the right 1906 family photo;
    - the Buffalo 1901 crop is fixed.
  - Still pulls it down:
    - a "Fort Sill, Oklahoma" label drawn inside the apacheria map (NM / West Texas);
    - the 1854 Gadsden border still drawn under the "1820s" and "MARCH 1851" plaques;
    - prisoner dots in the Atlantic at St. Augustine.

## Verdict: **SHIP YES-with-fixes**
- The bar from #27 r2 (8.3/8.2) is close.
- **Fixes 1-3 are realism errors a history audience will catch.** Each is a small scene edit plus a re-render of one scene: p-1, ch1-1/1-2 and ch5-3.
- **Fixes 4-8 are polish.**

## r1 checklist
| r1 # | Item | Status |
|---|---|---|
| A1 | SP rail and Gadsden border before 1880 | **PARTLY.** The rail is gone from the 1820s / 1835 / 1851 / 1870s / 1877 frames (112, 124, 160, 175 s). The dashed Gadsden border is still drawn under "1820s" (112 s) and "MARCH 1851" (124-135 s). |
| A2 | Washington parade at street scale | **MOSTLY.** The street line and the dot procession are gone (1288-1302 s). What is left: the carved name "Pennsylvania Avenue · Washington", a street name at continental scale, and the town drawn on the bay shore. |
| A3 | Fort Sill label inside NM; seal off the ring | **Seal FIXED** (1536 s). **Label NOT FIXED.** It now reads "Fort Sill, Oklahoma", but it is still drawn inside the apacheria map, with 3 red dots (1540 s, top right; 1576 s at the wide pull-back). Fort Sill is ~600 km east of this frame's edge. |
| A4 | Invisible 3,000-mile route | **RESOLVED** by the retime (the line was cut from c-2). |
| A5 | Fort Apache arrow reads as a second railway | **PARTLY.** The old arrow is gone. c3 now shows a TRAIN mark on the smoothed rail (48 s), then a fat solid red arrow ("ALMOST EVERY CHIRICAHUA") that floats above the rail and ends mid-map (48-55 s). See fix 4. |
| A6 | Zigzag rail | **FIXED** (48, 760 s): long smooth tangents. Crook's banner is off the rail at 232-245 s. |
| A7 | Buffalo crop; Daklugie label | **FIXED.** Buffalo 1901 (1228 s) has the face framed. The 1404 s shot is "ASA DAKLUGIE, HIS WIFE AND CHILDREN · 1906" on `arch_daklugie_family_1906.jpg`. |
| A8 | Pensacola pass shut; guard inland | **FIXED** (860, 880 s). |
| A9a | c5 soft and empty | **FIXED.** At 92 s there are units on Skeleton Canyon in the evening light, and the plaque reads "SEPT. 1886" with its stop. |
| A9b | `sill` night close soft and empty | **NOT FIXED** (1366-1388 s). One blue box and one red box on a blurred base, with no Fort Sill or Lawton name. |
| A10 | Two lower cards cross-dissolving | **FIXED** (1000 s): one card, "ABOUT 110 SENT / SOME MARRIED". |
| A11 | Tag collisions | **PARTLY.** The FORT APACHE, FARTHER NORTH tag is in frame with an ↑ pointer (490, 596 s), and the Lawton tags are clear (627 s). **New:** boxes are cut by the bottom edge at 488-492 s, and the Miles banner head is cut by the top edge at 627 s. |
| A12 | Wide-map density gap | **NOT FIXED.** The border scenes 345-660 s still carry almost no carved names. Only Fort Huachuca, Fronteras, Skeleton Canyon, the Peloncillo Mountains and Bowie Station appear, each briefly. |
| A13 | Quote cards held as in/out pairs | **NOT CHANGED.** Examples: 576-590 s (Gatewood terms, ~12 s), 800-812 s (Drum), 1316-1326 s. This is critic B's call. |
| A14 | Plaque chronology jumps | Kept. Each roll lands on its date: accepted. |
| B1 | Misplaced yellow border line | **FIXED.** At 404 s the gold stepped line sits under the heliograph chain, with the units north and the band south. |
| B2 | Black unit flash at the ch1-6 start | **FIXED.** The 299-301.4 s strip at 10 fps is clean, with a hard cut from the quote card to the map. |
| B7 | Open-loop line without a picture | **FIXED.** The dark A PROMISE · SKELETON CANYON · SEPTEMBER 1886 card shows at 80-86 s. |
| B11 | THE ARMIES italic sub-lines tiny | **NOT FIXED** ("Gatewood + Lawton's column", "the band", "the guards" at about 11 px). |
| B14 | End screen frozen | **NOT FIXED.** 1592-1608 s are pixel-identical. |
| Seam | Doubled plaque | **Same as r1, accepted** (the ghost shows at 10.2 s only, inside the known locked artifact). |

## Fixes (most important first)
1. **About 1536-1580 s (p-1 / p-2, apacheria): "Fort Sill, Oklahoma" and 3 red dots are drawn inside the map.** The spot is in New Mexico or West Texas, and Oklahoma is far off the frame.
   - Make it an edge pointer instead: "→ FORT SILL, OKLAHOMA" pinned to the right frame edge, with the red trace entering from that edge.
   - Or drop the label and keep only the trace from the edge.
   - It shows again at 1576 s in the wide pull-back.
2. **112 s ("1820s") and 120-140 s ("MARCH 1851"), ch1-1, apacheria: the 1854 Gadsden dashed border is drawn.**
   - Fade the dashed border out of those two plaques, and bring it in on 1877 (or on 1870s).
   - Or draw the 1848 line along the Gila (the carved "Gila" is already on the map at 112 s).
3. **About 906-916 s (ch5-3, usa close on Florida): the "room for about 150" dot grid at St. Augustine sits in the Atlantic.** About 6 of the 10 red dots and the box are east of the coast.
   - Shift the box and dots west onto land at the painted Fort Marion town.
   - Or scale the grid down so it sits on the town.
4. **48-55 s (c3): replace the fat solid red block arrow ("ALMOST EVERY CHIRICAHUA") with r22 grammar.**
   - Use an ink trace along the smoothed rail, east off the right map edge, behind the TRAIN mark.
   - Keep the tag on the trace.
   - The arrow is the only off-style element added this round, and it floats above the rail.
5. **1366-1400 s (ch8-1, `sill` night): soft and nearly empty.**
   - Pull back to native scale.
   - Keep the carved Fort Sill and Lawton names and the villages in frame.
   - The single red mark rides from Lawton. Keep it visible with the creek.
6. **Edge crops.**
   - 488-492 s (ch2-5): two blue boxes are cut by the bottom edge. Raise them about 60 px or pan the camera down.
   - About 627 s (ch3-5): the Miles banner head is cut by the top edge. Offset it about 70 px down.
   - About 1590 s (end card): the red Akela Flats tract sits on the "B" of "NEXT: AFTER THE LITTLE BIGHORN". Move the line about 40 px up or down.
   - 928 s (archive, Kayitah and Martine): the handwritten names on the print are cut in half by the top of the frame. Move the focus up so they show whole, or crop below them.
7. **About 622 s (ch3-4): "the American side" floats as a carved phrase over empty ground with no border line under it.** Show the gold border highlight there as at 404 s, or drop the phrase.
8. **Polish.**
   - (a) The wide `border` scenes (345-660 s) are still sparse vs r22. Add the carved period names the script uses (Fronteras, Bavispe, Fort Bowie, the Sierra Madre) as standing names, and one trail.
   - (b) The THE ARMIES italic sub-lines are about 11 px. Drop them or set them ≥ 18 px.
   - (c) The 17 s end screen is dead still. Add the slow drift or the cloud layer.
   - (d) The "MARCH 1851" plaque text touches the plaque's right border (124 s). Use "MAR. 1851" to match AUG. / SEPT. / OCT.

## Already right (keep)
- The dive, the cloud entry and the landing.
- The c2 carbine fight is the only gunfire in the film.
- The grey MEXICAN TROOPS with the third key row, everywhere they appear.
- The heliograph chain stops at the gold border.
- All 8 chapter cards read cleanly on the map (103, 340, 524, 657, 824, 980, 1172, 1366 s).
- The dark cards: A PROMISE, LOZEN, NEVER PROVED, "GERONIMO!".
- The archive is well framed and correctly labelled throughout:
  - the Fly 1886 set, Naiche 1898 and the Nueces train;
  - Carlisle arrival and four months later;
  - Walter Reed (labelled as a later photograph);
  - the Roosevelt 1905 portrait, the Curtis parade and the Ardmoreite page;
  - the grave (2020) and the paratroopers.
- The Washington beat now reads at map scale.
- The Pensacola geography is right.
