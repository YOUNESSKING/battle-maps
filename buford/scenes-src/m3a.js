// M3A (m3-1, m3-2), John Buford #28, MOVE 3 THE RIDGES: 30 June 1863. Buford rides into Gettysburg about noon (two brigades + a horse
// battery, ~2,700 men); Pettigrew's brigade had come up the Chambersburg Pike that morning and turned back; ten roads met in the town.
// Lee's orders (no battle until concentrated); Heth asks leave to march in next morning, expecting cavalry at most with a brigade or two;
// "In other words" the ten roads could belong to Lee by noon. Style W borrow look (LOCK v2 = r22), content only. No gunfire (BW.gl not called).
// Build (from buford/): python3 kit/build_scene.py m3a gettys m3-1 m3-2 --borrow   (BASE = the real map name; the slot name santee has no images)
// Map `gettys` (slot santee, z14). Baked: Gettysburg (1077,616; carved name box 916-1057 x 612-640: keep off), the Chambersburg Pike (W,
//   `chamb` in kit/data/gettys_bake.json; NOTE it runs 300-600 m S of the real pike W of the Seminary: Pettigrew / Heth march ON THE BAKED ROAD),
//   the Harrisburg (NNE), York (NE), Hanover (E), Baltimore Pike (SE), Taneytown (S) and Emmitsburg (SSW) roads. Live (thin ink, only for the
//   ten spokes): Mummasburg, Carlisle, Fairfield roads (PLACES.md lines).
// FACTS (FACT_NOTES move 3): 30 Jun ~noon, 2 brigades + horse battery, ~2,700 (NPS marker); Pettigrew turned back; ten roads (NPS); Lee's order
//   no general engagement; Heth expected cavalry + a brigade or two (Heth report).
// Voice pauses (scene s): 1.35-1.64, 4.13-4.57, 7.37-7.79, 9.51-10.31, 10.97-11.30, 14.82-15.27, 17.21-17.93, 19.57-20.29, 23.35-24.17 (para
//   gap), 27.88-28.58, 31.04-31.45, 33.42-33.87, 36.65-37.40, 38.95-39.28, 42.33-43.03, 45.00-45.40; end 48.33.
// Beats: frame 0 title card MOVE 3 / THE RIDGES over the southern approaches; "thirtieth of June": plaque 30 JUNE 1863; "Buford rode into
//   Gettysburg": two blue cavalry boxes + the kit gun box come up the Emmitsburg Road into the town, Buford's banner; "about noon": the watch 12:00;
//   "twenty-seven hundred men": card ABOUT 2,700 MEN; "a Confederate infantry brigade": a red box on the baked pike far west, "come up the road":
//   it marches east, "turned back": it reverses west; "Ten roads met": ten ink spokes radiate from the square one by one; "held the way in":
//   the blue boxes pulse. m3-2 "Lee's orders": Lee's banner far west; "Henry Heth": Heth's banner + 6 red boxes on the pike at the west edge;
//   "Ash Hollow": Heth pulses; "march into Gettysburg": red arrow along the pike; "expected to meet cavalry": the blue cavalry pulses; "a brigade
//   or two of infantry": two red boxes pulse; "In other words": the ten spokes turn red one by one from the west; "belong to Lee": Lee pulses.
{
const P = "m3-1", Q = "m3-2";
const T_30 = at(P, "thirtieth of June"), T_BUF = at(P, "Buford rode into"), T_NOON = at(P, "about noon"), T_TWO = at(P, "two brigades"), T_BAT = at(P, "battery of horse artillery"),
  T_2700 = at(P, "twenty-seven hundred"), T_MORN = at(P, "That morning"), T_BRIG = at(P, "Confederate infantry brigade"), T_ROAD = at(P, "come up the road"),
  T_SEEN = at(P, "seen his cavalry"), T_TURN = at(P, "turned back"), T_TEN = at(P, "Ten roads met"), T_WHO = at(P, "Whoever held them"), T_WAY = at(P, "the way in"),
  T_LEE = at(Q, "Lee's orders"), T_WHOLE = at(Q, "whole army was together"), T_ONE = at(Q, "one of his division commanders"), T_HETH = at(Q, "Henry Heth"),
  T_ASH = at(Q, "Ash Hollow"), T_ASK = at(Q, "asked permission"), T_NEXT = at(Q, "the next morning"), T_EXP = at(Q, "He expected to meet cavalry"),
  T_BRG2 = at(Q, "a brigade or two"), T_OW = at(Q, "In other words"), T_BELONG = at(Q, "could belong to Lee");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const CARD = (txt, t0, t1) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t0, t1);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
