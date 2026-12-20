// M3F (m3-8), Hancock #26, MOVE 3 THE WALL: the result. Pickett's Charge over in less than an hour; about half of the ~12,500 killed, wounded
// or captured; lying wounded, Hancock's note to Meade (never seen a more formidable attack); Rule three (method card row 3 STAND WHERE IT HITS);
// the next day Lee begins his retreat. Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from hancock/): python3 kit/build_scene.py m3f gburg m3-8 m3-8 --borrow
// Map `gburg` (z15). THE 3 JULY LAYOUT: see m3a.js header; Meade's HQ 1578,644 (m2c).
// FACTS (FACT_NOTES move 3): the charge < 1 hour [S]; Confederate loss ABOUT half of ~12,500 [S] (ledger: ABOUT 12,500 ATTACKED · ABOUT HALF LOST ·
//   UNDER AN HOUR, FACT_NOTES card list); Hancock to Meade: "I have never seen a more formidable attack ..." [S WHN] (the note shows the quoted
//   words, as the script note asks); Lee began his retreat 4 July [S]; Rule 3 STAND WHERE IT HITS.
// Voice (voice.wav pauses, scene s): 2.63-3.16, 7.72-8.40, 9.25-9.46, 11.00-11.47, 13.50-14.19, 14.95-15.34, 17.60-18.18, 21.15-22.76 (end).
// Beats: frame 0 = m3e's last frame (1450,705 x2.1): the captured box at the guns, the red boxes outside the wall, Hancock lowered.
//   "Pickett's Charge was over": THE ARMIES steps out, the ledger PICKETT'S CHARGE; the camera pulls back wide while the red boxes fall back across
//   the fields to Seminary Ridge (dust); rows on their words: UNDER AN HOUR ("less than an hour"), ABOUT HALF LOST ("About half"), ABOUT 12,500
//   ATTACKED ("twelve and a half thousand"); the ledger leaves in the pause after "captured."; "Lying wounded": Hancock's lowered banner pulses;
//   "sent a note to Meade": a small blue courier rides from him to Meade's headquarters, Meade's banner; "never seen a more formidable attack":
//   parchment note; "Rule three": method card 3 (rows 1-2 lit, slot 3 a placeholder), STAND WHERE IT HITS on "stand where the blow will land";
//   "and stay there": the blue line pulses; "The next day": plaque 4 JULY 1863, THE ARMIES back; "Lee began his retreat": Lee's banner on
//   Seminary Ridge, red arrows west, the red boxes start west.
{
const P = "m3-8";
const T_OVER = at(P, "Pickett's Charge was over"), T_HOUR = at(P, "less than an hour"), T_HALF = at(P, "About half"), T_125 = at(P, "twelve and a half thousand"),
  T_KWC = at(P, "killed, wounded or captured"), T_LYING = at(P, "Lying wounded"), T_NOTE = at(P, "sent a note to Meade"), T_MEADE = at(P, "Meade:"),
  T_NEVER = at(P, "he had never seen"), T_RULE = at(P, "Rule three"), T_STAND = at(P, "stand where the blow will land"), T_STAY = at(P, "and stay there"),
  T_NEXT = at(P, "The next day"), T_LEE = at(P, "Lee began his retreat");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const C0 = [1450, 705, 2.1];
camera([[0, ...C0], [T_OVER + 0.3, 1448, 705, 2.08], [T_HALF + 0.6, 1360, 690, 1.25, "power2.inOut"], [T_NEXT, 1365, 690, 1.25], [T_LEE + 1.4, 1290, 690, 1.2, "sine.inOut"],
  [END, 1285, 690, 1.2, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = B.units[id].el.querySelector(".blk"), fl = blk.parentElement.lastElementChild;   // r2: a unit already hit
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }                                          // in the previous scene:
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };                  // its state at frame 0, no flash
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TRACE = (pts, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col, "stroke-width": (o.w || 3.4) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.75 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
// plaque (r2: 3 JULY 1863 date only, as m3c leaves it; 4 JULY 1863 on "The next day"), THE ARMIES (out for the ledger, the note and the method card)
BW.dateNow("3 JULY 1863");   // r2: date only (m3c dropped the 1:00 time on "Then the guns stopped")
BW.date("4 JULY 1863", T_NEXT + 0.3); SFX("tick", T_NEXT + 0.4);
const ARMIES = [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(0, 0.1, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_NEXT + 0.6, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3e's end
TRACE([[1496, 580], [1494, 654], [1466, 670], [1468, 720], [1464, 772], [1456, 830], [1458, 890]], { col: "#3e372c", w: 9.0, op: 0.95 });
const ROADF = [[1552, 474], [1388, 739], [1374, 756], [1286, 850]];
const OFF = (pts, d) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] + (b[1] - a[1]) / l * d, q[1] - (b[0] - a[0]) / l * d]; });
[7, -7].forEach((d) => TRACE(OFF(ROADF, d), { col: "#4a3b22", w: 2.2, op: 0.9 }));
const BU = { h1: [1534, 590, "X"], h2: [1528, 668, "X"], g1: [1530, 732, "XX"], g2: [1502, 752, "X"], vt: [1426, 840, "X"], s2: [1498, 960, "X"], s3: [1500, 1050, "X"],
  xi1: [1590, 425, "XX"], xi2: [1700, 425, "XX"], c1: [1833, 483, "XX"], c2: [1886, 590, "XX"], so1: [1470, 1170, "XX"], so2: [1440, 1210, "XX"] };
Object.entries(BU).forEach(([id, [x, y, e]]) => UNIT(id, "allies", [x, y], "infantry", { ech: e }));
HIT0("g1", { loss: 0.06, until: END + 1 }); HIT0("h2", { loss: 0.06, until: END + 1 });
UNIT("s1", "allies", [1486, 890], "infantry", { ech: "II" }); gsap.set(BLK("s1"), { scale: 0.85 });
HIT0("s1", { from: [1386, 942], at: [1486, 890], loss: 0.28, marks: 0, until: END + 1 });
const UG = { cg: [1484, 676], ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
const HQ = [1494, 846];
UNIT("hq", "allies", HQ, "cavalry", { ech: "" }); HIT0("hq", { loss: 0.05, until: END + 1 });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
gsap.set(HAN.firstElementChild, { rotation: 58, transformOrigin: "50% 100%", opacity: 0.85 });
// the captured Virginians at the guns (grey), Armistead's banner greyed on the ground
UNIT("armistead", "british", [1468, 712], "infantry", { ech: "" }); gsap.set(BLK("armistead"), { scale: 0.8 });
HIT0("armistead", { loss: 0.15, shaken: true, until: END + 1 }); BW.captured("armistead", 0, 0.01);
const ARMB = BANNER("armistead", "Lewis Armistead", "gb", "armistead", 0, { side: "sw", until: T_OVER + 1.2 });
gsap.set(ARMB.firstElementChild, { rotation: -32, transformOrigin: "0% 100%", opacity: 0.6, filter: "grayscale(1) brightness(0.85)" });
const C = { t1: [1402, 590], p3: [1428, 644], t2: [1376, 644], garnett: [1408, 740], kemper: [1404, 790] };
const ECH = { p3: "XX", t1: "X", t2: "X", garnett: "", kemper: "" };
Object.entries(C).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: ECH[id] }));
[["p3", 0.2], ["garnett", 0.2], ["kemper", 0.2], ["t1", 0.12], ["t2", 0.08]].forEach(([id, k]) => HIT0(id, { loss: k, shaken: true, until: END + 1 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "Pickett's Charge was over in less than an hour": the red boxes fall back across the fields; the ledger, each row on its words
const BK = { t1: [1190, 500], p3: [1210, 580], t2: [1160, 620], garnett: [1190, 720], kemper: [1180, 800] };
Object.entries(BK).forEach(([id, p], i) => march(id, [C[id], p], T_OVER + 0.2 + i * 0.12, T_KWC + 0.6 - T_OVER, { trail: false, dust: true, dustSize: 12, dustOp: 0.4 }));
BW.O.ledger.show(T_OVER + 0.3, { title: "PICKETT'S CHARGE", sub: "3 July 1863 · killed, wounded or captured" });
BW.rowParts("red", [["under an hour", T_HOUR + 0.3]]);
BW.rowParts("red", [["about half lost", T_HALF + 0.3]]);
BW.rowParts("red", [["about 12,500 attacked", T_125 + 0.3]]);
BW.O.ledger.hide(T_LYING - 0.2);
// "Lying wounded, Hancock sent a note to Meade": his lowered banner pulses; a small courier rides to Meade's headquarters, Meade's banner
PULSE(HAN.firstElementChild, T_LYING + 0.2, 1.1);
UNIT("cr", "allies", [1520, 840], "cavalry", { ech: "", t: T_NOTE + 0.05 }); gsap.set(BLK("cr"), { scale: 0.7 });
march("cr", [[1520, 840], [1560, 790], [1566, 720], [1574, 662]], T_NOTE + 0.2, 2.0, { trail: false, dustSize: 8, dustOp: 0.3 });
const MDB = BANNER("meade", "George G. Meade", "us", [1640, 640], T_MEADE + 0.05, { side: "east", until: T_NEVER + 0.1 });
// "he had never seen a more formidable attack": the parchment note (Hancock's words to Meade)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">HANCOCK TO MEADE &middot; 3 JULY 1863</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">never seen a more formidable attack</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_NEVER + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_RULE - 0.35); SFX("tick", T_NEVER + 0.1);
// "Rule three: stand where the blow will land, and stay there": method card 3 (rows 1-2 lit, slot 3 a placeholder until its words)
GG.METHOD = ["TAKE WHAT THEY LEAVE", "BUY THE MINUTES", "STAND WHERE IT HITS"]; GG.METHOD_TITLE = "THE HANCOCK METHOD";
const MC = GG.method(3, T_RULE + 0.05, T_NEXT + 0.4, [T_RULE + 0.3, T_RULE + 0.45, T_STAND + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
{ const R3 = MC.querySelectorAll(".row.lit")[2], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">3</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R3.offsetLeft}px;top:${R3.offsetTop}px;width:${R3.offsetWidth}px;overflow:hidden`;
  R3.parentNode.insertBefore(PH, R3); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_STAND + 0.05); }
SFX("tick", T_RULE + 0.1); SFX("tick", T_STAND + 0.1);
["h1", "h2", "g1", "g2", "vt", "s1", "s2"].forEach((id, i) => PULSE(BLK(id), T_STAY + 0.1 + i * 0.06, 1.18, id === "s1" ? 0.85 : 1));
PULSE(HAN.firstElementChild, T_STAY + 0.3, 1.1);
// "The next day, Lee began his retreat from Gettysburg": Lee's banner on Seminary Ridge, red arrows west, the red boxes start west
const LEE = BANNER("lee", "Robert E. Lee", "gb", [1037, 872], T_LEE + 0.05, { side: "sw" });
arw({ pts: [[1150, 540], [1040, 520], [930, 505]], side: "rome", t: T_LEE + 0.6, dur: 1.4, width: AW(1.2, 10) });
arw({ pts: [[1140, 770], [1030, 780], [920, 790]], side: "rome", t: T_LEE + 0.8, dur: 1.4, width: AW(1.2, 10) });
const WB = { t1: [1100, 490], p3: [1120, 575], t2: [1070, 615], garnett: [1100, 725], kemper: [1090, 810] };
Object.entries(WB).forEach(([id, p], i) => march(id, [BK[id], p], T_LEE + 0.5 + i * 0.1, END - T_LEE - 0.6, { trail: false, dustSize: 12, dustOp: 0.35 }));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 22.5], { show: true });
}
