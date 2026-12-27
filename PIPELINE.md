# PIPELINE: how a film in the locked look is made, start to finish

Written from the Kings Mountain build (#30, 23 min 03 s) as it really ran: 23 Dec 16:23 to 24 Dec 17:02 UTC, about 25 hours, one 4-core machine with 16 GB and no GPU, one 37-minute rented GPU.
Commands come from the scripts and logs. Times are ours; they ran beside other work, so they are upper bounds. "Not measured" means just that. Where this file and a lock differ, the lock wins:
**2k maps, 2j home map, 2i whole film, 2h unit boxes, 2g battle** (all in `STYLE_LOCK.md`).

`FILM` = the film's folder. Commands run in `FILM/` unless "root" is said. `_km` in a tool's name means this pipeline, not one film. `KIT=/home/user/kits/first-light`, `W=$KIT/work_FILM`.
**Tried from this file alone on 2026-12-25** (a three-sentence Cowpens dummy, every stage on a small sample, about 45 minutes): what ran, what was wrong here and what still cannot be done from the text is in `research/pipeline_proof/NOTES.md`. The order that works is not quite the order of the numbers: **4 maps, 2 script, 3 voice, then WRITE the scenes of 7 and 6 (stills only), 7a the count, 7b the moving sample and the owner's yes; only then 5 plates, 6 and 7 render; 9 a first cut; 8 the opening last** (its gate needs the first cut's voice stem).

| # | Stage | Ours | Lock | Gate |
|---|---|---|---|---|
| 0 | Start the folder | seconds | | `new_film.sh` checks its own copy |
| 1 | Brief and research | 16 min + fact check | | fact-check agent |
| 2 | Script | about 1 h with fixes | 1a, 1c, 1d | stakes test, fact check |
| 3 | Voice and word times | about 2 h for 22 min (documentary voice; the old voice A took 11 h) | the documentary voice (`tts/narrate_doc.py`) | `word_times.py report`, a human ear |
| 4 | Maps and sheets | 45 min for five maps | 2k, 2j | `check_map_lock.py` |
| 5 | 3D shots and desk plates | 3 h 40 min plates, 7 h title, 37 min on a pod | 2i, 2j | frame count, `check_v9_lock.py` D |
| 6 | Desk scenes, readings, cards | 86 min for one full render | 2i, 2j, 2h | `desk/land_check.py`, `box_overlap.cjs` |
| 7 | Battle scenes | 112 min for one full render | 2g, 2h | `check_look_lock.py` |
| 7a | The first film's count | 10 s | `research/first_film/MUST_HAVE.md` | `check_first_film.py` |
| 7b | The moving sample, 60 to 90 s | not measured | | the owner's yes |
| 8 | Opening, dives and rises | 11 min the dive, 2 min the opening | 2i | `check_v9_lock.py --plan` |
| 9 | Edit, mix, master | 29 min | sound lock, 2i | `gates_km.py`, `check_v9_lock.py` |
| 10 | Critics, the first film beside the new one | 3 rounds | | both say YES |
| 11 | Packaging | not measured | PACKAGING_GUIDE | `pipeline_check.py`, 2 critics |
| 12 | Delivery and preservation | 21 min for 19.4 GB | | md5 |
| 13 | After publishing | | DATA_RULES | `CHANNEL_LOG.md` |

**The one command before delivery (root): `python3 tools/pipeline_check.py FILM`** runs every gate in order (17 min on our master) and must end with `PIPELINE OK`. A gate that could not run counts as broken.

**Agents:** three at most at once. Opus for maps, scenes and critics; Sonnet for search, checks and drafts. One agent per kind of file; nobody edits another's. Work through the briefs in `FILM/`.
**The owner's word is needed for:** any change to a lock; money (a rented GPU, credits); the look of anything new; the main title and thumbnail; publishing. Write it in `OWNER_DECISIONS.md` with the owner's words. A choice we made is written as ours.

