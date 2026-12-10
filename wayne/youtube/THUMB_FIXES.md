# Wayne #24 thumbnail fixes after critics 1 + 2 (2026-12-09)
Inputs: `THUMB_CRITIC1.md` (YouTube CTR expert), `THUMB_CRITIC2.md` (history channel art director). Code: `tools/make_thumb_backdoor_wy.py` (A), `tools/make_thumb_v10_wy.py` (B), `tools/make_thumb_sheet_wy.py` (sheet), helpers `tools/cut_wayne_oil_wy.py` (portrait cut-out), `tools/fix_flag_1606_wy.py` (flag repaint). Round snapshots: `youtube/thumb/r1_*`, `r2_*`, `r3_thumb_sheet.jpg`. Word HE PLANNED. on both; title A "... | The Man Who Took Stony Point in the Dark".

## Inputs
- Portrait: Charles Willson Peale, Anthony Wayne, oil c.1783 (PD), Commons `File:Anthony_Wayne_Portrait.jpg` 1280 px thumb (fetched this session: `youtube/thumb/dl/wayne_oil.jpg`). Colour original, NOT colourised. rembg (isnet, u2net_human_seg, birefnet-portrait) cut only the oval, so GrabCut with a hand trimap (`cut_wayne_oil_wy.py`), cropped above the oval's bottom so the shoulders bleed off. A = sepia of it, B = colour, flipped to face the move.
- A background: vidIQ `vidiq_image_generate` (gpt_image_2_6), AI-made painted aerial of Stony Point at night, no people (`youtube/thumb/bg_vidiq_stonypoint.jpg`).
- B payoff icon: vidIQ AI painting of the fort on the rock (`icon_fort_raw.jpg`); it drew the post-1801 Union flag, so the flag was erased and replaced with our 1606 flag, waved and torch-lit (`icon_fort_1606.jpg`).

## Round 1 (critic 1)
A: night grade lifted to moonlit (x0.80/0.88/1.04 + contrast 1.12) and a stronger fire glow so the point reads at 168 px; boxes 32x20 -> 42x26 (blue) / 40x24 (red); arrow tail moved to the head of the south column; tags: STONY POINT · 1779 over the point, HUDSON RIVER moved onto the water.
B: icon's own dark sky colour-matched to the navy (no box edge; flag cloth protected); seal R 80 -> 86; arrow 46/26 -> 58/34 px and longer; icon 440 -> 490 px; THE MARSH label above the seal (was hidden by the epaulette).

## Round 2 (critic 2)
A: infantry X thin and inset so the boxes do not read as St Andrew flags; British garrison 3 -> 4 boxes, same size as the blue.
B: rock under the fort kept (lower icon not colour-matched).

## Final scores
Critic 1: A 8.7, B 8.6. Critic 2: A 8.6, B 8.5. vidIQ score_thumbnail (title A): A 92, B 82.

## Checks (0b item 3)
Spelling: HE PLANNED. / THEN THE FORT FELL / STONY POINT · 1779 / HUDSON RIVER / THE MARSH / STONY POINT. Flags: only the British 1606 Union flag (B); no US flag. No stray insignia (the oil's own epaulette). Whole head in frame on both. No painted people, no lighthouse, no bridge, no modern buildings. 1280x720 JPG, A 402 KB, B 291 KB. Feed strip 168x94 + 360x202 on `thumb_sheet.jpg` next to the Grant/Marion references, the two live Stony Point competitors (Timeline Archives V9OoJX2xNxg, Chronicles of America FQO1YKemZ9o; saved in `youtube/thumb/competitors/`) and two Custer-topic competitors.
Publishing PDF: disclose AI-made thumbnail images (A background, B fort icon) under altered content.
