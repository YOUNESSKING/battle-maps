# RunPod GPU render test (2026-11-17)

Goal: render the HyperFrames + three.js clip (`research/style_tests/gm3d/clip/`) on a rented NVIDIA GPU instead of
SwiftShader on our 4-core box. **Result: works, ~10x faster, pennies per minute of film.** No secrets in this folder:
the RunPod key stays in `$RUNPOD_API_KEY` here and is never sent to the pod; the control-server token is generated per run.

## Results (RTX A5000, community cloud, $0.27/h, 7.65 vCPU Xeon Gold 6342, driver 595)

| Chunk | Here (4 CPU, SwiftShader) | Pod, 3 workers | Pod, 6 workers |
| --- | --- | --- | --- |
| 0-11 s (opening, wide map) | ~10 min | **60 s** | 57 s |
| 11-22 s (cloud dive) | ~14 min | **84 s** | 80 s |
| 0-66 s whole clip (one render, 4 workers) | ~70 min (6 chunks) | **396 s (6.6 min)** | |

- GPU really used: WebGL renderer = `ANGLE (NVIDIA Corporation, NVIDIA RTX A5000/PCIe/SSE2, OpenGL ES 3.2)` (the
  render refuses with that string before the patch), ~950 MiB VRAM in use and 10-16 % GPU load during capture.
  The `[BrowserManager] ... gl=--use-angle=swiftshader` log line is what hyperframes *asks for*; the wrapper swaps it.
- Now CPU-bound (GPU 10-16 %): 6 workers barely beat 3. Pick pods by vCPU count, not GPU size.
- Output equals our local v8 render: PSNR vs `gm3d_clip_v8.mp4` 41-46 dB average over 0-22 s (dips to ~34 dB only on
  encoder keyframes every 62 frames); side-by-side frames at 3, 9, 15.5, 19 s look identical (`gpu_vs_local_frames.jpg`: left local v8, right pod). Same output with 3 or 6 workers (byte-identical).
- Whole clip: 66 s rendered in 396 s = **6 s of pod time per second of film**; PSNR vs v8 over all 1980 frames 42.5 dB avg, 30.6 dB worst.
- **Projection, 20-min 3D film:** 1200 s x 6 = ~2 h of A5000 pod = **~$0.55** (+ ~2 min setup). Split over 4 pods
  (e.g. 5-min parts) it is ~30 min wall time for the same money. Here it would take ~21 h.
- Cost of this whole test: ~$0.12 (A5000 ~23 min + ~$0.02 for six pods created by mistake, see the warning below).
- Setup: pod boots + apt + node 22 + hyperframes + Chrome in ~70 s (`nvidia/cuda:12.4.1-runtime-ubuntu22.04`).

## Recipe

1. `tar czf clip.tgz index.html *.js hyperframes.json assets cloudtex vendor` in the clip folder (19 MB; no mp4/jpg sheets/build).
2. `python3 deploy.py "NVIDIA RTX A5000" COMMUNITY token.txt 0.8.226 > m.gql; ./rp.sh "$(cat m.gql)"`
   (pod env `NVIDIA_DRIVER_CAPABILITIES=all` mounts libEGL_nvidia + the Vulkan ICD; port 8000/http; the boot script
   `pod_boot.sh` + `ctl_server.py` travel base64 in env, started by `dockerArgs`).
   **WARNING:** `podFindAndDeployOnDemand` can return an INTERNAL error yet still create the pod (it happened when the
   response asked for `gpus { id }`; that field is removed now). After every deploy attempt run
   `./rp.sh 'query { myself { pods { id costPerHr } } }'` and terminate strays: `./rp.sh 'mutation { podTerminate(input: {podId: "ID"}) }'`.