## 0. Start the folder
Makes `FILM/` with the tools, empty decisions log and briefs. Twelve scenes of Kings Mountain and the shape of its edit come along in `FILM/skeletons/`: every scene starts from the one that does the same job, with all its content changed (`skeletons/README.md`). Refuses a folder that exists.
```
bash tools/new_film.sh cowpens Cowpens "Cowpens: what the battle left behind"      # root
```
Then fill the table in `FILM/README.md`. Tool set-up: `setup.sh`; voice A `bash tts/setup_clone.sh`; word times: `tools/doc_kit/README.md` section 0; battle renderer: `npm install hyperframes@0.10.4` in `/root/hf0104` (exact versions: `kingsmountain/PRESERVATION.md`).

## 1. Brief and research
In: the topic and its evidence (`research/study/`). Out: `BRIEF.md`, `research/FACT_NOTES*.md`, `research/GEO.json`, `assets/media/archive/SOURCES.md`.
The brief names 2i, 2j and 2k in its first lines. Two research agents, then an independent fact checker (ours: 19 wrong and 56 to hedge in script v1, `research/FACTCHECK_A.md`). Each fact is SOLID, DISPUTED or TRADITION, and is told that way.
Archive: `python3 tools/doc_kit/loc_fetch.py` (root; slow on purpose). Wikimedia answered 429 to everything: list what you need. No invented picture, face or document.
Time: 16:23 to 16:39 for the two fact files; fact check by 17:03. Owner: the topic.

## 2. Script
In: the facts. Out: `script.md` (3,616 words, 22 min 47 s). Tags: `[DESK: key | sheet | ...]`, `[MAP: key | map | ...]`, each under a `## chapter` heading (text before the first heading is not spoken).
In `word_times.json` a `[MAP: h-1 ...]` paragraph is `h-1` and a `[DESK: k-1 ...]` paragraph is `DESK: k-1`. `desk/scenes.txt`, `D.P("k-1", ...)` in a desk scene and `build/edit.json` take the bare `k-1`; `word_times.py phrase` wants `"DESK: k-1"`.
Rules: stakes in the first sentence, one open loop paid off in the last minute, no hero name before its turn, every line sourced. Fix the facts BEFORE the voice.
Time: v1 at 16:42, v1.1 after the fact check at 17:25.

