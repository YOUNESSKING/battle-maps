# Preservation of the Kings Mountain film (Battle 30)

Saved on 2026-12-24 from the only machine that held it: everything the delivered film needed that is not in this repository. The archives are in one
private upload folder; **the link is with the owner, not in this file** (the repository is public). Nothing of the film was rendered again or changed.

**A free upload folder is not permanent storage.** Copy the archives to a drive you control; the md5 below proves the copy.

## Restore

```
git clone <this repository> /home/user/battle-maps            # the paths are absolute: use exactly this folder
md5sum KM30_*.tar                                             # compare with the table
for f in KM30_*.tar; do tar -xf $f -C /home/user; done        # every file goes back to its own place, with its time stamp
cd /home/user && for m in files_*.md5; do md5sum -c --quiet $m; done     # the lists are in KM30_16_versions_manifests.tar
```
Keep the time stamps (plain `tar -xf` does): the assembly decides by them what is still current. With 01 to 13 restored, `bash tools/master_km.sh`
should reuse the picture chunks and stems instead of rendering; this restore has not been tried on a second machine.
If a file of the archives has since entered git, git's version wins: look at `git status` after unpacking and `git checkout` what it lists.
Scene folders share files as hard links inside archive 08, so unpack that archive whole.
The kit (needed only for new 3D frames) is not in the archives: see "Not saved".

## Archives

Paths in the table are relative to `kingsmountain/` unless a kit folder is named; so are the commands.

