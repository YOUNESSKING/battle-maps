"""Real book pages for the readings: finds the spoken words on the scanned page (archive.org), cuts the lines round them as a strip, and writes where each line's marker runs.
usage (repo root): python3 stark/tools/page_strips.py [KEY ...]   -> stark/assets/media/doc_<key>.jpg, stark/desk/docs.json   (page scans: public domain books, archive.org)"""
import json, os, re, subprocess, sys, xml.etree.ElementTree as ET
from PIL import Image, ImageFilter
import numpy as np
F = "stark"; X = "/tmp/dj"
Q = json.load(open(f"{F}/desk/docs_src.json")); D = json.load(open(f"{F}/desk/docs.json")) if os.path.exists(f"{F}/desk/docs.json") else {}
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
get = lambda u, o: os.path.exists(o) and os.path.getsize(o) > 9999 or subprocess.run(["curl", "-s", "-L", "--retry", "3", "-A", "map-kit", "-o", o, u])
for k in sys.argv[1:] or Q:
    q = Q[k]; b = q["book"]; get(f"https://archive.org/download/{b}/{b}_djvu.xml", f"{X}/{b}.xml")
    pg = list(ET.parse(f"{X}/{b}.xml").iter("OBJECT"))[q["leaf"]]; pw, ph = int(pg.get("width")), int(pg.get("height"))
    L = [[(n(w.text or ""), [int(v) for v in w.get("coords").split(",")[:4]]) for w in l.iter("WORD")] for l in pg.iter("LINE")]; L = [l for l in L if l]
    flat = [(t, c, i) for i, l in enumerate(L) for t, c in l]; a, z = q["first"].split(), q["last"].split()
    hit = lambda w, s: next((j for j in range(s, len(flat) - len(w) + 1) if all(re.fullmatch(x, flat[j + m][0]) for m, x in enumerate(w))), None)
    i0 = hit(a, 0); i1 = hit(z, i0) + len(z) - 1; img = f"{X}/{b}_{q['leaf']}.jpg"; get(f"https://archive.org/download/{b}/page/n{q['leaf']}_w{pw}.jpg", img)
    im = Image.open(img).convert("RGB"); s = im.width / pw
    if abs(s * ph - im.height) > 6: print("  page size differs", im.size, pw, ph)
    box = lambda ws: [min(c[0] for c in ws), min(min(c[1], c[3]) for c in ws), max(c[2] for c in ws), max(max(c[1], c[3]) for c in ws)]
    rows = sorted({w[2] for w in flat[i0:i1 + 1]}); lo, hi = max(0, rows[0] - q.get("before", 1)), min(len(L) - 1, rows[-1] + q.get("after", 1))
    B = {i: box([c for _, c in L[i]]) for i in range(lo, hi + 1)}; body = [box([c for _, c in l]) for l in L if len(l) > 5]
    x0, x1 = np.percentile([r[0] for r in body], 15), np.percentile([r[2] for r in body], 85); y0, y1 = min(B[i][1] for i in B), max(B[i][3] for i in B); pit = np.median(np.diff([b_[3] for b_ in body])) if len(body) > 2 else 60
    if q.get("own"): x0, x1 = min(B[i][0] for i in rows), max(B[i][2] for i in rows); body = [r for r in body if r[0] > x0 - 40 and r[2] < x1 + 40]
    pit = float(np.median([d for d in np.diff([b_[3] for b_ in body]) if d > 0])); m = 26
    if "x" in q: h_ = box([c_ for _, c_, l in flat[i0:i1 + 1]]); x0, x1 = h_[0] + q["x"][0], h_[2] + q["x"][1]; pit = q.get("pit", pit)
    c = [max(0, x0 - m), max(0, y0 - pit * .22), min(pw, x1 + m), min(ph, y1 + pit * .22)]; st = im.crop([int(v * s) for v in c]); xh = pit / 2.45; k2 = 34 / xh; W = int((c[2] - c[0]) * k2); W = min(W, 1720); k2 = W / (c[2] - c[0]); st = st.resize((W, int((c[3] - c[1]) * k2)), Image.LANCZOS)
    v = np.asarray(st).astype(float); g = v.mean(2); w_ = np.percentile(g, 90); g = np.clip((g - np.percentile(g, 1.5)) / (w_ - np.percentile(g, 1.5)), 0, 1) ** 1.25; out = np.stack([30 + g * (240 - 30), 22 + g * (226 - 22), 14 + g * (196 - 14)], -1); Image.fromarray(out.astype("uint8")).save(f"{F}/assets/media/doc_{k}.jpg", quality=92)
    R = []
    for r in rows:
        ws = [cc for t, cc, l in flat[i0:i1 + 1] if l == r]; bx = box(ws); R.append([round((bx[0] - 6 - c[0]) * k2), round((bx[3] - pit * .78 - c[1]) * k2), round((bx[2] - bx[0] + 12) * k2), round(pit * .92 * k2)])
    words = [" ".join(t for t, _, l in flat[i0:i1 + 1] if l == r) for r in rows]
    D[k] = dict(img=f"doc_{k}.jpg", w=st.width, h=st.height, rects=R, lines=words, cap=q["cap"], xh=round(xh * k2, 1)); print(k, st.size, "xh", round(xh * k2, 1), words)
json.dump(D, open(f"{F}/desk/docs.json", "w"), indent=1, ensure_ascii=False)
