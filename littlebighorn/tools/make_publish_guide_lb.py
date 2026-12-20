"""Build youtube/LittleBighorn-publishing-guide.pdf (same layout as make_publish_guide_lb.py). Content is read from youtube/metadata.json,
youtube/description.md, youtube/tags.txt and youtube/chapters.txt. Run from littlebighorn/: python3 tools/make_publish_guide_lb.py"""
import os, re, subprocess
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, Image, PageBreak, Paragraph, Preformatted, SimpleDocTemplate, Spacer, Table, TableStyle
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.chdir(ROOT)
pdfmetrics.registerFont(TTFont("Oswald", "tools/oswald-latin-700-normal.ttf"))
pdfmetrics.registerFont(TTFont("Elite", "tools/special-elite-latin-400-normal.ttf"))
INK, PAPER, BLUE, RED, EDGE = colors.HexColor("#2a241b"), colors.HexColor("#f4ecd8"), colors.HexColor("#2c57b7"), colors.HexColor("#bc2528"), colors.HexColor("#c9b48a")
S = {"cover": ParagraphStyle("cover", fontName="Oswald", fontSize=30, leading=36, textColor=INK, alignment=TA_CENTER),
     "coversub": ParagraphStyle("coversub", fontName="Elite", fontSize=12, leading=17, textColor=INK, alignment=TA_CENTER),
     "h1": ParagraphStyle("h1", fontName="Oswald", fontSize=20, leading=26, textColor=BLUE, spaceBefore=4, spaceAfter=8),
     "h2": ParagraphStyle("h2", fontName="Oswald", fontSize=13, leading=17, textColor=INK, spaceBefore=8, spaceAfter=4),
     "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10.5, leading=15, textColor=INK, spaceAfter=6),
     "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9, leading=11.5, textColor=INK),
     "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9, leading=11.5, textColor=INK),
     "mono": ParagraphStyle("mono", fontName="Courier", fontSize=7.6, leading=9.6, textColor=INK),
     "warn": ParagraphStyle("warn", fontName="Helvetica", fontSize=10, leading=14, textColor=INK, backColor=colors.HexColor("#fbeceb"), borderColor=RED, borderWidth=0.8, borderPadding=7, spaceBefore=6, spaceAfter=10)}
P = lambda t, s="body": Paragraph(t, S[s])
bullets = lambda items: [P("&bull;&nbsp; " + i) for i in items]
esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
def table(rows, widths):
    data = [[Paragraph(str(c), S["cellb" if r == 0 else "cell"]) for c in row] for r, row in enumerate(rows)]
    t = Table(data, colWidths=[w * mm for w in widths], repeatRows=1)
    t.setStyle(TableStyle([("GRID", (0, 0), (-1, -1), 0.4, EDGE), ("VALIGN", (0, 0), (-1, -1), "TOP"), ("BACKGROUND", (0, 0), (-1, 0), PAPER), ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5)])); return t
def img(path, w):
    from PIL import Image as PI
    iw, ih = PI.open(path).size; return Image(path, width=w * mm, height=w * mm * ih / iw)
