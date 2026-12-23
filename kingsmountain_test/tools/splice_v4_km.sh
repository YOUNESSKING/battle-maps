#!/bin/bash
# V4 KIT = V3 with the parent session's two Blender hero shots over sentences 1 and 2 (PRIVATE test: never commit or publish the result).
# usage: bash tools/splice_v4_km.sh SHOT1.mp4 SHOT2.mp4   (shot 1 = film 0.00-10.50 s = frames 0-314, shot 2 = 10.50-17.00 s = frames 315-509)
set -e; cd /home/user/battle-maps/kingsmountain_test; A=$1; B=$2; O=build/v4seg; mkdir -p $O
E="-c:v libx264 -preset medium -crf 16 -pix_fmt yuv420p -r 30 -an"
ffmpeg -v error -y -i "$A" -vf "scale=1920:1080:flags=lanczos,fps=30,tpad=stop_mode=clone:stop_duration=2" -frames:v 315 $E $O/a.mp4
ffmpeg -v error -y -i "$B" -vf "scale=1920:1080:flags=lanczos,fps=30,tpad=stop_mode=clone:stop_duration=2" -frames:v 195 $E $O/b.mp4
ffmpeg -v error -y -i renders_v3/v3.mp4 -vf "trim=start_frame=510,setpts=PTS-STARTPTS,fade=in:st=0:d=0.2" $E $O/c.mp4
printf "file '%s'\nfile '%s'\nfile '%s'\n" $PWD/$O/a.mp4 $PWD/$O/b.mp4 $PWD/$O/c.mp4 > $O/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $O/list.txt -c copy $O/v4_video.mp4
ffmpeg -v error -y -i $O/v4_video.mp4 -i build/v3_audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart build/KingsMountain_V4_kit_PRIVATE.mp4
python3 ../tools/doc_kit/qa_gates.py build/KingsMountain_V4_kit_PRIVATE.mp4 | tail -3
