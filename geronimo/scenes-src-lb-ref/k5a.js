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
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 34 / s, p[1] + d[1] * 34 / s]);   // fix r1 (critic A 12): the muzzles clear of the box (the first flash visible)
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 75 / s, y + d[1] * 75 / s] }); };   // fix r1: muzzle-to-target ~75 screen px
// ---- end common ----
// K5A (ch5-1, ch5-2), Battle 27 "After the Little Bighorn", CHAPTER 5 THE WINTER WAR: the Army changes the season; Crook's "horsemeat march"
// toward the Black Hills (September 1876); Slim Buttes, 9 September 1876: Mills's advance party charges American Horse's ~35 lodges at dawn;
// American Horse mortally wounded; a 7th Cavalry company flag found in the lodges. Style W borrow look (LOCK v2 = r22), content only,
// ONE smoke preset ("musket.day").
// Build (from littlebighorn/): python3 kit/build_scene.py k5a plains ch5-1 ch5-2 --borrow
// Map `plains` (z7, 1.17 px/km; HD-lifted art, the camera pushes to ~3x on Slim Buttes). Map px: Slim Buttes 1520,818; Black Hills 1463,1016;
//   Powder River country ~1331,719; Crook's column from the Heart River (~46.45N 102.7W = ~1558,699, schematic) south toward Slim Buttes.
// FACTS (FACT_NOTES 80, FACTCHECK_A ch5-2): Crook's column, short of food, ate its horses (the "horsemeat march", Sept 1876); Capt. Anson Mills's
//   detachment (a food run toward Deadwood) hit ~35-37 lodges under American Horse at dawn 9 Sept 1876; American Horse mortally wounded, died the
//   next day; items from the Little Bighorn incl. a 7th Cavalry company flag (guidon) found. Crook = banner (crook_head.png). American Horse =
//   a name TAG on a red box only. His death: the box fades (BW.wipe, restrained), no slam.
// Voice (voice silences, scene s): ch5-1 pauses 2.08-2.60, 6.52-7.12, 8.34-9.02, 9.78-10.12, 13.32-13.76, 17.02-17.60, 19.32-19.66, 23.02-23.68 |
//   ch5-2 (23.69) pauses 25.53-25.87, 30.89-31.43 (BLUE VOLLEY), 33.91-34.65, 38.25-38.81, 39.31-39.67, 41.53-42.27, 46.09-end 46.96.
// Beats: frame 0 the title card CHAPTER 5 / THE WINTER WAR alone (to "the open plains"); "the open plains": three red mounted boxes ride free
//   across the Powder River country; "when the grass was green": they ride off; "changed the season": caption; "In September": plaque
//   SEPT. 1876; "General Crook's column": four blue boxes from the north (Crook banner); "toward the Black Hills": label + thin arrow; "eating
//   their own horses": card, the column slows; "Slim Buttes": label; "an advance party": two blue boxes ride ahead; "a small Lakota village": the
//   lodge marks. ch5-2: camera push onto Slim Buttes (the main column steps out); "ninth of September": plaque 9 SEPTEMBER 1876, dawn light;
//   "the soldiers charged": the two boxes charge, stop short; "thirty-five lodges": the lodges pulse; "American Horse": tag; BLUE VOLLEY in the
//   pause 30.89; the warriors break into the hills; "mortally wounded": American Horse's box fades (restrained); "In the lodges": gold rings on
//   the lodges; "a Seventh Cavalry company flag": the parchment card with a guidon; "the first real victory": caption, the blue boxes pulse.
{
const P = "ch5-1", Q = "ch5-2";
const T_PLAINS = at(P, "the open plains"), T_GREEN = at(P, "the grass was green"), T_SEASON = at(P, "So it changed the season"), T_SEPT = at(P, "In September"),
  T_CROOK = at(P, "General Crook"), T_BH = at(P, "toward the Black Hills"), T_FOOD = at(P, "so short of food"), T_HORSE = at(P, "eating their own horses"),
  T_SB = at(P, "Slim Buttes"), T_ADV = at(P, "an advance party"), T_VIL = at(P, "a small Lakota village");
const T_DAWN = at(Q, "At dawn"), T_9 = at(Q, "ninth of September"), T_CHG = at(Q, "the soldiers charged"), T_35 = at(Q, "thirty-five lodges"),
  T_AH = at(Q, "American Horse"), T_MORT = at(Q, "mortally wounded"), T_LODGE = at(Q, "In the lodges"), T_LBH = at(Q, "taken at the Little Bighorn"),
  T_FLAG = at(Q, "a Seventh Cavalry company flag"), T_FIRST = at(Q, "the first real victory"), T_CUS = at(Q, "since Custer died");
const V1 = 30.93;   // the voice pause 30.89-31.43
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const SB = [1520, 818], BH = [1463, 1016], S = 3.0;
const _CK = [[0, 1430, 840, 1.3], [T_PLAINS, 1420, 830, 1.34, "sine.inOut"], [T_SEPT, 1450, 830, 1.36, "sine.inOut"], [T_CROOK + 1.2, 1500, 790, 1.5, "power2.inOut"],
  [T_SB, 1510, 800, 1.55, "sine.inOut"], [T_VIL + 0.8, 1515, 808, 1.75, "sine.inOut"], [23.75, 1515, 808, 1.75, "sine.inOut"], [T_9 + 0.6, 1522, 812, S, "power2.inOut"],
  [T_LODGE, 1520, 814, S + 0.05, "sine.inOut"], [T_FIRST + 0.2, 1525, 812, 2.6, "sine.inOut"], [END, 1525, 812, 2.55, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// the chapter title card (alone from frame 0)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 5</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE WINTER WAR</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: T_PLAINS - 0.2 });
BW.dateNow("1876");
BW.date("SEPT. 1876", T_SEPT + 0.05); SFX("tick", T_SEPT + 0.15);
BW.date("9 SEPTEMBER 1876", T_9 + 0.05); SFX("tick", T_9 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// "it could not catch the Lakota on the open plains when the grass was green": three red mounted boxes ride free, then away
const FREE = { f1: [[1240, 700], [1180, 640]], f2: [[1330, 790], [1250, 720]], f3: [[1270, 880], [1190, 840]] };
Object.entries(FREE).forEach(([id, [a, b]], i) => { UNIT(id, "british", a, "cavalry", { ech: "", t: T_PLAINS + 0.05 + i * 0.12 });
  march(id, [a, b], T_PLAINS + 0.4 + i * 0.12, T_SEASON - T_PLAINS + 0.2, { trail: false, dustSize: 9, dustOp: 0.4 }); });
hideU(Object.keys(FREE), T_SEASON + 0.3);
B.caption("THE ARMY CHANGED THE SEASON", T_SEASON + 0.05, T_SEPT - 0.1);
// "General Crook's column was marching toward the Black Hills": four blue boxes from the north, banner on the lead box
const COL0 = { cr1: [1556, 690], cr2: [1562, 646], cr3: [1568, 602], cr4: [1574, 558] };
Object.entries(COL0).forEach(([id, p], i) => UNIT(id, "allies", p, i === 2 ? "infantry" : "cavalry", { ech: "", t: T_CROOK + 0.05 + i * 0.1 }));
const CB = BANNER("crook", "George Crook", "us", "cr1", T_CROOK + 0.15, { side: [170, -40], until: 23.8 }); SFX("hit", T_CROOK + 0.2);
// the march: steady to "eating their own horses", then a crawl
const DY1 = 42, DY2 = 14;
Object.entries(COL0).forEach(([id, p], i) => { march(id, [p, [p[0] - 4, p[1] + DY1]], T_CROOK + 0.6, T_HORSE - T_CROOK - 0.5, { trail: false, dustSize: 9, dustOp: 0.4 });
  march(id, [[p[0] - 4, p[1] + DY1], [p[0] - 6, p[1] + DY1 + DY2]], T_HORSE + 0.2, T_ADV - T_HORSE - 0.1, { trail: false, dustSize: 7, dustOp: 0.25 }); });
PLACE_LABEL("Black Hills", BH, T_BH + 0.1, { size: 28, dy: -14 });
arw({ pts: [[1540, 790], [1505, 890], [1475, 975]], side: "carth", t: T_BH + 0.15, dur: 1.2, width: AW(1.5, 9) });
BW.legend(T_CROOK + 0.8, END + 1, [{ name: "US Army", sub: "Crook's column", color: "#2c57b7" }, { name: "Lakota", sub: "a small village", color: "#bc2528" }]);
// "so short of food that the men were eating their own horses": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:72px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">EATING THEIR OWN HORSES</div>`, "", 860, T_HORSE + 0.05, T_SB - 0.15);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "At a place called Slim Buttes": the label; "an advance party stumbled on a small Lakota village": two boxes ride ahead, the lodges appear
PLACE_LABEL("Slim Buttes", SB, T_SB + 0.05, { size: 28, dy: 34 });
const LODGES = [[1506, 800], [1518, 796], [1528, 804], [1498, 812], [1510, 812], [1522, 814], [1532, 818], [1504, 826], [1516, 830], [1490, 822], [1528, 832], [1496, 836], [1510, 840]];
const LOD = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="7" height="8" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LOD, { autoAlpha: 1, duration: 0.4, stagger: 0.04 }, T_VIL + 0.05);
const ADV = { m1: [[1552, 736], [1556, 776], [1560, 784]], m2: [[1566, 740], [1572, 796], [1570, 810]] };
Object.entries(ADV).forEach(([id, pp], i) => { UNIT(id, "allies", pp[0], "cavalry", { ech: "", t: T_ADV + 0.05 + i * 0.1 });
  march(id, pp, T_ADV + 0.3 + i * 0.1, T_VIL - T_ADV + 0.8, { trail: false, dustSize: 6, dustOp: 0.35 }); });
// ch5-2: the push onto Slim Buttes; the main column steps out (not in this fight)
hideU(Object.keys(COL0), 23.75);
LIGHT("morning", 23.8, 1.6, 0.45);
// red boxes in the village (warriors), American Horse's tag on his name
const RV = { r1: [1506, 794], ah: [1504, 820], r2: [1476, 804] };   // fix r1 (critic A 4): the warriors on the WEST side of the lodges; AMERICAN HORSE tag (under his box) covers no box
Object.entries(RV).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: (id === "ah" ? T_AH : T_DAWN + 0.4) + i * 0.08, ...(id === "ah" ? { name: "AMERICAN HORSE", nameAt: T_AH + 0.05 } : {}) }));
// "the soldiers charged about thirty-five lodges": the two boxes charge from the north-east and stop ~45 screen px short
const CH = { m1: [1548, 796], m2: [1558, 826] };   // fix r1: >= ~45 screen px of clear ground to the red boxes and the tag
march("m1", [ADV.m1[2], CH.m1], T_CHG + 0.05, V1 - T_CHG - 0.4, { trail: false, dustSize: 3.2, dustOp: 0.4 });
march("m2", [ADV.m2[2], CH.m2], T_CHG + 0.15, V1 - T_CHG - 0.5, { trail: false, dustSize: 3.2, dustOp: 0.4 });
arw({ pts: [[1600, 812], [1585, 811], [1572, 811]], side: "carth", t: T_CHG + 0.1, dur: 0.8, width: AW(S, 9) });
tl.fromTo(LOD, { scale: 1 }, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.02, immediateRender: false }, T_35 + 0.05); SFX("tick", T_35 + 0.1);
// BLUE VOLLEY in the pause (dawn charge), then the warriors break into the hills (west)
VFRONT([CH.m1, CH.m2], [1516, 810], V1, S, { seed: 551, shake: ["r1", "ah", "r2"] });
["r1", "r2"].forEach((id, k) => BW.hit(id, V1 + 0.35 + k * 0.06, { from: CH.m1, at: RV[id], loss: 0.06, marks: 0, shaken: true, until: END + 1 }));
march("r1", [RV.r1, [1484, 784], [1462, 776]], V1 + 0.7, 1.8, { trail: false, dustSize: 3.2, dustOp: 0.4 });
march("r2", [RV.r2, [1470, 832], [1452, 848]], V1 + 0.8, 1.8, { trail: false, dustSize: 3.2, dustOp: 0.4 });
// "He was mortally wounded and died the next day": his box fades (restrained, no slam)
BW.wipe("ah", T_MORT + 0.2, { from: CH.m2, at: RV.ah, marks: 0, until: END + 1 });
// "In the lodges the soldiers found things taken at the Little Bighorn": the soldiers move in, gold rings on the lodges
march("m1", [CH.m1, [1532, 804]], T_LODGE + 0.3, 1.0, { trail: false, dustSize: 2.5, dustOp: 0.3 });
march("m2", [CH.m2, [1540, 834]], T_LODGE + 0.4, 1.0, { trail: false, dustSize: 2.5, dustOp: 0.3 });
RING([1512, 816], 40, T_LBH + 0.05, T_FLAG + 0.2); SFX("tick", T_LBH + 0.1);
// "among them a Seventh Cavalry company flag": the parchment card with the swallowtail guidon (stars and stripes, the 1876 pattern)
{ const G = `<svg width="170" height="86" viewBox="-6 -8 160 86"><line x1="-3" y1="-6" x2="-3" y2="78" stroke="#5a3e22" stroke-width="4"/>
    <clipPath id="swg"><path d="M0 0 L150 0 L112 35 L150 70 L0 70 Z"/></clipPath><g clip-path="url(#swg)"><rect width="150" height="70" fill="#f2eadb"/>
    ${[0, 2, 4, 6, 8, 10, 12].map((i) => `<rect x="0" y="${i * 70 / 13}" width="150" height="${70 / 13}" fill="#a3221d"/>`).join("")}
    <rect x="0" y="0" width="58" height="${70 * 7 / 13}" fill="#1f2f66"/>
    ${[[10, 9], [22, 6], [34, 9], [46, 6], [14, 20], [29, 22], [44, 20], [22, 31], [36, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#e8c86a"/>`).join("")}</g>
    <path d="M0 0 L150 0 L112 35 L150 70 L0 70 Z" fill="none" stroke="#3a2a18" stroke-width="1.2"/></svg>`;
  const NOTE = scr0(`<div style="display:flex;align-items:center;gap:30px;padding:20px 40px 22px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(-1.2deg)">
    ${G}<div style="text-align:left"><div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">FOUND AT SLIM BUTTES &middot; 1876</div>
    <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:6px">a Seventh Cavalry company flag</div></div></div>`,
    "left:0;right:0;top:170px;display:flex;justify-content:center;");
  tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_FLAG + 0.05);
  tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_FIRST - 0.2); SFX("tick", T_FLAG + 0.1); }
// "It was the first real victory the Army had won since Custer died": caption, the blue boxes pulse
B.caption("THE FIRST REAL VICTORY SINCE CUSTER DIED", T_FIRST + 0.05, END - 0.2);
PULSE(BLK("m1"), T_FIRST + 0.2, 1.22); PULSE(BLK("m2"), T_FIRST + 0.28, 1.22);
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / S, wind: [39, -15] }) });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46], { show: true });
}
