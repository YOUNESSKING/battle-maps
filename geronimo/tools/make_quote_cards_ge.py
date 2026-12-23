"""Parchment quote cards + dark title cards for the Geronimo archive blocks -> assets/media/quote_<id>.jpg / dark_<id>.jpg
(copy of littlebighorn/tools/make_quote_cards_lb.py; long quotes auto-fit). Quote texts are VERBATIM from the spoken words in script.md
(only the narrator's "he said" / "they said" interjections are left out, and "..." marks a spoken gap)."""
import numpy as np, textwrap
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
M = "/home/user/battle-maps/geronimo/assets/media/"
SI = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"; SR = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
CZ = "/home/user/battle-maps/geronimo/tools/cinzel-600.ttf"
PW, PH = 2400, 1350
Q = lambda s: "\u201c" + s + "\u201d"
QUOTES = {
    "wind": (Q("Once I moved about like the wind. Now I surrender to you, and that is all."), "GERONIMO TO GENERAL CROOK · CAÑÓN DE LOS EMBUDOS, MARCH 1886"),
    "terms": (Q("Surrender, and you will be sent to join the rest of your people in Florida, there to await the decision of the President. Accept these terms, or fight it out to the bitter end."), "MILES'S TERMS, AS GATEWOOD GAVE THEM · AUGUST 1886"),
    "answer": (Q("Take us to the reservation, or fight."), "GERONIMO'S ANSWER · AUGUST 1886"),
    "stone": (Q("We placed a large stone on the blanket before us. Our treaty was made by this stone, and it was to last until the stone should crumble to dust."), "GERONIMO · GERONIMO'S STORY OF HIS LIFE, 1906"),
    "wiped": (Q("Your past deeds shall be wiped out like this, and you will start a new life."), "GENERAL MILES, AS GERONIMO REMEMBERED HIS WORDS · 1906"),
    "fivedays": (Q("Lay down your arms and come with me, and in five days you will see your families. ... We believed him, as we would God."), "GERONIMO AND NAICHE, AS REPORTED BY GEN. D. S. STANLEY · SEPTEMBER 1886"),
    "drum": (Q("It would appear that Geronimo, instead of being captured, surrendered, and that the surrender, instead of being unconditional, was accompanied with conditions and promises."), "ACTING SECRETARY OF WAR R. C. DRUM TO GEN. MILES · 25 SEPTEMBER 1886"),
    "pratt": (Q("... immersing the Indians in our civilization, and when we get them under, holding them there until they are thoroughly soaked."), "CAPT. RICHARD HENRY PRATT · FOUNDER OF THE CARLISLE SCHOOL"),
    "chihuahua": (Q("We had thought that anything would be better than Fort Marion ... we didn't know what misery was until they dumped us in those swamps. There was no place to climb to pray."), "EUGENE CHIHUAHUA, CHIEF CHIHUAHUA'S SON · MOUNT VERNON BARRACKS"),
    "chatto": (Q("Why did they give me that, to wear in the guard-house?"), "CHATTO TO GENERAL CROOK · MOUNT VERNON BARRACKS, JANUARY 1890"),
    "fair": (Q("I am glad I went to the Fair. They are a very kind and peaceful people. During all the time I was at the Fair, no one tried to harm me in any way."), "GERONIMO · GERONIMO'S STORY OF HIS LIFE, 1906"),
    "ropes": (Q("Great Father, my hands are tied as with a rope. I pray you to cut the ropes and make me free. Let me die in my own country, an old man who has been punished enough, and is free."), "GERONIMO TO PRESIDENT ROOSEVELT · MARCH 1905 · AS RECORDED BY NORMAN WOOD"),
}
DARK = {
    "lozen": ["LOZEN", "WOMAN WARRIOR · VICTORIO'S SISTER", "NO CONFIRMED PHOTOGRAPH OF HER IS KNOWN"],
    "neverproved": ["NEVER PROVED", "THE STORY OF 1918", "THE LAWSUIT: DISMISSED ON LEGAL GROUNDS"],
    "promise": ["A PROMISE", "SKELETON CANYON · SEPTEMBER 1886", ""],
    "shout": ["\u201cGERONIMO!\u201d", "FORT BENNING, GEORGIA · 1940", "THE PARATROOPERS' SHOUT"],
}
def paper(seed):
    rng = np.random.default_rng(seed)
    pap = np.full((PH, PW, 3), (214, 203, 176), np.float32) + rng.normal(0, 7, (PH, PW, 1)) + ndimage.gaussian_filter(rng.normal(0, 25, (PH, PW)), 40)[..., None]
    yy, xx = np.mgrid[0:PH, 0:PW]; v = 1 - 0.35 * (((xx - PW / 2) / (PW / 2)) ** 2 + ((yy - PH / 2) / (PH / 2)) ** 2)
    return Image.fromarray((pap * v[..., None]).clip(0, 255).astype(np.uint8))
for i, (k, (q, src)) in enumerate(QUOTES.items()):
    im = paper(i + 3); d = ImageDraw.Draw(im); ink = (30, 25, 20)
    fs, wrap = 104, 34
    while True:   # auto-fit: long quotes get a smaller size so they stay inside the paper
        lines = textwrap.wrap(q, wrap); step = int(fs * 1.23)
        if len(lines) * step <= 760 or fs <= 70: break
        fs -= 6; wrap = int(34 * 104 / fs)
    f = ImageFont.truetype(SI, fs)
    y0 = PH / 2 - (len(lines) * step) / 2 - 60 + step / 2
    for j, l in enumerate(lines): d.text((PW / 2, y0 + j * step), l, font=f, fill=ink, anchor="mm")
    y = y0 + len(lines) * step - step / 2 + 40
    d.line((PW / 2 - 300, y, PW / 2 + 300, y), fill=(120, 90, 40), width=3)
    fsrc = ImageFont.truetype(SR, 46)
    while d.textlength(src, font=fsrc) > PW - 760: fsrc = ImageFont.truetype(SR, fsrc.size - 2)
    d.text((PW / 2, y + 70), src, font=fsrc, fill=(70, 55, 40), anchor="mm")
    im.save(M + f"quote_{k}.jpg", quality=92); print("quote", k, fs, len(lines))
for k, lines in DARK.items():
    im = Image.new("RGB", (PW, PH), (38, 32, 26)); d = ImageDraw.Draw(im); gold = (201, 170, 100); ivory = (240, 232, 214)
    d.text((PW / 2, PH / 2 - 120), lines[0], font=ImageFont.truetype(CZ, 150), fill=ivory, anchor="mm")
    d.line((PW / 2 - 380, PH / 2 - 20, PW / 2 + 380, PH / 2 - 20), fill=gold, width=4)
    d.text((PW / 2, PH / 2 + 60), lines[1], font=ImageFont.truetype(CZ, 64), fill=gold, anchor="mm")
    d.text((PW / 2, PH / 2 + 160), lines[2], font=ImageFont.truetype(CZ, 56), fill=ivory, anchor="mm")
    im.save(M + f"dark_{k}.jpg", quality=92); print("dark", k)
