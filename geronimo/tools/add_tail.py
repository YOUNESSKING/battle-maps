"""Clean end-screen tail (critic B r1 fix 10): hold the film's last frame for TAIL s (music only, fading out) after the narration.
usage (from wayne/): TAIL=16 python3 tools/add_tail.py build/video_only_1080p.mp4 build/film_audio.wav build/custer.mp4
needs assets/media/music.wav built with the same TAIL (TAIL=16 python3 tools/make_music_bed.py). The music level of the tail is matched to
the film mix's music in the last voice-free second before the cut, so the bed runs on without a step."""
import os, subprocess, sys, numpy as np, soundfile as sf
V, A, OUT = sys.argv[1:4]; TAIL = float(os.environ.get("TAIL", "16")); FPS = 30
fa, sr = sf.read(A, dtype="float32"); mu, sr2 = sf.read("assets/media/music.wav", dtype="float32"); assert sr == sr2
if mu.ndim == 1: mu = np.stack([mu, mu], 1)
if fa.ndim == 1: fa = np.stack([fa, fa], 1)
D = len(fa) / sr
# level match over the quietest 1 s window of the last 4 s (music only after the last word)
best = None
for k in range(0, 31):
    a = D - 4.0 + k * 0.1; i0, i1 = int(a * sr), int((a + 1.0) * sr)
    if i1 > len(fa) or i1 > len(mu): break
    r = np.sqrt((fa[i0:i1] ** 2).mean()) / max(1e-6, np.sqrt((mu[i0:i1] ** 2).mean()))
    e = np.sqrt((fa[i0:i1] ** 2).mean())
    if best is None or e < best[0]: best = (e, r)
g = best[1]; n = int(TAIL * sr); seg = mu[len(fa):len(fa) + n] * g
seg = np.pad(seg, ((0, n - len(seg)), (0, 0)))
seg *= np.clip((TAIL - np.arange(n) / sr) / 4.0, 0, 1)[:, None]   # 4 s fade out
sf.write("build/film_audio_tail.wav", np.concatenate([fa, seg]), sr)
print(f"tail {TAIL} s, music gain {20 * np.log10(g):.1f} dB")
# picture: the last frame held as a still clip, same encoding, concatenated without re-encoding the film
subprocess.run(["ffmpeg", "-v", "error", "-y", "-sseof", "-0.2", "-i", V, "-frames:v", "1", "build/last_frame.png"], check=True)
N = int(TAIL * FPS)   # geronimo r3 (critic B r2 #5): a slow 4 % push-in on the clean end map instead of a frozen still
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/last_frame.png", "-vf", f"scale=3840:2160:flags=lanczos,zoompan=z='1+0.04*on/{N}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={N}:s=1920x1080:fps={FPS}", "-frames:v", str(N), "-c:v", "libx264", "-preset",
                "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), "build/tail.mp4"], check=True)
open("build/tail_list.txt", "w").write(f"file '{os.path.abspath(V)}'\nfile '{os.path.abspath('build/tail.mp4')}'\n")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "build/tail_list.txt", "-c", "copy", "build/video_tail.mp4"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "build/video_tail.mp4", "-i", "build/film_audio_tail.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", OUT], check=True)
print("wrote", OUT)
