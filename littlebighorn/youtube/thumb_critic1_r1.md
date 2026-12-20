# Little Bighorn #27 thumbnails, critic 1 (vs the references), round 1 (2026-12-20)
Bar: the In The Margins recipe (`research/study/11_competitors_next_commander_2026-12-19.md` §6: Saratoga "5,900 SURRENDERED / FEW CAME HOME", Union Army "1,000,000 WON / THEN VANISHED"), our published `reference/thumbnails/ref-A-backdoor-PUBLISHED-grant.jpg`, `example-B-grandmaneuver-marion-HE_RAN.jpg`, PACKAGING_GUIDE 0c, the owner's spec (START_BATTLE_27 §0 Packaging + `littlebighorn/OWNER_DECISIONS.md` §0), and the Hancock critic reports (sticker/confetti blocks, wrong-font twist line).
Checked full size, 2.5x crops (head edge, blocks, bottom-right corner) and Lanczos downsizes to 360x202 and 168x94.

| | Score | Verdict |
|---|---|---|
| A MAIN (Margins merge) | **7.6 / 10** | Close, not there yet. Owner spec met to the letter (real Barry photo, red circle, THEY WON / THEN LOST IT ALL, line 3, no Crazy Horse). Face and caption win the feed. What holds it back: a dead top-right half, confetti red blocks, a circle-clipped shoulder that leaves a dark wedge with a river squiggle in the corner, a route that ends on nothing, and an illegible map label |
| B Test & Compare (Grand Maneuver) | **6.5 / 10** | NO. The type hierarchy is upside down: the huge word is the part the viewer already believes (THEY WON, which the title also says), and the twist (LOST IT ALL) is the small Cinzel line that turns to mush at 168 px. The seal, arrow and island are too small to read in the feed, and the island looks like a floating moss mound |

## What passes (both)
- **Spelling:** THEY WON / THEN LOST IT ALL / WHAT HISTORY LEFT OUT · 1876-1980 / LITTLE BIGHORN / BLACK HILLS / 1876. All correct. Hyphen in 1876-1980 as the owner wrote it (Margins uses an en dash; optional).
- **Real photograph, tone only.** No AI face, no Crazy Horse image, no flags, no insignia, no tribal symbols. Good.
- **Face at 168x94:** readable on both. A face ≈ 270 px hairline-chin = 38 % of height (recipe ~40 %), B larger. The stern stare reads at sidebar size; that is the strongest asset.
- **Truth:** "THEY WON" is true (25-26 June 1876). "THEN LOST IT ALL" is headline hyperbole but defensible (Black Hills taken by the Act of 28 Feb 1877, the reservation broken up, freedom gone). The film itself says the claim and the people survived, so the promise is a slight overstatement, not a lie. The 1980 end date ties honestly to the open loop. Acceptable; see A fix 6 for the one picture that over-claims.
- **Bottom-right timestamp area:** A = portrait shirt + dark map wedge (no text); B = empty navy. "BLACK HILLS" on B ends at y≈608, just clear of a ~230x105 px timestamp zone (x>1050, y>615). Pass, barely on B.

## A MAIN: fix list (most important first)
1. **Kill the dead half.** The whole top-right band (x 560-1280, y 0-200) and the strip above the circle is empty dark terrain: ~30 % of the frame says nothing. Margins thumbnails fill that with the route and the portrait.
   - Scale the portrait + circle up ~1.12x around the face and move the composition up ~25 px, so the head top sits at y≈140 and the face reaches ~42 % of the height (the recipe number).
   - Lift the map's relief by +15 % local contrast in that band, or let the red route travel through it (fix 4), so the eye has something there besides black.
2. **Circle clips the shoulder; dark wedge in the corner.** The shirt is cut on the circle's arc at the lower right (≈x 1170-1265, y 560-720), leaving a black wedge with a pale-blue river squiggle at x≈1255-1275, y 600-720. That wedge is exactly where the eye lands after the face, and it looks like a mask error. There is also a ~15 px sliver of map between the circle's right edge (x≈1265) and the frame edge, with the river poking through at y 330-400: cramped.
   - Let the shoulders bleed off the bottom OUTSIDE the circle (portrait layer above the circle with no circle mask below the chin line), as the recipe says ("shoulders bleed off the bottom").
   - Move the circle centre ~+40 px right so it bleeds off the right edge (no sliver), or ~-25 px left so a clean 40 px margin shows. Not 15.
   - Delete/blur the river mask inside x>1180 so no squiggle sits beside the face.
3. **Confetti red blocks (Hancock lesson repeated).** Eight red rectangles at random angles (0-30°) scattered around the dot (x 170-240, y 125-240), plain, no symbol, no shadow. Next to the tidy blue line with cavalry slashes they look like dropped confetti, and at 168 px they read as a red smear.
   - Arrange 8-10 red blocks in 2 short arcs along the west bank (the village lay in a long camp strung along the river), all aligned to the river direction (±5°), same size as the blue.
   - Add the soft drop shadow (down-right 3 px, 40 %, 3 px blur) to BOTH colours.
   - Or drop the blocks to 5-6 per side but make them ~1.4x bigger so they still register at 360 px.
