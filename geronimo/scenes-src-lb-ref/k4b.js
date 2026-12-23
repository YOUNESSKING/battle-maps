// K4B (ch4-3, ch4-4), Battle 27 "After the Little Bighorn", CHAPTER 4: Custer's 1874 Black Hills expedition and the gold on French Creek; the
// miners pour in; the 1875 commission's offer; the winter ultimatum that sent the Army into the field. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k4b hills ch4-3 ch4-4 --borrow
// Map `hills` (z9, 4.53 px/km). Map px (kit/PLACES.md + scratch geo LYT of the hills bake): Harney Peak 1410,752, French Creek gold 1384,803,
//   custer_stockade 1400,814, Bear Butte 1448,443, Deadwood 1338,493 (painted), Red Cloud Agency 1445,1350, Spotted Tail Agency 1697,1260.
//   1874 route (schematic, from the north: Belle Fourche side -> the western hills -> French Creek): 1258,45 .. 1185,328 .. 1305,674 .. 1385,801.
//   Reservation (1868) on this map: 104.05W (x 1222) east, 43.0N (y 1186) north: red hatch on "treaty land".
// FACTS (FACT_NOTES 90-92): 1874 expedition ~1,000 men (10 cos. 7th Cav, 2 inf. cos., 3 Gatlings + a cannon, ~110 wagons), left Fort Lincoln 2 July
//   1874, gold on French Creek late July-early August; Custer's dispatch: "Gold has been found at several places" (spoken). 1875 Allison commission:
//   $6 million to buy or $400,000 a year to lease (spoken); Lakota asked ~ $70 million (spoken "closer to seventy million"). 6 Dec 1875 order:
//   report to the agencies by 31 Jan 1876 or be treated as hostile. The plaque shows 1874 (no month spoken), 1875, 1876.
// Voice (scene s; pauses 6.82-7.19, 8.79-9.43, 11.11-11.71, 12.64-13.04, 15.36-15.70, 17.43-17.89, 20.50-21.21 | ch4-4 21.17: 22.23-22.43,
//   23.61-24.20, 27.68-27.93, 31.45-32.24, 33.80-34.17, 36.94-37.45, 39.97-40.37, 42.85-43.23, 46.73-47.32, 48.66-49.25, 49.91-50.22, 55.28-55.53,
//   57.40-57.80, 59.35-60.04, 62.69-63.02, 64.68-end 65.39).
// Beats: "eighteen seventy-four": plaque 1874; "an expedition": the column (3 cavalry, the gun box, the wagons) drops in at the north and
//   winds south into the hills; "about a thousand men": card; "the Black Hills": label; "George Custer": his banner; "French Creek": the carved
//   name, the column halts on the creek; "panned the gravel": a gold glint; "gold has been found at several places": the parchment note
//   (the dispatch). ch4-4 "The word gold": the glint flares, the camera pulls back; "Thousands of miners poured into the Hills": pale miner
//   marks stream in from the east and south; "onto treaty land": the reservation's red hatching; "half-hearted attempts": one blue box
//   rides out, stops, the miners pass it; "eighteen seventy-five": plaque; "a government commission": a blue box with its tag near the
//   agencies; "to buy the Black Hills": label + light; "six million" / "four hundred thousand a year" / "seventy million": the ledger rows;
//   "talks broke down": the commission leaves; "every Lakota band": red boxes out on the plains; "the agencies":
//   rings + label; "end of January": plaque 1876; "hostile": red stamp HOSTILE over the bands; "sent the Army into the field":
//   blue columns from the south-west and the north-east with thin arrows; "Custer to the Little Bighorn": his banner, the arrow on to the
//   north-west.
{
const P = "ch4-3", Q = "ch4-4";
const T_1874 = at(P, "eighteen seventy-four"), T_EXP = at(P, "an expedition"), T_1000 = at(P, "about a thousand men"), T_BH = at(P, "into the Black Hills"),
  T_FORT = at(P, "for a fort"), T_GC = at(P, "George Custer"), T_FC = at(P, "On French Creek"), T_PAN = at(P, "panned the gravel"),
  T_DISP = at(P, "sent out a dispatch"), T_GOLD = at(P, "gold has been found");
const T_WORD = at(Q, "The word"), T_THOU = at(Q, "Thousands of miners"), T_TREATY = at(Q, "onto treaty land"), T_HALF = at(Q, "the Army made only"),
  T_1875 = at(Q, "In eighteen seventy-five"), T_COMM = at(Q, "a government commission"), T_BUY = at(Q, "to buy the Black Hills"),
  T_6M = at(Q, "six million dollars"), T_400 = at(Q, "four hundred thousand"), T_ASK = at(Q, "The Lakota leaders"), T_70 = at(Q, "seventy million"),
  T_BROKE = at(Q, "The talks broke down"), T_WINT = at(Q, "That winter"), T_BAND = at(Q, "every Lakota band"), T_AGEN = at(Q, "report to the agencies"),
  T_JAN = at(Q, "end of January"), T_PLW = at(Q, "Plains winter"), T_HOST = at(Q, "treated as hostile"), T_ORDER = at(Q, "That order"),
  T_FIELD = at(Q, "into the field"), T_CUS = at(Q, "and Custer to the Little Bighorn");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const GOLD = [1390, 806], RCA = [1445, 1350], STA = [1697, 1260], BHC = [1400, 640];
camera([[0, 1290, 420, 1.55], [T_EXP, 1280, 440, 1.6, "sine.inOut"], [T_GC, 1320, 640, 1.7, "sine.inOut"], [T_PAN, 1385, 790, 2.5, "power2.inOut"],
  [T_WORD, 1388, 795, 2.6, "sine.inOut"], [T_THOU + 0.6, 1520, 820, 0.95, "power2.inOut"], [T_1875, 1530, 820, 0.97, "sine.inOut"],
  [T_COMM + 1.0, 1500, 1000, 1.25, "power2.inOut"], [T_BROKE, 1480, 960, 1.22, "sine.inOut"], [T_BAND + 0.8, 1300, 820, 0.85, "power2.inOut"],
  [T_FIELD, 1320, 800, 0.82, "sine.inOut"], [END, 1440, 740, 0.78, "sine.inOut"]]);
// territory hatch (fix full r2, critic A 5: lines 5.6/13 px at full opacity + a 14 px band so a 720p crop samples locked red; fix full r1, critic A 8; the SAME helper in c3, k3c, k4a, k4b, k4c-free, k4d, k6a, p2): the kit's HATCH_LAYER in the locked side colour
//   (#bc2528 red / #2c57b7 blue), lines wide enough to read RED (not brown) over the green map, a side-colour band inside the edge and a thin gold boundary
//   line on the edge (proper polygons only: no clipping rectangles). TERR_T(polys, side, t, { out, fin, fout }) = in at t (t <= 0: up at frame 0), out at o.out.
const TERR = (polys, side) => { const col = side === "allies" ? "#2c57b7" : "#bc2528", d = HATCH_LAYER(polys, col, 5.6, 13, 1), sv = d.querySelector("svg"), NS = "http://www.w3.org/2000/svg", E = [];
  (Array.isArray(polys[0][0]) ? polys : [polys]).forEach((pl, i) => { const pts = pl.map((q) => q.join(",")).join(" "), id = `${sv.querySelector("pattern").id}c${i}`;
    const cp = document.createElementNS(NS, "clipPath"), cq = document.createElementNS(NS, "polygon"); cp.setAttribute("id", id); cq.setAttribute("points", pts); cp.appendChild(cq); sv.querySelector("defs").appendChild(cp);
    [[col, 14, 0.95, `url(#${id})`], ["#ecc762", 2.2, 0.95, null]].forEach(([c, w, op, clip]) => { const e = document.createElementNS(NS, "polygon"); e.setAttribute("points", pts);
      Object.entries({ fill: "none", stroke: c, "stroke-linejoin": "round", opacity: op, "stroke-width": w }).forEach(([k, v]) => e.setAttribute(k, v)); if (clip) e.setAttribute("clip-path", clip);
      e.dataset.w = w; sv.appendChild(e); E.push(e); }); });
  onCam((s) => E.forEach((e) => e.setAttribute("stroke-width", (e.dataset.w / s).toFixed(3)))); return d; };
const TERR_T = (polys, side, t, o = {}) => { const d = TERR(polys, side); if (t <= 0) gsap.set(d, { autoAlpha: 1 }); else tl.to(d, { autoAlpha: 1, duration: o.fin ?? 0.5, ease: "sine.inOut" }, t);
  if (o.out != null) tl.to(d, { autoAlpha: 0, duration: o.fout ?? 0.8, ease: "sine.inOut" }, o.out); return d; };
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
const OUT = (id, t) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, t);
const SUB = (pts, f0, f1, n = 10) => Array.from({ length: n + 1 }, (_, k) => posOn(pts, f0 + (f1 - f0) * k / n));
const CARD = (txt, size, t, until) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:${size}px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 860, t, until);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
BW.dateNow("1876");
BW.date("1874", T_1874 + 0.1); SFX("tick", T_1874 + 0.2);
const ARM = [{ name: "US Army", sub: "the 1874 expedition", color: "#2c57b7" }, { name: "Lakota", sub: "the bands", color: "#bc2528" }];
// ---------------------------------------------------------------------------------------------------------------------------------
// ch4-3 "an expedition of about a thousand men into the Black Hills": the column winds south to French Creek
const ROUTE = [[1258, 45], [1203, 200], [1185, 328], [1211, 456], [1247, 532], [1276, 608], [1305, 674], [1342, 735], [1371, 785], [1385, 801]];
const COL = [["c1", "cavalry", 0.36, 1.0], ["c2", "cavalry", 0.29, 0.93], ["g1", "artillery", 0.22, 0.86], ["w1", "supply", 0.15, 0.79], ["c3", "cavalry", 0.08, 0.72]];
COL.forEach(([id, ty, f0, f1], i) => { UNIT(id, "allies", posOn(ROUTE, f0), ty, { ech: "", t: T_EXP + 0.05 + i * 0.1 });
  march(id, SUB(ROUTE, f0, f1), T_EXP + 0.7, T_FC - T_EXP - 0.6, { trail: false, dustSize: 16, dustOp: 0.4 }); });
