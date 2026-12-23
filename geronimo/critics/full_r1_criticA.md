# Full film round 1, critic A: look vs r22 + realism (Battle 29, Geronimo)

**Film:** `geronimo/build/geronimo.mp4` (1614.3 s = 26:54, 1080p, built 23 Dec 01:01).

**Method:**
- A frame every 5 s across the whole film (323 frames, 17 contact sheets).
- Every chapter card, checked at 1 s around each chapter start (ch2 353 s, ch6 991 s and ch8 1375 s included).
- The dive-to-2D seam, frame by frame from 9.5 to 11.3 s (a crop on the plaque).
- Full-res frames at 17.5, 47, 48.8, 57, 66, 70, 108, 125, 160, 245, 298, 301, 420, 640, 670, 880, 1011, 1236, 1239.5, 1300, 1395, 1409.5, 1414 and 1545 s.
- `archive.json` labels read against their pictures.

**Gate:** `check_look_lock.py --mp4 geronimo/build/geronimo.mp4 --shots build/full_shots.json --film` printed **LOOK LOCK OK (v2: r22)**. In my run it printed no MP4 render lines (dark frames or flash sync), so those two checks are **not verified here**.

**Drift sheet:** `/tmp/claude-0/s/345225976424/scratchpad/fa/drift_full_r1.jpg`. Top row: r22 golden dive_1s0, dive_6s6, seam_8s6, volley_0s5, plaque_key_day and ledger. Bottom row: our frames at 3.1, 8.7, 10.7, 31.4, 420 and 640 s.
- **These match r22:** the clouds and cloud entry, the pin and box style, the plaque, THE ARMIES, the banners on poles, the white bursts and haze, the vignette and the afternoon light.
- **This is the drift:** our wide maps are emptier than r22. r22 carries roads, painted towns and carved names in almost every frame. Our `border` scenes in ch2-ch3 (6:00-11:00) show mostly green relief with rivers, boxes and tags, and very few carved names. That is not a lock break, but it is the main LOOK gap.

## Scores
- **LOOK: 7.8 / 10** (pilot 7).
  - Better since the pilot:
    - Skeleton Canyon now has painted relief and a carved name.
    - The seam ghost is down to about 0.3 s.
    - The grey MEXICAN TROOPS tags, the gold border highlight, the heliograph chain and the chapter cards all read well.
  - Still costs points:
    - The wide maps are sparse (see the drift sheet).
    - Several up-scaled soft frames: the c5 skel frame (105-117 s), the Washington close on the `usa` base (1290-1318 s), the Fort Sill death scene (1374-1400 s) and the Pensacola close.
    - Two lower cards cross-dissolving at 16:50.
    - A few tags collide with labels or the frame edge.
- **REALISM: 7.0 / 10** (pilot 6).
  - Right:
    - The border bootheel and the AZ/NM line.
    - Sonora and the Sierra Madre to the south.
    - The SP train east to San Antonio.
    - Carlisle in south-central Pennsylvania.
    - Mount Vernon above Mobile.
    - Fort Sill in Oklahoma Territory.
    - The payoff circles at Akela Flats on the line east of Deming, and at Cochise Stronghold.
    - The Mexican troops are grey and labelled everywhere, with a third THE ARMIES row.
    - The US flag on the banners is the `us_flag_13star.png` = 38-star asset. Five star rows are visible; at render scale the stars cannot be counted.
    - Most archive labels are true.
  - What pulls it down:
    - **Anachronistic railway and border in the pre-1880 chapters.**
    - The street-scale Washington parade drawn across 100 km of forest.
    - A "Fort Sill" label inside New Mexico.
    - Three pilot fixes that did not land.

## Verdict: **YES-with-fixes**
Nothing breaks the lock. Fixes 1-3 are realism errors a history audience will notice, so make them before release. Each is a scene or base-layer fix plus a re-render of the scenes it touches.

