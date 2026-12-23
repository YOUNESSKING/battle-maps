#!/usr/bin/env python3
"""doc_kit/qa_gates.py: REPORT-ONLY quality gates over a finished film or a rendered scene (python3 stdlib + ffmpeg / ffprobe).

  python3 tools/doc_kit/qa_gates.py FILM.mp4                                   freeze + black + silence table
  python3 tools/doc_kit/qa_gates.py FILM.mp4 --ref APPROVED.mp4 --ref-every 10 + SSIM of FILM against another cut at the same times
  python3 tools/doc_kit/qa_gates.py FILM.mp4 --ref-frames DIR                  + SSIM against a saved frame set (files NAME@SECONDS.png)
  python3 tools/doc_kit/qa_gates.py APPROVED.mp4 --grab DIR --ref-times 3,12.5,40    make such a frame set from an approved film
      --freeze-s 2.0     shortest frozen stretch reported (s)          --freeze-noise 0.001   frame-difference tolerance (ffmpeg freezedetect n)
      --black-s 0.10     shortest black stretch (s)                    --black-pix 0.10 / --black-ratio 0.98   (ffmpeg blackdetect pix_th / pic_th)
      --silence-s 1.5    shortest silence (s)                          --silence-db -50       silence level (dBFS)
      --ssim-min 0.95    SSIM under this is listed                     --ignore 0-9.5,771-790 stretches to leave out (known holds: title card, end screen)
      --json OUT.json    the table as data                             --fail-on freeze,black,silence,ssim   exit 1 if such a row exists (default: never)

What each gate is for: FREEZE = a stale or stuck segment (one of our r3 builds reused an old segment); BLACK = a missing layer, a failed fade
or a one-frame black flash (complements tools/dark_scan.py, which looks for dark panels); SILENCE = a dropped voice or music stretch;
SSIM = drift against an approved cut. It ADDS to research/look_lock_stylew/tools/check_look_lock.py and tools/check_sound_lock.py; it never
replaces them and never changes a file. Still maps and held cards freeze by design: read the table, tune --freeze-s / --ignore, do not restyle.
Exit code 0 unless --fail-on is given."""
import json, os, re, subprocess, sys

def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True, errors="replace")
    return p.returncode, p.stdout, p.stderr

def probe(path):
    rc, out, err = run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,r_frame_rate,width,height,nb_frames", "-of", "json", path])
    if rc: sys.exit(f"ffprobe cannot read {path}: {err.strip()[:200]}")
    d = json.loads(out); v = next((s for s in d["streams"] if s["codec_type"] == "video"), None); a = next((s for s in d["streams"] if s["codec_type"] == "audio"), None)
    fps = 30.0
    if v and v.get("r_frame_rate", "0/0") != "0/0": n, m = v["r_frame_rate"].split("/"); fps = float(n) / float(m or 1)
    return {"duration": float(d["format"].get("duration", 0)), "fps": fps, "video": bool(v), "audio": bool(a), "w": v.get("width") if v else 0, "h": v.get("height") if v else 0}

def tc(t): m, s = divmod(max(0.0, t), 60); return f"{int(m):02d}:{s:06.3f}"

def detect(path, info, o):
    rows = []
    cmd = ["ffmpeg", "-hide_banner", "-nostats", "-nostdin", "-i", path]
    if info["video"]:
        cmd += ["-map", "0:v:0", "-vf", f"scale=640:-2,freezedetect=n={o['freeze_noise']}:d={o['freeze_s']},blackdetect=d={o['black_s']}:pic_th={o['black_ratio']}:pix_th={o['black_pix']}"]
    if info["audio"]:
        cmd += ["-map", "0:a:0", "-af", f"silencedetect=noise={o['silence_db']}dB:d={o['silence_s']}"]
    cmd += ["-f", "null", "-"]
    rc, out, err = run(cmd)
    if rc: sys.exit(f"ffmpeg failed on {path}: {err.strip()[-300:]}")
    fs = None
    for line in err.splitlines():
        m = re.search(r"freezedetect\.freeze_start: ([\d.]+)", line)
        if m: fs = float(m.group(1))
        m = re.search(r"freezedetect\.freeze_end: ([\d.]+)", line)
        if m and fs is not None: rows.append({"kind": "freeze", "start": fs, "end": float(m.group(1))}); fs = None
        m = re.search(r"black_start:([\d.]+) black_end:([\d.]+)", line)
        if m: rows.append({"kind": "black", "start": float(m.group(1)), "end": float(m.group(2))})
        m = re.search(r"silence_end: ([\d.]+) \| silence_duration: ([\d.]+)", line)
        if m: e, d = float(m.group(1)), float(m.group(2)); rows.append({"kind": "silence", "start": e - d, "end": e})
    if fs is not None: rows.append({"kind": "freeze", "start": fs, "end": info["duration"], "note": "runs to the end of the file"})
    m = re.findall(r"silence_start: ([\d.]+)", err)
    if m and info["audio"] and (not rows or not any(r["kind"] == "silence" and abs(r["start"] - float(m[-1])) < 0.01 for r in rows)):
        rows.append({"kind": "silence", "start": float(m[-1]), "end": info["duration"], "note": "runs to the end of the file"})
    return rows

def ssim_pair(a, ta, b, tb=None):
    """SSIM (All) of frame at ta in a against frame at tb in b (b may be a still image: tb=None)."""
    cmd = ["ffmpeg", "-hide_banner", "-nostats", "-nostdin", "-ss", f"{ta:.3f}", "-i", a] + (["-ss", f"{tb:.3f}"] if tb is not None else []) + ["-i", b,
           "-frames:v", "1", "-lavfi", "[0:v]scale=960:540,format=yuv420p[x];[1:v]scale=960:540,format=yuv420p[y];[x][y]ssim", "-f", "null", "-"]
    rc, out, err = run(cmd); m = re.search(r"All:([\d.]+)", err)
    return float(m.group(1)) if m else None

