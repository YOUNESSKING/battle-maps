"""Build youtube/Buford-publishing-guide.pdf (same layout as make_publish_guide_bf.py). Content is read from youtube/metadata.json,
youtube/description.md, youtube/tags.txt and build/chapters.txt. Run from buford/: python3 tools/make_publish_guide_bf.py"""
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
    c.drawString(18 * mm, 10 * mm, "John Buford: Top 3 Legendary Tactical Moves  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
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
TA, TB, TC, FEED = "youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_C.jpg", "youtube/thumb_sheet.jpg"
d = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0","build/buford.mp4"]).decode()); LEN = "%d:%02d (%.1f s, including the 16 s end-screen tail)" % (int(d)//60, int(d)%60, d)
DATE = M["recommended_publish_date"]
claims = [["Claim", "Verdict", "Source"],
 ["Top 3 Legendary Tactical Moves (A)", "OK, channel format; moves: the Warning (Second Manassas), the Ford (Brandy Station), the Ridges (Gettysburg)", "script.md"],
 ["The Cavalry That Fought on Foot at Gettysburg (A)", "OK. On 1 July 1863 Buford's two brigades (Gamble, Devin) fought dismounted west and north of town", "FACT_NOTES move 3"],
 ["Got Off Their Horses and Held the Roads (B)", "OK: dismounted troopers held the western and northern road approaches until Reynolds' I Corps arrived (~10:15-10:30)", "FACT_NOTES move 3"],
 ["2,700 Cavalrymen vs an Infantry Division (C)", "OK, hedged: about 2,700 cavalrymen (Gamble + Devin; NPS marker), fighting dismounted, one in four holding horses, vs Heth's division, about 7,000", "FACT_NOTES move 3; figures as in Meade / Hancock #26"],
 ["How Buford Held Gettysburg Until the Army Came (C)", "OK: he held the ridges west of town for about two hours until the infantry relieved him (not the whole day; the town fell that afternoon)", "FACT_NOTES move 3"],
 ["HE DISMOUNTED. (thumbnails)", "OK. Buford's troopers fought on foot with carbines, one in four holding horses", "FACT_NOTES thumbnail word"],
 ["Thumbnail captions (7,000 INFANTRY, McPHERSON'S RIDGE, 2 HOURS, GETTYSBURG 1 JULY 1863)", "OK, all checked; 'HELD GETTYSBURG' not used (the town fell later that day)", "FACT_NOTES packaging TEST rows"],
 ["Second Manassas warning", "OK as worded: his 29 Aug report of Longstreet's column through Gainesville did not move the army (ignored up the chain), not 'Pope ignored it'", "FACT_NOTES move 1"],
 ["Brandy Station, 9 June 1863", "OK: Buford's wing crossed Beverly's Ford at dawn in the fog and surprised Stuart's camps", "FACT_NOTES move 2"],
 ["Portrait + AI images", "Buford: LoC Brady photograph (PD); A and B use an AI colour repaint and AI-made backdrop / seminary icon; C uses the real photo only; no flags or insignia", "youtube/THUMB_NOTES.md"]]
story = [Spacer(1, 18 * mm), P("JOHN BUFORD", "cover"), P("TOP 3 LEGENDARY TACTICAL MOVES", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail 'HE DISMOUNTED.' in the channel's published Grant 'Back Door' recipe: Buford (sepia AI repaint of the Library of Congress Brady photograph) over an AI-painted aerial of the ridges west of Gettysburg, Heth's division as red unit blocks, one sweep arrow. Alternatives for Test &amp; compare: the same word in the Grand Maneuver style (B) and the In The Margins merge with the real Brady photograph (C).", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "buford/build/buford.mp4 (1080p master; path in the repo session)"], ["Length", LEN],
                 ["Recommended publish date", DATE],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice, same timing). Must be disclosed as synthetic content."],
                 ["Music", "The channel's locked music bed (Kevin MacLeod, CC BY 4.0, credited in the description), ducked under the voice"],
                 ["Sound effects", "The channel's locked kit only (sound lock)"],
                 ["Colours", "Union BLUE, Confederates RED; THE ARMIES key names both. No flags or insignia on the thumbnails."],
                 ["Look", "Style W borrow look lock v2 (pocket-watch plaque and THE ARMIES key replace the black date plate and side key, owner choice)"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (from audio/timing.json; identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails (Test &amp; compare)", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          P("Main: title A + thumbnail A ('HE DISMOUNTED.', Back Door style; highest with both thumbnail critics). Test &amp; compare: thumbnails B and C (same word) and, if wanted, titles B and C. Title A names the famous result (the cavalry fought on foot at Gettysburg) and the word gives the surprising how: cavalry that gave up its horses. Judge on CTR and impressions on days 1-3, SEPARATELY from retention at 0:30 and 1:00.", "warn"),
          Table([[img(TA, 55), img(TB, 55), img(TC, 55)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell"), P("<b>C (Test &amp; compare)</b>", "cell")]], colWidths=[57 * mm, 57 * mm, 57 * mm]),
          P("The thumbnail word: HE DISMOUNTED.", "h2"), P("Viewers picture cavalry as charging horsemen. On 1 July 1863 Buford's troopers got off their horses and fought on foot as infantry, with breech-loading carbines, trading ground for time on McPherson's Ridge until the Union infantry came. The word contradicts the picture and is true."),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 105),
          P("All three thumbnails at feed size next to the published references. No battle flag, no stray insignia. Two harsh critic agents with one fixed brief (youtube/CRITIC_BRIEF_THUMBS.md), 3 rounds (notes: youtube/THUMB_NOTES.md): final A 8.2 / 8.1, B 7.8 / 7.4, C 7.5 / 7.6. A is the MAIN thumbnail. All are under the 8.5 target: an open item.", "warn"), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines and the AI disclosure. The chapters match youtube/chapters.txt.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (John Buford, Gettysburg, Gainesville, Thoroughfare Gap, Longstreet, John Pope, Second Manassas, Brandy Station, Beverly's Ford, Rappahannock, Jeb Stuart, Fleetwood Hill, Pleasonton, Grimes Davis, Henry Heth, McPherson's Ridge, Herr Ridge, Seminary Ridge, Chambersburg Pike, Marsh Creek, Gamble, Devin, John Reynolds, Lutheran Seminary)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: (1) AI narration (voice A, a converted synthetic voice); (2) AI-made thumbnail images (the ridge aerial for A, the seminary icon for B) and the AI colour repaint of the Buford portrait (C uses the real photograph); (3) maps and animations made with AI-assisted tools."],
                 ["Chapters", "Automatic from the description (first at 0:00, each at least 10 s)"],
                 ["Pinned comment", "Which was John Buford's greatest move? 1) The warning at Second Manassas, 2) The ford at Brandy Station, or 3) The ridges at Gettysburg? Vote with a number, and tell us which commander we should cover next."],
                 ["Schedule", DATE]], [45, 125]),
          P("Test &amp; Compare", "h2"), *bullets(["Upload with thumbnail A and title A as the main package.", "In YouTube Studio set up Test &amp; compare with thumbnails A, B and C (same word) and, if wanted, titles B and C.", "Let it run to a result before changing anything; judge on CTR and impressions."]),
          P("End screen", "h2"), *bullets(["Over the last ~20 s (map left clean): the channel's busiest video (check Studio; PACKAGING_GUIDE 0b item 5) plus the subscribe button.", "Also put this video on the busiest video's end screen so it feeds this one."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content' (AI voice + AI-made images).", "Set up Test &amp; compare (thumbnails B and C, titles B / C).", "Add the end screen; pin the comment; schedule (not after a flop).", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE (Browse, Suggested) in research/CHANNEL_LOG.md, separate from retention and average view duration (DATA_RULES standard Studio prompt)."]),
          P("Standard Studio prompt (one video at a time, DATA_RULES)", "h2"), P("For \"" + esc(titles[0][1]) + "\", first 3 days after publishing, day by day: Browse features: impressions, views, click-through rate. Suggested videos: impressions, views, click-through rate. Retention at 0:30 and 0:40. Average view duration. Numbers only, in a table.", "cell"),
          PageBreak(), P("6. Packaging claims", "h1"), table(claims, [48, 82, 40])]
out = "youtube/Buford-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="John Buford - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
