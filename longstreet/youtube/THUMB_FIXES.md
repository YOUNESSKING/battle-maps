# Longstreet #22 thumbnail fixes after critics 1 + 2 (2026-12-02)
Inputs: `THUMB_CRITIC1.md` (13 fixes), `THUMB_CRITIC2.md`. Code: `tools/make_thumb_backdoor.py` (A), `tools/make_thumb_v10.py` (B), `tools/make_thumb_sheet_ls.py`. Word HE WAITED. kept on both.

## Title
- A is now "James Longstreet's Top 3 Legendary Tactical Moves | The General Who Smashed Pope at Second Manassas" (vidIQ 88). The old subtitle repeated the word. metadata + FACT_NOTES packaging rows updated.

## Thumbnail A
1. Background regenerated (vidIQ, same composition): dark late-afternoon storm sky with low sun, raw earth railroad grade (no ties/rails fence), grass fires removed, one battle-smoke column behind the hill, smoke bank over the field. (A hairline of the grade's top edge still reads faintly as a rail line at full size.)
2. Portrait: bigger (scale 0.40 -> 0.50, face ~45 % of height, shoulders bleed off), matte eroded 15 px, rim cut to a 2 px / 25 % inner light on the lit side only, no outer glow; checked at 200 % on hair, beard, shoulder: no halo.
3. Panel: the vertical gradient is replaced by a diagonal, noise-textured smoke fade (starts x~900 at the top, ~810 at the bottom, 300 px wide); no vertical edge.
4. Tags: POPE'S ARMY now sits on the red blocks; HENRY HILL tag dropped (the arrow no longer ends there); new LONGSTREET tag on the blue wing so blue = him is unmistakable (critic 2 fix 4).
5. Blocks: perspective scale (far ~55 %, near ~125 %), matte, soft ground shadows, terrain luminance multiplied in, blue less electric (58,86,138), red warmer (168,52,42). Red = one clean ladder of 3 tiers of formations (no overlap, no red group in the blue area). Jackson's blue line stops at x~560 (nothing blue near the arrow head).
6. Arrow: redrawn as one grungy tapered sweep (35 -> 72 px, torn dry-brush edge, speckle) from the blue wing into the left end (flank) of the red blocks; no U-turn, does not cross Jackson's line.
7. Battle smoke added where the arrow meets the Union flank (grey blurred smoke, no flames).

## Thumbnail B
1. Payoff icon replaced: painted Stone Bridge over Bull Run at dusk (vidIQ icon), label STONE BRIDGE (true: Pope crossed it that night; Henry Hill is no longer claimed). Icon is a generic AI bridge, noted in the AI disclosure.
2. Labels moved up: baselines at y=632 (out of the timestamp zone), STONE BRIDGE right edge ~1130; THOROUGHFARE GAP now starts at x~490 clear of the portrait coat, font 30 px, the two labels no longer touch.
3. Arrow lengthened to a ~270 px arc, deeper blue (110,178,255) with a stronger glow; seal 80 -> 92 px radius; payoff icon larger; both pulled into the middle of the frame.
4. Centre filled: stronger hairline rivers plus one brighter glowing river (Bull Run, schematic) behind the move.
5. Portrait: ~10 % bigger (head top ~y 130), skin saturation -10 %, beard softened (0.9 px blur before the cut).

## Re-check (critic fixes 13)
Sheet rebuilt (`thumb_sheet.jpg` with the 168x94 and 360x202 rows). Face of A at feed size is now as large as the "TRAITOR?" face. Both pass spelling, no flags, no insignia, no painted soldiers. Not re-reviewed by the two critic agents yet.

## Final polish (coordinator, 2026-12-02)
- B: deleted the thin bright glowing river line (it read as a second arrow); the move arrow is now the only bright blue shape; the centre keeps the dim hairline rivers.
- A: blue blocks slightly lighter (72,102,156); POPE'S ARMY tag moved 25 px right to leave more space after the arrowhead.
- Sheet rebuilt.
