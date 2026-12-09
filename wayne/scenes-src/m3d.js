// M3D (m3-6), Wayne #24, MOVE 3 THE FALLEN TIMBERS: the closed gate at Fort Miamis, the losses, the burned villages, Greenville (archive), method card 3.
// Style W borrow look (LOCK v2 = r22), content only (no gunfire; the burning = sober 2D scorch marks: BW.soot needs logged shots to render). Respectful framing throughout.
// Build (from wayne/): python3 kit/build_scene.py m3d maumee m3-6 m3-6 --borrow
// Map `maumee` (z14). Map px: Fort Miamis 2029,125 (live fort outline + one British flag pin, as m3c); the timber band 1110,335 -> 1320,545 (live).
// FACTS (FACT_NOTES move 3): the warriors fell back to Fort Miamis; Major William Campbell kept the gates shut (Britain did not want a war with the
//   US); Legion 33 killed, ~100 wounded; Confederacy ~20-40 dead (sources differ: the ledger shows the range as spoken); Wayne's men burned villages
//   and cornfields around the fort in sight of the British; Aug 1795 the Treaty of Greenville. ARCHIVE (coordinator): "A year later, at Fort Greenville"
//   .. "the last to break it." is the archive insert (~6 s): the map stays calm under it (no cards, no moves).
// Frame 0 = m3c's last frame (camera 1300,400 x1.75): four red boxes running NE from the timber, the Legion in and past the timber, the fort + flag.
// Beats (spoken words):
//   "fell back to Fort Miamis": the red boxes run on to the fort (camera follows); "expecting their British allies to take them in": focus on the
//   fort; "Major William Campbell": tag CAMPBELL on the fort; "kept the gates shut": the fort outline flashes (shut mark), the red boxes stop outside and
//   turn away north; "Britain did not want a war": the British flag pulses; "Wayne had lost": the ledger (THE ARMIES steps out) with each number on its
//   words; "burned the villages and cornfields around the fort": three blue boxes come up and small soot plumes rise round the fort (sober, no fire
//   glow); "in sight of the British": the fort pulses; "But the closed gate did more than the battle": the light on the fort; "A year later": plaque
//   AUGUST 1795 (archive window: calm); "That was the third part": method card 3 (lines 1-3), line 3 on "Train first"; "the army is ready": the
//   Legion pulses.
{
const P = "m3-6";
const T_FM = at(P, "Fort Miamis"), T_EXP = at(P, "expecting"), T_TAKE = at(P, "take them in"), T_WC = at(P, "William Campbell"), T_SHUT = at(P, "kept the gates shut"),
  T_BRIT = at(P, "Britain did not want"), T_LOST = at(P, "Wayne had lost"), T_33 = at(P, "thirty-three killed"), T_100 = at(P, "a hundred wounded"),
  T_CL = at(P, "the Confederacy lost"), T_2040 = at(P, "twenty and forty dead"), T_BURN = at(P, "burned the villages"), T_SIGHT = at(P, "in sight of the British"),
  T_GATE = at(P, "But the closed gate"), T_YEAR = at(P, "A year later"), T_LAST = at(P, "the last to break it"), T_THIRD = at(P, "That was the third part"),
  T_TRAIN = at(P, "Train first"), T_READY = at(P, "the army is ready");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.25 });
