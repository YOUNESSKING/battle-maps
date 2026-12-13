"""Kokoro narration for the ftrailer test (same settings as stuart/tools/narrate.py: am_michael, speed 1.0, 0.6 s gaps), so the re-voiced
Stuart paragraphs keep their timing. Run from /home/user/battle-maps/tts. Writes ftrailer/audio/voice.wav + timing.json."""
import json, re, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, "/home/user/battle-maps/stuart/tools")
from tts_names import speak
ROOT = "/home/user/battle-maps/ftrailer"
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
sec = open(f"{ROOT}/script.md").read().split("\n## ")[1]
chunks, timing, t, sr = [], [], 0.0, 24000
for p in sec.split("\n\n"):
    if not p.startswith("["): continue
    tag = re.match(r"^\[([^\]]*)\]", p).group(1); spoken = re.sub(r"^\[[^\]]*\]\s*", "", p).strip()
    audio, sr = speak(k, spoken, "am_michael", 1.0); dur = len(audio) / sr
    timing.append({"section": "TEST", "tag": tag, "start": round(t, 2), "end": round(t + dur, 2), "text": spoken})
    chunks += [audio, np.zeros(int(sr * 0.6), dtype=audio.dtype)]; t += dur + 0.6
    print(f"{t:7.2f}s {tag[:40]} {dur:.2f}", flush=True)
sf.write(f"{ROOT}/audio/voice.wav", np.concatenate(chunks), sr)
json.dump({"voice": "am_michael", "speed": 1.0, "duration": round(t, 2), "paragraphs": timing}, open(f"{ROOT}/audio/timing.json", "w"), indent=1)
