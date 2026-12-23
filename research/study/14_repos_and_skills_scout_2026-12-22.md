# 14. Repos and skills scout for long documentary films (2026-12-22)

Research only. Nothing was installed, cloned, downloaded or run from outside (only read-only `--help`, `doctor`, `catalog` search, API/package metadata
look-ups and reachability probes). Not committed. Stars / last push = GitHub search API, 2026-12-22. Hours are our estimates.

## What the repo already has (not listed as new finds)
Depth Anything V2 Small, rembg, Chatterbox voice conversion with chunk resume, the `assemble_full.py` segment cache, ffmpeg loudness + true-peak,
`dark_scan.py`, `flash_check.py`, `drift_sheet.py`, `render_all.sh` skip-if-rendered, the RunPod recipe (~10x faster), the Epidemic Sound connector.

## Gaps found in our own code (these drive the ranking)
- **Word timing is estimated.** `B.at` and `make_archive_lb.py` place a phrase by character position inside the paragraph; `build_scene.py` only corrects it at pauses.
- **No archive client.** Images were gathered by hand; 4 lines in `littlebighorn/assets/media/SOURCES.md` are "licence NOT yet API-verified"; Commons throttled a whole session.
- **Renders restart from zero.** `render_local.sh` (the round-fix queue) re-renders every scene it is given; a killed scene loses all its frames.
- **hyperframes is unpinned.** `setup.sh` installs the latest (today 0.10.63, this container has 0.10.4). The RunPod patch was written for 0.8.226.

## Top candidates (16), ranked inside four groups

| # | Candidate | Code licence | Weights / data licence | Maintenance | Fit | Hours |
|---|---|---|---|---|---|---|
| **ADOPT NOW** |||||||
| 1 | Skip-if-rendered in `render_local.sh` + pin hyperframes (own fix, no new tool) | ours / Apache-2.0 | n/a | hyperframes 112k stars, 12-22 | drop-in | 1 |
| 2 | faster-whisper word timestamps | MIT | MIT (Systran base.en / small.en) | 27.7k, 12-21 | CPU int8 | 4-6 |
| 3 | loc.gov JSON API (incl. Chronicling America), own small client | n/a (public API) | per-item rights field | LoC service | drop-in | 4-6 |
| 4 | QA gates from tools we have: `hyperframes check`/`diff`, ffmpeg `freezedetect`/`blackdetect` | Apache-2.0 / ffmpeg | n/a | current | drop-in | 2 |
| **TRY IN THE TEST** |||||||
| 5 | HyperFrames segmented capture + `--resume` (already installed) | Apache-2.0 | n/a | same repo | env flags; untested on our scenes | 1-2 |
| 6 | hyperframes-registry blocks (452 listed) | Apache-2.0 (repo) | check per block | same repo | drop-in, new folder | 2-4 |
| 7 | Commons `imageinfo`/`extmetadata` fetcher (MediaWiki API) | n/a | per file | Wikimedia service | drop-in, throttled | 3-5 |
| 8 | Epidemic Sound connector (already connected) | service | subscription terms | n/a | drop-in | 1 |
| 9 | LoC maps (period sheets) as documentary inserts | n/a | per-item rights field | LoC service | drop-in | 2-4 |
| **LATER** |||||||
| 10 | RunPod patch refreshed for hyperframes 0.10.x | ours | n/a | own | needs GPU pod | 3-5 |
| 11 | Allmaps (georeference old maps over our terrain) | unclear (API reports none) | map's own | 159, 12-22 | browser | 6-10 |
| 12 | Depth Anything 3 Small / Mono-Large | Apache-2.0 | Apache-2.0 for Small, Base, Mono-L | 6.8k, 07-27 | heavy deps | 4-8 |
| 13 | libofcongress-mcp-server (cyanheads) | Apache-2.0 | per item | 6 stars, 12-21 | young | 2 |
| **REJECT** |||||||
| 14 | Remotion as renderer | source-available; paid for companies of 4+ | n/a | 81k, 12-22 | means porting the locked kit | 80+ |
| 15 | WhisperX | BSD-2 | alignment models vary | 27k, 11-21 | wants torch 2.8 + pyannote 4 | 6+ |
| 16 | Real-ESRGAN / GFPGAN | BSD-3 / unclear | GFPGAN unclear | last push 2024 | invents detail | n/a |

