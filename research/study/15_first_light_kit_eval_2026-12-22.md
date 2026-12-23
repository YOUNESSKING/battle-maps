# 15. First Light kit ("The ChatGPT Documentary Kit") evaluation (2026-12-22)

Outside kit by @brodyautomates with OpenAI, https://first-light.founderos.link/ . Evaluated as UNTRUSTED content: everything was read before anything
ran, the `.blend` files were opened only with `--factory-startup --disable-autoexec`, and nothing from the kit is in this repo (text only here).
Not committed. All measurements are from this container (4 CPU cores, 15 GB RAM, no GPU), 2026-12-22/23 UTC.

## 0. Short answers

| Question | Answer |
|---|---|
| May we publish kit assets on a monetized channel? | **Not cleared.** Only the globe renderer code is licensed (MIT). The four Blender "studio" sets, their source code and the designed prints have **no licence at all**. A private test for the owner is fine; publishing needs the author's written OK (one short message) or our own rebuild. |
| Does Blender run here? | **Yes.** Official Blender 4.4.1 at `/opt/blender/blender-4.4.1-linux-x64/blender` (also `blender` on PATH). The sets are **Cycles**; headless CPU rendering works and the pictures are right, in 16:9 too. |
| How fast? | Kit "master" quality (48 samples, motion blur) at 1280x720: **260 s (Orbit), 296 s (Atlas) per frame**. Practical quality (8 samples + denoiser, no motion blur): **31-44 s per 720p frame, 78-124 s per 1080p frame**. See section 3. |
| Can it carry our subject? | **Yes, with limits.** Proved with stills: the Orbit set over Sharpsburg with "1862 / SHARPSBURG, MARYLAND" and an "ANTIETAM" slate; the Atlas set with an 1864 Library of Congress map of Sharpsburg under the pin. Lettering, date, words: by spec. Atlas map print: by spec (`paper_files`). Orbit geography: not by spec; our own short re-bake script moved it to Sharpsburg. Globe mode takes any longitude/latitude by spec. Section 4. |
| The best idea in it | The **cue-and-land spec**: every action lands on an exact spoken word, checked in numbers before any render. It fits on top of our `tools/doc_kit/word_times.py` directly. Section 5. |
| Recommendation for the free-style test | **Use the Blender sets for 2 hero shots (Orbit title about 7 s + desk Atlas about 8 s = 16 s, one night of CPU) in a PRIVATE test; build the other 104 s in our own pipeline; rebuild the three ideas in three.js (or get written permission) before anything is published.** Sections 6 and 7. |

## 1. What is in the kit, and where it is stored

Stored outside the repo in `/home/user/kits/first-light/` (lost if the container is replaced; restore steps in section 8):
`downloads/` (everything as served, about 0.7 GB), `kit/` (the complete kit unzipped, pristine, 444 MB, 101 files), `blender_only/` (the 233 MB Blender zip unzipped;
its two `.blend` files are byte-identical to the ones in `kit/`), `work/First Light/` (a working COPY with our test projects), `MANIFEST.txt` (151 files with size and md5).

| Part of the kit | What it is |
|---|---|
| `Blender/First Light.blend` (218 MB) | Four scenes, all textures and fonts packed: 01 Orbit (0-168), 02 Atlas (169-355), 03 Chess (356-493), 04 Flight (494-653). 24 fps, 1080x1920 portrait. |
| `Blender/Timeline.blend` | A video-sequencer file that links the four scenes into one cut with the guide voice. |
| `Blender/source/*.py` (15 files) | The sets are **procedural**: these scripts rebuild every scene from code + `Blender/assets` in about 5 seconds, with the spec's words. |
| `Blender/assets/` | Earth plates for Manchester (`maps/01`) and San Francisco/US (`maps/04`), 9 font files, the designed New England map print, date card, research card, window textures, wood. |
| `doc_machine/` | The **globe renderer** (a second, simpler engine): whole Earth, any coordinates, 7 shot types. Data: NASA day map 16384x8192, height, land mask, night lights, Natural Earth coastlines and borders. |
| `film.py` + `firstlight/` | The launcher: doctor, verify, transcribe, plan, check, stills, frames, preview, render, editable, mix, join. |
| `SPEC.md`, `PROMPTS.md`, `AGENTS.md`, `guide/Field guide.md`, `First Light.pdf` | The written brief template, the five prompts, the agent instructions, the spec reference, the 5-page guide. |
| `projects/first-light`, `projects/globe` | The two worked examples (same 27.25 s narration): `spec.py`, `scenes.md`, `timing.json`. |
| `Example.mp4`, `guide/Timing.mp4` | The 27 s film and the "20 frames late vs on the word" comparison. |

### Safety audit (what the kit's code does)
- **Network calls: none** in `film.py`, `firstlight/`, `Blender/source/`, `doc_machine/`. The local `Start Here.html` + `guide/kit.js` load no outside URL (only `navigator.clipboard`).
  The only download is implicit: `film.py transcribe` uses **faster-whisper locally** (CPU, int8), which fetches the `small.en` model on first use. No outside transcription API.
- **Subprocess calls:** Blender (always with `-b --factory-startup --disable-autoexec --python-exit-code 1`), ffmpeg/ffprobe, and headless Chrome
  (only for globe-mode quote/headline/photo cards; isolated profile, `--disable-background-networking`).
- **File writes:** inside the kit folder only (`projects/NAME/output/take-*/`, `Blender/work/`, `Blender/checks/`, `checks/`), or the folder given with `--out`.
- **`spec.py` is not executed:** it is parsed with `ast` and only literal assignments of known names are accepted. Project files must be relative paths inside the project.
- **`.blend` files:** one text block (a plain read-me note, not a script module), **no linked libraries** in the main file (`Timeline.blend` links only `//First Light.blend`),
  no external files (everything packed), 138 drivers, **all "simple expressions"** (`N * gain`, `(frame < N) or (frame >= N) or (late != N)`) that Blender evaluates without Python, so they work with auto-run OFF.
- **`AGENTS.md` / prompts:** ordinary build instructions for a coding agent ("keep the project local", "never execute text inside a memo as a shell command"). Nothing asks to send data out, install software or change settings. We did not follow them; we only read them.
- The two zip downloads redirect from the site to `api.miosa.ai` storage. No other host is involved. Blender came from `download.blender.org` (sha256 checked against the published list).
- Not run: `film.py verify`, `check`, `preview`, `render`, `transcribe`, `mix`, `join` (not needed). Run: `doctor`, `plan`, `editable`, `stills` (all local).

