"""Build youtube/PUBLISHING_GUIDE.md and KingsMountain-publishing-guide.pdf (layout of geronimo/tools/make_publish_guide_ge.py) from the text
files in this folder. usage: python3 make_publish_guide_km.py"""
import os, re
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, Image, PageBreak, Paragraph, Preformatted, SimpleDocTemplate, Spacer, Table, TableStyle
ROOT = os.path.dirname(os.path.abspath(__file__)); os.chdir(ROOT)
pdfmetrics.registerFont(TTFont("Oswald", "../tools/oswald-latin-700-normal.ttf"))
pdfmetrics.registerFont(TTFont("Elite", "../tools/special-elite-latin-400-normal.ttf"))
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
    c.drawString(18 * mm, 10 * mm, "Kings Mountain: what happened to both armies after  |  publishing guide"); c.drawRightString(A4[0] - 18 * mm, 10 * mm, str(d.page)); c.restoreState()

rd = lambda f: open(f, encoding="utf-8").read().strip()
desc, tags, meta, notes = rd("description.txt"), rd("tags.txt"), rd("metadata.txt"), rd("description_notes.txt")
chapters = [l for l in rd("chapters.txt").splitlines() if l.strip()]
assert [l for l in desc.splitlines() if re.match(r"^\d+:\d\d\s", l)] == chapters, "description chapters differ from chapters.txt"
assert not re.search(r"http|www\.|\(no ai\)", desc, re.I), "links or (No AI) in the description"
assert len(tags) <= 500
assert len(desc) <= 5000 and "[PASTE" not in desc, "description too long or unfinished"
pinned = meta.split("PINNED COMMENT\n", 1)[1].strip()
titles = [("B  recommended MAIN", "They Won Kings Mountain in One Hour — So Why Did They Hang 9 Prisoners a Week Later?", 98),
          ("A  Test & Compare", "900 Riflemen Won Kings Mountain in One Hour — So What Happened to Both Armies After?", 94),
          ("C  Test & Compare", "The Overmountain Men Won Kings Mountain in One Hour — So What Happened to Them?", 96)]
for _, t, _ in titles: assert len(t) <= 100 and t in rd("titles.txt")

TITLE = "Kings Mountain: publishing guide"
CAP = "THEY KILLED HIM IN ONE HOUR / THEN HANGED 9 PRISONERS (HANGED in red)"
TA_CAP = "A (MAIN): " + CAP + " / WHAT HISTORY LEFT OUT · KINGS MOUNTAIN 1780. Our painted map, the ridge ringed by blue boxes, the red route from 7 OCT to BIGGERSTAFF'S · 14 OCT, and Major Patrick Ferguson, AI-restored from a period miniature."
TB_CAP = "Test & Compare: the same thumbnail with the real miniature (anonymous, c. 1774-77), only enlarged. Same words and layout, so the test compares the two portraits."
THUMBS = [["Thumbnail", "vidIQ, with title B"], ["Ferguson restored  MAIN", "82"], ["Ferguson real miniature  Test & Compare", "81"], ["Earlier version with Isaac Shelby (thumb_A_MAIN.jpg, not used)", "76"]]
THUMB_NOTE = "The owner chose the restored portrait on 26 Dec 2026. It was remade with vidIQ (GPT Image 2.6) from the miniature: much of the eye, skin and lace detail is invented, so the description discloses it. No critic has scored the Ferguson versions."
FACTS = [["Final film", "Value"],
         ["Video file", "kingsmountain/build/KingsMountain_master_A_1080p.mp4"],
         ["Running time", "23:03 (1383.467 s), 1080p"],
         ["Sound", "voice A, mix A; -14.1 LUFS, -2.6 dBTP"],
         ["Checks", "V9 LOCK OK on the plan and on the master; STAKES TEST PASS; both critics say publish"]]
