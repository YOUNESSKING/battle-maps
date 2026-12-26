#!/usr/bin/env python3
"""THE V9 OPENING as a reusable block (STYLE_LOCK 2i; recipe: research/look_lock_v9/LOCK.md).

    python3 tools/first_light/opening_v9/opening_v9.py pictures SPEC.json      # the dive from the globe, the move into the desk shot, the dive into the battle
    python3 tools/first_light/opening_v9/opening_v9.py sfx      SPEC.json      # the effects stem of the opening + its cue list
    python3 tools/first_light/opening_v9/opening_v9.py manifest SPEC.json      # the film's lock manifest for tools/check_v9_lock.py

SPEC.json is the film's own data (title words and times, the clips, the frame numbers, the sound cue list): see kingsmountain.json here,
the spec of the locked reference (Kings Mountain test V9). Paths in a spec are relative to its "root"; "$KIT" is the film session's own
kit work folder (env KIT_WORK), which is never in the repo. Nothing here contains kit data: the block reads the film's own kit renders.

What the three pictures are (all times are film frames at spec fps):
  dive1  globe -> our map. The orbit shot keeps playing while the camera drops on the ring over the place (zoom = top^(u^1.8) about the
         ring), our cloud comes in once space has left the frame, the globe is swapped for our map under the thickest cloud, and the map
         falls from 1.9x to rest: first the bare desk plate, then the composition's own frames at their own film time.
  move   ONE fast camera swing from our whole-sheet view to a frame of the kit's desk shot (no dissolve between two framings): the sheet
         travels exactly from one view to the other, with motion blur, and the pictures are exchanged on the two fastest frames.
         Computed on the paper: sheet -> plate picture (plate corners file), sheet -> our frame (feature matching), sheet -> kit frame 0
         (the driver's --dump-uv: the sheet's mesh through the shot camera).
  rise   battle -> desk: our cloud thinning away over the composition's own pull-back (the assembly joins it to the battle film's dive reversed).
  dive2  desk -> battle: the desk shot's last frame pushed in on the pin, our cloud coming in; the assembly dissolves its last frames into
         the battle film's own cloud dive AFTER that dive's white frames.
THE CLOUD is the cloud of our v6 dive, keyed out of a rendered dive of the film itself ("cloud" in the spec: clip, first frame, the frames
"in" and "out" on each side of its white inside). The white inside is never shown (owner: no white flash).
"""
import sys, os, json, subprocess, numpy as np

def load_spec(path):
    sp = json.load(open(path)); root = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(path)), sp.get("root", ".")))
    kit = os.environ.get("KIT_WORK", sp.get("kit_work", ""))
    def P(p): p = p.replace("$KIT", kit); return p if os.path.isabs(p) else os.path.join(root, p)
    return sp, P

