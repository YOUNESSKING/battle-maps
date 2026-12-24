# Critic A (map craft and same hand): ridge bake b3

**Scores:** wide view **5.5 / 10**, closest framing **6 / 10**, **overall 5.5 / 10**.

**Same hand, in one line:** No, not yet. The glyphs, ink, water and road are ours, but the frame as a whole would be noticed as a change of hand: a dark embossed carpet with wreaths of crowns round every opening is not what the desk sheet or Vicksburg look like. That caps the score at 6.

b3 is the first of the three bakes that carries out the "forest nearly everywhere" decision, and it is clearly the right direction. b1 and b2 were open parkland with clumps. What is left is how the forest is painted.

## What I looked at
- All six b3 pictures, plus eight full-size crops of the 5760 sheet.
- The reference board and README, `print_base.jpg` cropped at full size, and the b1 and b2 wide views.
- I did not open `owner_ref_yarmouk.png`, `out_closer_view_1920.jpg` or `snapshot_full_196.jpg` as separate files; I saw them only as panels on the board and on `b3_beside_refs.jpg`.
- I did not lay boxes or smoke on a copy; the readability judgement is by eye and by sampled colour.
- There are no earlier critic reports for the bakes, so the "earlier points" below are the design critic's b1 numbers from the brief.

## MUST-FIX (px of the 5760 picture)

