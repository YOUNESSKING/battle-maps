// K2B (ch2-3, ch2-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 2: Miles's orders (pursue until capture); Captain Henry Lawton's column
// leaves Fort Huachuca on 5 May 1886 (picked cavalry, infantry, scouts, a mule train; Dr. Leonard Wood, who ended up commanding the infantry),
// crosses into Sonora and climbs into the Sierra Madre (ridges of 9,000-10,000 feet, Lawton reported); weeks of nothing; 13 July the scouts
// surprise the camp on a bend of the Yaqui, the people get away over the ridges (NO firing: fact-check), Lawton takes horses and supplies; by late
// July 14 infantrymen left, most without shoes; the ledger 3,041 miles marched and scouted, 0 prisoners. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k2b border ch2-3 ch2-4 --borrow
// Map `border` (z9). Map px: Fort Huachuca 1041,639, Fort Bowie 1373,385, the 1854 line y ~733 here; the Yaqui (river line yaqui_b) runs
//   30.48 N .. 29.2 N at ~-109.3 (x ~1410-1440, y ~1090-1600); the camp bend = LYT(29.93, -109.33) (schematic: the 13 July camp is not located
//   more exactly in our sources). No photo of Lawton in assets/media: he is a NAME TAG, not a banner (brief).
// FACTS (FACT_NOTES_part1 C): Lawton left Fort Huachuca 5 May 1886 with picked men, scouts, a pack train; Asst. Surgeon Leonard Wood later
//   commanding the infantry; 13 July surprised the camp on the Yaqui, the Apaches escaped, lost horses/supplies; infantry down to 14 by late July,
//   shoeless; 1,396 + 1,645 = 3,041 miles "marched and scouted" (Lawton's report); 0 prisoners.
// Beats (voice pauses, scene s: 1.27-1.73, 4.26-4.65, 7.48-7.96, 10.02-10.78, 11.69-12.00, 16.22-16.57, 17.17-17.46, 19.02-19.47, 22.35-22.75,
//   25.24-25.88, 29.24-29.61, 29.78-30.13, 31.11-31.55, 34.36-35.10 | ch2-4 35.05: 36.89-37.54, 45.15-45.69, 48.15-48.70, 53.66-54.19,
//   56.43-56.79, 60.15-60.58, 61.53-end 62.27):
//   frame 0: Miles's banner at Fort Bowie, plaque APRIL 1886, THE ARMIES; "continue a pursuit until capture": parchment note (the spoken words);
//   "So Miles sent a column": the banner pulses; "On the fifth of May": plaque 5 MAY 1886; "Captain Henry Lawton": his cavalry box + tag at Fort
//   Huachuca (+ label); "infantry" / "scouts" / "a mule train": a box each, on its word; "Leonard Wood": tag DR. LEONARD WOOD on the infantry box;
//   "crossed into Sonora": the column rides south in file (steady speed, route line), across the line; "the Sierra Madre": label + the red band
//   ahead slips away over the ridges; "nine and ten thousand feet": caption. ch2-4 "For weeks": the column winds through the mountains;
//   "the thirteenth of July": plaque 13 JULY 1886, the camp on the Yaqui (red marks, red boxes, carved YAQUI); "surprised the camp": the scouts
//   dash in; "got away over the ridges": the red boxes + marks slip east over the ridge before the scouts arrive (no shots, no dead);
//   "horses and supplies": the red supply box goes grey (captured); "fourteen men": the infantry box shrinks + caption; "three thousand and
//   forty-one miles": the whole route traced, the ledger (THE ARMIES out); "Not one prisoner": its row.
{
const P = "ch2-3", Q = "ch2-4";
const T_CONT = at(P, "continue a pursuit until capture"), T_SENT = at(P, "So Miles sent a column"), T_MAY = at(P, "On the fifth of May"),
  T_LAW = at(P, "Captain Henry Lawton"), T_HUA = at(P, "Fort Huachuca"), T_INF = at(P, "infantry, scouts"), T_SCT = at(P, "scouts and a mule train"),
  T_MULE = at(P, "a mule train"), T_WOOD = at(P, "Leonard Wood"), T_CROSS = at(P, "They crossed into Sonora"), T_SM = at(P, "climbed into the Sierra Madre"),
  T_RIDGE = at(P, "ridges ran to nine and ten thousand feet");
const T_WEEKS = at(Q, "For weeks they found almost nothing"), T_13 = at(Q, "the thirteenth of July"), T_SURP = at(Q, "finally surprised the camp"),
  T_YAQ = at(Q, "a bend of the Yaqui River"), T_AWAY = at(Q, "the people got away over the ridges"), T_HORSE = at(Q, "horses and supplies"),
  T_14 = at(Q, "fourteen men"), T_REP = at(Q, "In his report"), T_3041 = at(Q, "three thousand and forty-one"), T_MARCH = at(Q, "marched and scouted"),
  T_NOT = at(Q, "Not one prisoner");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const HUA = [1041, 639], BOWIE = [1373, 385], CAMP = LYT(29.93, -109.33);
camera([[0, 1220, 560, 1.12], [T_SENT, 1220, 560, 1.12], [T_MAY + 1.2, 1080, 620, 1.45, "power2.inOut"], [T_CROSS, 1085, 640, 1.45],
  [T_CROSS + 3.4, 1210, 900, 1.15, "sine.inOut"], [T_SM + 3.0, 1330, 1050, 1.08, "sine.inOut"], [T_WEEKS + 1.0, 1380, 1120, 1.1, "sine.inOut"],
  [T_13 + 1.2, 1420, 1240, 1.4, "power2.inOut"], [T_14 + 1.0, 1455, 1225, 1.52, "sine.inOut"], [T_REP + 1.0, 1260, 900, 0.86, "power2.inOut"], [END, 1260, 905, 0.87]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const DUST = { trail: false, dustSize: 20, dustOp: 0.35 };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const MARK = (p, t, col = "#bc2528", r = 8) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "sine.inOut" }, t + (k - 1) * dur / (pts.length - 1)); };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 4.0) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
