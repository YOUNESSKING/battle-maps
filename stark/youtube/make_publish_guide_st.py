"""Build youtube/PUBLISHING_GUIDE.md and John-Stark-publishing-guide.pdf from the text files in this folder and the finished film.
usage: python3 youtube/make_publish_guide_st.py FILM.mp4"""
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

BEFORE = ["Listen to the whole film once. No tool can hear tone. Names and words to check: 'ten fatigued ones' 3:41, Wasmus 11:25, 'Peters, you damned Tory' 12:55, Wolfenbüttel 13:34, Riedesel 18:19, 'Death is not the worst of evils' 20:59, and Walloomsac and Breymann wherever they come.",
          "The last screen says NEXT: THE COMMANDER YOU CHOOSE. Tell us if you want a named film there instead.",
          "Music and recorded effects are from Epidemic Sound, as in the Kings Mountain film. The plan must be active and this channel linked on that account on the day you publish, or YouTube can claim the film. Keep the credit in the description."]
STEPS = ["Upload the film; paste title A, the description and the tags; upload thumb_A.jpg.",
         "Tick 'altered or synthetic content'. Not made for kids.",
         "Test & Compare: thumb_B.jpg against thumb_A.jpg; titles B and C against A.",
         "Add the end screen and one card to another Revolution film (Francis Marion or Kings Mountain); pin the comment.",
         "Do not publish right after a flop; put two strong films 2 to 4 days apart (research/DATA_RULES.md)."]
CHECK = ["Chapters show on the progress bar and land on their cards.", "No Content ID claim (Studio, Copyright).",
         "Auto-captions: Walloomsac, Baum, Breymann, Riedesel, Wasmus, Wolfenbüttel, Knowlton, Dearborn, Herrick, Ticonderoga.",
         "Play the first 40 seconds on a phone: sound, sync, readable names."]
MEASURE = ["For the exact title, first 3 days after publishing, day by day:", "Browse features: impressions, views, click-through rate.",
           "Suggested videos: impressions, views, click-through rate.", "Retention at 0:30 and 0:40. Average view duration.", "Numbers only, in a table."]
CLAIMS = ["'HE QUIT.': he resigned his Continental commission in March 1777; his letter says 'in honor bound to leave the service' (FACT_NOTES).",
          "'Won Bennington': he commanded there on 16 August 1777 as a New Hampshire general, not a Continental one.",
          "The 900 men are Stark's own count, and Burgoyne admitted fewer. Never write the number without saying whose it is.",
          "'Live free or die' is from his 1809 message to the Bennington veterans; the film shows the page."]
SECTIONS = [("Before you upload", BEFORE), ("The film", [os.path.basename(film), f"Running time {int(length // 60)}:{int(length % 60):02d}"]),
            ("Titles", [f"{k}: {t} ({len(t)} characters)" for k, t, _ in titles]), ("Upload steps", STEPS), ("Settings", meta), ("Description", desc), ("Tags", tags),
            ("After the upload", CHECK), ("Measuring days 1 to 3", MEASURE), ("Why the packaging is true", CLAIMS)]

md = "# John Stark: publishing guide\nBattle 32. Made by make_publish_guide_st.py from the text files in this folder.\n\n![A](thumb_A.jpg)\n\n![B](thumb_B.jpg)\n"
for h, c in SECTIONS:
    md += f"\n## {h}\n" + (f"```\n{c}\n```\n" if isinstance(c, str) else "\n".join("- " + x for x in c) + "\n")
open("PUBLISHING_GUIDE.md", "w", encoding="utf-8").write(md)

pdfmetrics.registerFont(TTFont("Oswald", "../tools/oswald-latin-700-normal.ttf"))
INK = colors.HexColor("#2a241b")
h1 = ParagraphStyle("h1", fontName="Oswald", fontSize=17, leading=23, textColor=colors.HexColor("#2c57b7"), spaceBefore=12, spaceAfter=6, keepWithNext=1)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=14, textColor=INK, spaceAfter=5)
cover = ParagraphStyle("cover", parent=h1, fontSize=28, leading=36, textColor=INK)
esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace("ö", "&#246;").replace("ü", "&#252;")
def page(c, d):
    c.saveState(); c.setFillColor(colors.HexColor("#f4ecd8")); c.rect(0, 0, *A4, fill=1, stroke=0); c.setFillColor(INK); c.setFont("Helvetica", 8)
    c.drawString(18 * mm, 10 * mm, "John Stark: publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
story = [Paragraph("JOHN STARK: PUBLISHING GUIDE", cover)]
for f, cap in (("thumb_A.jpg", "A, our recommendation"), ("thumb_B.jpg", "B, for Test &amp; Compare")):
    story += [Image(f, 150 * mm, 150 * mm * 9 / 16), Paragraph(cap, body), Spacer(1, 3 * mm)]
story.append(PageBreak())
for h, c in SECTIONS:
    story.append(Paragraph(h, h1))
    story += [Paragraph(esc(x) or "&nbsp;", body) for x in c.splitlines()] if isinstance(c, str) else [Paragraph("&bull; " + esc(x), body) for x in c]
SimpleDocTemplate("John-Stark-publishing-guide.pdf", pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="John Stark: publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print("written", len(chapters), "chapters")