const SPOKE = (pts, col, t, dur, until, w = 3.0) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.92 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L + 1 } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "sine.out" }, t);
  if (until != null) tl.to(p, { opacity: 0, duration: 0.5 }, until); return p; };
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the southern approaches -> the town -> west along the pike (Pettigrew) -> the town (spokes) -> wide west (Lee, Heth) -> the town
const _CK = [[0, 1010, 800, 1.45], [T_BUF + 0.4, 1010, 760, 1.5, "sine.inOut"], [T_2700, 1020, 660, 1.75, "sine.inOut"], [T_BRIG + 0.1, 960, 620, 1.65, "power2.inOut"],
  [T_ROAD + 0.8, 840, 570, 1.6, "sine.inOut"], [T_TURN + 1.2, 820, 560, 1.55, "sine.inOut"], [T_TEN + 0.2, 1060, 620, 1.62, "power2.inOut"], [T_WAY + 1.0, 1060, 620, 1.55, "sine.inOut"],
  [T_LEE + 0.5, 800, 560, 1.32, "power2.inOut"], [T_ASK + 0.6, 770, 520, 1.34, "sine.inOut"], [T_OW + 0.2, 800, 560, 1.36, "sine.inOut"], [END, 790, 560, 1.38, "sine.inOut"]];
