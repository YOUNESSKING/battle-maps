// M3E (m3-9, m3-10), John Buford #28, MOVE 3 THE RIDGES: Buford watches from the Lutheran Seminary cupola; a little after ten (10:10) he writes
// to Meade "I am positive that the whole of A. P. Hill's force is advancing"; the warning pays off: Reynolds rides up ahead of his First Corps,
// sees the fight, chooses to stand at Gettysburg. m3-10: the infantry comes up onto the ridge and takes over the line; within the hour Reynolds is
// dead, shot in the woods on McPherson's Ridge; but his men held. Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset "musket.day".
// Build (from buford/): python3 kit/build_scene.py m3e gettys m3-9 m3-10 --borrow
// Map `gettys` (z14). Seminary + cupola (930,605) sits just above the baked "Gettysburg" name (box 916-1057 x 612-640): the ring is small (r 11 map
//   px) and the banners stand on side stakes NW / NE of it. McPherson's Woods / Herbst Woods (822,557) on the ridge.
// ARCHIVE INSERTS (coordinator): the seminary photo covers m3-9 "Buford watched from the cupola" .. "of the Lutheran Seminary." (0 .. ~3.1 s) and the
//   McPherson's woods photo covers m3-10 "Within the hour," .. "on McPherson's Ridge." (~28.2 .. ~32.9 s): NO key beat inside either. The seminary
//   ring + label come right after the first photo; Reynolds's banner stays upright under the second and falls + greys on "But his men held".
// FACTS (FACT_NOTES / FACTS_B 18, 20, 22): cupola; 10:10 dispatch (time spoken "a little after ten"); Reynolds rode ahead, decided to fight (~10:15);
//   killed within the hour in Herbst (McPherson's) Woods; I Corps took over from the cavalry.
// Voice pauses (scene s): 3.06-3.67, 5.44-6.00, 7.78-8.15, 8.42-9.05, 10.46-11.07, 16.04-16.74, 18.82-19.06, 19.83-20.18 (RED VOLLEY 19.87),
//   22.18-23.06 (para gap; BLUE CAVALRY VOLLEY 22.22), 27.66-28.22 (BLUE INFANTRY 27.69 + RED 27.93), 30.23-30.55, 32.89-33.42; end 35.16.
// Beats: frame 0 = m3g's last frame (800,520 x1.8). Under the seminary photo: the camera eases onto the seminary, Buford's banner there, Heth's
//   banner leaves. After it: gold ring on the cupola + "Lutheran Seminary" label; "a little after ten": the watch 10:10; "he wrote to Meade": a
//   courier rides south-east; "I am positive": the parchment dispatch; "his warning paid off": Buford pulses; "straight to a general who would act
//   on it": the courier line glints; "Reynolds rode up ahead of his First Corps": Reynolds's banner rides up the Emmitsburg Road to the seminary,
//   five I Corps boxes come up behind him (dust); "saw the fight": red volley on the cavalry line (pause); "chose to make his stand": Reynolds pulses,
//   the I Corps boxes pulse; para gap: the cavalry fires back. m3-10 "came up onto the ridge": the guns limber east (except the pike gun), the cavalry
//   steps aside to the flanks (Gamble south, Devin north), the infantry takes the line; volleys in the pause after "troopers."; under the photo:
//   Reynolds rides to the woods behind the line; "But his men held": Reynolds's banner falls and greys, the infantry line pulses.
//   Last frame (850,545 x1.85) = m3f frame 0.
{
const P = "m3-9", Q = "m3-10";
const T_TEN = at(P, "A little after ten"), T_WROTE = at(P, "he wrote to Meade"), T_POS = at(P, "I am positive"), T_PAID = at(P, "And now his warning paid off"),
  T_ACT = at(P, "a general who would act on it"), T_REY = at(P, "Reynolds rode up"), T_SAW = at(P, "saw the fight"), T_CHOSE = at(P, "chose to make his stand"),
  T_CAME = at(Q, "The infantry came up onto the ridge"), T_TOOK = at(Q, "took over the line"), T_HOUR = at(Q, "Within the hour"), T_HELD = at(Q, "But his men held");
const FR = (t) => Math.round(t * 30) / 30;
// full r1 (critic B #2): VR1 was 19.87 (film 640.74, a 0.31 s gap: the ripple ran under "and chose to make"): now in the 0.62 s pause after
//   "act on it." (film 636.99-637.60): Hill's line fires as Reynolds rides up; its smoke still hangs on "saw the fight"
const VR1 = FR(16.15), VB1 = FR(22.22), VB2 = FR(27.69), VR2 = FR(27.93);
const TPH1 = 3.12;   // the seminary photo ends ("of the Lutheran Seminary." ends 3.06)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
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
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.6).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const INKL = (pts, col, w = 3.0, op = 0.9) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = 1.9, m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(10, Math.min(30, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
// full r2 (critic B nice): framed ~70 map px higher (top of Heth's line ~60 px lower on screen) through the Seminary / Hill beat so the top edge no longer cuts the red line (637 s)
const CAM_K = [[0, 800, 520, 1.8], [2.9, 885, 525, 1.95, "sine.inOut"], [T_WROTE + 0.3, 890, 520, 1.95, "sine.inOut"], [T_REY + 0.6, 880, 615, 1.78, "power2.inOut"],
  [T_CHOSE + 0.8, 875, 620, 1.8, "sine.inOut"], [T_CAME + 0.8, 855, 545, 1.9, "power2.inOut"], [T_HOUR + 0.3, 852, 545, 1.9, "sine.inOut"], [END, 850, 545, 1.85, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1 JULY 1863");
{ BW.time(0, { hands: "07:30", header: "1 JULY 1863" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop();
  while (w && pc && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); }
BW.time(T_TEN + 0.1, { hands: "10:10", header: "1 JULY 1863" }); SFX("tick", T_TEN + 0.2);
const ARMIES = [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }];
BW.legend(0, T_POS - 0.2, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// full r2 (critic A nice 3): the key named Reynolds's corps ~7 s before its boxes (T_REY + 0.5): now it comes in with them
BW.legend(T_REY + 0.9, END + 1, [{ name: "Union", sub: "Buford + Reynolds's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3g's end
const HERR = [[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]];
const MCP = [[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]];   // r3: the McPherson crest = hook-c's line (the creek in front), was PLACES x (~43 px W)
INKL(HERR, "#4a3b22", 5.0, 0.75); INKL(MCP, "#4a3b22", 5.0, 0.75);
const CAV = { h1: [866, 412], c2: [872, 455], h2: [876, 505], h3: [894, 672], c1: [886, 622] };   // r3: = m3g's last frame
Object.entries(CAV).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id[0] === "c" ? "X" : "" }));
const GS = { gA: [868, 368], g1: [882, 572], gB: [902, 722] };   // r3: = m3g (three sections; the pike section forward)
Object.entries(GS).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
const RN = { rc6: [762, 334], rc4: [776, 392], rc2: [786, 455], rc1: [792, 510], rc3: [800, 572], rc5: [808, 648], rc7: [790, 712] };
Object.entries(RN).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = BLK(id), fl = blk.parentElement.lastElementChild;
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };
HIT0("rc1", { loss: 0.08, until: END + 1 }); HIT0("rc2", { loss: 0.05, until: END + 1 });
BANNER("heth", "Henry Heth", "gb", [600, 600], 0, { side: "sw", until: 0.6 });
// ---------------------------------------------------------------------------------------------------------------------------------
// (under the seminary photo) Buford's banner at the seminary
const SEM = [934, 590];
const BUF = BANNER("buford", "John Buford", "us", [934, 586], 0.4, { side: "ne", until: T_HOUR + 0.6 });   // leaves under the woods photo (Reynolds's banner falls behind the line, where Buford's stood)
// after the photo: the gold ring on the cupola + the label
{ const R = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:3.5px solid #e8c25a;box-shadow:0 0 14px 3px rgba(232,194,90,.55)"></div></div>`, SEM[0], SEM[1] - 2, {});
  gsap.set(R, { autoAlpha: 0 }); tl.fromTo(R, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, TPH1 + 0.05);
  tl.fromTo(R.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, TPH1 + 0.05); tl.to(R, { autoAlpha: 0, duration: 0.5 }, TPH1 + 3.3); }
// (no live label: "Lutheran Seminary" is spoken under the photo, and the seminary sits on the baked "Gettysburg" name: the ring marks it)
// "he wrote to Meade": a courier rides south-east (toward Meade's headquarters at Taneytown, off the map)
UNIT("cr", "allies", [944, 650], "cavalry", { ech: "", t: T_WROTE + 0.05 }); gsap.set(BLK("cr"), { scale: 0.68 });
march("cr", [[944, 650], [985, 700], [1000, 764], [1019, 800]], T_WROTE + 0.3, 2.4, { trail: false, dustSize: 8, dustOp: 0.35 });
tl.to(B.units.cr.el, { autoAlpha: 0, duration: 0.4 }, T_WROTE + 2.5);
// "I am positive that the whole of A. P. Hill's force is advancing": the dispatch note
{ const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg);max-width:1500px">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">BUFORD TO MEADE &middot; 10:10 AM</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;I am positive that the whole of A. P. Hill's force is advancing&rdquo;</div></div>`, "left:0;right:0;top:150px;display:flex;justify-content:center;");
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_POS + 0.03); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_PAID - 0.15); SFX("tick", T_POS + 0.1); }
// "And now his warning paid off ... a general who would act on it": Buford pulses; the red line pulses (Hill's force advancing)
PULSE(BUF.firstElementChild, T_PAID + 0.2, 1.12);
Object.keys(RN).forEach((id, i) => PULSE(BLK(id), T_ACT - 0.6 + i * 0.07, 1.12));
// "Reynolds rode up ahead of his First Corps": his banner rides up the Emmitsburg Road to the seminary; five I Corps boxes come up behind (dust)
UNIT("ry", "allies", [981, 800], "cavalry", { ech: "", t: T_REY }); gsap.set(BLK("ry"), { scale: 0.7 });
march("ry", [[981, 800], [1000, 764], [1019, 727], [1039, 692], [1060, 654], [1077, 616], [1040, 572], [1004, 548]], T_REY + 0.15, 2.4, { trail: false, dustSize: 9, dustOp: 0.4 });
const REY = BANNER("reynolds", "John Reynolds", "us", "ry", T_REY + 0.1, { side: "ne" });
const IST = { i1: [915, 840], i2: [945, 800], i3: [900, 775], i4: [940, 735], i5: [905, 705] };
const IS0 = { i1: [906, 944], i2: [923, 908], i3: [887, 980], i4: [941, 871], i5: [960, 835] };
Object.keys(IST).forEach((id, i) => { UNIT(id, "allies", IS0[id], "infantry", { ech: "XX", t: T_REY + 0.5 + i * 0.15 });
  march(id, [IS0[id], IST[id]], T_REY + 0.7 + i * 0.15, T_CHOSE - T_REY - 0.3, { trail: false, dust: i % 2 === 0, dustSize: 14, dustOp: 0.45 }); });
// the red volley on the cavalry line (VR1, the pause after "act on it.")
VFRONT([RN.rc4, RN.rc2, RN.rc1, RN.rc3, RN.rc5], [878, 505], VR1, { seed: 501, shake: ["h1", "c2", "h2", "h3"] });
// "and chose to make his stand at Gettysburg": Reynolds pulses, the I Corps boxes pulse
PULSE(REY.firstElementChild, T_CHOSE + 0.3, 1.12);
Object.keys(IST).forEach((id, i) => PULSE(BLK(id), T_CHOSE + 0.5 + i * 0.08, 1.15));
// para gap: the cavalry fires back along its whole front (22.22)
VFRONT([CAV.h1, CAV.c2, CAV.h2, CAV.h3, CAV.c1], [790, 510], VB1, { seed: 502, shake: ["rc4", "rc2", "rc1", "rc3"] });
// m3-10 "The infantry came up onto the ridge, and took over the line from Buford's troopers": the guns limber east (the pike gun stays), the
//   cavalry steps aside to the flanks (Devin north, Gamble south), the infantry takes the line
["gA", "gB"].forEach((id, i) => { march(id, [GS[id], [GS[id][0] + 50, GS[id][1] + 10]], T_CAME + 0.05 + i * 0.06, 1.0, { trail: false, dust: false });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.4 }, T_CAME + 0.7 + i * 0.06); });
march("g1", [GS.g1, [916, 528]], T_CAME + 0.1, 1.0, { trail: false, dust: false });   // the pike section steps back behind the infantry (= m3f g1)
const FLANK = { h1: [846, 315], c2: [900, 336], h2: [946, 386], h3: [866, 738], c1: [918, 772] };
const IL = { i1: [866, 400], i2: [872, 458], i3: [877, 515], i4: [883, 580], i5: [892, 652] };   // r3: on the crest (= m3f frame 0)
const IVIA = { i1: [[905, 650], [902, 470]], i2: [[905, 650], [905, 500]], i3: [[905, 650], [900, 560]], i4: [[905, 650]], i5: [] };
const TIN = T_CAME + 0.2, TFL = T_CAME + 0.3;
Object.entries(FLANK).forEach(([id, p], i) => march(id, [CAV[id], p], TFL + i * 0.1, 1.6, { trail: false, dust: false }));
["i5", "i4", "i3", "i2", "i1"].forEach((id, k) => march(id, [IST[id], ...IVIA[id], IL[id]], TIN + 0.4 + k * 0.3, VB2 - 0.4 - (TIN + 0.4 + k * 0.3), { trail: false, dust: k % 2 === 0, dustSize: 14, dustOp: 0.45 }));
// volleys in the pause after "troopers." (blue infantry 27.69, red 27.93)
VFRONT(Object.values(IL), [790, 510], VB2, { seed: 503, shake: ["rc4", "rc2", "rc1", "rc3", "rc5"] });
VFRONT([RN.rc4, RN.rc2, RN.rc1, RN.rc3, RN.rc5], [880, 520], VR2, { seed: 504, shake: ["i2", "i3", "i4"] });
["rc2", "rc1", "rc3"].forEach((id, i) => BW.hit(id, VB2 + 0.4 + i * 0.06, { from: IL["i" + (i + 2)], at: RN[id], loss: 0.06, marks: 1, until: END + 1 }));
// (under the McPherson's woods photo) Reynolds rides to the woods behind the line; his banner stays upright until the photo ends
march("ry", [[1004, 548], [960, 562], [930, 572], [918, 578]], T_HOUR + 0.4, 2.0, { trail: false, dust: false });
// "But his men held": Reynolds's banner falls and greys; the infantry line pulses
BW.hit("ry", T_HELD + 0.02, { from: RN.rc3, at: [918, 578], loss: 0.1, marks: 1, until: END + 1 });
tl.to(REY.firstElementChild, { rotation: 62, transformOrigin: "50% 100%", opacity: 0.85, filter: "grayscale(1) brightness(0.85)", duration: 0.6, ease: "power2.in" }, T_HELD + 0.05);
Object.keys(IL).forEach((id, i) => PULSE(BLK(id), T_HELD + 0.4 + i * 0.07, 1.18));
if (GD.var.audit) LABEL_AUDIT([4, 8, 12, 17, 21, 25, 29, 34], { show: true });
camera(_camH(CAM_K));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.9, wind: [42, -6] }) });
}
