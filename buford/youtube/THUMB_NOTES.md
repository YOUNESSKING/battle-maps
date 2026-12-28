# Buford #28 thumbnails: sources, checks, AI disclosure (2026-12-20)
Word (both): **HE DISMOUNTED.**  Pairs with title A "John Buford's Top 3 Legendary Tactical Moves | The Cavalry That Fought on Foot at Gettysburg".
Files: `thumb_A.jpg` (MAIN, Grant "Back Door" recipe), `thumb_B.jpg` (Test & Compare, Grand Maneuver recipe), `thumb_sheet.jpg` (both + 168x94 feed strip + 320 row, next to the published Grant and both Marion references).
Code (run from `buford/`): `tools/make_thumb_backdoor_bf.py` (A), `tools/make_thumb_v10_bf.py` (B), `tools/make_thumb_sheet_bf.py` (sheet), `tools/cut_buford_bf.py` (rembg isnet cut of the portrait).

## AI-made images (disclose as altered/synthetic content at upload)
These were already in `youtube/thumb/` when this pass started. The `bg_vidiq_*` file name points to vidIQ image generation. CONFIRMED (main session): all three (bg_vidiq_ridges.jpg, buford_oil.jpg = colour oil repaint of the LoC Brady photo, icon_seminary_raw.jpg) were made with vidIQ image generation (gpt_image_2_6) on 2026-12-20. AI disclosure required.
- A background `youtube/thumb/bg_vidiq_ridges.jpg`: painted aerial of the ridges west of Gettysburg (the pike to the town, the seminary with its cupola, no people). The painting is stylised, not a survey-accurate view: the barn, creek and woods are artistic.
- Portrait `youtube/thumb/buford_oil.jpg`: a colour oil repaint of Buford (the period photo is `assets/media/arch_buford.jpg`). Cut with rembg -> `buford_oil_cut.png`. A uses it as sepia, B in colour, flipped.
- B payoff icon `youtube/thumb/icon_seminary_raw.jpg`: painted Lutheran seminary with cupola (no people, text or flags). Colour-keyed off its navy background -> `icon_seminary_cut.png` (rembg failed on it).
## Drawn in code
Unit blocks, crossed-sabre marks on 4 blue boxes, gun-smoke puffs, grunge arrow, parchment tags, red band, wax seal (crossed cavalry sabres), glowing arrow and all type. Fonts: Anton, Cinzel, DejaVu Serif Bold.

