"""Build youtube/Stuart-publishing-guide.pdf (same layout as make_publish_guide_st.py). Content is read from youtube/youtube_metadata.md,
youtube/description.txt, youtube/tags.txt and build/chapters.txt. Run from stuart/: python3 tools/make_publish_guide_st.py"""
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
    c.drawString(18 * mm, 10 * mm, "Jeb Stuart: Top 3 Legendary Tactical Moves  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
meta = open("youtube/youtube_metadata.md").read()
desc = open("youtube/description.txt").read().strip(); tags = open("youtube/tags.txt").read().strip()
chapters = [l.strip() for l in open("youtube/chapters.txt") if re.match(r"^\d+:\d\d\s", l.strip())]
dch = [l.strip() for l in desc.splitlines() if re.match(r"^\d+:\d\d\s", l.strip())]
assert dch == chapters, "description chapters differ from youtube/chapters.txt"
assert "http" not in desc.lower() and "www." not in desc.lower(), "links in the description"
titles = []
for l in meta.splitlines():
    m = re.match(r"^\| (?:\*\*)?([ABC])(?:\*\*)?[ (]", l)
    if m:
        cols = [c.strip() for c in re.split(r"(?<!\\)\|", l.strip().strip("|"))]; titles.append((m.group(1), cols[1].replace("\\|", "|"), cols[2].replace("*", ""), cols[0]))
assert len(titles) == 3, titles
TA, TB, FEED = "youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumb_sheet.jpg"
def dur(sec): return "%d:%02d" % (sec // 60, sec % 60)
LEN = "12:51 (755.2 s narration + 16 s end-screen tail)"

claims = []
on = False
for l in meta.splitlines():
    if l.startswith("## Packaging claims"): on = True; continue
    if on and l.startswith("|") and not l.startswith("|---") and not l.startswith("| Claim"):
        cols = [c.strip() for c in re.split(r"(?<!\\)\|", l.strip().strip("|"))]; claims.append([esc(c.replace("\\|", "|")) for c in cols])
story = [Spacer(1, 18 * mm), P("JEB STUART", "cover"), P("TOP 3 LEGENDARY TACTICAL MOVES", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail 'ONE MAN LOST.' in the channel's published Grant 'Back Door' recipe: Stuart (sepia AI repaint of the Library of Congress photograph) over an AI-painted aerial of the flooded Chickahominy and Richmond, McClellan's army as red unit blocks, one sweep arrow. Alternative for Test &amp; compare: the same word in the Grand Maneuver style ('100,000 MEN', seal, glowing arrow to the Forge Bridge).", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "stuart/build/stuart.mp4 (1080p master; path in the repo session)"], ["Length", LEN],
                 ["Recommended publish date", "RECOMMENDED DATE: Wednesday 2026-12-16, 14:00 UTC (3-4 days after Wayne #24, planned for Sat 2026-12-12), only if Wayne, Custer and Longstreet did not flop; otherwise hold until the channel is hot again (DATA_RULES 1)"],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice, same timing). Must be disclosed as synthetic content."],
                 ["Music", "The channel's locked music bed (Kevin MacLeod, CC BY 4.0, credited in the description), ducked under the voice"],
                 ["Sound effects", "The channel's locked kit only (sound lock)"],
                 ["Colours", "Confederates (Stuart) BLUE, Union RED; THE ARMIES key names both. No battle flag on the thumbnails."],
                 ["Look", "Style W borrow look lock v2 (pocket-watch plaque and THE ARMIES key replace the black date plate and side key, owner choice)"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (from audio/timing.json; identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails (Test &amp; compare)", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          P("Main: title A + thumbnail A ('ONE MAN LOST.', Back Door style). Test &amp; compare: titles B and C and thumbnail B (Grand Maneuver style, same word). Title A names the famous result (the raider McClellan's army could not catch) and the word gives the surprising how. Title B was scored at 94 in a 107-character form; this shortened 91-character form fits YouTube's 100-character limit. Judge on CTR and impressions on days 1-3, SEPARATELY from retention at 0:30 and 1:00.", "warn"),
          Table([[img(TA, 82), img(TB, 82)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell")]], colWidths=[85 * mm, 85 * mm]),
          P("The thumbnail word: ONE MAN LOST.", "h2"), P("The viewer believes Stuart was the reckless glory-rider who cost Lee Gettysburg. In June 1862 about 1,200 riders went all the way around an army of more than 100,000 and one man was killed, Captain William Latane. B adds '100,000 MEN' and the Forge Bridge the troopers rebuilt over the flooded Chickahominy."),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 170),
          P("Both thumbnails at 168x94 and 360x202 next to the published references and the live competitors. No battle flag, no stray insignia. Critic notes: youtube/thumb_critics.md. The two harsh critic agents still have to be run on thumbnails A and B before upload.", "warn"), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines and the AI disclosure. The chapters match youtube/chapters.txt.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (Jeb Stuart, Chickahominy, Hanover Court House, Old Church, Latane, Garlick's Landing, Tunstall's Station, Forge Bridge, Redmond Burke, Philip St. George Cooke, Chancellorsville, Hazel Grove, Fairview, Alexander, Sickles, Brandy Station, Beverly's Ford, Kelly's Ford, Fleetwood Hill, Pleasonton, Buford, Gregg, Grumble Jones, Wade Hampton, Yellow Tavern, Sheridan)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: (1) AI narration (voice A, a converted synthetic voice); (2) AI-made thumbnail images (the flooded-river aerial for A, the bridge icon for B) and the AI colour repaint of the Stuart portrait; (3) maps and animations made with AI-assisted tools."],
                 ["Chapters", "Automatic from the description (first at 0:00, each at least 10 s)"],
                 ["Pinned comment", "Which was Jeb Stuart's greatest move? 1) The ride around McClellan, 2) The guns of Hazel Grove, or 3) The fight for Fleetwood Hill? Vote with a number, and tell us which commander we should cover next."],
                 ["Schedule", "RECOMMENDED DATE: Wednesday 2026-12-16, 14:00 UTC (3-4 days after Wayne #24, planned for Sat 2026-12-12), only if Wayne, Custer and Longstreet did not flop; otherwise hold until the channel is hot again (DATA_RULES 1)"]], [45, 125]),
          P("Test &amp; Compare", "h2"), *bullets(["Upload with thumbnail A and title A as the main package.", "In YouTube Studio set up Test &amp; compare with thumbnail A, thumbnail B (same word) and, if wanted, titles B and C.", "Let it run to a result before changing anything; judge on CTR and impressions."]),
          P("End screen", "h2"), *bullets(["Over the last ~20 s (map left clean): the channel's busiest video (check Studio; PACKAGING_GUIDE 0b item 5) plus the subscribe button.", "Also put this video on the busiest video's end screen so it feeds this one."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content' (AI voice + AI-made images).", "Set up Test &amp; compare (thumbnail B, titles B / C).", "Add the end screen; pin the comment; schedule (not after a flop).", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE (Browse, Suggested) in research/CHANNEL_LOG.md, separate from retention and average view duration (DATA_RULES standard Studio prompt)."]),
          P("Standard Studio prompt (one video at a time, DATA_RULES)", "h2"), P("For \"" + esc(titles[0][1]) + "\", first 3 days after publishing, day by day: Browse features: impressions, views, click-through rate. Suggested videos: impressions, views, click-through rate. Retention at 0:30 and 0:40. Average view duration. Numbers only, in a table.", "cell"),
          PageBreak(), P("6. Packaging claims", "h1"), table([["Claim", "Verdict", "Source"]] + claims, [48, 82, 40])]
out = "youtube/Stuart-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Jeb Stuart - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