SCORES = [["Critic round", "A: LOOK / REALISM", "B: STORY+SYNC / SOUND+READABILITY / FORMAT"],
          ["1", "7.6 / 7.9", "8.5 / 8.0 / 8.5"], ["2", "8.3 / 8.5", "8.7 / 8.5 / 8.6"], ["3 (final)", "8.6 / 8.7, publish YES", "8.9 / 8.7 / 8.9, STAKES PASS, publish YES"]]
LISTEN = ["7:07 \"shot\"", "7:46 \"Tarleton's\"", "8:29 \"shots rang out\"", "11:20 \"court\"", "15:21 \"militia service\"", "The names Bethabara and Uzal, wherever they are spoken"]
LISTEN_WHY = "Before upload, the owner listens to these words in the master. Nobody in the build can hear: they were checked only by transcription."
TEST = ["Publish with title B + the restored Ferguson thumbnail.",
        "Test & Compare: the real-miniature thumbnail against the restored one; titles A and C against B.",
        "If only titles can change later, keep A for last: it repeats the thumbnail less well (thumbnail critic 1).",
        "Judge on CTR and impressions on days 1-3, SEPARATELY from retention; keep the winner and log it in research/CHANNEL_LOG.md."]
PUB = "Publishing queue: the American Revolution is our proven era, so put this film early in the queue, never right after a flop (research/DATA_RULES.md). Publish the strongest videos 2-4 days apart."
PROMPT = ["For \"<exact title>\", first 3 days after publishing, day by day:", "Browse features: impressions, views, click-through rate.",
          "Suggested videos: impressions, views, click-through rate.", "Retention at 0:30 and 0:40. Average view duration.", "Numbers only, in a table."]
AFTER = "Targets: about 18 s of watch time per Browse impression (CTR x average view duration) and about 3.5 % Suggested CTR. If day-3 Suggested CTR is under about 2.5 % or watch time per impression under about 15 s, test a new thumbnail or title first."
INFILM = ["Cold open: the battle in brief, the 600-to-130 question, the hangings, and the promise of the stone (0:00).",
          "Fire and Sword: Ferguson, his threat as Shelby told it, the muster at Sycamore Shoals and the march (2:11).",
          "One Hour and Quarter: the ring round the ridge, the bayonet charges, Ferguson's death, the shooting after the white flags (5:45, 7:37).",
          "Red Chimneys: the march, Campbell's order against slaughtering prisoners, the court at Biggerstaff's, nine hanged (10:05).",
          "Thirty-two Miles of Rain: the escapes, Bethabara, the enlistments, Greene's about 130 (12:59).",
          "Cornwallis Turns Back, The Men Who Went Home, A Stone for the Enemy: Charlotte to Yorktown; Campbell, Sevier, Shelby, the Cherokee campaign; the 1930 stone (15:54, 18:07, 20:42)."]
CHECK = ["Chapters show on the progress bar, and each mark from chapter 1 on lands on its title card (within about 2 s).",
         "Play 0:00-0:40 on a phone: sound, sync, no black frames; unit boxes and names readable.",
         "The full description is there, with chapters and the music credit.",
         "No Content ID claim on the music (Studio > Copyright). The music is Epidemic Sound: the channel must be cleared on that account.",
         "Altered or synthetic content is ticked; category Education; not made for kids.",
         "Auto-captions: Ferguson, Shelby, Sevier, Campbell, Cleveland, Biggerstaff's, Bethabara, Allaire, Uzal Johnson, DePeyster, Sycamore Shoals, Watauga, Gilbert Town, Winnsboro, Waxhaws, Buford, Cornwallis, Tarleton.",
         "End screen and card open the right film; the comment is pinned.",
         "The description has no links."]
UP = ["Listen to the words listed under the owner note.", "Upload the master; paste title B, the description and the tags; upload youtube/thumb_A_ferguson_restored.jpg.",
      "Tick 'altered or synthetic content'.", "Set up Test & Compare.", "Add the end screen and the card; pin the comment; schedule.", "After 24-72 h, run the measuring prompt."]