3. `CTL_TOKEN_FILE=token.txt ./ctl.sh POD ping` until `pong` (https://POD-8000.proxy.runpod.net), then
   `./ctl.sh POD put clip.tgz /work/clip.tgz`, wait for `SETUP DONE` in `./ctl.sh POD tail /work/logs/setup.log`.
4. On the pod (`./ctl.sh POD run NAME 'cmd'`): untar to `/work/clip`, `bash /work/patch_hf_chunks_gpu.sh`, then
   `HYPERFRAMES_BROWSER_PATH=/work/chrome_gpu_wrap.sh bash /work/pod_render.sh START END 3 TAG` -> `/work/out/TAG.mp4`
   (+ `.log`, `.gpu.csv` nvidia-smi samples). Download with `./ctl.sh POD get /work/out/TAG.mp4 TAG.mp4`.
5. Terminate the pod and check `myself { pods { id } }` is empty.

## Why the patch + wrapper (hyperframes 0.8.226)

- `--browser-gpu` alone is NOT enough: any `--start/--end` render goes through the distributed chunk path, which hard-codes
  `browserGpuMode: "software"` (SwiftShader flags) and asserts SwiftShader (`assertSwiftShader`) for pixel-identical retries.
- `chrome_gpu_wrap.sh` (set as `HYPERFRAMES_BROWSER_PATH`) replaces `--use-angle=swiftshader` with `--use-angle=gl-egl` and drops
  `--enable-unsafe-swiftshader/--disable-gpu-compositing/--disable-gpu`; `patch_hf_chunks_gpu.sh` turns the two SwiftShader
  assertions into no-ops. Re-check both after a hyperframes upgrade.
- `gpu_probe.sh` prints the WebGL renderer per ANGLE backend: on RunPod both `gl-egl` and `--use-angle=vulkan --enable-features=Vulkan` reach the NVIDIA GPU.

## Files

`deploy.py` (mutation), `rp.sh` (GraphQL helper, reads `$RUNPOD_API_KEY`), `ctl.sh` (client), `ctl_server.py` (token-protected
PUT/POST/GET server on the pod), `pod_boot.sh` (pod setup), `gpu_probe.sh`, `pod_render.sh`, `chrome_gpu_wrap.sh`,
`patch_hf_chunks_gpu.sh`, `killall.sh` (stop renders on the pod).

# Blender (Cycles) kit shots on a pod (2026-12-24): works, about 20x faster, $0.18 for 408 frames

Three moving 3D desk shots of a film, 1920x1080, 8 samples, OptiX, denoiser on the CPU as here. RTX 4000 Ada, 16 vCPU, 62 GB, secure cloud, $0.28/h.

| | Here (4 busy cores) | Pod GPU (OptiX) | Pod CPU |
| --- | --- | --- | --- |
| rise (no haze) | ~95 s/frame | **5-7 s** | 12.5 s |
| opening desk shot (haze, dust) | 60-120 s | ~15 s beside two other renders | not tested |
| all three at once, average | | **~5 s per finished frame** | |

- **Look:** GPU against our own CPU frames (11 compared): mean difference 0.003-0.02 of 255, same fine detail, nothing visible, so a shot begun here may be finished there. Test 3 frames again for a new set.
- **Pick the machine by vCPU count, not by GPU; run one or two renders at once.** With three at once the GPU sat idle most of the time: scene sync, denoising and compositing are CPU work.
- **Pin each render to its own cores (2026-12-31).** A pod can show 112 cores and allow 23.8 (`cat /sys/fs/cgroup/cpu.max`): two renders then fight over them, 17 s per frame each. `taskset -acp 0-11 PID` and `12-23` on the running Blenders made it about 8 s, without a restart. 318 frames in 1080p: 37 minutes, $0.17 (RTX 3090 Ti, $0.27/h).
- 37 minutes of pod time in all: ready in ~1 minute, upload 29 MB in 3 s, 408 PNGs back in about 2 minutes with 8 parallel downloads.
- Finding a machine is the hard part: 3 of the 4 last attempts said "no instances available" for offers that were listed (stock "Low"). Failed attempts cost nothing.
- Not measured: the orbit title and the still plates.

## Recipe

1. `python3 deploy_blender.py /path/outside/the/repo/pod` : one pod at or under $0.30/h, most vCPU first, **pods listed and strays terminated after every attempt, and a 70-minute timer that terminates the pod whatever happens**.
   Then `export CTL_TOKEN_FILE=.../pod/token.txt` and use `ctl.sh $(cat .../pod/pod.id) ...`; wait for `SETUP DONE` in `/work/logs/setup.log` (Blender is in `/work/blender/blender`).
2. Package, built outside the repo: `python3 blender_device.py km_move.py km_shot.py km_plate_aim.py PKG` (our drivers with the switch `DEV=CPU|OPTIX|CUDA`; the originals stay as they are, the frame folders hash them), the built scene folder
   (`Scene.blend` + `job.json`; images and fonts are packed inside) and the fitted print (`plate_work/print_*.jpg` + `.json`). **Kit files go to the pod only, never into this repo.** Upload with `ctl.sh POD put`, unpack with `ctl.sh POD run`.
3. Run with the arguments the local tools use (`render_move.py` / `render_hero.sh` show them), e.g.
   `DEV=OPTIX PLATE_DRIVER=/work/pkg/km_plate_aim.py /work/blender/blender --background --factory-startup --disable-autoexec --python-exit-code 1 -t 8 -P km_move.py -- ... --frames-dir /work/rise --frames all`.
   First 3 frames that already exist here: compare them (mean and largest difference, and by eye) before rendering the rest.
4. Fetch the PNGs with `ctl.sh POD get` (several at once), check that every one opens, then `python3 deploy_blender.py WORKDIR --stop` (terminates, shows that no pod is left and the balance, deletes the token).
5. Put only the missing frames into the local frame folder; the local command then finds them complete and only grades and encodes. A local render that is already running has made its list of frames: it must be started again to see them.

Files: `deploy_blender.py`, `pod_boot_blender.sh`, `blender_device.py`, plus `rp.sh`, `ctl.sh`, `ctl_server.py` from above.
