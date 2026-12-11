"""Cinetest assembly: renders/c1..c4.mp4 (contiguous on the voice timeline) + the archive clips over them + the locked film mix.
  1. audio/voice_mix.wav = voice A (voice_owner.wav) + U4 second voice (quote.wav: -5 dB, band-limited, a small room)
  2. audio/music.wav    = "Long Note Two" (the move-3 track of the locked bed), -20 LUFS; U8 bridge: silent in the cold open, swells in under
                          the black; U8 silence: out before "Stuart held the hill", back after it
  3. build/film_audio.wav = tools_ct/make_film_audio_ct.py (the locked stuart/r22 mix), then U8: the whole mix dips to silence over the gap
  4. picture: concat + archive overlays (0.25 s dissolves) + a 0.8 s fade to black at the end -> build/cinetest.mp4 (1080p30, -14 LUFS)
usage (from cinetest/): python3 tools_ct/assemble_ct.py"""
import json, os, subprocess
R = "/home/user/battle-maps/cinetest"; os.chdir(R)
T = json.load(open("audio/timing.json")); P = {p["tag"].split("|")[0].replace("MAP:", "").strip(): p for p in T["paragraphs"]}
DUR = T["duration"]
run = lambda *a: subprocess.run(list(a), check=True)
# voice
run("ffmpeg", "-v", "error", "-y", "-i", "audio/voice_owner.wav", "-i", "audio/quote.wav", "-filter_complex",
    "[1:a]highpass=f=140,lowpass=f=5200,aecho=0.8:0.5:38:0.18,volume=-5dB[q];[0:a][q]amix=inputs=2:normalize=0,aresample=48000[o]", "-map", "[o]", "audio/voice_mix.wav")
# music (bridge + silence)
G0, G1 = P["c-5"]["end"] + 0.05, P["c-6"]["start"]          # U8 gap
C1E = P["c-1"]["end"] + 0.15                                  # the cold open's last word: music swells in under the black
env = (f"if(lt(t,{C1E}),0,if(lt(t,{C1E + 1.8}),(t-{C1E})/1.8,1))"
       f"*if(lt(t,{G0 - 0.35}),1,if(lt(t,{G0}),({G0}-t)/0.35,if(lt(t,{G1 + 0.1}),0,if(lt(t,{G1 + 1.6}),(t-{G1 + 0.1})/1.5,1))))")
run("ffmpeg", "-v", "error", "-y", "-stream_loop", "-1", "-i", "../stuart/assets/media/music_src_long-note-two.mp3", "-af",
    f"aresample=48000,aformat=channel_layouts=stereo,atrim=0:{DUR + 4:.2f},asetpts=PTS-STARTPTS,loudnorm=I=-20:TP=-2:LRA=12,volume='{env}':eval=frame,afade=t=out:st={DUR - 1.2:.2f}:d=1.2",
    "-c:a", "pcm_s16le", "audio/music.wav")
# the locked film mix, then the U8 dip of the whole mix (voice is silent in the gap anyway: the guns' tails and the battle bed go quiet too)
if not os.environ.get("PIC_ONLY"): run("python3", "tools_ct/make_film_audio_ct.py", "build/film_audio_raw.wav")   # PIC_ONLY=1: reuse the mix
dip = f"if(lt(t,{G0 - 0.3}),1,if(lt(t,{G0}),({G0}-t)/0.3,if(lt(t,{G1 - 0.05}),0.0,if(lt(t,{G1 + 0.25}),(t-{G1 - 0.05})/0.3,1))))"
run("ffmpeg", "-v", "error", "-y", "-i", "build/film_audio_raw.wav", "-af", f"volume='{dip}':eval=frame,afade=t=out:st={DUR - 0.8:.2f}:d=0.8", "-c:a", "pcm_s16le", "build/film_audio.wav")
# picture
ARCH = [("portrait", P["c-4"]["start"] - 0.2), ("headline", P["c-7"]["start"] - 0.2), ("quote", P["c-8"]["start"] - 0.55)]
ins = ["-i", "renders/c1.mp4", "-i", "renders/c2.mp4", "-i", "renders/c3.mp4", "-i", "renders/c4.mp4"]
f = ["[0:v][1:v][2:v][3:v]concat=n=4:v=1:a=0,fps=30,format=yuv420p[base]"]; last = "base"
for i, (nm, t0) in enumerate(ARCH):
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"build/arch/{nm}.mp4"], capture_output=True, text=True).stdout)
    d = min(d, DUR - t0); ins += ["-i", f"build/arch/{nm}.mp4"]; k = 4 + i
    fo = f"fade=t=out:st={d - 0.25:.3f}:d=0.25:alpha=1," if nm != "quote" else ""
    f.append(f"[{k}:v]trim=0:{d:.3f},setpts=PTS-STARTPTS,format=yuva420p,fade=t=in:st=0:d=0.25:alpha=1,{fo}setpts=PTS+{t0:.3f}/TB[a{i}]")
    f.append(f"[{last}][a{i}]overlay=enable='between(t,{t0:.3f},{t0 + d:.3f})':eof_action=pass[v{i}]"); last = f"v{i}"
f.append(f"[{last}]trim=0:{DUR:.3f},fade=t=out:st={DUR - 0.8:.3f}:d=0.8[vout]")
run("ffmpeg", "-v", "error", "-y", *ins, "-i", "build/film_audio.wav", "-filter_complex", ";".join(f), "-map", "[vout]", "-map", f"{4 + len(ARCH)}:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", "build/cinetest.mp4")
print("wrote build/cinetest.mp4")