4. **The route ends on nothing.** The arrowhead stops in empty terrain at x≈705, y≈315, ~30 px short of Sitting Bull's ear, pointing at his head. It reads as "an arrow into a man", and it says nowhere. The Margins route lines run from a dot to an arrowhead at a destination.
   - Either end the line just before the circle with a second glowing dot (Margins style: start dot + end dot), or curve it up-right through the empty top band (fix 1) and off the frame edge (the journey goes on, off the map: honest, since the Black Hills are ~300 km east).
   - Make it hand-drawn: add a 2-3 px wobble (Perlin offset along the path); the current perfect Bézier with glow looks vector-clean next to the painted map.
   - Thicken from ~7 px to ~10 px, so it survives 168 px (now it is a 1 px hair at sidebar size).
5. **"LITTLE BIGHORN" label is wasted.** DejaVu Serif Bold, cap height ~18 px, cream on dark, floating in open ground at x 300-540, y 88-108. At 168 px it is 2-3 px tall: noise. At 360 it is just readable.
   - Either make it a real tag (Cinzel or our torn-parchment tag, cap height ≥32 px, placed on the river near the blocks), or drop it and move the place into line 3: "LITTLE BIGHORN · 1876-1980". Line 3 is the Margins slot for era + place. Owner spec fixes line 3's words, so the safer fix is the bigger tag.
6. **Truth of the route.** A red line leaving the village south then east toward the portrait suggests a single journey east (toward the Black Hills, the off-map destination the notes call "symbolic"). Sitting Bull actually went north to Canada (1877); the bands split. Nobody will file a complaint, but keep it unlabelled (it is) and do not add a BLACK HILLS tag at its end. If you re-route per fix 4, send it north-east off the top edge (Rosebud / Powder River / Canada direction) rather than due east.
7. **Caption crowding.** The route's lowest point (y≈385-395, x 300-420) skims ~10 px above the THEY WON strip's top edge (y≈400). Push the curve up ≥30 px, or start the strip 20 px lower; the gap should be visible at 360 px.
8. **Line 3 at 168 px.** WHAT HISTORY LEFT OUT · 1876-1980 is ~28 px cap height = ~4 px at 168: illegible (same as the Margins originals, so acceptable), but it is also 15 % narrower than the line-2 strip. Widen it to the line-2 strip's width (x 35-655) by tracking +40 and upping the size ~10 %: it then reads at 360 px desktop, where it matters.
9. **Face pop.** The sepia mid-tones are flat against the saturated red (#d11f1f-ish). Apply +8 % mid-tone contrast and +5 % brightness on the face only (eyes-to-chin ellipse), and a 2 px warm rim on the hair edge. There is a faint pale matte line on the left hair edge (≈x 845-860, y 230-330 in the full frame): erode the matte 1 px.

## B Test & Compare: fix list
1. **Invert the hierarchy.** 0c item 1: the huge word must contradict what the viewer believes. THEY WON is what the title already says; LOST IT ALL is the contradiction. Today LOST IT ALL is a ~45 px Cinzel line (≈6 px at 168, smeared). Options, best first:
   - Huge cream Anton **LOST IT ALL.** across the top (one red word if wanted: ALL), Cinzel line under it: **AFTER THEY BEAT CUSTER** (or THEY WON · THEN). This breaks the "same words" rule (0c: same word on both), so only with the main caller's OK.
   - Keep the words but swap sizes: Anton "THEY WON" at ~60 % of its current height on line 1, Anton **"THEN LOST IT ALL"** in red at full size on line 2. Same words, rule kept.
2. **Twist line font.** If the Cinzel line stays, letterspace it +150 as Marion's "THEN TARLETON TURNED BACK" does (Marion's is spaced and thin; ours is tight and bold, a different look). Hancock critic flagged the same mismatch.
3. **The move is too small to read.** Seal (≈170 px), arrow (≈150 px) and island (≈320 px) sit in a band y 420-610; at 168 px they are a red dot, a cream tick and a green blob. Marion's swamp island is ~330x340 px and glows. Scale the seal → island group 1.3x and lift it ~40 px; make the island ~420 px wide.
4. **Arrow colour.** 0c B: ONE glowing BLUE arrow. Ours is cream/gold. Make it the Marion light blue (#7fc4ff glow) or argue it out; cream on navy also reads weaker than blue at feed size.
5. **The island over-reads as fantasy.** A cone of moss floating on a mist disc with a halo is the Marion swamp grammar, but here it suggests "they won the Black Hills" (seal 1876 → glowing prize). The story is the reverse. Make the payoff read as LOST: desaturate the island ~50 % and cool it, put a small cracked "1877" seal or dark tag on it, or turn the arrow into a dark-red broken arrow. No white X on red (Stuart lesson).
6. **Portrait edge.** The left shoulder runs out at x≈0-380 at the bottom with no rim light, and the hair top sits on navy with no separation. Add the 0c warm rim + drop shadow; the portrait currently looks slightly pasted at 360 px.
7. **Bottom-right.** BLACK HILLS bottom at y≈608 is 7 px from the timestamp zone. After fix 3 keep the label's bottom ≤ y 600.

## Single focal point
- A: yes, the face on red. Secondary reads (caption, route) are in the right order. The blocks/label are clutter at feed size but do not compete.
- B: split. The huge THEY WON competes with the face, and the seal → island band is a third, weak focus.

## Verdict
A is the right thumbnail and near the bar: fixes 1-4 and 9 should take it to ~8.5. B needs a hierarchy rebuild (fix 1) before it is a fair Test & Compare.
