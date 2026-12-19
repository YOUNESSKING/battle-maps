"""Build youtube/Hancock-publishing-guide.pdf (same layout as make_publish_guide_hc.py). Content is read from youtube/metadata.json,
youtube/description.md, youtube/tags.txt and build/chapters.txt. Run from hancock/: python3 tools/make_publish_guide_hc.py"""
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
    c.drawString(18 * mm, 10 * mm, "Winfield Scott Hancock: Top 3 Legendary Tactical Moves  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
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
LEN = "12:10 (714.4 s narration + 16 s end-screen tail)"
DATE = M["recommended_publish_date"]
claims = [["Claim", "Verdict", "Source"],
 ["Top 3 Legendary Tactical Moves (A)", "OK, channel format; moves: the Dam (Williamsburg), the Five Minutes (1st Minnesota), the Wall (Pickett's Charge)", "script.md"],
 ["The Ridge Where Pickett's Charge Died (A)", "OK. The charge was broken at Cemetery Ridge (Union centre, copse of trees) on 3 Jul 1863; about half the attackers lost", "FACT_NOTES move 3 [S]"],
 ["Who Really Stopped Pickett's Charge? (B)", "OK as a question; the Union centre was Hancock's II Corps, with Stannard's Vermonters and the artillery", "FACT_NOTES move 3 [S]"],
 ["The General Lee Aimed At (B) / Aimed at Hancock's Line (C)", "OK: Lee aimed at the Union centre on Cemetery Ridge, held by Hancock's II Corps (not 'one man')", "TITLES.md truth check [S ABT]"],
 ["HE CHOSE IT. (thumbnails)", "OK. Meade's 1:10 pm order left it to Hancock to judge the ground; he wrote at 5:25 pm 'we can fight here'; Wikipedia: he was responsible for the decision to stand and fight. Caveat: Howard first posted a reserve on Cemetery Hill", "FACT_NOTES thumbnail word [S, OR27 p.366]"],
 ["About 12,500 men, about half lost, under an hour", "OK, hedged 'about'", "FACT_NOTES move 3 [S ABT]"],
 ["Williamsburg: dam, 5 May 1862, empty redoubt, 23 minutes", "OK (Hancock's report)", "FACT_NOTES move 1 [V OR11]"],
 ["1st Minnesota: 262 men, about 215 lost", "OK, hedged (traditional 215; Meinhard 179)", "FACT_NOTES move 2 [H]"],
 ["Lewis Armistead photograph credit", "Reproduction of a c.1861-65 photograph, unknown author, PD (pre-1929), via Wikimedia Commons", "assets/media/SOURCES.md"],
 ["Portrait + AI images", "Hancock: LoC Brady glass negative (PD), AI colour repaint; thumbnail backdrops and stone wall icon AI-made; no flags or insignia", "youtube/THUMB_NOTES.md"]]
story = [Spacer(1, 18 * mm), P("WINFIELD SCOTT HANCOCK", "cover"), P("TOP 3 LEGENDARY TACTICAL MOVES", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail 'HE CHOSE IT.' in the channel's published Grant 'Back Door' recipe: Hancock (sepia AI repaint of the Library of Congress Brady photograph) over an AI-painted aerial of Cemetery Ridge, the Confederate line as red unit blocks, one sweep arrow. Alternative for Test &amp; compare: the same word in the Grand Maneuver style (twist line WHERE PICKETT’S CHARGE DIED, seal, glowing arrow).", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "hancock/build/hancock.mp4 (1080p master; path in the repo session)"], ["Length", LEN],
                 ["Recommended publish date", DATE],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice, same timing). Must be disclosed as synthetic content."],
                 ["Music", "The channel's locked music bed (Kevin MacLeod, CC BY 4.0, credited in the description), ducked under the voice"],
                 ["Sound effects", "The channel's locked kit only (sound lock)"],
                 ["Colours", "Union BLUE, Confederates RED; THE ARMIES key names both. No flags or insignia on the thumbnails."],
                 ["Look", "Style W borrow look lock v2 (pocket-watch plaque and THE ARMIES key replace the black date plate and side key, owner choice)"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (from audio/timing.json; identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails (Test &amp; compare)", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          P("Main: title A + thumbnail B ('HE CHOSE IT.', Grand Maneuver style; it beat A with both thumbnail critics). Test &amp; compare: titles B and C and thumbnail A (Back Door style, same word). Title A names the famous result (Pickett's Charge died on that ridge) and the word gives the surprising how: Hancock chose that ground. Judge on CTR and impressions on days 1-3, SEPARATELY from retention at 0:30 and 1:00.", "warn"),
          Table([[img(TA, 82), img(TB, 82)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell")]], colWidths=[85 * mm, 85 * mm]),
          P("The thumbnail word: HE CHOSE IT.", "h2"), P("Viewers know Pickett's Charge as Lee's and Pickett's story. Few know that on 1 July 1863 Meade's order let Hancock decide whether to fight at Gettysburg, and he chose Cemetery Hill and Ridge, the ground where the charge died two days later. B adds the twist line WHERE PICKETT’S CHARGE DIED."),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 170),
          P("Both thumbnails at 168x94 and 360x202 next to the published references and the live competitors. No battle flag, no stray insignia. Critic notes: youtube/thumb_critic*.md. Two harsh critic agents, 3 rounds: final A 8.1 / 6.6, B 8.6 / 8.3 (references / competitor feed). B is the stronger thumbnail: RECOMMENDED to upload B as the main thumbnail and test A against it.", "warn"), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines and the AI disclosure. The chapters match youtube/chapters.txt.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (Winfield Scott Hancock, Cub Dam Creek, Fort Magruder, Edwin Sumner, Jubal Early, Oliver Howard, George Meade, Daniel Sickles, Wilcox, Plum Run, 1st Minnesota, Cemetery Hill, Cemetery Ridge, Culp's Hill, Pickett, Pettigrew, Trimble, Stannard, Lewis Armistead, Spotsylvania, Mule Shoe, Garfield)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: (1) AI narration (voice A, a converted synthetic voice); (2) AI-made thumbnail images (the Cemetery Ridge aerial for A, the stone wall icon for B) and the AI colour repaint of the Hancock portrait; (3) maps and animations made with AI-assisted tools."],
                 ["Chapters", "Automatic from the description (first at 0:00, each at least 10 s)"],
                 ["Pinned comment", "Which was Winfield Scott Hancock's greatest move? 1) The dam at Williamsburg, 2) The 1st Minnesota's five minutes, or 3) The stand at the wall? Vote with a number, and tell us which commander we should cover next."],
                 ["Schedule", DATE]], [45, 125]),
          P("Test &amp; Compare", "h2"), *bullets(["Upload with thumbnail A and title A as the main package.", "In YouTube Studio set up Test &amp; compare with thumbnail A, thumbnail B (same word) and, if wanted, titles B and C.", "Let it run to a result before changing anything; judge on CTR and impressions."]),
          P("End screen", "h2"), *bullets(["Over the last ~20 s (map left clean): the channel's busiest video (check Studio; PACKAGING_GUIDE 0b item 5) plus the subscribe button.", "Also put this video on the busiest video's end screen so it feeds this one."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content' (AI voice + AI-made images).", "Set up Test &amp; compare (thumbnail B, titles B / C).", "Add the end screen; pin the comment; schedule (not after a flop).", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE (Browse, Suggested) in research/CHANNEL_LOG.md, separate from retention and average view duration (DATA_RULES standard Studio prompt)."]),
          P("Standard Studio prompt (one video at a time, DATA_RULES)", "h2"), P("For \"" + esc(titles[0][1]) + "\", first 3 days after publishing, day by day: Browse features: impressions, views, click-through rate. Suggested videos: impressions, views, click-through rate. Retention at 0:30 and 0:40. Average view duration. Numbers only, in a table.", "cell"),
          PageBreak(), P("6. Packaging claims", "h1"), table([["Claim", "Verdict", "Source"]] + claims, [48, 82, 40])]
out = "youtube/Hancock-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Winfield Scott Hancock - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
