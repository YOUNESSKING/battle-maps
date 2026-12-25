#!/usr/bin/env bash
# Kings Mountain hero shots (private test): resumable final render + encode. Our own script; nothing here comes from the kit.
#
#   bash render_hero.sh both                      # shot 2 (atlas) first, then shot 1 (orbit), with the cue times below
#   bash render_hero.sh atlas | orbit             # one shot
#   bash render_hero.sh orbit --dur 10.5 --land 1.02 --land-place 2.28 --land-third 5.24 --fps 30 --res 1280x720 --samples 8
#   bash render_hero.sh atlas --dur 6.5 --land 5.30 [--land-name 5.60] --fps 30 --res 1280x720 --samples 8
#   bash render_hero.sh atlas --frames 9,159,194  # only these frames (proof stills; no encode). --list / --check: plan only, no render
#   any further option is passed to tools/km_shot.py (e.g. --sensor 26, --loupe off, --thread-sag 0.55, --title-scale 1.22)
#
# PER SHOT: --dur seconds, --land seconds from the shot start (orbit: the year has landed; atlas: the pin touches the paper),
#           --fps (30), --res (1280x720), --samples (8). A cue at T seconds lands on frame floor(T * fps).
# RESUME:   one PNG per frame in frames/<shot>_<settings>_<key>/f_0000.png ...; complete PNGs are skipped, so running the same
#           command again after a stop or a container restart continues where it stopped. <key> is a hash of every setting, the
#           driver and the built scene: changed cues never mix with old frames.
# ENCODE:   when all frames exist: H.264, crf 16, video only, at --fps; 1280x720 frames are scaled to 1920x1080 with lanczos.
#           out/shot2_atlas.mp4 + out/shot2.DONE, out/shot1_orbit.mp4 + out/shot1.DONE (the marker is written last).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BLENDER="${BLENDER:-/opt/blender/blender-4.4.1-linux-x64/blender}"
DRIVER="$HERE/tools/km_shot.py"
PROJECTS="$HERE/First Light/projects"

