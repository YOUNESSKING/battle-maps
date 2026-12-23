"""V9 opening pieces (owner on V8: "the transition from the globe to the maps should be a dive").
1. build/v9_dive1.mp4, film frames 165-215 (5.50-7.20 s): the camera drops from the kit's orbit shot toward the marker ring on the
   Carolinas (accelerating push, no cut), goes through OUR cloud (the cloud of the v6 dive, keyed out of V1's own dive frames 294-344 and
   laid over) and comes out on OUR map on the 3D desk plate, falling from 1.9x to rest: first the bare plate still, then from frame
   199-203 the composition's own frames at their own film time (its earlier slip is gone by then),
   so the card AMERICANS WHO WOULD FIGHT FOR THE KING still lands on 6.78 s. No white flash: the only white is the inside of the cloud.
2. build/v9_move2.mp4, film frames 284-314 (9.467-10.5 s): ONE camera move from our whole-sheet view to the first frame of the kit's
   desk shot, instead of V8's dissolve between two framings. Both pictures show the same sheet, so the move is exact on the paper:
   sheet -> plate picture from the plate's corners file, sheet -> our frame 284 by feature matching, sheet -> the kit shot's frame 0
   from the driver's --dump-uv (the sheet's own mesh through the shot camera). The plate still (which has desk all round) carries the
   move; our frame (unit boxes) rides on it and fades in the first half; the kit frame rides on it and comes up in the second half and
   is exact on the last frame, where the kit shot takes over and keeps moving.
Kit pictures are read from OUTSIDE the repo; the two clips are private renders (never committed).
usage (from kingsmountain_test/): python3 tools/make_open_v9_km.py [UV_DUMP.json]"""
import sys, json, subprocess, numpy as np, cv2
KW = "/home/user/kits/first-light/work_kingsmountain"; W, H = 1920, 1080
UV = sys.argv[1] if len(sys.argv) > 1 else "build/v9_atlas_uv.json"
def frames(path, a, b):                       # frames a..b-1 of a 30 fps clip
    c = cv2.VideoCapture(path); c.set(cv2.CAP_PROP_POS_FRAMES, 0); out = []
    for i in range(b):
        ok, f = c.read(); assert ok, (path, i)
        if i >= a: out.append(cv2.resize(f, (W, H)) if f.shape[1] != W else f)
    return out
def writer(path):
    return subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                             "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-pix_fmt", "yuv420p", path], stdin=subprocess.PIPE)
def zoom(img, z, ax, ay):                     # scale by z about the point (ax, ay) given as fractions of the frame
    M = np.float32([[z, 0, ax * W * (1 - z)], [0, z, ay * H * (1 - z)]])
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR if z > 1 else cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
sm = lambda x: float(np.clip(x, 0, 1)) ** 2 * (3 - 2 * float(np.clip(x, 0, 1)))

# ------------------------------------------------------------------ 1. the dive from the globe
F0, F1 = 165, 216
orb = frames(f"{KW}/out/shot1_orbit.mp4", F0, 210); comp = frames("renders_v5/v5_0-10.5.mp4", F0, F1)
v1 = frames("build/KingsMountain_V1_ours.mp4", 294, 345)
PLQ = np.zeros((H, W), np.uint8); PLQ[44:176, 38:392] = 255
CUT = cv2.GaussianBlur(cv2.flip(cv2.dilate(PLQ, np.ones((41, 41), np.uint8)), 1).astype(np.float32) / 255, (0, 0), 30)
def cloud(i):                                 # V1 dive frame -> (colour, alpha): cloud = bright and grey, ground = green with little blue
    f = v1[int(np.clip(i, 0, len(v1) - 1))]; f = cv2.inpaint(f, PLQ, 9, cv2.INPAINT_TELEA)      # its old date plate, painted out
    f = cv2.flip(f, 1); b = f[..., 0].astype(np.float32)
    a = cv2.GaussianBlur(np.clip((b - 92) / 80, 0, 1), (0, 0), 2.5)
    a = a * (1 - CUT * (1 - float(np.clip((a.mean() - 0.6) / 0.3, 0, 1))))                  # no cloud over the painted-out patch unless the frame is all cloud
    return f.astype(np.float32), a[..., None]
plate = cv2.imread(f"{KW}/plates/km_whole.png"); cj = json.load(open(f"{KW}/plates/km_whole.corners.json"))
sheet = cv2.imread("v5/assets/kmwide_towns.jpg"); SW, SH = sheet.shape[1], sheet.shape[0]
S2P = cv2.getPerspectiveTransform(np.float32([[0, 0], [SW, 0], [SW, SH], [0, SH]]), np.float32(cj["print_corners_flat"]))     # sheet -> plate px
sift = cv2.SIFT_create(12000); small = cv2.resize(sheet, (SW // 2, SH // 2), interpolation=cv2.INTER_AREA)
ks, ds = sift.detectAndCompute(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY), None)
def sheet_to(frame):                          # sheet px -> a frame of our composition, by feature matching (the sheet is the same picture)
    kb, db = sift.detectAndCompute(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY), None)
    gm = [x for x, y in cv2.BFMatcher().knnMatch(db, ds, k=2) if x.distance < 0.72 * y.distance]
    Hm, mk = cv2.findHomography(np.float32([ks[x.trainIdx].pt for x in gm]) * 2, np.float32([kb[x.queryIdx].pt for x in gm]), cv2.RANSAC, 2.5)
    print("sheet matched in our frame:", int(mk.sum()), "of", len(gm)); return Hm
