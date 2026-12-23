# Thumbnail critic 2 (feed + copy risk), round 2: Geronimo #29

Judged at 168x94 and 216x122 (Lanczos downscales viewed 3x, plus a greyscale pass) beside the 6 competitors on `thumb_sheet.jpg`. Coordinator decision accepted: line 3 "WHAT HISTORY LEFT OUT · 1886–1909" and the red PRISONER are the owner's caption, so they are not scored as faults. Only their size and legibility are.

## Truth check (both)
- NEVER CAUGHT / DIED A PRISONER / 1886–1909: true and spelled right (surrendered at Skeleton Canyon in Sept 1886; died a POW at Fort Sill on 17 Feb 1909).
- A: the route now runs through the Skeleton Canyon dot. The border stub and the country labels are gone, so nothing on the map is false any more.
- B: the gate is gone. The 1909 seal reads PRISONER OF WAR / FORT SILL, which is true. `make_thumb_v10_ge.py` places both seals geo-true on the Mercator crop.
- Respectful. Real photograph.

## A (MAIN, Margins merge): CLICK 8.0 / OVERALL 8.1 (round 1: 7.4 / 7.6)
What improved:
- The clutter cut worked. At 168 the left half now reads as strips + one red route + one label.
- The red disc now frames the head clearly, and the head separates from the map in greyscale (round 1's worst fault).

What still fails at feed size:
- **Oval cameo fade:** the portrait's bottom is a soft feathered oval that bleeds pink into the shirt. At 168 the head looks like it sits in an egg-shaped frame, and the red disc is chopped by the right and bottom edges. B's hard cutout is cleaner.
- **Line 3 is mush at 168** (white on black, about 5 px caps). It is legible only at 216.
- **Tiny map items:**
  - The blue boxes are 5–6 px specks and the red blocks about 5 px, so the "hunt" disappears at 168.
  - The SKELETON CANYON · 1886 label is unreadable at 168.
- The arrowhead of TO FLORIDA stabs into the hair and ring: a tangle at 216.
- **Palette:** still one of 6 brown/sepia tiles. The red disc is now the only thing that separates it.

Copy risk: medium-high, unchanged and owner-accepted. The bigger red disc makes A look *more* like In The Margins. What still makes it ours is the painted map, the unit blocks and the gold ring, so keep all three visible.

Top 3 fixes:
1. Replace the feathered oval with a hard cutout. Hold the shirt to the frame bottom with a dark vignette (no pink bleed), and let the hair break out over the top of the ring. Pull the disc in so the right edge cuts less of it.
2. Make line 3 about 20% taller with bolder tracking, so it survives at 168. The words stay as they are.
3. Scale the blue and red blocks to 1.5x and the SKELETON CANYON label to about 32 px caps (or drop "· 1886", since line 3 carries the dates). End the TO FLORIDA arrowhead at the gold ring, not in the hair.

## B (Test & Compare, Grand Maneuver): CLICK 8.6 / OVERALL 8.5 (round 1: 8.4 / 8.2)
What improved:
- Round 1's blockers are all fixed:
  - The gate is gone.
  - The 1909 seal is as big as the 1886 seal, and its date reads at 168.
  - FORT SILL is out of the timestamp corner, which is now empty navy.
  - There is a real navy map underneath.
- It is still the clearest caption and the only cool tile in the strip.

What remains:
- **CAUGHT still runs to x≈1210.** The hover/"watch later" icons sit on its T.
- **Rim text is mush at 168.** PRISONER OF WAR / FORT SILL is unreadable, and the 1886 seal has no rim words at all, so the two seals look unmatched and 1886 has no meaning at feed size.
- **Gold arc:** it climbs steeply and hooks down, so it still reads as a stock hook arrow at 216. #27 B's flatter arc was better.
- **Edges:**
  - The face is cut hard at the left edge.
  - A thin white cut-out halo shows around the hair at 216 (sticker look).

Copy risk: low. It is our own recipe and unlike both the rival and In The Margins. The rival's red PRISONER is the only overlap.

Top 3 fixes:
1. Pull the whole caption in about 50 px from the right edge.
2. Give the 1886 seal matching rim words (SURRENDER / SKELETON CANYON). Set both rims about 25% bigger, or accept that the rims are full-size-only.
3. Flatten the arc into one smooth west-to-east curve from rim to rim (the #27 B shape). Soften the white hair halo into a warm 2 px rim plus a shadow.

## Verdict
- On feed performance B still wins, by about 0.6 CLICK.
- **Feed recommendation:** B as the Test & Compare default, and I would not object to B as MAIN.
- **If the owner keeps A as MAIN per the recipe:** it is now publishable once fix 1 (the cameo fade) lands.
