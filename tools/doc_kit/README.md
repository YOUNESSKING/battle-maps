# doc_kit: documentary toolkit (built and tested 2026-12-22 / 23)

Plan: `research/study/14_repos_and_skills_scout_2026-12-22.md`. Everything new is in this folder. No finished film, no locked look or sound
file and not `setup.sh` was changed; changes to shared files are written below as PROPOSALS. Nothing here is used by a film yet.

| Tool | What it does | Needs | Tested |
|---|---|---|---|
| `render_queue.sh` | local render queue that skips finished scenes and survives a kill | hyperframes, ffmpeg | PASS |
| `word_times.py` | start/end time of every script word, from the narration wav | the doc_kit venv (faster-whisper) | PASS, with limits |
| `loc_fetch.py` | Library of Congress photos, maps, newspaper pages + licence ledger | python3 stdlib | PARTLY: 3 of 5 items live, then HTTP 429 |
| `commons_fetch.py` | Wikimedia Commons images + the same ledger | python3 stdlib + `COMMONS_CONTACT` | BLOCKED live (HTTP 429); offline checks pass |
| `qa_gates.py` | report-only freeze / black / silence / SSIM table | ffmpeg | PASS |
| `_fetch_common.py` | the polite HTTP client + ledger writer both fetchers share | python3 stdlib | (through the two) |
| `make_dummy_scene.sh`, `fixtures/`, `tests/` | cheap test composition; ground-truth audio maker; accuracy checks | Kokoro (tests only) | used for the numbers below |

## 0. Install (done in this container; repeat in a new one)

```bash
python3 -m venv ~/.venvs/doc_kit && ~/.venvs/doc_kit/bin/pip install faster-whisper==1.2.1 soundfile
~/.venvs/doc_kit/bin/python -c "from faster_whisper.utils import download_model as d; [d(m, cache_dir='/root/.cache/doc_kit/whisper') for m in ('small.en', 'base.en')]"
```

- Its OWN venv: `~/.venvs/doc_kit` = **377 MB** (faster-whisper 1.2.1 MIT, ctranslate2 4.9.4, av 19.1.0, onnxruntime 1.32.0, tokenizers 0.23.3,
  numpy 2.5.5). The cb-venv and the system Python were not touched.
