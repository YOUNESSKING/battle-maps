#!/bin/bash
# Longstreet final: renders -> scenes/<s>/renders/<s>.mp4 (hook-a = the spliced opening), picture track (assemble_full VIDEO_ONLY), the locked
# film mix (make_film_audio.py), mux -> build/geronimo.mp4 (1080p) + build/geronimo-720p.mp4. usage: bash tools/finalize_ls.sh [--preview-only]
set -e; cd /home/user/battle-maps/geronimo
for f in renders_full/*.mp4; do s=$(basename $f .mp4); case $s in old_*|c1_open|c1) continue;; esac; mkdir -p scenes/$s/renders; ln -f $f scenes/$s/renders/$s.mp4; done
mkdir -p scenes/c1/renders; ln -f renders_full/c1_open.mp4 scenes/c1/renders/c1.mp4   # the spliced opening (dive + seam + 2D) is c1's picture
VIDEO_ONLY=1 NAME=geronimo python3 tools/assemble_full.py
TAIL=${TAIL:-16} python3 tools/make_music_bed.py > build/music_bed.log 2>&1
python3 tools/make_film_audio.py build/film_audio.wav > build/film_audio.log 2>&1
TAIL=${TAIL:-16} python3 tools/add_tail.py build/video_only_1080p.mp4 build/film_audio.wav build/geronimo.mp4   # clean end-screen tail (music only)
ffmpeg -v error -y -i build/geronimo.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -c:a copy -movflags +faststart build/geronimo-720p.mp4
ls -la build/geronimo.mp4 build/geronimo-720p.mp4