| Archive | Bytes | md5 | What it is | If it is lost |
|---|---|---|---|---|
| `KM30_01_maps.tar` | 584,888,320 | `077f92a9b9d01aa379e96aecde4a162f` | Map bakes: `assets/*.jpg/png/json` for kmwide, km14, kmridge, carolinas, east; elevation grids (`assets/src/*.npy`), pre-relief art (`build/relief_src`), print art, river lines and masks (`kit/data`), kit code and fonts, map proofs | `bash tools/bake_km.sh <map>`; `python3 kit/fetch_rivers_gpkg.py CACHE get <HU4 ...>` and `CACHE map <map>` (carolinas / east then `kit/smooth_rivers.py <map> 2.2` / `1.4`); `bash tools/make_w_all.sh <map>`; `python3 tools/draw_border_km.py kmwide` / `carolinas`; `python3 tools/relief_km.py <map>`. **Not identical:** the tiles and river files come from the web and trees move with the river points. kmwide_m* and km14_m* are copies of `marion/assets/` (in git): do not run relief_km.py on them. Keep the archive for the exact maps |
| `KM30_02_dive_art.tar` | 122,255,360 | `10700789ce9a81cadec4748045b84b7e` | The cloud dive: `dive/assets`, `cloudtex`, vendor files, film settings; its 291 clean frames (`build/dive/clean`), `build/dive_clean.mp4` | In `dive/`: `python3 tools/make_assets.py films/kingsmountain_clean.json`, then `N0=0 N1=291 node tools/frames18.mjs . ../build/dive/clean`; in `kingsmountain/`: `python3 tools/dive_open_km.py --clean`. (`dive/` itself is a copy of `research/style_tests/stylew_borrow/dive_v6copy`, in git) |
| `KM30_03_kit_shots.tar` | 634,880,000 | `16a41782c0d757fd7b56fb6e38e7c34a` | The 3D shots as clips: orbit title, opening desk shot graded and ungraded, rise, pull-back (`out/`), the two with our overlays (`kit_shots/out`); every desk plate (raw, graded, both grade tests, stubs) with corner files; UV dumps; print masks; fitted prints; the queue scripts (`v9/*.sh`), logs, our scripts, our three project folders without scene files | Needs the kit, Blender 4.4.1 and `desk/sheets` (08). Plates: `python3 desk/plate_tools/render_plates.py`. Shots: section "Kit shots" below. Hours of rendering; frames should match by eye, not by bytes |
| `KM30_04a_kit_frames_opening.tar` | 1,575,690,240 | `efacd62f125bfb84d011149277e71d51` | Frames of the orbit title and the opening desk shot (raw PNG, test sizes too) and the graded desk frames | `bash v9/orbit.sh`, `bash v9/atlas.sh`, `finish_shots.sh`: see "Kit shots" |
| `KM30_04b_kit_frames_rise.tar` | 578,191,360 | `f7e73ff8030209caee23651e1ae41479` | Frames of the rise (raw `f_`, graded `g_`) | `python3 tools/first_light/kingsmountain/tools/render_move.py rise` |
| `KM30_04c_kit_frames_pullback.tar` | 1,121,505,280 | `89a18aba851a8dec5ac53ccce0e7ba1f` | Frames of the pull-back (raw `f_`, graded `g_`) | `python3 tools/first_light/kingsmountain/tools/render_move.py pullback` |
| `KM30_05_voice.tar` | 533,401,600 | `89e89e37bdca11df1942c0811f3351a8` | `audio/`: the Kokoro narration, voice A, its 23 s chunks (`voice_A.wav.parts`), re-voiced lines, the backups from before the word fixes, word-time cache | **Keep the archive.** `python3 tools/narrate.py` (in `tts/`), then `/home/user/cb-venv/bin/python tts/convert_voice.py audio/voice_kokoro.wav tts/voices/test_A_chatterbox.mp3 audio/voice_A.wav` makes a voice like it, but the re-voiced lines (r-4, s-4) and the three word fixes were spliced in by hand (`tools/voice_splice_km.py` documents each) and bit-identical conversion was never proven |
| `KM30_06_music_sfx.tar` | 1,023,098,880 | `1eaa29a427b96fe4284f450fa558eb3e` | `sound/es` (Epidemic Sound tracks and effects), the locked music bed and its four sources, `assets/media/sfx`. **Licensed: a private backup, not to be passed on** | Download again by the ids in `sound/SOURCES.md` (needs the subscription); `python3 tools/make_music_bed.py`; credits for the rest in `assets/media/sfx/SFX_CREDITS.md` |
| `KM30_07_pictures_fonts.tar` | 133,816,320 | `d58f924de8c457290223ef503a0c4c6e` | `assets/media`: archive pictures, document pages, portraits and cut-outs, flags, cards; fonts | Sources for each picture: `assets/media/archive/SOURCES.md` / `.csv`; `python3 tools/cutout_heads.py <name>`; `python3 tools/make_cards_km.py`. No recorded command for every cut-out (the Sevier, Shelby, Ferguson and De Peyster heads, `campbell_noface.png`): keep the archive |
| `KM30_08_scenes_tools_logs.tar` | 831,375,360 | `797898b786d083783068a79e07d6ebb5` | Built scene folders with all their assets (`scenes`, `scenes_v5`, `desk/scenes`, `desk/scenes_p`), desk sheets, proofs, `lib`, `vendor`, the inherited tools that git leaves out, logs | Battle: `bash tools/build_hq_km.sh <scene>` (h, q) or `python3 kit/build_scene.py <scene> ... --borrow` + `tools/apply_units_km.py` (s). Desk: `python3 desk/make_sheet.py <map>` (and `--no-key`), `bash tools/desk_plates_build_km.sh`. Inherited tools: `bash tools/clone_pipeline.sh` |
| `KM30_09_renders_battle.tar` | 310,046,720 | `0faa21731cdd46fa722954bbf4462f45` | `renders_v5`: the 12 battle scenes as cut into the film + the opening join, with render records | `PATH=/root/hf0104/node_modules/.bin:$PATH bash ../tools/doc_kit/render_queue.sh renders_v5 scenes_v5/s1 ...` (hyperframes 0.10.4; needs 08) |
| `KM30_10_renders_desk_3d.tar` | 1,506,037,760 | `3c2088804e4dde8d560c256f1ac5d3f6` | `desk/renders_p`: the 15 desk scenes on the 3D desk + the home view, as cut into the film | `PLATES=1 bash tools/desk_rq_km.sh d0 f1 f2 q4 r1 r2 r3 p1 p2 c1 c2 m1 m2 s8a s8b v9_home:0-11` (hyperframes 0.10.65; needs 01, 03, 07, 08) |
| `KM30_11_assembly_state.tar` | 2,349,711,360 | `4ddc026190c6852e01ef70294fca200e` | Everything the assembly reuses: the 1080p picture chunks (`build/seg_km`), slips, keys and cards (`build/furn`), reading overlays (`build/ovl`), the V9 opening with its stems (`build/v9`), shot lists, gate outputs | `bash tools/assemble_v9_km.sh` (opening), `python3 tools/overlay_km.py ovl_q2` / `ovl_q3` / `ovl_v9`, the rest by `tools/master_km.sh` |
| `KM30_12_stems_mixes.tar` | 2,185,451,520 | `f427ef86f8c9c23483db52fc73f9e834` | `build/audio`: the locked mix stems the master used (voice, effects, guns), `voice_film_A.wav`, shot lists, logs | `python3 tools/mix_a_km.py` rebuilds them (needs 05, 06, 08) |
| `KM30_13_master_preview.tar` | 1,557,155,840 | `63e39b309ffdca671ea947cb0c6bac58` | The delivered film: `KingsMountain_master_A_1080p.mp4` (md5 3138e465e361834a0d019bfa1a1b6427), the 720p preview; copies of the packaging in `youtube/` (thumbnails, PDF, texts: also in git) | `flock /tmp/render.lock bash tools/master_km.sh` with archives 01-12 restored. Same film by the gates, not the same bytes: keep the archive |
| `KM30_14_old_drawn_desk_renders.tar` | 2,511,452,160 | `ad5dad72c73b2d8eaa53e0caa814ac73` | `desk/renders`: the desk scenes on the older drawn desk. Fallback only, not in the film | `bash tools/desk_rq_km.sh <scene>` |
| `KM30_15_old_cut5_stems.tar` | 1,859,491,840 | `43ddd93ce39d87d7227c10a486a7f893` | Mix stems of working cut 5. Not in the film | Not needed; `mix_a_km.py` on the edit of that day |
| `KM30_16_versions_manifests.tar` | 1,341,440 | `4e7ddb6b04642d2c4d35575b77150f3f` | Tool versions, the pip lists of the three Pythons, both hyperframes lock files, and the md5 of every single file in every archive (`files_*.md5`) | `pip freeze`, `npm ls -g`; the md5 lists cannot be made again without the files |

