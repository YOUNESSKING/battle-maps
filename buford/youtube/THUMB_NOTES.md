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
