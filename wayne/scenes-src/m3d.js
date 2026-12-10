// M3D (m3-6), Wayne #24, MOVE 3 THE FALLEN TIMBERS: the closed gate at Fort Miamis, the losses, the burned villages, Greenville, method card 3.
// Style W borrow look (LOCK v2 = r22), content only (no gunfire; the burning = sober 2D scorch marks: BW.soot needs logged shots to render). Respectful framing throughout.
// Build (from wayne/): python3 kit/build_scene.py m3d maumee m3-6 m3-6 --borrow
// Map `maumee` (z14). Map px: Fort Miamis 2029,125 (live bastioned earthwork + one British flag pin, as m3c); the timber band 1110,335 -> 1320,545 (live).
// FACTS (FACT_NOTES move 3): the warriors fell back to Fort Miamis; Major William Campbell kept the gates shut (Britain did not want a war with the
//   US); Legion 33 killed, ~100 wounded; Confederacy ~20-40 dead (sources differ: the ledger shows the range as spoken); Wayne's men burned villages
//   and cornfields around the fort in sight of the British; 3 Aug 1795 the Treaty of Greenville (Little Turtle: the last to sign, the last to break it).
// r1 (critics A #3/#6, B #1/#5; coordinator round 1): the whole scene at the close (painted) scale 2.0-2.2 like m3c (one woods style); Fort Miamis =
//   a British bastioned earthwork (the Stony Point works ink style), its name on "Fort Miamis", the gb flag pin, CAMPBELL as a neutral tag on the fort
//   (no red box: red = the Confederacy); the gate-shut beat = the fort outline + flag flash and a closed-gate bar on the west face; the warriors stop
//   outside >= 60 screen px apart, then turn away west; round ash patches (polish r3: no striped fields) on "burned the villages and
//   cornfields"; NO archive insert at Greenville any more: the map stays, with a parchment lower third TREATY OF GREENVILLE · 1795 on "signed a
//   treaty" and the parchment quote card THE LAST TO SIGN ... THE LAST TO BREAK IT on its words; the ledger rows short (no wrap); ledger and method
//   card each alone.
// Frame 0 = m3c's last frame (camera 1265,380 x2.2): four red boxes running NE from the timber, the Legion in the timber, Wayne's banner behind.
{
const P = "m3-6";
const T_FM = at(P, "Fort Miamis"), T_EXP = at(P, "expecting"), T_TAKE = at(P, "take them in"), T_WC = at(P, "William Campbell"), T_SHUT = at(P, "kept the gates shut"),
  T_BRIT = at(P, "Britain did not want"), T_LOST = at(P, "Wayne had lost"), T_33 = at(P, "thirty-three killed"), T_100 = at(P, "a hundred wounded"),
  T_CL = at(P, "the Confederacy lost"), T_2040 = at(P, "twenty and forty dead"), T_BURN = at(P, "burned the villages"), T_CORN = at(P, "cornfields"),
  T_SIGHT = at(P, "in sight of the British"), T_GATE = at(P, "But the closed gate"), T_YEAR = at(P, "A year later"), T_FG = at(P, "at Fort Greenville"),
  T_SIGN = at(P, "signed a treaty"), T_OHIO = at(P, "what is now Ohio"), T_LTS = at(P, "Little Turtle said"), T_LSIGN = at(P, "the last to sign"),
  T_LAST = at(P, "the last to break it"), T_THIRD = at(P, "That was the third part"), T_TRAIN = at(P, "Train first"), T_READY = at(P, "the army is ready");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.25 });
camera([[0, 1265, 380, 2.2], [T_FM + 1.4, 1840, 248, 2.2, "power2.inOut"], [T_SHUT, 1842, 250, 2.2], [T_LOST - 0.5, 1838, 252, 2.2, "sine.inOut"],
  [T_LOST + 1.0, 1960, 252, 2.15, "sine.inOut"], [T_YEAR, 1950, 256, 2.12], [T_SIGN, 1800, 280, 2.05, "sine.inOut"], [T_THIRD + 2.0, 1560, 320, 2.0, "sine.inOut"],
  [END, 1550, 325, 2.0]]);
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
  for (let k = 0; k < 340; k++) { const s = R(k + 1) * BL, off = (R(k + 501) - 0.5) * 54, a = R(k + 901) * Math.PI, l = 9 + R(k + 1301) * 13, c = BP(s, off);
    sg.push(`M${(c[0] - Math.cos(a) * l / 2).toFixed(1)} ${(c[1] - Math.sin(a) * l / 2).toFixed(1)} L${(c[0] + Math.cos(a) * l / 2).toFixed(1)} ${(c[1] + Math.sin(a) * l / 2).toFixed(1)}`); }
  const under = document.createElementNS(NS, "polygon"); under.setAttribute("points", [BP(-6, -30), BP(BL + 6, -30), BP(BL + 6, 30), BP(-6, 30)].map((q) => q.join(",")).join(" "));
  under.setAttribute("fill", "rgba(52,38,22,0.32)"); OVL.appendChild(under);
  const p = document.createElementNS(NS, "path"); p.setAttribute("d", sg.join(" ")); p.__w = 2.6;
  Object.entries({ fill: "none", stroke: "#24190f", "stroke-linecap": "round", "stroke-width": 2.6, opacity: 0.9 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p); INKS.push(p); }
