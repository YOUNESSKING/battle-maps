"""Build archive.json + archive_inserts.json for Battle 29 (Geronimo), a copy of littlebighorn/tools/make_archive_lb.py.
Each archive paragraph = shots; each shot starts on its spoken cue phrase (must exist verbatim in the paragraph text).
Cue time: the word's start in build/words_arch.json (faster-whisper base.en word timestamps of audio/voice.wav, made once by
this script with --words), aligned to the script text; fallback = character position x speaking time (the #27 method).
Shots >= 2.6 s; framed photos/quote cards longer than 11 s are split in two framings. Run from geronimo/: python3 tools/make_archive_ge.py
Labels: checked against research/FACT_NOTES_part1/2 + FACTCHECK_A (e.g. the kneeling portrait = A. F. Randall 1886 per LoC, label without
a photographer; Fly's March 1886 Embudos photos are the only known photographs of Apaches still at war)."""
import json, re, sys, difflib, os
T = json.load(open("audio/timing.json"))["paragraphs"]
key = lambda p: p["tag"].split("|")[0].replace("MAP:", "").replace("ARCHIVE:", "").strip()
idx = {key(p): i for i, p in enumerate(T)}
M = "assets/media/"

if "--words" in sys.argv or not os.path.exists("build/words_arch.json"):
    import soundfile as sf, numpy as np, scipy.signal as ss
    from faster_whisper import WhisperModel
    a, sr = sf.read("audio/voice.wav", dtype="float32"); a = a.mean(1) if a.ndim > 1 else a
    m = WhisperModel("base.en", device="cpu", compute_type="int8"); W = {}
    for k in ["c-4", "ch1-5", "ch3-3", "ch4-2", "ch4-6", "ch5-4", "ch6-2", "ch6-5", "ch7-3", "ch7-5", "ch8-2", "ch8-5", "ch6-6", "ch7-6", "ch8-4", "ch7-4"]:
        i = idx[k]; seg = a[int(T[i]["start"] * sr):int(T[i + 1]["start"] * sr)]
        segs, _ = m.transcribe(ss.resample_poly(seg, 2, 3).astype(np.float32), word_timestamps=True, language="en", beam_size=5)
        W[k] = [(x.word.strip(), round(x.start, 2), round(x.end, 2)) for sg in segs for x in sg.words]
    json.dump(W, open("build/words_arch.json", "w"))
WORDS = json.load(open("build/words_arch.json"))

def norm(w): return re.sub(r"[^a-z0-9]", "", w.lower())
def cue_time(k, cue):
    """seconds after the paragraph start at which the cue phrase is spoken"""
    p = T[idx[k]]; text = p["text"]; c = text.find(cue); assert c >= 0, (k, cue)
    speak = p["end"] - p["start"]; est = speak * c / len(text)
    toks = [(m.start(), norm(m.group())) for m in re.finditer(r"\S+", text)]
    ti = max(j for j, (s, _) in enumerate(toks) if s <= c) if c > 0 else 0
    ws = WORDS.get(k)
    if not ws: return est, est
    sm = difflib.SequenceMatcher(None, [t for _, t in toks], [norm(w[0]) for w in ws], autojunk=False)
    mp = {}
    for b in sm.get_matching_blocks():
        for n in range(b.size): mp[b.a + n] = b.b + n
    for j in range(ti, min(ti + 3, len(toks))):   # the cue word itself (or the next matched one, minus its offset)
        if j in mp:
            t = ws[mp[j]][1]
            if j > ti: t -= 0.3 * (j - ti)
            return t, est
    return est, est

def P(f, label=None, focus=(0.5, 0.4), start=None, move="in", trim=None):
    d = {"photo": M + f, "move": move, "focus": list(focus), "depth": True, "frame": True}
    if label: d["label"] = label
    if start: d["start"] = list(start)
    if trim is not None: d["trim"] = trim
    return d
def CARD(f, move="in"): return {"photo": M + f, "move": move, "focus": [0.5, 0.36 if "headline_" in f else 0.5]}

