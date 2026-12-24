"""V9 (critics, round 3): the battle film's own cloud dive (V1 frames 325-353) shows a hard-edged dark shape of its wide map in the top-right
corner for about 9 frames. A puff of the same cloud (keyed from the same film, as the opening block does) is laid over that corner while the
shape is in view and thins away as the zoom pushes it out. Frames are read and written exactly (bt709). -> build/v9_v1dive.mp4 (29 frames)
usage: python3 tools/make_entry_v9_km.py"""
import subprocess, numpy as np, cv2
V = "build/KingsMountain_V1_ours.mp4"; W, H = 1920, 1080
def frames(a, b):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", V, "-vf", "trim=start_frame=%d:end_frame=%d,setpts=PTS-STARTPTS,scale=flags=accurate_rnd+full_chroma_int+full_chroma_inp:in_color_matrix=bt709,format=bgr24" % (a, b),
                        "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True, check=True).stdout
    return [np.frombuffer(r, np.uint8, W * H * 3, k * W * H * 3).reshape(H, W, 3).astype(np.float32) for k in range(b - a)]
src = frames(303, 304)[0][222:1077, 400:1920]; src = cv2.flip(cv2.resize(src, (W, H), interpolation=cv2.INTER_CUBIC), 1)   # thick cloud, the block's crop
a0 = cv2.GaussianBlur(np.clip((src[..., 0] - 92) / 80, 0, 1), (0, 0), 14)      # a soft rim (round 4: the puff had one hard edge)
src = cv2.GaussianBlur(src, (0, 0), 3)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); cx, cy = 0.93 * W, 0.36 * H
mask = np.clip(1.25 - np.hypot((xx - cx) / 520, (yy - cy) / 400), 0, 1); mask = mask * mask * (3 - 2 * mask)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "12",
                      "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "build/v9_v1dive.mp4"], stdin=subprocess.PIPE)
for k, f in enumerate(frames(325, 354)):
    s = float(np.clip((16 - k) / 6, 0, 1)); s = s * s * (3 - 2 * s)                        # full to frame 10, gone by frame 16
    if s > 0:
        z = 1 + 0.035 * k; M = np.float32([[z, 0, cx * (1 - z)], [0, z, cy * (1 - z)]])    # the puff comes at the camera with the dive
        col = cv2.warpAffine(src, M, (W, H), borderMode=cv2.BORDER_REPLICATE); al = (cv2.warpAffine(a0, M, (W, H), borderMode=cv2.BORDER_REPLICATE) * mask * s)[..., None]
        f = f * (1 - al) + col * al
    b, g, r = f[..., 0], f[..., 1], f[..., 2]; y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    sub = lambda c: np.clip(np.rint((128 + 224 * c / 255).reshape(H // 2, 2, W // 2, 2).mean((1, 3))), 0, 255).astype(np.uint8).tobytes()
    p.stdin.write(np.clip(np.rint(16 + 219 * y / 255), 0, 255).astype(np.uint8).tobytes() + sub((b - y) / 1.8556) + sub((r - y) / 1.5748))
p.stdin.close(); p.wait(); print("build/v9_v1dive.mp4: 29 frames (V1 325-353) with the corner under cloud")
