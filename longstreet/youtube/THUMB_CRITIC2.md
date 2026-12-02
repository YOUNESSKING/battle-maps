# Longstreet #22 - thumbnail critic 2 (harsh, vs the competition)

Judged: `thumb_A.jpg` (MAIN, Back Door recipe) and `thumb_B.jpg` (Test & Compare, Grand Maneuver recipe), against PACKAGING_GUIDE 0b + 0c,
the competitor thumbnails in `thumb/competitors/` (Footprints in History "TRAITOR?", History Gone Wilder "Lee's Old War Horse",
Kings and Generals "2nd Manassas 1862", Warhawk "First Manassas") and `thumb_sheet.jpg`. My own 168x94 strip of all six side by side:
`/tmp/claude-0/thumbcrit2/feed2x.png`.

## Scores (0-10, "does it win the click next to these?")

| Thumb | Score | Verdict |
|---|---|---|
| A (MAIN, Back Door) | **6 / 10** | **FIX** |
| B (Grand Maneuver) | **7 / 10** | **FIX** (small fixes; at feed size it is already the stronger of the two) |

Competitor reference points: Footprints "TRAITOR?" 8/10 (huge tight face, yellow shout word, painted battle; but Confederate battle flag
and a generic AI face), History Gone Wilder 5/10 (text boxes, flat B&W), Kings and Generals 6/10 (brand recognition carries it, small
Lee), Warhawk 5/10 (busy, title text). The one we must beat is "TRAITOR?": it is the same man, the same beard, the same warm sepia
palette, and its face is roughly twice the size of ours on A.

## The word: HE WAITED.

- Readable at 168x94: **yes on both**. B is the cleanest word in the whole strip (cream on navy, ~45 % of the frame width). On A it is
  readable but the speckle texture and the band edge eat some contrast; still clearly "HE WAITED."
- Does it flip "Longstreet was slow"? **Only half.** The 0c test asks the word to contradict the belief. "HE WAITED." does not
  contradict "Longstreet was slow"; on its own it CONFIRMS it (it reads like the charge sheet, the same lane as "TRAITOR?"). The flip
  ("waiting was the weapon") lives in title A ("...Waited and Won") and, on B, in the sub-line "THEN 25,000 MEN STRUCK". So:
  - **B carries the flip by itself** (word + twist line + seal-to-objective arrow). Good.
  - **A does not.** A has no twist line (recipe), so a viewer who sees only the thumbnail gets "he waited" + a landscape. The only
    payoff cue is the white arrow, which is not loud enough. A depends entirely on the title to make the word a contradiction.
  - Compared with Marion's "HE RAN." (an action verb a legend is not supposed to do), "WAITED" is a passive, low-energy verb. It is
    still the right word for this story (true, sourced, ties to the title), but the image has to supply the energy.
- Pairing: both thumbs show Second Manassas. Neither fits title B ("Hidden Railroad ... Hancock's Corps in the Wilderness"). If title B
  is tested, it is a title-only test on A; say so in Test & Compare (the metadata already notes this - keep it).

## Thumb A (MAIN) - what is wrong

1. **Face too small, too much coat.** The face is ~1/3 of the height, but the portrait shows the whole torso and two columns of buttons;
   half the portrait area is grey uniform. Grant's published reference crops tight (forehead to collar, face ~45-50 % of height) and so
   does "TRAITOR?". At 168x94 our Longstreet face is about the smallest face in the strip. This is the main reason A loses to TRAITOR?.
2. **Unit blocks look cheap (sticker tell).** Close up (`/tmp/claude-0/thumbcrit2/A_bl.png`) they are flat, saturated, glossy
   rectangles with identical size near and far, floating on open grass, not along the roads (0c asks "along the roads ... with shadows").
   The Grant reference blocks are muted, dense, perspective-scaled and sit IN the painting. Ours read as game UI pasted on a painting.
3. **The scene is calm.** Sunny, golden pastoral field; two small smoke plumes far away. Grant's reference and every competitor show
   fire/smoke/action. Next to "TRAITOR?" (charging cavalry, smoke) ours reads as a landscape, not a battle. Context is recognisable as
   "19th-century America" but not instantly as "Civil War battle" - the blocks are the only war cue.
4. **Colour key will be misread.** Every Civil War viewer assumes blue = Union. On a thumbnail with no key, blue blocks sweeping around
   red blocks read as "the Union flanks the Confederates". Our film rule (Confederates BLUE, Union RED) is respected, so do not swap the
   colours, but the thumbnail must disambiguate (see fix 4).
5. **"POPE'S ARMY" tag is ambiguous.** It sits between the blue railroad line and the red mass, touching the blue line; at a glance it
   labels the blue troops. It must sit on the red.
6. **Arrow shape.** A U-hook that turns straight up reads like an "undo/return" icon; Grant's is a long S-sweep that travels through
   the scene. Ours also starts in empty grass below the blue groups instead of out of them.