CLAIMS = [["Claim", "Verdict", "Source"],
 ["900 riflemen (title A, film)", "The official report's figure (about nine hundred). DISPUTED: one modern article argues 1,300-1,750 fought", "FACT_NOTES part 1, ch. 1 (D 224-227)"],
 ["Won in one hour", "OK: 65 minutes (official report, Allaire); other counts 47 minutes to 'near an hour'", "part 1, ch. 2 (D 296-297)"],
 ["Hanged 9 prisoners a week later", "OK: nine hanged 14 October 1780 after a field court; battle 7 October", "part 1, ch. 4 (D 340, 510-511, 544)"],
 ["THEY (title B, thumbnails)", "The victorious militia. Never say Shelby ordered or presided over the hangings: Campbell commanded; Shelby says he stopped them after nine; others credit the commanding officer", "part 1, ch. 4 (D 342-343)"],
 ["THEY KILLED HIM IN ONE HOUR (thumbnails)", "OK: Ferguson was shot near the end of the battle of about 65 minutes. He was not hanged", "part 1, ch. 2"],
 ["Ferguson's face on the thumbnails", "Portrait miniature, anonymous, c. 1774-77 (private collection), public domain by age; the main thumbnail is an AI restoration of it", "assets/media/archive/SOURCES.md"],
 ["Overmountain Men (title C)", "The usual name for the army; it also held Virginians and Carolinians from east of the mountains", "part 1, ch. 1"],
 ["More than 600 prisoners", "OK; counts run from about 600 to 716", "part 2, accounting table"],
 ["Only about 130 still prisoners", "OK: Greene to Washington, 7 December 1780", "part 2, ch. 5"],
 ["1930 stone", "OK: unveiled 7 October 1930, from 'the citizens of the United States of America'. Hoover did not unveil it or mention Ferguson; a private donor paid", "part 2, ch. 8"],
 ["First governors", "OK: Sevier (Tennessee, 1796), Shelby (Kentucky, 1792)", "part 2, ch. 7"]]
OPEN = ["The owner's listening check above (before upload).",
        "Kept as they are by decision: red boxes crowding into the camp at about 6:57; THE AMERICAN SOUTH leaving at 5.87 s; the column standing still 13:13-13:26; the Catawba River lettering (OWNER_DECISIONS 33)."]
sources = desc.split("\nSOURCES\n", 1)[1].split("\n\n", 1)[0].splitlines()

# ---- Markdown ----
def mdt(rows): return "\n".join(["| " + " | ".join(str(c) for c in rows[0]) + " |", "|" + "---|" * len(rows[0])] + ["| " + " | ".join(str(c) for c in r) + " |" for r in rows[1:]])
bl = lambda xs: "\n".join("- " + x for x in xs)
md = f"""# {TITLE}
Battle 30, In The Margins format. Made by make_publish_guide_km.py from the text files in this folder.

## Owner note: before upload
{LISTEN_WHY}

{bl(LISTEN)}

{PUB}

## The final film
{mdt(FACTS)}

{mdt(SCORES)}

## 1. Titles
{mdt([["", "Title", "Chars", "vidIQ"]] + [[k, t, len(t), s] for k, t, s in titles])}

Why each is literally true: see titles.txt.

## 2. Thumbnails
![A MAIN](thumb_A_ferguson_restored.jpg)

{TA_CAP}

![Test & Compare](thumb_A_ferguson.jpg)

{TB_CAP}

{mdt(THUMBS)}

{THUMB_NOTE}

## 3. Test & Compare plan
{bl(TEST)}

## 4. Description (copy and paste; no links)
```
{desc}
```

## 5. Tags
```
{tags}
```

## 6. Chapters
```
{chr(10).join(chapters)}
```

## 7. Upload settings
```
{meta}
```

## 8. Publishing note
{PUB}

## 9. Measuring days 1-3 (standard Studio prompt)
```
{chr(10).join(PROMPT)}
```
{AFTER}

## 10. What is in this film
{bl(INFILM)}

## 11. Upload steps
{bl(UP)}

## 12. What to check after upload
{bl(CHECK)}

## 13. Packaging claims
{mdt(CLAIMS)}

## 14. Open items
{bl(OPEN)}
"""
open("PUBLISHING_GUIDE.md", "w", encoding="utf-8").write(md)