- Models (Systran, MIT) in `~/.cache/doc_kit/whisper`: `small.en` 464 MB + `base.en` 141 MB = **605 MB**. Total on disk **0.98 GB**, all outside the repo.
- Only `word_times.py make` needs the venv. Every other command runs with the system `python3` (stdlib) + ffmpeg.
- Not installed, on purpose: ctc-forced-aligner, WhisperX, any model with a non-commercial or unclear licence.
- One trap, already handled: `faster_whisper.decode_audio` fails with the PyAV that pip installs today (`av` 19.1.0: "unexpected keyword
  argument 'metadata_errors'"). `word_times.py` decodes the wav with ffmpeg instead, so no extra pin is needed.

## 1. `render_queue.sh`: resumable local render queue

```bash
# scenes must be BUILT (kit/build_scene.py ...). OUTDIR gets NAME.mp4, NAME.mp4.ok.json, render_queue.log, logs/NAME.log
PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 DETACH=1 bash tools/doc_kit/render_queue.sh FILM/renders_full FILM/scenes/c1 FILM/scenes/c2 FILM/scenes/c5
SCENES_ROOT=/home/user/battle-maps/FILM/scenes bash tools/doc_kit/render_queue.sh FILM/renders_full c1 c2 c5     # bare names
bash tools/doc_kit/render_queue.sh FILM/renders_full --list scenes.txt                                          # one scene per line
bash tools/doc_kit/render_queue.sh FILM/renders_full FILM/scenes/c2:0-10                                        # a part -> c2_0-10.mp4
tail -f FILM/renders_full/render_queue.log          # one line per scene
kill -TERM $(cat FILM/renders_full/.render_queue.pid)   # stop it; the SAME command later renders only what is missing
FORCE=1 ...   STRICT_VERSION=1 ...   WORKERS=2 QUALITY=looks   KEEP_HF_TELEMETRY=1      # options (see the header of the script)
```

What it adds to the films' `tools/render_local.sh` (same hyperframes command: `render . -o OUT --workers 2 --quality looks`):

1. **Skip**: a scene is skipped when its mp4 is there AND (a) its duration equals the scene's `data-duration` within one frame, (b) its last
   second decodes cleanly and its size is the size recorded at render time, (c) the scene has not changed since (a key over `index.html`,
   `timing.js` and the size + mtime of every other scene file; hard-linked map art keeps its mtime, so a re-bake + rebuild changes the key).
   An mp4 from the old script (no key file) is skipped only if it is newer than `index.html`.
2. **Atomic**: hyperframes writes `.NAME.part.mp4`; it becomes `NAME.mp4` only after exit 0, "Render complete" and the same checks.
3. **Log**: one line per scene (`status=rendered|skipped|redo|FAILED`, durations, frames, seconds, exit code).
4. One queue per OUTDIR (lock); it waits for `/tmp/battle-maps-setup.done` (10 min, then runs `setup.sh` in the foreground; both paths
   tested with a stand-in marker); it removes its
   own leftovers after a hard kill (`.NAME.part.*`, and hyperframes' `work-<uuid>` frame folders); it records the
   hyperframes and Chrome versions with every render and warns when a finished scene was made by another version.
5. The renders of the queue do not send hyperframes' usage ping (`HYPERFRAMES_NO_TELEMETRY=1` for those processes only; the CLI setting,
   which is "enabled" in this container, is not changed; `KEEP_HF_TELEMETRY=1` leaves it as it is). Owner's call, see the scout report.

### Test results (all in `/tmp/doc_kit_work/`, nothing in the repo)

**Kill and resume, three 3-second dummy scenes (`make_dummy_scene.sh`)**: PASS. The log (date and path shortened):

```
23:01:10Z queue start: 3 scene(s) -> .../queue_test/out (hyperframes 0.10.4, workers 2, quality looks, fps 30)
23:01:19Z qa status=rendered dur=3.000000 exp=3 frames=90 secs=8 rc=0
23:01:23Z queue STOPPED by signal (current render killed; rerun the same command to resume)      <- kill -TERM during qb
23:01:26Z queue start: 3 scene(s) ...                                                             <- the same command again
23:01:27Z qa status=skipped reason=finished dur=3.000000 exp=3 frames=90
23:01:35Z qb status=rendered dur=3.000000 exp=3 frames=90 secs=8 rc=0
23:01:44Z qc status=rendered dur=3.000000 exp=3 frames=90 secs=9 rc=0
23:01:44Z queue end: rendered=2 skipped=1 failed=0
(third run: qa, qb, qc all status=skipped)
```

After the kill only `qa.mp4` + its key file were in the folder: no half file, no leftover process, no work folder.

| Case | Result |
|---|---|
| mp4 cut to 40 KB with its header intact (ffprobe still says 3.000 s) | `redo reason=damaged-file(last-second-does-not-decode)`. **The first version passed this file** (duration only); the last-second decode + size check were added because of it |
| scene edited after its render | `redo reason=scene-changed` |
| old-script mp4 without a key file, newer than index.html | `skipped reason=finished-no-key(newer-than-index.html)` |
| key file from another hyperframes version | skipped with `WARN=rendered-with-hyperframes-0.9.99(now-0.10.4)`; `STRICT_VERSION=1` re-renders |
| second queue on the same OUTDIR | refused, exit 2 |
| `SIGKILL` of the queue itself | hyperframes notices (`render_cancelled_parent_exited`) and cleans up; next run resumes |
| `SIGKILL` of the render process | scene `FAILED rc=137`, its `work-<uuid>` folder removed, queue goes on; stale folders (> 10 min untouched) removed at the next start |
| `FORCE=1`, range `qa:1-2` (1.000 s out), missing scene (exit 1) | as expected |

**Real Style W `--borrow` scenes** (Little Bighorn `c5` 10.62 s and `c2` 19.13 s with WebGL gun smoke, built by the unchanged
`kit/build_scene.py` into a temp root outside the repo, LOOK LOCK OK): PASS.

```
c5 status=rendered dur=10.633333 exp=10.62 frames=319 secs=167 rc=0     (1.9 frames/s)
c2 status=rendered dur=19.133333 exp=19.13 frames=574 secs=604 rc=0     (0.95 frames/s; 638 s on a second run)
```

So on this 4-core box a Style W scene renders at 1 to 2 frames per second: a 2-minute film (3,600 frames) is 30 to 60 minutes of
rendering, which is why skipping finished scenes matters.

### Segmented capture + `--resume` (hyperframes' own): works with two caveats, NOT adopted

Test: scene `c2` (574 frames, WebGL smoke) in a new folder, `HF_SEGMENTED_CAPTURE=true HF_SEGMENT_FRAMES=300 hyperframes render . --resume
-o c2_seg.mp4 --workers 2 --quality looks` (2 segments: 300 + 274 frames).

1. **First run failed by itself at the segment boundary**: "Sequential screenshot capture stalled: no frame progress for 60000ms (stuck at
   frame 300/574)". Most likely cause: the second segment has to run the scene forward to frame 300 before its first frame, and with
   the WebGL smoke that takes longer than the 60 s stall window. Segment 1 stayed in `~/.cache/hyperframes/segments/`.
2. **Second run, same command plus `HF_DE_STALL_MS=600000`**: "resuming: 1 segments complete", "segment skipped (resume)", segment 2
   rendered, "Render complete" in 6 m 30 s (the whole scene takes 10 m normally). So resume itself works.
3. **Frames** (SSIM, all 574 frames, against a normal render of the same scene):

| Compared with normal render 1 | mean | min | frames with SSIM 1.0000 |
|---|---|---|---|
| normal render 2 (the baseline: this scene is not identical from run to run) | 0.9903 | 0.9808 | 158 |
| segmented + resumed | 0.9848 | 0.9785 (frame 301) | 4 |

   Both are far above the look lock's full-frame limit (0.96), and frame 300 of the three renders looks the same side by side. But the
   segmented file has a small step exactly at the seam: frame 300 to 301 SSIM 0.970, where a normal render has 0.989 (mean pixel change 2.3
   levels instead of 1.1, spread thinly over the whole frame).

Verdict: usable in an emergency for one very long scene (with `HF_DE_STALL_MS` raised), but frames do not match a normal render exactly,
there is a measurable seam step, and it can only save part of ONE scene. The queue's scene-level skip gives the bigger gain with identical
output, so segmented capture stays out of the queue. Not tested: `--start/--end` with segments, the RunPod patch.

### Version pin PROPOSAL (not applied: `setup.sh` is unchanged)

