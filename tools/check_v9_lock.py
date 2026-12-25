#!/usr/bin/env python3
"""THE V9 LOCK GATE (STYLE_LOCK 2i; recipe research/look_lock_v9/LOCK.md).

    python3 tools/check_v9_lock.py FILM.mp4 [--manifest M.json]     # the finished film
    python3 tools/check_v9_lock.py M.json --plan                    # before assembly: the manifest and the effects stem only

Prints exactly "V9 LOCK OK" as its last line (exit 0) when the film follows the lock; otherwise every failure and "V9 LOCK BROKEN" (exit 1).
The manifest is written by tools/first_light/opening_v9/opening_v9.py manifest SPEC.json; by default it is looked for beside the film as
<film>.v9lock.json, then as v9_lock_manifest.json in the film's folder and the folder above it.
Safe on a long film: the whole-film light check reads the picture as a stream, never the whole film at once (it once took 9.5 GB on 23 min).

What it checks, and which V8 flaw each would have caught:
 A  SOUND ON THE OPENING (V8: voice and music only). The cue list of the first 20 s holds a bed under the globe, a hit on every title
    landing, a rise into the dive, wind inside every dive and a landing after it; no synthesized source; the effects stem has energy at
    every cue; and the finished film's audio really carries the stem (correlation at every cue).
 B  GLOBE TO MAP IS THE DIVE (V8: a bloom to white). The manifest makes that join with the dive block; no join between a kit shot and our
    own shot is a dissolve, a fade or a cut between two framings (V8: a dissolve between two desk framings); and the frames of every
    join, and of the whole opening, hold no near-white frame (a flat bright frame: mean luma >= 175 with spread <= 25, or mean >= 200).
 C  ON THE WORD. Every opening cue lands inside its spoken words (not before the first one, less one frame), and the picture changes there.
 D  NO PLACE NAME CUT BY THE FRAME EDGE in the desk shot (V8: "Charlotte"): every name printed on the sheet is either wholly inside the
    frame or wholly outside it, on the first and the last frame of the desk shot (from the shot's own sheet mesh, --dump-uv).
 E  LOUDNESS -14 LUFS +/- 1 (finished film).
 F  NO ONE-FRAME POP in or just after a join (a frame-difference spike: one step at least 4x both its neighbours; the first V9 draft
    snapped from the dive into the battle at 19.30 s). A GHOST / double exposure inside a join (that draft's desk join and rise) is NOT
    measured here: a mix of two pictures could not be told from ordinary camera motion in the numbers (tried: best linear mix of the
    frames 3 before and after; the residual was the same in a ghosted join and in a clean dive). It is caught by rule B (a join must be
    declared as a move) and by eye on the proof sheet's join frames.
 G  FIRST VISIBLE FRAME: a cue that carries a "roi" (a card on a still picture) must not show there before its words (C2 only checks the
    declared time; the draft's cards ended their fade on the word and were readable 2-5 frames early).
 H  LABELS READ AS WRITTEN: every label in the manifest ("labels": text, time, box) is read back from the film by OCR (tesseract) and must
    match its source string (the draft's raised lettering read BIGGER8TAFF'8).
 A11 (with A) EFFECTS UNDER THE VOICE: in the speech band (300-4000 Hz) the effects stem is at least 6 dB under the voice on every spoken
    word of the opening (needs sfx.voice_stem: the voice alone at its level in the mix).
 A12 VOICE NOT DOUBLED: in every 0.1 s where the voice is loud, the film's level stays within about 3 dB of its usual level (180-900 Hz and 400-700 Hz) against
    the voice stem (round 2: two mixes crossfaded with the voice in both, 1 ms apart, hollowed the voice at 19.1-19.5 s).
 F2 NO ONE-FRAME LIGHT STEP anywhere in the film outside the manifest's "cuts" (round 2: two battle scenes with different vignettes met on
    a cut at 60.40 s; a cloud layer moving at half frame rate).
 J  FLAG PICTURES: the md5 of every flag file the film draws (manifest: file + side, and the film's year) is on the allowed list beside
    LOCK.md (research/look_lock_v9/allowed_flags.json) for that side and year (round 2: the
    kit slot us_flag_13star.png held a 37-star flag under a 1780 banner).
 K  THE BED NEVER DROPS OUT: no 0.3 s under -45 dBFS between 1 s and 2 s before the end (round 2: no music under the battle).
 I  ONE COLOUR MATRIX: the film is tagged bt709 (round 2: pieces written bt601 next to bt709 renders showed as a colour step at 7.2 s).
"""
import sys, os, json, re, subprocess
import numpy as np
os.environ.setdefault("OMP_THREAD_LIMIT", "1")      # tesseract with many threads crawls beside a render