CARD("ABOUT 1,000 MEN", 72, T_1000 + 0.05, T_FORT + 0.6);
BW.legend(T_EXP + 0.4, T_6M - 0.4, ARM);
PLACE_LABEL("Black Hills", BHC, T_BH + 0.3, { size: 30, dy: 0 });
const CB = BANNER("custer", "George A. Custer", "us", "c1", T_GC + 0.05, { side: "ne", until: T_WORD + 0.8 });
// "On French Creek": the carved name; "panned the gravel": the gold glint
RIVER("french_creek_h", "French Creek", T_FC + 0.05, { near: [1470, 832], side: "below", size: 34 });
const GL = pinS(GG.pin(`<div style="width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,#fffbe0 0%,#ffd75a 38%,rgba(255,200,60,0) 72%);box-shadow:0 0 16px 6px rgba(255,210,90,.55)"></div>`, GOLD[0], GOLD[1], {}));
gsap.set(GL, { autoAlpha: 0 }); tl.to(GL, { autoAlpha: 1, duration: 0.4 }, T_PAN + 0.3);
tl.to(GL.firstElementChild, { scale: 1.5, opacity: 0.6, duration: 0.5, yoyo: true, repeat: 5, ease: "sine.inOut" }, T_PAN + 0.7);
SFX("tick", T_PAN + 0.35);
// "gold has been found at several places": the parchment note (the dispatch)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">CUSTER &middot; HIS DISPATCH, 1874</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:50px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;Gold has been found at several places.&rdquo;</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_GOLD - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_WORD + 0.6); SFX("tick", T_GOLD);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch4-4 "The word gold did what it always did": the glint flares; the column's work is done (it fades)
RING(GOLD, 40, T_WORD + 0.1, T_THOU + 1.5, "#ffd75a"); SFX("whoosh", T_WORD + 0.15);
COL.forEach(([id], i) => OUT(id, T_WORD + 1.0 + i * 0.08));
tl.to(GL, { autoAlpha: 0, duration: 0.8 }, T_1875);
// "Thousands of miners poured into the Hills": pale marks stream in from the east and the south
const BHP = [[1220, 306], [1306, 332], [1398, 345], [1485, 358], [1548, 407], [1586, 475], [1583, 902], [1514, 970], [1449, 1030], [1370, 1058], [1298, 1028], [1248, 976]];
const MIN = []; for (let k = 0; k < 34; k++) { const h = (n) => { const v = Math.sin((k * 13 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const east = k % 3 !== 2, a = east ? [2880, 380 + 900 * h(1)] : [1150 + 900 * h(2), 1620];
  const b = [1270 + 280 * h(3), 420 + 560 * h(4)], t0 = T_THOU + 0.1 + 0.11 * k, dur = 2.6 + 0.8 * h(5);
  const el = pinS(GG.pin(`<div style="width:15px;height:10px;background:#f6efdc;border:1.5px solid #5a4a2c;border-radius:1px;box-shadow:0 1px 2px rgba(0,0,0,.5)"></div>`, a[0], a[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.95, duration: 0.3 }, t0);
  tl.to(el, { left: b[0], top: b[1], duration: dur, ease: "sine.out" }, t0); tl.to(el, { autoAlpha: 0, duration: 0.8 }, T_WINT + 0.2 + 0.02 * k); MIN.push(el); }
SFX("whoosh", T_THOU + 0.2);
// "onto treaty land": the reservation (Lakota land by the 1868 treaty), red hatching for a while
TERR_T([[1222, -314], [2514, -314], [2578, -210], [2546, -93], [2603, 40], [2568, 156], [2508, 282], [2466, 328], [2491, 442], [2598, 516], [2735, 561], [2821, 633],
  [2850, 631], [2930, 735], [2892, 851], [2957, 959], [3069, 1059], [3167, 1145], [3225, 1186], [1222, 1186]], "british", T_TREATY + 0.05, { out: T_TREATY + 3.95 });
// "the Army made only half-hearted attempts to keep them out": one blue box rides out east of the hills, stops; the miners pass it
UNIT("ha", "allies", [1820, 560], "cavalry", { ech: "", t: T_HALF + 0.1 });
march("ha", [[1820, 560], [1900, 610]], T_HALF + 0.6, 1.4, { trail: false, dustSize: 16, dustOp: 0.35 });
PULSE(BLK("ha"), T_HALF + 2.2, 1.15); OUT("ha", T_1875 + 0.4);
BW.date("1875", T_1875 + 0.1); SFX("tick", T_1875 + 0.2);
// "a government commission came to buy the Black Hills": the commission near the agencies (tag); label + light on the hills
UNIT("cm", "allies", [1560, 1190], "supply", { ech: "", t: T_COMM + 0.1, name: "COMMISSION", nameAt: T_COMM + 0.3 });
PLACE_LABEL("Black Hills", BHC, T_BUY + 0.3, { size: 30, dy: 0 });
focus(BHC, 140, T_BUY + 0.2, T_70 + 0.5);
// the offer and the ask: the ledger (THE ARMIES steps out)
BW.O.ledger.show(T_6M - 0.2, { title: "THE BLACK HILLS", sub: "1875" });
BW.rowParts("blue", [["offered: $6,000,000 to buy", T_6M + 0.05]]);
BW.rowParts("blue", [["or $400,000 a year to lease", T_400 + 0.05]]);
BW.rowParts("red", [["asked: closer to $70,000,000", T_70 + 0.05]]);
BW.O.ledger.hide(T_BROKE + 0.9);
// "The talks broke down": the commission leaves
TAGOUT("cm", T_BROKE);
march("cm", [[1560, 1190], [1700, 1330]], T_BROKE + 0.1, 1.4, { trail: false, dustSize: 14, dustOp: 0.3 }); OUT("cm", T_BROKE + 1.3);
BW.legend(T_BROKE + 1.2, END + 1, [{ name: "US Army", sub: "into the field", color: "#2c57b7" }, { name: "Lakota", sub: "the bands", color: "#bc2528" }]);
// "That winter, the government ordered every Lakota band to report to the agencies by the end of January"
const BANDS = { r1: [640, 470], r2: [860, 330], r3: [720, 790], r4: [1040, 940], r5: [1000, 580] };
Object.entries(BANDS).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_BAND + 0.1 + i * 0.1 }));
RING(RCA, 30, T_AGEN + 0.4, T_HOST); RING(STA, 30, T_AGEN + 0.5, T_HOST);
PLACE_LABEL("the agencies", [1570, 1320], T_AGEN + 0.5, { size: 30, dy: 50 });
[[[1040, 1010], [1330, 1270]], [[1060, 620], [1300, 1180]]].forEach((pts, i) => arw({ pts, side: "carth", t: T_AGEN + 0.6 + i * 0.15, dur: 1.0, width: AW(1.0, 8) }));
BW.date("1876", T_JAN + 0.1); SFX("tick", T_JAN + 0.2);
Object.keys(BANDS).forEach((id, i) => PULSE(BLK(id), T_PLW + 0.1 + i * 0.07, 1.15));
// "or be treated as hostile": the red stamp over the bands
{ const ST = scr0(`<div style="font-family:Oswald;font-weight:700;font-size:92px;letter-spacing:.18em;color:#b3221c;border:7px solid #b3221c;padding:2px 30px;transform:rotate(-8deg);background:rgba(240,228,200,.12);text-shadow:0 0 1px #b3221c">HOSTILE</div>`,
    "left:1240px;top:640px;");   // fix full r2 (critic A 12): on clear ground east of the hills, off the red boxes
  slam(ST, T_HOST + 0.05, { from: 2.0, shake: 3, until: T_FIELD + 0.4 }); }
// "That order is what sent the Army into the field": columns from the south-west (Crook) and the north-east (Terry, the 7th); thin arrows
const SW = { a1: [800, 1480], a2: [870, 1530] }, SW1 = { a1: [860, 1230], a2: [930, 1280] };
Object.entries(SW).forEach(([id, p], i) => { UNIT(id, "allies", p, i ? "infantry" : "cavalry", { ech: "", t: T_ORDER + 0.1 + i * 0.1 }); march(id, [p, SW1[id]], T_ORDER + 0.5, 2.6, { trail: false, dustSize: 16, dustOp: 0.4 }); });
arw({ pts: [[870, 1180], [850, 1060], [820, 980]], side: "carth", t: T_FIELD + 0.1, dur: 1.2, width: AW(1.1, 9) });
const NE = { e1: [2640, 230], e2: [2720, 270] }, NE1 = { e1: [2300, 210], e2: [2380, 250] };
Object.entries(NE).forEach(([id, p], i) => { UNIT(id, "allies", p, "cavalry", { ech: "", t: T_ORDER + 0.3 + i * 0.1 }); march(id, [p, NE1[id]], T_ORDER + 0.7, 2.6, { trail: false, dustSize: 16, dustOp: 0.4 }); });
BANNER("custer", "George A. Custer", "us", "e1", T_CUS + 0.25, { side: "sw" });
arw({ pts: [[2240, 200], [2000, 150], [1760, 120]], side: "carth", t: T_CUS + 0.3, dur: 1.4, width: AW(1.1, 9) });
Object.keys(BANDS).forEach((id, i) => PULSE(BLK(id), T_CUS + 0.6 + i * 0.06, 1.12));
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55, 59, 63], { show: true });
}
