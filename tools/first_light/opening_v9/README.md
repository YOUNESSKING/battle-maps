# The V9 opening block (STYLE_LOCK 2i; recipe `research/look_lock_v9/LOCK.md`)

The opening of every film from Kings Mountain #30 on: the title from space with sound, the DIVE from the globe through our cloud onto our map,
one camera move into the kit's desk shot, and the dive into the battle. A film gives its own data in a spec; the reference spec is
`kingsmountain.json` (Kings Mountain test V9).

```
python3 tools/first_light/opening_v9/opening_v9.py pictures SPEC.json   # dive1, move, dive2 clips (spec "out")
python3 tools/first_light/opening_v9/opening_v9.py sfx      SPEC.json   # effects stem + <stem>.cues.json
python3 tools/first_light/opening_v9/opening_v9.py manifest SPEC.json   # the film's v9_lock_manifest.json
python3 tools/check_v9_lock.py <manifest> --plan                         # before assembly
python3 tools/check_v9_lock.py <film.mp4>                                # on the finished film: must print V9 LOCK OK
```

## One config per film (owner 24 Dec: "the globe, the dive, everything ... I want it to be a pipeline")

The film's spec (`FILM/build/v9_spec.json`, written as a skeleton by `tools/new_film.sh`) drives the whole opening; no tool holds a film's word, date or frame number.
```
python3 tools/first_light/opening_v9/opening_kit.py plan     SPEC   # every time and frame number from the word times (spec "opening_plan": the phrases as spoken)
python3 tools/first_light/opening_v9/opening_kit.py work     SPEC   # the kit work folder: globe over the film's place, title words, date card, atlas print, scenes built
python3 tools/first_light/opening_v9/opening_kit.py render   SPEC orbit|atlas [--proof 640x360] [--frames a,b]
python3 tools/first_light/opening_v9/opening_kit.py uv       SPEC   # the desk shot's sheet mesh (gate D, the join)
python3 tools/first_light/opening_v9/opening_kit.py finish   SPEC   # the desk shot graded to its sheet and encoded
python3 tools/first_light/opening_v9/opening_kit.py assemble SPEC   # the opening clip, then the plan gate
```
`"kit"` in the spec: the title words (`orbit.year`, `place`, `third`), where the globe looks (`lon_lat`), the desk shot's raised name, date card, print sheet and pin
place (`atlas.*`). `opening_kit.py numbers SPEC` prints every frame number of the assembly; for Kings Mountain they are the numbers its hand-written script had
(165, 216:310, 10:195, 558), and `opening_kit.py args SPEC` prints its two render commands as they were run.

What a new film changes in its copy of the spec (the planner fills the times; the rest is the film's own):
- `root`, `kit_work` (or env `KIT_WORK`), `film`, `word_times`.
- `title.words`: its own title words and the times they are spoken (also given to `render_hero.sh orbit`).
- `clips`: its orbit and desk-shot renders, the desk shot's `--dump-uv` file, its composition's first part, its plate still and corners file, its map sheet.
- The map sheet is an input (`clips.sheet`, and the plate and desk shot rendered with it as their print): any print image, e.g. the film's STYLE_LOCK 2j sheet.
- `cloud`: a rendered cloud dive of the film itself (our v6 dive block) and the frame numbers on each side of its white inside. Measure them: print the mean and spread of each frame's luma; the white inside is where the mean is over 175 and the spread under 25.
- `dive1`, `move`, `dive2`: the film frames. Keep the shape (drop 25.5 frames, cloud in 15 frames after the drop starts, swap 9 frames later); move the times so that the last title word has landed before the drop and the first thing on the map lands on its word after it. `ring` = where the kit's marker ring is in the orbit frame; `pin` = where the pin is in the desk shot's last frame.
- `opening_cues`: every title word, the first landing on the map and the pin, with the words they belong to.
- `sfx.cues`: keep the kinds (bed, a hit per title landing, rise, wind in each dive, landing after each dive) and move the times. The files are Epidemic Sound downloads kept outside the repo (`sfx.dir`); never a synthesized sound.
- `desk_shot.printed_names`: every name printed on the desk shot's sheet with its box in sheet pixels. A name the frame edge would cut is left off the print.

The assembly is the film's own (the reference: `kingsmountain_test/tools/assemble_v9_km.sh`): the orbit up to `dive1.start_f`, then dive1, the
composition, the move, the desk shot, dive2 dissolving into the battle film's dive after its white frames. Pieces are cut frame to frame.