7. **Portrait panel seam.** Faint vertical dark panel behind the portrait with a visible soft band at x~870-960 (crop
   `/tmp/claude-0/thumbcrit2/A_edge.png`); acceptable, but the landscape horizon visibly "stops" there. No hard halo on the cut-out
   (the 11 px erosion worked); the light rim on hair/beard is fine.

Passes: spelling (HE WAITED. / HENRY HILL / POPE'S ARMY), no flags, no Confederate battle flag, no stray insignia, face fully in frame,
no painted soldiers, true to the film (Second Manassas 30 Aug counterattack toward Henry Hill).

## Thumb B - what is wrong

1. **Empty middle.** The centre third of the frame (between face, word and the seal) is bare navy with hairlines. The move (seal ->
   arrow -> house) is crammed into the bottom-right corner at ~1/4 of the frame; at 168x94 it is a red dot and a smudge. In the Marion
   B reference the payoff object is larger and glowing.
2. **Wrong payoff object (buff tell).** The icon is a grey FIELDSTONE farmhouse labelled HENRY HILL. The Henry House was a wooden frame
   house and had been wrecked in the first battle (July 1861); the stone building near the field is the Stone House at the
   turnpike crossroads, not on Henry Hill. Civil War commenters will call this out. Make it a hilltop with smoke/guns, a ruined frame
   house, or relabel nothing and show the ridge under attack.
3. **Arrow is short and timid.** A small pale-blue arrow over ~150 px. It should be the second-loudest element after the word.
4. **Seal at THOROUGHFARE GAP is the march, not the wait.** True (28 Aug, FACT_NOTES), but the "waiting" happened on Jackson's right
   on 29 Aug; Gap -> Henry Hill compresses two days and ~15 miles. Acceptable; optionally relabel the start "JACKSON'S RIGHT" or keep.
5. Labels THOROUGHFARE GAP / HENRY HILL are unreadable at 168x94 (fine as context) but THOROUGHFARE GAP is long and crowds the seal.

Passes: face pop is strong (colour, sharp eyes, big, faces toward the word) - the best face of ours; word is the most readable in the
whole strip; navy is a clear pattern-break in a sidebar full of sepia Civil War paintings; twist line spelled right and sourced
(FACT_NOTES "Packaging TEST claims"); no flags, no insignia, no painted soldiers.

## Does ours win the click?

- In a sidebar next to "TRAITOR?" and "Lee's Old War Horse": **B stands out more than A** (only navy tile, biggest word). A blends into
  the warm sepia wall (Footprints, HGW and K&G are all warm) and loses the face contest to TRAITOR?.
- Neither beats "TRAITOR?" on raw emotion yet. B is closest because its sub-line answers the accusation ("he waited. then 25,000 men
  struck") - a direct counter-story to TRAITOR? that a Footprints viewer will want to click.
- Recommendation to the owner: keep A as MAIN only if fixes 1-4 below are done; otherwise consider B as the main thumbnail.

## Numbered fixes

1. **A: crop the portrait tighter and bigger** - top of hair near the top edge, face ~45-50 % of frame height, cut at the collar /
   first button row; shoulders bleed off bottom. Shift it so the face sits at x~1000-1180.
2. **A: rebuild the blocks** - desaturate ~25 %, matte (no gloss), perspective scale (far rows ~60 % of near rows), soft cast shadows
   on the ground, denser formations placed on the roads/turnpike and the railroad cut, as in the Grant reference.
3. **A: add war to the scene** - more smoke over the clash where blue meets red, muzzle flashes / small fires on the Union line, a
   darker, warmer grade (less sunny noon). No painted soldiers.
4. **A: disambiguate sides** - move POPE'S ARMY squarely onto the red mass (and away from the blue railroad line); optionally add a
   second small tag "LONGSTREET" on the blue wing at the arrow's start (3 tags is still within the look) so blue = him is unmistakable.
5. **A: redraw the arrow** as a long S-sweep starting out of the blue wing, passing round the red flank and ending at HENRY HILL, wider
   at the base (Grant shape), not a U-turn.
6. **A: soften the portrait panel seam** - extend the landscape under the fade so the horizon does not stop at x~870.
7. **B: enlarge the move** - seal ~1.4x, arrow ~2x longer and thicker with a stronger glow, payoff object ~1.6x, pulled up and left
   into the empty centre so the composition is face | arrow | payoff under the word.
8. **B: replace the stone farmhouse** with a Henry Hill image that is true (hilltop with smoke and guns, or a ruined frame house);
   update the AI-disclosure note if regenerated.
9. **B (optional):** relabel the seal start "JACKSON'S RIGHT" or keep THOROUGHFARE GAP (true); shorten the label tracking so it does not
   crowd the seal.
10. **Both:** rebuild `thumb_sheet.jpg` and re-run the 168x94 strip; confirm the face on A is at least as large as the TRAITOR? face at
    feed size before calling it CLEAN.

Accepted, not a fix: Confederates BLUE / Union RED (film rule), no flags of any kind (the competitors' Confederate battle flags are not
copied), the word HE WAITED. itself (true, sourced, paired with title A) - but it only flips the "slow" belief when the image shows the
strike.
