# Critic 1 (map craft), round 2

Picture judged: `rounds/r2_map_5760.jpg` (5760 x 3240), with `r2_wide_2880.jpg`, `r2_wide_with_live_labels_2880.jpg` (lettering and scale bar judged there) and the three close frames. Positions are px of the 5760 picture unless marked otherwise; they were read off full-size crops and are good to about 30 px. Compared again with `map_six_places/print_base.jpg` at full size.

## Score: 6 / 10 (round 1: 4.5)

A real step. The sheet now has about eight kinds of growth instead of two, the faces are gone, the halos are gone, the ground is the home map's calm olive, the crest is clean and the camp is no longer two ruled rows. But the owner's complaint is only half answered: there are more kinds, yet each kind is still one recipe repeated a hundred times, and round 2 brings new faults of its own (see-through crowns, trees standing in the road and in the water, a road that stops dead at both ends, an upside-down name). It is not yet "the same hand" as the home map print.

## Round-1 points: gone, improved or still there

**Must-fix**

| # | Round-1 point | Round 2 |
|---|---|---|
| 1 | Only two tree drawings; faces; one pine | **Improved, not gone.** Kinds now: single broad crown, three-lobed clump on a forked trunk, tall narrow crown, small sapling with three leaf balls, round-headed young tree, bare snag, fallen trunk, two or three pine forms. The faces are **gone**. But each kind is one recipe (new must-fix 1). |
| 2 | Boulders, confetti pebbles, the "v" tuft | **Mostly gone.** The black ovals, the stone circle at the south-west end and the confetti are gone; the crest is painted bare ground. What replaced them repeats again, but quietly (should-fix 1). |
| 3 | Line too thick and black, ground too loud | **Ground: gone** (calm olive, close to the print). **Line: improved, still there.** It is now dark brown, but still one unvarying weight of about 5 to 7 px, and in `r2_close_camp.jpg` it still reads as marker pen (must-fix 2). |
| 4 | Halos and smudges around pines | **Gone.** None found. |
| 5 | Water a uniform tube, blunt ends, rill not joined, rill a perfect arc | **Still there, one part fixed.** The rill now joins the branch. Everything else stands (must-fix 4). |
| 6 | Road crosses the branch with nothing drawn; road plain | **Barely improved.** A few pale stones at the crossing; the road has a faint centre strip. New and worse: it now stops dead at both ends (must-fix 3). |
| 7 | Camp is two sprites | **Improved.** Tents turned every way in loose groups, one marquee, fires, wagons with tilts and poles parked in an arc. Small faults remain (should-fix 3). |

**Should-fix**

| # | Round-1 point | Round 2 |
|---|---|---|
| 1 | Relief airbrushed; ruler-straight shadow edge | **Improved.** The south-east shadow edge is now broken into lobes. The lesser ground is still soft airbrush (should-fix 4). |
| 2 | South of the crest a wall of crowns | **Still there**, and the whole sheet is now about as full (must-fix 5). |
| 3 | Boulders on the crest fight the boxes | **Gone.** The crest is calm. |
| 4 | Mixed viewpoints | **Gone.** Everything is now seen from the side, as on the home map. |
| 5 | Lettering sizes, colours, ground under names | **Changed, not settled** (must-fix 6, should-fix 5). |
| 6 | Scale bar lost in trees | **Improved.** Readable now; still on trees (should-fix 5). |
| 7 | Tree shadows a hard offset copy | **Replaced by something as mechanical**: a straight bar under every tree (must-fix 1). |

## MUST-FIX