## Pilot fixes: did they land?
| # | Pilot fix | Status |
|---|---|---|
| 1 | Seam doubled plaque | **MOSTLY.** The ghost shows from 10.17 to 10.47 s (about 9 frames). A faint lower-edge double lasts to about 10.6 s. Nothing is mirrored and nothing sits at the frame edge. Accept: this is close to the known 0.2 s. |
| 2 | Skeleton Canyon has no canyon | **LANDED.** Painted ridges, a canyon and a carved name (57, 670 s). |
| 3 | The 3,000-mile route | **NOT LANDED.** At 45-50 s there is still no readable trace (48.8 s full-res). |
| 4 | Blue MEXICAN TROOPS tag | **LANDED.** The tag is grey. |
| 5 | Standoff, and the seal on a tree | **LANDED.** The band comes down the canyon, greyed, beside the soldiers. |
| 6 | Soft pull-backs, empty last line in c1 | **LANDED in c1.** The greyed GERONIMO box and the MORE THAN 22 YEARS card are on screen at 17.5 s. |
| 7 | Fort Apache arrow and NEVER JOINED stamp | **HALF.** The stamp now sits on the arrow (70 s). The arrow still runs straight, parallel to the SP rail, and enters behind the plaque (66 s). It still reads as a second railway. |
| 8 | Static blue dive pins | Blue pins move at 0-5 s. **LANDED.** |
| 9 | Faint border line | Readable now. **LANDED.** |
| 10 | Column riding the border line | **OK.** |
| 11 | SEPT. full stop | **MOSTLY.** c5 at 108 s still shows "SEPT 1886" with no stop. |
| 12 | Zigzag railway | **NOT LANDED.** The SP still has fence-like kinks everywhere (160, 245, 66 s and the payoff). |

## Fixes (most important first)
1. **About 117-200 s (k1a-k1c, ch1-1/1-2), plus 1877 at about 183-200 s: the Southern Pacific railroad and the modern (Gadsden) border are drawn under 1820s, 1835, 1851 and 1870s dates.**
   - The SP reached Arizona in 1880-81. The border shown is the 1854 Gadsden line; in 1851 the line was the Gila River.
   - At 160 s (plaque "1835") the railway with its stations runs across the top of the map.
   - Fix: give the pre-1880 apacheria scenes a base with no rail (a rail-free bake of `apacheria`, or the rail drawn as an overlay that only the 1880s scenes add).
   - For 1820s-1851, fade the dashed border out, or draw the 1848 line along the Gila.
   - Keep the rail from the May 1885 breakout (199 s) on.
2. **1290-1318 s (ch7-4, the `usa` close on Washington): the Pennsylvania Avenue parade is drawn at street scale on a continental map.**
   - The yellow "Pennsylvania Avenue" line and the chiefs' dots run about 100 km through forest and end in the Chesapeake Bay.
   - The capital building sits on the Bay shore, not on the Potomac.
   - The base is up-scaled and soft.
   - Fix: replace the street line with a single ping or seal at Washington (on the Potomac), and let the archive carry the parade. Or render a proper Washington inset.
3. **About 1545 s (p-1, apacheria, NOV. 2011): a carved "Fort Sill" label sits inside northern New Mexico.** Fort Sill is in Oklahoma, off this map. Delete it, or make it an edge pointer ("→ FORT SILL, OKLAHOMA") at the right frame edge. Also move the 2011 PROCLAIMED seal onto the reservation circle on the rail east of Deming, not empty ground far north of it.
4. **45-50 s (c2): the "one column, more than 3,000 miles" route is still invisible** (pilot fix 3). Widen the `inkTrace` to 8-9 map px at full opacity in dark ink, start it at the column cue, and keep it above the card.
5. **64-70 s (c3): the Fort Apache arrow still reads as a second railway** (pilot fix 7). Give it its own entry from the top edge heading south-east, away from the plaque and not parallel to the SP. Keep the stamp on it.
6. **The SP rail is drawn as a zigzag fence everywhere** (160, 245, 66 and 1530-1600 s; pilot fix 12). Smooth it into 3-4 long tangents (Benson-Willcox-Bowie-Lordsburg-Deming-El Paso) and update `RAIL` in the scenes that run a train on it. Also at 245 s, move the GEORGE CROOK banner off the rail, about 40 px south.
7. **Archive (ch7-3, 1238.6-1242.5 s): GERONIMO AT THE PAN-AMERICAN EXPOSITION, BUFFALO, 1901.**
   - It is a blurred, heavily up-scaled crop: the top half is blank tent and the heads sit in the bottom third.
   - Set focus and `start` to about [0.5, 0.6] with less zoom (move "right"), or show the whole frame.
   - **ch8-2, 1409.3-1421 s:** the label "ASA DAKLUGIE (CENTRE) · PHOTOGRAPH, 1906" is on `arch_three_chieftains.jpg`, which is a three-chieftains picture. Confirm that the source record names Daklugie and the year. If it does not, use the 1906 Barrett/Daklugie insert picture instead.