Also rejected, one line each: **aeneas** and **whisper-timestamped** (AGPL-3.0); **F5-TTS** weights (CC-BY-NC); **Fish S2** weights (research/non-commercial);
**MMS_FA** alignment weights (CC-BY-NC; check any aligner's default model before use); **David Rumsey** downloads (its own pages disagree: CC BY-NC-SA on one,
for-profit publication allowed on another: ask them first); **stable-ts** (archived); **gallery-dl** (GPL-2.0, no licence ledger); **pyloudnorm / ffmpeg-normalize**
(we already do this); **blender hillshading** (GPL, and the map look is locked); a new TTS voice in general (voice A is locked).

## Entries

**1. Skip-if-rendered + pin.** Copy the `render_all.sh` test (file exists and its log says "Render complete"; `FORCE=1` to redo) into `render_local.sh`, and
install `hyperframes@0.10.4` in `setup.sh`. Risk: a skipped scene that should have changed; key on the scene's build time, as the segment cache does.
*In a 2-minute documentary test we would use it to restart a killed queue and redo only the unfinished scenes.*

**2. faster-whisper.** Transcribes the narration with per-word times; we align them to OUR script text. Writing them into `timing.json` alone changes nothing:
`kit/build_scene.py` must emit `[estimated, measured]` anchor pairs per matched word (today it builds them from silences), and `make_archive_lb.py` must use word
times instead of character position. Our scenes call `at()` (which reads the anchors), not `B.at` directly. The anchor code sits outside the LOOK-LOCK markers, but
`lock.json` hashes sections of `marion/kit/build_scene.py`: run `check_look_lock.py` after the change and ask the owner if it trips.
One published CPU test (Apple M1 Pro, not our Xeon) did 10 min of audio in ~28 s with `base` + word times; expect minutes per film here.
Risks: mis-heard names (keep the old estimate as fallback); shifted timings, so new films only.
*In a 2-minute documentary test we would use it to cut every photo and draw every route on the exact word.*

**3. loc.gov API.** No key. Returns rights statements with each item; Chronicling America is now served only through it (legacy API retired in 2025).
Limit: **20 JSON requests/min, 1 h block** if exceeded (images/storage 150/min). Risks: "no known restrictions" is not a licence grant; CAPTCHAs under load.
LoC's legal page (as quoted in our search) says no more than **10 requests/min in total**: send requests one at a time, at least **6.5 s apart**, stop on a 429 or a
non-JSON reply, cache JSON and images, and write the `SOURCES.md` line automatically.
*In a 2-minute documentary test we would use it to pull two front pages and three photographs with their rights lines already recorded.*

**4. QA gates.** `freezedetect` catches a frozen or stale segment (our r3 reused one), `blackdetect` complements `dark_scan.py`, `hyperframes diff` gives SSIM per frame,
`check` adds layout/contrast. Risks: still maps trigger false freezes (tune the threshold); contrast rules may flag the locked look (report only, never restyle).
`diff` loudness notes assume ffmpeg 8; we have 6.1. *In a 2-minute documentary test we would use it to fail the build on any frozen or black stretch before a critic sees it.*

