"""Re-convert a short span of the narration to voice A on its own (the chunk-level conversion changed a word there) and write
candidates for checking. Usage: voice_patch_km.py OUTDIR t0 t1 [t0 t1 ...] [FILE.wav ...]
  t0 t1     seconds in audio/voice_kokoro.wav (cut at silences)   -> OUTDIR/span_<t0>_<t1>.wav
  FILE.wav  any 24 kHz source clip (a re-spoken sentence, another cut)  -> OUTDIR/<name>.wav, exactly as long as the clip
The model is loaded once for all of them; a result that already exists is skipped. Splice with voice_splice_km.py."""
import os, sys, tempfile, torch, torchaudio
from chatterbox.vc import ChatterboxVC
K = "/home/user/battle-maps/kingsmountain"
out = sys.argv[1]; args = sys.argv[2:]
files = [a for a in args if a.endswith(".wav")]; nums = [float(a) for a in args if not a.endswith(".wav")]
spans = list(zip(nums[::2], nums[1::2])); os.makedirs(out, exist_ok=True)
vc = ChatterboxVC.from_pretrained("cpu"); vc.set_target_voice("/home/user/battle-maps/tts/voices/test_A_chatterbox.mp3")
wav, sr = torchaudio.load(f"{K}/audio/voice_kokoro.wav"); wav = wav.mean(0, keepdim=True)


def convert(x, sr_in, dst):
    if os.path.exists(dst): return
    tmp = tempfile.mktemp(suffix=".wav"); torchaudio.save(tmp, x, sr_in)
    y = vc.generate(tmp).cpu(); os.remove(tmp); n = round(x.shape[1] * vc.sr / sr_in)
    y = y[:, :n] if y.shape[1] >= n else torch.cat([y, torch.zeros(1, n - y.shape[1])], 1)
    torchaudio.save(dst + ".tmp.wav", y, vc.sr); os.replace(dst + ".tmp.wav", dst); print("done", dst, flush=True)


for a, b in spans:
    convert(wav[:, int(a * sr):int(b * sr)], sr, f"{out}/span_{a:.3f}_{b:.3f}.wav")
for f in files:
    x, s = torchaudio.load(f); convert(x.mean(0, keepdim=True), s, f"{out}/{os.path.basename(f)}")
