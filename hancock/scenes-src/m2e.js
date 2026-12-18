// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-stuart-ref/m3d.js.
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M2E (m2-6, m2-7), Hancock #26, MOVE 2 THE FIVE MINUTES: ~7 pm 2 July 1863, the hole on Cemetery Ridge. Hancock finds one regiment, the 1st
// Minnesota (262 men), against ~1,600 Alabamians; "advance, and take those colors"; the charge stops the brigade at Plum Run; "he had to gain
// five minutes"; the reinforcements come up, the Alabamians fall back. Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from hancock/): python3 kit/build_scene.py m2e gburg m2-6 m2-7 --borrow
// Map `gburg` (z15). Map px: 1st Minnesota monument 1469,916 (the hole); Plum Run runs N-S at x ~1404-1410 for y 880-980 (GD.rivers.plum_run);
//   the copse 1489,707; the Emmitsburg Road (1388,739) -> (1241,897).
// FACTS (FACT_NOTES move 2): 1st Minnesota 262 men [S]; Wilcox's Alabama brigade ~1,600 crossing Plum Run [S]; "Colonel, advance and take those
//   colors!" (a soldier's letter, Weekly Pioneer & Democrat, 14 Aug 1863) [H]: the note shows the SPOKEN words; "I saw I must gain five minutes'
//   time" (Hancock) [S]; Wilcox fell back, reinforcements came up [S]. The colonel (Colvill) is not named: no tag. Wilcox not named: no tag.
//   One small blue box (ech II, scaled 0.85) vs three larger red boxes (scaled 1.18).
// Voice (voice.wav pauses, scene s): 3.27-3.69, 6.66-7.23, 10.39-10.97, 12.74-13.00, 14.96-15.19, 15.65-16.10, 18.13-18.83 (para gap),
//   22.80-23.41 (after "stopped it at the creek."), 25.72-26.10 (after "explained it simply:"), 27.79-28.23, 31.67-32.16, 33.78-34.46 (end).
// Beats: frame 0 = m2d's last frame (1420,930 x2.2): the hole, Hancock's rider, the three Alabama boxes west of Plum Run. "looked for
//   reinforcements": his banner pulses; the V Corps box moves off south (to the fight at the Wheatfield), Barksdale's box presses on toward
//   the blue brigade south of the hole; "found one regiment": one small blue box steps into the hole; "the First Minnesota": its tag;
//   "two hundred and sixty-two men": card 262 MEN; "sixteen hundred Alabamians": the red boxes come on to the creek + their battle flag, card
//   ABOUT 1,600 ALABAMIANS; "rode up to their colonel": Hancock's rider beside the box; "advance, and take those colors": parchment note, the
//   red flag pulses. m2-7 "charged straight into the brigade": the box charges down the slope (trail, dust) and stops ~40 px short at the
//   creek; blue volley in the pause after "creek." (22.85): the red boxes are hit and halt; red volley back in the pause after "simply:"
//   (25.75): the blue box is hit hard; "five minutes": caption FIVE MINUTES; "the reinforcements came up behind them": two blue boxes come
//   onto the ridge behind; "The Alabamians fell back": the red boxes fall back west (THE ARMIES steps out for m2f's ledger).
//   Last frame (1440,915 x2.1) = m2f frame 0.
{
const P = "m2-6", Q = "m2-7";
const T_LOOK = at(P, "Hancock looked for reinforcements"), T_ONE = at(P, "found one regiment"), T_1MN = at(P, "the First Minnesota"), T_262 = at(P, "two hundred and sixty-two"),
  T_COMING = at(P, "Coming at them"), T_1600 = at(P, "sixteen hundred"), T_RODE = at(P, "Hancock rode up"), T_WROTE = at(P, "as one of the men wrote"),
  T_ADV = at(P, "advance"), T_COLORS = at(P, "take those colors");
const T_CHG = at(Q, "The Minnesotans charged"), T_STOP = at(Q, "and stopped it"), T_LATER = at(Q, "Later,"), T_FIVE = at(Q, "five minutes"),
  T_BOUGHT = at(Q, "They bought him"), T_REIN = at(Q, "the reinforcements came up"), T_FELL = at(Q, "The Alabamians fell back");
const V1 = 22.85, V2 = 25.75;   // blue volley after "creek." (22.80-23.41); red volley after "simply:" (25.72-26.10)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
LIGHT("dusk", 0.05, 0.1, 0.25);   // ~7 pm, as m2d ends (evening light allowed for m2-7)
const C0 = [1420, 930, 2.2], CEND = [1440, 915, 2.1];
const _CK = [[0, ...C0], [T_ONE + 0.4, 1440, 925, 2.5, "sine.inOut"], [T_262 + 1.0, 1440, 925, 2.5], [T_COMING + 1.2, 1425, 930, 2.45, "sine.inOut"],
  [T_RODE + 1.6, 1440, 920, 2.6, "sine.inOut"], [T_CHG, 1438, 922, 2.6], [T_STOP - 0.2, 1415, 935, 2.65, "sine.inOut"], [T_FIVE, 1418, 932, 2.6],
  [T_REIN + 1.4, 1445, 915, 2.25, "power2.inOut"], [END - 0.3, ...CEND, "sine.inOut"], [END, ...CEND, "none"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const CARD = (txt, t0, t1) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t0, t1);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
// plaque (the watch at 7:00 from m2d), THE ARMIES (steps out around the two number cards and before m2f's ledger)
BW.time(0, { hands: "19:00", header: "2 JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
const ARMIES = [{ name: "Union", sub: "Hancock, 1st Minnesota", color: "#2c57b7" }, { name: "Confederates", sub: "an Alabama brigade", color: "#bc2528" }];
BW.legend(0, T_262 - 0.2, [{ name: "Union", sub: "Hancock, Sickles", color: "#2c57b7" }, { name: "Confederates", sub: "Longstreet's corps", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_RODE + 0.4, END - 0.5, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2d's end (the units in or near this frame)
const BL = { ii2: [1492, 728], ii3: [1372, 1186], iii3: [1462, 1262], b1: [1446, 1082], v1: [1720, 960] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: id === "b1" ? "X" : id === "v1" ? "XXX" : "XX" }));
UNIT("hq", "allies", [1548, 940], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
const RD = { l1: [1198, 1150], l2: [1215, 1056], l3: [1292, 1190] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
UNIT("rg1", "british", [1098, 1082], "artillery", { ech: "" });
const W0 = { w1: [1338, 878], w2: [1330, 936], w3: [1348, 996] };
Object.entries(W0).forEach(([id, p]) => { UNIT(id, "british", p, "infantry", { ech: "" }); gsap.set(BLK(id), { scale: 1.18 }); });
// "Hancock looked for reinforcements": his banner pulses; the V Corps box heads south to the Wheatfield fight; Barksdale's box presses toward the
// blue brigade south of the hole (it stops ~45 px short), both pulse
PULSE(HAN.firstElementChild, T_LOOK + 0.3, 1.12);
march("v1", [BL.v1, [1700, 1080], [1660, 1220]], 0.3, 3.2, { trail: false, dustSize: 14, dustOp: 0.4 });
march("l2", [RD.l2, [1300, 1070], [1378, 1086]], 0.4, 3.4, { trail: true, dustSize: 16, dustOp: 0.45 });
PULSE(BLK("b1"), 3.9, 1.15); PULSE(BLK("l2"), 4.0, 1.15);
// "and found one regiment: the First Minnesota, two hundred and sixty-two men": one small blue box steps into the hole; its tag; card
const M0 = [1474, 900];
UNIT("mn", "allies", [1500, 866], "infantry", { ech: "II", t: T_ONE + 0.15, name: "1ST MINNESOTA", nameAt: T_1MN + 0.05 });
gsap.set(BLK("mn"), { scale: 0.85 });
march("mn", [[1500, 866], M0], T_ONE + 0.7, 1.0, { trail: false, dustSize: 12, dustOp: 0.4 });
CARD("262 MEN", T_262 + 0.1, T_COMING - 0.15);
// "Coming at them were about sixteen hundred Alabamians": the red boxes come on to the creek, their battle flag; card
const W1 = { w1: [1366, 880], w2: [1362, 940], w3: [1372, 1002] }, W2 = { w1: [1384, 878], w2: [1384, 942], w3: [1390, 1006] };
Object.entries(W1).forEach(([id, p], i) => march(id, [W0[id], p], T_COMING + 0.2 + i * 0.1, 2.6, { trail: true, dustSize: 18, dustOp: 0.5 }));
const FLG = SIDEFLAG("gb", "w2", T_COMING + 0.3);
CARD("ABOUT 1,600 ALABAMIANS", T_1600 + 0.1, T_RODE - 0.3);
// "Hancock rode up to their colonel": his rider beside the box
march("hq", [[1548, 940], [1534, 912], [1518, 892]], T_RODE + 0.1, 1.5, { trail: false, dustSize: 12, dustOp: 0.4 });
PULSE(BLK("mn"), T_WROTE + 0.2, 1.15, 0.85);
// the Alabamians creep on to the creek bed (end >= 0.3 s before the charge)
Object.entries(W2).forEach(([id, p], i) => march(id, [W1[id], p], T_WROTE - 0.2 + i * 0.1, T_CHG - 0.4 - (T_WROTE - 0.2 + i * 0.1), { trail: false, dustSize: 14, dustOp: 0.4 }));
// "ordered: advance, and take those colors": the parchment note (the spoken words); the red battle flag pulses
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">HANCOCK'S ORDER &middot; 2 JULY 1863</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">advance, and take those colors</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_ADV + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_CHG + 0.3); SFX("tick", T_ADV + 0.1);
tl.fromTo(FLG, { scale: 1 }, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 3, ease: "power2.out", transformOrigin: "0% 100%", immediateRender: false }, T_COLORS + 0.2);
// m2-7 "The Minnesotans charged straight into the brigade, and stopped it at the creek": the box charges down the slope, stops ~40 px short
const M1 = [1418, 948];
march("mn", [M0, [1446, 924], M1], T_CHG + 0.15, 2.0, { trail: true, dustSize: 20, dustOp: 0.55 });
// blue volley in the pause after "creek.": the red boxes are hit and halt
VFRONT([M1], W2.w2, V1, { seed: 261, shake: ["w1", "w2", "w3"] });
["w2", "w1", "w3"].forEach((id, k) => BW.hit(id, V1 + 0.4 + k * 0.06, { from: M1, at: W2[id], loss: 0.08, marks: 2, shaken: true, until: END + 1 }));
// red volley back in the pause after "simply:": the blue box is hit hard (about eight in ten fell)
VFRONT([W2.w1, W2.w2, W2.w3], M1, V2, { seed: 262, shake: ["mn"] });
BW.hit("mn", V2 + 0.4, { from: W2.w2, at: M1, loss: 0.28, marks: 3, shaken: true, until: END + 1 });
// "he had to gain five minutes": caption
B.caption("FIVE MINUTES", T_FIVE + 0.1, T_BOUGHT + 0.6);
// "and the reinforcements came up behind them": two blue boxes come onto the ridge behind
UNIT("n1", "allies", [1600, 716], "infantry", { ech: "X", t: T_REIN + 0.05 });
UNIT("n2", "allies", [1760, 990], "infantry", { ech: "X", t: T_REIN + 0.15 });
march("n1", [[1600, 716], [1520, 800], [1452, 832]], T_REIN + 0.3, 1.9, { trail: true, dustSize: 16, dustOp: 0.45 });
march("n2", [[1760, 990], [1620, 994], [1522, 992]], T_REIN + 0.4, 1.9, { trail: true, dustSize: 16, dustOp: 0.45 });
// "The Alabamians fell back": west, away from the creek
const W3 = { w1: [1300, 862], w2: [1286, 930], w3: [1306, 994] };
Object.entries(W3).forEach(([id, p], i) => march(id, [W2[id], p], T_FELL + 0.15 + i * 0.1, END - T_FELL - 0.5, { trail: false, dustSize: 16, dustOp: 0.45 }));
march("mn", [M1, [1440, 930]], T_FELL + 0.6, 1.4, { trail: false, dust: false });
if (GD.var.audit) LABEL_AUDIT([2, 5, 9, 12, 16, 20, 24, 27, 30, 33], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.6, wind: [40, -14] }) });
}
