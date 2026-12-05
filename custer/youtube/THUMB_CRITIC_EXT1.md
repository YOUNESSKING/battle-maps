# THUMB CRITIC EXT1 - Custer "HE CORNERED LEE." (harsh, vs published Grant "Back Door", Marion A/B, Longstreet A/B)

## Scores (CTR potential vs references)
- **A (MAIN, Back Door): 6.5 / 10** - good bones (aerial, tags, sepia face, red band), but the troop blocks and arrow are weaker than Grant's and Longstreet's, and the rank strap is doubtful.
- **B (Grand Maneuver): 7 / 10** - clean, loud word, strong colour face; the payoff icon and the arrow are weak and the small labels die at feed size. It is the better feed thumbnail; A is the better "story" thumbnail.

## Facts / period
1. **Rank (A, must check):** in April 1865 Custer was a brevet major general of volunteers (brevet 19 Oct 1864; substantive rank brigadier), commanding 3rd Cavalry Division. A shows a shoulder strap with ONE star (second star, if any, is cut by the right frame edge). One star = brigadier. Either bring the strap fully into frame with TWO stars, or crop/dim the strap so no star count is readable. B shows no insignia (safe). FACT_NOTES has only "brigadier general 29 Jun 1863"; add the brevet MG line with a source before anything shows a star.
2. Word HE CORNERED LEE. is true per FACT_NOTES (Appomattox Station 8 Apr; cavalry across the Lynchburg stage road; surrender 9 Apr). It flips the belief "Grant/Sheridan/Lee's own mistakes ended it" and pairs with title A (famous result "beat Jeb Stuart" + surprising how). Pass. Softest point: "cornered" is cavalry plus Ord's infantry arriving at dawn; the sub-line must not imply Custer alone forced the surrender.
3. **"THE ROAD WEST" tag (A):** the Lynchburg stage road was at Appomattox Court House, about 3 miles from the station. The tag sits on the station scene. Defensible but loose; rename "LEE'S ROAD WEST" or move it onto an actual road.
4. No Confederate battle flag, no wrong flags anywhere. Red = Confederate, blue = Union, consistent with the channel. McLean House label is true (surrender site), but the icon is a desk with a quill and lamp, not a house: label and image do not match exactly (the desk is a fair metonym; Sheridan bought the table, so keep the desk but consider a brick house front).
5. Uniform: the coat in A has two columns of evenly spaced buttons and no general's grouping (major generals wear buttons in threes, brigadiers in pairs). It reads as an AI-generic coat; at thumbnail size only a student of the war will notice, but the strap star is the one visible tell.

## 0c recipe, point by point
### A
- Background painted aerial, no people: PASS (station, water tower, wagons, rails). But it is a ground-level 3/4 view, not an aerial of the place like Grant's; the plowed arcs on the left are dead space.
- Our unit blocks only: PASS, no painted soldiers. FAIL on feel: the blocks are tiny, sprinkled at random angles, floating on plowed field, not packed along roads/rails in formations with shadows like Grant's. The red blocks are nearly the same hue as the red clay and vanish (colour clash); the blues are few.
- ONE grungy sweep arrow: PARTIAL. It is a short fat stub ending at a wagon, not a long sweep that turns; its torn edge is fine. The tip points at a wagon, not at the road west or at Lee. Biggest improvement available.
- Two torn-parchment tags: PASS, but small. "THE ROAD WEST" touches the portrait's chin/coat edge and is unreadable at 168x94; "LEE'S TRAINS" is fine in position, small in size. Grant's tags are ~35 percent larger.
- Sepia portrait right, face about 1/3 height, shoulders bleed: PASS (face about 45 percent of height, strong). Slight "oil repaint" smoothness; the right edge of the hair has a soft dark vignette that merges with the dark corner (no halo, good). The strap is cut by the frame edge (see 1).
- Word band bottom-left, speckled white Anton: PASS, reads at feed size. Band is thicker than Grant's but matches Longstreet's.
- Cheap tells found: random-looking blocks; red-on-red blocks; stubby arrow; portrait shoulders overlap the band's right end slightly; the empty top-right dark corner is just a smoky vignette.

### B
- Dark navy map with hairline rivers: PASS. Colour portrait left, hat/hair in frame: PASS (hair touches the left edge; acceptable, Marion's did too). Face looks to the right into the text: good.
- Huge cream Anton top right: PASS, but wraps to two lines ("LEE." alone), so the word block is taller than Marion's single line and pushes the sub-line and the move row down and small. Consider a size that fits "HE CORNERED" / "LEE." deliberately, or a shorter word.
- One Cinzel line completing the twist: PASS, but "SURRENDERED" runs over the lamp glow (contrast drops on the last letters), and it gives away the ending; "THEN LEE HAD NOWHERE TO GO" would complete the twist without spoiling.
- Seal + ONE glowing arrow + iconic payoff: PARTIAL. The seal is good. The arrow is short, low-res, with a stair-stepped head (compare Marion's long smooth arrow). The payoff icon (lit desk) is dim and not instantly legible; Marion's glowing swamp tree and Longstreet's bridge are more iconic. The icon's rectangular glow edge shows a faint box where it meets the navy (sticker edge on the right and bottom).
- Labels: bold Cinzel, correct spelling. Pass. "McLEAN HOUSE" and "APPOMATTOX STATION" are about 30 percent smaller than Longstreet's labels relative to the frame; "APPOMATTOX STATION" is wide and crowds the face-side seal.

## Feed-size (168x94) reading
- A: word + face + arrow read; both tags and blocks are mush. Compared with History In Doses (two faces, big text) and Grant's published one, A looks busier and lower contrast in the middle.
- B: word and face read instantly, the highest contrast on the sheet; seal/arrow/labels are specks (same as Marion B, acceptable).

## Concrete fixes, in priority order (scripts: `custer/tools/make_thumb_backdoor_cu.py`, `make_thumb_v10_cu.py`)
1. **A: strap/insignia.** Move the portrait left/up (or crop less at the right) so the whole shoulder strap shows with two stars, or paint it out/darken it. Add the brevet-MG line to FACT_NOTES. (backdoor_cu: portrait paste position near line 82; the repaint source `youtube/thumb/custer_oil_cut.png` may need its strap redrawn.)
2. **A: arrow.** Replace the stub with a long Grant-style sweep that starts in the blue lines at bottom-left, curves along the rail line and ends across the road west past the station, with the tip clear of the wagons. Raise width/length, keep the torn edge.
3. **A: unit blocks.** Fewer, bigger, darker-edged blocks, lined up along the railroad and the road with drop shadows and a consistent angle; make the red blocks a deeper crimson with a light outline (or darken the clay under them) so they do not melt into the ground; add a dense blue column along the road to show the cut-off.
4. **B: arrow and payoff.** Draw the arrow as a long smooth antialiased curve (render at 3x and downsample), larger head; make the McLean House icon brighter and feather its edge into the navy (no rectangle), ideally a lit brick house with the lamp window; move the arrow's start off the seal so the seal does not touch it.
5. **B: text.** Move the sub-line left or lower the lamp glow behind "SURRENDERED" (or change the line); enlarge both place labels by about 25 percent; keep the word block as is. Also in A, enlarge both tags about 30 percent and keep "THE ROAD WEST" clear of the portrait (shift left 40 px, or reword).

Decision hint: ship A as MAIN only after fixes 1-3; if they are not done, B is the stronger feed thumbnail and its fixes (4-5) are cheaper.
