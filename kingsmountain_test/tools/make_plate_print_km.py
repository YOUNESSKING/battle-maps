"""V8: the print for the whole-sheet 3D desk PLATE (tools/first_light/kingsmountain/render_plate.sh --sheet print): our overview sheet 1:1
(5760 x 3240, so sheet px = print px), compass rose and scale bar, the place SYMBOLS printed, the place NAMES left off: the names are laid
on the plate by the composition, so each can step out while a slip or a unit box covers it. usage: python3 tools/make_plate_print_km.py OUT.jpg"""
import sys, json
from PIL import Image
M = "/home/user/battle-maps/kingsmountain_test"; A = f"{M}/v5/assets"; Image.MAX_IMAGE_PIXELS = None
sheet = Image.open(f"{A}/kmwide_towns.jpg").convert("RGBA")
for p in json.load(open(f"{M}/v5/places.json")):
    sym = Image.open(f"{A}/{p['sym']}").convert("RGBA"); w = p["w"]; h = int(sym.height * w / sym.width); sheet.alpha_composite(sym.resize((w, h), Image.LANCZOS), (int(p["x"] - w / 2), int(p["y"] - h / 2)))
sheet.convert("RGB").save(sys.argv[1], quality=93); print("plate print", sys.argv[1], sheet.size)
