# tools/first_light: our drivers for the First Light kit ("The ChatGPT Documentary Kit")

**Licence (owner 2026-12-23): "We have license for every thing adopt the best thing for us even with lots of time to render."**
The kit may be used in our published films. Its own files (the .blend sets, its source, prints and scripts) are NOT in this
repository and must never be committed here: the repo is public, and using the kit is not the same as redistributing it.

- **Every session has the kit (owner 2026-12-25): `bash tools/first_light/get_kit.sh`.** It runs by itself when the cloud machine is built (the environment's setup
  script) and again at session start (`setup.sh`, after the done marker; log `/tmp/first-light-kit.log`). Ready = the file
  `/home/user/kits/first-light/READY` exists (proven on a fresh machine, 25 Dec: kit and Blender were there before the session's first command). It downloads `first-light.zip` from the owner's link, checks it is the version our films were made with
  (a different file is kept aside, not unpacked), unpacks it to `/home/user/kits/first-light/kit/` and installs Blender 4.4.1 (official
  linux-x64 build, checksum checked). About 35 s on a fresh machine; two lines when everything is there. `kit/` stays untouched: a film
  works in its own copy (`work_<film>/`). **If the link ever dies, the installer takes the same zip from the owner's backup copy**, named in the variable
  `FIRST_LIGHT_KIT_URL` of the cloud environment (set on 2026-12-25; a Google Drive share link works as it is). Tried with the kit's own link made dead: fetched
  from the backup, checksum equal, unpacked, `FIRST LIGHT KIT READY`. The backup link is never written into this repository.
- Open `.blend` files only with `--background --factory-startup --disable-autoexec`.
- Everything in this folder is OUR code and text: wrappers around the kit's `film.py`, the Earth-plate baker for the Orbit set,
  and the Kings Mountain drivers (`kingsmountain/`: `render_hero.sh`, `tools/km_shot.py`, the two project specs, README, SOURCES).
  Paths inside the scripts assume `/home/user/kits/first-light/`.
- What we adopt (study 15 + the Kings Mountain tests): the **Orbit** title, the real 3D **desk (Atlas set)** with OUR painted map as
  the print, and the land-on-the-word checks. Chess (a 1997 chess game) and Flight (San Francisco to modern New York) do not fit
  our subjects. Evaluation: `research/study/15_first_light_kit_eval_2026-12-22.md`.
- Speed on 4 CPU cores: about 35-40 s per 1280x720 frame at 8 samples; full HD at 16 samples is several times slower. Renders are
  resumable per frame (`render_hero.sh`). Much faster on a rented GPU: see the last section.

## Rendering the 3D shots: on a rented GPU (standard for every film, since 2026-12-24)

Render the kit's moving 3D shots on a RunPod machine; the local CPU is the fallback. Scripts and full recipe: `research/runpod/` (README section "Blender (Cycles) kit shots on a pod").

**Used:** RTX 4000 Ada, 16 vCPU, 62 GB RAM, secure cloud, $0.28/h. Any NVIDIA pod up to $0.30/h will do: pick by vCPU count, run one or two renders at once (with three the GPU mostly waited for the CPU).

**Measured** (Kings Mountain, 1920x1080, 8 samples, OptiX):

| | Local, 4 busy cores | Pod GPU |
|---|---|---|
| rise / pull-back type shot (no haze) | about 95 s/frame | 5-7 s/frame |
| opening desk shot (haze, dust) | 60-120 s/frame | about 15 s/frame beside two other renders |
| three shots, 408 frames | about 9-10 h (projected) | 37 minutes, **$0.18** |

**Estimate, not measured:** a whole film (four moving shots and about 23 still plates) = 1-1.5 h of pod time, $0.30-0.45. The orbit title and the plates have not been tried on a pod yet.

**Steps**
1. **Start:** `python3 research/runpod/deploy_blender.py WORKDIR` (WORKDIR outside the repo). "No instances available" is common and costs nothing; it tries up to 6 offers.
2. **Upload** with `ctl.sh`: the built scene folder (`Scene.blend`, `job.json`), the fitted print, and pod copies of our drivers made by `blender_device.py` (switch `DEV=CPU|OPTIX|CUDA`). Never edit the local drivers for this: the frame folders hash them.
3. **Compare before trusting the device:** render 3 frames that already exist locally with the same settings and compare them (mean and largest difference, and by eye: noise, motion blur, colour). Measured here: mean 0.003-0.02 of 255, nothing visible. If anything shows, never mix devices inside one shot.
4. **Render** with exactly the arguments of the local tools (`render_hero.sh`, `render_move.py`).
5. **Download** the PNGs, check that every frame is there and opens, put the missing ones into the local frame folder and run the local command again: it finds them complete and only grades and encodes.
6. **Stop:** `python3 research/runpod/deploy_blender.py WORKDIR --stop`.

**Safety rules**
- The API key is only read from `$RUNPOD_API_KEY`: never printed, logged, committed or sent to the pod. The pod's own token stays in WORKDIR and is deleted at the end. No pod id or address in a committed file.
- One pod at a time. List the pods after EVERY deploy attempt and terminate strays (an error can still have created one). The 70-minute timer terminates the pod whatever happens; do not go on without it.
- At the end every pod is terminated, the pod list is checked to be empty, and the money spent and the balance are reported. Spending needs the owner's go-ahead for that film.
- Kit files go to our own pod only and are gone with it (no volume is rented); delete the upload package afterwards. None in this repository, in a log or on any other service.
