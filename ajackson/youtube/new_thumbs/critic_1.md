# Critic 1: Jackson "HE DUG." thumbnails v2

Scores: A 6.0, B 6.5, C 8.0. Pick: C.

## Shared problems
- Light is wrong for 8 Jan 1815: all three are low-sun dusk/sunset glow. Battle was dawn, fog lifting, grey-blue/pale gold; red coats against a fogged grey field would also pop harder than orange-on-orange.
- Same flat oil portrait pasted on every variant: no rim light, no shadow, face lit frontally while scene is lit from the sunset side. Grey-green hair/forehead texture looks canvas-cracked and muddy. Edge is a soft dark vignette (hides fringe but reads "pasted"). Size OK (face ~1/3 height).
- None follows 0c variant A (parchment tags, our unit blocks, one grungy arrow, red brush band, sepia portrait) nor B (navy map, seal, blue arrow, payoff icon). They are painted-soldier scenes. Recipe deviation should be an owner decision.
- No place tags or labels: nothing says New Orleans / Chalmette.

## A aerial wall (6)
- Feed: "HE DUG." reads (bottom-left, 200px cap height, black outline) but the scene is a small, busy smoke line; word sits on grass texture, fine. Least intrigue: no visible enemy attack.
- Accuracy: sailing ships at sunset on the river are off (no ships in the battle), wall ablaze along its whole length = oddly staged, dead redcoat in foreground fine. Mississippi/swamp flank present (swamp at right is a dark blob).
- Artefacts: tiny gun crews acceptable; ships' rigging odd. Portrait very dark right side, rim missing.

## B redcoats march (6.5)
- Best story (dig then attack) but two text lines: subline "THEN THE BRITISH ATTACKED" is ~28px, illegible in feed and spoils the twist; word sits over the brightest orange sky, contrast weaker.
- Redcoats at lower-left: faces blurred, muskets bent/doubled, legs smeared at x 0-150. Wall is a thin featureless strip with fire; cane stubble field is correct for Chalmette. Huge empty brown foreground (y 450-720) = wasted space.

## C behind the wall (8)
- Strongest: huge word (x 520-1230, y 25-250) on the lightest sky = max contrast; portrait left facing into the scene; American line firing behind a timber-topped earth rampart, canal in front, red columns beyond, swamp cypress top-left: the whole story in one frame. Reads at 168x94.
- Artefacts: right-edge soldiers/cannon wheel mushy, a few hats/muskets doubled, redcoat line tiny and thin (they are what makes "dug" meaningful).