camera(_CK);
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE RIDGES</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.12, { from: 1.6, shake: 4, until: T_BUF - 0.05 });
{ const el = BW.date("June", 0, null, false, { month: "1863", day: "June", note: "x" }); tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }   // full r1 (critic A nice 4): the two-line plaque "1863 / June" (was caps JUNE 1863)
BW.date("30 JUNE 1863", T_30 + 0.35); SFX("tick", T_30 + 0.45);
BW.time(T_NOON + 0.1, { hands: "12:00", header: "30 JUNE 1863" }); SFX("tick", T_NOON + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Buford rode into Gettysburg": two cavalry brigades + the horse battery up the Emmitsburg Road into the town
const EMM = [[906, 944], [923, 908], [941, 871], [960, 835], [981, 800], [1000, 764], [1019, 727], [1039, 692], [1060, 654]];
const BU0 = { c1: [941, 871], c2: [906, 944], g1: [880, 990] };
const BU1 = { c1: [985, 552], c2: [1112, 515], g1: [1000, 712] };
const VIA = { c1: [[1000, 764], [1039, 692], [1010, 660], [985, 600]], c2: [[981, 800], [1019, 727], [1060, 654], [1090, 600]], g1: [[923, 908], [960, 835], [985, 780]] };
UNIT("c1", "allies", BU0.c1, "cavalry", { ech: "X", t: T_BUF + 0.05 });
UNIT("c2", "allies", BU0.c2, "cavalry", { ech: "X", t: T_TWO + 0.05 });
UNIT("g1", "allies", BU0.g1, "artillery", { ech: "", t: T_BAT + 0.05 });
march("c1", [BU0.c1, ...VIA.c1, BU1.c1], T_BUF + 0.4, T_2700 - T_BUF - 0.6, { trail: false, dustSize: 16, dustOp: 0.45 });
march("c2", [BU0.c2, ...VIA.c2, BU1.c2], T_TWO + 0.4, T_2700 - T_TWO - 0.2, { trail: false, dustSize: 16, dustOp: 0.45 });
march("g1", [BU0.g1, ...VIA.g1, BU1.g1], T_BAT + 0.4, T_MORN - T_BAT - 0.4, { trail: false, dustSize: 14, dustOp: 0.4 });
const BUF = BANNER("buford", "John Buford", "us", "c1", T_BUF + 0.25, { side: "west" });
// "about twenty-seven hundred men": the card (THE ARMIES waits until it is gone)
CARD("ABOUT 2,700 MEN", T_2700 + 0.05, T_MORN - 0.15);
// "That morning, a Confederate infantry brigade had come up the road from the west, seen his cavalry, and turned back": on the BAKED pike
const CH = [[-5, 345], [35, 353], [75, 363], [116, 374], [157, 383], [198, 393], [237, 405], [277, 417], [316, 427], [355, 438], [396, 450], [435, 460], [476, 469],
  [516, 478], [556, 489], [596, 498], [636, 507], [675, 518], [715, 531], [754, 542], [794, 552], [834, 564], [874, 575], [914, 583], [954, 590], [994, 598], [1036, 607], [1077, 616]];
UNIT("pt", "british", [476, 469], "infantry", { ech: "X", t: T_BRIG + 0.1 });
march("pt", [[476, 469], [516, 478], [556, 489], [596, 498], [636, 507], [675, 518], [715, 531]], T_ROAD + 0.05, T_TURN - T_ROAD - 0.15, { trail: false, dustSize: 14, dustOp: 0.45 });
PULSE(BLK("c1"), T_SEEN + 0.1, 1.2);
march("pt", [[715, 531], [675, 518], [636, 507], [596, 498], [556, 489], [516, 478], [476, 469], [435, 460], [396, 450]], T_TURN + 0.15, 2.6, { trail: false, dustSize: 14, dustOp: 0.45 });
tl.to(B.units.pt.el, { autoAlpha: 0, duration: 0.5 }, T_TURN + 2.6);
// "Ten roads met at Gettysburg" (full r2 re-voice; was "in that town"): ten ink spokes from the square, one by one (clockwise from the west); the baked seven + the live Mummasburg,
//   Carlisle and Fairfield roads
const SP = {
  chamb: CH.slice(-10).reverse(),
  mumm: [[1077, 617], [1055, 550], [1025, 499], [960, 427], [905, 366]],
  carl: [[1078, 612], [1078, 540], [1078, 474], [1078, 400], [1077, 325], [1077, 265]],
  harris: [[1077, 616], [1093, 579], [1107, 539], [1119, 501], [1132, 462], [1147, 425], [1160, 387], [1173, 349], [1188, 311], [1203, 273]],
  york: [[1084, 614], [1126, 616], [1160, 594], [1195, 572], [1229, 550], [1262, 527], [1295, 502], [1326, 477], [1360, 454], [1395, 432]],
  hanover: [[1077, 616], [1129, 614], [1171, 612], [1212, 612], [1246, 615], [1285, 632], [1321, 650], [1358, 669], [1395, 685], [1433, 700]],
  balt: [[1077, 616], [1081, 657], [1084, 697], [1091, 736], [1104, 775], [1124, 812], [1147, 847], [1172, 880], [1197, 913]],
  taney: [[1077, 616], [1074, 658], [1073, 700], [1072, 743], [1070, 785], [1070, 826], [1070, 867], [1070, 908], [1069, 949]],
  emm: [[1077, 616], ...EMM.slice().reverse()],
  ffld: [[1078, 633], [1000, 655], [920, 677], [840, 700], [760, 722]] };
const ORD = ["chamb", "mumm", "carl", "harris", "york", "hanover", "balt", "taney", "emm", "ffld"];
const dT = Math.min(0.28, (T_WHO - T_TEN - 0.3) / 10);
const INK = ORD.map((k, i) => SPOKE(SP[k], "#2a2216", T_TEN + 0.1 + i * dT, 0.7, T_OW + 0.2 + i * 0.25, 3.2));
// "Whoever held them held the way in": the blue boxes pulse, the spokes glint
["c1", "c2", "g1"].forEach((id, i) => PULSE(BLK(id), T_WAY + 0.1 + i * 0.1, 1.2));
INK.forEach((p, i) => tl.to(p, { attr: { opacity: 0.45 }, duration: 0.25, yoyo: true, repeat: 1 }, T_WHO + 0.1 + i * 0.04));
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-2 "Lee's orders": Lee's banner far west (the army behind the mountains)
const LEE = BANNER("lee", "Robert E. Lee", "gb", [120, 650], T_LEE + 0.05, { side: "up" });
// "until his whole army was together": three red boxes gather far west on the pike
const RW = { r1: [116, 374], r2: [237, 405], r3: [355, 438] };
// "Henry Heth": his banner on the pike + six red boxes in column at the west edge
const HC = { r1: [116, 374], r2: [198, 393], r3: [277, 417], r4: [355, 438], r5: [157, 383], r6: [237, 405] };
UNIT("r1", "british", RW.r1, "infantry", { ech: "X", t: T_WHOLE + 0.05 });
UNIT("r2", "british", RW.r2, "infantry", { ech: "X", t: T_WHOLE + 0.2 });
UNIT("r3", "british", RW.r3, "infantry", { ech: "X", t: T_WHOLE + 0.35 });
// the column closes up on Heth's name (6 boxes, spaced >= 40 map px = 53 screen px; two rows: the pike + beside it)
const HC2 = { r1: [150, 352], r2: [236, 376], r3: [322, 400], r4: [410, 424], r5: [196, 430], r6: [292, 456] };
["r1", "r2", "r3"].forEach((id, i) => march(id, [RW[id], HC2[id]], T_HETH + 0.1 + i * 0.08, 1.0, { trail: false, dustSize: 12, dustOp: 0.35 }));
UNIT("r4", "british", HC2.r4, "infantry", { ech: "X", t: T_HETH + 0.15 });
UNIT("r5", "british", HC2.r5, "infantry", { ech: "X", t: T_HETH + 0.3 });
UNIT("r6", "british", HC2.r6, "infantry", { ech: "X", t: T_HETH + 0.45 });
const HETH = BANNER("heth", "Henry Heth", "gb", "r4", T_HETH + 0.1, { side: "se" });
PULSE(HETH.firstElementChild, T_ASH + 0.1, 1.12);
// "asked permission to march into Gettysburg the next morning": a red arrow along the baked pike toward the town
arw({ pts: CH.slice(10, 25), side: "rome", t: T_ASK + 0.2, dur: 1.6, width: AW(1.35, 12) });
// "He expected to meet cavalry, at most with a brigade or two of infantry behind it": the blue cavalry pulses; two red boxes pulse
["c1", "c2"].forEach((id, i) => PULSE(BLK(id), T_EXP + 0.3 + i * 0.1, 1.25));
PULSE(BUF.firstElementChild, T_EXP + 0.5, 1.1);
["r4", "r6"].forEach((id, i) => PULSE(BLK(id), T_BRG2 + 0.1 + i * 0.12, 1.2));
// "In other words, by noon the next day, those ten roads could belong to Lee": the spokes turn red one by one from the west
const RED = ORD.map((k, i) => SPOKE(SP[k], "#bc2528", T_OW + 0.2 + i * 0.25, 0.6, null, 3.6));
PULSE(LEE.firstElementChild, T_BELONG + 0.15, 1.12);
// THE ARMIES after the card, while both sides are on the map
BW.legend(T_MORN + 0.6, END + 1, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
if (GD.var.audit) LABEL_AUDIT([3, 7, 12, 17, 22, 28, 34, 40, 46], { show: true });
}