camera([[0, 1300, 400, 1.75], [T_FM + 1.2, 1700, 420, 1.3, "power2.inOut"], [T_SHUT, 1720, 415, 1.32], [T_BURN + 1.2, 1705, 420, 1.35, "sine.inOut"],
  [T_YEAR, 1708, 418, 1.36], [T_THIRD + 2.0, 1650, 450, 1.2, "sine.inOut"], [END, 1640, 455, 1.2]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("20 AUGUST 1794");
BW.date("AUG. 1795", T_YEAR + 0.1); SFX("tick", T_YEAR + 0.2);
const ARMIES = [{ name: "United States", sub: "Wayne's Legion", color: "#2c57b7" }, { name: "Western Confederacy", sub: "Shawnee · Miami · Lenape · allies", color: "#bc2528" }];
BW.legend(0, T_LOST - 0.3, ARMIES);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
BW.legend(T_READY + 0.2, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3c ends): the timber band (live strokes, static now), the fort + flag, the units
const B0 = [1110, 335], U = [0.7071, 0.7071], D = [0.7071, -0.7071], BL = 300;
const BP = (s, off = 0) => [B0[0] + U[0] * s + D[0] * off, B0[1] + U[1] * s + D[1] * off];
{ const NS = "http://www.w3.org/2000/svg", R = (k) => { const h = Math.sin(k * 12.9898) * 43758.5453; return h - Math.floor(h); }, sg = [];
  for (let k = 0; k < 300; k++) { const s = R(k + 1) * BL, off = (R(k + 501) - 0.5) * 54, a = R(k + 901) * Math.PI, l = 7 + R(k + 1301) * 11, c = BP(s, off);
    sg.push(`M${(c[0] - Math.cos(a) * l / 2).toFixed(1)} ${(c[1] - Math.sin(a) * l / 2).toFixed(1)} L${(c[0] + Math.cos(a) * l / 2).toFixed(1)} ${(c[1] + Math.sin(a) * l / 2).toFixed(1)}`); }
  const under = document.createElementNS(NS, "polygon"); under.setAttribute("points", [BP(-6, -30), BP(BL + 6, -30), BP(BL + 6, 30), BP(-6, 30)].map((q) => q.join(",")).join(" "));
  under.setAttribute("fill", "rgba(58,44,28,0.22)"); OVL.appendChild(under);
  const p = document.createElementNS(NS, "path"); p.setAttribute("d", sg.join(" ")); p.__w = 1.7;
  Object.entries({ fill: "none", stroke: "#2b2016", "stroke-linecap": "round", "stroke-width": 1.7, opacity: 0.85 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p); INKS.push(p); }
const FM = [2029, 125];
const FORT = pinS(GG.pin(`<svg width="64" height="64" viewBox="-32 -32 64 64" style="display:block;overflow:visible"><path d="M-18 -18 H18 V18 H-18 Z M-18 -18 l-8 -8 M18 -18 l8 -8 M18 18 l8 8 M-18 18 l-8 8" fill="#bc2528" fill-opacity=".22" stroke="#3a2418" stroke-width="4" stroke-linejoin="round"/>
  <path class="gate" d="M-18 -18 H18 V18 H-18 Z" fill="none" stroke="#f3eee2" stroke-width="1.4"/></svg>`, FM[0], FM[1], {}));
gsap.set(FORT, { autoAlpha: 1 });
const FLAG = SIDEFLAG("gb", [FM[0] + 26, FM[1] - 8], 0);
const RUN = { t2: [1400, 330], t3: [1450, 360], t4: [1500, 400], cm: [1350, 300] };
Object.entries(RUN).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
const LG = { i1: BP(60, -34), i2: BP(150, -34), i3: BP(240, -34), j1: BP(60, -108), j2: BP(150, -108), j3: BP(240, -108), v1: BP(-50, 70), v2: BP(-10, 80),
  dr: [1342, 518], wy: BP(190, -236) };
Object.entries(LG).forEach(([id, p]) => UNIT(id, "allies", p, id[0] === "v" || id === "dr" || id === "wy" ? "cavalry" : "infantry", { ech: id[0] === "i" || id[0] === "j" ? "X" : "" }));
const WY = BANNER("wayne", "Anthony Wayne", "us", "wy", 0, { side: "east" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The warriors fell back to Fort Miamis, expecting their British allies to take them in": they run on to the fort and stop outside
const AT = { t2: [1925, 95], t3: [1970, 82], t4: [1880, 112], cm: [1835, 128] };   // outside the fort on the north bank (west of it)
Object.entries(AT).forEach(([id, p], i) => march(id, [RUN[id], [(RUN[id][0] + p[0]) / 2, (RUN[id][1] + p[1]) / 2 - 30], p], 0.05 + i * 0.12, T_TAKE - 0.4, { trail: false, dustSize: 20, dustOp: 0.45 }));
focus(FM, 70, T_EXP + 0.1, T_SHUT + 1.2);
// "Major William Campbell": tag on the fort; "kept the gates shut": the outline flashes, the red boxes stop and turn away north
{ const tg = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:0;top:-70px;transform:translate(-50%,0);font:700 17px Oswald;letter-spacing:.12em;color:#fff;background:#bc2528;padding:2px 8px;border:1px solid #3a1010;white-space:nowrap">CAMPBELL</div></div>`, FM[0], FM[1], { t: T_WC + 0.05 }));
  tl.to(tg, { autoAlpha: 0, duration: 0.4 }, T_WC + 4.0); }
const GATE = FORT.querySelector(".gate");
tl.to(GATE, { attr: { "stroke-width": 6, stroke: "#ffe7a0" }, duration: 0.15, yoyo: true, repeat: 5 }, T_SHUT + 0.1);
PULSE(FORT.firstElementChild, T_SHUT + 0.1, 1.3); SFX("hit", T_SHUT + 0.15);
Object.keys(AT).forEach((id, i) => PULSE(BLK(id), T_SHUT + 0.5 + i * 0.07, 1.15));
const AWAY = { t2: [1790, 60], t3: [1840, 40], t4: [1740, 90], cm: [1690, 110] };   // they turn away west / north
Object.entries(AT).forEach(([id, p], i) => { march(id, [p, AWAY[id]], T_SHUT + 1.4 + i * 0.15, 3.0, { trail: false, dustSize: 18, dustOp: 0.4 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_SHUT + 4.2 + i * 0.1); });
PULSE(FLAG, T_BRIT + 0.2, 1.25);
// the ledger (THE ARMIES steps out), each number on its words
BW.O.ledger.show(T_LOST - 0.05, { title: "FALLEN TIMBERS", sub: "20 August 1794" });
BW.rowParts("blue", [["Legion: ", T_LOST + 0.1], ["33 killed", T_33 + 0.05], [" · about 100 wounded", T_100 + 0.05]]);
BW.rowParts("red", [["Confederacy: ", T_CL + 0.1], ["20-40 dead", T_2040 + 0.05]]);
BW.O.ledger.hide(T_BURN - 0.3);
// "Wayne's men burned the villages and cornfields around the fort, in sight of the British": three blue boxes come up; small soot plumes (sober)
const UPB = { i2: [1640, 200], v1: [1700, 110], dr: [1620, 280] };
Object.entries(UPB).forEach(([id, p], i) => march(id, [LG[id], p], T_LOST + 0.5 + i * 0.3, T_BURN - T_LOST - 0.6, { trail: false, dustSize: 18, dustOp: 0.35, n: 30 }));
// BW.soot only renders in a scene with logged shots (bwgl.mjs builds its particles only when vshots / vcannon exist): this scene has no gunfire,
// so the burned ground is drawn as sober 2D scorch marks (dark ash patches + a faint grey haze above each), content only
[[1720, 150], [1820, 80], [2120, 80], [1660, 230]].forEach((p, i) => { const t = T_BURN + 0.2 + i * 0.35;
  const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-30px;top:-20px;width:60px;height:40px;border-radius:50%;background:radial-gradient(ellipse,rgba(28,22,16,.78) 0%,rgba(40,30,20,.45) 45%,rgba(40,30,20,0) 72%)"></div>
    <div class="hz" style="position:absolute;left:-26px;top:-70px;width:52px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(120,118,112,.45) 0%,rgba(120,118,112,0) 70%)"></div></div>`, p[0], p[1], { t }));
  const hz = el.querySelector(".hz"); tl.fromTo(hz, { y: 10, opacity: 0 }, { y: -18, opacity: 1, duration: 3.0, ease: "sine.out", immediateRender: false }, t);
  tl.to(hz, { y: -40, opacity: 0, duration: 3.0, ease: "sine.in" }, t + 3.0); });
PULSE(FORT.firstElementChild, T_SIGHT + 0.1, 1.25);
focus(FM, 80, T_GATE + 0.1, T_YEAR - 0.2);
// archive window (T_YEAR .. ~T_LAST + 1): the map stays calm
// method card 3 (lines 1-3), line 3 on "Train first"; "the army is ready": the Legion pulses
GG.METHOD = ["PLAN EVERY STEP", "ATTACK THE TRAP", "TRAIN FIRST"]; GG.METHOD_TITLE = "THE WAYNE METHOD";
const MC = GG.method(3, T_THIRD + 0.25, END - 0.3, [T_THIRD + 0.55, T_THIRD + 0.75, T_TRAIN + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
Object.keys(LG).forEach((id, i) => PULSE(BLK(id), T_READY + 0.1 + i * 0.05, 1.15));
PULSE(WY.firstElementChild, T_READY + 0.3, 1.12);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
}