18 archives, 19.42 GB. Plain tar, nothing recompressed, none over 4 GB, so none is split. Each was compared with the files on disk after packing,
and the md5 the upload server returned equals the local one.

## Kit shots

Work folder `/home/user/kits/first-light/work_kingsmountain` (W). Set it up as in `tools/first_light/kingsmountain/README.md`, "Rebuild from nothing",
then put `03_kit_shots` over it. `export BLENDER=/home/user/kits/blender-4.4.1-linux-x64/blender`.

```
bash v9/rebuild_atlas.sh ""        # desk print without names + its scene (desk/plate_tools/make_atlas_print.py)
bash v9/orbit.sh                   # = render_hero.sh orbit --dur 7.0 --land 1.02 --land-place 2.28 --land-third 5.24 --res 1920x1080
bash v9/atlas.sh                   # = render_hero.sh atlas --res 1920x1080 --name-color 0.93,0.87,0.70 --hide "Typeset,Wax underline,Draughtsman pencil" --loupe 2.3,-1.3
bash v9/chain.sh                   # all four shots one after the other, resumable
bash /home/user/battle-maps/tools/first_light/kingsmountain/finish_shots.sh       # grade + encode
python3 tools/v9_rise_km.py rise; python3 tools/v9_rise_km.py pullback             # in kingsmountain/: our overlays on the two moves
```
A rebuilt scene has a new key, so it starts new frame folders (then set `DESK_FRAMES` to the new desk folder before `finish_shots.sh`).

