# Thumbnail critic: John Stark, 30 Dec (8.5 passes)

Compared at 168x94 with the published Grant and both Marion thumbnails. Pixels are on the 1280x720 image.

**A = 6.0 FAIL. B = 6.5 FAIL.** The word is right: HE QUIT. is short, true, a real contradiction, and readable at 168 px in both. The pictures around it fail.

## A (main)
Works: word band; big face; the time stamp only covers the coat. The ring of blue round red reads at 320 px.
Fails: the BENNINGTON tag is on the wrong place; it is a flat board with boxes beside Grant's burning city; three rivals for the eye (red disc, red band, box ring).

1. **MUST: tag and arrow are false.** By `places.json` and the script's crop, Bennington is at (736,479), the brown cluster half hidden by the disc. The tag (205,44) and arrow tip (415,88) sit beside Cambridge, N.Y. (336,7). Baum's hill is at (517,302), but the red boxes are centred on (395,285). Shift the crop to x0 about 2608, y0 about 1459: hill at (330,270), town at (549,447). Put the tag there at about 36 pt, centre (545,455), and drop the blue box that it hits.
2. **MUST: the arrow runs away from the enemy.** It should start on the Bennington side and hook round into the back of the red group, about (600,400) over the top to (230,250). Check the side against the film's battle scene.
3. **MUST: remove the red disc** (710-1280, 45-645). It is not in the recipe, halves the force of the band and covers the town. Use dark, as on Grant.
4. **MUST: cut-out errors.** Coat ends in a straight vertical cut at x 726, y 650-720; paper-white sliver beside the cheek at (1185-1210, 380-480); crown is faceted at (900-1160, 22-60). Bleed the shoulder off, trim, smooth.
5. Recipe gaps: add the second tag (BAUM or BURGOYNE'S MEN) by the red group; use smaller blocks in formations, not seven loose 82 px boxes; darken the map and add smoke at the hill for depth.

## B (test)
Works: cleanest read of the two; face looks into the story; MARCH to AUG explains the word quickly.
Fails: infographic, not a payoff. Eight small words and two equal seals; the recipe asks for one line and one painted object.

1. **MUST: time stamp.** In the sidebar it covers roughly x 980-1270, y 585-710 (estimate), so it hides BENNINGTON (947-1223, 605-660). Keep all text above y 570.
2. **MUST: replace the AUG seal** (1085,438) with a lit painted payoff, such as the captured cannon on the hill, about 260 px wide, label BENNINGTON above y 570.
3. **MUST: cut the captions** (639-831 and 947-1223, 540-660). One Cinzel line under the word at about (885,310): THEN HE WON BENNINGTON. Keep the red seal as the start.
4. Portrait: sepia engraving where the recipe asks for colour; dot pattern looks like a banknote on the forehead (290-400, 90-200). An oil repaint that keeps the face needs paid credits: owner's yes first. Same white sliver at (465-495, 380-480) and faceted crown.
5. Arrow (828-1005, 358-437) is short and its tip is hidden under the gold seal. Make it longer, tip clear of the object. Darken the blue towards the reference navy.

## Truth
- HE QUIT., MARCH / LEFT THE ARMY, AUG / WON AT BENNINGTON: supported (FACT_NOTES lines 23, 43, 42).
- titles.txt A misquotes the letter: "bound in honor to leave the service". FACT_NOTES has "in honor bound to leave the service". Fix.
- titles.txt B note gives "some 900 men" as fact. FACT_NOTES line 21: DISPUTED, Stark's count; Burgoyne admitted about 400. Say whose count it is.
- The portrait shows an old man; he was 48 at Bennington. Acceptable (known likeness), but never caption it 1777.