**5. Segmented capture + resume.** Off unless `HF_SEGMENTED_CAPTURE=true`. The default segment is **3000 frames (100 s)**, so most of our scenes would be ONE
segment and resume nothing: set `HF_SEGMENT_FRAMES=300` (10 s; minimum 30). It saves at most part of one scene (Little Bighorn had 33), so it ranks below skip-if-rendered.
Costs some speed; a resume after a screenshot fall-back may differ in capture mode, so run `check_look_lock.py --mp4`. Open issue
[#5685](https://github.com/heygen-com/hyperframes/issues/5685): segmented capture can fail on a flat drawElement frame. Not tested on our WebGL scenes or with
`--start/--end`. *In a 2-minute documentary test we would use it to kill a long scene half way, resume it, and check only the unfinished segments are redone.*

**6. Registry blocks.** Found by search: `grain-overlay`, `grain-field`, `organic-light-leak-overlay`, `headline-slam`, `text-match-cut`, `typewriter`, `marker-highlight`,
`parallax-zoom`, `camera-rig-depth-stack`, `cinematic-zoom`, `ridged-burn` and other transition packs, `lt-kicker-name`, `world-map`, `us-map-flow`.
Risks: look lock (test folder only; never in a locked film without owner approval); read each block before rendering (third-party source; no network fetches allowed);
modern borders in the US/world maps are anachronistic. *In a 2-minute documentary test we would use it to show a document with a highlighted line and a film-burn chapter cut.*

**7. Commons fetcher.** `action=query&prop=imageinfo&iiprop=url|extmetadata` gives licence, author and credit per file. Limits (new in 2026): 10 req/min unidentified,
200/min with a compliant User-Agent; media host: max 2 connections, standard thumbnail sizes preferred. Our probe today got **429**. Policy asks for a contact in the
User-Agent: **the owner must choose** what to send (e.g. a channel or project URL); none is written here. No bulk scraping.
*In a 2-minute documentary test we would use it to verify the licence of every image before it goes on screen.*

**8. Epidemic Sound.** Search and download music beds and effects. Risks: we did not verify the account's plan or YouTube clearance; the locked battle sound kit
stays in locked films. *In a 2-minute documentary test we would use it to add one quiet bed and three room/wind ambiences under the aftermath section.*

**9. LoC maps.** Real period sheets with rights lines; slow zoom plus one drawn route makes an aftermath chapter cheap. Risks: shown as an archive insert, never as a
replacement for the locked basemaps; large files (tight disk). *In a 2-minute documentary test we would use it to trace one retreat on a map printed at the time.*

**10. RunPod patch.** `assertSwiftShader` is still in the 0.10.4 build, but `patch_hf_chunks_gpu.sh` targets 0.8.226 files, so it must be re-checked on a pod.
Balance was ~$0.50. Security: it patches renderer internals; pin the version. *Not needed for a 2-minute test (it would render the clip in minutes).*

**11. Allmaps.** Warps a scanned IIIF map onto real coordinates. Risk: licence unverified. *We would use it to cross-fade a period map into our terrain.*

**12. Depth Anything 3.** Possibly cleaner parallax than V2 Small. Large/Giant/Nested are CC-BY-NC: avoid. The pip package pulls torch, open3d, numpy<2: use a
separate venv. *We would use it only to A/B one portrait against V2 Small.*

**13. LoC MCP server.** Would give agents search plus newspaper OCR text. Very young project: read its source first. *We would use it to let the research agent quote a
newspaper from its OCR, then check the page image.*

**14. Remotion.** *We would not use it in the test, because every scene would need rewriting.*
**15. WhisperX.** *We would not use it, because faster-whisper covers one clean voice at a fraction of the weight.*
**16. Upscalers.** *We would not use them, because invented faces or uniforms in a history photo are a truth problem, not only a look problem.*

**Other finds, one line each:** `aourednik/historical-basemaps` (GPL-3.0, 927 stars): period world borders, the answer to the anachronistic-borders problem, but
coarse and copyleft, so LATER. `cfpramod/open-museum-mcp` (MIT, 17 stars; Met, Smithsonian and other open museums) and `magicianmarty/heritage-research-mcp`
(MIT, 1 star; Commons, NARA, DPLA with rights): young, LATER. `serenakeyitan/citation-check-skill` (MIT, 284 stars, last push 01-26): the one fact-check repo
worth a look, LATER; read it first, and use the research skill below for now.

## Skills (all below are already listed in this environment; load with the Skill tool)

| Film step | Load | Why / caution |
|---|---|---|
| Topic choice | `social-media-skills:idea-generation-and-ideation` (optional) | generic; our own competitor studies are stronger |
| Research + fact check | `social-media-skills:content-research-and-sourcing`; `parallel:parallel-web-search` or the Parallel MCP search | trace every number to a primary source; `parallel:parallel-deep-research` only if the owner asks for deep research |
| Story | `social-media-skills:storytelling-and-narrative` | tension / turn / payoff check for chapter ends |
| Script | `social-media-skills:youtube-long-form`, `social-media-skills:scripting-and-storyboarding` | retention and two-column AV sheet; written for filmed creators, our STYLE_LOCK wins |
| Scenes | `hyperframes`, then `hyperframes-cli`; `hyperframes-registry` when a named effect is needed | the render contract |
| Media / sound | `media-use` | signed out it gives only Openverse SFX (CC0/CC BY), a bundled 21-file set and Kokoro |
| Thumbnail / publish | `social-media-skills:thumbnail-design`, `social-media-skills:youtube-publishing-and-metadata` | PACKAGING_GUIDE wins; do not use its WoopSocial posting step |
| Not worth loading | all `remotion-*`, `remotion-to-hyperframes`, `slideshow`, `figma`, `virlo:*` (short-form; needs sign-in) | no part of our pipeline |
| Paid | `style-sampling`, `reverse-any-video` | HyperFrames **Pro**; this container is not signed in |

The `hyperframes*` and `media-use` skills ask Claude to send a usage note unless the person declines. Say no, or run `hyperframes telemetry disable` (owner's call).

Plugins found by SearchPlugins, none needed now: watch-video `plugin_01651VobC4dGK7coEdTvqgae` (community; yt-dlp + faster-whisper; could study a reference film),
VideoDB `plugin_01EpHvYFPhvxxfXYDTC5e13J` (hosted, uploads media, credits), TubeAlfred `plugin_011f91W7GrZEFZWuwzmCaKfa`, Arcmira `plugin_019fgmYeQcu3W8APxAqK6GxY`,
Windsor `plugin_01FvYLoxvMCWSUjJWMvhWDSZ` (hosted accounts). SearchSkills returned nothing extra.

## Install list (ADOPT NOW and TRY IN THE TEST)

"Safe today" = free, permissive or first-party, reachable, no account. Nothing needs a GPU.

| Item | Exact way | Size | Hosts | Caveat | Safe today? |
|---|---|---|---|---|---|
| Skip-if-rendered | a few lines in `render_local.sh` | 0 | none | a repo edit, for the builder | **Yes** |
| Segmented resume | nothing to install: `HF_SEGMENTED_CAPTURE=true HF_SEGMENT_FRAMES=300 hyperframes render . --resume -o out.mp4 --workers 2 --quality looks` | 0 (segment cache on disk) | none | issue #5685; verify frames; keep 0.10.4 | **Try in a test folder** |
| Version pin | in `setup.sh`: `npm install -g hyperframes@0.10.4` | package already present | npm | a repo edit, for the builder | **Yes** |
| faster-whisper | `pip install faster-whisper==1.2.1` in its own venv; model `Systran/faster-whisper-base.en` (145 MB) or `small.en` (484 MB) | wheel ~1 MB plus ctranslate2/av/tokenizers (total not measured) + model | pypi.org, huggingface.co (200) | keeps cb-venv's torch untouched | **Yes** |
| loc.gov client / LoC maps | nothing: Python stdlib or `requests` against `https://www.loc.gov/...?fo=json` | 0 | loc.gov (200) | 6.5 s between requests; stop on 429 | **Yes** |
| QA gates | nothing: ffmpeg 6.1.1 + `hyperframes check`, `hyperframes diff` | 0 | none | report-only at first | **Yes** |
| Registry blocks | `hyperframes catalog --query "..." --json`, then `hyperframes add <name>` inside a NEW test folder | KB per block | raw.githubusercontent.com (200) | read the source; test folder only | **Yes** (test only) |
| Commons fetcher | nothing: `https://commons.wikimedia.org/w/api.php` | 0 | 429 at probe time | owner picks User-Agent contact | **After that choice** |
| Epidemic Sound | ToolSearch `select:mcp__Epidemic_Sound__SearchRecordings,mcp__Epidemic_Sound__SearchSoundEffects,mcp__Epidemic_Sound__DownloadRecording,mcp__Epidemic_Sound__DownloadSoundEffect` | audio files | connector | confirm plan/YouTube clearance | **Search yes; publish after check** |
| Skills | Skill tool names above | 0 | none | usage-note prompt on hyperframes skills | **Yes** |

Not safe or not possible today: `style-sampling` / `reverse-any-video` (owner must sign in with `npx hyperframes auth login` and pay for Pro); upgrading hyperframes
(may move the locked look); Depth Anything 3 (heavy, little gain).

## Free-style test toolkit (the third, visually free 2-minute test)

Free of our look, not free of the truth rules: no invented photos, documents or faces presented as real.

**Combine these three:**
1. **`hyperframes` + `hyperframes-registry`.** Widest new visual range at no cost: kinetic type, grain, light leaks, document highlights, depth camera, transitions,
   three.js scenes. Settle one look first (the skill's `references/look.md` "From a reference" / LOOK line), so it does not become a sampler of effects.
2. **Real archive material as the hero:** LoC newspapers, period maps and photographs, animated with our Depth Anything parallax. It is what separates a documentary
   from an effects reel, costs nothing and carries rights lines.
3. **Epidemic Sound (via its connector), placed with `media-use` / the hyperframes `sound.md` rules.** A new sound world changes the feel as much as new visuals.

Others: `style-sampling` has five proven styles; **Collage Explainer** (one American policy or history question) is the fit for us, 3D True Crime second; both
need Pro and pull HeyGen's kit (and it wants the owner's voice). `reverse-any-video` (Pro) rebuilds a reference film frame by frame: useful to learn its grammar,
never to copy its content. Free alternative: snapshot a reference next to ours with `hyperframes snapshot --against ref.mp4`. Generative image/video
(`mcp__open_art__*`, `mcp__vidIQ__vidiq_generate_video`) costs credits and invents history: at most a clearly stylised title background, with the owner's OK and
YouTube's altered-content disclosure where it applies. `vidiq_find_broll` may give modern location footage; its terms were not checked.

## The 3 things that would most improve a 2-minute documentary test this week
1. **Word-accurate timing** (faster-whisper into `timing.json`): every photo, label and route lands on its word.
2. **Archive first, with a licence ledger** (loc.gov client; fetch the test's 8-10 items before writing scenes): real newspapers and maps are what make it feel like a documentary.
3. **Renders that survive restarts** (skip-if-rendered and a pinned version; try segmented `--resume`) plus the freeze/black gate: more time for critic rounds.

## Could not verify
- Speed of faster-whisper, segmented capture or Depth Anything 3 on THIS 4-core box (nothing was run).
- That segmented capture works with our WebGL scenes, `--start/--end`, or the RunPod patch.
- Installed size of faster-whisper with dependencies; size of individual registry blocks; per-block licences and external assets.
- Epidemic Sound plan and clearance; `vidiq_find_broll` terms.
- NARA and Smithsonian API key needs (NARA host answered 200, Smithsonian 403 without a key).
- Allmaps licence; David Rumsey commercial position (contradictory pages).
- Whether the PyPI `ctc-forced-aligner` 1.0.2 is the same project as the GitHub BSD-2 repo, and its default model's licence (do not use until checked).
- One secondary source (aivoicebase.com, 2026-11-24) calls **Chatterbox "retired, no support"**; voice A depends on it: back up the working `cb-venv` and weights.
- Whether DA3 gives visibly better parallax on our portraits.

## Sources
hyperframes.heygen.com/packages/cli and /changelog; github.com/heygen-com/hyperframes/releases/tag/v0.8.51; loc.gov/apis/json-and-yaml/working-within-limits;
loc.gov/apis/additional-apis/chronicling-america-api; mediawiki.org/wiki/Wikimedia_APIs/Rate_limits; wikitech.wikimedia.org/wiki/Robot_policy;
github.com/DepthAnything/Depth-Anything-V2; github.com/ByteDance-Seed/Depth-Anything-3; docs.pytorch.org/audio (MMS_FA); huggingface.co/SWivid/F5-TTS;
huggingface.co/fishaudio/s2-pro; remotion.dev/docs/license; davidrumsey.com/about and /about/copyright-and-permissions; viralmint.net/blog/how-to-run-whisper-ai-locally.