## 3. Voice and word times
The documentary voice (owner 2026-12-25; `tts/DOCUMENTARY_VOICE.md`, reference `reference/narration/documentary_voice_reference.mp3`). Run from the repository root:
```
python3 tts/narrate_doc.py plan FILM                                       # script.md -> FILM/audio/voice_lines.txt, one line per phrase
# the director's pass on the sheet: calm narrator, heavy lines, acted quotes, stops (the seven rules in tts/DOCUMENTARY_VOICE.md)
/home/user/cb-venv/bin/python tts/narrate_doc.py voice FILM                # -> audio/voice.wav (= voice_A.wav), timing.json, voice_report.txt; must end in DOC VOICE OK; resumes
~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make FILM/audio/voice.wav --timing FILM/audio/timing.json -o FILM/audio/word_times.json     # every cue comes from here
```
- Check the stress of every name first (`tts/PRONUNCIATION.md`).
- The tool transcribes every phrase and voices a wrong one again (up to 5 takes). What is left is in `audio/voice_report.txt`.
- **One changed line:** fix `script.md`, change that line in the sheet, run `voice` again: only that line is voiced, but every later time moves, so make the word times again and rebuild the scenes after it. No fixed-slot re-voice exists for this voice yet.
- After ANY change of the voice: rebuild and re-render the scenes of the changed paragraphs.
- **Fallback (the voice of films #6 to #30, only if the owner asks):** Kokoro then voice A, `(cd tts && python3 ../FILM/tools/narrate.py)`, `cp audio/voice.wav audio/voice_kokoro.wav`, `/home/user/cb-venv/bin/python tts/convert_voice.py audio/voice_kokoro.wav tts/voices/test_A_chatterbox.mp3 audio/voice_A.wav`; its word fixes: `tools/voice_patch_km.py`, `tools/voice_splice_km.py` (worked example in `kingsmountain/tools/`). The Kings Mountain film was made this way.
Time: about 5 s of work per second of voice on the 4-core machine (2 min 36 s of voice in about 13 min; a 22 minute film about 2 hours). Proven on the 2:42 reference passage only, not yet on a whole film.
Gate: `DOC VOICE OK`; `python3 tools/check_word_times.py FILM` = `WORD TIMES OK` (run it before any scene is built: a paragraph the listener skipped looks fine in the report, but everything in it lands late); `python3 tools/doc_kit/word_times.py report FILM/audio/word_times.json` (how many words were heard, guessed, placed between); then **a person listens**. No agent can hear. Name the doubtful words with their times (the report lists them).

## 4. Maps and sheets
**Not described here on purpose: `tools/film_maps/README.md` (STYLE_LOCK 2k) is the recipe.** Nobody paints a map.
```
python3 tools/film_maps/make_maps.py FILM           # root
python3 tools/check_map_lock.py FILM                # root: MAP LOCK OK, before the scenes and before assembly; --deep once before delivery
```
Out: battle map, wide and close map, the home sheet, proof sheet. LOOK at the proof: the lock check passes a black map.
**The home map (the sheet on the desk) has its own recipe: STYLE_LOCK 2j, "THE RECIPE"; rules R1 to R15 and a worked example in `research/style_tests/home_map_rules/RULES.md`.** It is the map `home` of `maps.json` (zoom 9, never the dive's zoom 11 map). By hand: five to seven places with sources, every river of the region in `places.py`, the roads traced from a period map (`research/ROADS_home.json`), one line per town (`desk/towns_2j/make_towns_2j.py`), then `desk/places_home.json`. Then:
```
python3 tools/film_maps/make_maps.py FILM home                              # root; 6 min, the sheet alone: --sheets-only, 90 s
python3 tools/check_home_map.py FILM                                        # root: HOME MAP OK (a new folder starts BROKEN, with what is missing)
python3 tools/film_maps/show_home.py FILM home build/sheets/home_whole.jpg  # root: the still; LOOK at it beside research/style_tests/map_six_places/out_whole_sheet_2700.jpg
```
Two critics (map design; viewer and history) score the still against that reference before any scene uses the sheet: 8.5 or more from each, fixes only in the inputs.
**The cloud dive's pair comes from the chain**: `maps.json` has `"wide"` and `"close": {"kind": "dive", "dive": {"wide": "wide", "onto": "field"}}`; `make_maps.py` works out the close window, prints `DIVE PAIR OK: close is exactly 8x inside wide`, copies the pictures to `marion/assets/FILM_<map>_m*.jpg` and writes `closeBox` and `target` into `dive/films/FILM_clean.json`. Only the pair again: `make_maps.py FILM --finish-only`.
**A map a battle scene is built on must sit in a slot** (`"slots"` in `maps.json`, e.g. `{"blackriver": "field"}`): without it the scene page dies silently and the stills show a bare map.
**Every map needs a river or creek inside it** (name it in `places.py`, its subregion in `hu4`): the locked painter turns a map without water black. `make_maps.py` stops on that since 2026-12-25. Time: 16:26 to 17:09 for five maps, with two repeats.

## 5. The 3D shots and the desk plates (licensed kit, outside git)
In: the desk sheets, the word times, **the opening config `build/v9_spec.json`**. Out, in `$W`: `plates/`, `out/shot1_orbit.mp4`, `out/shot2_atlas_2j.mp4`, `out/shotA_rise.mp4`, `out/shotB_pullback.mp4`.
The kit and Blender 4.4.1 install themselves (`bash tools/first_light/get_kit.sh`; `setup.sh` runs it; marker `/tmp/first-light-kit.done`). Blender is at `/opt/blender/blender-4.4.1-linux-x64/blender` (older machines: `/home/user/kits/blender-4.4.1-linux-x64/blender`; every tool looks in both). The kit is `$KIT/kit/First Light`.
**ONE CONFIG DRIVES THE OPENING** (tried on the Cowpens dummy, 2026-12-25: `research/pipeline_proof/OPENING_PROOF.md`). No tool holds a film's word, date or frame number. In `build/v9_spec.json` fill:
- `"opening_plan"`: the title lines and the pin's name **as they are spoken** (`{"text": "1781", "words": "seventeen eighty-one"}` ..., `"pin": {"id": "pin-the-cowpens", "words": "Cowpens"}`). The script must leave about 9 s between the last title line and the pin's name (the drop, a home view, the camera move, 5 s of desk shot); the planner says so when it does not.
- `"kit"`: `orbit.year / place / third` (the title words), `orbit.lon_lat` (where the globe looks), `atlas.year / place` (the raised name), `atlas.date_card`, `atlas.sheet` (the desk sheet that is the print) and `atlas.pin_place` (its key in that sheet's `places.json` "xy"). On the sheet the pin's place must lie at least 2,417 px from the left edge, 2,323 px from the right and 1,600 px from the top (5760 px sheet), or that side of the print is bare paper; `work` warns.
```
python3 tools/first_light/opening_v9/opening_kit.py plan     FILM/build/v9_spec.json     # root, seconds: every time and frame number of the opening from the word times
python3 tools/first_light/opening_v9/opening_kit.py work     FILM/build/v9_spec.json     # 20 to 45 s: the work folder $W, the globe over the film's place, the words, the date card, the atlas print, the three scenes built
python3 tools/first_light/opening_v9/opening_kit.py numbers  FILM/build/v9_spec.json     # the frame numbers; "home" = the frames of the home view the desk scene v9_home must cover
python3 tools/first_light/opening_v9/opening_kit.py render   FILM/build/v9_spec.json orbit --frames 50,100,170 --proof 640x360     # three proof stills of the title, 100 s. LOOK at the words
python3 tools/first_light/opening_v9/opening_kit.py render   FILM/build/v9_spec.json atlas --frames 9,159,194 --proof 640x360      # the desk shot: first frame, the pin on its word, the last frame
```
`work --no-atlas` builds the title alone while the desk sheet is not there yet. Run `work` again after any change of the words, the sheet or the pin place (never while a render of that shot is running).
1. Desk plates, plate mode (`desk/README.md`): 23 stills, 3840x2160, 4 to 15 min each, 01:18 to 04:56 (the dummy: two plates, 482 s and 429 s beside another render). **The desk scenes must be BUILT first** (stage 6, first command): the plan reads their cameras. `render_plates.py NAME NAME` renders only those plates; `plates_plan.py --write` also plans a `<sheet>/corner` plate no scene may need: take it out of `desk/plates.json` or render it.
```
python3 desk/plates_plan.py --write; python3 desk/plate_tools/render_plates.py; python3 desk/plates_plan.py --scenes      # then build the scenes again
```
2. The moving shots. The title and the desk shot come from the config; the rise and the pull-back from the queue (`first_light/tools/render_move.py` `SHOTS`: which desk scene the rise lands on, still set by hand).
```
python3 tools/first_light/opening_v9/opening_kit.py render FILM/build/v9_spec.json orbit        # root. Full size: 111 s a frame here (7 h); at --proof 640x360: 16 to 30 s a frame, 194 frames in 50 min
python3 tools/first_light/opening_v9/opening_kit.py render FILM/build/v9_spec.json atlas        # full size 71 s a frame; proof 6 to 9 s a frame, 195 frames in 24 min
python3 tools/first_light/opening_v9/opening_kit.py uv     FILM/build/v9_spec.json              # seconds: the desk shot's sheet mesh (gate D, the join)
python3 tools/first_light/opening_v9/opening_kit.py finish FILM/build/v9_spec.json              # the desk shot graded to its sheet (2j) and encoded; --proof = the small frames encoded as they are
setsid nohup bash $W/v9/chain.sh >> $W/v9/chain.log 2>&1 < /dev/null &                           # the resumable queue (title, desk shot, rise, pull-back), for a long unattended run
```
Both renders are resumable (run the same command again). A proof-size title is enlarged by the assembly and says `PROOF SIZE`; a film renders both at 1920x1080.
3. **RunPod is the standard for the moving shots** (`tools/first_light/README.md`, last section): `python3 research/runpod/deploy_blender.py WORKDIR` ... `--stop`. Ours: 408 frames, 37 min, $0.18, 5 to 7 s a frame. Compare 3 frames first. The title and the plates were never tried on a pod.
Owner: spending, every time. Never print the key; end with an empty pod list. Kit files, renders and clips never go into git.

## 6. Desk scenes, readings, cards
In: `desk/scenes-src/<scene>.js`, plates, word times, `desk/scenes.txt`. Out: `desk/renders_p/<scene>.mp4`. Brief: `BRIEF_DESK.md`; manual: `desk/README.md`.
```
bash tools/desk_plates_build_km.sh SCENE            # build on the 3D desk (the drawn desk until its plates exist); SCENE = a line of desk/scenes.txt
python3 desk/proof.py SCENE 4.2 9 --plates          # stills: LOOK
python3 desk/land_check.py SCENE --plates           # every text on its word
node desk/box_overlap.cjs desk/scenes_p/SCENE       # no two boxes touch
PLATES=1 bash tools/desk_rq_km.sh SCENE ...         # render, hyperframes 0.10.65
```
- A reading over a battle is an overlay scene: `python3 desk/build_desk.py ovl_x SHEET P1 P2`; the assembly photographs it (`tools/overlay_km.py`).
- Chapter cards: `D.chapter` on the desk; over a battle `"cards"` in `build/edit.json`. Slips and side key over a battle: `build/furniture.json`.
Time: 3 to 9 min a scene when the machine is free, 86 min for all 15. We rendered them about three times: old desk, plates, critics' fixes.

## 7. Battle scenes
In: `scenes-src/<scene>.js`. Out: `renders_v5/<scene>.mp4`. Brief: `BRIEF_BATTLE.md`. **2g look, smoke untouched, 2h boxes.**
```
python3 kit/build_scene.py SCENE MAP P1 P2 --borrow      # MAP = its name in maps.json. It stops on a broken look lock or lint and says nothing about them when they pass (the gate itself: table below)
python3 tools/apply_units_km.py SCENE                    # -> scenes_v5/SCENE (boxes, banners, the old plaque hidden)
python3 tools/snap_km.py scenes_v5/SCENE OUT.jpg 2,6,10  # stills: LOOK
export PATH=/root/hf0104/node_modules/.bin:$PATH         # hyperframes 0.10.4 for the battle only
flock /tmp/render.lock env PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 bash ../tools/doc_kit/render_queue.sh renders_v5 scenes_v5/SCENE ...
```
**Flags:** a new film has no flag pictures; `kit/build_scene.py` copies them from `FILM/assets/media/` and a missing one gives a banner with no pennant and no error. Copy the film's flags there first, only pictures on `research/look_lock_v9/allowed_flags.json` for the side and year, opened and looked at (the dummy: `marion/assets/media/us_flag_13star.png`, `gb_flag_1606.png`).
Scene source: the calls are in `research/look_lock_stylew/LOCK.md` section 3 (`BW.gl` with one `BW.smoke` preset, `UNIT`, `BW.musketVolley`); take the still half a second after a volley starts, the smoke is not there before.
Time: 200 to 1,120 s a scene, 112 min for all 12. Gate on the render: dark frames and flash sync, inside `gates_km.py`.

## 7a. The count: is it built like the first film?
As soon as the scene scripts and `build/edit.json` are written, before any render (10 seconds, needs no picture):
```
python3 tools/check_first_film.py FILM            # root: FIRST FILM OK, or every shortfall against Kings Mountain
```
What it holds a film to, and why it exists: `research/first_film/MUST_HAVE.md`. A shortfall passes only with the owner's own words in `OWNER_DECISIONS.md` and in `pipeline.json` `"first_film_accept"`. "It saves time" or "it costs money" is a question to the owner, asked before the shortcut is taken.

## 7b. The moving sample: the owner sees 60 to 90 seconds before anything long is rendered
```
python3 tools/moving_sample.py FILM               # root: picks the stretch (armies on the desk, real dive, battle with commanders), says what is missing in it, prints the commands
python3 tools/compare_first_film.py FILM FILM/build/FILM_sample.mp4 --start S       # root: the sheets, first film above, sample below, in FILM/critics/first_film/
```
Only that stretch is rendered, at 720p, with voice and sound. Both critics compare it with the first film, their MUSTs are fixed, then the owner gets the sample and the sheets. The owner's yes goes word for word into `OWNER_DECISIONS.md` and `pipeline.json` `"sample"`. `tools/finalize_km2.sh` (without `PILOT`) and `tools/master_km.sh` of a new film stop until it is there. Meanwhile go on with what the sample cannot change: facts, packaging, archive pictures.

## 8. The opening, the dives and the rises
**Opening (2i):** title from space with recorded sound, dive through our cloud, home view, one camera swing, the kit's desk shot, dive into the battle.
In: stage 5's two clips, `build/v9_spec.json`, the recordings, the desk scene `v9_home` rendered over the frames `opening_kit.py numbers` calls "home" (`PLATES=1 bash tools/desk_rq_km.sh v9_home:0-14 v9_home`; set `clips.comp` to that file, `clips.plate`, `plate_corners` and `sheet` to the home sheet's). Out: `build/v9/opening.mp4`, the effects stem, `v9_lock_manifest.json`.
```
python3 tools/check_recordings.py FILM                                # root: RECORDINGS OK. For each missing file it prints the step (Epidemic Sound connector by id; kit sounds from goosegreen)
cd dive && python3 tools/make_assets.py films/FILM_clean.json && VW=1280 VH=720 N0=0 N1=291 node tools/frames18.mjs . ../build/dive/clean; cd ..       # the clean cloud dive: 11 min (640x360: 5.5 min). Needs stage 4's DIVE PAIR OK: nothing is copied by hand
bash tools/assemble_v9_km.sh                        # = opening_kit.py assemble: title (bt709, dot screen out), cloud source, manifest, effects stem, dive 1, swing, dive 2, join, plan gate; 3.5 min
```
**The plan gate passes only after the first cut**, because it compares the effects with the voice stem, which the mix writes once `build/v9/opening.mp4` and `build/v9/fx_stem.wav` exist. So, in this order (the dummy: 6 min in all):
```
bash tools/assemble_v9_km.sh                                          # ends with the gate failing A11 only (no voice stem yet)
NAME=FILM_cut1 H=720 MIXB=0 flock /tmp/render.lock bash tools/finalize_km2.sh       # the first cut; its log must say "V9 opening: effects stem in, voice stem written"
python3 tools/v9_stemduck_km.py                                       # the effects' upper part under the words, where needed
python3 ../tools/check_v9_lock.py v9_lock_manifest.json --plan        # V9 LOCK OK
python3 ../tools/check_v9_lock.py build/FILM_cut1_A_720p.mp4          # V9 LOCK OK on the film (spec "film" names it)
```
What the gate found on the dummy and how it was put right in the config: the camera swing's whoosh fell on spoken words and was buried (A10): its cue's `db` raised from -19 to -12, `opening_v9.py sfx` + `manifest`, the cut again. A film with no rise made by the opening block has `"rise": null` (its rises go into `later_joins`).
The cloud's white inside is never shown: `cloud` in the spec holds the frames on each side of it (the dive block's own, the same for every film; `cloud.src_pages` and `thin_from` if a film's dive differs). Measure when in doubt: mean luma over 175 with spread under 25 is white.
**The dive into the main battle is the rendered dive clip**, a piece of its own in `build/edit.json` (`"kind": "dive"`, source `build/dive/clean/f%04d.jpg`; copy `dive2` of `skeletons/edit.json`), with a cloud pass laid over its landing. A cloud pass alone over a cut is not a dive: Antietam cut 2 was rejected for it. Small returns to a battle may use `"passes"` only (`tools/cloudpass_km.py`). The 3D rise and the last pull-back with our own pins and slips on them:
```
python3 tools/v9_rise_km.py rise; python3 tools/v9_rise_km.py pullback
```

## 9. Edit, mix, master
In: all renders, `build/edit.json` (format: `tools/README_km.md`). Out: `build/PREFIX_master_A_1080p.mp4`, its `.md5`, a 720p preview, `build/v9_gate_film_master.txt`.
```
python3 tools/edit_km.py                                                # resolves the edit; nothing MISSING, stale or a fallback
NAME=PREFIX_cut1 H=720 MIXB=0 setsid nohup flock /tmp/render.lock bash tools/finalize_km2.sh > logs/cut1.log 2>&1 &     # working cut
setsid nohup flock /tmp/render.lock bash tools/master_km.sh > logs/master.log 2>&1 &                                    # the master with its gates
```
- `mix_a_km.py`: voice A once, beds ridden and ducked, each shot on its flash, -14 LUFS; the limiter steps down until the ENCODED file is at -2 dBTP or lower.
- Pilot first (`PILOT=1`), about 100 s, through both critics.
- A part, without the gates: `python3 tools/assemble_km.py --from 9 --to 19 --height 480; python3 tools/mix_a_km.py --from 9 --to 19` -> `build/KM_video_9-19_480p.mp4`, `build/KM_mix_A.wav` (19 s for 10 s of film).
- Without `beds` in the edit or files in `sound/es/`, mix A lays the locked music under the voice as a stand-in and says so: fine for a cut, never for the master.
- **A first cut before the opening exists:** in `build/edit.json` give the opening piece `"with": "v9_opening"` and a desk piece (the whole `v9_home` render) `"without": "v9_opening"`; the edit switches by itself once `build/v9/opening.mp4` is there.
- Before the master: `python3 tools/check_recordings.py FILM` (root) -> `RECORDINGS OK (n files)`. Write every new track or effect into `sound/recordings.json` with its Epidemic Sound id when it is downloaded; an id that is not written down has to be searched again by title.
Time: picture 68 min for the first cut with an empty cache (two threads), 109 s when little changed; master 16:19 to 16:48: picture 14 min, sound and encode 3, gates and preview 12.

## The gates
| Gate | Command | Passes when | Catches |
|---|---|---|---|
| maps, 2k | `python3 tools/check_map_lock.py FILM` (root) | `MAP LOCK OK` | a map not made by the chain, a scene with an old map |
| home map, 2j | `python3 tools/check_home_map.py FILM` (root) | `HOME MAP OK` | a bare desk map: no zoom 9 map, too few rivers, places, towns or roads, a road ending in the open, a key in the wrong place |
| first film | `python3 tools/check_first_film.py FILM` (root) | `FIRST FILM OK` | fewer battle scenes, dives, commanders, marches or desk views than Kings Mountain; too much reading |
| moving sample | `python3 tools/moving_sample.py FILM --approved` (root) | `SAMPLE APPROVED` | a long render the owner has not said yes to |
| critics | inside `pipeline_check.py` | 2 reports | scores given without comparing with the first film |
| sound | `python3 tools/check_sound_lock.py` | `SOUND LOCK OK` | a replaced locked sound or level |
| recordings | `python3 tools/check_recordings.py FILM` (root) | `RECORDINGS OK (n files)` | a recording missing from `sound/es/` or the kit, a cue, bed or effect that is not in `sound/recordings.json`, a stray stem beside a bed |
| edit | `python3 tools/edit_km.py` | no MISSING, STALE none, no drawn desk | a missing or old render |
| look, 2g | `python3 research/look_lock_stylew/tools/check_look_lock.py --lint FILM/scenes-src/x.js` (root) | `LOOK LOCK OK`, lint ok | a changed battle look |
| word | `python3 desk/land_check.py SCENE --plates` | 0 to look at | a text early, late, off its word, off the frame |
| V9 plan, 2i | `python3 ../tools/check_v9_lock.py v9_lock_manifest.json --plan` | `V9 LOCK OK` | a silent opening, a wrong join, a wrong flag file |
| film | `python3 tools/gates_km.py FILM.mp4` | frames full, SOUND OK, 0 freeze and silence, render checks PASS | dropped frames, level, dark frames, flash off its shot |
| V9 film, 2i | `python3 ../tools/check_v9_lock.py FILM.mp4` | `V9 LOCK OK` | white flash, one-frame pop, effect over the voice, bed gap; 5 min, 1.4 GB |
| packaging | inside `pipeline_check.py` | | title over 100, link, wrong thumbnail size |

**No gate sees:** battle texts against their words (make the sheet with `tools/land_check.py` and look), a ghost inside a join (look at the joins), a wrong fact, how anything sounds.
A finding that is right as it is goes into `FILM/pipeline.json` with its reason, after someone has looked.

## 10. Critics
**First the comparison, then the score:** `python3 tools/compare_first_film.py FILM MOVIE.mp4` (root) makes five sheets in `FILM/critics/first_film/`, the first film above, the new film below (armies on the desk, dive, battle, rise, end). Each report opens with `## Against the first film`; a moment weaker than its counterpart cannot score above 8. The stills of the first film are in git; the film itself (720p) is in the project folder `/mnt/project-files/first_film/`, never in git.
`critics/BRIEF_CRITICS.md`, two at once: A look and realism, B story, sync, sound, format. The moving sample first (7b), then at most three rounds on the full film; target 8.5. Ours: 7.6 / 7.9 to 8.6 / 8.7 (A), 8.5 / 8 / 8.5 to 8.9 / 8.7 / 8.9 (B).
Report the scores honestly, with what was fixed after the last score. Take every MUST; log what is left as it is.

## 11. Packaging
`research/PACKAGING_GUIDE.md` 0b and 0c. In `youtube/`: `titles.txt`, `description.txt`, `chapters.txt`, `tags.txt`, `metadata.txt`, `thumb_A*.jpg`, `thumb_B*.jpg`, the PDF guide.
- Three titles, **100 characters at most**, scored in vidIQ, each literally true with its reason.
- Description: **no links**, chapters from 0:00, sources, music credits, the AI disclosure (never "(No AI)").
- Two thumbnails, 1280x720 under 2 MB, two harsh critics. Nothing in the length badge's corner (x > 1127, y > 634): we moved a card out of it on the last day. Look at them at 168x94.
- No generic thumbnail or PDF tool exists: ours are `kingsmountain/tools/make_thumb_km.py` and `kingsmountain/youtube/make_publish_guide_km.py`, written for one film. Copy and rewrite.
Owner: picks the main title and thumbnail.

## 12. Delivery and preservation
- `python3 tools/pipeline_check.py FILM` prints `PIPELINE OK`.
- One private upload folder for the film; old files in it renamed, never left beside the new ones. md5 of every upload against the local file. State file and token stay outside the repo.
```
GOFILE_UPLOAD=<upload address> python3 vicksburg/tools/gofile_upload.py /home/user/kits/state/STATE.json FILE ...      # root
```
  Test the upload address first: the default one did not work from our container.
- **The link goes by message only**, never into a file, commit or pull request. The repo is public: code, text, stills.
- Commit on the session branch, pull request into `main` at every milestone.
- The same day: save what git does not hold and write `FILM/PRESERVATION.md` (model: `kingsmountain/PRESERVATION.md`). The machine can go at any time. A free upload folder is not storage: copy it to the owner's drive.

## 13. After publishing
Owner publishes. Days 1 to 3: the standard Studio prompt of `research/DATA_RULES.md`; write impressions, CTR and watch time per source, the winning title and thumbnail, separate from retention, into `research/CHANNEL_LOG.md`. Kings Mountain has no entry yet.

## What cost us time
| What happened | Rule |
|---|---|
| The old V9 gate held the whole film in memory (9.5 GB) and the kernel killed the kit renders | Fixed: it streams, 1.4 GB. Know a tool's memory before running it beside a render; keep 3.8 GB free (`chain.sh` waits for it) |
| The disk ran full and eight kit frames were left empty or damaged; the encoder found them hours later | `df -h` before every long render; open every frame before encoding; delete old cuts, never renders |
| Wait loops with `pgrep -f NAME` found their own command line and never ended | Wait on a process id (`kill -0 PID`), a `.DONE` file or a line in the log. Never `pkill -f` a pattern that is in your own command |
| A kit clip was made again and the pieces built from it were not | After any change of a clip run `assemble_v9_km.sh` again and read the gate; `edit_km.py` names renders older than their scene, but not a clip older than its source |
| The voice was in the mix twice, 1 ms apart, and sounded hollow | One voice in one mix; the gun stem is taken without its voice. Gate A12 |
| Edited a script while bash was running it | Never. Bash reads as it goes |
| Two renders fought for the machine | `flock /tmp/render.lock` around every render; one queue |
| Scenes rendered before the look was settled | Settle sheets, desk and boxes on stills with the owner first. We rendered all desk scenes three times |
| Kit card and raised title show the date on top of each other (`7 OCTOBER` in the opening) | Shipped as is; change the card art before the next film's desk shot |
| More than three agents | Three at most: the usage limit is shared |
