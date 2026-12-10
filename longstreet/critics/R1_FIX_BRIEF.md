# Round-1 fix brief (shared by the three scene agents)

Sources: `critics/full_r1_criticA.md` (A#) and `critics/full_r1_criticB.md` (B#). Read the fixes named for your scenes in both.

## Rules (binding)
- Work in `/home/user/battle-maps/longstreet`. Edit ONLY `scenes-src/<your scenes>.js`. Never edit `kit/` (symlinks to locked files),
  `marion/`, `research/look_lock_stylew/`, the dive block, `assets/`, `tools/`, `archive*.json`, `audio/`, or another agent's scenes.
- Content only: positions, times, counts, text, which existing helper to call. Never locked values, never `--look-test`, `--paint`,
  `--cloud3d`, `--smoke-r15`, `smoke3d*`. One smoke preset per scene (unchanged).
- Side colours: Confederates BLUE, Union RED. Nothing on screen before the narrator says it (STYLE_LOCK 1c). Weather only where sourced.
- Build: the exact command is in the header comment of each scene source (`python3 kit/build_scene.py SCENE BASE FIRST LAST --borrow ...`).
  For LATE scenes (sub m2a m2b m2c m3a m3b m3b2 m3c m3d end) run `python3 tools/flag_dates.py SCENE` after every build.
- Lint must print ok: `python3 ../research/look_lock_stylew/tools/check_look_lock.py --lint scenes-src/SCENE.js`.
- `at(P, "phrase")` must match the CURRENT paragraph text in `audio/timing.json`. Four paragraphs are being re-voiced right now
  (br-1, m2-2, m3-1, m3-3: new texts in the critic B fix 11 / the voice agent). Before your FINAL build, wait until
  `grep -c "just as dangerous on defense" audio/timing.json` prints 1, then re-grep every `at()` phrase in your scenes.
- Flash-sync gate (must pass on the render): after every build of a scene with musket volleys or cannon, run
  `python3 /tmp/claude-0/local_gate.py SCENE 0 99999` (local SwiftShader emulation of the gate's flash-sync rule; ~2-6 min). It must print
  `bad: []`. If a frame fails: change that volley's `seed`, or shorten its ripple span (each volley = 4 locked clumps; a clump firing over
  many frames at one spot fails), rebuild, re-check. m1a already passes (seeds + span 0.38) and br passes (seed 590 + k): keep that.
- Check your visuals with stills: `cd scenes/SCENE && hyperframes snapshot . --at 1.0,2.5 --no-end -o /tmp/claude-0/<you>/snap`
  (times in scene seconds; scene t = film t - scene start).
- Do NOT render on RunPod and do NOT commit; the coordinator batches the re-render.
- Final reply (max 10 lines): per scene, which fixes are done / skipped (why), lint ok, local_gate result.
