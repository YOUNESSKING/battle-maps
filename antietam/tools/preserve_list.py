"""The checksum list of PRESERVATION.md: every file of the film that git does not hold and that a new machine needs.  usage: python3 tools/preserve_list.py  -> research/preserved_files.md5"""
import glob, hashlib, os
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(K)
WANT = ["renders_v5/s*.mp4", "desk/renders_p/*.mp4", "audio/voice_A.wav", "build/dive_clean.mp4", "build/dive/*/f*.jpg", "assets/media/archive/*.jpg", "kit_shots/out/*.mp4", "build/v9/opening.mp4", "build/Antietam_master_*.mp4"]
L = []
for f in sorted({f for w in WANT for f in glob.glob(w)}):
    h = hashlib.md5()
    with open(f, "rb") as s:
        for b in iter(lambda: s.read(1 << 20), b""): h.update(b)
    L.append(f"{h.hexdigest()}  {f}")
open("research/preserved_files.md5", "w").write("\n".join(L) + "\n"); print(len(L), "files -> research/preserved_files.md5")
