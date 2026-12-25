#!/bin/bash
# Build the desk scenes on the 3D desk (desk/scenes_p/<scene>); a scene with a missing plate gets the drawn desk there and says so.
# usage: bash tools/desk_plates_build_km.sh [SCENE ...]     (default: all of desk/scenes.txt)   MODE=partial = with the plates that exist
cd "$(dirname "$0")/.."; MODE=${MODE:-on}
T=$(grep -vE '^ *(#|$)' desk/scenes.txt)      # name sheet FIRST LAST [--pre S] [--post S]
while read -r s sh a b x; do
  [ $# -gt 0 ] && [[ " $* " != *" $s "* ]] && continue
  python3 desk/build_desk.py "$s" "$sh" "$a" "$b" $x --plates $MODE $LINT || echo "FAILED $s"
done <<< "$T"
