"""Build youtube/PUBLISHING_GUIDE.md and Antietam-publishing-guide.pdf from the text files in this folder and the finished film.
usage: python3 youtube/make_publish_guide_an.py FILM.mp4"""
import os, re, subprocess, sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Image, PageBreak, Paragraph, SimpleDocTemplate, Spacer

film = os.path.abspath(sys.argv[1])
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: open(f, encoding="utf-8").read().strip()
length = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", film]))
desc, tags, meta = rd("description.txt"), rd("tags.txt"), rd("metadata.txt")
lines = rd("titles.txt").splitlines()
titles = [(lines[i][0], lines[i + 1].strip(), lines[i + 2].strip()) for i in range(len(lines) - 2) if re.match(r"[A-Z] {2,}\S", lines[i])]
chapters = re.findall(r"^\d+:\d\d .+$", desc, re.M)
last = chapters[-1].split()[0].split(":")
assert len(titles) == 3 and all(len(t) <= 100 for _, t, _ in titles)
assert len(desc) <= 5000 and len(tags) <= 500 and not re.search(r"http|www\.|\(no ai\)", desc, re.I)
assert int(last[0]) * 60 + int(last[1]) < length, "last chapter is after the end of the film"

BEFORE = ["Listen to the whole film once. No tool can hear tone.",
          "Clara Barton's photograph (thumbnail A and the film): the Library of Congress page gives no rights statement. Read the item page before publishing.",
          "Elliott map (New York Public Library): the rights statement was not read by us.",
          "Music is by Kevin MacLeod under Creative Commons By Attribution 4.0: free for monetized videos as long as the credit stays in the description. Do not remove it. The film uses no Epidemic Sound file."]
STEPS = ["Upload the film; paste title A, the description and the tags; upload thumb_A.jpg.",
         "Tick 'altered or synthetic content'. Not made for kids.",
         "Test & Compare: thumb_B.jpg against thumb_A.jpg; titles B and C against A.",
         "Add the end screen and one card to another Civil War film; pin the comment.",
         "Do not publish right after a flop; put two strong films 2 to 4 days apart (research/DATA_RULES.md)."]
CHECK = ["Chapters show on the progress bar and land on their cards.", "No Content ID claim (Studio, Copyright).",
         "Auto-captions: Antietam, Sharpsburg, Dunker, Letterman, Keedysville, Boteler's Ford, Holmes, Burnside, Elliott.",
         "Play the first 40 seconds on a phone: sound, sync, readable names."]
MEASURE = ["For the exact title, first 3 days after publishing, day by day:", "Browse features: impressions, views, click-through rate.",
           "Suggested videos: impressions, views, click-through rate.", "Retention at 0:30 and 0:40. Average view duration.", "Numbers only, in a table."]
CLAIMS = ["'Bloodiest day of battle': the words 'of battle' are kept on purpose (FACT_NOTES part 1, 218-223).",
          "'23,000 who fell': 22,717 killed, wounded, missing or captured (part 1, 181-184).",
          "'MOST LIVED.': 3,654 were counted killed. Nobody counted how many of the wounded died later; the film says so. Never write 'three in four survived'."]
SECTIONS = [("Before you upload", BEFORE), ("The film", [os.path.basename(film), f"Running time {int(length // 60)}:{int(length % 60):02d}"]),
            ("Titles", [f"{k}: {t} ({len(t)} characters)" for k, t, _ in titles]), ("Upload steps", STEPS), ("Settings", meta), ("Description", desc), ("Tags", tags),
            ("After the upload", CHECK), ("Measuring days 1 to 3", MEASURE), ("Why the packaging is true", CLAIMS)]

md = "# Antietam: publishing guide\nBattle 31. Made by make_publish_guide_an.py from the text files in this folder.\n\n![A](thumb_A.jpg)\n\n![B](thumb_B.jpg)\n"
for h, c in SECTIONS:
    md += f"\n## {h}\n" + (f"```\n{c}\n```\n" if isinstance(c, str) else "\n".join("- " + x for x in c) + "\n")
open("PUBLISHING_GUIDE.md", "w", encoding="utf-8").write(md)

pdfmetrics.registerFont(TTFont("Oswald", "../tools/oswald-latin-700-normal.ttf"))
INK = colors.HexColor("#2a241b")
h1 = ParagraphStyle("h1", fontName="Oswald", fontSize=17, leading=23, textColor=colors.HexColor("#2c57b7"), spaceBefore=12, spaceAfter=6, keepWithNext=1)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=14, textColor=INK, spaceAfter=5)
cover = ParagraphStyle("cover", parent=h1, fontSize=28, leading=36, textColor=INK)
esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace("ö", "&#246;")
def page(c, d):
    c.saveState(); c.setFillColor(colors.HexColor("#f4ecd8")); c.rect(0, 0, *A4, fill=1, stroke=0); c.setFillColor(INK); c.setFont("Helvetica", 8)
    c.drawString(18 * mm, 10 * mm, "Antietam: publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
story = [Paragraph("ANTIETAM: PUBLISHING GUIDE", cover)]
for f, cap in (("thumb_A.jpg", "A, our recommendation"), ("thumb_B.jpg", "B, for Test &amp; Compare")):
    story += [Image(f, 150 * mm, 150 * mm * 9 / 16), Paragraph(cap, body), Spacer(1, 3 * mm)]
story.append(PageBreak())
for h, c in SECTIONS:
    story.append(Paragraph(h, h1))
    story += [Paragraph(esc(x) or "&nbsp;", body) for x in c.splitlines()] if isinstance(c, str) else [Paragraph("&bull; " + esc(x), body) for x in c]
SimpleDocTemplate("Antietam-publishing-guide.pdf", pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Antietam: publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print("written", len(chapters), "chapters")
