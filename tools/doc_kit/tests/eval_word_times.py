#!/usr/bin/env python3
"""Accuracy checks for word_times.py (python3 stdlib + ffmpeg).
  splice WORDS.json TRUTH.json                 every fragment start of make_splice_test.py against its exact start; also the OLD estimate (B.at)
  real   WORDS.json VOICE.wav [N=10]           a real narration: (a) first word of every paragraph vs timing.json's paragraph start,
                                               (b) every sentence start vs the nearest end-of-silence (ffmpeg silencedetect -40 dB / 0.18 s,
                                                   the same measure kit/build_scene.py uses), (c) N evenly spread phrases listed one by one."""
import json, os, re, statistics as st, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from word_times import load, phrase_time, b_at

def summary(name, errs):
    a = sorted(abs(e) for e in errs)
    if not a: print(f"{name}: no data"); return
    q = lambda f: a[min(len(a) - 1, int(f * len(a)))]
    print(f"{name}: n={len(a)}  median |err| {st.median(a) * 1000:.0f} ms  mean {st.mean(a) * 1000:.0f} ms  p90 {q(0.9) * 1000:.0f} ms  max {a[-1] * 1000:.0f} ms  "
          f"within 50 ms {100 * sum(x <= 0.05 for x in a) / len(a):.0f}%  within 100 ms {100 * sum(x <= 0.1 for x in a) / len(a):.0f}%  within 250 ms {100 * sum(x <= 0.25 for x in a) / len(a):.0f}%")

def kit_anchors(W, wav):
    """The anchors kit/build_scene.py builds today: sentence starts ([.;:!?] + space) matched to the nearest end-of-silence within 1 s."""
    sil = subprocess.run(["ffmpeg", "-nostats", "-i", wav, "-af", "silencedetect=noise=-40dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", sil)]
    anch, used = [[0.0, 0.0]], set()
    for p in W["paragraphs"]:
        s0, s1, txt = p["start"], p["end"], p["text"]
        for mm in re.finditer(r"(?:^|[.;:!?]\s+)(\S)", txt):
            est = s0 + (s1 - s0) * mm.start(1) / len(txt)
            c = [(abs(e - est), k) for k, e in enumerate(ends) if abs(e - est) < 1.0 and k not in used]
            if c: d, k = min(c); used.add(k); anch.append([round(est, 3), round(ends[k] - 0.05, 3)])
    anch.sort(); return anch

def kit_at(A, e):
    """The kit's at(): the B.at estimate e corrected through the anchors (piecewise linear), as in kit/build_scene.py."""
    Z = A[-1]
    if e >= Z[0]: return Z[1] + (e - Z[0])
    i = 0
    while i < len(A) - 2 and e > A[i + 1][0]: i += 1
    a, b = A[i], A[i + 1]
    return a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]) if b[0] > a[0] else a[1] + (e - a[0])

def splice(wpath, tpath):
    W, T = load(wpath), json.load(open(tpath))
    A = kit_anchors(W, os.path.join(os.path.dirname(os.path.abspath(tpath)), "voice.wav"))
    rows, seen = [], {}
    for f in T:
        seen[(f["para"], f["text"])] = nth = seen.get((f["para"], f["text"]), -1) + 1     # a fragment text that occurs twice in a paragraph
        new = phrase_time(W, f["text"], f["para"], nth=nth); old = b_at(W, f["para"], f["text"], nth=nth)
        rows.append((f["join"], f["text"], f["start"], new, old, kit_at(A, old)))
    print(f"{'join':8s} {'truth':>7s} | {'NEW':>7s} {'err ms':>7s} | {'B.at':>7s} {'err ms':>7s} | {'kit at()':>8s} {'err ms':>7s} | phrase")
    for j, tx, tr, new, old, kat in rows:
        print(f"{j:8s} {tr:7.2f} | {new:7.2f} {(new - tr) * 1000:7.0f} | {old:7.2f} {(old - tr) * 1000:7.0f} | {kat:8.2f} {(kat - tr) * 1000:7.0f} | {tx}")
    for kind in ("mid", "comma", "sentence", "para"):
        if not any(r[0] == kind for r in rows): continue
        summary(f"NEW word_times, {kind:8s} joins            ", [r[3] - r[2] for r in rows if r[0] == kind])
        summary(f"TODAY kit at() (B.at + silence anchors), {kind:8s}", [r[5] - r[2] for r in rows if r[0] == kind])
    summary("NEW word_times, all fragments              ", [r[3] - r[2] for r in rows])
    summary("TODAY kit at() (B.at + silence anchors), all", [r[5] - r[2] for r in rows])
    summary("TODAY raw B.at / make_archive (char position), all", [r[4] - r[2] for r in rows])