SR = 48000; FAILS = []; NOTES = []; NOTE_OF = {}
def fail(code, msg): FAILS.append("%s  %s" % (code, msg))
def note(msg, group): NOTES.append(msg); NOTE_OF[msg] = group      # a group's "ok" line is shown only if that group has no failure
class Short(Exception): pass      # the film has no picture at a time the manifest names (it ends before it): reported as M3, never a traceback

def audio(path, t0=0.0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(t0)] + (["-t", str(dur)] if dur else []) + ["-i", path, "-vn", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)
def luma_cmd(path, t0, t1): return ["ffmpeg", "-v", "error", "-ss", "%.4f" % max(0, t0), "-t", "%.4f" % (t1 - max(0, t0)), "-i", path, "-vf", "scale=320:180,format=gray", "-f", "rawvideo", "-"]
def luma_frames(path, t0, t1, fps):
    """every frame in [t0, t1) at 320x180, with the mean and spread of its luma. Holds all of them in memory: short spans only (a few seconds)"""
    r = subprocess.run(luma_cmd(path, t0, t1), capture_output=True, check=True).stdout
    a = np.frombuffer(r, np.uint8); n = len(a) // (320 * 180)
    if not n: raise Short(max(0, t0))
    a = a[: n * 320 * 180].reshape(n, -1).astype(np.float32)
    return a, a.mean(1), a.std(1)
def luma_levels(path, t0, t1):
    """only the mean and spread of the luma of every frame in [t0, t1): the same numbers as luma_frames, read 64 frames at a time (any length)"""
    N = 320 * 180; mean, std = [], []; cmd = luma_cmd(path, t0, t1); p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(64 * N); n = len(b) // N
        if n: a = np.frombuffer(b, np.uint8, n * N).reshape(n, N).astype(np.float32); mean.append(a.mean(1)); std.append(a.std(1))
        if len(b) < 64 * N: break
    if p.wait(): raise subprocess.CalledProcessError(p.returncode, cmd)
    return (np.concatenate(mean), np.concatenate(std)) if mean else (np.zeros(0, np.float32),) * 2
def near_white(mean, std): return (mean >= 175 and std <= 25) or mean >= 200