P2C = sheet_to(comp[212 - F0]) @ np.linalg.inv(S2P)                          # plate px -> our frame 212 (clean frame, the old slip is gone)
bare = cv2.warpPerspective(plate, P2C, (W, H), flags=cv2.INTER_AREA).astype(np.float32)                     # the desk plate with nothing on it yet
def vidx(n):                                  # our frame -> V1 cloud frame: cloud in over 10 frames, its white inside in 4, cloud out over 18
    return np.interp(n, [180, 190, 194, 212], [0, 14, 28, 50])
out = writer("build/v9_dive1.mp4")
for n in range(F0, F1):
    t = n / 30
    g = orb[min(n - F0, len(orb) - 1)]; zg = float(np.exp(np.log(12.0) * np.clip((t - 5.50) / 0.85, 0, 1) ** 1.8))
    under = zoom(g, zg, 0.507, 0.795).astype(np.float32)                    # the ring on the Carolinas stays put; everything else flies out
    wm = sm((t - 6.30) / 0.12)
    if wm > 0:
        zm = 1 + 0.9 * (1 - sm((t - 6.30) / 0.85)) ** 2                     # falling onto the desk: 1.9x easing to 1
        wc = sm((n - 199) / 4)                                              # the bare plate first, our own frames (boxes, the card on 6.78 s) from frame 199-203
        m = bare * (1 - wc) + comp[n - F0].astype(np.float32) * wc if wc > 0 else bare
        under = under * (1 - wm) + zoom(m, zm, 0.5, 0.5) * wm
    col, a = cloud(vidx(n))
    a = a * sm((n - 180) / 5) * (1 - sm((t - 6.95) / 0.20))                 # no cloud while space is still in the picture (zoom under 2.6x)
    out.stdin.write(np.clip(under * (1 - a) + col * a, 0, 255).astype(np.uint8).tobytes())
out.stdin.close(); out.wait(); print("build/v9_dive1.mp4", F1 - F0, "frames (film 5.50-7.20 s)")

# ------------------------------------------------------------------ 2. one move from our sheet view to the kit's desk shot
A0, A1 = 284, 315
p284 = frames("renders_v5/v5_0-10.5.mp4", A0, A0 + 1)[0]; at0 = frames(f"{KW}/out/shot2_atlas.mp4", 0, 1)[0]
S2A = sheet_to(p284)                                                         # sheet -> our frame 284
P = np.float32(json.load(open(UV))["0"])                                    # [u, v, x, y]: the sheet's mesh in the kit shot's frame 0
S2K, mk2 = cv2.findHomography(np.float32([[u * 6000 + 514, (1 - v) * 4500 + 55] for u, v, _, _ in P]), P[:, 2:4], cv2.RANSAC, 2.0)             # sheet -> kit frame 0
print("kit frame mesh points", int(mk2.sum()), "of", len(P))
ref = np.float32([[[1500, 600], [4600, 600], [4600, 2700], [1500, 2700]]])   # four points of the sheet that both views see
q0, q1 = cv2.perspectiveTransform(ref, S2A)[0], cv2.perspectiveTransform(ref, S2K)[0]
def feather(w, h, m):
    a = np.ones((h, w), np.float32); r = np.linspace(0, 1, m, dtype=np.float32)
    a[:m] *= r[:, None]; a[-m:] *= r[::-1][:, None]; a[:, :m] *= r[None]; a[:, -m:] *= r[::-1][None]; return a
fa = feather(W, H, 90); out = writer("build/v9_move2.mp4"); N = A1 - A0
for i in range(N):
    s = sm(i / (N - 1)); q = q0 * (1 - s) + q1 * s
    S2F = cv2.getPerspectiveTransform(ref[0], q.astype(np.float32))          # sheet -> this frame
    base = cv2.warpPerspective(plate, S2F @ np.linalg.inv(S2P), (W, H), flags=cv2.INTER_AREA if s < 0.5 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    M0 = S2F @ np.linalg.inv(S2A); a0 = cv2.warpPerspective(fa, M0, (W, H))[..., None] * (1 - sm(s / 0.55))
    if i == 0: a0[:] = 1
    base = base * (1 - a0) + cv2.warpPerspective(p284, M0, (W, H)).astype(np.float32) * a0
    M1 = S2F @ np.linalg.inv(S2K); a1 = cv2.warpPerspective(fa, M1, (W, H))[..., None] * sm((s - 0.30) / 0.60)
    if i == N - 1: a1[:] = 1
    base = base * (1 - a1) + cv2.warpPerspective(at0, M1, (W, H)).astype(np.float32) * a1
    out.stdin.write(np.clip(base, 0, 255).astype(np.uint8).tobytes())
out.stdin.close(); out.wait(); print("build/v9_move2.mp4", N, "frames (film 9.467-10.5 s)")