def real(wpath, wav, n=10):
    """A real narration has no word labels, so the truth is taken from the audio in a way that does NOT use whisper: in a paragraph where the
    number of pauses (ffmpeg silencedetect, -40 dB, >= 0.10 s) equals the number of punctuation marks followed by a word, pause k belongs to
    punctuation k, and the word after it starts where that pause ends. Only such paragraphs are scored."""
    W = load(wpath)
    sil = subprocess.run(["ffmpeg", "-nostats", "-i", wav, "-af", "silencedetect=noise=-40dB:d=0.10", "-f", "null", "-"], capture_output=True, text=True).stderr
    S = [(float(a), float(b)) for a, b in zip(re.findall(r"silence_start: ([\d.]+)", sil), re.findall(r"silence_end: ([\d.]+)", sil))]
    A = kit_anchors(W, wav)
    rows, e_par, used_p = [], [], 0
    for p in W["paragraphs"]:
        ws = p["words"]
        if not ws: continue
        e_par.append(ws[0]["start"] - p["start"])
        inner = [(a, b) for a, b in S if a > p["start"] + 0.15 and b < p["end"] - 0.15]
        marks = [(m.start(2), m.group(1)) for m in re.finditer(r"([,.;:!?\u2014])[\"\u201d)]?\s+(\S)", p["text"])]
        if len(inner) != len(marks) or not marks: continue
        used_p += 1
        for (c0, mark), (a, b) in zip(marks, inner):
            w = next((x for x in ws if x["c0"] == c0), None)
            if not w: continue
            est = p["start"] + (p["end"] - p["start"]) * c0 / len(p["text"])
            k = ws.index(w)
            rows.append({"kind": "sentence" if mark in ".;:!?" else "comma", "truth": b, "new": w["start"], "bat": est, "kit": kit_at(A, est), "src": w["src"],
                         "para": p["key"], "phrase": " ".join(x["w"] for x in ws[k:k + 4])})
    print(f"paragraphs scored: {used_p} of {len(W['paragraphs'])} (pause count = punctuation count); {len(rows)} phrase starts with an independent truth")
    summary("(a) paragraph first word vs timing.json start         ", e_par)
    for kind, label in (("sentence", "after . ; : ! ?"), ("comma", "after , or dash")):
        R = [r for r in rows if r["kind"] == kind]
        summary(f"(b) {label}: NEW word_times                    ", [r["new"] - r["truth"] for r in R])
        summary(f"(b) {label}: TODAY kit at() (silence anchors)  ", [r["kit"] - r["truth"] for r in R])
        summary(f"(b) {label}: TODAY raw B.at (make_archive)     ", [r["bat"] - r["truth"] for r in R])
    print(f"(c) hand-check list: {n} phrase starts spread over the film (truth = end of the pause before the phrase):")
    print(f"    {'truth':>8s} | {'NEW':>8s} {'err ms':>7s} | {'kit at()':>8s} {'err ms':>7s} | {'B.at':>8s} {'err ms':>7s} | kind     para / phrase")
    for r in rows[:: max(1, len(rows) // n)][:n]:
        print(f"    {r['truth']:8.2f} | {r['new']:8.2f} {(r['new'] - r['truth']) * 1000:7.0f} | {r['kit']:8.2f} {(r['kit'] - r['truth']) * 1000:7.0f} | {r['bat']:8.2f} {(r['bat'] - r['truth']) * 1000:7.0f} | {r['kind']:8s} {r['para'][:22]} / {r['phrase']}")
    bad = [r for r in rows if abs(r["new"] - r["truth"]) > 0.15]
    if bad:
        print(f"    NEW misses over 150 ms ({len(bad)}):")
        for r in bad[:12]: print(f"      {r['truth']:8.2f} new {r['new']:8.2f} ({(r['new'] - r['truth']) * 1000:+.0f} ms) {r['kind']} {r['para'][:22]} / {r['phrase']}")

if __name__ == "__main__":
    if len(sys.argv) < 4: sys.exit(__doc__)
    splice(sys.argv[2], sys.argv[3]) if sys.argv[1] == "splice" else real(sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 10)