1. **More kinds, but every kind is still a stamp (whole sheet).**
   - Every broad crown, single or clumped, carries the same "Y" fork drawn inside it and a few small arcs top left. See (0-1200, 0-800): about forty crowns, forty identical forks.
   - Every clump stands on the same trunk: two parallel legs that split into a V under three lobes, e.g. (760,220), (470,560), (290,520) in that window and (4300-5000, 2400-2800). It reads as a pair of trousers, and it is the most repeated new shape on the sheet.
   - Every tall narrow crown has the same notched two-point top and the same three or four diagonal slashes. In the west block (0-1200, 1200-2000) there are about fifty, differing only in size and tint; the notched tops read as ears.
   - Every sapling is three pale balls on a stick (about twenty in 2000-3000, 200-800 alone). They are the most cartoon mark on the sheet and nothing like the home map.
   - Under every single tree lies the same straight, horizontal, hard-edged dark bar running off to the right. A ruled bar at one angle and one opacity, several hundred times, is the clearest "made by a routine" sign in the picture. The home map uses a few short, uneven ground strokes.
   - The turned trees are still the same drawings filled orange or yellow.
   - Do: within each kind vary the build, not only size and tint. Drop the fork from most crowns (show limbs only on half-bare ones); give trunks different leans, some hidden by the crown; break crown outlines differently (lobed, ragged, flat-topped, lopsided); replace the bar with two to four short uneven strokes, different per tree; redraw the sapling as a thin young tree, not balls on a stick; let some crowns truly overlap as a mass, as the print does at print_base (2800-3300, 1500-1950).

2. **Digital giveaways: see-through crowns and one uniform line.**
   - Crowns are partly transparent. The stream shows through them at (170,1520), (230,1450), (2420,1420), (2130,1560); crowns in the ridge shadow show each other's outlines through the fill at (2500-2900, 2400-2500) and (4750-4900, 2500-2600). Paint is opaque: what is in front hides what is behind.
   - The outline is one constant width everywhere, with round ends: it is a vector stroke, not a pen. At `r2_close_camp.jpg` (frame 1000-1500, 50-350) the pines and tall crowns look like clip-art.
   - The ground carries an even sprinkle of small embossed pimples over the whole sheet (clear in every close frame, e.g. `r2_close_sw.jpg` frame 0-900, 0-300). It reads as a bump filter. The print's ground is soft blotches and fine grain with no relief dots.
   - Do: make every fill opaque; vary line pressure and let lines break; thin the line by about a third in the close framings; remove the emboss and use the print's grain.

3. **The road stops dead at both ends, and trees stand in it.**
   - North end: a rounded cap at about (2150,205). South end: a rounded cap at about (5530,2670). In round 1 it ran off both sheet edges. A road that ends in a rounded stub in open woods is plainly a drawn stroke, and a dead end besides.
   - A sapling grows in the middle of the road at (5090,2420), a pine overlaps it at (4990,2390), and crowns lie across it at (3530,1040) and (3680,1100), the last one hiding the ford itself.
   - The surface is still a flat tan ribbon with a smooth, even edge: no ruts, no wear, no bends for the ground.
   - The ford at (3690,1145) is a handful of pale blobs; the stream's dark banks run straight through the road, so the road still reads as passing under a blue tube.
   - Do: run the road off the sheet at both ends; clear every tree off it and off the ford; paint two pressed ruts with a grass centre and uneven edges as on the print; at the ford open the banks, widen and pale the water into shallows, and take the ruts down into it.

4. **Water is still a tube.**
   - Long Branch and the west stream keep one width from end to end with an even dark bank line on both sides, e.g. (3300-4100, 850-1300) and (0-420, 1200-1750).
   - Long Branch still ends in a blunt round head at (2000,1675).
   - The rill is still one smooth arc from (2620,1260) to (2830,1750); it ends at the spring in a flat cut, with no pool visible in the paint, and meets the branch in a dark knot at (2620,1260).
   - Trees stand in the water (see 2).
   - Do: taper each head to a thread, narrow the upper reaches, give the banks an irregular carved edge and the channel small bends, paint the spring as a pool, clean the junction.