## Tool versions

| Tool | Version | Where from |
|---|---|---|
| System | Ubuntu 24.04.5, 4 CPU cores, 16 GB, no GPU | |
| node / npm | 22.24.0 / 10.9.9 | |
| hyperframes, desk scenes | 0.10.65 (global) | `npm install -g hyperframes@0.10.65` |
| hyperframes, battle scenes | 0.10.4 in `/root/hf0104` | `npm ci` with the lock file in archive 16 (its package.json says ^0.10.4: use the lock file) |
| Chrome headless shell | 159.0.8154.112 | `hyperframes browser ensure` (a later run may fetch another version) |
| Python | 3.13.18 (system, `/home/user/cb-venv`, `/root/.venvs/doc_kit`) | pip lists in archive 16 |
| Voice conversion | chatterbox-tts 0.1.7, torch 2.6.0+cpu, numpy 2.5.5 in `cb-venv` | `tts/setup_clone.sh` |
| Chatterbox model | Hugging Face `ResembleAI/chatterbox`, revision 5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18 | downloaded by the package |
| Voice reference | `tts/voices/test_A_chatterbox.mp3`, sha256 09c7978d36528db2c88a81c42dafc3a8c05a9be1cf4ce72b1dbb42f24b2c1c00 | in git |
| Kokoro | `kokoro-v1.0.onnx` sha256 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5; `voices-v1.0.bin` sha256 bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d; voice am_michael, speed 1.0 | GitHub `thewh1teagle/kokoro-onnx`, release `model-files-v1.0` (`setup.sh`) |
| Word times | faster-whisper, models `Systran/faster-whisper-small.en` (d1d751a5f8271d482d14ca55d9e2deeebbae577f) and `base.en` (3d3d5dee26484f91867d81cb899cfcf72b96be6c) in `doc_kit` | Hugging Face |
| Depth model | `depth_anything_v2_small.onnx`, sha256 afb6a5c28f3b6bf1618c6e43f02073ef9dfdc70e937502d51603e57b0a1df10c | Hugging Face `onnx-community/depth-anything-v2-small` (`setup.sh`) |
| ffmpeg | 6.1.1-3ubuntu5 | apt |
| tesseract | 5.3.4 (English 4.1.0) | apt |
| Blender | 4.4.1 (d8845b3bb572), linux x64 archive sha256 163cb95bd7312c83ccc87e5a070bc4eaa5a4a40a821f818295199d55cafd6264 | blender.org |
| First Light kit | no version number stated in it; `first-light.zip`, 455,080,900 bytes, files dated 2026-12-22, sha256 6c5371eccd6fc0fe1fd70c0ef7616df680322a5919afe96cfa58ca06498227c0; `blender.zip`, 233,159,388 bytes, sha256 2cbc98220efa22d083006a2bb29767a816b225839f82c459c636ad9126916931 | the owner's link |

## Not saved

| What | Why |
|---|---|
| The First Light kit (both zips, the unpacked kit, our working copy) | Licence. Get it from the owner's link and check the sha256 above |
| Scene files built from the kit (`Scene.blend` x3, `v9/atlas_directed.blend`) | Kit scenes. `tools/fl.py editable km_orbit` / `km_atlas` / `km_plate`; the directed one = `km_shot.py` with the settings of `v9/atlas.sh` and `--save-blend` |
| The six re-baked Earth plates (`Blender/assets/maps/01`) | Made from the kit's own data. `bake_orbit_plate.py`, command in the kit README of `tools/first_light/kingsmountain/` |
| Blender, the voice, whisper and depth models, node and Python packages, Chrome | Public downloads; versions and checksums above |
| Working cut 6 (720p, 606,283,709 bytes) and the first full cut (671,292,639 bytes) | Replaced by the master. The md5 of every working cut is in archive 11 |
| Python caches, two lock files, the remains of one killed render | No use |