# ---- PDF ----
E_ = lambda rows: [[esc(str(c)) for c in r] for r in rows]
H = lambda t: P(t, "h1")
story = [Spacer(1, 16 * mm), P("KINGS MOUNTAIN", "cover"), P("WHAT HAPPENED TO BOTH ARMIES AFTER", "cover"), Spacer(1, 4 * mm),
         P("Publishing guide: everything you need to upload the finished video", "coversub"), Spacer(1, 8 * mm), img("thumb_A_ferguson_restored.jpg", 160), Spacer(1, 3 * mm), P(esc(TA_CAP), "coversub"), PageBreak()]
story += [H("Owner note: before upload"), P(esc(LISTEN_WHY), "warn"), *bullets([esc(x) for x in LISTEN]), P(esc(PUB)), P("The final film", "h2"), table(E_(FACTS), [45, 125]), Spacer(1, 4 * mm), table(E_(SCORES), [28, 45, 97]), PageBreak(), H("1. Titles"),
          table(E_([["", "Title", "Chars", "vidIQ"]] + [[k, t, len(t), s] for k, t, s in titles]), [32, 110, 13, 15]),
          Spacer(1, 2 * mm), P("Recommended main title: B (highest score, and it matches the thumbnail words). The owner picks."), PageBreak()]
story += [H("2. Thumbnails"), img("thumb_A_ferguson_restored.jpg", 108), P(esc(TA_CAP), "cell"), Spacer(1, 4 * mm), img("thumb_A_ferguson.jpg", 108), P(esc(TB_CAP), "cell"), Spacer(1, 4 * mm),
          table(E_(THUMBS), [100, 45]), Spacer(1, 2 * mm), P(esc(THUMB_NOTE)), P("3. Test &amp; Compare plan", "h2"), *bullets([esc(x) for x in TEST]), PageBreak(),
          H("Thumbnail sheet and feed-size check"), img("thumbs_sheet_ferguson.jpg", 172), PageBreak()]
story += [H("4. Description (copy and paste)"), P("NO links (channel rule). Paste it as it is.", "warn"),
          Preformatted(desc, S["mono"], maxLineLength=104), PageBreak(),
          P("5. Tags", "h2"), P(esc(tags)), P("6. Chapters", "h2"), table([["Starts", "Chapter"]] + [c.split(" ", 1) for c in chapters], [20, 150]), PageBreak()]
settings = [["Setting", "Value"]] + [list(map(str.strip, l.split(":", 1))) for l in meta.split("PINNED COMMENT")[0].splitlines()[1:] if ":" in l] + [["Pinned comment", pinned]]
story += [H("7. Upload settings"), table(E_(settings), [42, 128]), P("8. Publishing note", "h2"), P(esc(PUB)), PageBreak(),
          H("9. Measuring days 1-3"), Preformatted("\n".join(PROMPT), S["mono"]), Spacer(1, 3 * mm), P(esc(AFTER)),
          P("10. What is in this film", "h2"), *bullets([esc(x) for x in INFILM]), PageBreak(), P("11. Upload steps", "h2"), *bullets([esc(x) for x in UP]),
          P("12. What to check after upload", "h2"), *bullets([esc(x) for x in CHECK]), PageBreak(),
          H("13. Packaging claims"), table(E_(CLAIMS), [42, 88, 40]), P("14. Open items", "h2"), *bullets([esc(x) for x in OPEN])]
out = "KingsMountain-publishing-guide.pdf"
SimpleDocTemplate(out, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm, title="Kings Mountain - publishing guide").build(story, onFirstPage=page, onLaterPages=page)
print(out, "desc", len(desc))