1. **Rings of crowns round every opening (the brief's own "stamped" sign).**
   - Where: the glade at about (1350-1750, 350-650) is a doughnut; the same wreath is at (1650-2000, 1050-1350), (1350-1500, 1750-1950), (4850-5000, 1500-1600), (5050-5200, 2100-2250), (2350-2500, 2600-2700) and (3950-4250, 2750-3200).
   - The same two-crown-deep band, at one width, also runs round the whole bare top, both sides of the brook bottoms and both sides of the road.
   - Why: at wide and at phone size it reads as hedges planted round lawns, which is machine-made and unlike any reference panel.
   - Do: break the rim. Vary its depth from nothing to five or six crowns, leave long stretches where the canopy tone simply meets the open ground with a soft painted edge and no ink, and bunch the inked crowns into a few clumps per opening, as the desk masses are. Cut the number of small glades to two or three; ten are too many.

2. **The canopy surface is an embossed "pillow" relief, at one scale, everywhere.**
   - Where: all forest; plainest at (3700-4200, 2500-3000) and (200-1100, 1300-1900).
   - Why: it looks like pressed leather or a bump-map filter, not paint. The desk sheet has nothing embossed; its surfaces are flat mottled colour with ink on top. This is the main reason the frame reads as a different hand. I measured no repeating tile at 256, 512 or 1024 px, so it is not a repeated cell; it is the uniformity that gives it away.
   - Do: drop the emboss, or cut it to a quarter. Carry the mass with the desk's colour mottling, in broad patches of two or three canopy tones (a warmer oak-olive, a cooler green, a darker hollow tone) 300 to 800 px across. Let crown texture show only as faint ink arcs near the rims.

3. **The inner accent crowns are polka dots.**
   - Where: the whole sheet; worst at (2600-3900, 2300-3100) and (200-1300, 1300-2000).
   - Why: single crowns of one size, each with the same one arc inside, sit at an even dart-throw spacing of roughly 150 to 250 px. That is the "one bush" the owner objected to, now on a carpet.
   - Do: about half as many, in uneven groups of two to seven with big empty stretches between, in three sizes, with a few doubled-up dark clumps like the desk's. Leave none in the lanes where the boxes will climb, mainly the north-west and south-east slopes of the ridge.

4. **The bare top is not the only pale thing, so "pale = the height" fails at 640.**
   - Where: the brook bottoms at (1950-2700, 1250-1750) and (2700-3700, 1000-1300), the bottom at (0-650, 750-1700), and the south-west glades at (1300-2100, 2100-2600) that touch the end of the top.
   - Why: these have nearly the same tone as the crest (I sampled the bottom at about #71713e and the crest at #7c774c). On the phone picture I read three or four pale shapes of equal weight, and the south-west end of the top seems to fork into the glades.
   - Do: make the bottoms and glades clearly greener and darker than the top, about halfway between canopy and crest. Lift the crest to the brief's #8a8455 with the warm stone wash. Close or shrink the glades touching the south-west end so the top ends cleanly in forest.

5. **Hard edges in the relief shading (the brief asked for soft-edged).**
   - Where: a near-vertical shadow edge at x about 3260-3300, y 2150-2750; the edge of the dark lobe south of the top at (2900-3300, 1900-2400); a sharp diagonal near the road at about (3950-4050, 1300-1500).
   - Why: they read as cast shadows from an airbrush mask, not as a slope.
   - Do: feather them over 150 to 250 px. Darkness itself is fine: I measured lit canopy about #3b3c1d against the shaded flank about #35351c, well inside 25 per cent, olive-brown and nowhere near black.

6. **The ridge still does not read as a height at once.**
   - Why: the darkness limit is met, but the result is too weak the other way. The flanks north-west and south-east of the top look like flat forest with a bright strip cut out. What says "hill" now is only the hard lobe of item 5.
   - Do: give the long south-east flank one soft continuous shade band along the whole top, and the north-west flank one soft lighter band, both following the top's outline, with a thin warm light edge on the north-west lip of the top and a soft dark one under the south-east lip. The reference hill on the board (`make_hill.py`) shows the way.

7. **Left frame edge.** A darker vertical strip about 15 px wide with a hard edge at x 0-15, seen at y 800-1400 across the pale bottom (vignette or pad artefact). Remove it; the dive will show it.

## SHOULD-FIX

- **Brook bottoms as corridors.** They are 150 to 250 px wide at near-constant width with parallel hedged sides, so they read as a cleared swathe; the bottom of the small spring branch at (2400-2600, 1250-1700) is as wide as the main one. Pinch them, let the canopy close over the brook in places, and make the side branch a third as wide.
- **Road lane.** Same parallel hedge on both sides for its whole length. Let the canopy tone touch the ruts in places and open to a verge in others.
- **Pine stands.**
  - The big stand at (4300-5300, 900-1600) and the ones at (1100-1700, 1900-3100) are evenly spaced single triangles, each with its baseline tick, and about a third are straw-tan.
  - Evenly spaced tan triangles read as tents or haystacks and compete with the camp. The desk's pines overlap in tight bunches and are mostly dark.
  - Do: bunch them with overlap, keep tan to about one in eight, and make fewer, smaller stands (the brief says about one stand in ten).
- **Pines standing on canopy.** Side-view pines on top of a painted canopy tone is a slight clash of viewpoint. Give each stand its own slightly darker, cooler ground patch so it reads as a stand within the forest.
- **Shadow ticks.** Short brown horizontal dashes stick out to the right of rim crowns onto the bare top, for example along (2900-3300, 1850-2050) and at closest-framing (1920 picture) around (610, 590) and (720, 600). On the desk these are ground hatching under a clump; here they look like stray marks. Drop them on the top's rim.
- **Wagons.** Twelve of them sit at even spacing in a neat arc round the north-east end, about (3450-3600, 1400-1750) and (3150-3600, 1750-1900). It reads as a necklace. Break it into two or three uneven groups at different angles.
- **Tents.** The brief asked for sharp with a thin ink edge; at full size the edges are slightly soft and blurred. They are findable in the wide view and at 640 as pale flecks, which is good. Sharpen the edge.
- **Canopy tone.** At about #3b3c1d it is very close to the ink colour, so the rim ink loses bite, and the whole frame is far darker than panels 1 to 4. Lifting it one step, to about #474a24, would bring the frame nearer the desk and still hold smoke and cream-edged boxes.
- **Glyph size.** At the closest framing crowns measure about 65 to 80 px and pines about 45 px wide and 70 tall, with ink about 3 px. That is at or a little above what I measure on the desk print at full size (crowns about 55 to 65 px), and well over the brief's "about 35 px" for crowns. Take the crowns down about 15 per cent.

## The design critic's b1 numbers, checked

| Point | Verdict |
|---|---|
| Far relief bands cut to a third | Done; they are quiet now. |
| Shaded flank soft-edged, at most 25 per cent darker, olive-brown | Darkness and colour met; **edge still hard** (item 5). |
| Both flanks read as slopes | **Not yet** (item 6). |
| Glyph sizes | Pines about right; crowns still about 15 per cent big. |
| Ground about #686a3a, crest about #8a8455 | Ground is now canopy by decision; crest sampled #7c774c, a little dark; bottoms too close to it (item 4). |
| Tents and wagons sharp and findable | Findable at wide and phone; not quite sharp; wagons too regular. |
| Rocks quiet, four or five outcrops, no confetti | **Done and good.** |
| Water | Still good. |

Against b1 and b2: the top is now clean, bare and club-shaped (it was cluttered with trees and a glowing fire in b1, and buried in b2), the fires no longer glow, and the camp is legible. The scattered-clump parkland is gone.

## Good, keep

- The bare club-shaped top with its soft light lip: the best single thing in the picture, and the camp sits well on it.
- The rock outcrops along the edge of the top, half tucked under the crowns, at about (2300-2500, 2100-2300), (2650-2900, 1900-2100) and (2100-2200, 2350-2450).
- The carved blue brook, its light edge, and the broken dashes on the upper branches.
- The rut road and its crossing at about (3650, 1130).
- The tone variety inside the rim crowns (warm oak-olive beside cool green) at the south-west end, about (1900-2800, 2000-2600). Carry that same variety into the mass itself.
- Dull grey fire rings with no glow.
- Boxes and smoke: cream-edged vermilion and navy and pale smoke should read well on the top and on the canopy tone, once the polka dots are thinned on the slopes.
