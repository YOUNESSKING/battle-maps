# Assembly + sound agent brief (Battle 30, Kings Mountain: the MIX look)

The film (~22 min 47 s of narration + a 16 s end tail, 1920x1080, 30 fps) is rendered as many separate pieces by other agents:
- DESK scenes (hyperframes compositions built by `desk/build_desk.py`; each covers whole script paragraphs: from the start of its first
  paragraph to the start of the paragraph after its last, on the film clock of `audio/timing.json`; the first scene `d0` has `--pre 1.0`
  so it starts at film 0.0);
- STYLE W battle scenes (`kit/build_scene.py --borrow` then `tools/apply_units_km.py` -> `scenes_v5/<scene>`, rendered to
  `renders_v5/<scene>.mp4`; same paragraph-to-paragraph timing), whose own plaque / pocket watch / THE ARMIES key are hidden and get the
  new look's date slip, time slip and side key laid over (`build/furniture.json`, written by the Style W agents);
- the cloud DIVE (the locked dive block's frames for the opening, and `build/dive_clean.mp4`, a clean dive with no pins, reused for the
  chapter-2 dive and, played backwards and fast, for every RISE back to the desk).
You build the tools that turn these into the film, twice over (two sound mixes), and the pilot. Work in
`/home/user/battle-maps/kingsmountain/` only (`tools/*_km.py|sh`, `build/`, `sound/`). Never edit `marion/`, `research/`,
`kingsmountain_test/`, `desk/kit`, scenes, `script.md`, `audio/`. Do not git commit or push. Videos, links, tokens never go into git.

## Read first
`research/START_BATTLE_30_KINGS_MOUNTAIN.md` (section 0 "Sound", sections 2-3), `kingsmountain_test/NOTES.md` (V3 sound, V5/V6/V7
assembly; licences table), `tools/assemble_v5_km.sh`, `tools/mix_free_km.py`, `tools/mix_v5_km.py`, `tools/finalize_km.sh`,
`tools/assemble_full.py`, `tools/opening_chain_km.sh`, `tools/run_v1_km.sh` (the test's assembly and both mixes: your starting point),
`desk/README.md` (each built desk scene has `land.json` with its landings, PAPER times and pin hits), `geronimo/tools/finalize_ge.sh`,
`tp_limit_ge.sh`, `add_tail.py`, `rq.sh` and `geronimo/README.md` lessons (detached runs, segment cache, true-peak limiter, 720p),
`tools/doc_kit/README.md` (render_queue.sh, qa_gates.py), `STYLE_LOCK.md` sections 3-5 (the locked sound kit, music, levels),
`tools/check_sound_lock.py`, `research/look_lock_stylew/LOCK.md` section 4 (the `--mp4` gate), `STYLEW_AGENT_BRIEF.md`,
`DESK_SCENE_BRIEF.md`, `script.md`, `audio/timing.json`.

## The edit (the orchestrator keeps `build/edit.json` up to date; you define its format and write the first version)
Film order (ids = scene names; paragraph ranges in brackets):
`d0` desk kmwide [k-1..k-7] is rendered whole but used only for film 0-9.5 s and from the rise (~77.6 s) to its end; between them: the
opening dive (9.5-11.8 s) and Style W `s1` (from 11.8 s) `s2` `s3` `s4` [k-1 tail..k-4], then the rise. Then desk `f1` [f-1..f-4], `f2`
[f-5..f-8] (ends on a chapter card; the camera has pushed toward the ridge), the chapter-2 DIVE laid over the first ~2.3 s of `h1`, Style W
`h1`..`h5` [h-1..h-5], a full-frame chapter card (CHAPTER THREE / QUARTER) in the gap after h-5, Style W `q1` `q2` `q3` [q-1..q-3], the RISE
into desk `q4` [q-4..q-6], then desk scenes `r1` [r-1..r-4], `r2` [r-5..r-6], `r3` [r-7], `p1` [p-1..p-4], `p2` [p-5..p-7], `c1`
[c-1..c-3], `c2` [c-4..c-5], `m1` [m-1..m-4], `m2` [m-5], `s8a` [s-1..s-3], `s8b` [s-4..s-5] + the 16 s end tail (slow 4 % push-in on the
last frame, as `geronimo/tools/add_tail.py`). Scene names or splits may change: everything must come from `build/edit.json`, nothing
hard-coded.
Rules of the cut:
- Frame-exact: film frame n = round(30 * film seconds); every piece sits on its own paragraph times; never a dropped or doubled frame;
  the total = narration length + tail. Verify with a frame count.
- Every boundary between two pieces is a SOFT cut: over the first 10 frames of the new piece, dissolve from the previous piece's last
  frame (held) to the new piece. No extra frames.
- Dive in: 15-frame dissolve from the desk scene (its camera is already pushing into the ridge) into the dive frames; the dive's own
  landing hands over to the Style W scene as the test's chain did (opening) or by a 10-frame dissolve at the fullest cloud (chapter 2).
- Rise: the clean dive frames backwards at about 3x (as the test: about 0.7 s), 6-frame dissolve out of the battle, 10-frame dissolve
  into the desk scene, whose camera starts close on the ridge and pulls back.
- Furniture over the Style W pieces from `build/furniture.json` (date slip top-left, time slip under it, side key bottom-left, exactly
  the desk kit's look: render the PNGs with alpha from the desk kit's own DOM/CSS so they are pixel-identical to `D.date`, `D.time`,
  `D.key` in the desk scenes: see `deskkit_proof.jpg` frames 8-9; a flip/fade of at most 4 frames ending on the given time). The date
  slip must be continuous across desk -> dive -> battle -> rise (no gap, no double).
- The chapter card over the battle (CHAPTER THREE / QUARTER): the desk kit's `D.chapter` look as a full-frame overlay (dark veil +
  kicker + rule + title + light leak), fading in after h-5's last word and out over q-1's first 10 frames.