// path helpers: length, point at arclength, sub-path between two arclengths (a column in file on one road: boxes never cross)
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const SUB = (pts, a, b) => { const out = []; let acc = 0; const at_ = (d) => { let s = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (s + l >= d) { const q = (d - s) / (l || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]; } s += l; } return pts[pts.length - 1]; };
  out.push(at_(a)); for (let i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc > a && acc < b) out.push(pts[i]); } out.push(at_(b)); return out; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("APRIL 1886");
const ARMIES = [{ name: "US Army", sub: "", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "", color: "#bc2528" }];
BW.legend(0, T_3041 - 0.3, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: Miles's banner at Fort Bowie on a garrison box
UNIT("gar", "allies", [BOWIE[0] - 10, BOWIE[1] + 40], "infantry", { ech: "" });
BANNER("miles", "Nelson Miles", "us", "gar", 0, { side: "ne", until: T_CROSS + 0.5 });
// "the troops were to continue a pursuit until capture": the parchment note (the spoken words)
{ const N = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">MILES&rsquo;S ORDERS &middot; 1886</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px">&ldquo;continue a pursuit until capture&rdquo;</div></div>`, "left:0;right:0;top:640px;display:flex;justify-content:center;");
  tl.fromTo(N, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_CONT - 0.05);
  tl.to(N, { autoAlpha: 0, duration: 0.4 }, T_SENT - 0.1); SFX("tick", T_CONT); }
PULSE(BLK("gar"), T_SENT + 0.2, 1.2);
// "On the fifth of May, Captain Henry Lawton rode south from Fort Huachuca": plaque; his box + tag; the label; then a box per word
BW.date("5 MAY 1886", T_MAY + 0.3); SFX("tick", T_MAY + 0.4);
// the column in file on one road (lead-in north of the fort, then south across the line into the Sierra Madre)
const ROAD = [[1030, 380], [1036, 520], [HUA[0], HUA[1]], [1060, 700], [1082, 765], [1120, 850], [1170, 935], [1230, 1000], [1300, 1050], [1380, 1075], [1450, 1110], [1510, 1170], [1500, 1235], [1458, 1262]];
const LTOT = LEN(ROAD), L0 = LEN(ROAD.slice(0, 3)), SP = 74;   // SP = map px between boxes in file
const IDS = ["law", "inf", "sct", "mule"], TYPES = { law: "cavalry", inf: "infantry", sct: "infantry", mule: "supply" };
const TIN = { law: T_LAW + 0.1, inf: T_INF + 0.05, sct: T_SCT + 0.05, mule: T_MULE + 0.05 };
const NAMES = { law: ["CAPT. HENRY LAWTON", T_LAW + 0.15], sct: ["APACHE SCOUTS", T_SCT + 0.1], mule: ["MULE TRAIN", T_MULE + 0.1] };
const POS = (d) => SUB(ROAD, 0, d).pop();
IDS.forEach((id, i) => UNIT(id, "allies", POS(L0 - i * SP), TYPES[id], { ech: "", t: TIN[id], ...(NAMES[id] ? { name: NAMES[id][0], nameAt: NAMES[id][1] } : {}) }));
PLACE_LABEL("Fort Huachuca", [HUA[0] + 150, HUA[1] - 4], T_HUA + 0.05, { size: 26, dy: 0 });   // r2 (critic A 11): clear of the LAWTON tag
TAGOUT("sct", T_SCT + 3.0); TAGOUT("mule", T_MULE + 2.8);
// "With him went an Army surgeon named Leonard Wood": the tag on the infantry box (he ended up commanding it)
{ const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="tg" style="position:absolute;right:34px;top:-16px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:#2c57b7;padding:2px 9px">DR. LEONARD WOOD</div></div>`, POS(L0 - SP)[0], POS(L0 - SP)[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_WOOD + 0.05); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_CROSS - 0.1); }
TAGOUT("law", T_CROSS + 3.0);
// "They crossed into Sonora and climbed into the Sierra Madre": the column rides south in file (steady speed); stage 1 to the foothills
const SPEED = 62, D1 = LEN(ROAD.slice(0, 9)) + 20;   // lead box to ~the Sierra Madre foothills by the end of ch2-3
IDS.forEach((id, i) => { const a = L0 - i * SP, b = D1 - i * SP; march(id, SUB(ROAD, a, b), T_CROSS + 0.1, (b - a) / SPEED, DUST); });
ROUTE_T(SUB(ROAD, L0, D1), T_CROSS + 0.1, (D1 - L0) / SPEED, T_REP + 6.0);
PLACE_LABEL("Sierra Madre", [1640, 1190], T_SM + 0.1, { size: 30 });
// the red band ahead slips away over the ridges (east, then south toward the Yaqui)
const RB0 = { r1: [1460, 1010], r2: [1520, 1040], r3: [1480, 1080] }, RB1 = { r1: [1520, 1300], r2: [1560, 1340], r3: [1490, 1360] };
Object.entries(RB0).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_SM + 0.2 + i * 0.1 }); SMALL(id); });
Object.keys(RB0).forEach((id, i) => march(id, [RB0[id], [RB0[id][0] + 90, RB0[id][1] + 120], RB1[id]], T_RIDGE + 0.2 + i * 0.12, 4.0, DUST));
B.caption("RIDGES TO 9,000&ndash;10,000 FEET &middot; LAWTON", T_RIDGE + 0.6, T_WEEKS - 0.1);
// ch2-4 "For weeks they found almost nothing": stage 2, the column winds on through the mountains
const D2 = LTOT - 110;
IDS.forEach((id, i) => { const a = D1 - i * SP, b = D2 - i * SP; march(id, SUB(ROAD, a, b), T_WEEKS + 0.1, (b - a) / (SPEED * 0.75), DUST); });
ROUTE_T(SUB(ROAD, D1, D2), T_WEEKS + 0.1, (D2 - D1) / (SPEED * 0.75), T_REP + 6.0);
// "On the thirteenth of July ... the camp, on a bend of the Yaqui River": plaque; the camp (marks + the band) on the bend; carved YAQUI
BW.date("13 JULY 1886", T_13 + 0.3); SFX("tick", T_13 + 0.4);
const CM = [[CAMP[0] + 18, CAMP[1] - 6], [CAMP[0] + 34, CAMP[1] + 10], [CAMP[0] + 12, CAMP[1] + 20], [CAMP[0] + 40, CAMP[1] - 16]].map((p, i) => MARK(p, T_13 + 0.6 + i * 0.06));
const RB2 = { r1: [CAMP[0] + 70, CAMP[1] - 30], r2: [CAMP[0] + 80, CAMP[1] + 40], r3: [CAMP[0] - 10, CAMP[1] + 60] };
Object.keys(RB1).forEach((id, i) => march(id, [RB1[id], RB2[id]], T_13 - 0.6 + i * 0.1, 1.8, DUST));
UNIT("hs", "british", [CAMP[0] + 50, CAMP[1] + 4], "supply", { ech: "", t: T_13 + 0.9 }); SMALL("hs");
RIVER("yaqui_b", "Yaqui", T_YAQ + 0.05, { near: [CAMP[0] - 40, CAMP[1] + 60], side: "left", size: 40 });
// "Lawton's scouts finally surprised the camp": the scouts dash in from the north
const SCT_END = SUB(ROAD, 0, D2 - 2 * SP).pop();
march("sct", [SCT_END, [CAMP[0] - 10, CAMP[1] - 70]], T_SURP + 0.1, 2.2, { trail: false, dustSize: 24, dustOp: 0.5 });
// "but the people got away over the ridges": the marks + red boxes scatter west/south-west over the ridge first (no shots, no dead)
// r2 (critic B 5): the people slip EAST over the ridge on "got away" (slow, readable), still visible through "horses and supplies"; no shots,
//   no dead; then they fade beyond the ridge
const ESC = { r1: [CAMP[0] + 250, CAMP[1] - 10], r2: [CAMP[0] + 270, CAMP[1] + 70], r3: [CAMP[0] + 200, CAMP[1] + 100] };
Object.keys(RB2).forEach((id, i) => { march(id, [RB2[id], [RB2[id][0] + 60, RB2[id][1] + 10], ESC[id]], T_SURP + 0.5 + i * 0.12, T_HORSE - T_SURP + 0.6, { trail: false, dustSize: 24, dustOp: 0.5 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.8 }, T_HORSE + 1.6 + i * 0.1); });
CM.forEach((m, i) => { MOVE(m, [null, [CAMP[0] + 150 + i * 18, CAMP[1] + 40 + (i % 2) * 26]], T_SURP + 0.6 + i * 0.08, T_HORSE - T_SURP + 0.4); tl.to(m, { autoAlpha: 0, duration: 0.8 }, T_HORSE + 1.5); });
focus([CAMP[0] + 20, CAMP[1]], 90, T_SURP + 0.2, T_HORSE + 2.6);
// "All Lawton took were horses and supplies": the red supply box is captured (grey), moves beside the scouts + a tag
BW.captured("hs", T_HORSE + 0.1); PULSE(BLK("hs"), T_HORSE + 0.3, 1.2);
march("hs", [[CAMP[0] + 50, CAMP[1] + 4], [CAMP[0] + 60, CAMP[1] - 60]], T_HORSE + 0.6, 1.6, { trail: false, dustSize: 18, dustOp: 0.35 });
{ const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:30px;top:-14px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:20px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.92);padding:2px 10px;border-left:3px solid #2c57b7">HORSES &middot; SUPPLIES</div></div>`, CAMP[0] + 60, CAMP[1] - 60, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_HORSE + 2.2); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_HORSE + 5.0); }
// "By late July his infantry was down to fourteen men, most of them without shoes": the infantry box shrinks; caption
tl.to(BLK("inf"), { scale: 0.62, opacity: 0.75, duration: 1.0, ease: "power2.inOut" }, T_14 + 0.1);
B.caption("THE INFANTRY: 14 MEN LEFT", T_14 + 0.2, T_REP - 0.1);
// "In his report Lawton counted the distance": the whole route again (blue, steady); "three thousand and forty-one miles": the ledger
ROUTE_T(SUB(ROAD, L0, D2), T_REP + 0.2, 2.6, END + 1, "#efe3c8", 3.2);
BW.O.ledger.show(T_3041 - 0.05, { title: "LAWTON'S COLUMN", sub: "May - Sept. 1886" });
BW.rowParts("blue", [["3,041 ", T_3041 + 0.1], ["miles marched and scouted", T_MARCH + 0.05]]);
BW.rowParts("blue", [["0 ", T_NOT + 0.1], ["prisoners", T_NOT + 0.4]]);
if (GD.var.audit) LABEL_AUDIT([3, 9, 15, 21, 27, 33, 39, 45, 51, 57, 61], { show: true });
}
