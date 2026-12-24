"""Old sheet beside new sheet (STYLE_LOCK 2j) at the same framing, names and symbols sized by the kit's own rule (plScale). usage: python3 desk/proof_2j.py  -> build/sheets/sheets_2j_proof.jpg"""
import json, os
from PIL import Image, ImageDraw, ImageFont
K = os.path.dirname(os.path.abspath(__file__)); KM = os.path.dirname(K); L = Image.LANCZOS; D = os.environ.get("STILLS", "")
F = lambda s: ImageFont.truetype(f"{KM}/kit/fonts/eb-garamond-latin-600-normal.ttf", s)
def view(d, box, W, only=None):
    x0, y0, w = box; H = round(W * 9 / 16); s = W / (2 * w) * 1920 / W; o = W / 1920; im = Image.open(f"{d}/sheet.jpg").crop((2 * x0, 2 * y0, 2 * (x0 + w), 2 * y0 + round(2 * w * 9 / 16))).resize((W, H), L).convert("RGBA"); k = min(1.15, max(.42, (.30 / s) ** .7)) * s * o; u = s * o
    J = json.load(open(f"{d}/places.json"))
    for pas in (0, 1):
        for p in J["places"]:
            x, y = (p["x"] - 2 * x0) * u, (p["y"] - 2 * y0) * u
            if pas == 0: i = Image.open(f"{d}/{p['sym']}").convert("RGBA"); wd = max(1, round(p["w"] * k)); i = i.resize((wd, max(1, round(wd * p.get("ar", 1)))), L); X, Y = x - i.width / 2, y - i.height / 2
            else:
                if not p.get("label") or (only and p["key"] not in only): continue
                i = Image.open(f"{d}/{p['label']}").convert("RGBA"); i = i.resize((round(i.width * k), round(i.height * k)), L); lx, ly = p.get("lab", (0, 0)); sd = p["side"]; h = p["w"] * p.get("ar", 1)
                X = x + lx * u + (-p["ax"] + p["ldx"]) * k; Y = y + ly * u + ((-p["ay"] if sd == "at" else -h / 2 - p["lh"] + 10 if sd == "above" else h / 2 - 6) + p["ldy"]) * k
                if X < 0 or Y < 0 or X + i.width > W or Y + i.height > H: continue             # the kit's rule: a name is whole or not there
            b = Image.new("RGBA", im.size, (0, 0, 0, 0)); b.paste(i, (round(X), round(Y))); im.alpha_composite(b)
    return im.convert("RGB")
if __name__ == "__main__":
    W = 1500; H = 844; PRINTED = {"carolinas": ("sycamore_shoals", "gilbert_town", "charlotte", "bethabara", "hillsborough"), "kmwide": ("gilbert_town", "charlotte"), "east": ("charlotte", "yorktown", "philadelphia", "new_york", "charleston")}; rows = [("THE CAROLINAS SHEET, WHOLE", "carolinas", (0, 0, 2880)), ("THE CAROLINAS SHEET, CLOSER", "carolinas", (850, 500, 850)), ("THE BORDER SHEET (kmwide), WHOLE", "kmwide", (0, 0, 2880)), ("THE EASTERN SHEET, WHOLE", "east", (0, 0, 2880)), ("THE EASTERN SHEET, CLOSER", "east", (1180, 720, 1000))]
    st = [("ON THE DESK, HOME VIEW (film scene f1; names land on their words)", "0.5"), ("ON THE DESK, IN THE SCENE (f1 at “Charlotte”)", "46")] if D else []; S = Image.new("RGB", (2 * W + 60, (len(rows) + len(st)) * (H + 70) + 80), (22, 20, 18)); d = ImageDraw.Draw(S); [d.text((20 + i * (W + 20), 14), t, font=F(46), fill=(240, 230, 205)) for i, t in enumerate(("OLD", "NEW (look 2j)"))]; y = 80
    for t, m, b in rows:
        d.text((20, y + 6), t, font=F(36), fill=(214, 184, 120)); S.paste(view(f"{K}/sheets_old/{m}", b, W), (20, y + 54)); S.paste(view(f"{K}/sheets/{m}", b, W, PRINTED[m]), (W + 40, y + 54)); y += H + 70
    for t, n in st: d.text((20, y + 6), t, font=F(36), fill=(214, 184, 120)); [S.paste(Image.open(f"{D}/st_{q}_{n}.png").resize((W, H), L), (20 + i * (W + 20), y + 54)) for i, q in enumerate("on")]; y += H + 70
    S.save(f"{KM}/build/sheets/sheets_2j_proof.jpg", quality=88); print(S.size)
