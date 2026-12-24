# find every First National pennant (Confederate banner) in a rendered scene: python3 detect.py FILM_DIR scene... -> $OUT/<film>_<scene>.json (OUT outside the repo)
import cv2, sys, json, numpy as np, subprocess, os
film = sys.argv[1]; name = os.path.basename(film.rstrip("/"))
T = cv2.imread(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pennant_tpl.png"))
scales = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3, 1.5, 1.8]
tpls = [cv2.resize(T, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC) for s in scales]
for sc in sys.argv[2:]:
    cap = cv2.VideoCapture(f"{film}/renders_full/{sc}.mp4"); n = int(cap.get(7)); hits = []
    for f in range(0, n, 15):
        cap.set(1, f); ok, im = cap.read()
        if not ok: break
        best = []
        for s, t in zip(scales, tpls):
            r = cv2.matchTemplate(im, t, cv2.TM_CCOEFF_NORMED)
            while True:
                _, v, _, p = cv2.minMaxLoc(r)
                if v < 0.72: break
                best.append((float(v), p[0], p[1], t.shape[1], t.shape[0]))
                cv2.rectangle(r, (p[0] - 40, p[1] - 40), (p[0] + 40, p[1] + 40), -1, -1)
        keep = []
        for b in sorted(best, reverse=True):
            if all(abs(b[1] - k[1]) > 50 or abs(b[2] - k[2]) > 50 for k in keep): keep.append(b)
        for b in keep: hits.append([f, *b])
    json.dump(hits, open(f"{os.environ.get('OUT', '.')}/{name}_{sc}.json", "w")); 
    print(sc, n, "frames; hit frames", len({h[0] for h in hits}), "max per frame", max([sum(1 for h in hits if h[0] == f) for f in {h[0] for h in hits}] or [0]))
