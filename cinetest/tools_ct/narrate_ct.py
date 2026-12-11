"""Cinetest narration (Kokoro, as stuart/tools/narrate.py): voice.wav (main voice, the quote paragraph left silent) + quote.wav (voice 2,
same timeline) + timing.json. Gaps: 0.6 s, 1.6 s before c-6 (U8 silence), 0.8 s between sections. Run from /home/user/battle-maps/tts."""
import json, re, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, "/home/user/battle-maps/stuart/tools")
from tts_names import speak
R = "/home/user/battle-maps/cinetest"; V1, V2 = "am_michael", sys.argv[1] if len(sys.argv) > 1 else "am_fenrir"
GAP = {"c-2": 1.4, "c-6": 1.6, "c-9": 1.0, "c-10": 0.6, "c-11": 0.9}; QUOTE = {"c-8"}; TAIL = 3.2
SPEED = {"c-6": 0.86, "c-8": 0.84, "c-11": 0.88}   # round 3 (critic): the payoffs read slower
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
sections = open(f"{R}/script.md").read().split("\n## ")[1:]
sr, main, quote, timing, t = 24000, [], [], [], 0.0
def add(a, q):
    global t
    main.append(np.zeros_like(a) if q else a); quote.append(a if q else np.zeros_like(a)); t += len(a) / sr
for sec in sections:
    name = sec.split("\n")[0]
    for p in sec.split("\n\n"):
        if not p.startswith("["): continue
        tag = re.match(r"^\[([^\]]*)\]", p).group(1); key = tag.split("|")[0].replace("MAP:", "").strip()
        spoken = re.sub(r"^\[[^\]]*\]\s*", "", p).strip()
        if timing:   # gap BEFORE this paragraph replaces the default 0.6 s after the previous one
            g = GAP.get(key, 0.6); add(np.zeros(int(sr * g), np.float32), False)
        q = key in QUOTE
        a, sr = speak(k, spoken, V2 if q else V1, SPEED.get(key, 0.94 if q else 1.0))
        timing.append({"section": name, "tag": tag, "start": round(t, 2), "end": round(t + len(a) / sr, 2), "text": spoken, "voice": V2 if q else V1})
        add(a.astype(np.float32), q); print(f"{t:6.2f}s {key}", flush=True)
add(np.zeros(int(sr * TAIL), np.float32), False)
sf.write(f"{R}/audio/voice.wav", np.concatenate(main), sr); sf.write(f"{R}/audio/quote.wav", np.concatenate(quote), sr)
json.dump({"voice": V1, "speed": 1.0, "duration": round(t, 2), "paragraphs": timing}, open(f"{R}/audio/timing.json", "w"), indent=1)
print("total", round(t, 2))