8. **About 865-895 s and 962-990 s (k5b / k5d, `gulf`): at Pensacola the pass is blurred shut and the guard box idles inland.**
   - The western tip of Santa Rosa Island touches the mainland at this up-scaled zoom, so the Pickens prisoners look as if they are on the mainland.
   - Open the pass (or zoom out one step, where the base is native).
   - Put the blue guard box at Fort Pickens with the men, not about 10 km inland (880 s).
9. **Soft and empty frames.**
   - (a) 105-117 s (c5): the skel base is soft, with only a focus ring and no unit. Add the greyed band and the blue camp, and use "SEPT. 1886" (it reads "SEPT 1886").
   - (b) 1374-1400 s (k8a): the night ride and death play on a soft, nearly empty `sill` close. Keep the Fort Sill and Lawton labels and the villages in frame, or pull back to native scale.
10. **About 1010 s (k6a, 16:50): two lower cards cross-dissolve on top of each other** ("ABOUT 110 SENT" and "ALMOST NONE BY CHOICE"). Hold the first card out before the second comes in.
11. **Tag collisions.**
   - 433 s: the CAPT. HENRY LAWTON tag sits on the "Fort Huachuca" label. Offset it 30 px.
   - 500-505 s: the FORT APACHE, FARTHER NORTH tag is cut by the top frame edge.
   - About 640 s: the CAPT. HENRY LAWTON and APACHE SCOUTS tags sit on boxes.
   - 420 s: a blue box is hidden behind the Miles banner at the top edge.
12. **The wide-map density gap vs r22 (ch2-ch3, 360-660 s).** Add the carved period names the script mentions (Fort Huachuca stays; add Fronteras, Bavispe, Fort Bowie and the Sierra Madre on the border scenes) plus one or two trails, so the frames carry r22's carved texture.
13. **Polish (shared with critic B): single quote cards held as "in" plus "out" pairs** give holds of more than 10 s with nothing new (590.6-601.8, 808.9-821, 1099-1111 s). Cut each to one entry, or add a slow push.
14. **Plaque chronology jumps:** SEPT. → AUG. → SEPT. at 744-760 s, and OCT. 1886 → FEB. 1887 → OCT. → SEPT. → APRIL 1887 → NOV. 1886 between 865 and 995 s. The dates are true, but the back-and-forth is hard to follow. Keep it, but make sure each roll lands on its spoken date.

## Already right (keep)
- The dive and its timing, the cloud entry, the landing in the pause, and the seam (now about 0.3 s).
- The carbine fights only in c2: auto-aimed, the bursts on target, no shake.
- The grey Mexican troops with the third THE ARMIES row, everywhere they appear (2:15 Janos 1851, 4:25, 8:05-8:50, 10:40).
- The heliograph chain, the gold border highlight and the cordon of boxes (6:20-6:55).
- The chapter cards for all 8 chapters, the black dark cards (LOZEN, NEVER PROVED, "GERONIMO!") and the end screen on a dimmed map.
- The archive: faces are well framed in almost all shots. The Fly 1886 set, Naiche 1898, the Nueces River train 1886, Carlisle arrival and "four months later", Walter Reed, Roosevelt 1905 and the Highsmith grave (2020) are all correctly labelled. The paratroopers are labelled 1942, with the 1940 date kept on the shout card only.
