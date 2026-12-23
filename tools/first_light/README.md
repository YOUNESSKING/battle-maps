# tools/first_light: our drivers for the First Light kit ("The ChatGPT Documentary Kit")

**Licence (owner 2026-12-23): "We have license for every thing adopt the best thing for us even with lots of time to render."**
The kit may be used in our published films. Its own files (the .blend sets, its source, prints and scripts) are NOT in this
repository and must never be committed here: the repo is public, and using the kit is not the same as redistributing it.

- Get the kit from the owner's link (first-light.founderos.link: `downloads/first-light.zip`, `downloads/blender.zip`) and unzip it
  outside the repo, e.g. `/home/user/kits/first-light/kit/`. Blender 4.4.1 (official linux-x64 build) runs the sets headless on CPU.
- Open `.blend` files only with `--background --factory-startup --disable-autoexec`.
- Everything in this folder is OUR code and text: wrappers around the kit's `film.py`, the Earth-plate baker for the Orbit set,
  and the Kings Mountain drivers (`kingsmountain/`: `render_hero.sh`, `tools/km_shot.py`, the two project specs, README, SOURCES).
  Paths inside the scripts assume `/home/user/kits/first-light/`.
- What we adopt (study 15 + the Kings Mountain tests): the **Orbit** title, the real 3D **desk (Atlas set)** with OUR painted map as
  the print, and the land-on-the-word checks. Chess (a 1997 chess game) and Flight (San Francisco to modern New York) do not fit
  our subjects. Evaluation: `research/study/15_first_light_kit_eval_2026-12-22.md`.
- Speed on 4 CPU cores: about 35-40 s per 1280x720 frame at 8 samples; full HD at 16 samples is several times slower. Renders are
  resumable per frame (`render_hero.sh`).