# ----------------------------------------------------------------------------------------------------------------- pictures
def pictures(spec_path):
    import cv2
    sp, P = load_spec(spec_path); W, H = sp.get("size", [1920, 1080]); C = sp["clips"]
    # Frames are read and written EXACTLY (round 3): OpenCV's reader rounds down by about one level and ffmpeg's default RGB->YUV rounds
    # again, so a piece came out about 3 % darker than the render it continues (a one-frame lift at the join). ffmpeg reads with accurate
    # rounding; the bt709 conversion is done here and the encoder gets yuv420p.
    def frames(path, a, b):
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", "trim=start_frame=%d:end_frame=%d,setpts=PTS-STARTPTS,scale=flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=bgr24" % (a, b),
                            "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True, check=True).stdout
        pr = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip().split(",")
        w, h = int(pr[0]), int(pr[1]); n = len(r) // (w * h * 3); assert n == b - a, (path, a, b, n)
        out = [np.frombuffer(r, np.uint8, w * h * 3, k * w * h * 3).reshape(h, w, 3) for k in range(n)]
        return [cv2.resize(f, (W, H)) if w != W else f.copy() for f in out]
    class writer:
        def __init__(self, path):
            os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
            self.p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{W}x{H}", "-r", str(sp["fps"]), "-i", "-",
                                       "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-pix_fmt", "yuv420p",
                                       "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", path], stdin=subprocess.PIPE)
            self.stdin = self
        def write(self, raw):
            f = np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(np.float32); b, g, r = f[..., 0], f[..., 1], f[..., 2]
            y = 0.2126 * r + 0.7152 * g + 0.0722 * b
            def sub(c): c = 128 + 224 * c / 255; return np.clip(np.rint(c.reshape(H // 2, 2, W // 2, 2).mean((1, 3))), 0, 255).astype(np.uint8).tobytes()
            self.p.stdin.write(np.clip(np.rint(16 + 219 * y / 255), 0, 255).astype(np.uint8).tobytes() + sub((b - y) / 1.8556) + sub((r - y) / 1.5748))
        def close(self): self.p.stdin.close()
        def wait(self): self.p.wait()
    def zoom(img, z, ax, ay):
        M = np.float32([[z, 0, ax * W * (1 - z)], [0, z, ay * H * (1 - z)]])
        return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR if z > 1 else cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    sm = lambda x: float(np.clip(x, 0, 1)) ** 2 * (3 - 2 * float(np.clip(x, 0, 1)))

    # the cloud
    K = sp["cloud"]; n_in, n_out = K["in_frames"], K["out_frames"]            # frames coming in / thinning out, without the white inside
    src = frames(P(K["clip"]), K["first"], K["first"] + K["out_from"] + n_out + 1)
    if K.get("crop"):                                                         # use only this part of the source frame (leaves its furniture and its edge outside)
        cx0, cy0, cx1, cy1 = K["crop"]; src = [cv2.resize(f[cy0:cy1, cx0:cx1], (W, H), interpolation=cv2.INTER_CUBIC) for f in src]
    PLQ = np.zeros((H, W), np.uint8)
    if K.get("paint_out"): x0, y0, x1, y1 = K["paint_out"]; PLQ[y0:y1, x0:x1] = 255     # furniture of the source film (a date plate), painted out
    CUT = cv2.GaussianBlur(cv2.flip(cv2.dilate(PLQ, np.ones((41, 41), np.uint8)), 1).astype(np.float32) / 255, (0, 0), 30)
    def cloud(i):                                                             # i may be fractional: two source frames are mixed, so the
        i = float(np.clip(i, 0, len(src) - 1)); i0 = int(i); w1 = i - i0        # cloud moves on every film frame (no half-rate strobing)
        if w1 > 1e-3 and i0 + 1 < len(src): (c0, a0), (c1, a1) = cloud1(i0), cloud1(i0 + 1); a = a0 * (1 - w1) + a1 * w1; return (c0 * a0 * (1 - w1) + c1 * a1 * w1) / np.maximum(a, 1e-3), a   # mixed as light, not as paint
        return cloud1(i0)
    def cloud1(i):
        f = src[i]
        if PLQ.any(): f = cv2.inpaint(f, PLQ, 9, cv2.INPAINT_TELEA)
        f = cv2.flip(f, 1); b = f[..., 0].astype(np.float32)                 # cloud = bright and grey; ground = green with little blue
        a = cv2.GaussianBlur(np.clip((b - K.get("key_lo", 92)) / K.get("key_span", 80), 0, 1), (0, 0), 2.5)
        a = a * (1 - CUT * (1 - float(np.clip((a.mean() - 0.6) / 0.3, 0, 1))))
        return f.astype(np.float32), a[..., None]
    def cloud_pass(u_in, u_jump, u_out):
        if u_jump <= 0: return cloud(n_in * u_in)
        if u_jump >= 1: return cloud(K["out_from"] + n_out * u_out)
        (c0, a0), (c1, a1) = cloud(n_in), cloud(K["out_from"]); w = sm(u_jump); return c0 * (1 - w) + c1 * w, a0 * (1 - w) + a1 * w

    plate = cv2.imread(P(C["plate"])); cj = json.load(open(P(C["plate_corners"]))); sheet = cv2.imread(P(C["sheet"])); SW, SH = sheet.shape[1], sheet.shape[0]
    S2P = cv2.getPerspectiveTransform(np.float32([[0, 0], [SW, 0], [SW, SH], [0, SH]]), np.float32(cj["print_corners_flat"]))
    sift = cv2.SIFT_create(12000); small = cv2.resize(sheet, (SW // 2, SH // 2), interpolation=cv2.INTER_AREA)
    ks, ds = sift.detectAndCompute(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY), None)
    def sheet_to(frame):
        kb, db = sift.detectAndCompute(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY), None)
        gm = [x for x, y in cv2.BFMatcher().knnMatch(db, ds, k=2) if x.distance < 0.72 * y.distance]
        Hm, mk = cv2.findHomography(np.float32([ks[x.trainIdx].pt for x in gm]) * 2, np.float32([kb[x.queryIdx].pt for x in gm]), cv2.RANSAC, 2.5)
        assert mk.sum() >= 200, "the sheet was not found in our frame (%d matches)" % mk.sum()
        print("sheet matched in our frame:", int(mk.sum()), "of", len(gm)); return Hm

    # 1. the dive from the globe
    D = sp["dive1"]; F0, F1 = D["start_f"], D["end_f"]; fps = sp["fps"]
    orb = frames(P(C["orbit"]), F0, D.get("orbit_frames", F1)); comp = frames(P(C["comp"]), F0, F1)
    bare = cv2.warpPerspective(plate, sheet_to(comp[D["clean_f"] - F0]) @ np.linalg.inv(S2P), (W, H), flags=cv2.INTER_AREA).astype(np.float32)
    ci, sw, own = D["cloud_in_f"], D["swap_f"], D["own_frames_from_f"]; out = writer(P(sp["out"]["dive1"]))
    for n in range(F0, F1):
        g = orb[min(n - F0, len(orb) - 1)]; u = np.clip((n - D.get("drop_from_f", F0)) / (D["drop_frames"]), 0, 1)
        under = zoom(g, float(np.exp(np.log(D.get("top_zoom", 12.0)) * u ** 1.8)), *D["ring"]).astype(np.float32)
        wm = sm((n - sw) / 3)
        if wm > 0:
            zm = 1 + 0.9 * (1 - sm((n - sw) / D["fall_frames"])) ** 2; wc = sm((n - own) / 4)
            m = bare * (1 - wc) + comp[n - F0].astype(np.float32) * wc if wc > 0 else bare
            under = under * (1 - wm) + zoom(m, zm, 0.5, 0.5) * wm
        col, a = cloud_pass((n - ci) / (sw + 1 - ci), (n - sw - 1) / 3, (n - sw - 4) / (F1 - 4 - sw - 4))
        a = a * sm((n - ci) / 5) * (1 - sm((n - (F1 - 8)) / 6))
        out.stdin.write(np.clip(under * (1 - a) + col * a, 0, 255).astype(np.uint8).tobytes())
    out.stdin.close(); out.wait(); print(sp["out"]["dive1"], F1 - F0, "frames, film frames %d-%d" % (F0, F1 - 1))

    # 2. one move into the kit's desk shot
    M = sp["move"]; A0, A1 = M["start_f"], M["end_f"]
    kf = M.get("desk_frame", 0); p0 = frames(P(C["comp"]), A0, A0 + 1)[0]; at0 = frames(P(C["desk_shot"]), kf, kf + 1)[0]; S2A = sheet_to(p0)
    Pk = np.float32(json.load(open(P(C["desk_uv"])))[str(kf)]); cw, chh = M["print_canvas"]; ox, oy = M["print_offset"]
    S2K, mk2 = cv2.findHomography(np.float32([[u * cw + ox, (1 - v) * chh + oy] for u, v, _, _ in Pk]), Pk[:, 2:4], cv2.RANSAC, 2.0)
    ref = np.float32([M["ref"]]); q0, q1 = cv2.perspectiveTransform(ref, S2A)[0], cv2.perspectiveTransform(ref, S2K)[0]
    def feather(w, h, m):
        a = np.ones((h, w), np.float32); r = np.linspace(0, 1, m, dtype=np.float32)
        a[:m] *= r[:, None]; a[-m:] *= r[::-1][:, None]; a[:, :m] *= r[None]; a[:, -m:] *= r[::-1][None]; return a
    fa = feather(W, H, 90); out = writer(P(sp["out"]["move"])); N = A1 - A0
    # the light changes with the camera: the plate is graded toward the kit frame as the move goes (measured on the sheet, both pictures at the end view)
    e1 = cv2.warpPerspective(plate, S2K @ np.linalg.inv(S2P), (W, H), flags=cv2.INTER_LINEAR).astype(np.float32)
    mk = cv2.warpPerspective(np.full((SH, SW), 255, np.uint8), S2K, (W, H)) > 0; mk &= (np.abs(at0.astype(np.float32) - at0.astype(np.float32).mean(2, keepdims=True)).sum(2) > 18)   # sheet only, not the cream cards
    gain = np.clip(at0[mk].astype(np.float32).mean(0) / np.maximum(e1[mk].mean(0), 1), 0.6, 1.8); print("move: plate -> kit light, gain BGR", np.round(gain, 2))
    # A fast swing of the camera: the two views differ in tilt, light and what lies on the desk, so a blend shows ghosts (the first V9 draft).
    # The sheet still travels exactly from one view to the other, the picture swings sideways with real motion blur, and the pictures are
    # exchanged on the two fastest frames, where nothing can be read. First frame = our frame, last frame = the kit frame, both exact.
    def shift_blur(img, dx, blur):
        img = np.roll(img, int(round(dx)), axis=1)                             # the picture leaves on one side and streaks in on the other (no mirror image)
        if blur < 3: return img
        k = int(blur) | 1; pad = np.concatenate([img[:, -k:], img, img[:, :k]], axis=1); return cv2.blur(pad, (k, 1))[:, k:-k]
    swing = M.get("swing", 0.9) * W; dxa = lambda u: -swing * (2 * u) ** 2; dxb = lambda u: swing * (2 * (1 - u)) ** 2
    if M.get("style", "swing") == "blend":       # the earlier version, kept buildable: the same travel, the two pictures mixed on the way (shows ghosts)
        for i in range(N):
            s = sm(i / (N - 1)); q = q0 * (1 - s) + q1 * s; S2F = cv2.getPerspectiveTransform(ref[0], q.astype(np.float32))
            base = cv2.warpPerspective(plate, S2F @ np.linalg.inv(S2P), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32) * gain ** s
            M0 = S2F @ np.linalg.inv(S2A); a0 = cv2.warpPerspective(fa, M0, (W, H))[..., None] * (1 - sm(s / 0.40))
            if i == 0: a0[:] = 1
            base = base * (1 - a0) + cv2.warpPerspective(p0, M0, (W, H)).astype(np.float32) * gain ** s * a0
            M1 = S2F @ np.linalg.inv(S2K); a1 = cv2.warpPerspective(fa, M1, (W, H))[..., None] * sm((s - 0.5) / 0.4)
            if i == N - 1: a1[:] = 1
            out.stdin.write(np.clip(base * (1 - a1) + cv2.warpPerspective(at0, M1, (W, H)).astype(np.float32) * a1, 0, 255).astype(np.uint8).tobytes())
        N = 0
    for i in range(N):
        u = i / (N - 1); s = sm(u); q = q0 * (1 - s) + q1 * s; S2F = cv2.getPerspectiveTransform(ref[0], q.astype(np.float32))
        base = cv2.warpPerspective(plate, S2F @ np.linalg.inv(S2P), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32) * gain ** s
        def view_a():
            M0 = S2F @ np.linalg.inv(S2A); a0 = cv2.warpPerspective(fa, M0, (W, H))[..., None]
            if i == 0: a0[:] = 1
            return base * (1 - a0) + cv2.warpPerspective(p0, M0, (W, H)).astype(np.float32) * gain ** s * a0
        def view_b():
            M1 = S2F @ np.linalg.inv(S2K); a1 = cv2.warpPerspective(fa, M1, (W, H))[..., None]
            if i == N - 1: a1[:] = 1
            return base * (1 - a1) + cv2.warpPerspective(at0, M1, (W, H)).astype(np.float32) * a1
        du = 1.0 / (N - 1); wb = sm((u - 0.5 + du) / (2 * du))                 # A -> B across the two middle frames
        fr = 0
        if wb < 1: fr = fr + (1 - wb) * shift_blur(view_a(), dxa(u), abs(dxa(u + du / 2) - dxa(u - du / 2)))
        if wb > 0: fr = fr + wb * shift_blur(view_b(), dxb(u), abs(dxb(u + du / 2) - dxb(u - du / 2)))
        out.stdin.write(np.clip(fr, 0, 255).astype(np.uint8).tobytes())
    out.stdin.close(); out.wait(); print(sp["out"]["move"], N, "frames, film frames %d-%d" % (A0, A1 - 1))

    # 3. the dive onto the battle
    D2 = sp["dive2"]; B0, B1 = D2["start_f"], D2["end_f"]; nlast = D2["desk_last_frame"]
    last = frames(P(C["desk_shot"]), nlast, nlast + 1)[0]; out = writer(P(sp["out"]["dive2"])); ci, jf = D2["cloud_in_f"], D2["jump_f"]
    for n in range(B0, B1):
        u = (n - B0) / D2["push_frames"]; under = zoom(last, 1 + D2.get("push", 3.0) * u * u, *D2["pin"]).astype(np.float32)
        col, a = cloud(n_in * min(1.0, (n - ci) / (jf - ci))); a = a * sm((n - ci) / 5)
        # where the cloud is being CLOSED by force, the colour must be cloud too: the keyed source still holds its own ground (dark forest)
        # wherever its cloud had a gap, which flashed as hard-edged dark holes (round 4). Gaps take the colour of the cloud around them.
        fill = cv2.GaussianBlur(col * a, (0, 0), 45) / np.maximum(cv2.GaussianBlur(a, (0, 0), 45), 1e-3)[..., None]; col = col * a + fill * (1 - a)
        a = np.maximum(a, sm((n - jf + 6) / 7))                                # closed cloud from jump_f on: nothing of the desk is left to ghost over the battle
        if n > jf:                                                             # the closed cloud keeps coming at the camera (no stall before the battle film's cloud)
            zc = 1 + 0.5 * ((n - jf) / (B1 - 1 - jf)) ** 1.3; col, a = zoom(col, zc, 0.5, 0.5).astype(np.float32), zoom(a, zc, 0.5, 0.5).reshape(H, W, 1)
        out.stdin.write(np.clip(under * (1 - a) + col * a, 0, 255).astype(np.uint8).tobytes())
    out.stdin.close(); out.wait(); print(sp["out"]["dive2"], B1 - B0, "frames, film frames %d-%d" % (B0, B1 - 1))

    # 4. the rise back onto the desk: the composition's own frames (its camera is already pulling back from the place) under our cloud
    # thinning away. The assembly plays the battle film's dive reversed up to its cloud, then dissolves 3 frames into this piece.
    if sp.get("rise"):                                                               # a film whose first rise is a later join ("later_joins") has "rise": null
      R = sp["rise"]; R0, R1 = R["start_f"], R["end_f"]; cf = frames(P(C["comp_after"]), R0 - R["comp_first_f"], R1 - R["comp_first_f"]); out = writer(P(sp["out"]["rise"]))
      for n in range(R0, R1):
          u = (n - R0) / R["cloud_frames"]; col, a = cloud(n_in * (1 - np.clip(u, 0, 1))); a = np.clip((a * (1 - sm(u)) ** 2 - 0.12 * sm(u)) / (1 - 0.12 * sm(u)), 0, 1)     # thin wisps go first: no grey smudge left at the end
          out.stdin.write(np.clip(cf[n - R0].astype(np.float32) * (1 - a) + col * a, 0, 255).astype(np.uint8).tobytes())
      out.stdin.close(); out.wait(); print(sp["out"]["rise"], R1 - R0, "frames, film frames %d-%d" % (R0, R1 - 1))

# ----------------------------------------------------------------------------------------------------------------- sound
SR = 48000
def _load(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
def _peak_at(a):                                   # seconds of the loudest 10 ms
    w = SR // 100; e = np.abs(a).max(1)[: len(a) // w * w].reshape(-1, w).max(1); return (int(e.argmax()) + 0.5) * w / SR
REQUIRED_KINDS = ("bed", "hit", "rise", "wind", "landing")
def sfx(spec_path):
    """The effects stem of the opening: every cue's own measured PEAK sits on its film time. Levels are peak dBFS against a film at -14 LUFS."""
    import soundfile as sf
    sp, P = load_spec(spec_path); S = sp["sfx"]; n = int(S["stem_seconds"] * SR); fx = np.zeros((n, 2), np.float32); rows = []
    for c in S["cues"]:
        f = P(os.path.join(S["dir"], c["file"])); assert os.path.exists(f), "effect file missing: " + f
        assert c.get("source") and not c["source"].lower().startswith(("synth", "ref:")), "synthesized sounds are not allowed: %r" % c
        a = _load(f)
        if c["kind"] == "bed":
            a = a[int(c.get("skip", 0) * SR): int((c.get("skip", 0) + c["to"] - c["t"]) * SR)]; tt = np.arange(len(a)) / SR; L = len(a) / SR
            a *= (np.clip(tt / c.get("fade_in", 0.4), 0, 1) * np.clip((L - tt) / c.get("fade_out", 1.4), 0, 1))[:, None]; i0 = int(c["t"] * SR)
        else:
            i0 = int(round((c["t"] - _peak_at(a)) * SR)); s = max(0, -i0); i0 = max(0, i0); a = a[s:]
            if c.get("tail"):                       # keep the hit, cut its long tail short so it does not sit on the next words
                k = int((_peak_at(a) + c["tail"]) * SR); a = a[:k]
            fade = min(len(a), int(c.get("tail_fade", 0.25) * SR)); a[-fade:] *= np.linspace(1, 0, fade)[:, None]
        a = a[: n - i0] * (10 ** (c["db"] / 20) / np.abs(a).max()); fx[i0: i0 + len(a)] += a
        rows.append(dict(c, starts=round(i0 / SR, 2), ends=round((i0 + len(a)) / SR, 2)))
    t = np.arange(n) / SR; fx *= np.clip((S["stem_seconds"] - t) / 1.0, 0, 1)[:, None]
    out = P(S["stem"]); os.makedirs(os.path.dirname(out), exist_ok=True); sf.write(out, fx, SR)
    json.dump(rows, open(os.path.splitext(out)[0] + ".cues.json", "w"), indent=1)
    for r in rows: print("%6.2f s  %-8s %4d dB  %s" % (r["t"], r["kind"], r["db"], r["file"]))
    print("effects stem:", S["stem"], "(add it to the film's mix before the loudness step; do not touch the battle's locked mix)")

# ----------------------------------------------------------------------------------------------------------------- manifest
def manifest(spec_path):
    """What the film is made of, for tools/check_v9_lock.py: the joins and how each is made, the opening cues, the sound cue list, the desk shot's printed names."""
    sp, P = load_spec(spec_path); fps = sp["fps"]; S = sp["sfx"]; T = lambda f: round(f / fps, 4)
    m = {"lock": "V9 (STYLE_LOCK 2i)", "film": sp["film"], "fps": fps, "root": sp.get("root", "."),
         "title_landings": [w["t"] for w in sp["title"]["words"]],
         "joins": [{"name": "globe to map", "from": T(sp["dive1"]["start_f"]), "to": T(sp["dive1"]["end_f"]), "type": "dive", "block": "opening_v9.dive1"},
                   {"name": "our sheet view to the kit desk shot", "from": T(sp["move"]["start_f"]), "to": T(sp["move"]["end_f"]), "type": "move", "block": "opening_v9.move"},
                   {"name": "desk to battle", "from": T(sp["dive2"]["start_f"]), "to": sp["dive2"]["lands_t"], "type": "dive", "block": "opening_v9.dive2"}] + ([{"name": "battle back to the desk", "from": sp["rise"]["from_t"], "to": T(sp["rise"]["end_f"]), "type": "rise", "block": "opening_v9.rise"}] if sp.get("rise") else []) + sp.get("later_joins", []),
         "opening_cues": sp["opening_cues"], "word_times": sp["word_times"],
         "labels": sp.get("labels", []), "cards": sp.get("cards", []), "cuts": sp.get("cuts", []), "flags": sp.get("flags", {}),
         "sfx": {"stem": S["stem"], "voice_stem": S.get("voice_stem", ""), "cues": [{k: c[k] for k in ("kind", "t", "file", "source", "db", "tail") if k in c} | ({"to": c["to"]} if "to" in c else {}) for c in S["cues"]]},
         "desk_shot": sp["desk_shot"]}
    out = P(sp["manifest"]); json.dump(m, open(out, "w"), indent=1); print("manifest:", sp["manifest"])

if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("pictures", "sfx", "manifest"): sys.exit(__doc__)
    {"pictures": pictures, "sfx": sfx, "manifest": manifest}[sys.argv[1]](sys.argv[2])