def check_sound(m, base, film):
    S = m.get("sfx") or {}; cues = [c for c in S.get("cues", []) if c["t"] < 20.0]; joins = m.get("joins", [])
    if not cues: fail("A1", "SILENT OPENING: the film has no sound-effect cue list for its first 20 s (voice and music only)"); return
    kinds = lambda k: [c for c in cues if c["kind"] == k]
    if not any(c["t"] <= 0.5 and c.get("to", 0) >= m["title_landings"][-1] for c in kinds("bed")): fail("A2", "no low bed under the globe (from the first frame past the last title landing)")
    for t in m["title_landings"]:
        if not any(abs(c["t"] - t) <= 0.05 for c in kinds("hit")): fail("A3", "no hit on the title landing at %.2f s" % t)
    dives = [j for j in joins if j["type"] == "dive" and j["from"] < 20.0]
    for j in dives:
        if not any(j["from"] <= c["t"] <= j["to"] for c in kinds("wind")): fail("A4", "no wind inside the dive %.2f-%.2f s (%s)" % (j["from"], j["to"], j["name"]))
        if not any(j["from"] <= c["t"] <= j["to"] + 0.3 for c in kinds("landing")): fail("A5", "no landing sound at the end of the dive %.2f-%.2f s (%s)" % (j["from"], j["to"], j["name"]))
    if dives and not any(dives[0]["from"] - 1.0 <= c["t"] <= dives[0]["to"] for c in kinds("rise")): fail("A6", "no rise into the globe-to-map dive")
    for c in cues:
        src = (c.get("source") or "").lower()
        if not src or src.startswith(("synth", "ref:")) or (c.get("file") or "").startswith("ref:"): fail("A7", "cue %s at %.2f s has no recorded source (synthesized sounds are not allowed): %r" % (c["kind"], c["t"], c.get("source")))
    stem_path = os.path.join(base, S.get("stem", ""))
    if not S.get("stem") or not os.path.exists(stem_path): fail("A8", "the effects stem of the opening is missing (%s)" % S.get("stem")); return
    stem = audio(stem_path); weak = []; absent = []
    win = lambda a, t, c: a[max(0, int((t - 0.15) * SR)): int((t + (0.6 if c["kind"] != "landing" else 0.25)) * SR)]
    mix = audio(film, 0, 21.0) if film else None
    for c in cues:
        t = c["t"] + (1.0 if c["kind"] == "bed" else 0.0); s = win(stem, t, c)
        db = 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9) if len(s) else -120
        if db < (-52 if c["kind"] == "bed" else -42): weak.append("%s %.2f s (%.0f dB)" % (c["kind"], c["t"], db))
        if mix is not None and c["kind"] != "bed" and len(s):
            best = 0.0
            for lag in range(-int(0.03 * SR), int(0.03 * SR) + 1, 48):
                i0 = max(0, int((t - 0.15) * SR)) + lag; x = mix[max(0, i0): max(0, i0) + len(s)]
                if len(x) == len(s): best = max(best, float(np.dot(x, s) / (np.linalg.norm(x) * np.linalg.norm(s) + 1e-9)))
            if best < 0.12: absent.append("%s %.2f s (corr %.2f)" % (c["kind"], c["t"], best))
    if weak: fail("A9", "the effects stem is silent at: " + ", ".join(weak))
    if absent: fail("A10", "the film's audio does not carry these effects (stem not in the mix, or buried): " + ", ".join(absent))
    note("sound: %d cues in the first 20 s (%s); stem has energy at every cue%s" % (len(cues), ", ".join("%s x%d" % (k, len(kinds(k))) for k in ("bed", "hit", "rise", "wind", "landing")), "; all found in the film's audio" if film and not absent else ""), "A")

def check_joins(m, film):
    joins = m.get("joins", []); fps = m["fps"]
    g = [j for j in joins if j["from"] >= m["title_landings"][-1] - 0.5 and j["from"] < 20.0]
    first = min(joins, key=lambda j: j["from"]) if joins else None
    if not first or first["type"] != "dive" or not str(first.get("block", "")).startswith("opening_v9.dive"):
        fail("B1", "GLOBE TO MAP IS NOT THE DIVE: the first join is %r made with %r (must be type 'dive', block opening_v9.dive1)" % ((first or {}).get("type"), (first or {}).get("block")))
    for j in joins:
        if j["type"] not in ("dive", "move", "rise", "push"): fail("B2", "join '%s' at %.2f s is a %s: every join between a kit shot and our own shot must be a move (dive, move, rise or push), not a %s" % (j["name"], j["from"], j["type"], j["type"]))
    if not film: return
    spans = [(0.0, 20.0, "the opening")] + [(j["from"] - 0.3, j["to"] + 0.3, "join '%s'" % j["name"]) for j in joins if j["from"] >= 20.0]
    for t0, t1, name in spans:
        mean, std = luma_levels(film, t0, t1); bad = [i for i in range(len(mean)) if near_white(mean[i], std[i])]
        if bad:
            runs = []; s = bad[0]; p = bad[0]
            for i in bad[1:] + [None]:
                if i is None or i != p + 1: runs.append((s, p)); s = i
                p = i
            fail("B3", "WHITE FLASH in %s: %d near-white frames at %s" % (name, len(bad), ", ".join("%.2f-%.2f s" % (max(0, t0) + a / fps, max(0, t0) + (b + 1) / fps) for a, b in runs)))
    note("joins: %s; no near-white frame in the opening or in any join" % ", ".join("%s %.2f s" % (j["type"], j["from"]) for j in joins), "B")

