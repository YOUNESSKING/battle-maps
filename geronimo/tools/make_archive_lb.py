"""Build archive.json for Battle 27: each archive paragraph = shots, each shot starts on its cue phrase (character position x paragraph time)."""
import json
T = json.load(open("audio/timing.json"))["paragraphs"]
key = lambda p: p["tag"].split("|")[0].replace("MAP:", "").replace("ARCHIVE:", "").strip()
idx = {key(p): i for i, p in enumerate(T)}
M = "assets/media/"
def P(f, label=None, focus=(0.5, 0.4), start=None, move="in", frame=True, depth=True):
    d = {"photo": M + f, "move": move, "focus": list(focus), "depth": depth, "frame": frame}
    if label: d["label"] = label
    if start: d["start"] = list(start)
    return d
def H(f): return {"photo": M + f, "move": "in", "focus": [0.5, 0.45]}
def CARD(f): return {"photo": M + f, "move": "in", "focus": [0.5, 0.5]}
# para -> list of (cue phrase or None for t=0, shot)
A = {
 "c-4": [(None, P("arch_expedition_1874_camp.jpg", "THE BLACK HILLS · PHOTOGRAPH BY W. H. ILLINGWORTH, 1874", (0.5, 0.5), move="right")),
         ("The Supreme Court", H("headline_court1980.jpg")),
         ("That money is still", P("arch_supreme_court.jpg", "THE SUPREME COURT · WASHINGTON", (0.5, 0.45)))],
 "ch1-3": [(None, H("headline_greasygrass.jpg")),
         ("Sitting Bull, the Hunkpapa", P("arch_sitting_bull_barry1883.jpg", "SITTING BULL · HUNKPAPA LAKOTA · PHOTOGRAPH, c. 1883", (0.5, 0.3), (0.5, 0.28))),
         ("Gall, a Hunkpapa", P("arch_gall_loc.jpg", "GALL · HUNKPAPA LAKOTA · PHOTOGRAPH, c. 1880s", (0.5, 0.2), (0.5, 0.18))),
         ("Two Moons of", P("arch_two_moons.jpg", "TWO MOONS · NORTHERN CHEYENNE · PHOTOGRAPH, c. 1910", (0.5, 0.24), (0.5, 0.22))),
         ("And an Oglala", CARD("dark_crazyhorse.jpg"))],
 "ch1-6": [(None, P("arch_two_moons.jpg", "TWO MOONS · NORTHERN CHEYENNE · PHOTOGRAPH, c. 1910", (0.5, 0.24), (0.5, 0.22), move="out")),
         ("The shooting was quick", CARD("quote_twomoons.jpg"))],
 "ch2-6": [(None, P("arch_terry.jpg", "BRIG. GEN. ALFRED TERRY", (0.5, 0.3), (0.5, 0.28))),
         ("It is my painful duty", P("arch_terry_report.jpg", "TERRY'S FIRST REPORT, 27 JUNE 1876 · NATIONAL ARCHIVES", (0.5, 0.3))),
         ("Bradley later wrote", P("arch_custer_battlefield_1894.jpg", "CUSTER'S RIDGE · PHOTOGRAPH, 1894", (0.5, 0.5))),
         ("The next day", P("arch_last_stand_hill.jpg", "THE GRAVES ON THE RIDGE · STEREOGRAPH, c. 1905", (0.5, 0.5)))],
 "ch3-2": [(None, P("arch_far_west_uw.jpg", "THE STEAMER FAR WEST · DRAWING", (0.5, 0.5), move="right")),
         ("In Bismarck,", P("arch_newspaper_masthead.jpg", "BISMARCK WEEKLY TRIBUNE · 12 JULY 1876 · LIBRARY OF CONGRESS", (0.5, 0.5), move="right")),
         ("had ridden with Custer", P("arch_custer_1865.jpg", "GEORGE A. CUSTER · PHOTOGRAPH, 1865", (0.5, 0.3), (0.5, 0.28)))],
 "ch3-4": [(None, H("headline_centennial.jpg")),
         ("The Army's two top generals", P("arch_centennial_main_building.jpg", "MAIN BUILDING · CENTENNIAL EXPOSITION, PHILADELPHIA, 1876", (0.5, 0.5), move="right")),
         (("Within days", 1.8), CARD("quote_slaughter.jpg")),
         ("Sheridan blamed", P("arch_sheridan.jpg", "LT. GEN. PHILIP SHERIDAN · PHOTOGRAPH, 1860s", (0.5, 0.38), (0.5, 0.4), move="out"))],
 "ch4-2": [(None, P("arch_treaty_1868.jpg", "TREATY OF FORT LARAMIE, 1868 · NATIONAL ARCHIVES", (0.5, 0.35))),
         ("Remember that number", CARD("quote_treaty12.jpg"))],
 "ch5-3": [(None, P("arch_slim_buttes_stretcher.jpg", "SLIM BUTTES, DAKOTA TERRITORY · PHOTOGRAPH BY S. J. MORROW, 1876", (0.5, 0.55))),
         ("the wounded dragged", P("arch_starvation_march.jpg", "CROOK'S COLUMN · PHOTOGRAPH BY S. J. MORROW, 1876", (0.5, 0.5)))],
 "ch6-2": [(None, H("headline_robinson.jpg")),
         ("made him the most famous", P("arch_red_cloud_agency.jpg", "LAKOTA CAMP NEAR THE AGENCIES · 1870s · NATIONAL ARCHIVES", (0.5, 0.5), move="right")),
         ("Crazy Horse had nothing", CARD("dark_crazyhorse.jpg")),
         ("go north to Sitting Bull", P("arch_sitting_bull_1881_calumet.jpg", "SITTING BULL · PHOTOGRAPH, c. 1881", (0.5, 0.3), (0.5, 0.28))),
         ("General Crook agreed", P("arch_crook.jpg", "BRIG. GEN. GEORGE CROOK", (0.5, 0.3), (0.5, 0.28)))],
 "ch6-5": [(None, CARD("dark_crazyhorse_end.jpg")),
         ("and there is no photograph", CARD("dark_crazyhorse.jpg")),
         ("And there was one great leader", P("arch_sitting_bull_barry1883.jpg", "SITTING BULL · PHOTOGRAPH, c. 1883", (0.5, 0.3), (0.5, 0.28)))],
 "ch7-3": [(None, P("arch_sitting_bull_1881_calumet.jpg", "SITTING BULL · PHOTOGRAPH, c. 1881", (0.5, 0.3), (0.5, 0.28), move="out")),
         ("And the buffalo were disappearing", P("arch_buffalo_skulls.jpg", "BUFFALO SKULLS · PHOTOGRAPH, c. 1892", (0.5, 0.5), move="out")),
         (("In July of that year", 1.6), P("arch_red_cloud_agency.jpg", "LAKOTA LODGES · 1870s · NATIONAL ARCHIVES", (0.5, 0.5), move="right")),
         ("Sitting Bull's friend", P("arch_sitting_bull_notman1885.jpg", "SITTING BULL · PHOTOGRAPH BY W. NOTMAN, 1885", (0.5, 0.36), (0.5, 0.36)))],
 "ch7-5": [(None, H("headline_buford.jpg")),
         ("He had been promised", P("arch_sitting_bull_1881_calumet.jpg", "SITTING BULL · PHOTOGRAPH, c. 1881", (0.5, 0.35))),
         ("In eighteen eighty-five", P("arch_sitting_bull_buffalo_bill1885.jpg", "SITTING BULL AND BUFFALO BILL · MONTREAL, 1885", (0.5, 0.16), (0.5, 0.16), move="out")),
         ("He hadn't.", P("arch_sitting_bull_notman1885.jpg", "SITTING BULL · PHOTOGRAPH BY W. NOTMAN, 1885", (0.5, 0.36), (0.5, 0.36), move="out"))],
 "ch8-2": [(None, H("headline_reno1879.jpg")),
         ("Reno asked for an inquiry", P("arch_reno.jpg", "MAJ. MARCUS A. RENO · 7TH CAVALRY", (0.5, 0.35), (0.5, 0.3))),
         ("Its verdict", P("arch_reno_inquiry.jpg", "RECORD OF THE RENO COURT OF INQUIRY · 1879", (0.5, 0.3))),
         ("Some officers under him", CARD("quote_renoverdict.jpg")),
         ("In other words", P("arch_reno.jpg", "MAJ. MARCUS A. RENO", (0.5, 0.3), (0.5, 0.35)))],
 "ch8-3": [(None, P("arch_libbie_custer_1865.jpg", "ELIZABETH BACON CUSTER · PHOTOGRAPH, c. 1865", (0.5, 0.3), (0.5, 0.28))),
         ("wrote three books", P("arch_boots_and_saddles.jpg", "\"BOOTS AND SADDLES\" · 1885", (0.5, 0.4))),
         ("While she was alive", P("arch_custer_libbie_1864.jpg", "GEORGE AND ELIZABETH CUSTER · 1864", (0.5, 0.22), (0.5, 0.22), move="out"))],
 "ch8-4": [(None, P("arch_becker_lithograph.jpg", "\"CUSTER'S LAST FIGHT\" · ANHEUSER-BUSCH LITHOGRAPH, 1896", (0.5, 0.45), move="right")),
         ("and for decades", P("arch_becker_lithograph.jpg", "\"CUSTER'S LAST FIGHT\" · 1896", (0.6, 0.6), move="left")),
         ("It is pure legend", P("arch_becker_lithograph.jpg", "\"CUSTER'S LAST FIGHT\" · 1896", (0.42, 0.4))),
         ("The same goes for Comanche", P("arch_comanche.jpg", "COMANCHE · PHOTOGRAPH, 1887", (0.5, 0.5)))],
 "p-1": [(None, P("arch_treaty_1868.jpg", "TREATY OF FORT LARAMIE, 1868 · NATIONAL ARCHIVES", (0.5, 0.4), move="up")),
         ("the Supreme Court decided", H("headline_court1980.jpg")),
         ("By eight votes to one", P("arch_usv_sioux_nation.jpg", "UNITED STATES v. SIOUX NATION OF INDIANS · 448 U.S. 371", (0.5, 0.25), (0.5, 0.2))),
         ("Only Justice", P("arch_supreme_court.jpg", "THE SUPREME COURT · WASHINGTON", (0.5, 0.45))),
         ("The majority quoted", CARD("quote_riperank.jpg"))],
}
out = {}
for k, shots in A.items():
    i = idx[k]; p = T[i]; text = p["text"]; slot = T[i + 1]["start"] - p["start"]; speak = p["end"] - p["start"]
    ts = []
    for cue, sh in shots:
        if cue is None: ts.append(0.0); continue
        off = 0.0
        if isinstance(cue, tuple): cue, off = cue
        c = text.find(cue); assert c >= 0, (k, cue)
        ts.append(max(round(speak * c / len(text) - 0.15 + off, 2), ts[-1] + 2.6))
    lst = []
    for j, (cue, sh) in enumerate(shots):
        d = (ts[j + 1] if j + 1 < len(shots) else slot) - ts[j]
        lst.append(dict(sh, dur=round(d, 2)))
    sp = []
    for s in lst:
        if s["dur"] > 11 and "headline_" not in s["photo"] and "dark_" not in s["photo"] and (s.get("frame") or "quote_" in s["photo"]):
            a = dict(s, dur=round(s["dur"] / 2, 2)); b = dict(s, dur=round(s["dur"] - a["dur"], 2)); b.pop("label", None)
            b["move"] = {"in": "out", "out": "in", "left": "right", "right": "left", "up": "down", "down": "up"}[s["move"]]; sp += [a, b]
        else: sp.append(s)
    out[str(i)] = sp
    print(k, i, [round(s["dur"], 1) for s in lst])
json.dump(out, open("archive.json", "w"), indent=1)
