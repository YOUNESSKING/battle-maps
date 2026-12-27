"""Free music and recordings of the film (owner 27 Dec: the dive sound, the music and some effects were off; Epidemic Sound may not be there on publishing day).
Everything comes from FREE below: only licences that allow monetized videos (CC BY 4.0 with a credit line, CC0). Writes sound/free/*.wav (not in git) and sound/FREE_SOURCES.md.
usage: python3 tools/free_sounds_km.py [--src DIR]      DIR = the downloads (default /home/user/snd); a missing file is fetched
The air sounds (dive, drop, swing, riser) are cut from ONE real recording, the wind of Storm Arwen: `air()` opens it with the speed of the camera. Nothing is synthesized."""
import glob, hashlib, json, os, subprocess, sys, urllib.parse
import numpy as np, soundfile as sf
from scipy.ndimage import gaussian_filter1d
from scipy.signal import butter, sosfiltfilt
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f"{K}/sound/free"; SR = 48000; db = lambda x: 10 ** (x / 20)
MUSIC = ["Lost Frontier", "Oppressive Gloom", "Dissappointment", "The Escalation", "The Descent", "Grim League", "Dark Times", "Plaint", "Lost Time", "On the Passing of Time", "Relent", "Death of Kings",
         "Blue Feather", "Decline", "Heavy Heart"]
IN = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/"; OGA = "https://opengameart.org/sites/default/files/"
FX = {"storm_arwen.flac": (OGA + "storm_arwen_2022.flac", "Storm Arwen 2022", "opengameart.org/content/storm-arwen-2022"),
      "space_wind.mp3": (OGA + "space-wind.mp3", "Space Winds", "opengameart.org/content/space-winds"),
      "casino.zip": (OGA + "kenney_casino-audio.zip", "54 Casino sound effects (Kenney)", "opengameart.org/content/54-casino-sound-effects-cards-dice-chips"),
      "rpg.zip": (OGA + "RPGsounds_Kenney.zip", "50 RPG sound effects (Kenney)", "opengameart.org/content/50-rpg-sound-effects"),
      "cc0sfx.zip": (OGA + "100-CC0-SFX_0.zip", "100 CC0 SFX (rubberduck)", "opengameart.org/content/100-cc0-sfx")}

