"""Round-2 retime (critic B r1 #4/#8): replace paragraph c-2's audio with a shorter re-voice and insert GAP s of silence before the
first paragraph of every chapter (the chapter title card then holds ~GAP s longer before the first word). Applies the SAME edit to
audio/voice_kokoro.wav (Kokoro) and audio/voice_owner.wav (voice A), keeping both sample-exact in step, and rewrites audio/timing.json.
The chapter paragraph's 'start' becomes the start of its inserted silence (its scene begins on the title card), 'end' = speech end.
build_scene.py anchors sentences on the silences in audio/voice.wav, so unchanged paragraphs keep their internal timing.
usage (from geronimo/): python3 tools/retime_ge.py   (reads audio/timing_v1.json + the v1 wavs saved as *_v1.wav)"""
import json, os, shutil
import numpy as np, soundfile as sf
GAP = 0.9
NEW = {"c-2": ("audio/c2_new_kokoro.wav", "audio/c2_new_A.wav")}
CH = {"ch1-1", "ch2-1", "ch3-1", "ch4-1", "ch5-1", "ch6-1", "ch7-1", "ch8-1", "p-1"}
for f in ("voice_kokoro", "voice_owner"):
    if not os.path.exists(f"audio/{f}_v1.wav"): shutil.copy(f"audio/{f}.wav", f"audio/{f}_v1.wav")
T = json.load(open("audio/timing_v1.json")); P = T["paragraphs"]
key = lambda p: p["tag"].split("|")[0].replace("MAP:", "").replace("ARCHIVE:", "").strip()
starts = [p["start"] for p in P] + [T["duration"]]
out_t, tracks = [], {}
for which, src, newi in (("k", "audio/voice_kokoro_v1.wav", 0), ("a", "audio/voice_owner_v1.wav", 1)):
    y, sr = sf.read(src, dtype="float32"); y = y if y.ndim == 1 else y.mean(1)
    pieces, t, tl = [], 0.0, []
    for i, p in enumerate(P):
        k = key(p); a, b = round(starts[i] * sr), round(starts[i + 1] * sr)
        lead = np.zeros(round(GAP * sr), np.float32) if k in CH else np.zeros(0, np.float32)
        if k in NEW:
            z, sr2 = sf.read(NEW[k][newi], dtype="float32"); z = z if z.ndim == 1 else z.mean(1)
            assert sr2 == sr, (sr2, sr)
            tail = y[round(p["end"] * sr):b]                       # keep the original trailing gap
            seg = np.concatenate([z, tail]); speech = len(z) / sr
        else:
            seg = y[a:b]; speech = p["end"] - p["start"]
        q = dict(p); q["start"] = round(t, 3); q["end"] = round(t + len(lead) / sr + speech, 3)
        if k in NEW: q["text"] = open("script.md").read().split("\n")[[l.startswith("[MAP: " + k + " ") for l in open("script.md").read().split("\n")].index(True) + 1]
        tl.append(q); pieces += [lead, seg]; t += (len(lead) + len(seg)) / sr
    tracks[which] = (np.concatenate(pieces), sr, tl, t)
yk, srk, tlk, tk = tracks["k"]; ya, sra, tla, ta = tracks["a"]
assert abs(tk - ta) < 0.01, (tk, ta)
sf.write("audio/voice_kokoro.wav", yk, srk); sf.write("audio/voice.wav", yk, srk); sf.write("audio/voice_owner.wav", ya, sra)
T2 = dict(T); T2["paragraphs"] = tlk; T2["duration"] = round(tk, 2); T2["retime"] = f"r2: c-2 re-voiced, {GAP}s before chapters"
json.dump(T2, open("audio/timing.json", "w"), indent=1)
print("new duration", round(tk, 2), "old", T["duration"])