## Ordered fixes (apply to C)
1. Relight/grade to dawn: cool the sky to grey-gold, add fog layer over the field (white 25-35% at y 250-450), reduce sunset orange saturation 20%.
2. Rebuild portrait integration: 2 px hard matte, warm rim light (#ffb35a, 6 px, left or sunset side), drop shadow 12px/60% black, lift face 10% brightness, clean forehead texture (dodge/blur 2 px).
3. Enlarge/redden the British column: scale up 1.5x, push saturation to a clean red (#c4261d) so "attack" reads at feed size.
4. Repaint or mask the right-edge soldiers and cannon (x 1100-1280, y 380-600) to remove double muskets/blur.
5. Add a small torn-parchment tag "CHALMETTE" (or "NEW ORLEANS") top-left under the cypress to anchor place; keep word unchanged. Drop B's subline.

# Round 2 (v3)

Scores: C_MAIN 7.5, B 8.0. Verdict: B ready to publish (yes); C not yet (tricorns). Swap: B is now the stronger feed thumbnail.

Round-1 findings:
- Dawn light/fog: FIXED in both (cool grey-blue, lifting fog, cypress flank).
- Portrait integration: MOSTLY FIXED (rim light, shadow, clean edge, size good). Repaint reads as an older general with Jackson's swept grey hair and gaunt cheeks, but skin is smooth/waxy and the face is slightly longer and more "generic handsome" than the Jarvis face. Acceptable; do not push further.
- British column: FIXED, scarlet, big. B's redcoats are crisp (shakos, crossbelts, white trousers correct for 1815).
- B subline removed: FIXED. Empty foreground: fixed by close redcoat backs.
- Place tag: not added (optional).
- Right-edge soldiers/cannon in C: replaced.

New problems:
- C: gunners wear TRICORNS (Revolutionary-era); 1815 US gunners/militia wore round hats, shakos or caps. Must fix: repaint hats (x 0-420, y 290-410) or crop them out. Gunner at x 360-520 has a long musket/gun merge. Redcoat column is tiny/fogged, "attack" is weaker than B.
- B: defenders are specks (fine), wall is flat; one redcoat at x 560-640 has smeared legs. Minor.
- Word contrast: both fine (cream, 6 px black outline) and distinct from the competitor strip in feed_mock.

Must-fix before publish: C tricorns only. B has none.

# Round 3 (v4, Marion recipe)

Scores: A_MAIN 7.5, B_gm 8.5. Verdict: B ready after the cannon turn (small); A not yet (arrow).

Fidelity: both copy their Marion reference closely (A: red torn band + speckled Anton bottom-left, sepia portrait right with bleed, 2 torn tags, blue/red blocks, one grungy arrow. B: navy hairline map, colour portrait left, huge Anton + Cinzel line, seal, blue arrow, icon, 2 labels). Both read at 168x94; the word and portrait carry, tags are unreadable at feed size as in the reference.

A problems:
- Arrow is the main fault: it runs along the wall toward the house, so it means "something moves along the wall". Marion's arrow is the hero's move. Replace with one shorter wide arrow from the blue wall line out across the canal toward the British blocks, or a short sweep along the wall from the river end (x 60-200) to the swamp end; do not point at the house.
- British blocks are tiny, in 3 stiff vertical stacks (they attacked in columns, fine) but sit far from the wall and look arbitrary; add a 4th/5th column and angle toward the wall. Blue line is thin; thicken (about 2x height) so the wall is a defended position.
- Dawn: low sun over river with pink sky reads sunset; shift sky to cooler pale gold and add fog over the river. Wall/canal read as a paddy field; darken the rampart, add a visible canal strip in front.
- Portrait: sepia is good and large, but the face is longer and more generic than Jackson; left edge is a rough torn-looking hard cut, acceptable. Black panel behind portrait matches the reference.

B problems:
- Cannon muzzle and flame point left along the wall's long axis. Rotate so it fires toward the left-front/outward over the canal (toward the viewer-left), or flip the icon so the flame points away from the seal arrow's source.
- The icon is a smooth clay/3D render and cleaner than Marion's painted island; add texture/grain and the 12 px warm glow to match.
- Seal "NEW ORLEANS" at start is fine (city defended); label sits tight to the shoulder, move 15 px right.

Must-fix: A arrow direction; B cannon direction.

# Round 4 (v6 fight)

Score: MAIN "THE WAR WAS OVER." 7/10; alt "PEACE WAS SIGNED." 6/10 (flatter, less contradiction).

At 168x94: band text and portrait carry; map detail becomes a red/orange smear, tags unreadable (acceptable, as in references).

Must-fix:
1. Blue arrow: it points down at the British debris but starts above the wall, overlapping the blue block line; reads as "Americans hit the British", OK, but it is small/thin and crosses the tag. Make it 1.5x wider, start at the wall, end in the red cluster.
2. Fight in motion: debris blocks fly and muzzle flashes work, but 3 red arrows (two cut off at the band) are ambiguous; shorten to one broken main arrow with a visible snap, rest as scattered blocks.
3. Clutter: two tags + 2 arrows + flashes + band is busy; drop "BRITISH CHARGE" tag or move it clear of the chin/collar (it touches the portrait).
4. Darker lower-right area is empty; push debris/smoke there or crop portrait lower.
Nice: warm rim light on the wall, fewer flashes, tighter tag.

# Round 5 (v7)

Score 8/10. Ready: NO (one small fix).
The curved red arrow ending in a spark, with the head lying detached beside it, reads as "the charge broke at the wall"; it is the strongest element and survives at 168x94. Clutter is down, the tag no longer touches the portrait, and the blue arrow is bigger and clearer.
Must-fix:
1. The snapped head points up-right toward the spark but sits left of the break and looks like a second arrow. Rotate it about 30 degrees to tumble away downward, and leave a visible gap of about 40 px.
2. The blue arrow overlaps the wall blocks and the muzzle flash; shift it 40 px left so it sits clear.
3. The arrow's tail runs behind the portrait shoulder; shorten it by 60 px or end it clear of the coat.
