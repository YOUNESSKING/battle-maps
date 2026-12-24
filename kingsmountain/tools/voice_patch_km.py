"""Re-convert a short span of the narration to voice A on its own (the chunk-level conversion changed a word there) and write
candidates for checking. Usage: voice_patch_km.py OUTDIR t0 t1 [t0 t1 ...]   (seconds in audio/voice_kokoro.wav; cut at silences)"""
import sys, tempfile, torch, torchaudio
from chatterbox.vc import ChatterboxVC
K = "/home/user/battle-maps/kingsmountain"
out = sys.argv[1]; spans = [(float(a), float(b)) for a, b in zip(sys.argv[2::2], sys.argv[3::2])]
vc = ChatterboxVC.from_pretrained("cpu"); vc.set_target_voice("/home/user/battle-maps/tts/voices/test_A_chatterbox.mp3")
wav, sr = torchaudio.load(f"{K}/audio/voice_kokoro.wav"); wav = wav.mean(0, keepdim=True)
for a, b in spans:
    i, j = int(a * sr), int(b * sr); tmp = tempfile.mktemp(suffix=".wav"); torchaudio.save(tmp, wav[:, i:j], sr)
    y = vc.generate(tmp).cpu(); n = round((j - i) * vc.sr / sr)
    y = y[:, :n] if y.shape[1] >= n else torch.cat([y, torch.zeros(1, n - y.shape[1])], 1)
    torchaudio.save(f"{out}/span_{a:.3f}_{b:.3f}.wav", y, vc.sr); print("span", a, b, vc.sr, flush=True)