Evidence:

- This container: `hyperframes --version` = **0.10.4**, installed 2026-12-01 16:11 UTC (`/opt/node22/lib/node_modules/hyperframes`,
  `/tmp/battle-maps-setup.log`: "[setup 16:11:35] hyperframes"). npm published 0.10.4 on 2026-11-30 23:25 UTC, so it was simply "latest" on
  the day this environment image was made.
- `setup.sh` line 9 installs only when the command is missing and without a version: `command -v hyperframes || npm install -g hyperframes`.
  A rebuilt environment would get today's latest, **0.10.63** (published 2026-12-22 17:44 UTC): 54 stable releases after 0.10.4, 14 of them
  in the last 7 days. `hyperframes doctor` already says "0.10.4 -> 0.10.63 available".
- The shipped films: **no version line exists** in `buford/`, `littlebighorn/` or `hancock/` (READMEs, build and gate logs, critics);
  render logs are git-ignored. Both READMEs say every render was local, the films were finished on 12-21 and 12-22, and this is the same
  cached image, so they were very probably rendered with 0.10.4, but that is an inference, not a record. Older notes: `ajackson/README.md`
  ("rendered locally (hyperframes 0.9.x) and on the pod (0.8.226)"), `research/runpod/patch_hf_chunks_gpu.sh` (written for 0.8.226).
- The browser is part of the look too: the renders use `/usr/bin/google-chrome` = Chrome for Testing **158.0.8127.36** from the environment
  image (`CHROME_PATH`), not something `setup.sh` installs.

Proposal:

1. `setup.sh`, replace the hyperframes line with a pin that also corrects a wrong version:
   `HF_VERSION=0.10.4; [ "$(hyperframes --version 2>/dev/null)" = "$HF_VERSION" ] || { log "hyperframes $HF_VERSION"; npm install -g hyperframes@$HF_VERSION >/dev/null 2>&1; }`
   and the same version in HANDOVER section 4.
2. Write the versions down with every render (the queue does: `"hyperframes": "0.10.4", "chrome": "158.0.8127.36"` in each `.ok.json`),
   and put one line "rendered with hyperframes X, Chrome Y" in each film README from now on.
3. Upgrade only on purpose: in a test folder render the look-lock golden moments on the new version
   (`check_look_lock.py --frames`, then `--mp4` on one scene), compare, and bump the pin in one commit with the owner's OK.

Other proposals for shared files (none applied): new films' `tools/render_local.sh` = one line calling this queue; the two timing
proposals in section 2.

## 2. `word_times.py`: word-accurate narration timing

```bash
# make (needs the venv; 21-26 s per minute of audio with small.en; what was heard is cached per paragraph next to the output)
~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make FILM/audio/voice.wav --timing FILM/audio/timing.json -o FILM/audio/word_times.json
~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make voice.wav --text script.txt -o word_times.json     # no timing.json: one block
#   --model small.en|base.en    --only KEY,KEY (after a re-voice)    --no-cache
# read (system python3, no venv)
python3 tools/doc_kit/word_times.py report  FILM/audio/word_times.json                       # how many words exact / fuzzy / interpolated
python3 tools/doc_kit/word_times.py phrase  FILM/audio/word_times.json ch1-3 "Sitting Bull, the Hunkpapa" "Gall, a Hunkpapa"   # film seconds
python3 tools/doc_kit/word_times.py phrase  FILM/audio/word_times.json ch1-3 "Gall, a Hunkpapa" --rel ch1-3                  # scene seconds
python3 tools/doc_kit/word_times.py anchors FILM/audio/word_times.json FIRST_KEY LAST_KEY    # [estimated, measured] pairs for a scene
```
```python
import sys; sys.path.insert(0, "/home/user/battle-maps/tools/doc_kit")
from word_times import load, phrase_time
W = load("FILM/audio/word_times.json"); t = phrase_time(W, "The Supreme Court", para="c-4")   # same phrase rule as B.at (text.indexOf)
```

Output JSON: `paragraphs[] = {key, start, end, text, words[]}`, `words[] = {w, c0, start, end, src, p, snap}` (`w` = the SCRIPT word,
`c0` = its character offset in the paragraph, `src` = `asr` heard exactly / `fuzzy` heard as something close / `interp` not heard, time
interpolated; `snap` = tied to a pause). Paragraph keys are the same ids `build_scene.py` uses.

How it works: faster-whisper (CPU, int8) listens to each paragraph (the paragraph windows come from `timing.json`, so an error cannot
spread); numbers, hyphens and punctuation are normalised on both sides ("1876" = "eighteen seventy-six", "300,000", "7th", "$106");
a sequence alignment maps what was heard onto OUR words; missed words are interpolated. Then the important step, **pause anchors**:
whisper's own word edges are only good to about 0.2 s, but pauses are exact in the audio, so each pause (80 ms or more) is matched to one
word boundary, punctuation preferred, and the word after it starts on the first voiced 10 ms.

### Test results

Ground truth: listening is not possible here and Kokoro gives no word times, so the truth was built: text synthesised with the repo's
Kokoro path (am_michael, 0.95) piece by piece, each piece trimmed to its speech and joined with a known gap, so the first word of every
piece has an exact start (`tests/make_splice_test.py`, scored by `tests/eval_word_times.py`).

