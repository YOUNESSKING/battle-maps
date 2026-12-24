"""Step 1 (system python, run from /home/user/battle-maps/tts): the plain Kokoro am_michael source for both versions.
  cur_kokoro.wav      h-2, h-3, h-4 each spoken as ONE paragraph, 0.6 s between paragraphs = exactly how kingsmountain/tools/narrate.py does it
  ph_NN_kokoro.wav    every phrase of beats.json spoken ALONE (so it ends on its own tone), 0.3 s of silence each side for the converter
Same voice, same speed (1.0), same name phonemes (kingsmountain/tools/tts_names.py), and the film's own word fix for "rode"
(kingsmountain/tools/voice_splice_km.py: one phoneme, so that voice A does not turn it into "rolled")."""
import json, re, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, "/home/user/battle-maps/kingsmountain/tools")
from tts_names import PHON
HERE = "/home/user/battle-maps/kingsmountain_test/battle_desk/voice"
WORK = sys.argv[1]
VOICE, SPEED, GAP_PARA, PAD = "am_michael", 1.0, 0.6, 0.3
FIX = {"ɹˈoʊd": "ɹˈəʊd"}   # "rode", the film's fix

k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")


def speak(text):
    """tts_names.speak, plus the film's 'rode' phoneme fix."""
    if not any(n in text for n in PHON) and " rode " not in text:
        return k.create(text, voice=VOICE, speed=SPEED, lang="en-us")
    ph = []
    for part in re.split("((?:" + "|".join(PHON) + ")(?:'s)?)", text):
        base = part[:-2] if part.endswith("'s") else part
        if base in PHON: ph.append(PHON[base] + (("ᵻz" if base.endswith("s") else "z") if part.endswith("'s") else ""))
        elif part.strip(): ph.append(k.tokenizer.phonemize(part, "en-us"))
    phon = re.sub(r"\s+([.,;:?!])", r"\1", " ".join(x.strip() for x in ph))
    if " rode " in text:
        assert any(a in phon for a in FIX), phon
        for a, b in FIX.items(): phon = phon.replace(a, b)
    return k.create(phon, voice=VOICE, speed=SPEED, lang="en-us", is_phonemes=True)


B = json.load(open(f"{HERE}/beats.json"))
script = open("/home/user/battle-maps/kingsmountain/script.md").read()
chunks, n = [], 0
for P in B["paragraphs"]:
    text = " ".join(p[0] for p in P["phrases"])
    assert text in script, "beats.json does not match script.md: " + P["key"]   # not one word changed
    a, sr = speak(text); assert sr == 24000
    print(P["key"], "paragraph", round(len(a) / sr, 2), "s", flush=True)
    chunks += [a, np.zeros(int(sr * GAP_PARA), dtype=a.dtype)]
    for p in P["phrases"]:
        n += 1
        a1, sr = speak(p[0])
        z = np.zeros(int(sr * PAD), dtype=a1.dtype)
        sf.write(f"{WORK}/ph_{n:02d}_kokoro.wav", np.concatenate([z, a1, z]), sr)
        print(f"  {n:02d} {len(a1) / sr:5.2f} s  {p[0]}", flush=True)
sf.write(f"{WORK}/cur_kokoro.wav", np.concatenate(chunks[:-1]), 24000)
print("current source", round(sum(len(c) for c in chunks[:-1]) / 24000, 2), "s;", n, "phrases")
