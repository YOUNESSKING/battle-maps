"""Build youtube/Geronimo-publishing-guide.pdf (same layout as make_publish_guide_lb.py). Content is read from youtube/metadata.json,
youtube/description.md, youtube/tags.txt and youtube/chapters.txt. Run from geronimo/: python3 tools/make_publish_guide_ge.py"""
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
    c.drawString(18 * mm, 10 * mm, "Geronimo Was Never Caught  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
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
assert all(" — " in t[1] or "—" not in t[1] for t in titles), "em dash spacing"
assert "(No AI)" not in desc
TA, TB, FEED = "youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_sheet.jpg"
LEN, DATE = M["film_length"], M["recommended_publish_date"]
claims = [["Claim", "Verdict", "Source"],
 ["Never Caught (A, B)", "OK for the 1885-86 campaign: the Army never caught him; he chose to surrender. Agent John Clum arrested him in 1877, and the film says so in chapter 1", "FACT_NOTES part 1; FACTCHECK_A"],
 ["Died a Prisoner", "OK: died a prisoner of war at Fort Sill, 17 February 1909", "description.md; FACT_NOTES part 2"],
 ["Surrender", "Skeleton Canyon, Arizona, 3-4 September 1886", "US Senate Exec. Doc. 117 (1887)"],
 ["A promise (C)", "DISPUTED terms: Miles reported a surrender as prisoners of war; Geronimo and Naiche said families within five days and a reservation; Washington believed it unconditional", "description.md, A note on the record"],
 ["About 5,000 soldiers", "OK: roughly one in five of the 26,049-man Army (not 'a quarter')", "Secretary of War, 1886; NPS"],
 ["Fewer than 40 hunted", "OK: counts of 34, 37 and 38 disagree; about half women and children", "FACT_NOTES part 1"],
 ["27 years as prisoners of war", "OK: 1886 to 1913; the last group released 7 March 1914", "NPS; FACT_NOTES part 2"],
 ["Portrait", "A. F. Randall, 1886 (LoC 2004672097), no known restrictions; tone only", "assets/media/SOURCES.md"]]
story = [Spacer(1, 18 * mm), P("GERONIMO WAS NEVER CAUGHT", "cover"), P("SO WHY DID HE DIE A PRISONER?", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail A (In The Margins merge): the real 1886 A. F. Randall photograph of Geronimo on an oxblood disc over our border-country map; NEVER CAUGHT / DIED A PRISONER / WHAT HISTORY LEFT OUT. Alternative for Test &amp; compare: the same words in the Grand Maneuver navy style.", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "geronimo/build/ (final mp4 once the full render is assembled)"], ["Length", LEN],
                 ["Recommended publish", DATE],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice). Must be disclosed as synthetic content."],
                 ["Music", "Kevin MacLeod, CC BY 4.0, credited in the description"],
                 ["Colours", "US Army BLUE, Chiricahua RED, Mexican troops greyed blue; THE ARMIES key names them"],
                 ["Format", "In The Margins (what happened after / the history that got left out): cold open, 8 named chapters, The Promise"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          Spacer(1, 3 * mm), table([["Thumbnail (CLICK / OVERALL)", "Critic 1", "Critic 2"], ["A  MAIN", "8.5 / 8.6", "8.4 / 8.5"], ["B  Test &amp; compare", "8.6 / 8.6", "8.7 / 8.6"]], [70, 50, 50]),
          Spacer(1, 3 * mm), Table([[img(TA, 82), img(TB, 82)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell")]], colWidths=[85 * mm, 85 * mm]),
          P("The thumbnail words: NEVER CAUGHT / DIED A PRISONER", "h2"), P("People remember the chase. The words add what was left out: he surrendered in 1886 and was still a prisoner of war when he died in 1909."),
          P("Test &amp; compare plan", "h2"), *bullets(["Publish with title A + thumbnail A.", "Test thumbnail B (same words) against A.", "Recommended title to test: B (vidIQ 98). Title C is optional.", "Judge on CTR and impressions on days 1-3, SEPARATELY from retention; keep the winner and log it."]),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 170), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines and the AI disclosure. The chapters match youtube/chapters.txt.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (Geronimo, Chiricahua, Goyahkla, Bedonkohe, Naiche, Cochise, Kayitah, Martine, Daklugie, Betzinez, Chatto, Tribolet, Huachuca, Sierra Madre, Bavispe, Fronteras, Peloncillo, Haozous, Canon de los Embudos)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: AI narration (voice A, synthetic). Maps are animated graphics. No AI-generated images of real people. Thumbnails use a real public-domain photograph."],
                 ["Chapters", "Automatic from the description (first at 0:00)"],
                 ["Pinned comment", "Should he have kept running? Tell us in the comments."],
                 ["Publish", DATE]], [45, 125]),
          P("End screen", "h2"), *bullets(["Over the last ~16-20 s: the Little Bighorn film (named at the end of the script) plus the subscribe button."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Check Little Bighorn #27's days 1-3 first: publish only if the Indian Wars work for us, otherwise bank this film.", "Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content'.", "Set up Test &amp; compare (thumbnail B, title B).", "Add the end screen; pin the comment; schedule.", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE in research/CHANNEL_LOG.md, separate from retention."]),
          PageBreak(), P("6. Packaging claims", "h1"), table(claims, [40, 90, 40])]
src = desc.split("\nSOURCES\n", 1)[1].split("\n\n", 1)[0].splitlines()
story += [PageBreak(), P("7. Sources", "h1"), *bullets([esc(l) for l in src]),
          *bullets(["Thumbnail photograph: A. F. Randall, Geronimo, 1886, Library of Congress (item 2004672097).", "Research notes: geronimo/research/FACT_NOTES_part1.md, FACT_NOTES_part2.md, FACTCHECK_A.md."])]
out = "youtube/Geronimo-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Geronimo Was Never Caught - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
