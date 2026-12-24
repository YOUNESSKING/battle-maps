# Assembly and sound of the Kings Mountain film

```bash
cd /home/user/battle-maps/kingsmountain
python3 tools/edit_km.py                                  # the resolved timeline: frames, sources found / missing / short, furniture
python3 tools/assemble_km.py --height 480                 # quick picture proof; missing renders = labelled grey cards
python3 tools/assemble_km.py --from 340 --to 360          # a part (film seconds)          --no-clips = without the 3D clips
python3 tools/mix_a_km.py [--from S --to S]               # V5-style sound                 python3 tools/mix_b_km.py = the locked-music master
PILOT=1 setsid nohup bash tools/finalize_km2.sh > logs/pilot.log 2>&1 &       # pilot 0-95 s, both mixes, gates
setsid nohup bash tools/finalize_km2.sh > logs/finalize.log 2>&1 &            # the film (stops if a render is missing); MIXB=0 = mix A only
NAME=KingsMountain_cut2 H=720 MIXB=0 setsid nohup flock /tmp/render.lock bash tools/finalize_km2.sh > logs/cut2.log 2>&1 &   # a 720p working cut under its own name
python3 tools/gates_km.py FILM.mp4                        # gates alone
```
Everything resumes: picture chunks (30 s) in `build/seg_km/`, furniture pictures in `build/furn/`, gun stems in `build/audio/`. A chunk is made
again only when its render, its furniture or its place in the edit changed. `THREADS=4` when the machine is free (default 2).

## build/edit.json
Times: film seconds, or `"q-1"` (paragraph start), `"h-5.end"`, with ` +s` / ` -s`. Film frame n = round(30 x seconds).
- `pieces` in film order. A piece runs from its `from` (default: start of its first paragraph) to the next piece's `from`.
  - `kind`: `desk`, `stylew`, `dive`, `rise`. `paras` [first, last]; `pre` = lead-in of the build (d0: 1.0); `scene` = built scene folder when it differs from `id`.
  - `src`: alternatives, the first that exists is used: `"file.mp4"` or `{"path", "start": film time of its frame 0, "matrix": "bt601", "first", "min_frames"}`;
    a `%04d` path is an image sequence. Without `start` the source begins at the piece's paragraph (minus `pre`). `src_in` + `speed` instead = source seconds
    at the piece's first frame and the play speed (-3 = backwards, 3x).
  - `dissolve` = frames blended over the start of the piece (default 10), `dissolve_from`: `held` (the old piece's last frame) or `moving` (it plays on).
  - `whoosh` = film second of the locked zoom sound (dives and rises only).
- `clips`: optional 3D clips laid over the pieces, used as soon as the file exists (nothing is re-timed): `at` (seconds, a paragraph id, or `"end"` = last narrated frame), `in`, `dur`, `src`, `dissolve`, `dissolve_out`,
  `furniture` (date slip laid over the clip), `sounds` (keep the taps / cards of the scene under it). 1920x1080, 30 fps, video only. File missing = the piece under it shows.
- `passes`: cloud passes (`tools/cloudpass_km.py`): `{"id", "dir": "down" | "up", "cut"}`: real cloud of our own dive page, lifted off its ground, laid over the film's pictures around the
  base's hard cut at `cut` (give the piece that starts there `"dissolve": 0`). `down` = dive (the clouds part over the battle), `up` = rise (they open over the next desk picture or clip).
  The page's blank white core is never shown; the date slip is laid above the clouds. Window: cut -10..+8 frames (up), 0..+14 (down).
- `python3 tools/v9_rise_km.py` (once `out/shotA_rise.mp4` exists) makes the clip `rise_q4`: q4's own page over the kit's moving shot, its map view driven by the shot's camera, so pin, name, night and slip are q4's own.
  The pull-back: copy `out/shotB_pullback.mp4` to `kit_shots/out/pullback.mp4`. `tools/v9_stemduck_km.py` keeps the opening's effects under the voice (gate A11).
- `end_fade`: seconds; picture and music fade out together at the very end (the last frame is black).
- The master: `setsid nohup flock /tmp/render.lock bash tools/master_km.sh > logs/master.log 2>&1 &` = the 1080p master with all gates; run it again after a fix, unchanged chunks are reused.
- `swing` (even number of frames, on the piece that starts at the join; with `"dissolve": 0`): one fast sideways camera swing with motion blur over the cut, for a change of view between two desk maps. `"swing_slip": true` when the date slip is up on both sides: it then stands still above the swing. The wind in `fx` has its loudest point on the cut and begins with the swing.
- `tools/v9_orbit_km.py`: the kit orbit clip tagged bt709 and without the kit's dot screen (run by assemble_v9_km.sh).
- `switches` + `with` / `without` / `if`: parts of the edit that depend on a file: once `build/v9/opening.mp4` exists (`bash tools/assemble_v9_km.sh`, spec `build/v9_spec.json`) the V9 opening replaces
  the old one by itself, with its overlay, cloud pass, effects stem and pin tap. Gate: `python3 ../tools/check_v9_lock.py v9_lock_manifest.json --plan`, then on the film `python3 tools/v9_gate_km.py FILM.mp4`
  (the same gate without its 9.5 GB of memory; NEVER run the plain gate on the long film while a kit render is running: the kernel kills the render).
- `src` entries with `"fallback": true` (drawn desk) are used only when the plate render is missing; edit_km.py lists every one used, and every scene rebuilt after its render (STALE).
- `cards`: full-frame chapter cards over a battle (`from` = the dark begins, `kicker_at`, `title_at`, `until`, `lift`).
- `furniture_patch`: per scene, fields that replace those of `build/furniture.json` (collisions seen on the assembled picture).
- `overlays`: readings over a battle: `{"id": "ovl_q2", "paras": [...]}` = the desk-kit scene `desk/scenes-src/ovl_q2.js` (only `D.doc` / `D.slip`, `D.init({pages:[],places:[],breathe:false})`),
  built with `python3 desk/build_desk.py ovl_q2 kmwide q-2 q-2`, photographed with a real alpha channel by `tools/overlay_km.py` (automatic when it changed) and laid
  over at its paragraph's time (`at` = another film time). Its paper gets its sound in mix A.
- `fx`: single effects of mix A: `t` (film time), `sound` (part of the file name in `sound/es/`), `db` (peak), `from` / `to` (seconds of the file), `lowpass`, `reverse`, `sync: "loudest"` (else the attack lands on `t`).
- `beds`: mix A music: `track` (file name in `sound/es/`; stems are summed), `from`, `to`, `in` (seconds into the track, or `align_end`).
- optional `date_track`: extra `[film time, "TEXT"]` rows; `key_rows`: the key's two rows.

## Furniture
`build/furniture.json` (Style W agents, SCENE seconds) + the date landings of the desk scenes' `land.json` make one film-long date track, so the date slip is
continuous over desk, dive, battle, rise. Each scene lists its whole state: a scene without a time at 0 drops the time slip at its cut. A `hide` window hides the key and the time slip, never the date. The slips are photographed from the desk kit itself.

## Sound rules
Mix A: voice -20 dB RMS, beds ridden to one level (-37) and ducked 4 dB more under words, taps -11 / cards -17 dB peak, one frame after the picture; guns = the stem of the
locked film mix at the same level against the voice. Mix B = `make_film_audio.py` unchanged. Both: static gain to -14 LUFS + a 4x true-peak limiter.
Rebuilding needs `sound/es/` (Epidemic Sound, see `sound/SOURCES.md`; never in git).