ST = [0.05, 0.15, 0.5, 0.15]   # left half of a stereograph card
A = {
 "c-4": [(None, P("arch_geronimo_1886.jpg", "GERONIMO · PHOTOGRAPH, 1886", (0.5, 0.38), (0.5, 0.38))),
         (("prisoner of war for", 0.15), CARD("headline_pow.jpg")),
         ("He rode in a President's", P("arch_inaugural_chiefs_review_1905.jpg", "INAUGURAL PARADE · WASHINGTON, 4 MARCH 1905", (0.45, 0.72), (0.5, 0.55), trim=[0.07, 0.08, 0.52, 0.16])),
         ("He sold his autograph", P("arch_geronimo_worlds_fair_1904.jpg", "GERONIMO · WORLD'S FAIR, ST. LOUIS, 1904", (0.5, 0.3), (0.5, 0.33), trim=ST)),
         ("And when he died", P("arch_geronimo_halflength_1907.jpg", "GERONIMO · PHOTOGRAPH, 1907", (0.5, 0.46), (0.5, 0.43), trim=[0.12, 0.1, 0.12, 0.2])),
         ("that promise from Skeleton Canyon", CARD("dark_promise.jpg")),
         ("and the answer didn't come", P("arch_geronimo_1904_b.jpg", "GERONIMO · PHOTOGRAPH BY THE GERHARD SISTERS, 1904", (0.5, 0.33), (0.5, 0.4), move="out"))],
 "ch1-5": [(None, P("arch_fly_camp_1886.jpg", "GERONIMO'S CAMP · PHOTOGRAPH BY C. S. FLY, MARCH 1886", (0.5, 0.5), move="right")),
         ("his pictures are the only known", P("arch_fly_geronimo_son_braves.jpg", "GERONIMO (RIGHT), HIS SON AND TWO OF HIS MEN · C. S. FLY, 1886", (0.72, 0.38), (0.5, 0.45))),
         ("Crook's terms were", P("arch_fly_council_crook.jpg", "CROOK AND GERONIMO IN COUNCIL · CAÑÓN DE LOS EMBUDOS, MARCH 1886", (0.5, 0.42), trim=[0.03, 0.03, 0.03, 0.1])),
         ("and then come back", P("arch_fly_geronimo_naiche_mounted.jpg", "GERONIMO AND NAICHE ON HORSEBACK · MARCH 1886", (0.45, 0.4), (0.5, 0.45))),
         ("Once I moved about", CARD("quote_wind.jpg"))],
 "ch3-3": [(None, P("arch_gatewood.jpg", "LT. CHARLES B. GATEWOOD · 6TH CAVALRY", (0.5, 0.27), (0.5, 0.24))),
         ("Geronimo set down his rifle", P("arch_fly_geronimo_standing.jpg", "GERONIMO · PHOTOGRAPH BY C. S. FLY, MARCH 1886", (0.5, 0.17), (0.5, 0.25))),
         ("Surrender, he said", CARD("quote_terms.jpg")),
         ("Geronimo's answer", CARD("quote_answer.jpg"))],
 "ch4-2": [(None, P("arch_book_title_page_1906.jpg", "GERONIMO'S STORY OF HIS LIFE · 1906", (0.5, 0.21), (0.5, 0.2))),
         ("We placed a large stone", CARD("quote_stone.jpg")),
         ("Miles swept a patch", P("arch_miles_1898.jpg", "GEN. NELSON A. MILES", (0.5, 0.42), (0.5, 0.45), trim=[0.1, 0.12, 0.1, 0.12])),
         ("Your past deeds", CARD("quote_wiped.jpg")),
         ("A few weeks later", P("arch_naiche_1898.jpg", "NAICHE · PHOTOGRAPH, 1898", (0.5, 0.43), (0.5, 0.42), trim=[0.08, 0.06, 0.08, 0.06])),
         ("lay down your arms", CARD("quote_fivedays.jpg"))],
 "ch4-6": [(None, CARD("quote_drum.jpg")),
         ("The Army had never caught him", P("arch_prisoners_train_nueces_1886.jpg", "THE PRISONERS · NUECES RIVER, TEXAS, 10 SEPTEMBER 1886", (0.55, 0.6), (0.5, 0.55), move="right")),
         ("going to Florida", CARD("headline_florida.jpg"))],
 "ch5-4": [(None, P("arch_print_scouts_trail_1886.jpg", "\"INDIAN SCOUTS ON GERONIMO'S TRAIL\" · HARPER'S WEEKLY, 1886", (0.5, 0.55), (0.5, 0.5), trim=[0.04, 0.17, 0.04, 0.04])),
         ("including Kayitah and Martine", P("arch_kayitah_martine.jpg", "KAYITAH AND MARTINE · PHOTOGRAPHED YEARS LATER", (0.5, 0.35), (0.5, 0.5), trim=[0.03, 0.07, 0.03, 0.12])),
         ("were shipped east", P("arch_fort_marion_1880s.jpg", "FORT MARION · ST. AUGUSTINE, FLORIDA", (0.5, 0.45), move="right")),
         ("A former scout sergeant", P("arch_chatto_1884.jpg", "CHATTO · PHOTOGRAPH BY A. F. RANDALL, 1884", (0.5, 0.32), (0.5, 0.33))),
         ("Years later, holding out", P("arch_crook.jpg", "GEN. GEORGE CROOK", (0.5, 0.33), (0.5, 0.38))),
         ("why did they give me", CARD("quote_chatto.jpg"))],
 "ch6-2": [(None, P("arch_carlisle_school_grounds_c1885.jpg", "CARLISLE INDIAN INDUSTRIAL SCHOOL · PENNSYLVANIA, c. 1885", (0.5, 0.5), move="right")),
         ("he believed in immersing", CARD("quote_pratt.jpg")),
         ("The school photographed", P("arch_carlisle_chiricahua_arrival.jpg", "CHIRICAHUA STUDENTS ON ARRIVAL · CARLISLE, NOVEMBER 1886", (0.5, 0.45))),
         ("and again four months later", P("arch_carlisle_chiricahua_4months.jpg", "FOUR MONTHS LATER · CARLISLE, 1887", (0.5, 0.45))),
         ("Among them were Asa Daklugie", P("arch_carlisle_pow_arrived_1887.jpg", "CHIRICAHUA PRISONERS OF WAR ARRIVING AT CARLISLE · 1887", (0.5, 0.45), move="out"))],
 "ch6-5": [(None, P("arch_mount_vernon_apaches_circle.jpg", "APACHE PRISONERS · MOUNT VERNON BARRACKS, ALABAMA, c. 1890", (0.5, 0.5))),
         ("We had thought", CARD("quote_chihuahua.jpg")),
         ("The Army made Geronimo", P("arch_geronimo_mount_vernon.jpg", "GERONIMO · MOUNT VERNON BARRACKS, c. 1890", (0.5, 0.33), (0.5, 0.36))),
         ("In eighteen ninety-one", P("arch_mount_vernon_apache_company_1892.jpg", "APACHE SOLDIERS · MOUNT VERNON BARRACKS, 1892", (0.5, 0.62), move="right")),
         ("prisoners of war, in American uniform", P("arch_mount_vernon_chiefs_group.jpg", "CHIHUAHUA, NAICHE, LOCO, NANA AND GERONIMO · MOUNT VERNON", (0.55, 0.45))),
         ("a young Army doctor named Walter Reed", P("arch_walter_reed.jpg", "WALTER REED · LATER PHOTOGRAPH, c. 1900", (0.5, 0.3), (0.5, 0.35)))],
 "ch7-3": [(None, P("arch_geronimo_omaha_1898_b.jpg", "GERONIMO · PHOTOGRAPH, 1898", (0.5, 0.42), (0.5, 0.42), trim=[0.06, 0.05, 0.06, 0.08])),
         ("in Omaha", P("arch_indian_congress_review_1898.jpg", "INDIAN CONGRESS · TRANS-MISSISSIPPI EXPOSITION, OMAHA, 1898", (0.5, 0.6), move="right", trim=[0.04, 0.05, 0.06, 0.06])),
         ("at the Pan-American Exposition", P("arch_geronimo_1901.jpg", "GERONIMO · BUFFALO, 1901 · PHOTOGRAPH BY C. D. ARNOLD", (0.45, 0.4), (0.45, 0.42), trim=[0.06, 0.04, 0.06, 0.08])),
         ("and for six months", P("arch_geronimo_stlouis_fair_1904.jpg", "GERONIMO AND APACHES · WORLD'S FAIR, ST. LOUIS, 1904", (0.4, 0.35), (0.5, 0.45), trim=[0.15, 0.17, 0.15, 0.25])),
         ("At St. Louis he sold", P("arch_geronimo_1904_c.jpg", "GERONIMO · PHOTOGRAPH, 1904", (0.45, 0.25), (0.45, 0.3), trim=[0.06, 0.05, 0.06, 0.1])),
         ("He signed his name", P("arch_geronimo_bow_stlouis_1904.jpg", "GERONIMO · ST. LOUIS, 1904 · PHOTOGRAPH BY W. H. RAU", (0.55, 0.3), (0.5, 0.35), trim=[0.04, 0.03, 0.04, 0.14])),
         ("Nelson Miles again", P("arch_miles_1898.jpg", "GEN. NELSON A. MILES", (0.5, 0.42), (0.5, 0.45), move="out", trim=[0.1, 0.12, 0.1, 0.12])),
         ("Another witness said", P("arch_geronimo_rinehart_1898.jpg", "GERONIMO · OMAHA, 1898 · RINEHART STUDIO", (0.5, 0.36), (0.5, 0.38))),
         ("In nineteen oh three", P("arch_apache_mission_fort_sill.jpg", "THE APACHE MISSION · FORT SILL", (0.5, 0.5), move="right")),
         ("I am glad I went", CARD("quote_fair.jpg"))],
 "ch7-5": [(None, P("arch_geronimo_standing_1903.jpg", "GERONIMO · PHOTOGRAPH, 1903", (0.5, 0.22), (0.5, 0.26))),
         ("Great Father", CARD("quote_ropes.jpg")),
         ("Roosevelt said no", P("arch_roosevelt_1905.jpg", "PRESIDENT THEODORE ROOSEVELT · 1905", (0.5, 0.3), (0.5, 0.33)))],
 "ch8-2": [(None, P("arch_news_death_ardmoreite_1909.jpg", "THE DAILY ARDMOREITE · ARDMORE, OKLAHOMA, 18 FEBRUARY 1909", (0.37, 0.72), (0.45, 0.5), trim=[0.0, 0.0, 0.0, 0.79])),
         ("his kinsman Asa Daklugie", P("arch_daklugie_family_1906.jpg", "ASA DAKLUGIE, HIS WIFE AND CHILDREN · 1906", (0.37, 0.27), (0.45, 0.3), trim=[0.095, 0.105, 0.165, 0.18])),
         ("There is also a story", P("arch_geronimo_grave_highsmith_2020.jpg", "GERONIMO'S GRAVE · FORT SILL · PHOTOGRAPH, 2020", (0.48, 0.5), move="out")),
         ("Nothing has ever been proved", CARD("dark_neverproved.jpg"))],
 "ch8-5": [(None, P("arch_apache_camp_fort_sill.jpg", "A CHIRICAHUA FAMILY · FORT SILL", (0.6, 0.45), (0.5, 0.5))),
         ("In nineteen forty", P("arch_paratroopers_benning_1942_door.jpg", "PARATROOPERS · FORT BENNING, GEORGIA · PHOTOGRAPH, 1942", (0.45, 0.45), trim=[0.04, 0.06, 0.04, 0.04])),
         ("shouted the name", CARD("dark_shout.jpg")),
         ("The others copied him", P("arch_paratroopers_benning_1942_chutes.jpg", None, (0.6, 0.35), (0.5, 0.5), move="out", trim=[0.04, 0.06, 0.04, 0.04]))],
}
# short archive blocks inside MAP paragraphs (assemble_full.py places them by character position: from .. to + 0.4 s)
INS = {
 "ch7-4": ("replied: I wanted to give", "a good show.", [P("arch_six_chiefs_geronimo_c1905.jpg", "SIX CHIEFS OF THE INAUGURAL PARADE · PHOTOGRAPH BY E. S. CURTIS, 1905", (0.5, 0.4), (0.5, 0.45), trim=[0.15, 0.13, 0.15, 0.25])]),
 "ch6-6": ("Among the dead, it is said, was Lozen", "Victorio's sister.", [CARD("dark_lozen.jpg")]),
 "ch7-6": ("to a local school superintendent", "translating.", [P("arch_book_how_made.jpg", "GERONIMO TELLS HIS STORY, WITH S. M. BARRETT AND ASA DAKLUGIE · 1906", (0.55, 0.3), (0.5, 0.4))]),
 "ch8-4": ("Naiche lived at Mescalero", "until nineteen nineteen,", [P("arch_naiche_c1905.jpg", "NAICHE · PHOTOGRAPH, c. 1906", (0.5, 0.25), (0.5, 0.3))]),
}