def load(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ar", str(SR), "-ac", "2", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()

_storm = {}
def air(curve, fps=30, at=40.0, src=None):
    """curve = 0..1 per frame (how fast the camera moves) -> the storm wind opened with it: quiet and dull when slow, full and bright when fast. Loudest 50 ms = 0 dB RMS."""
    f = src or f"{OUT}/storm_arwen.wav"
    if f not in _storm:
        x = sf.read(f, dtype="float32", always_2d=True)[0]; lo = sosfiltfilt(butter(2, 260, fs=SR, output="sos"), x, axis=0); hi = sosfiltfilt(butter(2, 1300, "high", fs=SR, output="sos"), x, axis=0)
        b = [lo, x - lo - hi, sosfiltfilt(butter(2, 7000, fs=SR, output="sos"), hi, axis=0)]; _storm[f] = [(q / np.sqrt((q ** 2).mean())).astype(np.float32) for q in b]
    n = int(len(curve) / fps * SR); c = np.interp(np.arange(n) / SR, np.arange(len(curve)) / fps, curve); i = int(at * SR); lo, mid, hi = (q[i:i + n] for q in _storm[f])
    y = .8 * lo * c[:, None] + mid * (c ** 1.4)[:, None] + .55 * hi * (c ** 2.2)[:, None]; w = SR // 20; m = len(y) // w
    return (y / np.sqrt((y[:m * w].reshape(m, -1) ** 2).mean(1).max())).astype(np.float32)

def swell(up, hold, down, power=1.6):
    f = 100; t = np.concatenate([np.linspace(0, 1, int(up * f)) ** power, np.ones(int(hold * f)), np.linspace(1, 0, int(down * f)) ** 1.5]); return gaussian_filter1d(np.pad(t, 8), 3)

def main():
    src = sys.argv[sys.argv.index("--src") + 1] if "--src" in sys.argv else "/home/user/snd"; os.makedirs(OUT, exist_ok=True); os.makedirs(f"{src}/mus", exist_ok=True); os.makedirs(f"{src}/fx", exist_ok=True)
    get = lambda f, u: os.path.exists(f) or subprocess.run(["curl", "-sfL", "-m", "180", "-A", "map-kit/1.0", "-o", f, u], check=True)
    put = lambda n, x, pk=-3: sf.write(f"{OUT}/{n}.wav", x * (db(pk) / np.abs(x).max()), SR, subtype="PCM_16")
    md = ["# Free sounds of the film", "", "Every licence below allows monetized videos. Made by `tools/free_sounds_km.py`; the files stay in `sound/free/` (not in git).", "", "## Music", "",
          "All by Kevin MacLeod (incompetech.com), Creative Commons By Attribution 4.0, creativecommons.org/licenses/by/4.0: free also for monetized videos, WITH the credit in the description.", ""]
    for t in MUSIC:
        f = f"{src}/mus/{t}.mp3"; get(f, IN + urllib.parse.quote(t) + ".mp3"); put(t, load(f)); md.append(f"- {t} · {IN}{urllib.parse.quote(t)}.mp3 · md5 {hashlib.md5(open(f, 'rb').read()).hexdigest()}")
    md += ["", "## Effects", "", "All Creative Commons Zero (CC0): no credit needed.", ""]
    for f, (u, t, page) in FX.items():
        p = f"{src}/fx/{f}"; get(p, u); md.append(f"- {t} · {page} · md5 {hashlib.md5(open(p, 'rb').read()).hexdigest()}")
        if f.endswith(".zip") and not os.path.isdir(p[:-4]): subprocess.run(["unzip", "-qo", p, "-d", p[:-4]], check=True)
    X = f"{src}/fx"; put("storm_arwen", load(f"{X}/storm_arwen.flac"))
    lp = lambda x, f: sosfiltfilt(butter(2, f, fs=SR, output="sos"), x, axis=0).astype(np.float32)
    slow = lambda x, k: np.stack([np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x[:, c]) for c in (0, 1)], 1).astype(np.float32)          # played slower = lower
    put("space bed", lp(slow(load(f"{X}/space_wind.mp3"), .5), 420)); boom = load(f"{X}/cc0sfx/explosion.ogg"); deep = lambda x, f: sosfiltfilt(butter(4, f, fs=SR, output="sos"), x, axis=0).astype(np.float32)          # only the body of the sound: it can be loud under a spoken word without covering it
    put("boom low", deep(slow(boom, .3), 150)); put("boom deep", deep(slow(boom, .42), 160)); put("boom", lp(slow(boom, .6), 500))
    for i in range(1, 5): put(f"card place {i}", load(f"{X}/casino/Audio/card-place-{i}.ogg"))
    put("pin tap", lp(load(f"{X}/casino/Audio/chip-lay-1.ogg"), 2600)); put("land book", lp(load(f"{X}/rpg/OGG/bookPlace1.ogg"), 2500)); put("land low", lp(slow(load(f"{X}/rpg/OGG/bookPlace2.ogg"), .55), 700)); put("land deep", deep(slow(load(f"{X}/rpg/OGG/bookPlace2.ogg"), .4), 170))
    for n, c, at in (("air dive", swell(1.5, .25, .8), 12), ("air drop", swell(.7, .55, .6), 60), ("air swing", swell(.45, .05, .6), 100), ("air riser", swell(1.3, .05, .25, 2.4), 130)): put(n, air(c, 100, at))
    md += ["", "The four `air ...` files, the dives, the rises and the swings are all cut from the Storm Arwen recording, opened with the speed of the camera (`air()`)."]
    open(f"{K}/sound/FREE_SOURCES.md", "w").write("\n".join(md) + "\n"); print(len(glob.glob(f"{OUT}/*.wav")), "files in sound/free")
if __name__ == "__main__": main()