def check_words(m, film):
    fps = m["fps"]; cues = m.get("opening_cues", [])
    if len(cues) < len(m["title_landings"]) + 1: fail("C1", "the opening cue list is incomplete (%d cues; every title word and the first landing on the map are needed)" % len(cues))
    for c in cues:
        if c["t"] < c["word_start"] - 1.0 / fps - 1e-6: fail("C2", "'%s' lands %.0f frames BEFORE its words \"%s\" (%.2f s; the words start %.2f s)" % (c["id"], (c["word_start"] - c["t"]) * fps, c["words"], c["t"], c["word_start"]))
        elif c["t"] > c["word_end"]: fail("C2", "'%s' lands after its words \"%s\" are over (%.2f s; they end %.2f s)" % (c["id"], c["words"], c["t"], c["word_end"]))
        if abs(c["frame"] - int(np.floor(round(c["t"] * fps, 6)))) > 1: fail("C3", "'%s': frame %d is not the frame of %.2f s" % (c["id"], c["frame"], c["t"]))
        if film:
            a, _, _ = luma_frames(film, (c["frame"] - 6) / fps, (c["frame"] + 5) / fps, fps)
            if len(a) >= 10 and float(np.abs(a[-1] - a[0]).mean()) < 0.25: fail("C4", "'%s': nothing changes in the picture around frame %d" % (c["id"], c["frame"]))
    note("on the word: %d opening cues, each inside its spoken words" % len(cues), "C")

def check_names(m, base):
    D = m.get("desk_shot")
    if not D: fail("D1", "the manifest has no desk shot (the home view is our map on the kit's 3D desk)"); return
    p = os.path.join(base, D["uv_dump"])
    if not os.path.exists(p): fail("D2", "cannot check the printed names: the desk shot's sheet dump is missing (%s; km_shot.py --check --dump-uv)" % D["uv_dump"]); return
    import cv2
    dump = json.load(open(p)); cw, ch = D["print_canvas"]; ox, oy = D["print_offset"]; W, H = D.get("size", [1920, 1080]); cut = []
    for key in sorted(dump, key=int):
        P = np.float32(dump[key]); Hm, _ = cv2.findHomography(np.float32([[u * cw + ox, (1 - v) * ch + oy] for u, v, _, _ in P]), P[:, 2:4], cv2.RANSAC, 2.0)
        for nm in D["printed_names"]:
            x0, y0, x1, y1 = nm["box"]; q = cv2.perspectiveTransform(np.float32([[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]]), Hm)[0]
            inside = [(0 <= x <= W and 0 <= y <= H) for x, y in q]
            if any(inside) and not all(inside): cut.append("\"%s\" on desk-shot frame %s" % (nm["name"], key))
            elif not any(inside) and (q[:, 0].min() < W and q[:, 0].max() > 0 and q[:, 1].min() < H and q[:, 1].max() > 0): cut.append("\"%s\" on desk-shot frame %s" % (nm["name"], key))
    if cut: fail("D3", "PLACE NAME CUT BY THE FRAME EDGE in the desk shot: " + "; ".join(cut))
    else: note("desk shot: %d printed names, none cut by the frame edge on its first or last frame" % len(D["printed_names"]), "D")

def gray_frames(path, t0, t1):
    a, _, _ = luma_frames(path, t0, t1, 30); return a

def check_clean_joins(m, film):
    fps = m["fps"]; pops = []
    for j in m.get("joins", []):
        t0 = max(0, j["from"] - 0.3); a = gray_frames(film, t0, j["to"] + 0.6)
        if len(a) < 8: continue
        d = np.abs(a[1:] - a[:-1]).mean(1)
        for i in range(1, len(d) - 1):
            if d[i] >= 8 and d[i] >= 4 * max(d[i - 1], d[i + 1], 0.5): pops.append("%.2f s in '%s' (step %.0f against %.0f before and %.0f after)" % (t0 + (i + 1) / fps, j["name"], d[i], d[i - 1], d[i + 1]))
    if pops: fail("F1", "ONE-FRAME POP at a join: " + "; ".join(pops))
    else: note("no one-frame pop in or just after any join", "F")

