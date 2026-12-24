"""tools/check_v9_lock.py, unchanged, on a LONG film: the gate holds every frame of the film as float32 (about 9.5 GB for 23 min) in one check that only needs each
frame's mean. Here its reader returns mean and spread frame by frame for spans over 60 s; everything else, every rule and every number, is the gate's own.
usage: python3 tools/v9_gate_km.py FILM.mp4 [--manifest M.json]     (same arguments and output as the gate)"""
import os, subprocess, sys; os.environ.setdefault("OMP_THREAD_LIMIT", "1")          # tesseract with many threads crawls beside the renders
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools")); import check_v9_lock as G
_o = G.luma_frames
def luma_frames(path, t0, t1, fps):
    if t1 - t0 <= 60: return _o(path, t0, t1, fps)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", "%.4f" % max(0, t0), "-t", "%.4f" % (t1 - max(0, t0)), "-i", path, "-vf", "scale=320:180,format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE); m, s = [], []
    while True:
        b = p.stdout.read(320 * 180)
        if len(b) < 320 * 180: break
        x = np.frombuffer(b, np.uint8).astype(np.float32); m.append(x.mean()); s.append(x.std())
    return None, np.float32(m), np.float32(s)
G.luma_frames = luma_frames
_l = G.check_labels
def check_labels(m, film):                                                            # the label boxes are in 1920 x 1080 px: a 720p working cut is enlarged for the reading (only the part that holds the labels)
    h = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=height", "-of", "csv=p=0", film], capture_output=True, text=True).stdout.strip().strip(","))
    if h == 1080 or not m.get("labels"): return _l(m, film)
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        t = d + "/l.mp4"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", film, "-t", str(max(x["t"] for x in m["labels"]) + 1), "-an", "-vf", "scale=1920:1080:flags=lanczos", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", t], check=True); _l(m, t)
G.check_labels = check_labels; G.main()
