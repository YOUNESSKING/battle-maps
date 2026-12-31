"""Build youtube/Wayne-publishing-guide.pdf (same layout as make_publish_guide_ls.py). Content is read from youtube/youtube_metadata.md,
youtube/description.txt, youtube/tags.txt and build/chapters.txt. Run from wayne/: python3 tools/make_publish_guide_wy.py"""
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
    c.drawString(18 * mm, 10 * mm, "Anthony Wayne: Top 3 Legendary Tactical Moves  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()
meta = open("youtube/youtube_metadata.md").read()
desc = open("youtube/description.txt").read().strip(); tags = open("youtube/tags.txt").read().strip()
if not os.path.exists("build/chapters.txt"):
    open("build/chapters.txt", "w").write("\n".join(l.strip() for l in desc.splitlines() if re.match(r"^\d+:\d\d\s", l.strip())) + "\n")
chapters = [l.strip() for l in open("build/chapters.txt") if re.match(r"^\d+:\d\d\s", l.strip())]
dch = [l.strip() for l in desc.splitlines() if re.match(r"^\d+:\d\d\s", l.strip())]
assert dch == chapters, "description chapters differ from build/chapters.txt"
assert "http" not in desc.lower() and "www." not in desc.lower(), "links in the description"
titles = []
for l in meta.splitlines():
    m = re.match(r"^\| (?:\*\*)?([ABC])(?:\*\*)?[ (]", l)
    if m:
        cols = [c.strip() for c in re.split(r"(?<!\\)\|", l.strip().strip("|"))]; titles.append((m.group(1), cols[1].replace("\\|", "|"), cols[2].replace("*", ""), cols[0]))
assert len(titles) == 3, titles
TA, TB, FEED = "youtube/thumb_A.jpg", "youtube/thumb_B.jpg", "youtube/thumbs_sheet_v4.jpg"
def dur(sec): return "%d:%02d" % (sec // 60, sec % 60)
LEN = dur(round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "build/wayne.mp4"]).decode().strip())))
story = [Spacer(1, 18 * mm), P("ANTHONY WAYNE", "cover"), P("TOP 3 LEGENDARY TACTICAL MOVES", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img(TA, 150), Spacer(1, 3 * mm),
         P("Main thumbnail A (v4, our usual house layout): Wayne's Peale portrait in sepia on the red disc beside a vidIQ-painted moonlit aerial of Stony Point (no people), our blue columns closing from the marsh and the north end on the red garrison in the fort, one red arrow; caption THEY CALLED HIM MAD / HE TOOK IT IN 30 MINUTES. B (Test &amp; compare): the navy map, Wayne in colour, the same caption, seal NIGHT -> arrow -> 472 PRISONERS.", "coversub"), PageBreak()]
story += [P("1. The finished video", "h1"),
          table([["Item", "Details"], ["File", "wayne/build/wayne.mp4 (1080p master; path in the repo session). Preview: wayne/build/wayne-720p.mp4"], ["Download", "Gofile link given in the session report."], ["Length", LEN],
                 ["Recommended publish date", "Sat 2026-12-12, 14:00 UTC (hold if Longstreet or Custer flopped; do the sidebar check on Stony Point first)"],
                 ["Voice", "Voice A: a synthetic voice (Kokoro am_michael converted to the channel voice, same timing). Must be disclosed as synthetic content."],
                 ["Music", "The channel's locked music bed (Kevin MacLeod, CC BY 4.0, credited in the description), ducked under the voice"],
                 ["Sound effects", "The channel's locked kit only (sound lock)"],
                 ["Colours", "Americans BLUE, British RED; at Fallen Timbers the Legion BLUE, the Western Confederacy RED. Thumbnails: only the British 1606 Union flag (B); no US flag."],
                 ["Look", "Style W borrow look lock v2 (pocket-watch plaque and THE ARMIES key replace the black date plate and side key, owner choice)"]], [38, 132]),
          Spacer(1, 5 * mm), P("Chapters (from build/chapters.txt; identical to the description)", "h2"), table([["Starts", "Chapter"]] + [[c.split(" ", 1)[0], c.split(" ", 1)[1]] for c in chapters], [20, 150]), PageBreak()]
story += [P("2. Titles and thumbnails (Test &amp; compare)", "h1"),
          table([["", "Title", "Chars", "vidIQ score"]] + [[("A  MAIN" if k == "A" else k), esc(t), str(len(t)), sc] for (k, t, sc, _) in titles], [18, 108, 14, 30]),
          P("Main: title A + thumbnail A. Test &amp; compare: titles B and C and thumbnail B (same caption). Judge on CTR and impressions on days 1-3, SEPARATELY from retention at 0:30 and 1:00.", "warn"),
          Table([[img(TA, 82), img(TB, 82)], [P("<b>A (MAIN)</b>", "cell"), P("<b>B (Test &amp; compare)</b>", "cell")]], colWidths=[85 * mm, 85 * mm]),
          P("The caption: THEY CALLED HIM MAD / HE TOOK IT IN 30 MINUTES", "h2"), P("The viewer expects a reckless brawler ('Mad' Anthony, a nickname from later in the war). The assault on Stony Point took about 25-30 minutes (FACT_NOTES, Packaging claims). The earlier word 'HE PLANNED.' was dropped: an independent critic found 'planned every step' overstated (Washington ordered the bayonet attack; Wayne first wrote a storm was not practicable)."),
          PageBreak(), P("Thumbnail sheet and feed-size check", "h1"), img(FEED, 170),
          P("Both thumbnails at 168x94 and 360x202 beside the live Stony Point competitors (youtube/thumbs_sheet_v4.jpg). Two independent critics: v2 A 8.0/7.8, B 7.3/7.3 (not cleared); v3 A 8.6/8.7, B 8.4/8.5; v4 A 8.7, B 8.6 (critic 1) with critic 2 clearing v3 at A 8.7 / B 8.5 (youtube/THUMB_V2_INDEP_CRITIC1.md, CRITIC2.md). vidIQ A 87, B 76. AI-made: the painted background of A (vidIQ).", "warn"), PageBreak()]
story += [P("3. Description (copy and paste)", "h1"), P("NO links (channel rule). Keep the credit lines. The chapters match build/chapters.txt. Replace the business-inquiries placeholder line before pasting.", "warn"), Preformatted(desc, S["mono"], maxLineLength=100), PageBreak()]
story += [P("4. Upload settings", "h1"),
          table([["Setting", "Value"], ["Tags", esc(tags)], ["Category", "Education"], ["Audience", "Not made for kids"],
                 ["Captions", "English; auto-caption, then check names (Anthony Wayne, Stony Point, Verplanck's Point, King's Ferry, Clinton, Paoli, Charles Grey, abatis, Fleury, Johnson, Cornwallis, Lafayette, Green Spring, Jamestown, Muhlenberg, St. Clair, Blue Jacket, Little Turtle, Shawnee, Miami, Lenape, Legionville, Fort Recovery, Maumee, Fort Miamis, William Campbell, Greenville, Presque Isle)"],
                 ["Altered or synthetic content", "<b>YES, tick the box.</b> Disclose: (1) AI narration (voice A, a converted synthetic voice); (2) AI-made thumbnail images (the moonlit Stony Point aerial for A and the fort icon for B); (3) maps and animations made with AI-assisted tools."],
                 ["Chapters", "Automatic from the description (first at 0:00, each at least 10 s)"],
                 ["Pinned comment", "Which was Anthony Wayne's greatest move? 1) The night assault at Stony Point, 2) The charge at Green Spring, or 3) The bayonets at Fallen Timbers? Vote with a number, and tell us which commander we should cover next."],
                 ["Schedule", "Recommended: Saturday 2026-12-12, 14:00 UTC, 2-4 days after the previous upload (see youtube_metadata.md for the hold rules)."]], [45, 125]),
          P("Test &amp; Compare", "h2"), *bullets(["Upload with thumbnail A and title A as the main package.", "In YouTube Studio set up Test &amp; compare with thumbnail A, thumbnail B (same word) and, if wanted, titles B and C (a title test is best run on thumbnail A).", "Let it run to a result before changing anything; judge on CTR and impressions."]),
          P("End screen", "h2"), *bullets(["Over the last ~20 s of this video (map is left clean): the busiest video (check the channel's current best performer in Studio; per PACKAGING_GUIDE 0b item 5) plus the subscribe button.", "Also put the Wayne video on the busiest video's end screen so it feeds this one; the biggest Revolution video on the channel is the best feeder.", "Expect little: channel end-screen CTR is about 0.6 %."]),
          PageBreak(), P("5. Upload checklist", "h1"),
          *bullets(["Play the master once (sound, sync, no black frames).", "Upload the master; paste title A, the description and the tags; upload thumbnail A (1280x720 JPG).", "Tick 'altered or synthetic content' (AI voice + AI-made images).", "Set up Test &amp; compare (thumbnail B, titles B / C).", "Add the end screen; pin the comment; schedule (not after a flop).", "Do NOT add links to the description.",
                    "After 24-72 h: log the winner, CTR and impressions for days 1-3 PER TRAFFIC SOURCE (Browse, Suggested) in research/CHANNEL_LOG.md, separate from retention at 0:30 and 1:00 and average view duration (DATA_RULES: use the standard Studio prompt)."]),
          P("Standard Studio prompt (one video at a time, DATA_RULES)", "h2"), P("For \"" + esc(titles[0][1]) + "\", first 3 days after publishing, day by day: Browse features: impressions, views, click-through rate. Suggested videos: impressions, views, click-through rate. Retention at 0:30 and 0:40. Average view duration. Numbers only, in a table.", "cell"),
          P("<b>Facts to double-check</b> (wayne/research/FACT_NOTES.md, Packaging claims): HE TOOK IT IN 30 MINUTES (the assault lasted about 25-30 minutes [V]); THEY CALLED HIM MAD (the nickname existed by 1781 [V], not coined at Stony Point: never say it was); 472 PRISONERS (official British return, unwounded [V]); 16 JULY 1779 (assault about midnight 15-16 July, fort taken by about 1 AM 16 July [V]); title A 'Took Stony Point in the Dark' [V]. Never use 'Empty Guns' / 'Unloaded Muskets' / 'Suicidal'.", "warn")]
out = "youtube/Wayne-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Anthony Wayne - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out)
