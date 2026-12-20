# Little Bighorn #27 thumbnails: sources, AI disclosure, checks (2026-12-19; round 2 2026-12-20)
Caption (both, 0c "same words" rule): **THEY WON / THEN LOST IT ALL** (red: LOST IT ALL, the twist); A line 3: **WHAT HISTORY LEFT OUT · 1876-1980** (plain hyphen, as in OWNER_DECISIONS 0).
Files: `thumb_A.jpg` (MAIN, In The Margins merge), `thumb_B.jpg` (Test & Compare, Grand Maneuver navy), `thumb_sheet.jpg` (A+B, 360x202 and 168x94 feed strips next to generic dark mock tiles, 2x zoom of the 168 px versions).

## Sources (nothing AI-made)
- Portrait (A and B): the real photograph *Sitting Bull*, D. F. Barry, Bismarck, Dakota Territory, c.1883 (LoC dates the same image 1885, item 94506170), Wikimedia Commons, public domain -> `assets/media/arch_sitting_bull_barry1883.jpg`.
  - Background removed with rembg isnet-general-use (`tools/make_thumb_cut_lb.py` -> `youtube/thumb/sb_barry_cut.png`). The model drops the two pale feathers standing above his head (they sit on the backdrop), and they are left out: the frame crops them anyway. A hand-traced feather mask was tried (`tools/make_thumb_feathers_lb.py` -> `sb_barry_cut2.png`, NOT used: at feed size the cropped feathers read as a pale blob).
  - Tone only: greyscale -> warm sepia, small contrast lift. No repaint, no colourization, no AI retouch; face and features are the photo's pixels.
- Map A: our own painted Style W map `assets/lbwide_m.jpg` (Little Bighorn valley, river from `lbwide_m_water.png`) + relief `lbwide_hd_lift.jpg` (Mapzen/AWS terrain, open data), graded to night tones in code.
- Map B: the same lbwide river mask + relief lines on navy.
- Drawn in code: route line, glowing dot, unit blocks, red circle, caption strips (Anton), wax seal (plain wax, embossed "1876", no symbol), glowing arrow, the Black Hills island (pine silhouette + mist + glow), labels (DejaVu Serif Bold on A, Cinzel on B).
- Scripts: `tools/make_thumb_margins_lb.py` (A), `tools/make_thumb_v10_lb.py` (B), `tools/make_thumb_sheet_lb.py` (sheet). Run from `littlebighorn/`.

## What the pictures claim (all true; FACT_NOTES)
- Blue cavalry blocks on the ridge (Custer's battalion) and on Reno Hill, red blocks at the village: the battle positions on our map (positions approximate, from the map's GEO points).
- The red route = the village's trail after the battle, south up the valley then east toward the Black Hills. **Symbolic** (the Black Hills are ~300 km east, off this map); no label on A says where it ends.
- B: seal "1876" at LITTLE BIGHORN -> BLACK HILLS: the Black Hills were taken by the Act of 28 Feb 1877 (19 Stat. 254; FACT_NOTES line 95). The island is a stylised icon, not a map.
- No Crazy Horse image anywhere (no authentic photograph exists). No flags, no insignia, no tribal symbols.

## Checks (3 rounds, looked at full size and at 360/168 px)
- Spelling: THEY WON / THEN LOST IT ALL / WHAT HISTORY LEFT OUT / LITTLE BIGHORN / BLACK HILLS / 1876 / 1876-1980.
- Face readable at 168x94 on both (A face ~272 px hairline-chin = 38% of height, ~45% with hair; B ~300 px).
- Caption legible at 168 px (line 3 on A is small at 168, as on the Margins thumbnails; readable at 360).
- Nothing clipped except intentional bleed (portrait shoulders off the bottom/left; the circle runs off the bottom on A).
- Bottom-right timestamp corner: A = portrait shirt only (no text, no key detail); B = empty navy.
- Round fixes: r1 -> smaller head, bigger visible red circle, removed the misleading "BLACK HILLS" label at the route end on A, thicker route; feathers faded then dropped; B seal/arrow/island regrouped away from the portrait, island redrawn as a forested massif, twist line bigger and bolder.

