"""Step 2b (cb-venv): voice A on every phrase alone. Same converter and same reference as tts/convert_voice.py
(ChatterboxVC, tts/voices/test_A_chatterbox.mp3); each result is kept exactly as long as its source.
usage: convert_phrases.py WORKDIR [GLOB]     (default GLOB ph_??_kokoro.wav)"""
import glob, os, sys, torch, torchaudio
from chatterbox.vc import ChatterboxVC
W = sys.argv[1]; GLOB = sys.argv[2] if len(sys.argv) > 2 else "ph_??_kokoro.wav"
vc = ChatterboxVC.from_pretrained("cpu")
vc.set_target_voice("/home/user/battle-maps/tts/voices/test_A_chatterbox.mp3")
for src in sorted(glob.glob(f"{W}/{GLOB}")):
    out = src.replace("_kokoro", "_A")
    if os.path.exists(out): continue
    n0 = torchaudio.info(src); n = round(n0.num_frames * vc.sr / n0.sample_rate)
    y = vc.generate(src).cpu()
    y = y[:, :n] if y.shape[1] >= n else torch.cat([y, torch.zeros(1, n - y.shape[1])], 1)
    torchaudio.save(out, y, vc.sr); print(os.path.basename(out), vc.sr, round(n / vc.sr, 2), "s", flush=True)