def check_first_visible(m, film):
    fps = m["fps"]; n = 0
    for c in m.get("opening_cues", []) + m.get("cards", []):
        if "roi" not in c: continue
        n += 1; x0, y0, x1, y1 = [int(v / 6) for v in c["roi"]]; fw = int(round(c["word_start"] * fps)); f0 = fw - 14
        a = gray_frames(film, f0 / fps, (fw + 6) / fps).reshape(-1, 180, 320)[:, y0:y1, x0:x1]
        if len(a) < 16: continue
        d = np.abs(a - a[0]).mean((1, 2)); base = max(1.5, 3 * float(d[1:5].max())); vis = next((i for i in range(len(d)) if d[i] > base), None)
        if vis is not None and f0 + vis < fw - 1: fail("G1", "'%s' is visible at frame %d, %d frames BEFORE its words \"%s\" (frame %d)" % (c["id"], f0 + vis, fw - (f0 + vis), c["words"], fw))
    if n: note("first visible frame: %d cards checked in the picture, none before its words" % n, "G")

def check_labels(m, film):
    L = m.get("labels", [])
    if not L: return
    import shutil, difflib, tempfile
    if not shutil.which("tesseract"): fail("H0", "cannot read the labels back: tesseract is not installed (apt-get install -y tesseract-ocr)"); return
    norm = lambda s: re.sub(r"[^A-Z0-9]", "", s.upper()); bad = []
    h = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=height", "-of", "csv=p=0", film], capture_output=True, text=True).stdout.strip().strip(",")
    big = "" if h == "1080" else "scale=1920:1080:flags=lanczos,"      # the label boxes are in 1920x1080 px: a smaller working cut is enlarged first
    for lb in L:
        x0, y0, x1, y1 = lb["roi"]; best = (0.0, "")
        with tempfile.TemporaryDirectory() as td:
            for k, vf in enumerate(("scale=iw*3:ih*3:flags=lanczos,format=gray", "scale=iw*3:ih*3:flags=lanczos,format=gray,negate", "scale=iw*3:ih*3:flags=lanczos,format=gray,eq=contrast=2.2",
                                  r"scale=iw*3:ih*3:flags=lanczos,format=gray,lutyuv=y='if(gt(val\,170)\,0\,255)'", r"scale=iw*3:ih*3:flags=lanczos,format=gray,lutyuv=y='if(gt(val\,150)\,0\,255)'")):  # the last two: pale raised lettering cut out by brightness
                png = os.path.join(td, "l%d.png" % k)
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(lb["t"]), "-i", film, "-frames:v", "1", "-vf", big + "crop=%d:%d:%d:%d,%s" % (x1 - x0, y1 - y0, x0, y0, vf), png], check=True)
                for psm in ("7", "6"):
                    txt = subprocess.run(["tesseract", png, "-", "--psm", psm], capture_output=True, text=True).stdout
                    r = difflib.SequenceMatcher(None, norm(lb["text"]), norm(txt)).ratio()
                    if r > best[0]: best = (r, " ".join(txt.split()))
        if norm(best[1]) != norm(lb["text"]): bad.append("\"%s\" at %.1f s reads \"%s\"" % (lb["text"], lb["t"], best[1]))
    if bad: fail("H1", "LABEL DOES NOT READ AS WRITTEN: " + "; ".join(bad))
    else: note("labels: %d read back from the film exactly as written" % len(L), "H")

def check_voice(m, base):
    S = m.get("sfx") or {}; vp = S.get("voice_stem")
    if not S.get("cues"): return
    if not vp or not os.path.exists(os.path.join(base, vp)) or not os.path.exists(os.path.join(base, S.get("stem", ""))): fail("A11", "cannot compare the effects with the voice: sfx.voice_stem (the voice alone at its level in the mix) is missing"); return
    band = ["-af", "highpass=f=300,lowpass=f=4000"]
    def band_audio(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-t", "21", "-i", p] + band + ["-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float32)
    v = band_audio(os.path.join(base, vp)); s = band_audio(os.path.join(base, S["stem"])); W = json.load(open(os.path.join(base, m["word_times"]))); close = []
    for w in [w for p in W["paragraphs"] for w in p["words"]]:
        if w["start"] >= 20.0: break
        a, b = int(w["start"] * SR), int(max(w["end"], w["start"] + 0.08) * SR)
        if b > len(v) or b > len(s): continue
        rv = 20 * np.log10(np.sqrt((v[a:b] ** 2).mean()) + 1e-9); rs = 20 * np.log10(np.sqrt((s[a:b] ** 2).mean()) + 1e-9)
        if rv > -60 and rs > rv - 6: close.append("\"%s\" %.2f s (%.1f dB under)" % (w["w"], w["start"], rv - rs))
    if close: fail("A11", "EFFECTS TOO CLOSE TO THE VOICE (less than 6 dB under it, speech band): " + ", ".join(close))
    else: note("effects stay at least 6 dB under the voice on every word of the opening (speech band)", "A")

