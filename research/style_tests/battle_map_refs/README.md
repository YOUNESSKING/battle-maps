# Battle map in the desk-map paint: the reference board and the recipe (2026-12-24)

> **CLOSED, 2026-12-24.** The owner stopped this test after three attempts: "Stop. I mean, the old one that's actually in the film are
> better." The Kings Mountain film's own baked maps are now the locked default (STYLE_LOCK 2k). Nothing below is a rule; it is kept as a
> record of what was tried and why it failed (a new map was painted where the film's recipe should have been run). The orchestrator's
> repaint script and round pictures are on the branch `claude/battle-map-refs`, the test's own rounds on `claude/test-kings-mountain`.

**Why this exists.** After the Kings Mountain film the owner said the battle's map and boxes are the weak part and the map on the
desk is "phenomenal": "Can you recreate the battle using the map in the [desk]? The same box..." Then, on the first test paintings:
"that map is not right... he used only one bush, one type of trees... there's roads, there's multiple different types of everything.
This shouldn't be on a desk... we dived in, so the battle shouldn't be on a desk." And: "it's reinventing the wheel... I think it's
looking at only one reference and getting a lot wrong." And for the boxes: "use the ones that are in the desk... or something that
you think might look even better."

**So:** the battle fills the frame (no desk, lamp or props), painted in the hand we ALREADY have, on the true ground, with the boxes
of the desk scenes. This is a test: STYLE_LOCK 2g stays the locked battle look until the owner approves a change.

## THE SPEC, as decided so far (one place; where an earlier message differs, this wins)
Owner's decisions are marked OWNER; the rest are the orchestrator's readings of critics and sources.
1. **No desk in the battle** (OWNER: "we dived in, so the battle shouldn't be on a desk"). The painted map fills the frame: no desk
   edge, lamp, props, wooden blocks or desk watch.
2. **The paint is ours** (OWNER: "reinventing the wheel"): assembled from the tools below, judged against panels 1 to 4 of the board.
3. **The ridge is the clearest place in the frame** (OWNER: "You shouldn't put a lot of trees at the ridge. It doesn't look right").
   Top bare. Slopes: only a thin open scatter of single trees and a few small groups, lighter than the big woods, ground showing
   between, thinning toward the top. No belt, no fused wood on the slopes. A clear margin of open ground round its foot. (The sources
   say the slopes were timbered, "open timber with little undergrowth"; the thin scatter is the owner's reading for the look and keeps
   the narration's "from tree to tree" true to the eye.)
4. **The country around: the desk sheet's way.** Wood masses and stands with open painted ground between them; calm; not a sea of
   forest and not an even sprinkle. Variety (OWNER: "multiple different types of everything") lives in tones, crown sizes, old and
   young growth, a few pine stands (about one in ten: oak, hickory, chestnut and poplar country), rocks, glades. No autumn colour.
5. **The ridge as a landform:** the top about 60 yards wide at the south-west end and 120 at the north-east (club-shaped), about 60
   feet high; gentle shade on BOTH flanks so both read as slopes, nothing near black (at most about 25 per cent darker, olive-brown), a
   lighter north-west face; no airbrushed bands elsewhere; rocks in four or five outcrops along the edge of the top, boulders on the
   slopes.
6. **Water and road:** a thin brook rising at the foot of the ridge (not a river); the old road narrow, wandering, through the gap at
   the north-east end, marked approximate; no track drawn up to the top (how the wagons climbed is unknown).
7. **The camp:** sharp kit tents and wagons with a thin ink edge on the broad north-east end, large enough to be found in the wide
   view; at 3 in the afternoon a little smoke, no glowing fires. One hand and one light (north-west) for trees, tents, wagons, stones.
8. **Sizes and colour:** glyphs capped at the desk print's size at the closest framing (pines about 45 px, crowns about 35 px, ink
   2 px); ground about #686a3a with the desk's mottling; the top lighter than the grass (about #8a8455), not greyer.
9. **Boxes** (OWNER: "use the ones that are in the desk... or something that you think might look even better"): option 1 the desk
   scenes' boxes lying on the map; option 2 the same box as a thin counter whose thickness can be seen at phone size. Colours 2h.
10. **Framing:** shown both straight down and with a slight tilt (no desk in frame either way); the owner chooses.
11. **Smoke** (OWNER: "smoke no... I've spent a lot of money perfecting this version"): the approved smoke, unchanged.
12. **Mechanics to show on the sheet:** ink drawn live for each charge and where it stopped; Ferguson's whistle as a ripple if
    sourced; white pennants at the surrender; the losses as an inked ledger slip; the time slip; the light circle on the action.
13. **Order of work:** the map first (the painter's two critics to 8.5, then the orchestrator's two to 9), then the sheet for the
    owner, then, only with his yes, an animated test. Nothing is rendered or spent before that.

## Look at all of these before painting: `REFERENCE_BOARD.jpg`
| Panel | File | What to take from it |
|---|---|---|
| 1 | `../roads_towns/owner_ref_yarmouk.png` and its zooms `ref_hill_zoom.png`, `ref_river_zoom.png`, `ref_road_zoom2.png`, `ref_roads_zoom.png`, `ref_town_zoom.png` | THE OWNER'S OWN REFERENCE, a battle map: painted olive ground with soft light, a hill as soft painted relief, a carved grey-blue river, thin dark roads, a painted town, small rock and bush marks, and unit boxes drawn as counters with a little depth, lying on the map and turned along their line |
| 2 | `../full/snapshot_full_196.jpg`, `snapshot_full_1878.jpg`, `reference/style-reference-living-map.mp4` | our main style (2d + 2e + 2f), built to match panel 1: woods as masses seen from above, painted towns, camps, rut roads, hills |
| 3 | `kingsmountain/build/sheets/sheets_2j_proof.jpg` (the "closer" panels), `../map_six_places/out_closer_view_1920.jpg` | the desk sheet up close: the paint the owner calls phenomenal. Real relief under everything, hardwood crown masses, pine stands, open ground between them, rut roads, towns, quiet names |
| 4 | `kingsmountain/build/sheets/desk_a_boxes_proof.jpg` | the boxes the owner wants: lying on the map, lit and graded with it |
| 5 | `kingsmountain/` map `kmridge` (2g) | the TRUE ground: the ridge, the wooded slopes, the bare crest, the branch. Keep the ground, replace the paint |
| 6 | the test's rounds 1 and 2 | NOT THIS: side-view cartoon trees with trunks stamped over everything on flat mustard ground. It is a different style, however many tree kinds it has |

Also: `reference/style_w/` and `reference/style-reference-stylew-tunnelhill.mp4` (Style W woods and a battle), and
`research/look_lock_stylew/LOCK.md` (the approved smoke and battle furniture: unchanged).

## The recipe: assemble, do not invent
Bake the ridge sheet with the same tools that made the desk sheets, at the battle window. Layer by layer:
1. **Ground and relief:** `kingsmountain/tools/print_style_km.py`, `make_B` steps 1 and 2 (our green over a warm ground, the REAL DEM as a
   hillshade lit from the north-west, high ground turning to a warm stone wash; note its trick of shading the low Kings Mountain range
   three times so it does not vanish), with `kingsmountain/tools/relief_km.py` and `../roads_towns/hills/make_hill.py` for the ridge
   itself. Use the finest DEM the bake chain has for `kmridge` (`kingsmountain/tools/bake.py`, `bake_km.sh`, `MAP_BRIEF.md`).
2. **Woods, with the variety the owner asked for, in OUR glyphs:** the clump painter (`research/style_tests/make_style_w.py`, "clump
   centres by dart throwing", and `../map_six_places/make_map.py`, `pine` and the dome clumps): hardwood crown masses of different
   sizes and tones, pine stands on the dry spurs, thin scattered trees at the wood edges, brush speckle on the slopes. Seen from above,
   as on panel 3. Open ground between the masses; lanes where a road passes; the crest bare. `print_style_km.py` step 3 shows how the
   desk sheet prints that woods layer.
3. **Water:** `../roads_towns/rivers/make_rivers.py` (carved blue with the light edge), as on the sheets.
4. **Roads and tracks:** the rut-road paint (`../roads_towns/roads/`, `kingsmountain/tools/print_roads_km.py`), only from a sourced
   trace; if none can be stood behind, say so on the sheet.
5. **Ground life:** `../roads_towns/texture/make_texture.py` (rock clusters, stones, worn ground): ledges and boulders on the crest
   and the steep faces.
6. **The camp:** `../banners_units_camps/camps/make_camp.py` (tents, wagons, the trampled patch), only where the sources put it.
7. **Boxes:** the desk scenes' boxes from `kingsmountain/units.json` (STYLE_LOCK 2h colours), lying on the map. For the "even better"
   version start from the counter drawing in `../banners_units_camps/units/units.js` (made after panel 1). 2f forbids block
   FORMATIONS, not a single box drawn as a counter.
8. **Smoke, banners, slips:** the approved ones, unchanged.

## How to judge a round
Put the round beside panels 1 to 4 at the same scale and ask: would this frame sit in the Vicksburg reference film or on the desk
sheet without anyone noticing a change of hand? Give the critics this board and that question; a picture that fails it cannot score
above 6, whatever its detail. Bar for the owner: 9 from both of the orchestrator's map critics.