- Segment cache + resume (a container restart must not lose work); long runs detached (`setsid nohup`), log to `logs/`.
- Encode: x264 crf 17 for the master, yuv420p, bt709 tags, +faststart; 720p preview; md5 file.

## Sound: TWO masters from the same picture
A. **V5-style mix (the owner approved this sound on the test):** voice A (`audio/voice_A.wav` when its conversion has finished; until
   then `audio/voice.wav`, the timing-identical plain voice) + a quiet documentary music bed + a few effects on visible actions: a tap
   where a pin touches the paper, a card set down where a paper slip lands (every desk scene's `land.json` lists them), our Jackson
   flintlock shots (`ajackson/sound/shots_flint`) on each drawn muzzle flash of the Style W scenes (their shot logs), and for the dive /
   rise the locked film's own dive sound if the locked kit has one (else none). -14 LUFS integrated, true peak <= -1.5 dBTP, music ducked
   under the voice, no effect on top of a word where it masks it. The test's bed and paper effects came from Epidemic Sound through its
   connector (tools named like `SearchRecordings`, `DownloadRecording`, `SearchSoundEffects`, `DownloadSoundEffect`: find them with your
   tool search): music "Down to Seconds" (Trevor Kowalski); effects "Tap On Paper On Wood", "Greeting Card, Place Down On Wooden Surface
   01", "Playing Card, Single, Place Down On Table 04". Download those again into `sound/es/` (NOT in git) and choose 5-7 MORE beds of the
   same family (sparse, low, period-neutral documentary underscore: piano / strings / drones, no drums, no vocals; a darker one for
   chapters 3-4, a warmer one for chapters 7-8) so that 23 minutes never loop audibly: one bed per chapter or two, crossfaded in the
   chapter gaps. Write `sound/SOURCES.md` (track, artist, id, use) and the plain statement that publishing with these needs an active
   Epidemic Sound subscription covering the channel (licence NOT confirmed). If the connector is not available to you, stop on that
   point only, say so, and build mix A with the locked music as a stand-in so the pipeline is proven.
B. **Locked-music master:** the same picture with ONLY our locked sound kit and the locked r22 music bed and levels (STYLE_LOCK 3-5; the
   film pipeline's `make_film_audio.py` / finalize as #27 and #29 used; the test's V1 mix is the pattern): no Epidemic material at all,
   no paper effects that are not in the locked kit. `tools/check_sound_lock.py` must print SOUND LOCK OK on it.
Gates on both: `tools/doc_kit/qa_gates.py` (ignore the end tail), LUFS / true peak printed; on the Style W parts
`check_look_lock.py --mp4` (dark frames, flash sync) using a battle-only cut as the test did.

## Deliver, in this order
1. `tools/assemble_km.py` (picture from `build/edit.json`, `--from/--to` film seconds for a partial build, `--pilot`),
   `tools/mix_a_km.py`, `tools/mix_b_km.py`, `tools/finalize_km2.sh` (both masters + 720p + md5 + gates), `build/edit.json`,
   a short `tools/README_km.md`.
2. PROVE it now on what exists: other agents are still building; use any renders present (`renders_v5/`, `desk/` renders, the dive) and
   for missing pieces a labelled placeholder so that the whole timeline assembles end to end at low cost (e.g. 480p grey cards with the
   scene id), frame count verified. Do not render scenes yourself except tiny tests.
3. The PILOT (about 0-95 s: desk opening with units, the dive, the battle with volleys, the rise back, the desk with the diary reading
   and the counters) as soon as `d0` (0-10.5 and 77-95 s), the opening dive and `s1`-`s4` renders exist: `build/KM_pilot_A.mp4` (mix A)
   and `build/KM_pilot_B.mp4` (mix B), gates run, plus a pilot proof sheet `build/sheets/pilot_proof.jpg` (about 20 film frames from
   the assembled pilot at 1920 scaled to tiles + a 640 px phone row: the first frame, a camera move, the dive mid-cloud, the landing,
   a volley, the banner close-up, the rise, the reading, the counters). The orchestrator will tell you when those renders exist; if they
   do not exist when you reach this step, finish with steps 1-2 and report.

## Report (under 300 words)
The tools and how to run them, the frame check, what the placeholder build proved, the sound sources (with the licence note), gate
results, and open points.

## UPDATE (owner decision 2026-12-23, later the same day): 3D kit shots, and the opening's new timeline
Read `research/START_BATTLE_30_KINGS_MOUNTAIN.md` section 0 item 8 and `tools/first_light/README.md`. Consequences for you:
- New piece kinds in `build/edit.json`: `clip` = a finished 1920x1080 30 fps video-only clip from another machine
  (`kit_shots/out/*.mp4`: the ORBIT TITLE for film 0 to about 7-10.5 s, and later "hero" desk shots), placed at a film time with an
  in-point, replacing whatever desk piece lies under it for its length; every clip is OPTIONAL: when its file is missing the edit falls
  back to the drawn desk scene underneath (the film must never be blocked by a missing clip).
- The opening is now: [orbit title clip 0 to ~7-10.5 s, or the drawn desk `d0` as fallback] -> desk `d0` until about 17.0 s -> the
  opening dive chain (its frames from about 17.0 s; it lands at about 19.9 s through the locked seam into Style W `s1`) -> `s2` from
  20.97 s -> `s3` -> `s4` -> the rise (about 77.5 s) -> `d0` again to its end. The exact numbers come from the Style W agent's report;
  keep them as data in `build/edit.json`.
- Mix B (the locked-music master) is now OPTIONAL (the owner's statement covers the Epidemic Sound licence): build mix A first and
  completely; keep mix B as a working option (`tools/mix_b_km.py`) because the brief still lists it as a deliverable "so the owner can
  publish either": make it once at the end if it costs little.