def check_steps(m, film):
    """F2: a one-frame jump of the whole picture's brightness anywhere in the film that is not a listed cut (manifest "cuts": [seconds])"""
    fps = m["fps"]; mean, _ = luma_levels(film, 0, 1e6); d = np.diff(mean); cuts = m.get("cuts", []); bad = []
    for i in range(2, len(d) - 2):
        t = (i + 1) / fps
        if any(j["from"] - 0.1 <= t <= j["to"] + 0.1 for j in m.get("joins", [])): continue      # inside a join things do leave the frame in one step; F1, F3 and B look there
        if abs(d[i]) >= 5 and max(abs(d[i - 1]), abs(d[i + 1])) < 1.2 and not any(abs(t - c) <= 2.5 / fps for c in cuts): bad.append("%.2f s (%+.1f levels in one frame)" % (t, d[i]))
    # F3: a layer moving at half the frame rate inside a join (a cloud stepping every second frame under a camera that moves every frame)
    for j in m.get("joins", []):
        a = gray_frames(film, j["from"], j["to"]); dd = np.abs(a[1:] - a[:-1]).mean(1) if len(a) > 8 else []; run = 0
        for i in range(len(dd) - 1):
            hi, lo = max(dd[i], dd[i + 1]), min(dd[i], dd[i + 1]); alt = hi >= 1.6 * max(lo, 0.5) and (i == 0 or (dd[i] > dd[i + 1]) != (dd[i - 1] > dd[i]))
            run = run + 1 if alt else 0
            if run >= 7: bad.append("%.2f s in '%s' (the picture changes strongly only every second frame)" % (j["from"] + i / fps, j["name"])); break
    if bad: fail("F2", "ONE-FRAME LIGHT STEP outside the listed cuts, or a layer at half frame rate in a join: " + "; ".join(bad))
    else: note("no one-frame light step outside the %d listed cut(s)" % len(cuts), "F")

def check_colour(film):
    """I1: one colour matrix. The finished film must be tagged bt709; pieces written with another matrix show as a colour step at a join"""
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=color_space", "-of", "csv=p=0", film], capture_output=True, text=True).stdout.strip()
    if r != "bt709": fail("I1", "COLOUR MATRIX NOT STATED: the film's video is tagged '%s' (must be bt709: convert every bt601 clip and tag the output)" % (r or "unknown"))
    else: note("colour: the film is tagged bt709", "I")

def check_doubled_voice(m, base, film):
    """A12: the voice must not be doubled (two mixes crossfaded with the voice in both, a few samples apart, hollow it out). In every 0.1 s
    window where the voice is loud, the film's level must not fall under its usual level against the voice stem by more than 3.2 dB in
    180-900 Hz (copies about 2 ms apart, round 3) or 2.8 dB in 400-700 Hz (copies about 1 ms apart, round 2)."""
    S = m.get("sfx") or {}; vp = S.get("voice_stem")
    if not vp or not os.path.exists(os.path.join(base, vp)): return
    def band(p, lo, hi): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vn", "-af", "highpass=f=%d,lowpass=f=%d" % (lo, hi), "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float32)
    bad = {}
    for lo, hi, lim in ((180, 900, -3.2), (400, 700, -2.8)):
        v, f = band(os.path.join(base, vp), lo, hi), band(film, lo, hi); n = min(len(v), len(f)); w = int(0.1 * SR); k = n // w
        ev = np.sqrt((v[: k * w].reshape(k, w) ** 2).mean(1) + 1e-12); ef = np.sqrt((f[: k * w].reshape(k, w) ** 2).mean(1) + 1e-12)
        loud = ev > 0.5 * np.percentile(ev, 90)
        if loud.sum() < 20: return
        r = 20 * np.log10(ef / ev); med = float(np.median(r[loud]))
        for i in range(k):
            if loud[i] and r[i] - med < lim: bad[i] = min(bad.get(i, 0), float(r[i] - med))
    if bad: fail("A12", "VOICE HOLLOWED OUT (two copies of the voice a few samples apart?): " + "; ".join("%.1f s (%.1f dB)" % (i * 0.1, bad[i]) for i in sorted(bad)[:8]))
    else: note("voice: not doubled or hollowed out anywhere (against the voice stem, 180-900 Hz and 400-700 Hz)", "A")

