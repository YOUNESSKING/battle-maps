"""stills(scene_dir, [scene seconds]) -> {t: PIL image 1920x1080}, taken with `hyperframes snapshot` = the renderer's own seek and Chrome path."""
import glob, os, re, shutil, subprocess, tempfile
from PIL import Image
def stills(d, times, chunk=30):
    T = sorted(set(times), key=float); out = {}
    for i in range(0, len(T), chunk):
        q = T[i:i + chunk]; tmp = tempfile.mkdtemp(); r = subprocess.run(["hyperframes", "snapshot", d, "--at", ",".join(map(str, q)), "--no-end", "-o", tmp], capture_output=True, text=True, env={**os.environ, "HYPERFRAMES_NO_TELEMETRY": "1"})
        fs = sorted(glob.glob(f"{tmp}/frame-*.png"), key=lambda f: int(re.search(r"frame-(\d+)", f)[1]))
        if len(fs) != len(q): raise SystemExit(f"{len(fs)} stills for {len(q)} times\n{(r.stdout + r.stderr)[-1500:]}")
        for t, f in zip(q, fs): out[t] = Image.open(f).convert("RGB")
        shutil.rmtree(tmp)
    return out