out, report = {}, []
for k, shots in A.items():
    i = idx[k]; p = T[i]; slot = T[i + 1]["start"] - p["start"]
    ts = []
    for cue, sh in shots:
        if cue is None: ts.append(0.0); continue
        off = 0.0
        if isinstance(cue, tuple): cue, off = cue
        t, est = cue_time(k, cue)
        t = round(t - 0.1 + off, 2)
        if ts and t < ts[-1] + 2.6: print(f"  !! {k} '{cue}' pushed {t} -> {ts[-1] + 2.6:.2f}")
        ts.append(round(max(t, ts[-1] + 2.6), 2))
        if abs(t + 0.1 - est) > 1.5: print(f"  (whisper {t + 0.1:.2f} vs char-estimate {est:.2f} for '{cue}')")
    lst = []
    for j, (cue, sh) in enumerate(shots):
        d = (ts[j + 1] if j + 1 < len(shots) else slot) - ts[j]
        lst.append(dict(sh, dur=round(d, 2)))
        report.append(dict(para=k, idx=i, t=ts[j], abs=round(p["start"] + ts[j], 2), dur=round(d, 2), cue=(cue if isinstance(cue, str) else (cue[0] if cue else None)) or "(start)", shot=dict(sh)))
    sp = []
    for s in lst:
        if s["dur"] > 11 and "headline_" not in s["photo"] and "dark_" not in s["photo"] and s.get("frame"):
            a = dict(s, dur=round(s["dur"] / 2, 2)); b = dict(s, dur=round(s["dur"] - a["dur"], 2)); b.pop("label", None)
            b["move"] = {"in": "out", "out": "in", "left": "right", "right": "left", "up": "down", "down": "up"}[s["move"]]; sp += [a, b]
        else: sp.append(s)
    out[str(i)] = sp
    print(k, i, [(round(t, 1), round(s["dur"], 1)) for t, s in zip(ts, lst)])
json.dump(out, open("archive.json", "w"), indent=1)

ins = {}
for k, (fr, to, shots) in INS.items():
    i = idx[k]; p = T[i]; txt = p["text"]; dur = T[i + 1]["start"] - p["start"]
    assert fr in txt and to in txt, (k, fr, to)
    ta = dur * txt.index(fr) / len(txt); tb = min(dur, dur * (txt.index(to) + len(to)) / len(txt) + 0.4)
    wt, _ = cue_time(k, fr); we, _ = cue_time(k, to)
    print(f"insert {k}: {ta:.2f}-{tb:.2f} s ({tb - ta:.1f} s) | spoken '{fr[:24]}' at {wt:.2f}, '{to}' at {we:.2f}")
    ins[k] = {"from": fr, "to": to, "shots": shots}
    for sh in shots: report.append(dict(para=k + " (insert)", idx=i, t=round(ta, 2), abs=round(p["start"] + ta, 2), dur=round(tb - ta, 2), cue=fr, shot=sh))
json.dump(ins, open("archive_inserts.json", "w"), indent=1)
json.dump(report, open("build/archive_report.json", "w"), indent=1)
