#!/bin/bash
# The First Light kit and Blender for EVERY session (owner 2026-12-25: "What is the solution for every session to have the kit").
# One command, safe to run again: when both are already there it prints two lines and does nothing.
# It never stops the caller: on a problem it says plainly what is missing and returns 2 (0 = ready).
#
# The kit is licensed and is NOT in this repository. It is downloaded from the owner's link into /home/user/kits/first-light/
# (outside the repo) and must never be committed. The checksum below is the version our films were made with (STYLE_LOCK 2i):
# a different file is kept aside and NOT unpacked, so a changed kit can never silently change the look.
#
# usage:  bash tools/first_light/get_kit.sh
# env:    KIT_DIR (default /home/user/kits/first-light), BLENDER_ROOT (default /opt/blender), NO_LINK=1 (do not link blender into PATH),
#         FIRST_LIGHT_KIT_URL = a second place to fetch the same zip from (the owner's own backup copy), tried if the first fails.
#         A Google Drive share link works as it is. The link itself lives only in the owner's cloud environment, never in this repository.
set -u
KIT_DIR=${KIT_DIR:-/home/user/kits/first-light}; BLENDER_ROOT=${BLENDER_ROOT:-/opt/blender}
KIT_URL="https://first-light.founderos.link/downloads/first-light.zip"
KIT_SHA="6c5371eccd6fc0fe1fd70c0ef7616df680322a5919afe96cfa58ca06498227c0"      # first-light.zip, 455,080,900 bytes, fetched 2026-12-22
BL_VER="4.4.1"; BL_DIR="$BLENDER_ROOT/blender-$BL_VER-linux-x64"
BL_URL="https://download.blender.org/release/Blender4.4/blender-$BL_VER-linux-x64.tar.xz"
BL_SHA="163cb95bd7312c83ccc87e5a070bc4eaa5a4a40a821f818295199d55cafd6264"       # as published in blender-4.4.1.sha256
UA="Mozilla/5.0 (compatible; research-fetch/1.0)"; rc=0
say() { echo "[first-light $(date +%H:%M:%S)] $*"; }
fetch() { curl -fsSL -A "$UA" --retry 4 --retry-delay 5 -o "$2" "$1"; }
# a Google Drive share link (.../file/d/ID/view or ...?id=ID) is a web page, not the file: ask Drive for the file itself (confirm=t passes its "too large to scan" page)
direct() { local i; case "$1" in
  *drive.google.com/file/d/*) i=${1#*/file/d/}; i=${i%%/*}; i=${i%%\?*}; echo "https://drive.usercontent.google.com/download?id=$i&export=download&confirm=t";;
  *drive.google.com/*id=*) i=${1#*id=}; i=${i%%&*}; echo "https://drive.usercontent.google.com/download?id=$i&export=download&confirm=t";;
  *) echo "$1";; esac; }
sha() { sha256sum "$1" 2>/dev/null | cut -d' ' -f1; }

# ---- 1. the kit: kit/ is the zip unpacked and left untouched; a film works in its own copy (work_<film>/), never in kit/
if [ -f "$KIT_DIR/kit/First Light/film.py" ]; then say "kit present: $KIT_DIR/kit"; else
  mkdir -p "$KIT_DIR/downloads"; z="$KIT_DIR/downloads/first-light.zip"
  if [ "$(sha "$z")" != "$KIT_SHA" ]; then
    n=0; for u in "$KIT_URL" ${FIRST_LIGHT_KIT_URL:-}; do n=$((n + 1))
      say "downloading the kit (455 MB) from $([ $n = 1 ] && echo "the kit's own link" || echo "the owner's backup copy")"; if fetch "$(direct "$u")" "$z.part"; then mv -f "$z.part" "$z"; [ "$(sha "$z")" = "$KIT_SHA" ] && break; fi
    done
  fi
  if [ "$(sha "$z")" = "$KIT_SHA" ]; then
    rm -rf "$KIT_DIR/kit.tmp"; mkdir -p "$KIT_DIR/kit.tmp"
    if unzip -q "$z" -d "$KIT_DIR/kit.tmp" && [ -f "$KIT_DIR/kit.tmp/First Light/film.py" ]; then rm -rf "$KIT_DIR/kit"; mv "$KIT_DIR/kit.tmp" "$KIT_DIR/kit"; say "kit unpacked: $KIT_DIR/kit"
    else say "KIT NOT INSTALLED: the zip did not unpack as expected."; rc=2; fi
  elif [ -f "$z" ]; then mv -f "$z" "$KIT_DIR/downloads/first-light.DIFFERENT.zip"
    say "KIT NOT INSTALLED: the file at the owner's link is not the version our films were made with (checksum differs). Kept aside as first-light.DIFFERENT.zip, not unpacked. Tell the owner."; rc=2
  else say "KIT NOT INSTALLED: the download failed (link down?). Tell the owner; a backup copy can be named in FIRST_LIGHT_KIT_URL."; rc=2; fi
fi

# ---- 2. Blender, the exact version the kit's sets were rendered with
if [ -x "$BL_DIR/blender" ]; then say "blender present: $BL_DIR"; else
  mkdir -p "$BLENDER_ROOT"; t="$BLENDER_ROOT/blender-$BL_VER-linux-x64.tar.xz"
  say "downloading Blender $BL_VER (about 350 MB)"; fetch "$BL_URL" "$t.part" && mv -f "$t.part" "$t"
  if [ "$(sha "$t")" = "$BL_SHA" ]; then tar -xJf "$t" -C "$BLENDER_ROOT" && rm -f "$t" && say "blender unpacked: $BL_DIR"
  else say "BLENDER NOT INSTALLED: the download failed or its checksum differs."; rm -f "$t"; rc=2; fi
fi
if [ -x "$BL_DIR/blender" ]; then
  if ! "$BL_DIR/blender" --version >/dev/null 2>&1; then          # a bare machine lacks a few shared libraries Blender wants even headless
    (apt-get update -qq && apt-get install -y -qq libxi6 libxxf86vm1 libxfixes3 libxrender1 libgl1 libxkbcommon0 libsm6 libice6) >/dev/null 2>&1 || true
  fi
  if "$BL_DIR/blender" --version 2>/dev/null | grep -q "Blender $BL_VER"; then
    [ "${NO_LINK:-0}" = 1 ] || ln -sf "$BL_DIR/blender" /usr/local/bin/blender 2>/dev/null || true
  else say "BLENDER DOES NOT START: $BL_DIR/blender --version failed."; rc=2; fi
fi
# a plain status file beside the kit, whoever ran this (the machine build, setup.sh or a person): READY exists only when both are in place
if [ $rc = 0 ]; then say "FIRST LIGHT KIT READY"; { date -u +"%Y-%m-%d %H:%M UTC"; echo "kit sha256 $KIT_SHA"; echo "blender $BL_VER"; } > "$KIT_DIR/READY" 2>/dev/null || true
else say "FIRST LIGHT KIT NOT READY (see the lines above)"; rm -f "$KIT_DIR/READY" 2>/dev/null; fi
exit $rc
