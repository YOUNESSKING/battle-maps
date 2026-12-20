# Little Bighorn #27 thumbnails, critic 1 (vs the references), round 2 (2026-12-20)
Same bar and method as r1 (`thumb_critic1_r1.md`): the Margins recipe (study 11 §6), our published references, PACKAGING_GUIDE 0c, the owner spec. Checked full size, crops (portrait/circle, B arrow) and Lanczos 168x94. The caption words are the owner's and are not judged as changeable.

| | r1 | r2 | Verdict |
|---|---|---|---|
| A MAIN (Margins merge) | 7.6 | **7.9 / 10** | Better build, new truth problem. The portrait is fixed (face ≈ 340 px = 47 % of the height, shoulders bleed out of the circle, corner wedge gone), the blocks are aligned, and the caption strips are wider and framed. But it now plants a **BLACK HILLS** mound and label ~150 px from Custer's line, with the red route ending on it. That is false geography, and it says the opposite of the story. The background also moved from night slate to olive khaki, away from the Margins dark map |
| B Test & Compare | 6.5 | **7.6 / 10** | The hierarchy is fixed (both lines in Anton, LOST IT ALL in big red: reads at 168 px), the seal is bigger, and the greyed island with the 1877 seal now reads as "lost". Held back by a clip-art boomerang arrow, a portrait with no rim, and a weak feed read of the seal → island band |

## Fixed since r1 (credit)
- A: the face is big and dominant at 168 px; the circle now has a cream rim and the shoulders run past it at the bottom (r1 fix 2 done). The red and blue blocks are 1.4x bigger, in lines along the river, with shadows (r1 fix 3 done). Line 3 is as wide as line 2 and reads at 360 px (r1 fix 8 done). The route is thicker and no longer points into his ear.
- B: r1 fix 1 done the rule-keeping way (same words, LOST IT ALL now as big as THEY WON). r1 fix 4 done (a blue arrow). r1 fix 5 done (island desaturated with an 1877 seal).
- Spelling: all words correct on both. No flags, insignia or Crazy Horse image. Bottom-right timestamp zone (x>1050, y>615): A = shirt only, B = empty navy. Pass.

## A MAIN: remaining fixes (most important first)
1. **Remove or relocate the Black Hills (truth, a blocker).** The Black Hills lie ~300 km south-east of the battlefield. Here the mound (x≈515-705, y≈95-210) and the BLACK HILLS label (x 490-725, y 55-80) sit just east of Custer's ridge, on the same valley map, at about the scale of a few km. The red village route then ends on them (arrowhead x≈515, y≈205). Read cold, it says "after winning, the Lakota rode into the Black Hills next door". In fact they were losing those hills. History viewers will screenshot this in the comments. This is the over-claim r1 fix 6 warned against ("do not add a BLACK HILLS tag at its end"). Options, best first:
   - Delete the mound and the label. Run the route off the right/top edge, ending in a fading dot, so the journey goes "off the map". The caption already carries LOST IT ALL.
   - If the Black Hills must show, put them at the frame edge as an off-map pointer: a small parchment edge tag "BLACK HILLS ▸" at the right edge (around x 700-760, y 40, clear of the head). Draw no mound and no route ending there.
2. **Background tone.** The terrain went from night slate (r1) to olive khaki at a mean luminance of ~31/255 top-right. It is still dark, but it is green-brown, and the sepia hair (≈x 830-870, y 170-330) now sits on a near-same hue: the head's left edge separates less than in r1. The recipe is "dark map of the real region (night tones, faint relief)". Either go back toward the r1 slate (hue ~200°, sat ~25 %), or keep the olive and add a 3-4 px warm-dark outer glow (#120d06, 60 %) behind the hair edge.
3. **The mound itself (if anything stays there).** A flat dark-green half-dome with tree texture reads as a bush/blob at 168 px (see the 2x sheet). Our maps never show a forest as a dome. If fix 1 option 2 is taken, this goes.
4. **Dead top-right, smaller now.** x 750-1280, y 0-140 is still empty olive. It is acceptable now that the head starts at y≈140. Optional: the route exits through this band (fix 1, option 1), which fills it with meaning.
5. **Blue block 4 placement.** The lone blue block at x≈420, y≈240 sits east of the ridge line, on the route's path, between the village and the "objective". After fix 1 check that it sits where a real unit was (Reno Hill lies south of Custer's line, on the bluffs right of the river, i.e. lower on this map), or drop it.

## B: remaining fixes
1. **The arrow is clip-art.** A flat, light-blue, boomerang-shaped shaft that bends ~70° with a separate stubby triangular head (x≈725-860, y≈395-465). It looks like a dingbat. Marion's arrow is a smooth tapered arc with a glow. Redraw it as one smooth quadratic arc from the seal's right edge (x≈745, y≈470) to the island's left foot (x≈880, y≈480), peaking ~50 px up. Taper the shaft 18 → 10 px, put the head on the same stroke (~34 px), and glow it #7fc4ff, 10 px blur, 60 %. Make it ~1.4x longer: the seal-island gap allows it.
2. **Portrait rim + shadow (r1 B fix 6, not done).** The hair top and the left shoulder sit on navy with no separation. Add the 0c warm rim (2 px, #f2d7a0, 70 %) and a soft drop shadow down-right. Today it still looks slightly pasted at 360 px.
3. **The seal → island band at feed size.** At 168 px it reads as a red dot, a blue tick and a grey triangle with a red dot. The two seals compete (two red discs, equal weight). Make the 1877 seal smaller (≈70 %) and darker/cracked so the eye reads 1876 (bright, won) → 1877 (dark, taken). Grey the island a further 15 % for the same reason.
4. **Label sizes.** LITTLE BIGHORN (y≈595-625) and BLACK HILLS (y≈550-585) are ~2 px at 168 px. That is acceptable (Marion's are the same), but keep LITTLE BIGHORN's bottom ≥ 20 px off the frame edge: it is ~95 px from the bottom now, fine.

## Verdict
- A: fix 1 alone takes it to ~8.5 (delete the mound and the label, route off the edge). With fix 2 it is ~8.7. Without fix 1 it should not ship: it is the only element that misrepresents the history.
- B: fixes 1-2 take it to ~8.3-8.5.