// Fort Miamis: the British bastioned earthwork (same outline as m3c), the gb flag pin (neutral: it never fires)
const FM = [2029, 125];
const FMW = () => { const k = 1.5, R0 = [[-22, -12], [-34, -34], [-12, -22], [12, -22], [34, -34], [22, -12], [22, 12], [34, 34], [12, 22], [-12, 22], [-34, 34], [-22, 12]];
  const ring = (d) => "M" + R0.map(([x, y]) => { const L = Math.hypot(x, y); return [FM[0] + x + x / L * d, FM[1] + y + y / L * d].map((v) => v.toFixed(2)).join(" "); }).join(" L") + " Z";
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "rd-svg");
  g.innerHTML = `<path d="${ring(0)}" fill="rgba(186,164,110,.22)" stroke="none"/>
    <path d="${ring(4.5)}" fill="none" stroke="#2c2412" stroke-width="${(1.3 * k).toFixed(3)}" stroke-linejoin="round" opacity=".85"/>
    <path class="rim" d="${ring(0)}" fill="none" stroke="#5e4a26" stroke-width="${(2.2 * k).toFixed(3)}" stroke-linejoin="round"/>
    <path d="${ring(0)}" fill="none" stroke="#b39a62" stroke-width="${(1.1 * k).toFixed(3)}" stroke-linejoin="round" transform="translate(0,-0.8)"/>
    <path d="${ring(-2.5)}" fill="none" stroke="#bc2528" stroke-width="${(0.75 * k).toFixed(3)}" stroke-linejoin="round" opacity=".9"/>
    <path class="gate" d="M${FM[0] - 26} ${FM[1] - 8} L${FM[0] - 26} ${FM[1] + 8}" stroke="#ffe7a0" stroke-width="5" stroke-linecap="round" opacity="0"/>`;
  OVL.appendChild(g); return g; };
const FORT = FMW();
const FLAG = SIDEFLAG("gb", FM, 0);
const RUN = { t2: [1400, 330], t3: [1450, 360], t4: [1500, 400], cm: [1340, 285] };
Object.entries(RUN).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
const LG = { i1: BP(30, -16), i2: BP(90, -16), i3: BP(150, -16), i4: BP(210, -16), i5: BP(270, -16),   // polish r3: = m3c's new last frame (front line at -16)
  j1: BP(60, -112), j2: BP(120, -112), j3: BP(180, -112), j4: BP(240, -112),
  d1: [1330, 560], d2: [1280, 590], v1: BP(-115, 60), v2: BP(-50, 95) };
