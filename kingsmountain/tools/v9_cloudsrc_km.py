"""The cloud source of the V9 opening block: our own cloud dive (build/dive/clean, page frames 206-258) with deeper billows: contrast is added in the bright cloud,
and the source map under it is replaced by plain dark ground (tools/cloudpass_km.py's matte). Without it the closed cloud of dive 2 is a flat near-white picture (gate B3) or, from an earlier frame, has a gap the block fills with black. -> build/v9/cloud_src.mp4 (frame 0 = page frame 206)"""
import os, subprocess, cv2, numpy as np
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(f"{K}/build/v9", exist_ok=True)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", "30", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", f"{K}/build/v9/cloud_src.mp4"], stdin=subprocess.PIPE)
import sys; sys.path.insert(0, f"{K}/tools"); import cloudpass_km as CP
UP = lambda x: cv2.resize(x, (1920, 1080), interpolation=cv2.INTER_CUBIC)
import json; _c = (json.load(open(sys.argv[1])) if len(sys.argv) > 1 else {}).get("cloud", {}); P0, P1 = _c.get("src_pages", [206, 258]); THIN = _c.get("thin_from", 230)      # the film's opening config (cloud.src_pages, cloud.thin_from); the defaults are the dive block's own frames
for n in range(P0, P1 + 1):
    rgb, al = CP.cloud(n); f = UP(rgb)[..., ::-1]; al = np.clip(UP(al), 0, 1); v = cv2.GaussianBlur(f.mean(-1), (0, 0), 1.2)
    if n < THIN:                                                                    # coming in: deeper billows; thinning out: the cloud as it is, its thin parts thinner
        w = np.clip((v - 125) / 60, 0, 1); w = w * w * (3 - 2 * w); t = 163 + 1.55 * (v - 186); f = f * (1 + w * (np.maximum(t, 95) / np.maximum(v, 1) - 1))[..., None]
    else: al = al ** 1.5
    p.stdin.write(np.clip(f * al[..., None] + np.float32([16, 60, 52]) * (1 - al[..., None]), 0, 255).astype(np.uint8).tobytes())       # plain dark ground: nothing of the source map (rivers, ridge) can come through the block's key
p.stdin.close(); p.wait(); print(f"build/v9/cloud_src.mp4: {P1 - P0 + 1} frames (page {P0}-{P1})")
