# PIPELINE: how a film in the locked look is made, start to finish

Written from the Kings Mountain build (#30, 23 min 03 s) as it really ran: 23 Dec 16:23 to 24 Dec 17:02 UTC, about 25 hours, one 4-core machine with 16 GB and no GPU, one 37-minute rented GPU.
Commands come from the scripts and logs. Times are ours; they ran beside other work, so they are upper bounds. "Not measured" means just that. Where this file and a lock differ, the lock wins:
**2k maps, 2j home map, 2i whole film, 2h unit boxes, 2g battle** (all in `STYLE_LOCK.md`).

`FILM` = the film's folder. Commands run in `FILM/` unless "root" is said. `_km` in a tool's name means this pipeline, not one film. `KIT=/home/user/kits/first-light`, `W=$KIT/work_FILM`.
**Tried from this file alone on 2026-12-25** (a three-sentence Cowpens dummy, every stage on a small sample, about 45 minutes): what ran, what was wrong here and what still cannot be done from the text is in `research/pipeline_proof/NOTES.md`. The order that works is not quite the order of the numbers: **4 maps, 2 script, 3 voice, 7 battle; then 6 build the desk scenes, 5 plates, 6 render; 9 a first cut; 8 the opening last** (its gate needs the first cut's voice stem).

| # | Stage | Ours | Lock | Gate |
|---|---|---|---|---|
| 0 | Start the folder | seconds | | `new_film.sh` checks its own copy |
| 1 | Brief and research | 16 min + fact check | | fact-check agent |
| 2 | Script | about 1 h with fixes | 1a, 1c, 1d | stakes test, fact check |
| 3 | Voice and word times | 11 h elapsed, in the background | voice A | `word_times.py report`, a human ear |
| 4 | Maps and sheets | 45 min for five maps | 2k, 2j | `check_map_lock.py` |
| 5 | 3D shots and desk plates | 3 h 40 min plates, 7 h title, 37 min on a pod | 2i, 2j | frame count, `check_v9_lock.py` D |
| 6 | Desk scenes, readings, cards | 86 min for one full render | 2i, 2j, 2h | `desk/land_check.py`, `box_overlap.cjs` |
| 7 | Battle scenes | 112 min for one full render | 2g, 2h | `check_look_lock.py` |
| 8 | Opening, dives and rises | 11 min the dive, 2 min the opening | 2i | `check_v9_lock.py --plan` |
| 9 | Edit, mix, master | 29 min | sound lock, 2i | `gates_km.py`, `check_v9_lock.py` |
| 10 | Critics | 3 rounds | | both say YES |
| 11 | Packaging | not measured | PACKAGING_GUIDE | `pipeline_check.py`, 2 critics |
| 12 | Delivery and preservation | 21 min for 19.4 GB | | md5 |
| 13 | After publishing | | DATA_RULES | `CHANNEL_LOG.md` |

**The one command before delivery (root): `python3 tools/pipeline_check.py FILM`** runs every gate in order (17 min on our master) and must end with `PIPELINE OK`. A gate that could not run counts as broken.

**Agents:** three at most at once. Opus for maps, scenes and critics; Sonnet for search, checks and drafts. One agent per kind of file; nobody edits another's. Work through the briefs in `FILM/`.
**The owner's word is needed for:** any change to a lock; money (a rented GPU, credits); the look of anything new; the main title and thumbnail; publishing. Write it in `OWNER_DECISIONS.md` with the owner's words. A choice we made is written as ours.

## 0. Start the folder
Makes `FILM/` with the tools, empty decisions log, briefs and skeletons, and none of Kings Mountain's content. Refuses a folder that exists.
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
```
(cd ../tts && python3 ../FILM/tools/narrate.py)                            # in brackets: the next lines run in FILM/. Kokoro am_michael -> audio/voice.wav, audio/timing.json (names: tools/tts_names.py)
cp audio/voice.wav audio/voice_kokoro.wav
/home/user/cb-venv/bin/python ../tts/convert_voice.py audio/voice_kokoro.wav ../tts/voices/test_A_chatterbox.mp3 audio/voice_A.wav       # voice A; resumes from voice_A.wav.parts
~/.venvs/doc_kit/bin/python ../tools/doc_kit/word_times.py make audio/voice.wav --timing audio/timing.json -o audio/word_times.json     # every cue comes from here
```
- Check the stress of every name first (`tts/PRONUNCIATION.md`).
- Everything can be built on the Kokoro voice: voice A has the same timing.
- **One changed line:** re-voice that paragraph into its own time slot (`tools/revoice_fixed.py`), convert it alone, splice it. Nothing else moves.
- **A word voice A changed** (we had three: "rode" heard as "rolled"): converting again gives the same mistake. Re-speak the sentence in Kokoro with one phoneme changed, convert that clip alone with `tools/voice_patch_km.py OUTDIR CLIP.wav`, set its level (clips came out 0.8 to 1.7 dB quieter), then `tools/voice_splice_km.py a|k CLIP.wav CLIP_T0 T0 T1` for voice A and Kokoro, run `convert_voice.py` again to join, and `word_times.py make ... --only KEY`.
- After ANY change of the voice: rebuild and re-render the scenes of the changed paragraphs.
Time: on 25 s of voice, machine busy: Kokoro 11 s, word times 18 s, voice A 4 min (one chunk). On the film: voice A 69 chunks from 17:27 to 04:33 beside renders, about 2.5 min a chunk when free, 9 when not. Word times not measured.
Gate: `python3 ../tools/doc_kit/word_times.py report audio/word_times.json` (how many words were heard, guessed, placed between); two transcriptions agree; then **a person listens**. No agent can hear. Name the doubtful words with their times.

## 4. Maps and sheets
**Not described here on purpose: `tools/film_maps/README.md` (STYLE_LOCK 2k) is the recipe.** Nobody paints a map.
```
python3 tools/film_maps/make_maps.py FILM           # root
python3 tools/check_map_lock.py FILM                # root: MAP LOCK OK, before the scenes and before assembly; --deep once before delivery
```
Out: battle map, wide and close map, desk sheets, proof sheet. LOOK at the proof: the lock check passes a black map.
**Every map needs a river or creek inside it** (name it in `places.py`, its subregion in `hu4`): the locked painter turns a map without water black. `make_maps.py` stops on that since 2026-12-25. Time: 16:26 to 17:09 for five maps, with two repeats.

## 5. The 3D shots and the desk plates (licensed kit, outside git)
In: the desk sheets, the title words with their times. Out, in `$W`: `plates/`, `out/shot1_orbit.mp4`, `out/shot2_atlas_2j.mp4`, `out/shotA_rise.mp4`, `out/shotB_pullback.mp4`.
1. Kit, Blender 4.4.1: `tools/first_light/README.md`; the title and desk-shot scenes: `tools/first_light/kingsmountain/README.md` ("Rebuild from nothing"). The work folder, from `FILM/` (tried 2026-12-25; on this machine the unzipped kit IS `$KIT/kit`, there is no `First Light` folder inside it):
```
export BLENDER=/home/user/kits/blender-4.4.1-linux-x64/blender; KIT=/home/user/kits/first-light; W=$KIT/work_FILM
mkdir -p $W && cp -a $KIT/kit "$W/First Light" && cp -a first_light/. $W/ && cp desk/plate_tools/render_plate_aim.sh $W/ && cp -a first_light/projects/. "$W/First Light/projects/"
P="$W/First Light/projects/km_plate/photos"; mkdir -p "$P"; python3 -c "import sys; from PIL import Image; P = sys.argv[1]; Image.new('RGB', (5400, 4050), (219, 204, 161)).save(P + '/map.jpg'); [Image.new('RGBA', (1200, 800), (0, 0, 0, 0)).save(f'{P}/{n}.png') for n in ('date', 'subject')]" "$P"      # the plate's blank print and cards
KIT="$W/First Light" python3 -I $KIT/tools/fl.py editable km_plate          # 6 s; leave "place": "PLATE" in its spec.py, the kit refuses other words there
```
   Another work folder: `FIRST_LIGHT_WORK`, `PLATES_DIR` and `KIT_WORK` (all three) name it to our tools; the `cd` lines in `$W/v9/*.sh` and `../tools/fl.py` in `v9/rebuild_atlas.sh` must then be changed by hand.
2. Desk plates, plate mode (`desk/README.md`): 23 stills, 3840x2160, 4 to 15 min each, 01:18 to 04:56 (the dummy: 296 s and 189 s). **The desk scenes must be BUILT first** (stage 6, first command): the plan reads their cameras.
```
python3 desk/plates_plan.py --write; python3 desk/plate_tools/render_plates.py; python3 desk/plates_plan.py --scenes      # then build the scenes again
```
3. The moving shots, one resumable queue in `$W`: title, desk shot, rise, pull-back; then grade and encode.
```
setsid nohup bash v9/chain.sh >> v9/chain.log 2>&1 < /dev/null &
bash FILM/first_light/finish_shots.sh               # root
```
First: the title times in `v9/orbit.sh`, the settings in `v9/atlas.sh`, year and place in `projects/km_orbit|km_atlas/spec.py`, the date in `tools/km_atlas_art.py`, sheet and place in `desk/plate_tools/make_atlas_print.py`; then in `$W`: `mkdir -p "First Light/projects/km_atlas/photos"; python3 -I tools/km_atlas_art.py cards "First Light/projects/km_atlas/photos" "First Light/Blender/assets/fonts"; bash v9/rebuild_atlas.sh ""; bash v9/atlas.sh --check --dump-uv v9/v9_atlas_uv.json` (seconds; the gate's name check reads that file). Local: 111 s a frame for the title, 71 s for the desk shot.
4. **RunPod is the standard for the moving shots** (`tools/first_light/README.md`, last section): `python3 research/runpod/deploy_blender.py WORKDIR` ... `--stop`. Ours: 408 frames, 37 min, $0.18, 5 to 7 s a frame. Compare 3 frames first. The title and the plates were never tried on a pod.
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
Scene source: the calls are in `research/look_lock_stylew/LOCK.md` section 3 (`BW.gl` with one `BW.smoke` preset, `UNIT`, `BW.musketVolley`); take the still half a second after a volley starts, the smoke is not there before.
Time: 200 to 1,120 s a scene, 112 min for all 12. Gate on the render: dark frames and flash sync, inside `gates_km.py`.

## 8. The opening, the dives and the rises
**Opening (2i):** title from space with recorded sound, dive through our cloud, home view, one camera swing, the kit's desk shot, dive into the battle.
In: stage 5's clips, `build/v9_spec.json`, `sound/es/`, the desk scene `v9_home`. Out: `build/v9/opening.mp4`, the effects stem, `v9_lock_manifest.json`.
```
cd dive && python3 tools/make_assets.py films/FILM_clean.json && VW=1280 VH=720 N0=0 N1=291 node tools/frames18.mjs . ../build/dive/clean; cd ..       # the clean cloud dive, 11 min
bash tools/assemble_v9_km.sh                        # v9_orbit_km.py (bt709, dot screen out), cloud source, manifest, sound, dive1, swing, dive2, join, plan gate; 2 min
python3 ../tools/check_v9_lock.py v9_lock_manifest.json --plan          # V9 LOCK OK
```
What to change in the spec: `tools/first_light/opening_v9/README.md`. Measure the cloud's white inside; it is never shown.
**The plan gate passes only after the first cut.** It wants: the title words, cues and flag list in `build/v9_spec.json` (an unfilled skeleton makes the gate crash, not fail); the effects stem (`sound/es/` must hold the recordings named in the spec: the owner's Epidemic Sound account, see `sound/SOURCES.md`; no script fetches them); `$W/v9/v9_atlas_uv.json` (stage 5); and `build/v9/voice_stem.wav`, which only `mix_a_km.py` writes, and only once `build/v9/opening.mp4` exists. So: `assemble_v9_km.sh` (its gate fails A11), a first cut (stage 9), `python3 tools/v9_stemduck_km.py`, the gate again. The frame numbers in `assemble_v9_km.sh` (165, 195, 310, 558) are Kings Mountain's: change them with the spec.
**Every later dive and rise:** `"passes"` in `build/edit.json` (`tools/cloudpass_km.py`). The 3D rise and the last pull-back with our own pins and slips on them:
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
Time: picture 68 min for the first cut with an empty cache (two threads), 109 s when little changed; master 16:19 to 16:48: picture 14 min, sound and encode 3, gates and preview 12.

## The gates
| Gate | Command | Passes when | Catches |
|---|---|---|---|
| maps, 2k | `python3 tools/check_map_lock.py FILM` (root) | `MAP LOCK OK` | a map not made by the chain, a scene with an old map |
| sound | `python3 tools/check_sound_lock.py` | `SOUND LOCK OK` | a replaced locked sound or level |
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
`critics/BRIEF_CRITICS.md`, two at once: A look and realism, B story, sync, sound, format. Pilot, then at most three rounds on the full film; target 8.5. Ours: 7.6 / 7.9 to 8.6 / 8.7 (A), 8.5 / 8 / 8.5 to 8.9 / 8.7 / 8.9 (B).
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