Object.entries(LG).forEach(([id, p]) => { const cav = id[0] === "v" || id[0] === "d"; UNIT(id, "allies", p, cav ? "cavalry" : "infantry", { ech: cav ? "" : "X" }); });
const WY = BANNER("wayne", "Anthony Wayne", "us", BP(-10, -250), 0, { side: "east" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The warriors fell back to Fort Miamis, expecting their British allies to take them in": they run on to the fort and stop outside its west face
const AT = { t2: [1905, 85], t3: [1885, 150], t4: [1950, 110], cm: [1840, 115] };   // >= 52 map px apart (>= 110 screen px), on the bank, ~49 px off the ditch
Object.entries(AT).forEach(([id, p], i) => march(id, [RUN[id], p], 0.05 + i * 0.1, T_TAKE - 0.5, { trail: false, dustSize: 20, dustOp: 0.45 }));
PLACE_LABEL("Fort Miamis", FM, T_FM + 0.05, { dx: 0, dy: 84, size: 30 });
PULSE(FLAG, T_FM + 0.3, 1.2);
focus(FM, 70, T_EXP + 0.1, T_SHUT + 1.2);
// "Major William Campbell": a neutral name tag on the fort (not a unit box)
{ const tg = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:0;top:84px;transform:translate(-50%,0);font:700 19px Oswald;letter-spacing:.16em;color:#f7f3ea;background:rgb(18,16,12);padding:3px 12px 3px 10px;border-left:4px solid #c9b48a;box-shadow:0 0 0 1px rgba(201,180,138,.55),0 4px 10px rgba(0,0,0,.5);white-space:nowrap">MAJ. CAMPBELL</div></div>`, FM[0], FM[1], { t: T_WC + 0.05 }));
  tl.to(tg, { autoAlpha: 0, duration: 0.4 }, T_WC + 4.2); }
// "kept the gates shut": the outline + flag flash, a closed-gate bar on the west face; the warriors stop, pulse and turn away west
const GATE = FORT.querySelector(".gate"), RIM = FORT.querySelector(".rim");
tl.to(GATE, { opacity: 1, duration: 0.2 }, T_SHUT + 0.05); tl.to(GATE, { attr: { stroke: "#2b1a10" }, duration: 0.6 }, T_SHUT + 1.4);
tl.to(RIM, { attr: { "stroke-width": 6, stroke: "#ffe7a0" }, duration: 0.16, yoyo: true, repeat: 5 }, T_SHUT + 0.05);
PULSE(FLAG, T_SHUT + 0.1, 1.35); SFX("hit", T_SHUT + 0.15);
Object.keys(AT).forEach((id, i) => PULSE(BLK(id), T_SHUT + 0.6 + i * 0.07, 1.15));
Object.entries(AT).forEach(([id, p], i) => { march(id, [p, [p[0] - 190, p[1] - 15]], T_SHUT + 1.4 + i * 0.12, 3.0, { trail: false, dustSize: 18, dustOp: 0.4 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_SHUT + 4.0 + i * 0.1); });
PULSE(FLAG, T_BRIT + 0.2, 1.25);
// the ledger (THE ARMIES steps out), each number on its words; short rows (one line each, m1e pattern)
BW.O.ledger.show(T_LOST - 0.05, { title: "FALLEN TIMBERS", sub: "20 August 1794" });
BW.rowParts("blue", [["Legion: 33 killed", T_33 + 0.05]]); BW.rowParts("blue", [["about 100 wounded", T_100 + 0.05]]);
BW.rowParts("red", [["Confederacy: 20-40 dead", T_2040 + 0.05]]);
BW.O.ledger.hide(T_BURN - 0.3);
// "Wayne's men burned the villages and cornfields around the fort, in sight of the British": three blue boxes come up; scorch patches (sober, no glow)
const UPB = { i2: [1660, 240], i3: [1630, 300], i4: [1700, 320] };
Object.entries(UPB).forEach(([id, p], i) => march(id, [LG[id], p], T_LOST + 0.5 + i * 0.25, T_BURN - T_LOST - 0.8, { trail: false, dustSize: 18, dustOp: 0.35, n: 30 }));
// polish r3 (critic A 4): NO striped rectangles (they read as farm fields, STYLE_LOCK 2f) and nothing cut by the top edge: every burn mark is an
//   irregular round ash / scorch patch (3-4 overlapping charcoal blobs, a faint ember tint that dims), spreading on its word with a thin smoke haze,
//   all on the fort's north bank inside the frame (camera 1960,252 x2.15 = map x 1513-2407, y 1-503), >= 120 screen px off the boxes and the fort
const SCORCH = (p, t, k = 1, seed = 1) => { const R = (i) => { const h = Math.sin((seed * 31 + i) * 12.9898) * 43758.5453; return h - Math.floor(h); };
  const blobs = [0, 1, 2, 3].map((i) => { const w = (62 + R(i) * 40) * k, h = w * (0.62 + R(i + 9) * 0.3), x = (R(i + 17) - 0.5) * 46 * k, y = (R(i + 23) - 0.5) * 30 * k;
    return `<div style="position:absolute;left:${(x - w / 2).toFixed(1)}px;top:${(y - h / 2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;border-radius:${(44 + R(i + 5) * 12).toFixed(0)}% ${(56 - R(i + 6) * 12).toFixed(0)}% ${(48 + R(i + 7) * 10).toFixed(0)}% ${(52 - R(i + 8) * 10).toFixed(0)}%;transform:rotate(${(R(i + 3) * 180).toFixed(0)}deg);background:radial-gradient(ellipse,rgba(22,18,14,.78) 0%,rgba(36,28,20,.55) 48%,rgba(44,34,24,0) 76%)"></div>`; }).join("");
  const ember = `<div class="em" style="position:absolute;left:${-34 * k}px;top:${-22 * k}px;width:${68 * k}px;height:${44 * k}px;border-radius:50%;background:radial-gradient(ellipse,rgba(176,74,28,.38) 0%,rgba(150,58,22,.15) 45%,rgba(120,40,16,0) 72%)"></div>`;
  const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="sc" style="position:absolute;left:0;top:0;width:0;height:0">${blobs}${ember}</div><div class="hz" style="position:absolute;left:-40px;top:-122px;width:80px;height:112px;border-radius:50%;background:radial-gradient(ellipse,rgba(132,128,120,.5) 0%,rgba(132,128,120,0) 70%)"></div></div>`, p[0], p[1], { t }));
  const sc = el.querySelector(".sc"), em = el.querySelector(".em"), hz = el.querySelector(".hz");
  tl.fromTo(sc, { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.3, ease: "power2.out", immediateRender: false }, t);
  tl.fromTo(em, { opacity: 1 }, { opacity: 0.3, duration: 4.0, ease: "sine.inOut", immediateRender: false }, t + 0.6);   // the ember dims to a faint tint
  tl.fromTo(hz, { y: 14, opacity: 0 }, { y: -20, opacity: 1, duration: 3.0, ease: "sine.out", immediateRender: false }, t);
  tl.to(hz, { y: -46, opacity: 0, duration: 3.5, ease: "sine.in" }, t + 3.0); return el; };
// "burned the villages": three patches (villages); "and cornfields": two wider, flatter ones (fields) -- all round, none ruled
[[1774, 120], [1895, 96], [2128, 92]].forEach(([x, y], i) => SCORCH([x, y], T_BURN + 0.15 + i * 0.3, 1, i + 1));
[[1655, 160], [1812, 205]].forEach((p, i) => SCORCH(p, T_CORN + 0.1 + i * 0.3, 1.3, i + 7));
SFX("tick", T_BURN + 0.2);
tl.to(RIM, { attr: { "stroke-width": 5, stroke: "#ffe7a0" }, duration: 0.2, yoyo: true, repeat: 1 }, T_SIGHT + 0.1); PULSE(FLAG, T_SIGHT + 0.1, 1.25);
focus(FM, 80, T_GATE + 0.1, T_YEAR - 0.2);
// "A year later, at Fort Greenville, the nations of the Confederacy signed a treaty": parchment lower third; Little Turtle's line as a parchment quote card
const PARCH = "background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 12px 26px rgba(0,0,0,.5);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center";
scr(`<div style="${PARCH};padding:14px 40px 14px"><div style="font-size:44px;letter-spacing:.08em;line-height:1.1">TREATY OF GREENVILLE &#183; 1795</div>
  <div style="font-size:19px;letter-spacing:.24em;color:#8e2a2a;margin-top:6px">THE CONFEDERACY GAVE UP MOST OF OHIO</div></div>`,
  "left:0;right:0;top:820px;display:flex;justify-content:center;", T_SIGN + 0.05, T_LTS - 0.25);
SFX("tick", T_SIGN + 0.1);
{ const Q = scr(`<div style="${PARCH};padding:18px 46px 16px;max-width:1500px"><div style="font-size:40px;letter-spacing:.04em;line-height:1.15;white-space:nowrap">&ldquo;THE LAST TO SIGN<span class="q2"> &hellip; THE LAST TO BREAK IT&rdquo;</span></div>
  <div style="font-size:19px;letter-spacing:.24em;color:#8e2a2a;margin-top:8px">LITTLE TURTLE &#183; GREENVILLE, 1795</div></div>`,
  "left:0;right:0;top:800px;display:flex;justify-content:center;", T_LSIGN + 0.05, T_THIRD - 0.35);
  const q2 = Q.querySelector(".q2"); gsap.set(q2, { autoAlpha: 0 }); tl.to(q2, { autoAlpha: 1, duration: 0.35 }, T_LAST + 0.05); }
// method card 3 (lines 1-3), line 3 on "Train first"; "the army is ready": the Legion pulses
GG.METHOD = ["PLAN EVERY STEP", "ATTACK THE TRAP", "TRAIN FIRST"]; GG.METHOD_TITLE = "THE WAYNE METHOD";
const MC = GG.method(3, T_THIRD + 0.25, END - 0.3, [T_THIRD + 0.55, T_THIRD + 0.75, T_TRAIN + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
Object.keys(LG).forEach((id, i) => PULSE(BLK(id), T_READY + 0.1 + i * 0.05, 1.15));
PULSE(WY.firstElementChild, T_READY + 0.3, 1.12);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
}
