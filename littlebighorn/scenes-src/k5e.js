// ---- flash-sync volley wrapper + camera holds (Hancock m2a pattern, as k1b) + VFRONT ----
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
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 75 / s, y + d[1] * 75 / s] }); };   // fix r1: muzzle-to-target ~75 screen px
// ---- end common ----
// K5E (ch5-6), Battle 27 "After the Little Bighorn", CHAPTER 5 THE WINTER WAR: spring 1877, the bands come in: Two Moons (~300 Cheyenne) to
// Miles at the Tongue River (April); Lame Deer's Minneconjou camp hit by Miles (May), Lame Deer killed; Sitting Bull north into Canada; Crazy
// Horse sends word to Camp Robinson. Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset ("musket.day": Lame Deer).
// Build (from littlebighorn/): python3 kit/build_scene.py k5e plains ch5-6 ch5-6 --borrow
// Map `plains` (z7, 1.17 px/km). Map px: Fort Keogh (the Tongue's mouth) 1272,709; Lame Deer fight (Muddy Creek) 1197,809; the 49th parallel
//   (dashed, baked) y 354; Wood Mountain 1224,310; Camp Robinson 1489,1183; Red Cloud / Spotted Tail Agencies 1492,1182 / 1555,1160. The bands'
//   starting spots (Powder River / Tongue / Rosebud country) are schematic.
// FACTS (FACT_NOTES 83-84, 168; FACTCHECK_A ch5-6): 22 April 1877 Two Moons (~300 Cheyenne) surrendered to Miles at the Tongue River cantonment;
//   7 May 1877 Lame Deer fight (Muddy Creek): Miles hit Lame Deer's Minneconjou camp, Lame Deer killed; Sitting Bull into Canada May 1877 (Wood
//   Mountain); Crazy Horse sent word he would come in to Camp Robinson. Miles = banner (miles_head.png). Native leaders = name TAGS only.
// Voice (voice silences, scene s): pauses 1.86-2.52, 7.16-7.70, 8.16-8.52, 13.08-13.74 (BLUE VOLLEY), 15.74-16.40, 19.80-20.34, 23.98-24.40,
//   25.24-end 26.85.
// Beats: frame 0 = the plains wide, the bands still out (red boxes), plaque 8 JANUARY 1877 (k5d) -> SPRING 1877 on "That spring"; "began to come
//   in": two bands walk to the agencies (thin red arrows); "In April": plaque; "Two Moons": tag, his box walks to Fort Keogh; "Miles": banner on
//   the Keogh box; "about three hundred Cheyenne": caption; "Tongue River": carved name; "In May": plaque; "Miles hit": blue boxes ride from
//   Keogh to Lame Deer's lodges; "Lame Deer": tag; BLUE VOLLEY in the pause 13.08; Lame Deer's box fades, the rest scatter; "the last real
//   fight": caption; "Sitting Bull took his people north": the camera follows his box over the dashed border; "the border": ink trace along the
//   49th parallel; "Canada": label; "Crazy Horse sent word to Camp Robinson": the camera south, his tag, a thin red arrow to the post, label +
//   gold ring; "coming in": his box pulses.
{
const P = "ch5-6";
const T_SPR = at(P, "That spring"), T_COME = at(P, "began to come in"), T_APR = at(P, "In April"), T_TM = at(P, "Two Moons"), T_300 = at(P, "about three hundred"),
  T_MIL = at(P, "Miles at the"), T_TR = at(P, "Tongue River"), T_MAY = at(P, "In May"), T_HIT = at(P, "Miles hit"), T_LD = at(P, "Lame Deer"), T_KILL = at(P, "who was killed"),
  T_LAST = at(P, "It was the last real fight"), T_SB = at(P, "Sitting Bull"), T_NORTH = at(P, "north, across"), T_BORD = at(P, "the border"), T_CAN = at(P, "Canada"),
  T_CH = at(P, "Crazy Horse"), T_CR = at(P, "Camp Robinson"), T_NEB = at(P, "in Nebraska"), T_COMING = at(P, "coming in.");
const V1 = 13.25;   // fix r1: the voice A pause 13.21-13.73 (voice_owner.wav; the first shot was 0.04 s inside the word)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const KEO = [1272, 709], LDF = [1197, 809], CRB = [1489, 1183], WM = [1224, 310], S2 = 2.5;
const _CK = [[0, 1360, 880, 1.2], [T_COME, 1370, 900, 1.22, "sine.inOut"], [T_TM - 0.2, 1360, 890, 1.22, "sine.inOut"], [T_TM + 1.0, 1250, 770, 2.0, "power2.inOut"],
  [T_MAY, 1245, 765, 2.1, "sine.inOut"], [T_HIT + 0.6, 1225, 770, S2, "power2.inOut"], [T_LAST, 1222, 775, S2, "sine.inOut"], [T_SB + 0.6, 1270, 560, 1.4, "power2.inOut"],
  [T_CAN + 0.6, 1265, 520, 1.42, "sine.inOut"], [T_CH + 0.9, 1340, 1010, 1.38, "power2.inOut"], [END, 1345, 1015, 1.4, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("8 JANUARY 1877");
BW.date("SPRING 1877", T_SPR + 0.05); SFX("tick", T_SPR + 0.15);
BW.date("APRIL 1877", T_APR + 0.05); SFX("tick", T_APR + 0.15);
BW.date("MAY 1877", T_MAY + 0.05); SFX("tick", T_MAY + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the bands still out on the plains (schematic spots); THE ARMIES
const BND = { tm: [1262, 800], ld: [1178, 812], b3: [1330, 930], b4: [1410, 860], sb: [1330, 610], chx: [1186, 950] };
const NM = { tm: ["TWO MOONS", T_TM + 0.05], ld: ["LAME DEER", T_LD + 0.05], sb: ["SITTING BULL", T_SB + 0.05], chx: ["CRAZY HORSE", T_CH + 0.05] };
Object.entries(BND).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "", t: 0, ...(NM[id] ? { name: NM[id][0], nameAt: NM[id][1] } : {}) }));
{ const g = B.units.ld.el.querySelector(".tag"); if (g) gsap.set(g, { x: 20, y: 46 }); }   // fix full r3 (critic A 3): the LAME DEER tag sits below the lodge cluster, fully readable
TAGOUT("tm", T_MAY + 0.2); TAGOUT("ld", T_SB); TAGOUT("sb", T_CH + 0.5);
const LD2 = [1150, 858];   // fix r1 (critic A 4): west of the lodges, clear of the LAME DEER tag (under his box) and of the blue line
UNIT("ld2", "british", LD2, "cavalry", { ech: "", t: T_MAY + 0.2 });
BW.legend(0.3, END + 1, [{ name: "US Army", sub: "Miles's columns", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the bands", color: "#bc2528" }]);
// "the bands began to come in": two bands walk to the agencies (thin red arrows)
march("b3", [BND.b3, [1380, 1080], [1470, 1156]], T_COME + 0.1, 3.4, { trail: false, dustSize: 10, dustOp: 0.35 });
march("b4", [BND.b4, [1540, 960], [1552, 1120]], T_COME + 0.25, 3.4, { trail: false, dustSize: 10, dustOp: 0.35 });
arw({ pts: [[1336, 960], [1376, 1070], [1450, 1146]], side: "rome", t: T_COME + 0.05, dur: 1.2, width: AW(1.22, 9) });
arw({ pts: [[1440, 880], [1536, 960], [1550, 1100]], side: "rome", t: T_COME + 0.2, dur: 1.2, width: AW(1.22, 9) });
hideU(["b3", "b4"], T_TM + 0.8);
// "In April, Two Moons brought about three hundred Cheyenne in to Miles at the Tongue River"
UNIT("keo", "allies", KEO, "infantry", { ech: "", t: T_TM + 0.4 });
march("tm", [BND.tm, [1264, 770], [1264, 740]], T_TM + 0.5, T_TR - T_TM, { trail: false, dustSize: 4, dustOp: 0.35 });
const MB = BANNER("miles", "Nelson A. Miles", "us", "keo", T_MIL + 0.05, { side: [150, -70], until: T_LAST + 0.4 }); SFX("hit", T_MIL + 0.1);
B.caption("ABOUT 300 CHEYENNE", T_300 + 0.05, T_MAY - 0.1);
RIVER("tongue_p", "Tongue River", T_TR + 0.02, { near: [1250, 760], side: "below", s: 2.0 });
// "In May, Miles hit the last Minneconjou camp still out, under Lame Deer": blue boxes ride from Keogh; the lodges; the tag
const LODGES = [[1176, 812], [1184, 806], [1192, 812], [1180, 822], [1190, 824], [1172, 828], [1198, 820], [1186, 832]];
const LOD = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="7" height="8" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LOD, { autoAlpha: 1, duration: 0.4, stagger: 0.03 }, T_MAY + 0.1);
hideU(["tm"], T_HIT);
const ST = { m1: [[1280, 720], [1238, 780], [1228, 792]], m2: [[1300, 734], [1254, 806], [1236, 822]], m3: [[1262, 750], [1238, 832], [1228, 852]] };   // fix r1: they halt east of the camp, >= ~45 screen px off every red box / tag
Object.entries(ST).forEach(([id, pp], i) => { UNIT(id, "allies", pp[0], i === 2 ? "infantry" : "cavalry", { ech: "", t: T_HIT + 0.05 + 0.08 * i });
  march(id, pp, T_HIT + 0.3 + 0.08 * i, V1 - T_HIT - 0.7 - 0.08 * i, { trail: false, dustSize: 3.6, dustOp: 0.4 }); });
// BLUE VOLLEY in the pause; Lame Deer's box fades (restrained); the rest of the camp scatters south-west
VFRONT([ST.m1[2], ST.m2[2], ST.m3[2]], [1192, 826], V1, S2, { seed: 561, shake: ["ld", "ld2"] });
BW.hit("ld2", V1 + 0.4, { from: ST.m3[2], at: LD2, loss: 0.06, marks: 0, shaken: true, until: END + 1 });
BW.wipe("ld", V1 + 0.5, { from: ST.m2[2], at: BND.ld, marks: 0, until: END + 1 });
march("ld2", [LD2, [1132, 878], [1116, 892]], V1 + 0.8, 1.6, { trail: false, dustSize: 3.2, dustOp: 0.35 });
B.caption("THE LAST REAL FIGHT OF THE WAR", T_LAST + 0.05, T_SB - 0.1);
hideU(["m1", "m2", "m3", "ld2"], T_SB + 0.8);
// "Sitting Bull took his people north, across the border into Canada"
march("sb", [BND.sb, [1290, 500], [1250, 410], [1232, 320]], T_NORTH - 0.2, T_CAN - T_NORTH + 0.6, { trail: false, dustSize: 10, dustOp: 0.35 });
inkTrace([[900, 354], [1100, 354], [1300, 354], [1500, 354], [1640, 354]], T_BORD + 0.02, T_CH, 1.4);
PLACE_LABEL("Canada", [1080, 290], T_CAN + 0.02, { size: 32, dy: 0 });
// "And Crazy Horse sent word to Camp Robinson, in Nebraska, that he was coming in"
arw({ pts: [[1206, 960], [1330, 1080], [1470, 1168]], side: "rome", t: T_CR - 0.1, dur: 1.4, width: AW(1.38, 9) });
PLACE_LABEL("Camp Robinson", CRB, T_CR + 0.05, { size: 26, dy: 34 });
RING(CRB, 22, T_CR + 0.1, END + 0.5);
PULSE(BLK("chx"), T_COMING + 0.05, 1.25);
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / S2, wind: [39, -15] }) });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