def main(argv):
    if not argv or argv[0] in ("-h", "--help"): print(__doc__); return 0
    o = {"freeze_s": 2.0, "freeze_noise": 0.001, "black_s": 0.10, "black_pix": 0.10, "black_ratio": 0.98, "silence_s": 1.5, "silence_db": -50.0, "ssim_min": 0.95,
         "ref": None, "ref_every": None, "ref_times": None, "ref_frames": None, "grab": None, "ignore": None, "json": None, "fail_on": None}
    pos, i = [], 0
    while i < len(argv):
        k = argv[i][2:].replace("-", "_") if argv[i].startswith("--") else None
        if k in o: o[k] = type(o[k])(argv[i + 1]) if isinstance(o[k], float) else argv[i + 1]; i += 2
        else: pos.append(argv[i]); i += 1
    path = pos[0]; info = probe(path)
    times = [float(x) for x in o["ref_times"].split(",")] if o["ref_times"] else []
    if o["ref_every"]: step = float(o["ref_every"]); times += [round(step * k + step / 2, 3) for k in range(int(info["duration"] // step) + 1) if step * k + step / 2 < info["duration"] - 0.1]
    if o["grab"]:
        os.makedirs(o["grab"], exist_ok=True)
        for t in times:
            dst = os.path.join(o["grab"], f"{os.path.splitext(os.path.basename(path))[0]}@{t:g}.png")
            run(["ffmpeg", "-v", "error", "-nostdin", "-y", "-ss", f"{t:.3f}", "-i", path, "-frames:v", "1", dst]); print("saved", dst)
        return 0
    rows = detect(path, info, o)
    if o["ref"]:
        for t in times:
            s = ssim_pair(path, t, o["ref"], t)
            if s is None: rows.append({"kind": "ssim", "start": t, "end": t, "note": "could not compare (frame missing in one file)"})
            elif s < o["ssim_min"]: rows.append({"kind": "ssim", "start": t, "end": t, "note": f"SSIM {s:.4f} < {o['ssim_min']} vs {os.path.basename(o['ref'])}"})
        print(f"SSIM vs {o['ref']}: {len(times)} frames compared")
    if o["ref_frames"]:
        n = 0
        for f in sorted(os.listdir(o["ref_frames"])):
            m = re.search(r"@([\d.]+)\.(png|jpg|jpeg)$", f)
            if not m: continue
            t = float(m.group(1)); s = ssim_pair(path, t, os.path.join(o["ref_frames"], f)); n += 1
            if s is None: rows.append({"kind": "ssim", "start": t, "end": t, "note": f"could not compare with {f}"})
            elif s < o["ssim_min"]: rows.append({"kind": "ssim", "start": t, "end": t, "note": f"SSIM {s:.4f} < {o['ssim_min']} vs {f}"})
        print(f"SSIM vs frame set {o['ref_frames']}: {n} frames compared")
    ign = [tuple(float(x) for x in r.split("-")) for r in o["ignore"].split(",")] if o["ignore"] else []
    for r in rows:
        r["length"] = round(r["end"] - r["start"], 3); r["ignored"] = any(a <= r["start"] and r["end"] <= b for a, b in ign)
        if r["kind"] == "black" and r["length"] <= 1.5 / info["fps"]: r["note"] = (r.get("note", "") + " one-frame black flash").strip()
        if r["kind"] != "ssim" and r["end"] >= info["duration"] - 0.05 and "end of the file" not in r.get("note", ""): r["note"] = (r.get("note", "") + " touches the end of the file").strip()
        if r["kind"] != "ssim" and r["start"] <= 0.05: r["note"] = (r.get("note", "") + " starts at 0").strip()
    rows.sort(key=lambda r: (r["start"], r["kind"]))
    print(f"\nqa_gates (report only): {path}\n  {tc(info['duration'])} ({info['duration']:.2f} s), {info['w']}x{info['h']}, {info['fps']:g} fps, audio: {'yes' if info['audio'] else 'NO AUDIO STREAM (silence gate skipped)'}")
    print(f"  thresholds: freeze >= {o['freeze_s']} s (noise {o['freeze_noise']}), black >= {o['black_s']} s, silence >= {o['silence_s']} s under {o['silence_db']} dB\n")
    if not rows: print("  nothing suspicious found")
    else:
        print(f"  {'time':>10s}  {'to':>10s}  {'length':>8s}  {'frame':>7s}  {'kind':8s}  note")
        for r in rows:
            print(f"  {tc(r['start']):>10s}  {tc(r['end']):>10s}  {r['length']:7.2f}s  {int(round(r['start'] * info['fps'])):7d}  {r['kind']:8s}  {'(ignored) ' if r['ignored'] else ''}{r.get('note', '')}")
    live = [r for r in rows if not r["ignored"]]
    cnt = {k: sum(1 for r in live if r["kind"] == k) for k in ("freeze", "black", "silence", "ssim")}
    print(f"\n  summary: {cnt['freeze']} freeze, {cnt['black']} black, {cnt['silence']} silence, {cnt['ssim']} ssim" + (f" ({len(rows) - len(live)} ignored)" if len(rows) != len(live) else ""))
    if o["json"]: json.dump({"file": os.path.abspath(path), "info": info, "options": o, "rows": rows, "summary": cnt}, open(o["json"], "w"), indent=1)
    if o["fail_on"] and any(cnt.get(k) for k in o["fail_on"].split(",")): print("  FAIL (--fail-on " + o["fail_on"] + ")"); return 1
    return 0

if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
