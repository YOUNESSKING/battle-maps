"""Fixed-slot re-voice (Battle 27; Longstreet lesson 6): re-voice the paragraphs whose script text changed, fit each into its OLD slot
(pad with silence, or atempo <= 1.06 if longer), keep every other paragraph and every start time. Writes audio/voice_kokoro.wav (Kokoro) and
updates audio/timing.json (text + end of the changed paragraphs only). Prints the changed tags (for tools/splice_fixed_A.py).
usage (from littlebighorn/, cwd for Kokoro model files = ../tts): python3 tools/revoice_fixed.py"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
R = "/home/user/battle-maps/littlebighorn"; sys.path.insert(0, f"{R}/tools"); from tts_names import speak
from kokoro_onnx import Kokoro
T = json.load(open(f"{R}/audio/timing.json")); P = T["paragraphs"]
w, sr = sf.read(f"{R}/audio/voice_kokoro.wav", dtype="float32")
new = {}
for sec in open(f"{R}/script.md").read().split("\n## ")[1:]:
    for p in sec.split("\n\n"):
        if p.startswith("["):
            tag = re.match(r"^\[([^\]]*)\]", p).group(1); new[tag.split("|")[0].strip()] = re.sub(r"^\[[^\]]*\]\s*", "", p).strip()
key = lambda p: p["tag"].split("|")[0].strip()
k = Kokoro("/home/user/battle-maps/tts/kokoro-v1.0.onnx", "/home/user/battle-maps/tts/voices-v1.0.bin"); changed = []
FORCE = set(os.environ.get("FORCE", "").split(","))   # tags to re-voice although their text is unchanged (e.g. a PHON fix)
PAUSE = json.loads(os.environ.get("PAUSE", "{}"))     # {"ch5-5": ["The guns opened up,", 0.9]}: insert silence after that phrase
def say(tag, text):
    if tag in PAUSE:
        ph, sil = PAUSE[tag]; c = text.index(ph) + len(ph)
        a1, _ = speak(k, text[:c].strip(), T["voice"], T["speed"]); a2, _ = speak(k, text[c:].strip(), T["voice"], T["speed"])
        return np.concatenate([a1, np.zeros(int(sr * sil), np.float32), a2])
    return speak(k, text, T["voice"], T["speed"])[0]
for i, p in enumerate(P):
    tg = key(p).replace("MAP:", "").replace("ARCHIVE:", "").strip()
    if new[key(p)] == p["text"] and tg not in FORCE: continue
    slot = (P[i + 1]["start"] if i + 1 < len(P) else T["duration"]) - p["start"] - 0.35
    a = say(tg, new[key(p)]); d = len(a) / sr
    if d > slot:
        tempo = d / slot; assert tempo <= 1.06, (key(p), d, slot)
        tmp = "/tmp/claude-0/_rv.wav"; sf.write(tmp, a, sr)
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", tmp, "-af", f"atempo={tempo:.4f}", "-f", "f32le", "-ac", "1", "-"], capture_output=True).stdout, np.float32)
        d = len(a) / sr
    i0 = int(p["start"] * sr); i1 = int(((P[i + 1]["start"] if i + 1 < len(P) else T["duration"])) * sr)
    w[i0:i1] = 0; w[i0:i0 + len(a)] = a[: i1 - i0]
    p["text"] = new[key(p)]; p["end"] = round(p["start"] + d, 2); changed.append(key(p)); print(key(p), f"{d:.2f}s in slot {slot:.2f}s")
sf.write(f"{R}/audio/voice_kokoro.wav", w, sr); json.dump(T, open(f"{R}/audio/timing.json", "w"), indent=1)
json.dump(changed, open(f"{R}/audio/changed.json", "w")); print("changed", changed)
