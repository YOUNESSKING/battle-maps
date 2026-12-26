"""A longer silence between two paragraphs, so that a dive or a rise can play in it (Antietam: the fall from the desk into the Cornfield).
usage (film folder): python3 tools/insert_pause.py PARAGRAPH SECONDS      e.g. h-2 1.9 = 1.9 s more silence just before h-2
Moves every later time in audio/word_times.json and audio/timing.json, puts the same silence into audio/voice.wav and voice_A.wav if they are there, and writes the pause into
audio/pauses.json (after a new voice run the same pauses have to be put in again: this file says which)."""
import json, os, sys, wave
key, sec = sys.argv[1], float(sys.argv[2]); W = json.load(open("audio/word_times.json")); T = json.load(open("audio/timing.json")); PS = W["paragraphs"]
i = next(n for n, p in enumerate(PS) if p["key"].split(": ")[-1] == key); at = round((PS[i - 1]["end"] + PS[i]["start"]) / 2, 3)
def move(o):
    if isinstance(o, dict):
        for k, v in o.items(): o[k] = round(v + sec, 3) if k in ("start", "end", "t") and isinstance(v, (int, float)) and v >= at else move(v)
    elif isinstance(o, list):
        for n, v in enumerate(o): o[n] = move(v)
    return o
for d, f in ((W, "word_times"), (T, "timing")): move(d); d["duration"] = round(d["duration"] + sec, 3); json.dump(d, open(f"audio/{f}.json", "w"), ensure_ascii=False)
for f in ("audio/voice.wav", "audio/voice_A.wav"):
    if not os.path.exists(f) or os.path.islink(f): continue
    with wave.open(f) as r: p, x = r.getparams(), r.readframes(r.getnframes())
    b = int(at * p.framerate) * p.nchannels * p.sampwidth
    with wave.open(f + ".tmp", "wb") as w: w.setparams(p); w.writeframes(x[:b] + bytes(int(round(sec * p.framerate)) * p.nchannels * p.sampwidth) + x[b:])
    os.replace(f + ".tmp", f)
L = json.load(open("audio/pauses.json")) if os.path.exists("audio/pauses.json") else []; L.append({"before": key, "seconds": sec, "at": at}); json.dump(L, open("audio/pauses.json", "w"), indent=1)
print(f"{sec} s of silence at {at} s, before {key}; {key} now starts at {PS[i]['start']}")