5. **Too full: the sheet is wall-to-wall trees.** In the wide view the only calm ground is the crest and a narrow apron north-west of it (about 2000-2500, 1900-2400). South of the crest (2200-4000, 2300-3240), the whole west (0-1800) and the east are packed, crowns touching. The sources say large, widely spaced trees. Unit boxes at the foot of the south, east and west slopes will stand on outlines and trunks. A broad crown is about 200 to 260 px wide, bigger than a unit box (about 213 x 135 px at 5760 in the closest framing) and five times a tent. Do: thin by a third to a half round the foot of the ridge, in an irregular ring where the boxes will form; make most trees smaller and keep only a few great ones.

6. **"the road" is upside down** in `r2_wide_with_live_labels_2880.jpg` (about 2530-3000, 370-660 at 5760 scale): it reads from right to left, feet up. Turn it to read left to right along the road.

## SHOULD-FIX

1. **Rock is quiet now but repeats.** The crest ledges are about ten near-identical zigzag cracks of the same length with the same shadow line, all laid along the ridge: (2910,1990), (2760,1990), (2690,2100), (2840,2105), (3030,2090), (2580,2165), (2500,2260), (2370,2250), (2230,2365), (2400,2370). The slope outcrops are one small lumpy outline repeated, e.g. (2350,2220), (1960,2225), (2130,2275), (2010,2290). Vary length, shape and direction; add two or three longer slabs.
2. **Grey tree-shaped rocks.** The grey upright blob among the tents at (3455,1780), and others along the shadow edge, have the outline of the tall narrow tree filled grey. They read as a grey tree or a standing stone in the camp. Redraw as low rock or remove.
3. **Camp details.** Each tent has a hard black offset shadow like a sticker; the fires are flat black star blots at (3495,1612), (3420,1720), (3225,1758), (3622,1550) that read as holes or insects; tents are near one size except the marquee. Soften the shadows, paint the fires as a ring of stones with ash and a little worn ground, add one more tent size.
4. **Relief beyond the ridge is still airbrush.** Soft dark bands with no form remain: the dark arc wrapping the south-west end and north-west foot of the ridge (in `r2_close_ridge.jpg` about frame 250-350, 130-480) reads as a stain or a ring shadow, not a ravine; the ravines of both streams are only darker ground. Give them a lit side, a shaded side and a bed.
5. **Lettering and scale bar** (live labels). The face and cream fill are good and match the print. But there are three sizes ("Long Branch" and "Ferguson's camp" large, "the road" middle, "the spring" small) and two colours (pale blue for water names, cream for the rest, which is defensible, so keep it, but settle two sizes). "Ferguson's camp" lies over dark crowns in the ridge shadow and "the spring" over pines. The scale bar is the right length and legible but its dark segments merge with the trees behind and an orange crown sits against its right end. Clear a calm patch under each.
6. **Fallen trunks** are plain tan rectangles with a ruled edge, e.g. (2130,1350). Draw them as trunks.

## Good, keep

- The ridge still reads at once as a narrow height with a bare pale top, lit north-west face and shadowed south-east face, and the shadow edge is now lobed. The crest is clean and calm: boxes will stand on it well.
- The calm, low-saturation olive ground: now in the print's family.
- No faces, no halos, no confetti, no stone circle, no black boulders.
- One viewpoint throughout, matching the home map's convention.
- Several kinds of growth and a believable mix: pines gathered on the north slope and east, tall crowns in the west, a few turned trees, snags and fallen trunks.
- The camp's loose layout, the marquee, the wagon arc on the broad north-east end.
- The lettering face, and names and scale bar as live labels.
- No softness or compression artefacts at the three close framings; no texture tiling found by eye.
- Nothing the sources rule out.

## In one line

From one bush and one pine to eight kinds of tree, each still drawn by one routine: vary the build inside each kind, make the paint opaque and the line a pen line, thin the trees round the foot of the ridge, finish the road and the water, and turn "the road" the right way up.