run_shot() {
  local shot="$1"; shift
  local dur land fps=30 res=1280x720 samples=8 frames=all mode=render extra=() name num
  case "$shot" in
    orbit) num=1; name=shot1_orbit; dur=10.5; land=1.02; extra=(--land-place 2.28 --land-third 5.24) ;;                        # cue times of 2026-12-23
    atlas) num=2; name=shot2_atlas; dur=6.5;  land=5.30; extra=(--thread-sag 0.55 --hide "Typeset,Wax underline") ;;
    *) echo "unknown shot '$shot' (orbit | atlas | both)"; return 2 ;;
  esac
  while [ $# -gt 0 ]; do
    case "$1" in
      --dur) dur="$2"; shift 2 ;;  --land) land="$2"; shift 2 ;;  --fps) fps="$2"; shift 2 ;;  --res) res="$2"; shift 2 ;;
      --samples) samples="$2"; shift 2 ;;  --frames) frames="$2"; shift 2 ;;
      --list) mode=list; shift ;;  --check) mode=check; shift ;;
      --land-place|--land-third|--land-name|--thread-sag|--hide)      # a later value replaces the default of the same name
        local k="$1" v="$2" kept=() i=0; shift 2
        while [ $i -lt ${#extra[@]} ]; do if [ "${extra[$i]}" = "$k" ]; then i=$((i+2)); else kept+=("${extra[$i]}"); i=$((i+1)); fi; done
        extra=("${kept[@]}" "$k" "$v") ;;
      *) extra+=("$1"); shift ;;
    esac
  done
  local take; take="$(ls -d "$PROJECTS/km_$shot"/output/take-*/ 2>/dev/null | tail -1)"
  [ -n "$take" ] || { echo "no built scene for $shot: run the kit's 'editable' step first (README.md)"; return 1; }
  local scene; scene="$(ls -d "$take"0?-"$shot" | head -1)"
  local key; key="$( { printf '%s\n' "$shot" "$dur" "$land" "$fps" "$res" "$samples" "${extra[@]}"; sha256sum "$DRIVER" "$scene/Scene.blend" "$scene/job.json" | cut -d' ' -f1; } | sha256sum | cut -c1-10)"
  local fdir="$HERE/frames/${shot}_${res}_s${samples}_${fps}fps_${key}"
  local n; n="$(python3 -c "print(int(round(float('$dur')*float('$fps'))))")"
  local common=(--background --factory-startup --disable-autoexec --python-exit-code 1 -P "$DRIVER" -- --shot "$scene" --out "$fdir" --dur "$dur" --land "$land" --fps "$fps" --res "$res" --samples "$samples" "${extra[@]}")
  if [ "$mode" != render ]; then
    common[11]="$HERE/frames/.plan_only_$shot"         # --list / --check write their small plan file here, not into a frames folder
    "$BLENDER" "${common[@]}" "--$mode" 2>&1 | grep -E "^(PLAN|WARNING|LINE|LANDING CHECK|MOVED|LOUPE|REMOVED)" || true; return 0; fi
  if [ "$frames" = all ] && [ -f "$HERE/out/shot$num.DONE" ] && grep -q "key=$key" "$HERE/out/shot$num.DONE" && [ -s "$HERE/out/$name.mp4" ]; then
    echo "[$(date -u +%H:%M:%SZ)] $shot: already complete ($HERE/out/$name.mp4)"; return 0; fi
  mkdir -p "$fdir" "$HERE/out" "$HERE/logs"
  echo "[$(date -u +%H:%M:%SZ)] $shot: $n frames ($dur s at $fps fps), landing $land s, $res, $samples samples -> $fdir (frames wanted: $frames)"
  local rc=0
  set +e
  "$BLENDER" "${common[@]}" --frames "$frames" 2>&1 | grep --line-buffered -E "^(PLAN|WARNING|LINE|LANDING CHECK|FRAMES|FRAME |DONE|Traceback|Error|  File |AssertionError|[A-Za-z]+Error)" | tee -a "$HERE/logs/$shot.log"
  rc="${PIPESTATUS[0]}"
  set -e
  [ "$rc" -eq 0 ] || { echo "[$(date -u +%H:%M:%SZ)] $shot: Blender stopped with an error $rc (see logs/$shot.log); run the same command again to resume"; return 1; }
  [ "$frames" = all ] || { echo "[$(date -u +%H:%M:%SZ)] $shot: chosen frames only, no encode"; return 0; }
  local have; have="$(find "$fdir" -maxdepth 1 -name 'f_[0-9][0-9][0-9][0-9].png' | wc -l)"
  [ "$have" -eq "$n" ] || { echo "[$(date -u +%H:%M:%SZ)] $shot: $have of $n frames; run the same command again to resume"; return 1; }
  local vf="format=yuv420p"; [ "$res" = "1280x720" ] && vf="scale=1920:1080:flags=lanczos,format=yuv420p"
  rm -f "$HERE/out/shot$num.DONE"
  ffmpeg -v error -nostdin -y -framerate "$fps" -start_number 0 -i "$fdir/f_%04d.png" -frames:v "$n" -vf "$vf" -c:v libx264 -preset slow -crf 16 -r "$fps" -an -movflags +faststart "$HERE/out/$name.writing.mp4"
  mv -f "$HERE/out/$name.writing.mp4" "$HERE/out/$name.mp4"
  local got; got="$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 "$HERE/out/$name.mp4")"
  printf 'shot=%s\nfile=%s\nframes_fps=%s\nkey=%s\nframes_dir=%s\ndur=%s land=%s extra=%s\nres=%s samples=%s\nffprobe(width,height,fps,frames)=%s\nfinished_utc=%s\n' \
    "$shot" "$HERE/out/$name.mp4" "$n@$fps" "$key" "$fdir" "$dur" "$land" "${extra[*]}" "$res" "$samples" "$got" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > "$HERE/out/shot$num.DONE"
  echo "[$(date -u +%H:%M:%SZ)] $shot: encoded $HERE/out/$name.mp4 ($got) and wrote out/shot$num.DONE"
}

[ $# -ge 1 ] || { sed -n 2,18p "${BASH_SOURCE[0]}"; exit 2; }
target="$1"; shift
if [ "$target" = both ]; then run_shot atlas "$@" && run_shot orbit "$@"; else run_shot "$target" "$@"; fi
