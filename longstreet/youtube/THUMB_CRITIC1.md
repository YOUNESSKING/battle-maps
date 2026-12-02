# Longstreet #22 thumbnails: harsh critic 1 (vs the published references)

Critic 1 of 2 (PACKAGING_GUIDE 0c item 4). Compared with `reference/thumbnails/ref-A-backdoor-PUBLISHED-grant.jpg`,
`example-A-backdoor-marion-HE_RAN.jpg` and `example-B-grandmaneuver-marion-HE_RAN.jpg`, at 1280x720, in zoomed crops, and side by side at 168x94.
My own crops are in `/tmp/claude-0/thumbcrit1/` (feed_compare.png, A_hair.png, A_shoulder.png, A_blocks.png, B_hair.png, B_move.png).

## Scores and verdicts
| | Score vs published refs | Verdict |
|---|---|---|
| A MAIN (Back Door) | **6.5 / 10** (Grant ref = 9, Marion A = 8) | **FIX** |
| B Test & Compare (Grand Maneuver) | **7.5 / 10** (Marion B = 8.5) | **FIX** |
| Title A + word pairing | rule break (0c item 1/2) | **FIX** |

Spelling is clean on both (HE WAITED. / THEN 25,000 MEN STRUCK / THOROUGHFARE GAP / HENRY HILL / POPE'S ARMY). No flags anywhere, no Confederate
battle flag, no stray rank insignia, no painted soldiers, whole face in frame on both. Confederates blue, Union red, as in the film.

## What works
- A at 168x94: face, red band word and the white arrow all read; it sits in the same family as the Grant and Marion A thumbnails.
- B at 168x94: the strongest of the pair; cream HE WAITED. on navy is the loudest thing in the sidebar strip. B portrait cut is clean (no halo).
- The word itself is a real flip for viewers who know the "slow Longstreet" story, and it is sourced (FACT_NOTES packaging rows).

## Cheap tells and errors found

### Pairing (blocks both thumbnails)
1. **Title A repeats the word.** "The General Who **Waited** and Won" + HE WAITED. = 0c item 1 says "a word that only repeats the title ... is rejected",
   and item 2 says the subtitle states the result and the WORD supplies the how. Here the title already gives away the how, so there is no question
   left between them (Marion: "couldn't catch" + "HE RAN." = how?).

### Thumbnail A
2. **Halo / sticker outline around the portrait.** A pale beige rim 6-10 px wide runs round the hair, the beard and the left shoulder (clear in
   A_hair.png and A_shoulder.png, visible at 360 px). This is exactly the "halo edge" tell 0c forbids; neither the Grant nor the Marion A has it.
3. **Pasted dark panel.** The dark backing behind the portrait starts on a straight vertical edge at about x=960 (top 0-250 px: landscape, then a
   hard-ish vertical change to near-black). The Grant ref blends the portrait into smoke and sky; ours reads as a rectangle stuck on the right.
4. **Blue blocks next to POPE'S ARMY read as Pope's.** The tag (x 330-590, y 295-350) sits on the blue/red boundary, closest to the blue railroad
   line. US viewers expect Union = blue, so the first read is "blue = Pope's army", which turns the arrow into the wrong side's move. The tag must
   sit unmistakably ON the red mass.
5. **The arrow goes behind our own line.** Jackson's blue railroad line runs right across to x~760; the arrowhead crosses that line (x~760, y~280)
   to reach HENRY HILL, which is painted in the hills BEYOND the railroad. Geographically Henry Hill is in Pope's rear, not behind Jackson. Read cold,
   the blue wing loops round and runs behind its own front.
6. **The arrow shape is a U-turn, not a strike.** A fat even-width "U" (right, then straight up) with a blunt tail reads as "turn back". The Grant
   arrow is a tapered, grungy S-sweep with torn edges that clearly drives into the objective. Ours is cleaner/clip-art and less grungy than the recipe.
7. **Red blocks are a jumble.** The two red rows at x 470-770 overlap each other (blocks stacked on blocks), and the lone red group at x 380-440,
   y 390-440 floats inside the blue zone. Grant's blocks are dense, ordered, shaded and sit IN the painting; ours are flat glossy chiclets of
   nearly equal size near and far (foreground blue about the size of the far railroad blue). Pure electric blue (#2a5cff-ish) clashes with the
   sun-washed sepia palette.
8. **Flat, low-drama background.** Midday pale sky, no dark top vignette, no heavy smoke column. Grant has black smoke, fire and a dark sky that
   frames the face; at feed size ours is the washed-out one in the row.
9. Minor truth: open grass fires burn in an empty field top-left (x 150-290, y 160-200) where nothing is fighting; the railroad is drawn as a
   finished track with rails (Jackson held an UNFINISHED railroad grade). A Civil War viewer may notice both.

### Thumbnail B
10. **The payoff icon is wrong for its label and for the film.** The painted icon is a two-storey grey fieldstone house: that is the Stone House,
    not Henry Hill (the Henry house was a wooden house, and in 1862 a ruin from First Manassas). Worse, the film says the Union rearguard HELD
    Henry Hill until dark; a glowing "payoff" on Henry Hill implies Longstreet took it. The film's actual payoff is Pope's army crossing Bull Run at
    the Stone Bridge that night (script m1-5, FACT_NOTES move 1).
11. **HENRY HILL sits under the YouTube timestamp.** The label is at x~985-1215, baseline ~705, i.e. inside the bottom-right duration-badge area;
    at feed size the payoff label is covered. (The Marion ref has the same flaw; do not copy it.)
12. **THOROUGHFARE GAP touches the portrait.** Its first letter starts at x~500, right against the coat edge (x~490); the long label crowds the
    seal and leaves the arrow short.
13. **The arrow is stubby.** ~180 px (x 765-945) vs ~300 px on Marion; with a pale sky-blue fill and weak glow it reads as a small icon, not
    "the move". The march Gap -> field was ~a day long; the shape should feel like a sweep.
14. Portrait: colourised skin is slightly orange/waxy and the beard is over-sharpened (crunchy at 1280); the head is smaller in the frame than
    Marion's helmeted head, so the face pop at 168 px is weaker.

## Numbered fixes
1. **Title A:** change the subtitle so it states the result without the word, e.g. A3 "James Longstreet's Top 3 Legendary Tactical Moves |
   The General Who Smashed Pope at Second Manassas" (vidIQ 88, already scored) or "| The Counterattack That Broke Pope's Army" (score it).
   "Smashed" + HE WAITED. = how? Keep HE WAITED. on both thumbnails.
2. **A portrait rim:** drop the warm rim to a 1-2 px, 25 % opacity inner light only on the lit side (left), erode the matte 2-3 px more, and
   remove the outer glow entirely. Recheck at 200 % zoom round hair, beard and left shoulder.
3. **A dark panel:** replace the vertical gradient with a diagonal smoke fade: start the darkening at x~820 at the bottom and x~900 at the top,
   300 px wide, with a soft smoke texture (as Grant), so no vertical edge is visible above the head.
4. **A tag POPE'S ARMY:** move it onto the red mass, centre ~(640, 395), overlapping the top red row; keep it clear of the arrow (shrink the tag
   to ~220x48 if needed).
5. **A Jackson line:** end the blue railroad line at x~560 (drop the two right-hand blue groups at x 580-760), so the arrow reaches HENRY HILL
   over red/empty ground, not over our own line. Optionally move HENRY HILL to ~(600-800, 85-125), just right of where it is, at the end of the arrow.
6. **A arrow:** redraw as a tapered grungy sweep: tail ~35 px wide starting at the lower-left blue wing (~x 120, y 470), body ~70 px, running
   right and up THROUGH the red line's left end (~x 480, y 430) and on to Henry Hill; torn/dry-brush edges and stronger speckle like Grant;
   no blunt square tail.
7. **A blocks:** fix the overlapping red rows (one clean ladder of 3-4 formations facing the railroad); delete the lone red group at x 380-440;
   scale blocks with depth (far railroad ~70 %, foreground ~120 % of current); add a soft ground shadow and a 15 % multiply of the terrain
   texture so they sit in the paint; desaturate the blue ~15 % and warm the red slightly toward the Grant tones.
8. **A background:** darken the sky 20-25 %, add a top vignette and one dark smoke column behind HENRY HILL (battle smoke, no flames in empty
   fields); repaint or blur the rails into a raw earth grade.
9. **B payoff:** make the payoff true: either the Stone Bridge over Bull Run at dusk labelled STONE BRIDGE (Pope's army crossed it in retreat that
   night), or keep the house but label it STONE HOUSE and change nothing else. Add a FACT_NOTES packaging row for whichever is used. If HENRY HILL
   stays, the icon must be a bare hill with a ruined frame house and the claim reworded "toward Henry Hill" in FACT_NOTES; not recommended.
10. **B label positions:** raise both labels so the baseline is at y~640 (out of the timestamp zone), shift the payoff icon + label left by ~60 px
    (payoff label right edge <= x 1130), and start THOROUGHFARE GAP at x>=530 (or set it at 34 px instead of ~40 px).
11. **B arrow:** lengthen to ~260-300 px with a gentle arc (seal at ~x 600, icon at ~x 960), fill a deeper glowing blue (#5aa8ff core, 18 px outer
    glow) as on Marion.
12. **B portrait:** scale the portrait up ~10 % (head top at y~140, face ~40 % of height), tone the skin down (less orange, -10 % saturation) and
    soften the beard sharpening one step.
13. After the fixes, rebuild `thumb_sheet.jpg` with the feed strip and send both to critic 2 again (0c item 4: repeat until no cheap tell).
