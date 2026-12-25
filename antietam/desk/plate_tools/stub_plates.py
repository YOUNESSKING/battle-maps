"""Stand-in pictures for plates that are not rendered yet: the flat sheet warped to where the print will be (needs only the .corners.json). For checking
scenes before the Blender batch is done. usage: PLATES_DIR=<stub dir> python3 desk/plate_tools/render_plates.py --corners && PLATES_DIR=<stub dir> python3 desk/plate_tools/stub_plates.py"""
import json, os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render_plates as R
Image.MAX_IMAGE_PIXELS = None
for n, p in json.load(open(f"{R.K}/plates.json"))["plates"].items():
    o = f"{R.PD}/{n}"; c = json.load(open(o + ".corners.json")); w, h = c["width"], c["height"]; M = np.array(c["flat_mapping"]["through_print_corners_flat"]["matrix_print_unit_square_to_pixels"]) @ np.diag([1 / 5760, 1 / 3240, 1]); I = np.linalg.inv(np.diag([1920 / w, 1080 / h, 1]) @ M); I /= I[2, 2]
    s = Image.open(R.sheet(n, p)).convert("RGBA").resize((2880, 1620)); Q = np.diag([.5, .5, 1]) @ I; Q /= Q[2, 2]; im = s.transform((1920, 1080), Image.PERSPECTIVE, tuple(Q.ravel()[:8]), Image.BILINEAR); b = Image.new("RGBA", im.size, (38, 24, 16, 255)); b.alpha_composite(im); b.convert("RGB").resize((w, h)).save(o + ".jpg", quality=80); print("stub", n)