**A. Real script, cut at every punctuation mark** (the first 6 Hannibal paragraphs, 13 to 22 s each, 271 words, 104 s; 36 phrase starts:
6 paragraph, 13 sentence, 17 after a comma). This is the case that matters: does every pause land on the right word?

| Method | median error | within 50 ms | within 250 ms | worst |
|---|---|---|---|---|
| **word_times, small.en** | **5 ms** | **36 of 36** | 36 of 36 | 30 ms |
| word_times, base.en | 5 ms | 35 of 36 | 35 of 36 | 495 ms (one miss, below) |
| today: the kit's `at()` (B.at + silence anchors at sentence starts) | 49 ms | 20 of 36 | 32 of 36 | 581 ms |
| today: raw character position (B.at alone, `make_archive_lb.py`) | 218 ms | 8 of 36 | 20 of 36 | 867 ms |

After commas, where today's kit has no anchor: kit `at()` median 135 ms (worst 581), word_times 5 ms.
Hand-check of 10 phrases from that test (truth / word_times small.en / kit at() / raw B.at, seconds):

| Phrase start | truth | word_times | kit at() | B.at |
|---|---|---|---|---|
| "In a single afternoon." | 11.37 | 11.36 | 11.32 | 11.07 |
| "Eight legions." | 22.35 | 22.35 | 22.30 | 22.18 |
| "Around eighty-six thousand men." | 23.64 | 23.64 | 23.60 | 23.16 |
| "He was outnumbered almost two to one," | 39.67 | 39.69 | 39.64 | 39.21 |
| "a thousand miles from home," | 43.95 | 43.95 | 43.85 | 43.67 |
| "he had sworn an oath to his father" | 49.33 | 49.33 | 49.13 | 49.21 |
| "over the Pyrenees," | 71.47 | 71.47 | 71.30 | 70.93 |
| "across the Rhône," | 72.84 | 72.84 | 72.42 | 72.09 |
| "and straight over the Alps" | 74.06 | 74.05 | 73.47 | 73.19 |
| "one after another." | 93.36 | 93.36 | 93.65 | 93.14 |

The one base.en miss: "...two hundred and sixteen B.C., | on a dusty plain". The voice speaks the letters of "B.C." apart (a 130 ms gap)
and base.en put the comma at that inner gap (0.5 s early). small.en got it right. Spelled abbreviations are the weak spot.

("Today's kit `at()`" in these tables = the anchor rule of `kit/build_scene.py` and the kit's `at()` formula, re-written in Python in
`tests/eval_word_times.py` for the comparison; the kit itself was not run.)

**B. Cuts in the MIDDLE of sentences** (two test paragraphs, 25 pieces, 17 joins inside a sentence with only 30 ms between pieces, so no
pause to anchor on). This measures whisper's own word edges, and it is a hard case (each piece ends like a sentence end):

| Method, 17 mid-sentence starts | median error | within 100 ms | within 250 ms | worst |
|---|---|---|---|---|
| word_times, small.en | 160 ms | 7 of 17 | 16 of 17 | 260 ms |
| word_times, base.en | 205 ms | 5 of 17 | 11 of 17 | 380 ms |
| today: the kit's `at()` | 160 ms | 6 of 17 | 14 of 17 | 383 ms |

**So, plainly:** a phrase that starts after a pause (a sentence, a clause after a comma, a paragraph) is placed to about 10 ms. A word in
the middle of a breath group is NOT better than today's estimate (about 0.15 to 0.25 s either way). Start cues on phrase starts.

**C. A real narration** (`hannibal/audio/voice.wav`, 15 min 52 s, 46 paragraphs, 2,363 words):

| | small.en (default) | base.en |
|---|---|---|
| speed on this 4-core box | **21 to 26 s per minute of audio** (337 to 419 s in all, three runs) | **12 to 13 s per minute** (194 and 202 s) |
| a 2-minute test / a 28-minute film | under 1 min / 10 to 12 min | about 25 s / about 6 min |
| script words heard exactly / close / interpolated | 99.1 % / 12 / 9 | 98.1 % / 21 / 23 |
| peak memory | 938 MB | 450 MB |
| second run (what was heard is cached) | 1.5 s for the whole film; after a re-voice only the changed paragraphs are heard again | a few seconds |

No word labels exist for it, so two checks without them: (1) 483 of the 2,363 words are tied to a pause. (2) At the 131 sentence starts,
word_times and today's kit `at()` agree within 100 ms on 113; they differ by more than 250 ms on 11, and on all 11 word_times sits on the
end of the longest pause nearby (measured separately with ffmpeg `silencedetect`), while the kit's value is 0.4 to 1.9 s away (examples:
"It remains one" 14.66 vs kit 14.14; "But what exactly" 102.05 vs 100.17; "By nightfall," 793.63 vs 794.70). So, by that measure, on
real audio today's anchors miss about 1 sentence start in 12 and the new times none. One wrong case was found this way in an earlier version
("...should I cover next? | Let me know": the long "-xt" release was taken for the pause) and fixed; it is now 949.47 (kit 949.43).

Typical non-exact words: "two hundred [and] sixteen" (the voice swallows "and"), "Rhône", "Arretium", "Aemilius", "plain" heard as
"plane". They still get a time from their neighbours.

Limits: English models only; names can be mis-heard (the time is still used, `src: fuzzy`); spelled abbreviations ("B.C.", "U.S.") can
pull a pause to the wrong side with base.en; mid-sentence words +-0.2 s; with `--text` (no `timing.json`) the whole file is one block and
nothing is cached per paragraph. Run `report` and look at every `interp` word before trusting a cue that starts on it.