def check_flags(m, base):
    """J: every flag file the film draws (manifest "flags": {"year": Y, "drawn": [{"file", "side"}]}) must be a picture on the allowed list
    kept beside LOCK.md (research/look_lock_v9/allowed_flags.json: md5 -> what it is, which side, which years), for that side and year.
    A kit flag file is a SLOT NAME, not its content (us_flag_13star.png held a 37-star flag). This cannot prove a flag is right; it catches
    a slot holding another picture."""
    F = m.get("flags")
    if not F or not F.get("drawn"): fail("J0", "NO FLAG LIST: the manifest does not list the flag files the film draws, each with its side, and the film's year (\"flags\")"); return
    import hashlib; lp = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "research", "look_lock_v9", "allowed_flags.json")
    if not os.path.exists(lp): fail("J0", "the allowed flag list research/look_lock_v9/allowed_flags.json is missing"); return
    A = json.load(open(lp))["flags"]; yr = F.get("year"); bad = []
    for d in F["drawn"]:
        f, side = (d["file"], d.get("side")) if isinstance(d, dict) else (d, None); q = os.path.join(base, f)
        if not os.path.exists(q): bad.append("%s is missing" % f); continue
        h = hashlib.md5(open(q, "rb").read()).hexdigest(); a = A.get(h)
        if a is None: bad.append("%s (md5 %s) is not a picture on the allowed list" % (f, h))
        elif side not in a["sides"]: bad.append("%s is '%s', drawn for side '%s'" % (f, a["what"], side))
        elif yr is not None and not (a["years"][0] <= yr <= a["years"][1]): bad.append("%s is '%s' (%d-%d), drawn in a film of %s" % (f, a["what"], a["years"][0], a["years"][1], yr))
    if bad: fail("J1", "WRONG FLAG PICTURE (film of %s): " % yr + "; ".join(bad[:6]) + ("; and %d more" % (len(bad) - 6) if len(bad) > 6 else ""))
    else: note("flags: %d drawn flag files, each an allowed picture for its side in %s" % (len(F["drawn"]), yr), "J")

def check_bed(film):
    """K: the bed never drops out. No stretch of 0.3 s or more under -45 dBFS (20 ms level) between 1 s and 2 s before the end
    (round 2: no music under the battle, five gaps down to -59 dBFS)."""
    a = audio(film); w = SR // 50; k = len(a) // w; e = 20 * np.log10(np.sqrt((a[: k * w].reshape(k, w) ** 2).mean(1)) + 1e-9); gaps = []; i = 50
    while i < k - 100:
        if e[i] < -45:
            j = i
            while j < k - 100 and e[j] < -45: j += 1
            if j - i >= 15: gaps.append("%.2f-%.2f s (down to %.0f dBFS)" % (i / 50, j / 50, e[i:j].min()))
            i = j
        else: i += 1
    if gaps: fail("K1", "THE BED DROPS OUT (near silence under -45 dBFS): " + "; ".join(gaps[:8]))
    else: note("bed: no gap of 0.3 s or more under -45 dBFS anywhere in the film", "K")

def check_loudness(film):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", film, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
    if abs(I + 14.0) > 1.0: fail("E1", "loudness %.1f LUFS (must be -14 +/- 1)" % I)
    else: note("loudness %.1f LUFS" % I, "E")

