"""Step 2c: two phrases the converter garbled when they were converted alone (the plain Kokoro take was right both times):
  01 "The riflemen tied their horses,"  heard "The rife the men ..."   cure: 0.6 s of silence each side instead of 0.3 s
  14 "to the bottom of the hill."       heard "to the Barnum ..."      cure: one phoneme in the Kokoro take (flap -> t: bˈɑːɾəm -> bˈɑːtəm)
The same kind of cure as the film's own word fixes (kingsmountain/tools/voice_splice_km.py).
usage: word_fixes.py k WORKDIR     (system python, from /home/user/battle-maps/tts) writes fix_01_kokoro.wav, fix_14_kokoro.wav
       then: cb-venv python convert_phrases.py WORKDIR 'fix_??_kokoro.wav'
       word_fixes.py put WORKDIR   puts both pairs in place as ph_01_* and ph_14_* (first tries kept in WORKDIR/first_try/)"""
import os, shutil, sys
import numpy as np, soundfile as sf
mode, W = sys.argv[1], sys.argv[2]; SR = 24000; P3 = int(0.3 * SR)
if mode == "k":
    from kokoro_onnx import Kokoro
    k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
    a, _ = sf.read(f"{W}/ph_01_kokoro.wav"); z = np.zeros(P3)
    sf.write(f"{W}/fix_01_kokoro.wav", np.concatenate([z, a, z]), SR)
    ph = k.tokenizer.phonemize("to the bottom of the hill.", "en-us"); assert "bˈɑːɾəm" in ph, ph
    a, _ = k.create(ph.replace("bˈɑːɾəm", "bˈɑːtəm"), voice="am_michael", speed=1.0, lang="en-us", is_phonemes=True)
    z = np.zeros(P3, dtype=a.dtype); sf.write(f"{W}/fix_14_kokoro.wav", np.concatenate([z, a, z]), SR)
else:
    os.makedirs(f"{W}/first_try", exist_ok=True)
    for n in ("01", "14"):
        for s in ("kokoro", "A"):
            if not os.path.exists(f"{W}/first_try/ph_{n}_{s}.wav"): shutil.copy2(f"{W}/ph_{n}_{s}.wav", f"{W}/first_try/")
            x, _ = sf.read(f"{W}/fix_{n}_{s}.wav")
            sf.write(f"{W}/ph_{n}_{s}.wav", x[P3:-P3] if n == "01" else x, SR)