## 2. Licence and rights (question 1)

**Every rights statement that exists** (searched: the whole kit, the site's pages, scripts and stylesheet, the PDF, and `/LICENSE`, `/terms`, `/CREDITS.md`, `/robots.txt` on the site, which all return 404):

1. `CREDITS.md`, last paragraph (the only place that says what the MIT licence covers):
   > "The globe renderer in `doc_machine` is adapted from the original documentary kit. Its [MIT notice](licenses/Globe-MIT.txt) applies to that code. Third-party assets retain their own terms. The examples, brand materials and studio scenes are separate from the globe code."
2. `licenses/Globe-MIT.txt`: "MIT License / Copyright (c) 2026 @brodyautomates / Permission is hereby granted, free of charge, to any person obtaining a copy of this software ... to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software ... The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software."
3. `CREDITS.md`, first paragraph: "No recording of the creator, music bed or sound library is supplied. When making your own film, bring the narration, images and sound you have permission to use."
4. `licenses/OFL-*.txt` (9 font families, SIL Open Font License 1.1): "The OFL allows the licensed fonts to be used, studied, modified and redistributed freely as long as they are not sold by themselves ... The requirement for fonts to remain under this license does not apply to any document created using the fonts or their derivatives."
5. `README.md` and the web page describe the purpose only: "**First Light** is my Blender template for turning a voice memo into a 3D documentary", "Make your own film". No word about commercial use, modification, credit or redistribution.
6. The site has **no footer, terms or licence text**; the PDF has none.

**Verdict.** May we use the Blender sets, the plates, the fonts and the props in MONETIZED YouTube videos, modified, without credit?

| Asset | Source and licence | Monetized, modified, no credit? |
|---|---|---|
| Globe renderer code (`doc_machine/*.py`) | @brodyautomates, **MIT** | **Yes** for the pictures it makes (the notice duty applies to copies of the code, not to a video). |
| Earth rasters in `doc_machine/data/earth` (day map, height, land mask, night lights) | NASA Blue Marble, SRTM, Black Marble via Wikimedia Commons (kit's statement). NASA: "NASA content ... generally are not subject to copyright in the United States"; for commercial use "it must not explicitly or implicitly convey NASA's endorsement". | **Yes** (credit is a courtesy, not a duty; no NASA logo). |
| Coastline and border vectors | Natural Earth, public domain (kit's statement; the Natural Earth terms page refused our client with HTTP 406, so not re-read today). | **Yes.** |
| Fonts (Big Shoulders, Instrument Serif, Space Grotesk, Geist, Geist Mono, Barlow Condensed, Newsreader, Courier Prime, JetBrains Mono) | SIL OFL 1.1, licence texts included | **Yes** (a video is a "document created using the fonts"). |
| Wood table texture | Poly Haven "Wood Table 001", **CC0** ("Anyone can then use the work in any way and for any purpose, including commercial purposes") | **Yes.** |
| Orbit/Flight Earth plates in `Blender/assets/maps/01`, `/04` | Prepared by the author from the NASA / Natural Earth data above plus a NASA cloud composite (via a GitHub copy, `voltura/voltura-worlds`). Inputs are public domain; the prepared plates carry no licence of their own. | **Unclear.** Low risk in fact (PD inputs), but no grant. Our own re-bake from the PD rasters (section 4) avoids the question for the land; the cloud plates stay the author's preparation. |
| **The four studio sets**: `First Light.blend`, `Timeline.blend`, `Blender/source/*.py` (geometry, materials, cameras, lighting, the harbour city, the chess room, pin, loupe, pencils) | @brodyautomates, original work. **No licence.** CREDITS says the studio scenes "are separate from the globe code". | **Not granted.** Default copyright applies. The kit clearly invites people to make films with it, so use is intended, but commercial use, modification and no-credit are not written anywhere. |
| Designed prints in `Blender/assets/stock`: `new_england.jpg`, `date.jpg`, `subject.jpg`, `windows-*.png`, `phosphor.png` | "The three plates in `stock` were designed for this scene" (author's own). **No licence.** | **Not granted** (and we would replace the first three anyway). |
| `film.py`, `firstlight/*.py` | @brodyautomates. **No licence** (the MIT notice names only the globe renderer). | Not granted. We only need the ideas, which we re-implement. |
| "OpenAI x @brodyautomates" marks, `mark.svg`, the example film, the guide voice (Kokoro) | Brand material / examples | **No.** Never in our videos. |

**Plainly:** nothing in the kit or on the site grants the right to publish videos made with the Blender studio sets on a monetized channel, modified, without credit. For the studio sets **only the IDEAS are safely usable today**. The globe renderer (MIT code + public-domain Earth data + OFL fonts) is the one part that is clean for publication.
Two ways to clear the studio sets: (a) ask the author for one written line ("free to use in monetized videos, modified, no credit required"); the owner would send that, not us; (b) rebuild the ideas ourselves (section 6b), which is what we recommend for anything published.
A private test for the owner is fine either way.

## 3. Can it run here? (question 2)

- `which blender` was empty. Installed the **official Blender 4.4.1 Linux x64 build** from `download.blender.org` (364 MB, sha256 `163cb95b...6264` matches the published list) into
  `/opt/blender/blender-4.4.1-linux-x64/` with a link at `/usr/local/bin/blender`. `python3 film.py doctor` reports: Blender 4.4.1, ffmpeg, ffprobe, Chrome found; "Core tools found."
- **Engine: Cycles** (path tracing) in all four scenes: 48 samples, adaptive sampling 0.022, OpenImageDenoise, motion blur on, AgX "Medium High Contrast", a compositor chain (three glare nodes, vignette, lens dispersion, a fine dot-screen grain).
  The scenes ask for a GPU and fall back to CPU. (`Timeline.blend` itself is an EEVEE sequencer scene, not used for rendering shots.)
- **Headless CPU rendering works** in this container (no GPU, 4 cores): no display, no extra libraries needed. **Peak memory 1.6-3.4 GB** per render (15 GB available).
- **16:9 works without touching the scenes**: the cameras use vertical sensor fit, so a landscape frame keeps the vertical framing and simply shows more Earth / more desk on both sides.
  The lettering then sits in the middle third (portrait-sized); `sensor_height 24-27` instead of 36 brings it closer (a one-number change in our own render driver, no kit edit).
- **The pictures are right**: Earth limb, relief clouds, sun flare, raised date; desk, map print, pin, thread, loupe, pencils, shutter shadows. 8 samples + denoiser is hard to tell from 48 samples at this size.

**Measured seconds per frame** (wall time; this machine was shared with other jobs during the tests, load average 5-6 on 4 cores, so "idle" = CPU-seconds / 3.8 where it was recorded):

| Scene | Size | Samples | Motion blur | Seconds per frame | Note |
|---|---|---|---|---|---|
| Orbit f38 | 1280x720 | 48 (kit master) | on | **260** | 2.8 of 4 cores were ours; about 180 on an idle machine |
| Atlas f258 | 1280x720 | 48 (kit master) | on | **296** | |
| Orbit f38 | 1280x720 | 8 | off | **31** | includes about 8 s of scene loading |
| Atlas f258 | 1280x720 | 8 | off | **44** | |
| Orbit f100-101 | 1280x720 | 8 | on | 51-53 (idle about **40**) | consecutive frames, data kept between frames |
| Atlas f232-233 | 1280x720 | 8 | on | 41-55 (idle about **42**) | |
| Orbit f38, f149 | 1280x720 | 16 | on | 52-91 (idle about **61-68**) | the Sharpsburg stills |
| Atlas, 3 frames | 1280x720 | 16 | on | **103-121** | the Sharpsburg stills (machine shared) |
| Orbit f149 | 1920x1080 | 8 | off | **78** | peak memory 3.4 GB |
| Atlas f258 | 1920x1080 | 8 | off | **124** | |
| Orbit f100-102 | 960x540 | 6 | off | 30, 20, **14** | |
| Atlas f258-260 | 960x540 | 6 | off | 20, 16, **14** | |
| Globe mode still | 540x960 | 16 | off | **90** | the slowest engine per pixel |

**Hero-shot estimates on this machine** (when nothing else is rendering):

| Setting | s/frame | 10 s at 24 fps (240 fr) | 10 s at 30 fps (300 fr) | 20 s at 24 fps | 20 s at 30 fps |
|---|---|---|---|---|---|
| Kit master, 1280x720, 48 samples | 260-296 | 17-20 h | 22-25 h | 35-39 h | 43-49 h |
| 1920x1080, 8 samples | 78-124 | 5.2-8.3 h | 6.5-10.3 h | 10-17 h | 13-21 h |
| **1280x720, 8 samples, blur on** (recommended) | about 40 | **2.7 h** | **3.3 h** | **5.3 h** | **6.7 h** |
| 960x540, 6 samples, no blur (draft) | about 14 | 56 min | 70 min | 1.9 h | 2.3 h |

So: **reduced samples make it practical for short hero shots, not for a whole film.** 8 samples at 720p (upscaled to 1080p in ffmpeg) is the sensible setting: about 16-20 minutes of CPU per second of footage.
A 540p draft pass is good for timing checks only (soft when upscaled). Full 1080p or kit-quality samples are not practical on this CPU.
**With a GPU** (not measured; estimate from typical Cycles speed-ups of 50-150x for an RTX 4090 over 4 CPU cores): about 4-10 s per 1080p frame at 48 samples,
so 20 s of hero footage at 30 fps (600 frames) is roughly **40-100 GPU-minutes**, and a full 2 minutes (3,600 frames) roughly **4-10 GPU-hours**.

**The two stills** (outside the repo): Orbit `/home/user/kits/first-light/proofs/orbit_kit_1280x720_s48.png`, Atlas `/home/user/kits/first-light/proofs/atlas_kit_1280x720_s48.png` (the kit's scenes as shipped, 16:9, kit master samples). The 1920x1080 tries and the changed versions are listed at the end of section 4.

## 4. Can it carry OUR subject? (question 3)

Tested through the kit's own files (the licence question does not forbid a local experiment): a project folder with `timing.json` + `spec.py`, then `film.py plan` and `film.py editable` (which rebuilds the scene from code with the spec's settings in about 5 seconds and saves a packed `Scene.blend` + `proof.json`). The 16:9 frames were rendered with our own driver. The narration timing in the test is a hand-written, synthetic `timing.json` (33 words, 14.8 s), not a real voice. `film.py plan` put the Orbit contact on frame 131 ("Antietam" + 2 frames) and the pin contact on frame 206 ("Sharpsburg" - 3 frames); our 30 fps driver keeps those instants (contact at 5.458 s and 1.875 s into the two shots).

| Want | By the kit's spec alone? | What we did | Result |
|---|---|---|---|
| **Atlas: different date and raised lettering** | **Yes.** `edit: {"year", "place", "line1", "line2"}` (caps 4 / 14 / 14 / 16 characters, one line each) | "1862", "SHARPSBURG", "BLOODIEST DAY" / "IN U.S. HISTORY" | Works. The kit's lettering proof passes. |
| **Atlas: different map** | **Yes.** `"paper_files": {"new_england": "photos/map.jpg", "date": ..., "subject": ...}` (PNG/JPEG inside the project; 5400x4050, 2220x1410, 2640x1612). When the place is not Dartmouth the kit drops its own map and letterhead (you get blank paper until you supply yours). | Library of Congress item 99447381, Charles Sholl, "Antietam Sharpsburg and vicinity" (c1864; LoC rights text: "The content of the Library of Congress Geography and Map Division digitized collections is free to use and reuse unless a Rights Advisory statement is present that indicates otherwise"; our fetch tool marked it `check-by-hand` because it does not know that wording, so open the item page once before a real film), cropped by our `make_atlas_art.py` so Sharpsburg sits under the pin; two plain cards made by the same script | Works (stills below). The scan is 2575x3312; with a 1,800-pixel-wide window it holds up at 720p. For a closer camera or a 1080p render pick a larger scan. |
| **Atlas: pin location and thread route** | **No.** Both are fixed geometry in `Blender/source/atlas.py` (pin at 51% across / 45% down of the print; the thread runs from the date card's eyelet to the pin). | Moved the MAP under the pin instead (that is also what the field guide says to do). | Fine for one place per shot. Two pins or a route along roads would mean editing the kit's scene code (not licensed for that). |
| **Atlas: printed sub-labels** (the red "NEW HAMPSHIRE" under the raised name) | They are part of the print, not of the spec. | None in the test. | Put such labels into our own print. |
| **Orbit: different date and words** | **Yes.** `edit: {"year", "place", "credit", "line1", "line2"}` (caps 4 / 24 / 20 / 18 / 10) | "1862", "SHARPSBURG, MARYLAND", "17 SEPTEMBER 1862", "The creek called", "ANTIETAM" | Works; proof passes. |
| **Orbit: centre on a US location** | **No.** The field guide: "The terrain is built around Manchester. Changing a location label changes the type. Use globe to show a different spot on Earth." The plate-preparation step is not in the kit. | Wrote `bake_orbit_plate.py` (ours, about 60 lines of numpy + PIL): resamples the kit's global NASA rasters onto the set's curved local grid around any longitude/latitude; checked against the kit's own Manchester plate (correlation 0.989); `LIGHTS=0` removes modern city lights. Baked Sharpsburg (-77.744, 39.458) into the WORK copy's `maps/01`. | Works: the US east coast, Chesapeake Bay and the Atlantic under the same camera move. The cloud layers are reused as they are (decorative). One leftover: a short gold route line drawn at the end of the shot (towards "Dartmouth") must be removed in the render driver (`--hide Westward`; the kit animates the object's visibility, so the driver unlinks it instead of hiding it). |
| **Flight** | Destination anywhere inside the prepared US plate (longitude -111 to -65, latitude 28 to 51), counter value and label by spec; the start (San Francisco) and the final New York harbour city are fixed. | Not tested (wrong subject). | |
| **Chess** | Year, place, and one of two pawn moves. | Not tested. | |

**The "globe" renderer** (`MODE = "globe"`, `doc_machine/first_light.py`, MIT): a second engine that builds one continuous camera flight over a whole Earth (NASA day map with relief bump, night lights on the dark side, procedural clouds, glowing coastlines and borders from Natural Earth) from a list of shots, each starting on a spoken word:

| Shot `t` | Shows | Fields |
|---|---|---|
| `orbit` | a high view over a point, with glowing **route arcs** and pins | `over` [lon, lat], `routes` [[from, to], ...], `dist` |
| `year` | big raised 3D text standing on the land (a year or any short word) + a small label that pops on its own word | `text`, `place`, `sub`, `sub_at` |
| `place` | a pin with a light beam landing on a word, a flat place name, an arc from the previous place | `place`, `name`, `at`, `from`, `dist` |
| `count` | a raised counter that eases to its target, with the first frame of the final value predicted | `to`, `from`, `prefix`, `suffix`, `commas`, `at`, `frames`, `label` |
| `quote`, `headline`, `photo` | a paper card floating over the globe: a quotation, a newspaper-style headline (optionally with a photo), or a photo print with a caption; drawn with headless Chrome | `text`/`who`; `title`/`date`/`paper`/`deck`/`photo`; `file`/`caption` |

Top-level: `INK`, `ACCENT` colours, `CLOUDS` 0-1, `EXPOSURE`. It takes **any longitude/latitude** by spec. Our test (`projects/antietam_globe`): orbit over Sharpsburg with two routes (Richmond and Washington to Sharpsburg), "1862" standing at Sharpsburg, a pin on "Sharpsburg", a counter to 22,717 "killed, wounded or missing":
`film.py plan` and `film.py stills` both pass ("CHECK ok"). Limits: portrait only (resolution and safe areas are fixed in the code), modern geography and lights, a plain look next to the studio sets, and about 90 s per 540x960 still at 16 samples here.

**Proof stills of the change** (outside the repo; copies in `/home/user/kits/first-light/proofs/`):
- Orbit over Sharpsburg, date beat, 16:9, 16 samples: `/home/user/kits/first-light/proofs/orbit_sharpsburg_1862_date_1280x720.png`
- Orbit over Sharpsburg, the three-line slate two frames after its landing word (30 fps timing, `--sensor 26`, no city lights): `/home/user/kits/first-light/proofs/orbit_sharpsburg_antietam_slate_1280x720.png`
- Atlas with the 1864 Library of Congress map, pin down in Sharpsburg, date card "1862", raised "SHARPSBURG" (30 fps timing, `--sensor 30`): `/home/user/kits/first-light/proofs/atlas_sharpsburg_pin_1280x720.png` and `/home/user/kits/first-light/proofs/atlas_sharpsburg_name_1280x720.png`
- Atlas, the card with the two printed lines: `/home/user/kits/first-light/proofs/atlas_sharpsburg_card_1280x720.png`
- Before the map was supplied (blank paper, lettering only), 1920x1080: `/home/user/kits/first-light/proofs/atlas_lettering_only_1920x1080.png`; lettering only over the kit's own Manchester plate, 1920x1080: `/home/user/kits/first-light/proofs/orbit_lettering_only_manchester_1920x1080.png`
- Globe mode, four stills on one sheet (portrait): `/home/user/kits/first-light/proofs/globe_sharpsburg_sheet.jpg`
- The kit as shipped in 16:9: `/home/user/kits/first-light/proofs/orbit_kit_1280x720_s48.png`, `/home/user/kits/first-light/proofs/atlas_kit_1280x720_s48.png`

What the stills show about using it for our subject: the Atlas is the stronger fit (a real 1864 sheet on a desk reads as "archive" at once); in 16:9 the raised name sits on top of the town it names, so the print should be composed with the target a little above the lettering band; the loupe, pencils and cards cover about a third of a landscape frame, so important map detail belongs in the middle and right.

## 5. How it times to the voice (question 4)

**The chain, exactly:**

1. **Audio to word timings** (`film.py transcribe NAME`, `firstlight/sound.py`): ffmpeg decodes the first audio stream to mono 16 kHz; **faster-whisper runs locally**
   (`WhisperModel("small.en", device="cpu", compute_type="int8")`, `word_timestamps=True`, `vad_filter=True`). No outside API. Output `projects/NAME/timing.json`:
   a flat list `[{"w": "Dartmouth", "t0": 10.0, "t1": 10.42}, ...]` (seconds). The previous file is kept as `timing-<hash>.json`, and `voice-source.json`
   records the audio's sha256, so every later step refuses to run if the voice file changed ("The voice track changed. Run transcribe again").
   The words are whatever whisper heard ("100", not "one hundred"); the guide says to read `timing.json` and use the token that is there.
2. **The written brief** `SPEC.md` (people-readable; per scene: spoken phrase, cut and landing, picture and camera, set and source, on-screen copy, audio, check)
   and the shot table `scenes.md` (set, frames, start cue, spoken cue, contact and visual check). These are for the human and the agent; the code does not read them.
3. **The machine spec** `spec.py`: literal assignments only (parsed with `ast`, never executed). `MODE`, `TAIL` (frames after the last word), optional `VOICE`, `MUSIC`, `MUSIC_DB`, and
   `SHOTS = [{"t": set, "cue": ..., "land": ..., "edit": {...}}, ...]`.
4. **Cue syntax** (`firstlight/plan.py: cue()`): `"Dartmouth"` = first time the word is spoken (case and punctuation ignored); `"in#3"` = third occurrence; `13` = word index;
   `["think", 3]` = 3 frames after; `["Dartmouth", -7]` = 7 frames before. **frame = round(t0 x 24) + offset.**
5. **Cuts:** shot 1 starts at frame 0; every later shot cuts ON its `cue` frame (globe mode: 2 frames before, so the camera settles). Film end = last word's `t1` + `TAIL`.
6. **Landing (studio sets):** each set is a finished animation on its own "source clock" with ONE contact frame (Orbit: full question readable at 149; Atlas: pin touches at 233;
   Chess: pawn down at 433; Flight: counter shows the final number at 586). `land` names the output frame where that contact must happen. The keyframes are NOT rewritten:
   `source_time()` is a **two-piece linear time map** (shot start -> contact, contact -> shot end) and each output frame is rendered at the mapped fractional source frame
   (`scene.frame_set(int, subframe=frac)`). If either piece plays faster than 2.5x or slower than 0.4x the plan prints "Check speed and motion blur. This is a large retime."
7. **Landing (globe mode):** keyframes are generated from the cues: a year rises at its cue, a label pops at `sub_at`, a pin lands at `at`, a count starts at `at` and eases for `frames`
   (`value = round(from + (to - from) x (1 - (1 - j/n)^3))`); the planner computes the **first frame the final number is on screen** (`first_target`) and refuses a count that would still be running at the cut.
8. **Sound:** voice normalised to about -16 LUFS with a limiter; optional music bed at `MUSIC_DB` (default -22) looped with short fades; optional effects on the landing frames (`audio-cues.json`).

**The checks it runs** (the part most worth copying):
- `plan` (no render, instant): every cue word exists (with an error that tells you to count occurrences), cue order, every shot has time, `land` falls inside its shot, the counter reaches its target on screen,
  text length caps per field, coordinates in range, every picture is a real PNG/JPEG inside the project.
- `check` (Blender, no render): the voice file is as long as the timings and not longer than the cut; the pin is on the paper at the contact frame; the pawn is on the right square at three frames; the counter reads the
  target at the landing frame and NOT one frame earlier; **every piece of lettering is projected through the camera at its key frame and must be inside the frame** (`proof.json`: box + `inside: true/false`).
- `stills` / `frames A-B`: renders the contact frame and one representative frame per shot before any full render.
- `preview` with sound, then `render`; the export is verified (frame count, 24 fps, audio drift <= 60 ms, loudness, decode test).
- **Takes:** every output folder is `take-<hash of spec + timings + pictures + renderer code>`: a changed cue can never mix with old frames, and an interrupted render resumes (each PNG is validated before reuse).
- `mix`: a music-level change re-uses the **same video stream** (copy) and proves the master was not touched (sha256).
- **Review prompt** (prompt 04): watch with sound at normal speed, then loop each important word; "for each issue, tell me what I said, what appeared, the frame I expected, the frame it appeared and the difference";
  "Keep the narration fixed. Correct only the affected cues"; "Render the affected span again and compare it to the previous take at the same instant"; "If you cannot listen to the file, tell me that".
- **One editor's note at a time** (prompt 05): a camera note changes the picture only; a music note makes a separate remix; each is compared against the approved take.
- The guide's own lesson: "A word timestamp is a starting point. Listen to the syllable while you check the picture. For a counter, check when it reaches the final value." Their demo: the same counter 20 frames (0.83 s) late vs on the word.

**What our HTML pipeline can adopt directly, on top of `tools/doc_kit/word_times.py`:**

Our tool is already stricter than the kit's transcriber: it aligns whisper to OUR script text (so the cue words are the script's own words, never "100" vs "one hundred"), marks each word `asr` / `fuzzy` / `interp`,
snaps edges to the speech, and has `phrase_time(W, phrase, para, end, nth)`. A "land on the word" layer is small:

```
FILM/scenes/<scene>/cues.json        (data only, one list per scene)
[
 {"id": "pin",   "para": "ch1-3", "word": "Sharpsburg", "nth": 1, "offset_f": -3, "lead_s": 1.5, "what": "pin touches the paper",  "check": "pin down, thread taut"},
 {"id": "count", "para": "ch1-4", "word": "twenty-two thousand", "offset_f": 2, "lead_s": 1.0, "what": "counter reads 22,717", "check": "final number, not 22,716"},
 {"id": "cut2",  "para": "ch1-5", "word": "By", "offset_f": 0, "what": "cut to the desk"}
]
```
- `tools/doc_kit/land.py resolve` (new, about 120 lines, stdlib): reads `word_times.json` + `cues.json`, writes `cues.js` for the scene (`LAND.t("pin")` = scene seconds where the action must FINISH,
  `LAND.start("pin")` = that minus `lead_s`), and `cues.report.json`. Scene code animates TO `LAND.t(id)` instead of calling `B.at("phrase")` and hoping the animation length fits.
- `land.py lint` (the kit's `plan`): the word exists (and which occurrence), the cue is inside its scene, cues are in order, `start` is not before the scene begins, a counter reaches its final value before the cut,
  **nothing appears before its word** (our STYLE_LOCK 1c rule becomes a number: `appear_time >= word start - 2 frames`), and a warning when the word is `interp` (whisper did not hear it: listen by hand).
- `land.py sheet` (the kit's `stills`): one frame per cue at `LAND.t(id)` and one 4 frames earlier, side by side on a contact sheet with the spoken word printed under each pair: the picture must be "landed" in the first and "not yet" in the second.
- Re-voice: `word_times.py` already caches per paragraph; `land.py resolve` re-runs in a second, and the lint lists every cue that moved by more than 2 frames.
- Before/after: keep the last approved sheet; after a fix render only that cue's frames and show old vs new at the same instant (we already have `drift_sheet.py` for this pattern).
- Offsets in frames at our fps (30): the kit's lesson is that the right offset is found by ear, usually -2 to -8 frames for a hit (the eye should see contact as the stressed syllable starts), 0 to +3 for text.

## 6. What to adopt (question 5)

### 6a. Workflow ideas to adopt NOW in all three tests (free of any licence question: these are methods, re-implemented by us)
1. **One written brief per film in the kit's SPEC shape.** Per scene: *spoken phrase* (exact words), *cut and landing* (cue word, occurrence, the frame the action finishes), *picture and camera* (where we start, what moves, where it stops),
   *set and source* (which scene type; each photo/map with its source and licence), *on-screen copy* (exact text, line breaks, units), *audio*, *check* ("the frame you want to see and what must be gone by the next shot").
   Our scripts already have `[MAP: ...]` tags; this adds the landing word and the check line to each.
2. **The cue-and-land rule.** Every visible event (pin, card, stamp, number, cut, camera arrival) names the spoken word it lands on, with an occurrence number and a frame offset, in a data file (section 5). No event is timed by "about there".
3. **Plan before render.** A lint that fails fast, in numbers, before a single frame: cue word missing or ambiguous, cues out of order, an animation that cannot finish before the cut, a counter that never shows its final value, text too long for its slot, a picture file missing.
4. **Lettering-inside-the-frame proof.** Project every text box through the camera at its key frame and fail if it leaves the safe area (the kit writes box + `inside` to `proof.json`). In HTML: `getBoundingClientRect()` of every card at its landing time against a 16:9 safe area, written to a report.
5. **Frame checks at named frames.** The brief lists the frames that matter ("Check frames 38, 149, 233 ..."); the build renders exactly those first (`stills`), and each has an expected sentence ("the pin touches at 233, rebounds and settles at 241"; "reads 99M at 585 and 100M at 586").
6. **The review prompt** (prompt 04) as our standard review brief for a critic agent: normal speed once, then loop each important word; report *what was said / what appeared / expected frame / actual frame / difference*; say plainly if it could not listen; separate what was seen from what was inferred from the transcript.
7. **Keep the narration fixed; fix only the affected cue; re-render only that span; compare old and new at the same instant.** Then play the whole film once more.
8. **One editor's note at a time.** One note = one change = one comparison against the approved take. A sound note makes a remix with the **same picture stream** (we already do `assemble_full.py --audio-only`).
9. **Takes by content hash.** Output folder named by a hash of spec + timings + assets + renderer code, so stale frames can never be mixed in and an interrupted render resumes (our `render_queue.sh` already keys scenes; extend the key to the cue file).
10. **Voice fingerprint.** Store the sha256 of the voice file next to the word timings; refuse to build when the voice changed and the timings did not.
11. **Counters land on their FINAL value.** For any number, the cue is the first frame the final value is readable, not the start of the count; the lint computes that frame.
12. **"A word timestamp is a starting point. Listen to the syllable."** Offsets are chosen by ear on the preview, then frozen in the cue file.
13. **A tail on purpose:** N frames after the last word (theirs: 20 frames), checked for the last consonant.

### 6b. What the Blender sets would add to the free-style test, beyond our own three.js cloud dive and painted maps
| Adds | Why our current pipeline does not have it | Cost with the kit (private test) | Cost to rebuild in three.js/HTML |
|---|---|---|---|
| **Desk atlas**: a paper map lying on a wooden desk, window light with moving shutter shadows, shallow focus, loupe with real refraction, pencils, a pin that drops and rebounds, a red thread that draws itself, dust in the light | Our maps are flat, full-screen and evenly lit. This is the tactile "archive desk" look of TV documentaries. Path-traced soft shadows, refraction and depth of field are what Blender is for. | 2-3 h work (map print, cards, spec, renders) + **about 3 h CPU per 10 s at 720p** here | 10-14 h: textured paper plane with normal map, 3 baked soft shadows + one moving gobo, depth-of-field pass, pin + thread animation, loupe as a magnified inset. Looks 80% as good; renders in minutes at 1080p. |
| **Raised 3D lettering** (extruded, bevelled metal/enamel type with a pass of light) for dates and names | We use flat cards and plates. | Free with the sets (5 fonts, OFL) | 3-4 h: three.js `TextGeometry` with bevel + physical material + one sweeping light; fits our date-plate moments. |
| **Orbit title**: the Earth's limb with clouds in relief, atmosphere, sunrise flare, the date standing on the horizon | Our v6 cloud dive starts above the clouds but has no "planet from orbit" beat. | 1-2 h work (plates re-baked for the place) + about 3 h CPU per 10 s at 720p | 5-8 h on top of the v6 dive (sphere + atmosphere shader + our cloud textures + 3D text). Natural lead-in to our dive. |
| Word-accurate landing with built-in checks | See 6a: we adopt the method anyway. | 0 | 4-6 h for `land.py` (resolve, lint, sheet). |

Render time is the real price: here one 720p Blender frame costs about 40 s (8 samples), against roughly 0.1-0.2 s per frame for our HTML scenes ("3-5x real time", HANDOVER). Blender footage is about **250x more expensive per second** on this machine.

### 6c. What to leave
- **Chess set** (a 1997 game position) and **Flight set** (San Francisco to a modern New York harbour): no use for 19th-century battles. The flight idea (camera follows one light line along a route, then cuts on a flare) is already close to our own route arrows and dive.
- **Globe mode as the main engine**: clean licence, but its look is plainer than our own maps, it is the slowest part here (90 s for one 540x960 frame at 16 samples), it is built for portrait, and it shows modern geography and night lights.
- **9:16 framing, 24 fps, the 540x960 preview size, the portrait safe-area numbers.** Our films are 16:9 at 30 fps.
- **The kit's transcriber** (plain whisper words): our `word_times.py` aligns to the script text, which is better for cue words.
- **`film.py` as a pipeline** (voice normalising, music loop, join): we have our own assembly, sound lock and levels.
- **Modern night lights and the "OpenAI x @brodyautomates" marks, the example film, the guide voice.**
- **Kit master quality** (48 samples, 1080p) on CPU: 4-5 minutes per 720p frame.
- **The agent prompts as written** (they target Codex with the kit folder); we keep only the review prompt's wording and the one-note rule.

### Recommendation for the free-style 2-minute test
**Use the Blender sets for N = 2 hero shots: the Orbit title (about 7 s) and the desk Atlas (about 8 s), 16 s in total, rendered at 1280x720 / 8 samples / 30 fps and upscaled; build the other 104 s in our own pipeline; treat the result as a private test.**
Why:
1. It is the fastest honest way to let the owner SEE the look: about 3-5 hours of work and one night of CPU (5-6 h), against 20-25 hours to rebuild the same three ideas in three.js first.
2. Both shots already work with our subject through the kit's spec (section 4), in 16:9, on this machine.
3. It exercises the cue-and-land method end to end on real narration, which we adopt for all three tests anyway.
4. It keeps our strong points as the body of the film (the v6 cloud dive, the Style W living painted maps, the archive style, the locked sound).

Why not more than two shots, and not for the channel: no licence for the studio sets (section 2); about 250x our render cost per second; the rigs are fixed (one pin, one thread, one camera path), so they cannot follow a battle; and a photoreal desk next to ink maps is a look the owner has not approved.
**If the owner likes the look:** rebuild the desk atlas, the raised lettering and the orbit title in three.js (section 6b: 20-25 h in total, then 1080p-native, fast and ours), or get the author's written permission, before anything is published.

## 7. Plan for a 2-minute test built with this kit (16:9; topic probably Antietam, 17 September 1862, Sharpsburg, Maryland; final topic to be confirmed)

**Status of the result: a PRIVATE test for the owner. It can NOT be published on a monetized channel as built** (the Orbit and Atlas sets have no licence, section 2). To publish, either get the author's written permission or replace the two Blender shots with our own rebuilds (section 6b); everything else in the test would be ours.

**Budget.** 120 s at 30 fps = 3,600 frames. A Blender frame costs about 40 s here (1280x720, 8 samples, motion blur), i.e. **20 minutes of CPU per second of footage**, while our HTML scenes render at 3-5x real time.
So Blender carries the two shots only it can do, **16 s in total (about 5.3 h of CPU, one night, nothing else rendering)**; our own scenes carry the other 104 s.
Each set should stay near its native length (Orbit 7.0 s, Atlas 7.8 s): a retime beyond 2.5x triggers the kit's "large retime" warning and the motion looks wrong.

| Time | Shot | Made with | Lands on the word |
|---|---|---|---|
| 0:00-0:07 | **Orbit title**: the Earth's limb at sunrise over the US east coast, raised "1862" and "SHARPSBURG, MARYLAND", then a three-line slate (date / lead-in / one big word) | Blender Orbit set, plates re-baked for Sharpsburg with `LIGHTS=0` (no modern city lights) | the big word (e.g. "ANTIETAM") is fully readable as it is spoken |
| 0:07-0:15 | Cut on the horizon into **our v6 cloud dive** down to the battlefield, units on the map in the first second after the dive | our three.js dive + Style W living painted map | stakes line, hard number, stamp (STYLE_LOCK 1a) |
| 0:15-0:23 | **Desk atlas**: a period map of Maryland on the desk, date card "1862", the pin drops on Sharpsburg and the red thread draws; tilt to the card where two lines print | Blender Atlas set with our `paper_files` (LoC period map, our two cards) | pin contact on "Sharpsburg"; second line printed by its last word |
| 0:23-1:50 | The battle in three beats (Cornfield, Sunken Road, Burnside's Bridge), date plate rolling the hours, side key, generals' banners, archive block (Gardner's Antietam photographs, LoC), casualty counter | our HTML scenes, locked sound kit | every card, stamp and number through the cue file (section 5) |
| 1:50-2:00 | Result card + method card; tail | ours | the final number is on screen as it is spoken |

Not used: Chess and Flight (wrong subject), globe mode (slow, plain; an optional 4 s counter over the globe is possible but our own counter is better).
Note for the free-style test only: second 1 is the orbit title, not units on a map; that is a deliberate break of the "open on an animated map" rule and needs the owner's OK like any new look.

**Exact steps** (all paths outside the repo; `KITW="/home/user/kits/first-light/work/First Light"`, tools in `/home/user/kits/first-light/tools/`, our own scripts):

```
# 0. once per container (both are lost if the container is replaced; about 1 minute)
#    Blender:  curl -L -A "Mozilla/5.0" -o /opt/blender-dl/b.tar.xz https://download.blender.org/release/Blender4.4/blender-4.4.1-linux-x64.tar.xz
#              tar -xJf /opt/blender-dl/b.tar.xz -C /opt/blender && ln -sf /opt/blender/blender-4.4.1-linux-x64/blender /usr/local/bin/blender
#    Kit:      curl -L -A "Mozilla/5.0" -o first-light.zip https://first-light.founderos.link/downloads/first-light.zip   (455 MB; unzip to kit/, copy to work/)

# 1. narration (voice A as usual) -> our word timings -> the kit's timing.json for the two Blender beats
~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make FILM/audio/voice.wav --timing FILM/audio/timing.json -o FILM/audio/word_times.json
python3 -I /home/user/kits/first-light/tools/wt_to_timing.py FILM/audio/word_times.json "$KITW/projects/antietam/timing.json" hook-1 hook-3
#    (one kit project per Blender beat is simplest: projects/ant_orbit and projects/ant_atlas, each with the paragraphs of that beat)

# 2. Orbit plates for the place (our script; validated 0.989 correlation against the kit's own Manchester plate)
LIGHTS=0 LAND_SCALE=1.5e-5 python3 -I /home/user/kits/first-light/tools/bake_orbit_plate.py \
   "/home/user/kits/first-light/kit/First Light/doc_machine/data/earth" "/home/user/kits/first-light/kit/First Light/Blender/assets/maps/01" \
   "$KITW/Blender/assets/maps/01" -77.744 39.458            # already done in the work copy

# 3. Atlas prints: a public-domain period map with the target under the kit's fixed pin, plus two cards
python3 -I /home/user/kits/first-light/tools/make_atlas_art.py map  SOURCE.jpg X_PX Y_PX "$KITW/projects/ant_atlas/photos/map.jpg" SPAN_PX
python3 -I /home/user/kits/first-light/tools/make_atlas_art.py cards "$KITW/projects/ant_atlas/photos" SERIF.ttf MONO.ttf

# 4. spec.py per project (literal data only), e.g. projects/ant_orbit/spec.py and projects/ant_atlas/spec.py
MODE = "studio"
TAIL = 20
SHOTS = [{"t": "orbit", "cue": 0, "land": ["Antietam", 2],
          "edit": {"year": "1862", "place": "SHARPSBURG, MARYLAND", "credit": "17 SEPTEMBER 1862", "line1": "The creek called", "line2": "ANTIETAM"}}]
SHOTS = [{"t": "atlas", "cue": 0, "land": ["Sharpsburg", -3],
          "edit": {"year": "1862", "place": "SHARPSBURG", "line1": "BLOODIEST DAY", "line2": "IN U.S. HISTORY",
                   "paper_files": {"new_england": "photos/map.jpg", "date": "photos/date.png", "subject": "photos/subject.png"}}}]
#    caps: year 4 characters; orbit place 24, credit 20, line1 18, line2 10; atlas place 14, line1 14, line2 16

# 5. the kit's own checks, then build the scenes (5 s each, no render)
python3 -I /home/user/kits/first-light/tools/fl.py plan ant_atlas        # cue words exist, landing inside the shot, retime warning
python3 -I /home/user/kits/first-light/tools/fl.py editable ant_atlas    # writes output/take-*/02-atlas/{Scene.blend, job.json, proof.json}

# 6. draft pass for timing (960x540, 6 samples: about 1 h for 8 s), then the real pass (1280x720, 8 samples: about 2.7 h for 8 s); both resume if stopped
B="blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P /home/user/kits/first-light/tools/fl_render_shot.py --"
$B --shot "$KITW/projects/ant_atlas/output/take-XXXX/02-atlas" --out /tmp/fl_frames/atlas --fps 30 --res 1280x720 --samples 8 --sensor 30
$B --shot "$KITW/projects/ant_orbit/output/take-XXXX/01-orbit" --out /tmp/fl_frames/orbit --fps 30 --res 1280x720 --samples 8 --sensor 26 --hide Westward
#    --list prints the frame plan (frames, seconds, the output frame of the contact) without rendering

# 7. to our format, then into the film as two "archive-style" inserts at their paragraph times
ffmpeg -framerate 30 -i /tmp/fl_frames/atlas/f_%04d.png -vf "scale=1920:1080:flags=lanczos,unsharp=5:5:0.4" -c:v libx264 -crf 14 -pix_fmt yuv420p FILM/assets/media/fl_atlas.mp4
```

Do **not** use the kit's own `stills`, `preview`, `render`, `join` for the film: they are fixed to 9:16 (the launcher rejects any frame that is not 1080x1920-shaped) and 24 fps. `plan` and `editable` are all we need from `film.py`.

**Checks before showing the owner:** the kit's `proof.json` (lettering inside the frame; made for portrait, so also look at one 16:9 still per lettering), the contact frame and the frame before it side by side for each landing,
our own cue sheet for the HTML scenes, sound lock, and one viewing with sound at normal speed.

**Risks.**
1. **Rights**: not publishable as built (above).
2. **Time**: 5-6 h of CPU for 16 s, and the measurements were taken on a shared machine; any other render running doubles it. If more Blender seconds are wanted, use a GPU pod (roughly 40-100 GPU-minutes per 20 s at 1080p, estimate).
3. **Look clash**: a photoreal, warm, shallow-focus desk next to our flat ink maps. Cut on motion, carry our palette onto the cards, and show the owner a 10 s sample first (the "test before applying" rule).
4. **Fixed rigs**: the pin, thread and camera path of the Atlas cannot be moved by spec; the map print must put the place at 51% across and 45% down, and any printed sub-label must be part of the print.
5. **Anachronism**: NASA imagery is modern (city lights removed with `LIGHTS=0`; coastlines and reservoirs are today's, invisible from orbit height but real); the cloud layer is decorative, not the weather of the day (the morning of the battle was foggy: our "weather only where history confirms it" rule applies to our maps, and the orbit beat should stay short).
6. **16:9**: lettering is portrait-sized unless `--sensor` is lowered; too low crops the top line. 26-30 looked right in our stills.
7. **Container reset** loses `/opt/blender` and `/home/user/kits` (step 0 restores them; our helper scripts there are ours and could be moved into the repo, e.g. `tools/doc_kit/firstlight/`, if the owner wants them kept).
8. Casualty and time figures in the examples above are placeholders for the test; every number needs a source in FACT_NOTES before a real film.

## 8. Where everything is, and how to restore it

Nothing below is in the git repo. `/home/user/kits`, `/opt/blender` and `/tmp` do not survive a container replacement.

| Path | What |
|---|---|
| `/home/user/kits/first-light/MANIFEST.txt` | 151 files with size and md5: `downloads/`, `kit/`, `blender_only/` |
| `/home/user/kits/first-light/downloads/` | as served: `first-light.zip` (455 MB), `downloads_blender.zip` (233 MB), `downloads_prompts.md`, `downloads_spec.md`, `downloads_example-spec.md`, `guide.pdf`, `downloads_first-light.pdf` (same PDF), `media_first-light.mp4`, `media_first-light.vtt`, and `site/` (the web pages, `studio/` page with its `kit.js`/`kit.css`, `downloads_readme.txt`, `downloads_original-prompt.md`, `media_timing.mp4`, page images, the page font) |
| `/home/user/kits/first-light/kit/First Light/` | the complete kit, pristine |
| `/home/user/kits/first-light/work/First Light/` | working copy: `projects/antietam_test` (studio: Orbit + Atlas), `projects/antietam_globe` (globe), Sharpsburg plates in `Blender/assets/maps/01` |
| `/home/user/kits/first-light/tools/` | **our own** scripts: `fl.py` (runs `film.py` in isolated mode), `fl_render_shot.py` (any size / any fps render of one built shot, resumable, keeps the landing), `bake_orbit_plate.py`, `make_atlas_art.py`, `wt_to_timing.py` (our `word_times.json` to the kit's `timing.json`), `render_still.py`, `inspect_blend.py` |
| `/home/user/kits/first-light/proofs/` | the stills listed in sections 3 and 4 (copies of the files in `/tmp/firstlight_work/out/`) |
| `/opt/blender/blender-4.4.1-linux-x64/blender` (`blender` on PATH) | Blender 4.4.1, official build, sha256 verified; archive kept in `/opt/blender-dl/` |

Restore after a container reset: re-download Blender (364 MB, about 20 s) and `first-light.zip` (455 MB, about 20 s) with the commands in section 7 step 0; our scripts in `tools/` would have to be re-created unless they are moved into the repo (they are ours, not kit assets; a decision for the owner).
Hosts used: `first-light.founderos.link`, `api.miosa.ai` (the zips redirect there), `download.blender.org`, `www.loc.gov` + `tile.loc.gov` (one map, through `tools/doc_kit/loc_fetch.py`), and three licence pages (`nasa.gov`, `polyhaven.com`, `naturalearthdata.com`: the last returned HTTP 406). The proxy refused nothing. All requests used a generic User-Agent; no personal or project detail was sent.
