"""The kit's orbit clip prepared for the opening: tagged bt709 (the kit's mp4 states no matrix: its data is bt601) and without the kit's dot screen, a fixed pattern of exactly 270 columns
(7.11 px) that is faint at rest but is magnified up to 12x by the dive. Only the pattern's own frequencies are taken out (narrow notches found by measurement); no frame is re-rendered,
the kit file is not touched. -> build/v9/orbit.mp4 (outside git)      usage: python3 tools/v9_orbit_km.py IN.mp4 OUT.mp4 [frames]"""
import subprocess, sys
import cv2, numpy as np
src, out = sys.argv[1:3]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 210; W, H = 1920, 1080
r = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-vf", "scale=in_color_matrix=bt601:in_range=tv:out_range=pc:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=rgb24", "-frames:v", str(N), "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
w = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-threads", "2", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", out], stdin=subprocess.PIPE)
M = None; n = 0; fx = np.arange(W // 2 + 1); fy = np.fft.fftfreq(H, 1 / H).round().astype(int)
while len(b := r.stdout.read(W * H * 3)) == W * H * 3:
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.float32); L = np.log(f + 6)              # the screen multiplies the picture: in the log it has one strength in the sky and on the globe
    F = [np.fft.rfft2(L[..., c]) for c in range(3)]
    if M is None:                                                                   # which harmonics of the screen are there: columns 270, 540, 810 at every row frequency that stands 6x over its surroundings
        G = np.abs(F[1]); M = np.ones_like(G, np.float32); found = []
        for k in (270, 540, 810):
            bg = np.median(np.concatenate([G[:, k - 12:k - 4], G[:, k + 5:k + 13]], 1), 1); bg = np.maximum(bg, np.median(bg)); col = G[:, k]
            for i in np.nonzero((col > 6 * bg) & (fy % 270 == 0))[0]: found.append((k, int(fy[i]), round(float(col[i] / bg[i])))); M[np.ix_([(i + d) % H for d in (-2, -1, 0, 1, 2)], range(k - 2, k + 3))] = 0
        print("dot screen taken out at (columns, rows, strength):", sorted(found, key=lambda q: -q[2])[:12], len(found))
    a = np.exp(np.stack([np.fft.irfft2(q * M, s=(H, W)) for q in F], -1)) - 6; d = np.stack([np.fft.irfft2(np.fft.rfft2(f[..., c]) * M, s=(H, W)) for c in range(3)], -1)
    v = cv2.GaussianBlur(cv2.erode(f.mean(-1), np.ones((3, 3))), (0, 0), 3); k = np.clip((v - 120) / 60, 0, 1)[..., None]; a = a * (1 - k) + d * k      # in the highlights (the letters) the kit's screen is weaker: there the plain difference is taken out
    w.stdin.write(np.clip(np.rint(a), 0, 255).astype(np.uint8).tobytes()); n += 1
w.stdin.close(); w.wait(); assert n == N, f"{n} frames, wanted {N}"; print("wrote", out, n, "frames")
