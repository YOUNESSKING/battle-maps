"""Contact sheet of every archive shot (first and last frame crops as archive_shots.py frames them, label, start time) -> build/archive_sheet.jpg"""
import json, sys
sys.path.insert(0, "tools")
from PIL import Image, ImageDraw, ImageFont
from archive_shots import boxes
R = json.load(open("build/archive_report.json"))
F = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", 15)
F2 = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf", 14)
TW, TH = 320, 180; CW = 2 * TW + 20; CH = TH + 66; COLS = 3
rows = (len(R) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * CW, rows * CH), (28, 26, 24)); d = ImageDraw.Draw(sheet)
def crop(sh, which):
    src = Image.open(sh["photo"]).convert("RGB")
    tr = sh.get("trim", 0.03); tr = [tr] * 4 if isinstance(tr, (int, float)) else tr
    src = src.crop((int(src.width * tr[0]), int(src.height * tr[1]), int(src.width * (1 - tr[2])), int(src.height * (1 - tr[3]))))
    b = boxes(sh.get("move", "in"), sh.get("focus", [0.5, 0.42]), src.width, src.height, 1920, 1080, sh.get("start", (0.5, 0.5)))[which]
    return src.transform((TW, TH), Image.EXTENT, (b[0], b[1], b[0] + b[2], b[1] + b[3]), Image.BICUBIC)
for n, r in enumerate(R):
    x, y = (n % COLS) * CW, (n // COLS) * CH; sh = r["shot"]
    sheet.paste(crop(sh, 0), (x + 5, y + 5)); sheet.paste(crop(sh, 1), (x + TW + 10, y + 5))
    d.text((x + 5, y + TH + 8), f"{r['para']} +{r['t']:.1f}s (abs {r['abs']:.1f}) dur {r['dur']:.1f} | cue: {r['cue'][:34]}", font=F, fill=(240, 210, 120))
    d.text((x + 5, y + TH + 28), (sh.get("label") or "(no label) " + sh["photo"].split("/")[-1])[:88], font=F2, fill=(235, 230, 220))
    d.text((x + 5, y + TH + 46), sh["photo"].split("/")[-1][:60] + "  " + sh.get("move", ""), font=F2, fill=(150, 150, 150))
sheet.save("build/archive_sheet.jpg", quality=85); print(len(R), "shots", sheet.size)
