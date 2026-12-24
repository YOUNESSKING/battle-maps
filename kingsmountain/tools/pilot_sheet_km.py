"""Proof sheet of the assembled pilot. usage: python3 tools/pilot_sheet_km.py FILM.mp4 OUT.jpg   (tiles 640 x 360 with film time and frame; the last row = whole frames at phone size, 640 px)"""
import cv2, numpy as np, sys
T = [(0, "first frame"), (31, "1780 on its word"), (72, "THE CAROLINAS"), (260, "red boxes drop"), (325, "7 OCTOBER 1780"), (474, "pin + KINGS MOUNTAIN 15.8 s"), (526, "the dive leaves the desk"), (545, "mid-cloud"), (584, "the ring through the cloud"),
     (604, "landing"), (640, "cut to s2"), (893, "the ring closes"), (1072, "volley + smoke"), (1125, "bayonet charge"), (1425, "Ferguson banner"), (1690, "shot at Ferguson"), (1875, "white flags"), (2258, "Campbell banner"), (2325, "the rise"),
     (2341, "back on the desk"), (2390, "the diary, marked"), (2520, "prisoners march"), (2590, "600+ with the ring"), (2680, "130"), (2735, "WHERE DID THE REST GO?"), (2960, "Biggerstaff's"), (3170, "nine hanged, the reading")]
PH = [31, 474, 893, 1425, 2258, 2390]
c = cv2.VideoCapture(sys.argv[1]); C, w, h = 6, 640, 360
def tile(k, s, phone=False):
    c.set(1, k); r, im = c.read(); im = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA); bar = np.full((26, w, 3), (24, 24, 24), np.uint8); cv2.putText(bar, f"{k / 30:.2f} s  f{k}  {s}", (8, 18), 0, .5, (150, 220, 245), 1, cv2.LINE_AA); return np.vstack([bar, im])
t = [tile(*x) for x in T]; t += [np.full_like(t[0], 24)] * (-len(t) % C); t += [tile(k, "PHONE SIZE, view at 100 %") for k in PH]
cv2.imwrite(sys.argv[2], np.vstack([np.hstack(t[i:i + C]) for i in range(0, len(t), C)]), [cv2.IMWRITE_JPEG_QUALITY, 88])
