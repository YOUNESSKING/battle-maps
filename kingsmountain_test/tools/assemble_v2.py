"""V2 DOCUMENTARY MIX: the V1 map renders (dive + battle beats) with archive-led blocks cut in on their spoken cues.
usage (from kingsmountain_test/): python3 tools/assemble_v2.py V1_VIDEO.mp4 OUT_VIDEO.mp4   (video only; the voice runs on)
Archive shots = our Netflix archive style (tools/archive_shots.py: 3D-depth push, projector frame, lower-third label, headline card);
document shots (docshot below) = a real printed page in the same projector frame, a marker running over the line as it is spoken.
Every cut is on a phrase start from audio/cues.json (tools/doc_kit/word_times.py). Writes build/v2_land.json (the land table)."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import archive_shots as AS
V1, OUT = sys.argv[1], sys.argv[2]
FPS, W, H = 30, 1920, 1080; M = "assets/media/"; AR = M + "archive/"; B = "build/v2seg"; os.makedirs(B, exist_ok=True)
enc = ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an"]
C = json.load(open("audio/cues.json")); WT = json.load(open("audio/word_times.json")); TM = json.load(open("audio/timing.json"))
P = lambda k: C[k]
def WD(para, word, nth=1):
    n = 0
    for p in WT["paragraphs"]:
        if p["key"] != para: continue
        for w in p["words"]:
            if "".join(c for c in w["w"] if c.isalnum() or c == "'").lower() == word.lower():
                n += 1
                if n == nth: return w["start"]
    raise KeyError((para, word))
PS = {p["tag"].split("|")[0].replace("MAP:", "").strip(): p["start"] for p in TM["paragraphs"]}
LAND = []
def land(i, t, what): LAND.append({"id": i, "t": round(t, 3), "frame": round(t * FPS), "what": what}); return t
fr = lambda t: int(round(t * FPS))

def docshot(page, y0, lines, marks, dur, out, label=None, push=0.08, top=0.42, dim_above=False):
    """a printed page in the projector frame: the window shows `lines` text lines from page row y0 (page px), slowly pushing in;
    marks = [(x0, y, x1, h, t_start, t_len)] in page px: a yellow marker runs over the line (multiply)"""
    src = Image.open(page).convert("RGB"); pw, ph = src.size
    if dim_above and marks:   # the lines above the marked one are faded toward the paper (they carry other figures: keep the eye on our line)
        a = np.asarray(src, np.float32); yc = int(marks[0][1]) - 8; a[:yc] = a[:yc] * 0.22 + np.array([236, 228, 200], np.float32) * 0.78; src = Image.fromarray(a.astype(np.uint8))
    win_w = 2300; win_h = int(win_w * H / W); x0 = 250; n = fr(dur); tmp = out + ".raw.mp4"      # the whole text column, about 17 lines
    if marks: y0 = int(min(max(marks[0][1] + marks[0][3] / 2 - top * win_h, 0), ph - win_h))                 # the first marked line `top` of the way down
    pr = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", *enc, tmp], stdin=subprocess.PIPE)
    lab = AS.label_layer(label, W, H) if label else None
    cy = np.mean([m[1] + m[3] / 2 for m in marks]) if marks else y0 + win_h / 2; cxm = np.mean([(m[0] + m[2]) / 2 for m in marks]) if marks else x0 + win_w / 2
    for i in range(n):
        t = i / FPS; u = AS.ease(i / max(1, n - 1)); z = 1 + push * u
        w, h = win_w / z, win_h / z; cxw = x0 + win_w / 2; cyw = (y0 + win_h / 2) * (1 - 0.5 * u) + cy * 0.5 * u
        bx, by = min(max(cxw - w / 2, 0), pw - w), min(max(cyw - h / 2, 0), ph - h)
        page_im = src
        act = [m for m in marks if t >= m[4]]
        if act:
            page_im = src.copy(); ov = Image.new("RGB", src.size, (255, 255, 255)); d = ImageDraw.Draw(ov)
            for (mx0, my, mx1, mh, ts, tl) in act:
                k = min(1.0, (t - ts) / tl); d.rounded_rectangle((mx0, my, mx0 + (mx1 - mx0) * k, my + mh), radius=10, fill=(255, 214, 64))
            box = (int(min(m[0] for m in act)) - 4, int(min(m[1] for m in act)) - 4, int(max(m[2] for m in act)) + 4, int(max(m[1] + m[3] for m in act)) + 4)
            a = np.asarray(page_im.crop(box), np.float32) * np.asarray(ov.crop(box), np.float32) / 255.0
            page_im.paste(Image.fromarray(a.astype(np.uint8)), box[:2])
        f = page_im.transform((W, H), Image.EXTENT, (bx, by, bx + w, by + h), Image.BICUBIC)
        pr.stdin.write(np.asarray(f).tobytes())
    pr.stdin.close(); pr.wait(); AS.projector_frame(tmp, dur, W, H, enc)
    if lab is not None:   # the caption sits UNDER the frame (critic A): the label strip cut out and laid in the bottom margin
        bb = lab.getbbox(); strip = lab.crop(bb); L = Image.new("RGBA", (W, H), (0, 0, 0, 0)); L.paste(strip, (int(W * 0.11) + 14, int(H * 0.905))); lp = out + ".lab.png"; L.save(lp)
        t2 = out + ".l.mp4"; e = min(dur - 0.1, 4.6)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-loop", "1", "-i", lp, "-filter_complex", f"[1:v]format=rgba,fade=in:st=0.15:d=0.3:alpha=1,fade=out:st={e - 0.4:.2f}:d=0.4:alpha=1[l];[0:v][l]overlay=shortest=1", "-t", f"{dur:.3f}", *enc, t2], check=True)
        os.replace(t2, tmp); os.remove(lp)
    os.replace(tmp, out)

def PH(f, label=None, focus=(0.5, 0.4), start=None, move="in", frame=True, depth=True, dur=None):
    d = {"photo": f, "move": move, "focus": list(focus), "depth": depth, "frame": frame}
    if label: d["label"] = label
    if start: d["start"] = list(start)
    if dur: d["dur"] = dur
    return d
CARD = lambda f, dur=None: dict({"photo": M + f, "move": "in", "focus": [0.5, 0.5]}, **({"dur": dur} if dur else {}))
have = lambda f: os.path.exists(f)

# ------------------------------------------------------------------ the archive blocks (film seconds)
BLOCKS = []   # (t0, t1, builder(out, dur))
def photos(t0, cuts, shots):
    """shots cut on the given film times; block ends at cuts[-1]"""
    for s, a, b in zip(shots, cuts[:-1], cuts[1:]): s["dur"] = fr(b) / FPS - fr(a) / FPS
    BLOCKS.append((cuts[0], cuts[-1], lambda out, dur: AS.build(shots, dur, out, W, H, enc)))
def doc(t0, t1, page, y0, lines, marks, label, top=0.42, dim_above=False):
    BLOCKS.append((t0, t1, lambda out, dur: docshot(page, y0, lines, [(a, b, c, d, ts - t0, tl) for (a, b, c, d, ts, tl) in marks], dur, out, label, top=top, dim_above=dim_above)))

p510, p511, p340 = AR + "ia_draper1881_p510_allaire_diary.jpg", AR + "ia_draper1881_p511_allaire_diary.jpg", AR + "ia_draper1881_p340_names.jpg"
DIARY = "LT ANTHONY ALLAIRE'S DIARY, OCTOBER 1780 · PRINTED 1881"
# k-3 Ferguson: the miniature (if we have it) on his name; else the Loyalist officer's own diary line on him
t3 = PS["k-3"]; tF = P("k-3|Major Patrick Ferguson"); tE = P("k-3|Every other man")
if have(M + "arch_ferguson_miniature.jpg"):
    photos(t3, [t3 - 0.3, tE - 0.1], [PH(M + "arch_ferguson_miniature.jpg", "MAJOR PATRICK FERGUSON · MINIATURE, c. 1774-77", (0.5, 0.35), (0.5, 0.33))])
    land("v2-ferguson-miniature", t3 - 0.3, "cut to Ferguson's miniature (label after his name)")
else:
    doc(t3 - 0.3, land("v2-back-to-map-briton", P("k-3|was the only Briton") - 0.1, "cut back to the map on 'was the only Briton on the field'"), p510, 1815, 6, [(1375, 1845, 1800, 62, land("v2-mark-ferguson", tF + 0.05, "marker starts on the diary words 'Maj. Ferguson' (done +0.5 s)"), 0.5)], DIARY)
if have(M + "arch_ferguson_death_chappel.jpg"):
    tT = P("k-3|Ferguson tried"); photos(tT, [land("v2-chappel", tT - 0.05, "cut to the 1863 engraving of Ferguson's death"), PS["k-4"] - 0.3],
        [PH(M + "arch_ferguson_death_chappel.jpg", "DEATH OF MAJOR FERGUSON · ENGRAVING AFTER ALONZO CHAPPEL, 1863", (0.5, 0.45), move="in")])
# k-4 Campbell + the quote
tC = P("k-4|Colonel William Campbell"); tQ = P("k-4|It is murder")
photos(tC, [land("v2-campbell-card", tC, "cut to the dark card COLONEL WILLIAM CAMPBELL · NO PORTRAIT"), land("v2-quote-murder", tQ, "cut to the quote card IT IS MURDER TO KILL THEM NOW"), PS["k-5"] - 0.15],
       [CARD("dark_campbell.jpg"), CARD("quote_murder.jpg")])
# k-5 the numbers, on the diary page; then the map of 1775 and two cards
t5 = P("k-5|In sixty-five minutes"); tS = WD("k-5", "six"); tTw = P("k-5|Two months later"); t130 = WD("k-5", "hundred", 2); tW = P("k-5|So where")
doc(PS["k-5"] - 0.15, P("k-5|More than six hundred") - 0.1, p510, 990, 6, [(360, 1168, 1660, 62, land("v2-mark-hour-and-five", t5 + 0.1, "marker starts on 'The action continued an hour and five minutes' (done +0.6 s)"), 0.6)], DIARY, top=0.30, dim_above=True)
tHo = P("k-5|Hold on")
doc(P("k-5|More than six hundred") - 0.1, land("v2-back-to-map-march", tHo - 1.45, "cut back to the map: the prisoners' column leaves the ridge") , p510, 2490, 6, [(590, 2674, 1620, 62, land("v2-mark-six-hundred", tS, "marker starts on 'taken prisoners, about six hundred' (done +0.6 s)"), 0.6)], DIARY)
photos(tTw, [land("v2-map-hillsborough", tTw - 0.1, "cut to the 1775 map, pushing in on Hillsborough"), land("v2-130-card", t130, "cut to the card ONLY ABOUT 130"), land("v2-rest-card", tW, "cut to the card SO WHERE DID THE REST GO?"), P("k-6|One week after")],
       [PH(M + "arch_mouzon_hillsborough.jpg", "HILLSBOROUGH, NORTH CAROLINA · MOUZON'S MAP, 1775", (0.5, 0.5), (0.5, 0.5), move="in", depth=False), CARD("dark_130.jpg"), CARD("dark_rest.jpg")])
# k-6 Biggerstaff's: headline, the map, the diary line, Draper's page
t6 = P("k-6|One week after"); tV = P("k-6|the victors put"); tTh = P("k-6|More than thirty"); tNi = P("k-6|Nine were hanged"); t3x = P("k-6|three at a time")
photos(t6, [t6, land("v2-back-to-map-biggerstaffs", tV - 0.1, "cut back to the map: Biggerstaff's, night")], [CARD("dark_week.jpg")])
land("v2-date-card-14-october", t6, "cut to the date card 14 OCTOBER 1780 on the phrase")
doc(tTh - 0.1, t3x - 0.1, p511, 700, 6, [(425, 790, 2110, 62, land("v2-mark-condemed-thirty", tTh + 0.15, "marker starts on 'They condemed thirty—in the evening they began to execute' (done +0.9 s)"), 0.9),
                                          (425, 866, 1790, 62, land("v2-mark-six-others", tNi + 0.1, "marker starts on 'Mills, Capt. Wilson, Capt. Chitwood, and six others' (done +0.8 s)"), 0.8)], "ALLAIRE'S DIARY, 14 OCTOBER 1780 · PRINTED 1881")
doc(t3x - 0.1, PS["k-7"] - 0.15, p340, 930, 5, [(735, 1056, 2040, 70, land("v2-mark-three-at-a-time", t3x + 0.1, "marker starts on 'They were swung off three at a time' (done +0.6 s)"), 0.6)], "L. C. DRAPER, KING'S MOUNTAIN AND ITS HEROES, 1881")
# k-7 the monument engraving (later material), then the map title, then the chapter card in the archive frame
t7 = P("k-7|Everyone remembers"); tSt = P("k-7|This is the story"); tTh2 = P("k-7|with a threat"); tFS = P("k-7|fire and sword")
photos(t7, [PS["k-7"] - 0.15, tSt - 0.15], [PH(M + "arch_monument_1881.jpg", "THE MONUMENT AT KINGS MOUNTAIN · ENGRAVING, 1881", (0.5, 0.42), (0.5, 0.5), move="in", depth=False)])
tB = P("k-7|And it begins")
photos(tB, [land("v2-map-king-mountain", tB - 0.1, "cut to the 1775 map: the printed words King Mountain"), land("v2-chapter-card", tFS, "cut to the chapter card CHAPTER 1 / FIRE AND SWORD"), TM["duration"] + 0.04],
       [PH(M + "arch_mouzon_kingmountain.jpg", "\"KING MOUNTAIN\" · MOUZON'S MAP OF THE CAROLINAS, 1775", (0.5, 0.5), (0.5, 0.5), move="in", depth=False), CARD("dark_chapter1.jpg")])

if __name__ == "__main__":
    BLOCKS.sort(key=lambda b: b[0]); tot = fr(TM["duration"] + 0.04); parts, cur = [], 0
    for k, (t0, t1, build) in enumerate(BLOCKS):
        f0, f1 = fr(t0), min(fr(t1), tot); assert f0 >= cur, ("overlap", k, t0)
        if f0 > cur: parts.append(("v1", cur, f0))
        seg = f"{B}/a{k:02d}_{f0}_{f1}.mp4"
        if not have(seg) or os.environ.get("FORCE"): build(seg, (f1 - f0) / FPS)
        parts.append(("arch", seg, f1 - f0)); cur = f1
    if cur < tot: parts.append(("v1", cur, tot))
    if V1 == "none": print("archive blocks pre-built:", len(BLOCKS)); sys.exit(0)
    lst = []
    for k, p in enumerate(parts):
        if p[0] == "v1":
            seg = f"{B}/m{k:02d}_{p[1]}_{p[2]}.mp4"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V1, "-vf", f"trim=start_frame={p[1]}:end_frame={p[2]},setpts=PTS-STARTPTS", *enc, seg], check=True)
        else:
            seg = p[1][:-4] + "_n.mp4"; dip = ",fade=in:st=0:d=0.2" if k and parts[k - 1][0] == "v1" else ""   # a 6-frame lift out of black when an archive block follows the bright map
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p[1], "-frames:v", str(p[2]), "-vf", f"scale={W}:{H},tpad=stop_mode=clone:stop_duration=1" + dip, *enc, seg], check=True)
        lst.append(seg)
    open(f"{B}/list.txt", "w").write("".join(f"file '{os.path.abspath(s)}'\n" for s in lst))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{B}/list.txt", "-c", "copy", OUT], check=True)
    json.dump({"land": sorted(LAND, key=lambda c: c["t"]), "blocks": [[round(a, 3), round(b, 3)] for a, b, _ in BLOCKS]}, open("build/v2_land.json", "w"), indent=1)
    print("V2:", [(p[0], p[1] if p[0] == "v1" else os.path.basename(p[1]), p[2]) for p in parts])
