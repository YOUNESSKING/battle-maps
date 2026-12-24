#!/usr/bin/env bash
# Desk PLATE (private test): one still of the kit's "Atlas" desk with ANY map image as the print, plus where the print is in the
# picture. Our own script; nothing here comes from the kit. It never touches the hero-shot driver, its scenes or its frames.
#
#   bash render_plate.sh PRINT.jpg OUT_PREFIX [--res 1920x1080] [--samples 16] [--view whole|close] [--props on|off|kit|LIST]
#        [--fit pad|crop] [--margin 0.03] [--sheet 4:3|print] [--paper dccba2] [--threads N] [--no-render] [any tools/km_plate.py option]
#
#   --view whole   the whole sheet with desk round it, seen from above at a slight angle (default)
#   --view close   the kit's own closer framing (its camera at source frame 258)
#   --props        on  = reading glass, pencils and note stack laid on the desk BESIDE the sheet (nothing covers the print)
#                  off = bare desk;  kit = everything where the kit puts it, ON the map;  or a list: loupe,pencils,pencil3,notes,card[@kit]
#   --fit pad      the whole image inside a paper margin, centred, blank paper where the 4:3 sheet is left over (default)
#   --fit crop     the image cut (centred) to the 4:3 sheet inside the margin
#   --sheet print  not the kit's 4:3 sheet: the sheet is shortened to the shape of the image (nothing blank, nothing cut)
#   --threads N    render threads (default: all cores, or 2 while another Blender render is running in this container)
#   further:       --tilt 21 --azimuth 0 --bank 0 --lens 50 --frame-margin 0.06 --light-frame 207 --close-frame 258 --mix T
#                  --dof auto|sharp|kit|off|F --flag-clear 2 --relief 1 --haze 0 --glow 1 --dust 0 --grain 0 --fringe 0 --exposure 0 --depth 8|16
#
# WRITES  OUT_PREFIX.png            the still
#         OUT_PREFIX.corners.json   size, the four corners of the PRINTED area and of the PAPER (top-left, top-right, bottom-right,
#                                   bottom-left as read; pixels, x right, y down), the outlines, a 17x10 lattice, the fit record
#         OUT_PREFIX.check.jpg      the still with the outline and the corner points drawn on it (+ OUT_PREFIX.check_zoom.jpg, corners x8)
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BLENDER="${BLENDER:-/opt/blender/blender-4.4.1-linux-x64/blender}"
DRIVER="${DRIVER:-/home/user/battle-maps/kingsmountain/desk/plate_tools/km_plate_aim.py}"; ART="$HERE/tools/km_plate_art.py"
[ $# -ge 2 ] || { sed -n 2,22p "${BASH_SOURCE[0]}"; exit 2; }
src="$1"; out="$2"; shift 2
[ -f "$src" ] || { echo "no such print image: $src"; exit 2; }
case "$out" in /*) ;; *) out="$PWD/$out" ;; esac
fitargs=(); extra=(); threads=""; render=1
while [ $# -gt 0 ]; do
  case "$1" in
    --fit|--margin|--sheet|--paper) fitargs+=("$1" "$2"); shift 2 ;;
    --threads) threads="$2"; shift 2 ;;
    --no-render) render=0; extra+=("$1"); shift ;;
    *) extra+=("$1"); shift ;;
  esac
done
take="$(ls -d "$HERE/First Light/projects/km_plate"/output/take-*/ 2>/dev/null | tail -1)"
[ -n "$take" ] || { echo "no built plate scene: run   KIT=\"$HERE/First Light\" python3 -I $HERE/../tools/fl.py editable km_plate   first (README.md, Plate mode)"; exit 1; }
scene="$(ls -d "$take"0?-atlas | head -1)"
if [ -z "$threads" ]; then
  if pgrep -x blender >/dev/null 2>&1; then threads=2; echo "[plate] another Blender render is running: using 2 threads (override with --threads N)"; else threads=0; fi
fi
mkdir -p "$(dirname "$out")" "$HERE/plate_work"
key="$( { sha256sum "$src" | cut -d' ' -f1; printf '%s\n' "${fitargs[@]:-}"; sha256sum "$ART" | cut -d' ' -f1; } | sha256sum | cut -c1-12)"
fitted="$HERE/plate_work/print_$key.jpg"
if [ ! -s "$fitted" ] || [ ! -s "$fitted.json" ]; then
  python3 -I "$ART" fit "$src" "$fitted.tmp.jpg" "$fitted.json" "${fitargs[@]}"; mv -f "$fitted.tmp.jpg" "$fitted"
else echo "[plate] fitted print reused: $fitted"; fi
rc=0
set +e
"$BLENDER" --background --factory-startup --disable-autoexec --python-exit-code 1 -t "$threads" -P "$DRIVER" -- \
    --shot "$scene" --print "$fitted" --fit "$fitted.json" --out "$out" "${extra[@]}" 2>&1 \
  | grep --line-buffered -E "^(PLATE|TIMING|DONE|WARNING|Traceback|Error|  File |AssertionError|[A-Za-z]+Error|usage:|km_plate)"
rc="${PIPESTATUS[0]}"
set -e
[ "$rc" -eq 0 ] || { echo "[plate] Blender stopped with an error ($rc)"; exit 1; }
[ "$render" -eq 1 ] || exit 0
python3 -I "$ART" check "$out.png" "$out.corners.json" "$out.check.jpg" "$out.check_zoom.jpg"