## Open / doubts
- The 2 harsh critic agents (0c) have NOT been run (no sub-agent tool here): the caller should run them on `thumb_sheet.jpg`.
- B's island is a generic forested massif (the real Black Hills dome shape was tried from `hills_hd_lift.jpg` but read worse).
- A shows Sitting Bull without the feathers he wore in this sitting (cut-out choice, not a change to the photo's subject).

## Round 2 (critics r1: A 7.6/6.9, B 6.5/7.3); r1 files kept as thumb_A_r1.jpg / thumb_B_r1.jpg. Caption words unchanged (owner's choice).
- A, less In The Margins copy / more our look: background is now our warm painted lbwide map (ochre, darkened, painted relief, carved river with dark banks), not blue-grey relief; unit blocks ~2x longer (50x27 px, i.e. 3-4x area) in clean lines parallel to the fitted river course with soft shadows (4 red on the west bank = the village, 3 blue on the east bluffs = Custer, 1 blue = Reno Hill), no confetti; our gold hairline (date-plate brand mark) on the caption strips and under line 3; line 3 tracked to the line-2 width.
- A portrait: 1.12x (face 305 px hairline-chin = 42%), hairline ~25 px higher, deeper red circle (168,16,20) with a thin cream rim, bleeding off the right and bottom (no wedge, no map sliver); contrast lifted, matte eroded 1 px, faint warm edge light. Still the real Barry photo, tone only.
- A route: ~10 px, wobblier, now ends on a small dark pine dome with a carved Cinzel "BLACK HILLS" label (symbolic destination, drawn in code); kept >= 45 px above the caption.
- B: hierarchy swapped: THEY WON smaller cream Anton, THEN LOST IT ALL full-width Anton with LOST IT ALL bright red + dark outline (reads at 168 px); seal/arrow/island 1.3x; arrow now cool blue (not gold); island greyed and cold with a small "1877" wax seal (the 1877 Act), no warm halo; BLACK HILLS label bottom ~y 598.
- Still open: critic 2's idea to make line 1 "THEY BEAT CUSTER" was NOT applied (owner's words kept). The critics have not re-scored round 2.

## Round 3 (final; critics r2: A 7.9/7.8, B 7.6/8.2); r2 files kept as thumb_A_r2.jpg / thumb_B_r2.jpg. Caption words unchanged.
- A truth fix: the Black Hills mound and its label are deleted from the valley map. The red route now runs off the top edge (east/upper right) and ends on a small cream Cinzel edge tag "TO THE BLACK HILLS" + a drawn arrow (top band, clear of the face and the timestamp corner). The lone Reno Hill block is dropped (it sat on the route, in the wrong spot).
- A brand mark: oxblood circle with a thick gold ring (~8 px gold between dark hairlines) instead of the thin cream rim.
- A map ~13 % brighter (warm painted map), with a soft dark glow behind the head so the sepia hair separates.
- B: the arrow is one smooth tapered glowing gold arc (cubic, ~1.6x longer, from the top of the 1876 seal to the island); the LITTLE BIGHORN label is dropped (the seal says 1876); BLACK HILLS label bigger (58 px, bottom ~y 605, clear of the timestamp zone); seal + island ~1.1-1.2x; the 1877 seal smaller and dulled so 1876 (bright) -> 1877 (dark) reads; portrait gets a warm top/left rim light and a stronger soft drop shadow.
- Still nothing AI-made; the portrait is the real Barry photo, tone only. Critics have not re-scored round 3.

## Final nit (A only; final critic scores: A 8.6 / 8.0, B 8.3 / 8.7); r3 A kept as thumb_A_r3.jpg
- The route now leaves the village heading east-south-east (the Black Hills lie SE) and runs behind the portrait at the circle's left edge (y ~300-330), never over the face; it no longer exits through the top edge.
- The tag "TO THE BLACK HILLS" + arrow is rotated to the route's angle (~6°), sits just above it with its arrow pointing the same way, and is bolder (Cinzel 31 px with a 2 px same-colour stroke + dark halo) so it reads at 360 px.
