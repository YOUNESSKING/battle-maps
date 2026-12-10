# Wayne #24 thumbnail fixes after the external critics (2026-12-10)
Inputs: `THUMB_CRITIC_EXT1.md` (growth/CTR), `THUMB_CRITIC_EXT2.md` (art director, accuracy). Word **HE PLANNED.** unchanged on both. Previous round kept as `youtube/thumb/r3_thumb_A.jpg`, `r3_thumb_B.jpg`; this round `r4_*` (= `thumb_A.jpg`, `thumb_B.jpg`, `thumb_sheet.jpg`).

## B (Grand Maneuver) - `tools/make_thumb_v10_wy.py`
1. **Seal:** crossed sabres replaced by **crossed muskets with fixed socket bayonets** (walnut stocks, brass lock plate, steel barrel, triangular bayonet blades), drawn at 3x and downsampled (new `musket()` in `glossy_seal`). Seal R 86 -> 90.
2. **Fort:** the log blockhouse + picket fence is gone. New vidIQ painting (`vidiq_image_generate`, AI-made, no people/text/flag): **earthen redoubt on the rocky point with two rows of abatis** (felled, sharpened trees pointing out), torches, bare pole: `youtube/thumb/icon_earthwork_raw.jpg`. Our **1606 Union flag** laid on its pole by `tools/fix_flag_1606_wy.py earthwork` (new mode) -> `icon_earthwork_1606.jpg`.
   Placed ~30 % bigger (640 px, was 490), bleeds off the right edge; the painting's sky is colour-keyed into the thumbnail navy and the left/top/bottom edges feathered: no box edge.
3. **Arrow:** the clip-art blue arrow replaced by `gold_arrow()`: long smooth cubic arc, cream body, gold rim, warm glow, swept-back head flowing from the shaft (no step), rendered at 3x. Tip lands on the fort's **western works**.
4. **Marsh hint** (EXT2 item 7): reed clumps with cattails + moonlit water glints beside the seal, so THE MARSH has a picture.
5. **Text:** labels THE MARSH / STONY POINT 38 -> 50 px with a dark 2 px stroke and stronger shadow; THE MARSH moved above the seal (clear of the epaulette). Sub-line THEN THE FORT FELL 42 -> 52 px, semi-bold stroke, tight tracking (no whole-blank letter spacing), darker shadow. Word moved down off the frame top (gy 26 -> 40), same size class.

## A (Back Door, MAIN) - `tools/make_thumb_backdoor_wy.py`
1. **HUDSON RIVER tag** moved from the land at far left onto the river behind the point (556, 150).
2. **Sweep arrow** now ends at the fort's **western works** (478, 252), no longer over the cliff face; musket smoke moved with it.
3. **Blue columns:** the south column moved up (4x2 at 28, 432) so every box clears the red word band; the north column took the old tag spot on open ground; the causeway feint stays.
4. **Tags ~30 % bigger:** STONY POINT · 1779 36 -> 46 px, HUDSON RIVER 28 -> 36 px.

## Output + checks
- `thumb_A.jpg` 1280x720, 406 KB; `thumb_B.jpg` 1280x720, 313 KB; `thumb_sheet.jpg` remade (`tools/make_thumb_sheet_wy.py`, feed 168x94 + 360x202 rows next to the references and competitors).
- Spelling: HE PLANNED. / THEN THE FORT FELL / THE MARSH / STONY POINT / STONY POINT · 1779 / HUDSON RIVER. Flags: only the British 1606 Union flag (B). No painted people. Face whole in frame on both.
- vidIQ `vidiq_score_thumbnail` (title A, images via the vidIQ library, Timeline Archives id as placeholder videoId as before): **A 88** (was 92; -7 busy, -7 subject dominant), **B 84** (was 82; -9 negative space, -8 complexity).
- Publishing PDF: the B fort icon is now a new AI-made image (vidIQ); keep the altered-content disclosure.
