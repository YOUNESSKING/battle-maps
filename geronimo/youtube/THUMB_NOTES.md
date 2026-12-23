# Geronimo #29 thumbnails: sources, AI disclosure, checks (2026-12-22; 3 critic rounds)
Caption (both, 0c "same words" rule): **NEVER CAUGHT / DIED A PRISONER** (red: PRISONER); A line 3: **WHAT HISTORY LEFT OUT · 1886–1909**.
Files: `thumb_A.jpg` (MAIN, In The Margins merge), `thumb_B.jpg` (Test & Compare, Grand Maneuver navy), `thumb_sheet.jpg` (A+B, then 216x122 and 168x94 feed strips beside 6 real competitor thumbnails, 2x zoom of the 168 px versions).

## Sources (nothing AI-made)
- Portrait (A and B): the real studio photograph of Geronimo kneeling with a rifle, A. F. Randall, 1886 (LoC 2004672097, no known restrictions; often circulated as Wittick 1887, we follow the LoC credit) -> `assets/media/arch_geronimo_1886.jpg`.
  - Background removed with rembg isnet-general-use (`tools/make_thumb_cut_ge.py` -> `youtube/thumb/ge_randall_cut.png`), hard edge, rifle kept.
  - Tone only (sepia / warm tone, shading, rim light). No repaint, no AI retouch.
- Map A: our own painted Style W border-country map (`assets/border_m.jpg` + relief `border_hd_lift.jpg`, rivers from `border_m_water.png`), toned in code.
- Map B: our own `usa` map (land mask, rivers, relief), navy, geo-true placement of both seals.
- Drawn in code: route line, Skeleton Canyon ring, unit blocks, oxblood disc and gold ring, caption strips (Anton), wax seals, gold arc, labels (Cinzel).
- Scripts: `tools/make_thumb_margins_ge.py` (A), `tools/make_thumb_v10_ge.py` (B), `tools/make_thumb_sheet_ge.py` (sheet). Run from `geronimo/`.

## What the pictures claim (FACT_NOTES)
- A: the route runs from the Sierra Madre through Skeleton Canyon (1886) and on TO FLORIDA. Blue blocks = US cavalry (in Arizona, and behind the band in the Sierra Madre), red = the band. Positions are schematic.
- B: seal SURRENDER · 1886 · SKELETON CANYON -> seal PRISONER OF WAR · 1909 · FORT SILL (he died there a prisoner of war on 17 February 1909).
- No flags, insignia or tribal symbols.

## Critic scores (CLICK / OVERALL; brief and reports in `critics/`)
| Round | Critic | A | B |
|---|---|---|---|
| 1 | 1 | 7.8 / 7.9 | 8.2 / 7.3 |
| 1 | 2 | 7.4 / 7.6 | 8.4 / 8.2 |
| 2 | 1 | 8.2 / 8.3 | 8.6 / 8.5 |
| 2 | 2 | 8.0 / 8.1 | 8.6 / 8.5 |
| 3 | 1 | 8.5 / 8.6 | 8.6 / 8.6 |
| 3 | 2 | 8.4 / 8.5 | 8.7 / 8.6 |

Final verdict (both critics): A stays MAIN, B is the Test & Compare default (the only navy tile among the competitors). No must-fixes.

## Round fixes
- Route pinned through the Skeleton Canyon dot; map clutter and the stray dotted line removed; blue blocks moved onto the trail; blocks bigger; soft oval portrait replaced by a hard cutout.
- B: the untrue iron gate replaced by the 1909 prisoner-of-war seal (Fort Sill prisoners lived in open villages); navy map added; flatter gold arc; rim words on both seals; caption pulled in from the edge.

## Open (optional polish the critics noted)
- A: map still sepia in a sepia feed; SKELETON CANYON · 1886 hard to read at 168 px.
- B: the 1886 seal touches the rifle and shirt edge; seal rim words only read at full size.
- A competitor uses the same photograph (colourised), so the caption and map have to set us apart.