### How `build_scene.py` / `B.at` / `make_archive` could consume it (PROPOSAL, nothing edited)

- Scenes call the kit's `at(para, phrase)`, which is `B.at` (character position) corrected through `SCENE_TIMING.anchors`, a list of
  `[estimated, measured]` pairs that `kit/build_scene.py` builds today from silences at sentence starts.
- `word_times.py anchors W.json FIRST LAST` prints the same kind of list with ONE PAIR PER WORD (estimated = exactly what `B.at` computes,
  measured = the word's start). **No JS change is needed**: `build_scene.py` would only do, when `audio/word_times.json` exists,
  `from word_times import load, anchor_pairs; scene_t["anchors"] = anchor_pairs(load(".../audio/word_times.json"), first, last)`
  and keep today's silence anchors as the fallback.
- Checked by simulation with the kit's own `at()` formula on a 5-paragraph Hannibal scene (270 words, 270 pairs, 4.5 KB): `at()` returns
  the measured word start within 1 ms for 98.5 % of the words (worst 40 ms).
- `make_archive_lb.py` (cue phrase -> shot time by character position) would call `phrase_time(W, phrase, para)` instead.
- Why it is only a proposal: `lock.json` hashes parts of `marion/kit/build_scene.py`; after the change run `check_look_lock.py` and ask
  the owner if it trips. Timings shift by up to ~0.5 s, so new films only, never a re-timing of a finished film.
- Until then, without touching the kit: `word_times.py phrase ... --rel FIRST_KEY` gives scene seconds to type into a scene as measured
  onsets (the `W_ = { ... }   // measured onsets` pattern `littlebighorn/scenes-src/c5.js` already uses).
- A possible next step, NOT verified: the Kokoro model computes its own word durations, but the ONNX file only outputs audio; exposing
  them needs the `onnx` package (not on the install list). That would be exact for every word, with no speech recognition at all.

## 3. `loc_fetch.py`: Library of Congress client with a licence ledger

```bash
python3 tools/doc_kit/loc_fetch.py list   "Appomattox Court House 1865" --kind photos --n 20            # look first, download nothing
python3 tools/doc_kit/loc_fetch.py search "Appomattox Court House 1865" --kind photos --n 5 --out DIR   # photos, prints, drawings
python3 tools/doc_kit/loc_fetch.py search "Lee surrender" --kind newspapers --dates 1865/1865 --n 2 --out DIR   # Chronicling America pages
python3 tools/doc_kit/loc_fetch.py search "Appomattox" --kind maps --n 1 --out DIR
python3 tools/doc_kit/loc_fetch.py item https://www.loc.gov/item/2014646191/ --out DIR                  # items chosen by hand
python3 tools/doc_kit/loc_fetch.py ledger --out DIR                                                     # rewrite SOURCES.* (no network)
#   --max-px 4000 (long side)   --prefix loc_   --refresh
```

- For each item: the item JSON, then the best image: the largest JPEG the item lists, or, when that is small and a master scan exists, a
  JPEG of up to `--max-px` from LoC's IIIF image service (never upscaled). In the test the items listed only 1024 px JPEGs next to
  150 MB TIFFs; the tool fetched 4000 px JPEGs of 1.2 to 1.8 MB instead.
- Ledger per item: title, date, creator, item URL, the rights text AS GIVEN (`rights_advisory` + the item's rights statement), a verdict
  and why, the image URL, pixel size, bytes, sha256, fetch time, the query. Files: `SOURCES.csv` (everything), `SOURCES.md` (the
  `littlebighorn/assets/media/SOURCES.md` line format), `sources.json` (state), `.cache/` (every JSON reply).
- Verdict: `public-domain-stated` (the text itself says public domain; for Chronicling America its own "more than 95 years ago" rule and
  the page date), `no-known-restrictions` ("No known restrictions on publication": LoC's statement, not a licence grant), `check-by-hand`
  (restricted, "rights status not evaluated", no rights text, anything not recognised). 10 rights texts were checked as unit cases.
- Manners: one request at a time, at least **6.5 s** apart (the gap is kept across runs in `~/.cache/doc_kit/loc_throttle.json`), stop at
  once on HTTP 429 or a non-JSON reply and refuse to send anything for an hour, every reply cached, generic User-Agent
  `doc-research-client/1.0`, only `www.loc.gov` and `tile.loc.gov`, redirects to other hosts not followed. Resumable: an item already in
  `sources.json` with its file on disk costs no request. Downloads are checked to be images (magic bytes) and are never executed.

### Test (query "Appomattox Court House 1865", into `/tmp/doc_kit_dl/loc_test/`)

**Run 1 (23:18 UTC), `search "Appomattox Court House 1865" --kind photos --n 3`: PASS.** 23 hits; 3 photographs saved in 74 s with 10
requests (1 search + 3 x item record, scan size, image), each at least 6.5 s after the one before. `SOURCES.md` as written by the tool:

```
loc_2014646169_mclean-s-house-appomattox-va-scene-of-genera.jpg | McLean's House, Appomattox, Va., scene of General Lee's surrender (photographed 1865, April, [printed between 1880 and 1889]) | O'Sullivan, Timothy H., 1840-1882, photographer | https://www.loc.gov/item/2014646169/ | LoC: No known restrictions on publication. [no-known-restrictions]
loc_2014646191_appomattox-court-house-va-april-1865.jpg | Appomattox Court House, Va., April 1865 (photographed 1865, [printed later]) | O'Sullivan, Timothy H., 1840-1882, photographer | https://www.loc.gov/item/2014646191/ | LoC: No known restrictions on publication. [no-known-restrictions]
loc_2018666732_appomattox-court-house-va-mclean-house.jpg | [Appomattox Court House, Va. McLean house] (1865 April.) | O'Sullivan, Timothy H., 1840-1882, photographer | https://www.loc.gov/item/2018666732/ | LoC: No known restrictions on publication. For information, see "Civil war photographs, 1861-1865," https://www.loc.gov/rr/print/res/120_cwar.html [no-known-restrictions]
```

Files: 4000 x 3041, 4000 x 3268 and 4000 x 3195 px JPEGs (1.2 to 1.8 MB each; one was opened and is the McLean house photograph).
`SOURCES.csv` adds, per item: the full rights text, the reason for the verdict, the reproduction number (e.g. LC-DIG-ppmsca-35159), the image
URL, bytes, sha256 and the fetch time. Running the same items again: "have ... (no request)", 0 requests.

**Run 2 (23:20 UTC), `--kind newspapers` and `--kind maps`: BLOCKED by the service.** The first request got **HTTP 429 from www.loc.gov**.
The tool stopped at once, wrote the stop time, and the next command refused without sending anything ("blocked until 00:20:03Z").
One retry after that hour (00:21 UTC): 429 again, stopped again until 01:21 UTC. So **3 of the 5 items were fetched; no newspaper page
and no map.** Before the first 429 we had sent 15 requests to LoC hosts in 7 minutes (7 to www.loc.gov, 8 to tile.loc.gov), at most 10 in
74 s (8 per minute; the scout report quotes 20 JSON requests per minute, and 10 per minute in total from LoC's legal page). Either that
pace is still too fast for LoC in practice, or other traffic from this container's shared outgoing address used up the allowance (Hugging
Face's download warning about "your IP address" shows the address is shared). I cannot tell which; the fact is the 429. Nothing was done
to get around it. For a bigger batch, slow down: `LOC_MIN_GAP=12 python3 tools/doc_kit/loc_fetch.py ...`.

Not proven end to end because of that: newspaper pages and maps. What was checked for newspapers: a real search reply saved before the
block (5 pages, e.g. Edgefield Advertiser, 26 April 1865) is read correctly and gives the page's IIIF address
(`tests/test_fetch_offline.py`). The first real newspaper and map fetch must be read with care.

## 4. `commons_fetch.py`: Wikimedia Commons client

```bash
COMMONS_CONTACT=<contact address> python3 tools/doc_kit/commons_fetch.py search "Appomattox Court House 1865" --n 3 --out DIR
COMMONS_CONTACT=<contact address> python3 tools/doc_kit/commons_fetch.py file "File:Marcus_Reno.jpg" "File:Fwbenteen-1865-tilford.jpg" --out DIR
COMMONS_CONTACT=<contact address> python3 tools/doc_kit/commons_fetch.py verify "File:Marcus_Reno.jpg"     # licence only (the 4 unverified Little Bighorn lines)
python3 tools/doc_kit/commons_fetch.py ledger --out DIR
#   --width 3840 (a standard Commons thumbnail step)   --any-licence   --prefix commons_
```

- **It refuses to run without `COMMONS_CONTACT`** in the environment (exit 2). The value is read at run time and used in one place only:
  the User-Agent header (`doc-research-client/1.0 (<contact>)`) of requests to `commons.wikimedia.org` and `upload.wikimedia.org`. It is
  never printed, cached, logged or written to the ledger; a redirect to any other host is not followed. Set it on the command line of the
  run. Do not put it in a file, in this README or in a commit.
- One API call (`generator=search` + `prop=imageinfo`, `extmetadata`: LicenseShortName, Artist, Credit, UsageTerms, Restrictions...) gives
  the licence of every hit; the image comes as a thumbnail at a standard width, not as a multi-hundred-MB original.
- Verdict: `public-domain-stated` (Public domain, PD-..., CC0), `no-known-restrictions` ("No restrictions"), `check-by-hand` for every
  CC BY / CC BY-SA / GFDL file (attribution and share-alike duties). `search` downloads only the first two kinds unless `--any-licence`.
- Manners: one request every 2 s (kept across runs), `maxlag=5`, back off on maxlag and on 429 (30 s, then 120 s, honouring Retry-After),
  then stop and refuse for an hour.

### Test

- Without `COMMONS_CONTACT`: refuses, exit 2, nothing sent. PASS.
- Live, with the variable set on that one command line, twice, one hour apart (23:22 and 00:25 UTC): **every request was answered HTTP 429
  by commons.wikimedia.org** (Retry-After 1 to 18 s), with the compliant User-Agent. Each time the client backed off 30 s and 120 s, then
  stopped and blocked itself for an hour. **0 items fetched.** It is the answer the Little Bighorn session and the scout's probe got
  too; this time it came even with the User-Agent Wikimedia asks for. Nothing was done to get around it.
- Offline (`python3 tools/doc_kit/tests/test_fetch_offline.py WORK_DIR`, a SYNTHETIC API reply in the documented shape, no network): the
  requests go only to the two Wikimedia hosts, the contact is only in the User-Agent, never in a URL or a file; the CC BY-SA file is
  skipped, the public-domain and the no-restrictions files are saved, the ledger is written: PASS. So the logic runs, but it has **not
  met the live API yet**: read the first live ledger carefully.
- Address check after both live runs: `grep -rl -i -F <the address>` over the repo, `/tmp/doc_kit_dl`, `/tmp/doc_kit_work`,
  `~/.cache/doc_kit` and `~/.venvs/doc_kit`: **0 files**.

## 5. `qa_gates.py`: report-only quality gates

```bash
python3 tools/doc_kit/qa_gates.py FILM/build/FILM.mp4                                        # freeze + black + silence table
python3 tools/doc_kit/qa_gates.py FILM/build/FILM.mp4 --ignore 0-9.5,771-790 --json gates.json   # leave out known holds (title, end screen)
python3 tools/doc_kit/qa_gates.py NEW.mp4 --ref APPROVED.mp4 --ref-every 10                  # + SSIM against another cut, every 10 s
python3 tools/doc_kit/qa_gates.py APPROVED.mp4 --grab refs/ --ref-times 3,12.5,40            # save a reference frame set (NAME@SECONDS.png)
python3 tools/doc_kit/qa_gates.py NEW.mp4 --ref-frames refs/                                 # + SSIM against that set
#   --freeze-s 2.0 --freeze-noise 0.001   --black-s 0.10   --silence-s 1.5 --silence-db -50   --ssim-min 0.95   --fail-on freeze,black
```

It only reads and prints (time, to, length, frame number, kind, note); exit code 0 unless `--fail-on` is given. It ADDS to
`check_look_lock.py`, `check_sound_lock.py`, `dark_scan.py` and `flash_check.py`; it replaces none of them. A still map or a held card is
a "freeze" by design: read the table, tune `--freeze-s` or `--ignore`, never restyle because of it.

### Test

- A 10 s film with planted faults (frame frozen 3.0 to 6.0 s, black 6.0 to 7.0 s, audio muted 4.0 to 7.0 s): PASS, all three found.

```
        time          to    length    frame  kind
   00:02.933   00:06.000     3.07s       88  freeze
   00:04.011   00:07.019     3.01s      120  silence
   00:06.000   00:07.000     1.00s      180  black
```

- Real renders: `c5.mp4` (10.6 s) and `c2.mp4` (19.1 s): "nothing suspicious found", "NO AUDIO STREAM (silence gate skipped)", 3.3 s of
  run time for 10.6 s of 1080p (about 3x faster than real time, so about 9 minutes for a 28-minute film).
- SSIM options: a frame set grabbed from the normal `c2` render (3 frames) against the segmented `c2`: 0 rows (same picture); against
  `c5` (another scene): listed, SSIM 0.75 and 0.67, and "could not compare" for a time past the end of the file; normal `c2` run 2 against
  run 1 every 5 s: 0 rows. `--fail-on freeze,black` on the faulty film: exit 1. `--ignore 2.5-7.5`: the three rows marked "(ignored)".

## 6. Registry blocks survey (nothing added to the repo)

`hyperframes catalog --json` in `/tmp/doc_kit_dl/registry_test/`: **452 items** (213 blocks, 239 components). Searches run: film grain,
light leak, newspaper, document highlight, kinetic type, title, map, parallax, depth, transition, lower third, timeline, typewriter,
quote, photo, archive, ken burns, vignette, paper, chapter, counter, caption ("archive" and "chapter": 0 hits; "newspaper": 1).

The 15 most useful for a history documentary (free-style test only; never in a locked Style W film without the owner's OK):

| # | Name | Kind | One line |
|---|---|---|---|
| 1 | `grain-overlay` | component | animated film grain over everything (CSS, inline SVG noise) |
| 2 | `organic-light-leak-overlay` | block, 4 s | a warm light leak that passes once: memory beats, chapter turns |
| 3 | `marker-highlight` | component | a hand-drawn marker stroke (highlight, circle, underline) lands on one word: the highlighted line of a document |
| 4 | `text-match-cut` | component | one line of type turns into another in mid-move: date to date, name to name |
| 5 | `typewriter` | component | text typed character by character with a cursor: telegrams, dispatches, orders |
| 6 | `camera-rig-depth-stack` | component | a camera moves through cards stacked in depth with focus shift: several archive photos in one move |
| 7 | `focus-rack` | component | focus shifts from one card to another at a different depth: portrait to document |
| 8 | `parallax-zoom` | component | the centre card grows to full frame while the others slide out: from a wall of photos into one |
| 9 | `ridged-burn` | block, shader | a film-burn transition for chapter cuts |
| 10 | `cinematic-zoom` | block, shader | zoom-blur transition with a slight colour split |
| 11 | `lt-kicker-name` | block, 4.8 s | lower third without a card: small kicker, heavy name, drawn baseline: who is in the photograph |
| 12 | `torn-paper-rip` | component | a paper tear runs across the frame and lifts away to the next scene |
| 13 | `ink-bleed-reveal` | component | ink blooms through paper and resolves into a mark: chapter numbers |
| 14 | `titlecard-calm` | component | restrained title card: small kicker + headline, slow drift |
| 15 | `whiteboard-ink` | component | draws your own SVG strokes one at a time with a pen tip: a route traced on a period map |

Also worth a look: `count-up` / `number-wheel` (casualty and money counters), `vignette`, `cinemagraph`, `hw-write-title` (handwritten
write-on), `paper-collage-reveal`, `freeze-frame-dressing`, `inline-highlight`, `transitions-dissolve`. Skip `world-map`, `us-map`,
`us-map-flow`: modern borders.

`hyperframes add <name>` in a new folder (`/tmp/doc_kit_dl/registry_test/proj`): **works** for all 5 tried. Sources read, nothing run:

| Block | Size | External things it fetches at render time | Notes |
|---|---|---|---|
| `marker-highlight` | 365 lines | GSAP 3.14.2 from cdn.jsdelivr.net | font = `var(--font-display, Inter, system-ui)`: no font file, set ours |
| `organic-light-leak-overlay` | 126 lines | GSAP from cdn.jsdelivr.net | pure CSS gradients, no images |
| `grain-overlay` | 75 lines | none | inline SVG noise, CSS keyframes |
| `ridged-burn` | 378 lines | GSAP from cdn.jsdelivr.net + **Google Fonts** `@import` (Space Mono, Bebas Neue, JetBrains Mono, Lato) | WebGL shader: expect it to be slow on our software renderer |
| `text-match-cut` | 324 lines | GSAP from cdn.jsdelivr.net | |

None of the blocks was rendered here: this is a source survey. Before any use: point the `<script>` at our own `vendor/gsap.min.js` (it is the same GSAP 3.14.2) and replace the Google Fonts import
with our local fonts, so a render never needs the network. No licence text is inside the block files; the npm package says Apache-2.0
and GSAP has its own standard licence (already vendored in our films). No images, audio or video come with these five.

## 7. How a 2-minute documentary test should use this kit

0. Once per container: section 0 (venv + models). Wait for `/tmp/battle-maps-setup.done`.
1. **Archive first** (before writing scenes): pick with `loc_fetch.py list ...`, then fetch 8 to 10 items into the test's own folder,
   e.g. `python3 tools/doc_kit/loc_fetch.py search "..." --kind photos --n 5 --out TEST/assets/media/archive`, plus
   `--kind newspapers --dates YYYY/YYYY --n 2` and `--kind maps --n 1`. Commons only when LoC has no picture of the person, with
   `COMMONS_CONTACT` set for that command. Open `SOURCES.md`: use only `public-domain-stated` and `no-known-restrictions` lines; a
   `check-by-hand` line means read the item page first. Copy the lines into the film's `assets/media/SOURCES.md`. LoC allows few requests:
   plan 20 s per item and expect an hour's stop if it answers 429.
2. **Script** (about 300 words; first paragraph `[MAP: ...]`, every paragraph tagged), names check (`tts/PRONUNCIATION.md`).
3. **Voice**: the film's `tools/narrate.py` (Kokoro am_michael) -> `audio/voice.wav` + `audio/timing.json`, then voice A
   (`tts/convert_voice.py`, same timing).
4. **Word times**: `~/.venvs/doc_kit/bin/python tools/doc_kit/word_times.py make TEST/audio/voice.wav --timing TEST/audio/timing.json -o
   TEST/audio/word_times.json` (about 1 minute), then `report`. For every cue: `word_times.py phrase TEST/audio/word_times.json PARA
   "phrase" --rel FIRST_PARA_OF_THE_SCENE`. Put cues on phrase starts (after a pause): those are exact.
5. **Build scenes** with the unchanged builder (`python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow`), typing the measured seconds
   in as onsets (the `W_ = {...}` pattern); archive shot times in `archive.json` from the same `phrase` command. `hyperframes lint .`,
   snapshots, look at them.
6. **Render queue**: `PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 DETACH=1 bash tools/doc_kit/render_queue.sh TEST/renders_full
   TEST/scenes/a TEST/scenes/b ...`; watch `render_queue.log`; after a stop, a container restart or a scene fix run the SAME command:
   only missing or changed scenes render. Plan about 1 frame per second for WebGL scenes.
7. **Assemble** with the film's own finalize script, then the **gates**: `python3 tools/doc_kit/qa_gates.py TEST/build/TEST.mp4` (add
   `--ignore` for the end screen), together with `check_look_lock.py --mp4`, `check_sound_lock.py`, `dark_scan.py`, `flash_check.py`.
8. Critics, fixes, and step 6 again (only the changed scenes render).

For the third, free-style test: the same steps, plus registry blocks from section 6 in that test's own folder, with local GSAP and fonts.

## 8. Not done / open

- Nothing is wired into a film; the three proposals (version pin, `render_local.sh` -> queue, word times in `build_scene.py` /
  `make_archive`) need the owner's OK.
- `word_times.py`: no check on a voice-A (converted) narration: no such wav is in the repo (wavs are git-ignored); the timing is the
  same by design, but run `report` on the first one.
- `loc_fetch.py`: newspaper pages, maps and the `list` command were not run against the live service (HTTP 429). `commons_fetch.py`:
  nothing was fetched live (HTTP 429); `search`, `file` and `verify` ran only against the synthetic reply.
- `word_times.py --text` (no `timing.json`): tried on the 41 s test audio only (sentence starts within 10 ms); a whole film as one block
  was checked for the alignment step alone (2,375 tokens in 13 s, same matches as paragraph by paragraph), not end to end.
- Segmented capture: not tested with `--start/--end` or on RunPod.
- Test material is in `/tmp/doc_kit_work/` and `/tmp/doc_kit_dl/` (not in git; it disappears with the container).
