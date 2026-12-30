"""Stand-in word times before the voice is finished, so that scenes can be built early: real phrase lengths where a take exists, a measured rate elsewhere.
usage (repo root): python3 stark/tools/estimate_times.py     -> audio/timing.json + word_times.json marked "ESTIMATE"; the real voice overwrites both."""
import json, os, sys, wave, re
import numpy as np
sys.path.insert(0, "tts"); import narrate_doc as N
F = "stark"; P = N.read_sheet(F); D = f"{F}/audio/voice_doc.parts/"
def dur(k):
    for e in (".wav", ".try.wav"):
        if os.path.exists(D + k + e):
            import soundfile as sf
            a, sr = sf.read(D + k + e, dtype="float32"); i = np.flatnonzero(np.abs(a) > .012); return (min(len(a), i[-1] + 2400) - max(i[0] - 600, 0)) / sr / N.LOWER
have = [(len(p["text"]), dur(p["key"])) for p in N.phrases(P)]; h = [(c, d) for c, d in have if d]; A = np.polyfit(*zip(*h), 1); print("rate", A, len(h), "takes")
t, last, T, W = N.LEAD, None, [], []
for p in P:
    if last is not None: t += N.GAP_SECTION if p["section"] != last else N.GAP_PARA
    last = p["section"]; t0 = t; ws = []; ps = []; c0 = 0
    for i, ph in enumerate(p["phrases"]):
        d = dur(ph["key"]) or float(np.polyval(A, len(ph["text"]))); w = ph["text"].split(); L = [len(re.sub(r"\W", "", x)) + 2.2 for x in w]; s = t
        for x, l in zip(w, L):
            e = s + d * l / sum(L); ws.append(dict(w=x, c0=c0, start=round(s, 2), end=round(e, 2), src="estimate", p=1)); c0 += len(x) + 1; s = e
        ps.append(dict(start=round(t, 2), end=round(t + d, 2), text=ph["text"])); t += d + (ph["stop"] if i < len(p["phrases"]) - 1 else 0)
    txt = " ".join(x["text"] for x in ps); T.append(dict(section=p["section"], tag=p["tag"], start=round(t0, 2), end=round(t, 2), text=txt, phrases=ps))
    W.append(dict(key=p["tag"].split(" | ")[0], start=round(t0, 2), end=round(t, 2), text=txt, words=ws))
json.dump(dict(voice="ESTIMATE", speed=N.LOWER, duration=round(t, 2), paragraphs=T), open(f"{F}/audio/timing.json", "w"), indent=1)
json.dump(dict(wav="", model="ESTIMATE", tool="stark/tools/estimate_times.py", duration=round(t, 2), paragraphs=W), open(f"{F}/audio/word_times.json", "w"))
print("film", round(t / 60, 2), "min"); print(" ".join(f"{x['key'].split()[-1]}:{x['start']:.0f}" for x in W))
