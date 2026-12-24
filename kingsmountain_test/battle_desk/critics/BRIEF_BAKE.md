# Critics' brief for the ridge bakes (b3 onward). The same brief every round.

**What is judged.** One painted map: the Kings Mountain battle ridge, full frame, for a military-history film. The film dives from its
"home map" (a painted desk sheet the owner calls phenomenal) into this map, and the battle is then played on it with unit boxes and musket
smoke. The picture is baked by `kingsmountain_test/battle_desk/bake_ridge.py` from the channel's existing paint kit.

**The owner's words, to weigh above everything.** On the first attempts: "that map is not right ... he used only one bush, one type of
trees. No, because there's roads, there's multiple different types of everything." Then: "it's reinventing the wheel ... looking at only
one reference and getting a lot wrong." He wants the battle map in the hand the channel ALREADY has.

**THE SPEC (read it first; where anything here differs, the spec wins):** `research/style_tests/battle_map_refs/README.md`, the 13 points under "THE SPEC". Points marked OWNER are the owner's decisions: do not push back against them (few trees at the ridge, no desk, the smoke unchanged).

**Look first at the reference board:** `research/style_tests/battle_map_refs/REFERENCE_BOARD.jpg` and its `README.md` (panels 1 to 4 are
the target hand; panel 6 is what not to do). Open the full files too: `research/style_tests/roads_towns/owner_ref_yarmouk.png`,
`research/style_tests/map_six_places/out_closer_view_1920.jpg`, `research/style_tests/map_six_places/print_base.jpg` (crop it at full size),
`research/style_tests/full/snapshot_full_196.jpg`.

**THE SAME-HAND QUESTION (it caps the score):** put the round beside panels 1 to 4 at the same scale. Could this frame sit in the
Vicksburg reference film or on the desk sheet without anyone noticing a change of hand? A picture that fails this cannot score above 6,
whatever its detail.

**A decision already taken BY THE OWNER (do not reopen it; judge how well it is carried out).** The sources say the slopes were
timbered almost to the top in open timber with little undergrowth, and the country around was forest. Two bakes showed that (b2: a
wooded belt on the slopes; b3: forest everywhere). The owner looked and said: "You shouldn't put a lot of trees at the ridge. It doesn't
look right." So from b4 on: the top bare; on the slopes only a thin open scatter (single trees and a few small groups with the painted
ground between, lighter than the big woods, thinning toward the top), enough that "from tree to tree" is still true to the eye; open
ground kept round the foot of the ridge so it stands free; the country around painted the desk sheet's way (wood masses and stands with
open painted ground between them, calm, none crowding the ridge). The ridge must be the calmest, clearest place in the frame, carried
by its relief (gentle shade on both flanks, the club shape, the rocks), not by trees. Do not ask for the belt or the forest back. Unit
boxes (about 71 x 45 px on a 1920 frame, vermilion and navy with a cream edge) and smoke must sit calmly on the ridge and round it.

**Pictures of the round (folder `kingsmountain_test/battle_desk/rounds/`, TAG = the round):** `TAG_ridge_bake_5760.jpg` (the sheet, crop
it at full size), `TAG_ridge_bake_wide_2880.jpg` (the battle's wide view), `TAG_ridge_bake_closest_1920.jpg` and
`TAG_ridge_bake_closest_sw_1920.jpg` (the two closest framings, 1:1 print pixels), `TAG_ridge_bake_phone_640.jpg`, `TAG_beside_refs.jpg`.
Earlier rounds and their reports are in the same folders; say for each earlier point whether it is gone, improved or still there.

**Numbers a design critic set on round b1 (check them):** far relief bands cut to a third, the ridge's shaded flank soft-edged and at
most 25 per cent darker, olive-brown, never near black, both flanks reading as slopes; glyphs at the closest framing no bigger than the
desk print's (pines about 45 px, crowns about 35 px, ink about 2 px); ground about #686a3a with the desk's mottling, the crest lighter,
about #8a8455; tents and wagons sharp with a thin ink edge and findable in the wide view and at phone size; rocks quiet, in four or five
outcrops along the edge of the top plus boulders on the slopes, no confetti; the water was good.

## Critic A: map craft and same hand
Judge as a map painter. The same-hand question first. Then: does anything look stamped, repeated, airbrushed or machine-made (even
spacing, rings of trees round glades, hard-edged masks, a repeated texture cell)? Does the ridge read at once as a height with a bare
top, at 1920 and at 640? Is there the variety the owner asked for (kinds, sizes and tones of growth, rock, water, road), carried inside
the forest? Would boxes and smoke read on it? Hold-up at the closest framings.

## Critic B: viewer and historian
Read it cold for three seconds: what is it, where is the high ground, where would men climb, where is the camp? Then the history. The
map's own source table is `kingsmountain_test/battle_desk/GROUND_SOURCES.md`; check its claims and anything drawn that it does not cover
(you may search the web: National Park Service studies of Kings Mountain National Military Park, the Army staff-ride handbook, Draper
1881). Known facts to hold it to: the top about 600 yards long, 60 yards wide at the south-west end and 120 at the north-east, about
60 feet above the ground around, bare; oak, hickory, chestnut and poplar with a little pine (about one stand in ten); the brook small;
a spring on the north-west side; a dirt road through the gap at the north-east end; tents and wagons on the broad north-east end; no
track drawn up to the top (how the wagons climbed is unknown); 7 October, about three in the afternoon, so no glowing fires and no
autumn colour; nothing modern. Lay a few boxes on a copy if it helps you judge readability.

## The report (both critics)
Markdown, saved as `critic_A_TAG.md` or `critic_B_TAG.md` in `kingsmountain_test/battle_desk/critics/`, and returned as your final
answer. A score out of 10 for the wide view and one for the closest framing against "could sit on the desk sheet unnoticed, true to the
ground, nothing stamped" (9 = nothing that matters left to change), then ONE overall score; the same-hand answer in one line; MUST-FIX
(what, where in px of the 5760 picture, why, what to do); SHOULD-FIX; good, keep. Only what you actually saw; say what you could not
check. Do not edit any other file in the repository.