def page(c, d):
    c.saveState(); c.setFillColor(PAPER); c.rect(0, 0, A4[0], A4[1], fill=1, stroke=0); c.setFont("Helvetica", 8); c.setFillColor(colors.HexColor("#8a7f6a"))
    c.drawString(18 * mm, 10 * mm, "The Lakota Won at Little Bighorn  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
import json
M = json.load(open("youtube/metadata.json"))
desc = open("youtube/description.md").read().strip(); tags = open("youtube/tags.txt").read().strip()
chapters = [l.strip() for l in open("youtube/chapters.txt") if re.match(r"^\d+:\d\d\s", l.strip())]
dch = [l.strip() for l in desc.splitlines() if re.match(r"^\d+:\d\d\s", l.strip())]
assert dch == chapters, "description chapters differ from youtube/chapters.txt"
assert "http" not in desc.lower() and "www." not in desc.lower(), "links in the description"
assert len(tags) <= 500
titles = [(k, v["title"], str(v["vidiq_score"]), v["role"]) for k, v in M["titles"].items()]
assert len(titles) == 3
TA, TB, FEED = "youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_sheet.jpg"
LEN = "about 27:50 (1668.9 s narration + end tail)"
DATE = M["recommended_publish_date"]
claims = [["Claim", "Verdict", "Source"],
 ["The Lakota won (A)", "OK: the Lakota, Cheyenne and Arapaho won the battle of 25-26 June 1876; Custer's five companies (about 210) wiped out, 268 Americans killed in all", "FACT_NOTES A-B [V NPS]"],
 ["Lose Everything (A)", "Hook wording; the film shows the Black Hills taken (Act of 28 Feb 1877), the reservation broken up, horses and arms taken, the free life ended", "FACT_NOTES D-F"],
 ["Black Hills taken within a year", "OK: Act of 28 Feb 1877, 19 Stat. 254", "FACT_NOTES line 95"],
 ["1980 award", "US v. Sioux Nation of Indians, 448 U.S. 371, 30 June 1980, 8-1; $17.1M + 5% simple interest since 1877, about $105M; refused by the Lakota", "FACT_NOTES part 2 [V SCOTUS]"],
 ["Fund still unspent", "$1.3B in 2011 (PBS NewsHour); Interior has published no current balance, so the film says 'by the most recent public estimates, well over a billion'", "OWNER_DECISIONS 2"],
 ["Sitting Bull photograph", "D. F. Barry, c.1883 (LoC 1885, 94506170), public domain; tone only, no repaint", "youtube/THUMB_NOTES.md"],
 ["Crazy Horse", "No authentic photograph exists; none shown", "script.md, THUMB_NOTES"],
 ["Respect", "The film states plainly that the Lakota, Cheyenne and Arapaho won", "description.md"]]
story = [Spacer(1, 18 * mm), P("THE LAKOTA WON AT LITTLE BIGHORN", "cover"), P("SO WHY DID THEY LOSE EVERYTHING?", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail A (In The Margins merge): the real D. F. Barry photograph of Sitting Bull on a red circle over our night map of the Little Bighorn valley; THEY WON / THEN LOST IT ALL / WHAT HISTORY LEFT OUT. Alternative for Test &amp; compare: the same words in the Grand Maneuver navy style.", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "littlebighorn/build/ (final mp4 once the full render is assembled)"], ["Length", LEN],
                 ["Recommended publish date", DATE],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice). Must be disclosed as synthetic content."],
                 ["Music", "Kevin MacLeod, CC BY 4.0, credited in the description"],
                 ["Colours", "7th Cavalry BLUE, Lakota / Cheyenne / Arapaho RED; THE ARMIES key names both"],
                 ["Format", "In The Margins (what happened after / the history that got left out), 8 named chapters + the account"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (from audio/timing.json; identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails (Test &amp; compare)", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          P("Main: title A + thumbnail A. Test &amp; compare: thumbnail B (same words) and optionally titles B and C. Judge on CTR and impressions on days 1-3, SEPARATELY from retention. Note: the two harsh thumbnail critics have not yet been run (see THUMB_NOTES.md).", "warn"),
          Table([[img(TA, 82), img(TB, 82)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell")]], colWidths=[85 * mm, 85 * mm]),
          P("The thumbnail words: THEY WON / THEN LOST IT ALL", "h2"), P("Viewers know Little Bighorn as Custer's defeat. The words say the Lakota won and still lost it all, which is true: the Black Hills were taken within a year."),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 170), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines and the AI disclosure. The chapters match youtube/chapters.txt.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (Lakota, Minneconjou, Oglala, Sitting Bull, Crazy Horse, Gall, Rehnquist, Whittaker, Anheuser-Busch, Camp Robinson, Reno Hill, Medicine Line, Paha Sapa)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: AI narration (voice A, synthetic). Maps are animated graphics. No AI-generated images of real people."],
                 ["Chapters", "Automatic from the description (first at 0:00)"],
                 ["Pinned comment", "What would you have done with that money? Tell us in the comments."],
                 ["Schedule", DATE]], [45, 125]),
          P("End screen", "h2"), *bullets(["Over the last ~20 s: the Custer film (named at the end of the script) plus the subscribe button."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content'.", "Set up Test &amp; compare (thumbnail B, titles B / C).", "Add the end screen; pin the comment; schedule.", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE in research/CHANNEL_LOG.md, separate from retention."]),
          PageBreak(), P("6. Packaging claims", "h1"), table([["Claim", "Verdict", "Source"]] + claims, [40, 90, 40])]
out = "youtube/LittleBighorn-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="The Lakota Won at Little Bighorn - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
