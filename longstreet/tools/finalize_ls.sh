#!/bin/bash
# Longstreet final: renders -> scenes/<s>/renders/<s>.mp4 (hook-a = the spliced opening), picture track (assemble_full VIDEO_ONLY), the locked
# film mix (make_film_audio.py), mux -> build/longstreet.mp4 (1080p) + build/longstreet-720p.mp4. usage: bash tools/finalize_ls.sh [--preview-only]
set -e; cd /home/user/battle-maps/longstreet
for f in renders_full/*.mp4; do s=$(basename $f .mp4); mkdir -p scenes/$s/renders; ln -f $f scenes/$s/renders/$s.mp4; done
VIDEO_ONLY=1 NAME=longstreet python3 tools/assemble_full.py
TAIL=${TAIL:-16} python3 tools/make_music_bed.py > build/music_bed.log 2>&1
python3 tools/make_film_audio.py build/film_audio.wav > build/film_audio.log 2>&1
TAIL=${TAIL:-16} python3 tools/add_tail.py build/video_only_1080p.mp4 build/film_audio.wav build/longstreet.mp4   # clean end-screen tail (music only)
ffmpeg -v error -y -i build/longstreet.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -c:a copy -movflags +faststart build/longstreet-720p.mp4
ls -la build/longstreet.mp4 build/longstreet-720p.mp4