## What each thumbnail shows
- (round 2 state below; round 1 was:) A: ONE blue Union line with cavalry slashes across the Chambersburg Pike on the forward ridge (McPherson's Ridge), with carbine smoke. Red infantry (Heth) comes up the pike in the foreground, as a column on the road with brigades deploying on both sides. A grunge sweep arrow runs from the seminary out to the line. Tags: 2,700 CAVALRY / 7,000 INFANTRY. Big sepia Buford on the right faces the action. Red band with the word.
- B: navy map, colour Buford on the left (flipped to face the move), HE / DISMOUNTED. on two lines, twist line AND HELD THE ROADS. A wax seal with crossed sabres (2,700 CAVALRY) leads through one glowing arrow to the seminary (GETTYSBURG).

## Checks done
- Spelling: HE DISMOUNTED. / 2,700 CAVALRY / 7,000 INFANTRY / AGAINST 7,000 INFANTRY / McPHERSON'S RIDGE / GETTYSBURG (round 1 also had AND HELD THE ROADS).
- Every claim is in FACT_NOTES:
  - dismounted: FACTS_B 11.
  - ~2,700 cavalry: NPS marker, FACTS_B 9.
  - Heth's division ~7,000: NPS marker 7,000, HN 7,500, FACTS_B 14.
  - held the roads ~2 h until I Corps: FACTS_B 19-20.
  - The tags drop the "~".
- **TO ADD to FACT_NOTES "Packaging TEST claims"** (FACT_NOTES not edited here): "7,000 INFANTRY" / "AGAINST 7,000 INFANTRY" (FACTS_B 14). "McPHERSON'S RIDGE" = the main line (FACTS_B 12). The payoff label stays just "GETTYSBURG", never "HELD GETTYSBURG": the town fell that afternoon.
- Insignia: no shoulder straps or rank stars are visible. The double-breasted coat has eagle buttons in pairs, which fits a brigadier general. No flags. Nothing Confederate on the Union side. Colours: Union blue, Confederate red, as in the film's key.
- Face fully in frame on both. A: hair-to-chin is about 44 % of the height, shoulders bleed off the bottom. B: the head is fully in frame.
- Feed size 168x94: the word reads on both (see the sheet).
- Sizes: A ~0.30 MB, B ~0.21 MB, both 1280x720.

## Critic rounds
**NOT RUN.** This session has no tool that starts sub-agents, the same limit the Hancock pass hit. A fresh cloud session could not see these uncommitted files. The caller should run the 2 harsh critics: one against `reference/thumbnails/ref-A-backdoor-PUBLISHED-grant.jpg`, one against the Marion/Grand Maneuver references. Target ≥ 8.5 from each, max 3 rounds.
Self-review only (not a substitute) changed:
- A: the red masses moved from confetti at the frame edge to a column on the pike plus brigades on both sides; the blue line got bigger blocks and one line only (horse-holder groups removed). The arrow changed from a stab to a sweep from the seminary. Tags now sit at their own forces. The dust glow was toned down.
- B: the word went on two lines (one line made it too small). Rivers 45 -> 34 %. Portrait reduced so it no longer covers the seal label. Arrow lengthened, icon made smaller.
Known weak points to watch:
- A: the blue line is thin at feed size.
- A: the infantry blocks are fairly saturated.
- A: the foreground pike is hidden under the band.
- B: the arrow is still shorter than Marion's.

## Round 1: critic scores (harsh, independent; run by the main session) and the round 2 changes
| | critic round 1 | changes applied for round 2 |
|---|---|---|
| A | **6.5** | **Blue line:** 2 ranks deep. Boxes 40x26 px (were 27x16) in brighter blue #2f6be0, with a dark drop shadow (alpha 200). The cavalry slashes are gone; a small crossed-sabre mark sits on 4 front-rank boxes. **Smoke:** 7 billowing white gun-smoke puffs between the blue line and the red. The red north brigade moved down to make room. **Arrow:** rerouted from the seminary so its head ends just behind the blue line (~560,265). **Tag:** "2,700 CAVALRY" moved up and right (640,196), clear of the arrowhead. **Background:** exposure +15 %, contrast +15 %, colour 0.55 -> 0.66, warm morning grade instead of the cool one. **Word:** ~17 % taller (glyph 109 -> 128 px incl. the full stop); band right edge ~667-697 px (≤ 700). |
| B | **7.0** | **Twist line:** AGAINST 7,000 INFANTRY. **Seal label:** McPHERSON'S / RIDGE on 2 lines, so the portrait does not hide it. The payoff label stays GETTYSBURG. **Seminary icon:** ~25 % bigger (375 -> 470 px) with a stronger warm bloom and a hot glow behind the cupola. **Seal:** R 64 -> 84 (~150 -> ~190 px), moved 40 px left and 20 px up to (600,545); this fills the lower-middle dead space. **Arrow:** glow blur 14 -> 19 and ~30 % brighter, a bit thicker. |
Round 1 images kept as `thumb_A_r1.jpg` / `thumb_B_r1.jpg`.
Still weak:
- B: the arrow is still short (~140 px between seal and icon), because the portrait, seal and icon share the lower band.
- A: the blue boxes are flat, bright kit boxes. A critic may call them stickers.

## Round 2: critic score (fresh, harsh; run by the main session) and the round 3 changes
| | critic round 2 | changes applied for round 3 |
|---|---|---|
| A | **6.8** | **Tags:** now 3. "2,700 ON FOOT" (the dismount story; was 2,700 CAVALRY), "7,000 INFANTRY" (moved next to the red force), and NEW "GETTYSBURG" on the town, left of the steeple. That gives enemy + objective as in the recipe. **Blue:** ONE line of 10 boxes (40x26, #2f6be0), each turned to an arched McPherson's Ridge crest (not ruler-straight), softer shadows (alpha 120), crossed-sabre mark on 3. **Smoke:** the 7 cotton-ball puffs are replaced by 3 thin smoke wisps at ~40 % opacity. **Red:** all formations ~70 px up and right, clear of the band at feed size. **Arrow:** ~1.4x thicker (34 -> 64 px), ~1.5x longer. It sweeps from the town out to the ridge, with the head ending AT the blue line where it crosses the pike, and touches no tag. |
| B | **7.4** | **Twist line:** AND HELD OFF 7,000 INFANTRY (one line, auto-fit). **Seal:** ~196 px across (R 84 -> 98). **Arrow:** longer (~230 px along the arc; the full 300 does not fit next to a 420 px icon), thicker, glow blur 19 -> 25. **Seal label:** McPHERSON'S RIDGE on one line, 36 -> 41 px. **Icon:** relabelled THE SEMINARY. **Portrait:** face_h 318 -> 296, moved left, and the far shoulder fades softly into the navy so the bottom group has room; the face stays large. **Arrow meaning:** a small gold "2 HOURS" over the arrow, so it reads as the two hours they held (~8:00 to ~10:15, FACTS_B 19-20), not as a retreat. |
Round 2 images kept as `thumb_A_r2.jpg` / `thumb_B_r2.jpg`.
Caveat for the round 3 critics and the owner: "2,700 ON FOOT" rounds the facts. About 1 in 4 men held the horses behind the line (FACTS_B 11). They were also dismounted, but not on the firing line. If a critic or the owner wants it strictly literal, use "2,700 DISMOUNTED".
FACT_NOTES rows still to add: "2,700 ON FOOT" (FACTS_B 9 + 11), "2 HOURS" (FACTS_B 19-20), "THE SEMINARY" as Buford's lookout (FACTS_B 18), "AND HELD OFF 7,000 INFANTRY" (FACTS_B 14, 19-20).

## Round 3: critic score (fresh; run by the main session) and the round 4 (final) changes
| | critic round 3 | changes applied for round 4 |
|---|---|---|
| A | **7.0** | **Tags:** GETTYSBURG tag deleted, back to the recipe's 2 tags. "7,000 INFANTRY" now sits on the red mass top-left; "2,700 ON FOOT" sits at the blue line. **Blue:** 2 ranks of 7 boxes (60x36, ~1.6x) along the arched crest, soft shadows, crossed sabres on 3. **Red:** packed into 3 deep columns on and along the pike (~30 % tighter), so the red mass vs the thin blue line reads at 168 px. **Smoke and fire:** 6 soft grey-white semi-transparent musket-smoke puffs, plus 3 small muzzle flashes firing from the blue line toward the red. **Arrow:** a short white grunge sweep from the seminary cupola, curving round the east end of the line. It ends on the ridge just IN FRONT of the blue line (Buford went forward to hold the ground) and no longer points at our own line from behind. **Background:** desaturated ~15 % (colour 0.66 -> 0.56), with grey battle haze/smoke across the top. |
| B | **7.5** | **Seal:** now deep Union-BLUE wax, with a gold rim, gold inner ring, gold sabre blades and a gold glow behind it. Red is no longer used for the Union position. **Portrait:** ~20 % bigger (face_h 296 -> 355), raised so the eyes sit level with DISMOUNTED.; the far shoulder fades into the navy. **"2 HOURS":** 30 -> 70 px, gold, over the arrow. **Payoff label:** HELD THE ROADS. **Word:** HE/DISMOUNTED. line gap ~20 px tighter. **Twist line:** ~1.2x bigger (tracking 7 -> 2, max width 830). **Rivers:** dimmed ~40 % (alpha 0.34 -> 0.20). The labels now draw on top of the portrait. |
Round 3 images kept as `thumb_A_r3.jpg` / `thumb_B_r3.jpg`.
FACT_NOTES rows still to add:
- "HELD THE ROADS": FACTS_B 19-20, same as title B.
- "2 HOURS": FACTS_B 19-20.
- "2,700 ON FOOT": FACTS_B 9 + 11. Horse-holders were also dismounted but not on the line; the strictly literal alternative is "2,700 DISMOUNTED".
- "7,000 INFANTRY": FACTS_B 14.
- "McPHERSON'S RIDGE": FACTS_B 12.

## Final scoring (main session, 2026-12-20)
| round | critic | A | B |
|---|---|---|---|
| r1 | critic 1 | 6.5 | 7.0 |
| r2 | critic 2 (fresh) | 6.8 | 7.4 |
| r3 | critic 3 (fresh) | 7.0 | 7.5 |
| final (r4 build) | critic 4 (fresh) | 7.5 | 6.5 |

Max rounds reached; neither variant cleared 8.5. Critics contradicted each other between rounds (seal red vs blue; payoff label place vs result; arrow direction), so further passes were chasing taste. Decision: A = MAIN (best and rising score; critic 4 picks A), B = Test & Compare.
OPEN (owner may want): A's blue blocks read as stickers at 168 px (2 critics) -> shrink to Grant scale with shadows; A's arrow from the seminary can read as an attack; B carries one line too many ("2 HOURS" + twist line).

## Variant C: "Margins merge" (2026-12-21, test variant; research/study/11_competitors_next_commander_2026-12-19.md section 6)
File: `youtube/thumb_C.jpg` (1280x720, ~0.20 MB). Code (from `buford/`): `tools/make_thumb_c_bf.py` (adapted from `make_thumb_backdoor_bf.py`: the brush band is swapped for the strip caption, and the circle is added). Sheet: `tools/make_thumb_sheet_bf.py` now shows A, B and C at full size, plus the 168x94 feed strip and the 360x202 row -> `youtube/thumb_sheet.jpg`.
Caption: **2,700 CAVALRY** / HE **DISMOUNTED.** (red word) / GETTYSBURG · 1 JULY 1863. It keeps the shared word HE DISMOUNTED. It does not say "HELD GETTYSBURG", because the town fell that afternoon.
### Sources (no AI images in C)
- **Background:** our own painted basemap `assets/gettys_m.jpg` (Style W bake, terrain = Mapzen/AWS open data). The crop runs from Marsh Creek east to the town, with the town at the left edge of the circle. Code grades it to night (desaturated, cool, vignette, grain) and draws faint relief light/shadow along Herr, McPherson and Seminary ridges. The roads converging on the town are drawn as pale lines from the OSM-derived `kit/data/places.py` LINES_BF lines; the eastern road stubs are schematic. The baked "Gettysburg" label stays.
- **Portrait:** the real Brady photo `assets/media/arch_buford.jpg` (LoC Brady-Handy collection, LC-BH82-4456, public domain). Cut with `tools/cut_buford_bf.py` (rembg isnet) -> `youtube/thumb/buford_photo_cut.png`. Dust specks are inpainted. Shown in black-and-white with a light sepia tone, on a solid red circle, with the head breaking out of the top. Hair-to-chin = ~289 px = 40 % of the frame height. Not flipped.
- **Drawn in code:** the red route line (hand wobble, glow, glowing dot), 5 flat blue unit boxes with soft shadows, the circle and all type. Fonts: Anton (caption).
### What it shows
ONE red line comes in along the Chambersburg Pike from the west edge (Heth from Cashtown) and passes Herr Ridge. Its glowing head stops AT the blue box that sits on the Pike, in a short line of 5 boxes on McPherson's Ridge (Buford's dismounted line, N of and across the Pike). It reads "came down this road, was stopped here". The arrowless head is deliberate, so it does not read as Union movement or an open attack.
### Checks
- **Spelling:** 2,700 CAVALRY / HE DISMOUNTED. / GETTYSBURG · 1 JULY 1863.
- **Claims:** 2,700 cavalry = FACTS_B 9. Dismounted = FACTS_B 11. 1 July 1863 = the battle date.
- **Insignia:** the photo's own brigadier-general shoulder strap is visible on the far shoulder; it is correct for the sitter. No flags or other insignia.
- **Feed size (168x94):** the two caption lines and the face on the red circle read. The red line and blue boxes are visible but small. Line 3 is not readable at 168 px, as in the recipe.
### Weak points
- The night map is mostly empty dark ground. It reads as "a map", but not obviously as Gettysburg at feed size. The town sits under the circle's left edge and the caption covers the lower ground.
- The red line looks more like a neon/laser line than a marker stroke.
- The blue line is small, about 5 px wide at 168 px.
- Critic rounds were NOT run in this pass; the 0c rule asks for 2 harsh critics before the owner sees it.

## Fixed-brief round 1 (2 critics, run by the main session, 2026-12-21) and the changes applied
| | critic 1 | critic 2 | changes applied (only fixes both critics agree on) |
|---|---|---|---|
| A | 7.8 | 7.8 | Both critics pick A as MAIN. **Blue:** blocks ~40 % smaller, 60x36 -> 36x22 (Grant reference size), soft shadows, 2 ranks of 7. The crest moved 30 px right, so ridge and road show between the boxes. **Red:** saturated like the blue (#d62a26) and ~30 % larger. Now 3 deployed formations (7x3, 7x3, 8x2 boxes of 30x17), fully in frame and clear of the band, facing the blue line across the smoke. **Tags:** "7,000 INFANTRY" sits ON the red blocks; "2,700 ON FOOT" moved up so it no longer touches the blue. **Arrow:** starts AT the blue line (front of the east end) and bends out west toward the red (the stand). It no longer comes from the seminary. ~30 % thicker (39->73 px) with a dark outline. |
| B | 7.2 | 6.8 | **Text:** cut to the word + ONE twist line; "2 HOURS" deleted. "HE" ~1.2x bigger and left-aligned with DISMOUNTED., which closes the top-left gap by the portrait. The twist line AND HELD OFF 7,000 INFANTRY is bigger (max width 830 -> 900 px, tracking 2 -> 0). **Chain:** blue wax seal with gold sabres, labelled McPHERSON'S RIDGE -> arrow -> seminary icon, labelled GETTYSBURG (true: the seminary stands at Gettysburg); "HELD THE ROADS" dropped. Seal R 98 -> 116 (~18 %; 25 % collided with the twist line and left no room for the arrow). Icon 420 -> 500 px (~19 %). The arrow is shorter and thinner (20->34 px) so its head fits the gap. |
| C | 7.0 | 7.3 | **Disc:** red read Confederate behind a Union general, so it is now Union blue #1d4fa8 with a gold rim. The real photo is kept (no AI repaint), and the dark coat cloth below the chin has a slight blue tint. **Face:** bigger, scale 0.63 -> 0.72 (hair-to-chin 289 -> 331 px = 46 % of H, so brow-to-chin is ~40 %). **Map:** ~25 % brighter. **Blue line:** 2x thicker (2 ranks of 5 boxes). **Red:** the route line now ends in an arrowhead, then 3 red unit boxes (Heth's lead), then a small clash glow against the blue line, so it reads as an army, not a road. The glowing dot is gone. The tiny baked "Gettysburg" label is dropped (inpainted); line 3 "GETTYSBURG · 1 JULY 1863" is kept. |
Pre-round images kept as `thumb_A_r5.jpg`, `thumb_B_r5.jpg` and `thumb_C_r1.jpg`. Sheet rebuilt.
Notes and open points:
- **C, the circle colour:** the Margins recipe uses a red circle. The blue disc trades that recipe signal for side-colour correctness.
- **C, the map:** still dark and sparse at feed size. The town sits under the disc edge.
- **A, the arrow:** now big and blunt. It covers most of the smoke between the lines, and the muzzle flashes are mostly hidden under it.
- **B, the arrow:** still short, about 150 px between the seal and the icon.

## Fixed-brief round 2 (2 critics, run by the main session, 2026-12-21): final pass
| | critic 1 | critic 2 | changes applied |
|---|---|---|---|
| A | 7.9 | 8.0 | Both critics pick A as MAIN. **Arrow:** the fat cream blob is replaced by a thin red grunge tapered sweep (18->33 px, ~45 % of r1), with dark outline and red speckle. It runs from the red mass and presses EAST up onto the blue line. The head stops just short of the front boxes, with a muzzle-flash burst at the contact. Nothing lies over the blue boxes. **Blue:** blocks 1.2x (36x22 -> 43x26), rank gap 30. Drop shadows back (alpha 120 -> 175). Crossed sabres bigger (r 7 -> 10) on 3 front boxes. |
| B | 7.6 | 7.2 | **Payoff:** the seminary is kept, now labelled **HELD 2 HOURS** (FACTS_B 19-20, ~8:00 to ~10:15). GETTYSBURG read as "he saved the town"; the town fell that afternoon. I picked the seminary label over a drawn crossroads icon: the building reads at 360 px, and a code-drawn road star risked clip-art. **Labels:** ~25 % bigger (41 -> 51 px), spread apart. **HE:** 1.5x the height of DISMOUNTED., centred over it. **Word block:** starts 12 px higher and ends ~25-40 px higher (TXH 345 -> 312, gy 26 -> 14), so the twist line breathes. Cost: DISMOUNTED. is ~15 % narrower than r1. The seal stays Union blue (our colour code; the Margins recipe used red wax). |
| C | 7.1 | 7.3 | **Force ratio:** flipped. Now 9 red boxes (44x27) in 3 ranks of 3, stacked back along the Pike, against 4 small blue boxes (32x19) in one line on McPherson's Ridge. The red line's arrowhead ends at the rear red rank, and the clash glow stays between red and blue. **Map:** ~25 % brighter again (1.35 -> 1.68), lighter vignette, softer ridge shadows (they read as dark pillars once brighter). **Caption:** HE DISMOUNTED. ~1.27x (104 -> 132 px); the strip's right end now overlaps the disc edge a little. 2,700 CAVALRY is smaller (82 px, 0.62x of line 2) and stays line 1. The blue disc with gold rim and the real Brady photo are kept. |
Pre-round images kept as `thumb_A_r6.jpg`, `thumb_B_r6.jpg` and `thumb_C_r2.jpg`. Sheet rebuilt.
**FACT_NOTES row to add:** "HELD 2 HOURS" (FACTS_B 19-20).

## Fixed-brief round 3: final scores and the last A tweak (2026-12-21)
| variant | critic 1 | critic 2 | role |
|---|---|---|---|
| A (Back Door) | 8.2 | 8.1 | **MAIN** |
| B (Grand Maneuver) | 7.8 | 7.4 | Test & Compare |
| C (Margins merge) | 7.5 | 7.6 | Test & Compare |
**Decision: A = MAIN, B and C = Test & Compare.**
Last tweak, A only (both critics agreed; pre-tweak copy `thumb_A_r7.jpg`):
- The red sweep's dark outline is ~5 px (MaxFilter 7 -> 11).
- The sweep starts at the FRONT (top) edge of the red mass with a clear gap, so it no longer overlaps the red boxes. It reads apart from them at 168x94.
- The crossed sabres on the blue boxes are ~1.3x (r 10 -> 13).
Nothing else changed. Sheet rebuilt.

## 2026-12-28: thumbnails remade fully AI-made (owner: "the background should be AI generated, and overlays too")
The owner rejected the hand-built thumbnails (our unit boxes, arrow, tags and seal over an AI background). New A, B and C are complete vidIQ
`generate_thumbnail` images (references: the published Grant Back Door, the Marion Grand Maneuver example, the Little Bighorn Margins thumbnail and the
LoC Buford photo). Two rounds, each judged by a click critic and a history critic; the owner chose to keep round 2 (`thumb/ai_r2/`, sheet
`sheet_r2.jpg`). Old files kept as `thumb_*_v1_handmade.jpg`. 132 vidIQ credits.
| Round | A click / history | B | C | vidIQ self-score A/B/C |
|---|---|---|---|---|
| 1 | 7.5 / 7 | 6.5 / 6 | 6 / 7 | 85 / 82 / 85 |
| 2 | 7.5 / 8 | 7 / 6 | 8 / 7 | 91 / 88 / 80 |
Open issues (not fixed, owner kept round 2): B shows TWO stars (Buford wore one on 1 July) and its LUTHERAN SEMINARY label sits in the
duration-badge corner, and its building looks like a college hall; A's blue line is thin at 168 px and a few tiny painted horses stand by the seminary;
C's seminary stands on a separate knoll.
