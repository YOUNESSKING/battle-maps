# Hancock #26 thumbnails: sources + AI disclosure (2026-12-18)
Word: HE CHOSE IT. (twist line on B: WHERE PICKETT'S CHARGE DIED). Files: thumb_A.jpg (MAIN, Back Door), thumb_B.jpg (Grand Maneuver), thumb_sheet.jpg (both + 168x94 feed strip + 360 row + published/Marion references).
## AI-made (vidIQ vidiq_image_generate, GPT Image 2.6) -> disclose as altered/synthetic
- A background: painted aerial/panorama of Cemetery Ridge (stone wall, copse, Round Tops, fences, no people) -> youtube/thumb/bg_vidiq_cemetery_ridge.jpg. The painting is stylised, not a survey-accurate view.
- B payoff icon: painted stone wall + copse of oaks, no people/text/flags -> youtube/thumb/icon_copse_raw.jpg.
- Portrait: colour oil repaint of the LoC Brady glass negative of Hancock (https://www.loc.gov/item/2018666434/, reference tile.loc.gov/.../cwpb/05800/05828v.jpg, PD); face/pose kept -> youtube/thumb/dl/hancock_oil.jpg, cut with rembg isnet (tools/cut_hancock_hc.py) -> hancock_oil_cut.png. A = sepia of it, B = colour, flipped. Repaint shows brass shoulder straps (period rank), no flags/text.
## Drawn in code
Unit blocks (blue Union on the wall, red Confederate line, no white X), grunge arrow, parchment tags, wax seal, gold arrow, band, type: tools/make_thumb_backdoor_hc.py (A), make_thumb_v10_hc.py (B), make_thumb_sheet_hc.py. Fonts Anton, Cinzel, DejaVu Serif Bold.
## Checks / caveats
Spelling checked (HE CHOSE IT. / CEMETERY RIDGE / PICKETT'S CHARGE / CEMETERY HILL). No flags or insignia. Colours: Union blue, Confederate red (same as the film's key). Seal's crossed weapons are bayonet-style blades. The 2 harsh critic agents have NOT been run (no sub-agent tool here): the caller should run them.
## Round 2 (critic 1 r1 fixes, 2026-12-18); r1 images kept as thumb_A_r1.jpg / thumb_B_r1.jpg
- Portrait: shoulder-strap glyphs inpainted out (plain shoulders, no rank insignia) -> youtube/thumb/hancock_oil_cut2.png (cv2 inpaint of the rembg cut).
- A: background zoomed 1.35x on the copse + desaturated/darkened (same AI painting); 36 red painted-in blocks in 3 perspective-scaled brigade rows (no white border, soft shadow, warm grade, dust), 20 small blue blocks on the wall; arrow = Hancock arriving on the ridge; darker vignette + 1.24x portrait; band ends clear of the arm.
- B: confetti blocks deleted; one ivory Cinzel line WHERE PICKETT'S CHARGE DIED; curved sabres on a 20% smaller seal; clean glowing arc; bolder labels + dates (1 JULY / 3 JULY); icon as a floating island; portrait 2 px matte, weaker rim, larger.
- Still not run: the 2 real critic agents on r2 (no sub-agent tool).
## Round 3 (critic r2 + Moulin differentiation, 2026-12-18); r2 images kept as thumb_A_r2.jpg / thumb_B_r2.jpg
- A: cooler/darker ground grade (sky stays warm), sun disc painted out, cannon smoke on the ridge, 9 tight red regiment clusters slanting to the copse (no bars/outlines, dust trails), ONE dense blue line on the wall (field row deleted), PICKETT’S CHARGE tag on the red mass, S-curve grunge arrow onto the ridge, shorter band (ends x~560) with a vertically stretched taller word, portrait +10% on a darker vignette.
- B: word ~+10%, twist line larger, seal moved into the open navy with wax lip/drip + bigger sabre guards, long shallow arc pointing right, island +20%, portrait +13%, rim removed. Twist line now matches TITLES.md: WHERE PICKETT’S CHARGE DIED.
- Not done: dates still under the labels, real critic agents not re-run on r3.
## Round 4 (final critic pass): A troops varied masses + less saturated red, long sweep arrow from the left landing beside (not on) the blue line, blue line irregular on the wall, ground ~25% cooler/darker, head +10%; B flat arc pointing right, island smaller/left of the edge, right labels raised, seal = plain wax with II Corps trefoil (no swords). r3 copies: thumb_A_r4.jpg/thumb_B_r4.jpg are the pre-round-4 files.
