"""Stand-ins for a dry run of the V9 opening before the kit clips and all recordings exist (tools/assemble_v9_km.sh, STANDIN=1) -> build/v9_standin/.
Kit shots: every frame rendered so far, the nearest rendered frame held where one is missing. Recordings: others of our Epidemic Sound files under the missing titles. Never for the film."""
import glob, json, os, re, subprocess
import cv2, numpy as np
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = f"{K}/build/v9_standin"; W = os.environ.get("KIT_WORK", "/home/user/kits/first-light/work_kingsmountain"); os.makedirs(O + "/es", exist_ok=True)
def hold(d, n, out, alt=None):
    fs = {int(re.search(r"_(\d+)\.png", f)[1]): f for f in glob.glob(d + "/f_*.png")}; ks = np.array(sorted(fs)); print(os.path.basename(out), len(fs), "of", n, "frames are real")
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE); last = None
    for i in range(n):
        k = int(ks[np.argmin(abs(ks - i))])
        if k != last: im = cv2.resize(cv2.imread(fs[k]), (1920, 1080)); last = k
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
hold(sorted(glob.glob(f"{W}/frames/orbit_1920x1080_*"))[-1], 210, O + "/orbit.mp4"); hold(sorted(glob.glob(f"{W}/frames/atlas_1920x1080_*"))[-1], 195, O + "/desk.mp4")
s = json.load(open(f"{K}/build/v9_spec.json")); s["root"] = "../.."; s["film"] = "build/v9_standin/film.mp4"; s["manifest"] = "v9_standin_manifest.json"
s["clips"].update(orbit="build/v9_standin/orbit.mp4", desk_shot="build/v9_standin/desk.mp4"); s["out"] = {k: v.replace("build/v9/", "build/v9_standin/") for k, v in s["out"].items()}
home = f"{K}/desk/renders_p/v9_home_0-11.mp4"
if not os.path.exists(home):                                                                     # the home view photographed from its page, only the frames the opening uses
    import sys; sys.path.insert(0, f"{K}/desk"); from stills import stills; from PIL import Image
    ts = {i: f"{i / 30 + .001:.4f}" for i in range(165, 312)}; g = {}
    ks = list(ts.values())
    for j in range(0, len(ks), 25): g.update({t: np.asarray(im.convert("RGB")) for t, im in stills(f"{K}/desk/scenes_p/v9_home", ks[j:j + 25]).items()})
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", "30", "-i", "-", "-vf", "scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", O + "/home.mp4"], stdin=subprocess.PIPE)
    for i in range(330): p.stdin.write(g[ts[min(311, max(165, i))]].tobytes())
    p.stdin.close(); p.wait(); s["clips"].update(comp="build/v9_standin/home.mp4", comp_after="build/v9_standin/home.mp4"); print("home view: photographed from the page (its render is still queued)")
have = {"bed": "Organic, Wind, Strong - ", "hit": "Rocks, Impact", "rise": "Organic, Wind, Strong Medium", "wind": "Organic, Wind, Strong Medium", "landing": "Books, Small Pile, Heavy", "whoosh": "Organic, Wind, Strong Medium"}
for c in s["sfx"]["cues"]:
    real = f"{K}/sound/es/{c['file']}"; f = real if os.path.exists(real) else glob.glob(f"{K}/sound/es/ES_*{have[c['kind']]}*.wav")[0]; l = f"{O}/es/{c['file']}"
    if os.path.lexists(l): os.remove(l)
    os.symlink(f, l)
    if f != real: print("stand-in recording for", c["file"])
s["sfx"].update(dir="build/v9_standin/es", stem="build/v9_standin/fx_stem.wav", voice_stem="build/v9_standin/voice_stem.wav"); json.dump(s, open(O + "/spec.json", "w"), indent=1, ensure_ascii=False)
import sys; sys.path.insert(0, f"{K}/tools"); import sound_km as S, soundfile as sf                                    # the voice at its level in the mix (about -15.5 dB RMS in a film at -14 LUFS)
v = S.load(f"{K}/audio/voice_A.wav")[:22 * 48000]; r = np.sqrt((v[np.abs(v).max(1) > .02] ** 2).mean()); sf.write(O + "/voice_stem.wav", v * (10 ** (-15.5 / 20) / r), 48000)