def unfilled(m):
    """M2: a manifest written from a spec nobody has filled in yet (tools/new_film.sh makes one with empty lists). Without the title landings rules A and B cannot even be asked"""
    if m.get("title_landings"): return False
    also = [k for k, v in (("opening_cues", m.get("opening_cues")), ("sfx.cues", (m.get("sfx") or {}).get("cues")), ("flags.drawn", (m.get("flags") or {}).get("drawn")), ("desk_shot.printed_names", (m.get("desk_shot") or {}).get("printed_names"))) if not v]
    fail("M2", "THE SPEC IS NOT FILLED IN: title_landings is empty (the title words and the times they land: \"title\": {\"words\": [...]} in the film's v9_spec.json)%s. Fill in the spec, write the manifest again (tools/first_light/opening_v9/opening_v9.py manifest SPEC.json), then run this again" % ("; also empty: " + ", ".join(also) if also else ""))
    return True

def short_film(m, film, t):
    """M3: the film ends before a time its manifest names (a join, a cue, a card)"""
    try: dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", film], capture_output=True, text=True).stdout.strip().strip(","))
    except ValueError: dur = t
    late = ["join '%s' %.2f-%.2f s" % (j["name"], j["from"], j["to"]) for j in m.get("joins", []) if j["to"] > dur] + ["cue '%s' %.2f s" % (c["id"], c["t"]) for c in m.get("opening_cues", []) + m.get("cards", []) if c["t"] > dur] + ["label \"%s\" %.2f s" % (l["text"], l["t"]) for l in m.get("labels", []) if l["t"] > dur]
    fail("M3", "THE FILM IS SHORTER THAN ITS MANIFEST: %s is %.2f s long and has no picture at %.2f s; past its end the manifest names %s (is this the whole film, and is this its manifest? Only the manifest and the stem were checked)" % (os.path.basename(film), dur, t, "; ".join(late) or "nothing else"))

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]; plan = "--plan" in sys.argv
    if len(args) < 1: sys.exit(__doc__)
    target = args[0]; mpath = None
    if "--manifest" in sys.argv: mpath = sys.argv[sys.argv.index("--manifest") + 1]; args = [a for a in args if a != mpath]; target = args[0]
    if target.endswith(".json"): mpath, film = target, None
    else:
        film = target; d = os.path.dirname(os.path.abspath(film))
        for c in ([mpath] if mpath else []) + [os.path.splitext(film)[0] + ".v9lock.json", os.path.join(d, "v9_lock_manifest.json"), os.path.join(d, "..", "v9_lock_manifest.json")]:
            if c and os.path.exists(c): mpath = c; break
        else: mpath = None
    print("V9 LOCK CHECK  film: %s  manifest: %s%s" % (film or "(plan only)", mpath or "NONE", "  [plan]" if plan else ""))
    if not mpath or not os.path.exists(mpath):
        fail("M0", "no V9 lock manifest for this film: it was not built with tools/first_light/opening_v9 (the opening block writes it)")
    else:
        m = json.load(open(mpath)); base = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(mpath)), m.get("root_from_manifest", ".")))
        if film is None and not plan:
            film = os.path.join(base, m["film"])
            if not os.path.exists(film): fail("M1", "the film %s does not exist (use --plan to check the manifest and the stem before assembly)" % m["film"]); film = None
        if film is not None and not os.path.exists(film): fail("M1", "no such film: " + film); film = None
        def checks(film):
            check_sound(m, base, film); check_joins(m, film); check_words(m, film); check_names(m, base)
            check_voice(m, base); check_flags(m, base)
            if film: check_clean_joins(m, film); check_first_visible(m, film); check_labels(m, film); check_steps(m, film); check_colour(film); check_doubled_voice(m, base, film); check_bed(film); check_loudness(film)
        if not unfilled(m):
            try: checks(film)
            except Short as e: del FAILS[:], NOTES[:]; short_film(m, film, e.args[0]); checks(None)      # start again without the film: every failure once
    bad = {f.split()[0][0] for f in FAILS}
    for n in NOTES:
        if NOTE_OF[n] not in bad: print("  ok    " + n)
    if FAILS:
        for f in FAILS: print("  FAIL  " + f)
        print("V9 LOCK BROKEN (%d)" % len(FAILS)); sys.exit(1)
    if plan: print("  (plan only: run again on the finished film)")
    print("V9 LOCK OK")

if __name__ == "__main__": main()
