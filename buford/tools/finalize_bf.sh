#!/bin/bash
# Longstreet final: renders -> scenes/<s>/renders/<s>.mp4 (hook-a = the spliced opening), picture track (assemble_full VIDEO_ONLY), the locked
# film mix (make_film_audio.py), mux -> build/buford.mp4 (1080p) + build/buford-720p.mp4. usage: bash tools/finalize_ls.sh [--preview-only]
set -e; cd /home/user/battle-maps/buford
for f in renders_full/*.mp4; do s=$(basename $f .mp4); mkdir -p scenes/$s/renders; ln -f $f scenes/$s/renders/$s.mp4; done
ln -f renders_full/hook-a_open.mp4 scenes/hook-a/renders/hook-a.mp4; rm -rf scenes/hook-a_open/renders   # hook-a = the spliced opening
VIDEO_ONLY=1 NAME=buford python3 tools/assemble_full.py
TAIL=${TAIL:-16} python3 tools/make_music_bed.py > build/music_bed.log 2>&1
python3 tools/make_film_audio.py build/film_audio.wav > build/film_audio.log 2>&1
TAIL=${TAIL:-16} python3 tools/add_tail.py build/video_only_1080p.mp4 build/film_audio.wav build/buford.mp4   # clean end-screen tail (music only)
ffmpeg -v error -y -i build/buford.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 23 -c:a copy -movflags +faststart build/buford-720p.mp4
ls -la build/buford.mp4 build/buford-720p.mp4
