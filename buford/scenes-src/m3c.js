// M3C (m3-5, m3-6), John Buford #28, MOVE 3 THE RIDGES: "Buford stayed." The decision card lights B; Devin's warning (as remembered in the
// 6th New York Cavalry history); the defence in layers: pickets far out on the road (Marsh Creek), a skirmish line on Herr Ridge, the main line on
// McPherson's Ridge about a mile west of the town. m3-6: 1 July ~7:30 am, Lt Marcellus Jones (not named) borrows a carbine near Marsh Creek and
// fires at Heth's column: by tradition the first shot of the battle; it hit nothing. Style W borrow look (LOCK v2 = r22), content only, ONE smoke
// preset "musket.day" (the one picket shot). Night -> pre-dawn (dusk grade) -> dawn (morning) -> day.
// Build (from buford/): python3 kit/build_scene.py m3c gettys m3-5 m3-6 --borrow
// Map `gettys` (z14). gettys caveat: the BAKED pike (kit/data/gettys_bake.json `chamb`) runs S of the real pike W of the Seminary: everything
//   here sits on the baked road. Live N-S ink ridge lines cross it at the PLACES.md x: Herr Ridge (701,325)-(713,443)-(699,528)-(695,553)-(660,659);
//   McPherson's Ridge (817,355)-(826,446)-(831,524)-(834,561)-(841,598)-(852,674). The baked creek W of the town = Marsh Creek (crosses the baked
//   pike at ~316,427; carved name `marsh_creek`). Willoughby Run = the baked creek crossing the pike at ~795,552.
// FACTS (FACT_NOTES / FACTS_B 8, 12, 13): Devin "booming, skirmishers three deep" HEDGED (6th NY Cav history); layers SOLID; McPherson's Ridge ~1
//   mile W of the town; first shot ~7:30, borrowed carbine, fence rail, hit nothing, "by tradition".
// Voice pauses (scene s): 0.87-1.60, 4.46-4.91, 8.60-9.09, 10.45-11.25, 13.32-13.79, 15.47-15.78, 17.67-17.90, 20.16-20.50, 22.01-22.94 (para
//   gap), 26.31-26.69, 30.69-31.14, 32.61-32.90, 35.23-36.05 (THE SHOT 35.30), 36.79-37.22, 39.75-40.42; end 41.89.
// Beats: frame 0 = m3b's end (the decision card up, dimmed night map). "Buford stayed": B lights, the card leaves; the patrols, couriers,
//   Reynolds and Ewell's marks leave; "brigade commanders": tag DEVIN on the northern box; "come booming": the parchment note (as remembered in the
//   6th New York Cavalry); "in layers": the camera runs west along the pike, the light greys toward dawn; "pickets far out on the road": three small
//   picket riders ride out to Marsh Creek; "skirmish line on Herr Ridge": the ridge inked N-S across the pike + label, three skirmish boxes ride onto
//   it; "main line on McPherson's Ridge": inked + label, the brigades + the battery move onto it; "a mile west of the town": an ink span town ->
//   ridge, "about 1 mile". m3-6 "half past seven": dawn light, the watch 7:30; "first of July": plaque 1 JULY 1863; Heth's red column comes east
//   down the pike from the west edge; "Marsh Creek": carved creek name, the picket pulses; "fence rail": a short rail by the picket; ONE carbine shot
//   in the pause after "coming down the road." (35.30); "first shot of the battle": stamp FIRST SHOT; "It hit nothing": the column keeps coming.
//   Last frame (540,470 x2.1) = m3d frame 0.
{
const P = "m3-5", Q = "m3-6";
const T_STAY = at(P, "Buford stayed"), T_HIST = at(P, "According to the history"), T_BRIG = at(P, "brigade commanders"), T_BOOM = at(P, "come booming"),
  T_SO = at(P, "So he laid out"), T_LAY = at(P, "in layers"), T_PICK = at(P, "pickets far out on the road"), T_HERR = at(P, "skirmish line on Herr Ridge"), T_HERRW = at(P, "Herr Ridge"),
  T_MAIN = at(P, "his main line"), T_MCP = at(P, "McPherson's Ridge"), T_MILE = at(P, "about a mile west"),
  T_730 = at(Q, "half past seven"), T_1ST = at(Q, "first of July"), T_LT = at(Q, "a cavalry lieutenant"), T_MC = at(Q, "Marsh Creek"), T_BORR = at(Q, "borrowed a sergeant's carbine"),
  T_RAIL = at(Q, "rested it on a fence rail"), T_FIRED = at(Q, "and fired at the column"), T_TRAD = at(Q, "By tradition"), T_FIRST = at(Q, "the first shot of the battle"), T_HIT = at(Q, "It hit nothing");
const TSHOT = Math.round(35.30 * 30) / 30 + 0.001;   // the pause after "coming down the road." (35.23-36.05)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });   // start value (m3b ends at night)
LIGHT("night", 0, 0.01, 0.7);
LIGHT("dusk", T_LAY + 0.2, 3.0, 0.45);      // pre-dawn grey while the layers are laid out (night of 30 Jun / 1 Jul)
LIGHT("morning", T_730 - 0.3, 2.0, 0.45);   // dawn, 1 July
LIGHT("day", T_RAIL, 3.0, 0.45);
const _VT = [TSHOT];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const INKL = (pts, col, t, dur, until, w = 3.0, op = 0.9) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  if (dur > 0) { gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L + 1 } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(p, { opacity: 0, duration: 0.6 }, until); return p; };
const NOTE = (head, txt, t, until, top = 150) => { const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg);max-width:1400px">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">${head}</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">${txt}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t + 0.05); return el; };
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: m3b's end -> the town -> west along the pike over the three layers -> close on Marsh Creek (the first shot)
const CEND = [540, 470, 2.1];
camera(_camH([[0, 970, 720, 1.02], [T_STAY + 1.6, 985, 640, 1.25, "power2.inOut"], [T_BOOM + 0.5, 985, 600, 1.4, "sine.inOut"], [T_LAY + 0.2, 900, 560, 1.4, "sine.inOut"],
  [T_PICK + 1.0, 700, 520, 1.45, "power2.inOut"], [T_MILE + 1.2, 720, 530, 1.45, "sine.inOut"], [T_730 + 0.6, 610, 490, 1.75, "power2.inOut"],
  [T_MC + 0.4, 520, 470, 2.1, "sine.inOut"], [T_FIRED + 0.6, 520, 465, 2.15, "sine.inOut"], [END, ...CEND, "sine.inOut"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque, THE ARMIES (from "So he laid out"; the decision card and the note first)
BW.dateNow("30 JUNE 1863");
BW.time(T_730 + 0.1, { hands: "07:30", header: "JULY 1863" }); SFX("tick", T_730 + 0.2);
BW.time(T_1ST + 0.2, { hands: "07:30", header: "1 JULY 1863" }); SFX("tick", T_1ST + 0.3);
BW.legend(T_SO + 0.3, END + 1, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3b's end (under the dimmed decision card); the card comes back for ~1.9 s and lights B on "Buford stayed"
BW.O.engage.decide({ sub: "GETTYSBURG · 30 JUNE 1863", a: "FALL BACK", b: "STAND AND FIGHT", real: 1, t: 0, instant: true, tReveal: T_STAY + 0.25, until: T_STAY + 1.9, dim: 0.7 });
{ const D2 = [...BW.O.root.querySelectorAll(".eng-dec")].pop(); const cm = D2.querySelector(".cm"); if (cm) tl.set(cm, { autoAlpha: 0 }, 0); }
SFX("tick", T_STAY + 0.3);
const BU0 = { c1: [985, 552], c2: [1112, 515], g1: [1000, 712] };
UNIT("c1", "allies", BU0.c1, "cavalry", { ech: "X" });
UNIT("c2", "allies", BU0.c2, "cavalry", { ech: "X", name: "DEVIN", nameAt: T_BRIG + 0.1 });
{ const tg = B.units.c2.el.querySelector(".tag"); if (tg) tg.style.fontSize = (parseFloat(tg.style.fontSize) * 1.35).toFixed(1) + "px"; }   // full r1 (critic B #8): phone size
UNIT("g1", "allies", BU0.g1, "artillery", { ech: "" });
const BUF = BANNER("buford", "John Buford", "us", "c1", 0, { side: "west", pop: 1.4, bright: 1.18 });
const OLD = { pw: [516, 478], pnw: [860, 318], pn: [1077, 345], pne: [1216, 234] };
Object.entries(OLD).forEach(([id, p]) => { UNIT(id, "allies", p, "cavalry", { ech: "" }); gsap.set(BLK(id), { scale: 0.72 }); });
const OLDR = { fpw: [436, 460], fpnw: [818, 272], fpne: [1236, 180], e1: [1077, 275], e2: [1077, 210] };
Object.entries(OLDR).forEach(([id, p]) => { UNIT(id, "british", p, "infantry", { ech: id[0] === "e" ? "XX" : "" }); if (id[0] === "f") gsap.set(BLK(id), { scale: 0.8 }); });
UNIT("i1", "allies", [833, 1093], "infantry", { ech: "XX" }); UNIT("i2", "allies", [795, 1165], "infantry", { ech: "XX" });
BANNER("reynolds", "John Reynolds", "us", "i1", 0, { side: "east", pop: 1.4, bright: 1.18, until: T_STAY + 1.6 });
// after the card: the night's marks leave (the patrols ride back to the town; the far red marks, Ewell's column and Reynolds's boxes fade)
["fpw", "fpnw", "fpne", "e1", "e2", "i1", "i2"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, T_STAY + 1.6 + i * 0.05));
["pnw", "pn", "pne"].forEach((id, i) => { march(id, [OLD[id], [1040 + i * 30, 470]], T_STAY + 1.7 + i * 0.1, 2.0, { trail: false, dust: false }); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.4 }, T_STAY + 3.4 + i * 0.1); });
tl.to(B.units.pw.el, { autoAlpha: 0, duration: 0.4 }, T_STAY + 1.7);
// "he warned one of his brigade commanders": the DEVIN tag (nameAt) + the box pulses; "come booming": the note (the history's words)
PULSE(BLK("c2"), T_BRIG + 0.2, 1.2);
NOTE("AS REMEMBERED IN THE 6TH NEW YORK CAVALRY", "&ldquo;They will come booming, skirmishers three deep&rdquo;", T_BOOM + 0.05, T_SO - 0.2, 140);
// ---------------------------------------------------------------------------------------------------------------------------------
// "So he laid out his defence in layers": west to east
// "pickets far out on the road": three small picket riders ride out the baked pike to Marsh Creek
const CHW = [[1036, 607], [994, 598], [954, 590], [914, 583], [874, 575], [834, 564], [794, 552], [754, 542], [715, 531], [675, 518], [636, 507], [596, 498], [556, 489],
  [516, 478], [476, 469], [435, 460], [396, 450]];
const PK = { p1: [362, 441], p2: [380, 382], p3: [352, 502] };
Object.entries(PK).forEach(([id, p], i) => { UNIT(id, "allies", [834, 564], "cavalry", { ech: "", t: T_PICK - 0.4 + i * 0.1 }); gsap.set(BLK(id), { scale: 0.68 });
  march(id, [...CHW.slice(5, 16), p], T_PICK - 0.2 + i * 0.1, 2.2, { trail: false, dustSize: 9, dustOp: 0.35 }); });
// "a skirmish line on Herr Ridge": the ridge inked N-S across the pike + label; three skirmish boxes ride onto it
const HERR = [[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]];
INKL(HERR, "#4a3b22", T_HERR + 0.1, 1.0, null, 5.0, 0.75);
PLACE_LABEL("Herr Ridge", [699, 528], T_HERRW + 0.05, { dx: -96, dy: -84, size: 34 });   // full r1 (critic B #8): 26 -> 34 (phone)
const HR = { h1: [724, 440], h2: [714, 515], h3: [704, 592] };
Object.entries(HR).forEach(([id, p], i) => { UNIT(id, "allies", [834, 564], "cavalry", { ech: "", t: T_HERR + 0.2 + i * 0.12 });
  march(id, [[834, 564], [794, 552], [754, 542], p], T_HERR + 0.4 + i * 0.12, 1.6, { trail: false, dustSize: 11, dustOp: 0.4 }); });
// "and his main line on McPherson's Ridge": inked + label; the two brigades + the battery move onto it
const MCP = [[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]];   // r3: the McPherson crest = hook-c's line (the creek in front), was PLACES x (~43 px W)
INKL(MCP, "#4a3b22", T_MAIN + 0.1, 1.0, null, 5.0, 0.75);
PLACE_LABEL("McPherson's Ridge", [860, 360], T_MCP + 0.05, { dx: 0, dy: -72, size: 34 });   // full r1: 26 -> 34
const ML = { c1: [886, 622], c2: [872, 455], g1: [900, 540] };   // r3: on the crest (= m3d / m3g)
march("c1", [BU0.c1, [954, 600], [910, 612], ML.c1], T_MAIN + 0.3, 2.0, { trail: false, dustSize: 14, dustOp: 0.4 });
march("c2", [BU0.c2, [1040, 500], [940, 470], ML.c2], T_MAIN + 0.4, 2.2, { trail: false, dustSize: 14, dustOp: 0.4 });
march("g1", [BU0.g1, [994, 640], [930, 590], ML.g1], T_MAIN + 0.5, 2.2, { trail: false, dustSize: 12, dustOp: 0.4 });
// "about a mile west of the town": an ink span from the town to the ridge + "about 1 mile"
const SPAN = [[892, 700], [1060, 700]];
INKL(SPAN, "#2a2216", T_MILE + 0.1, 0.8, T_MILE + 3.2, 2.4, 0.85);
INKL([[892, 688], [892, 712]], "#2a2216", T_MILE + 0.1, 0.2, T_MILE + 3.2, 2.4, 0.85); INKL([[1060, 688], [1060, 712]], "#2a2216", T_MILE + 0.8, 0.2, T_MILE + 3.2, 2.4, 0.85);
PLACE_LABEL("about 1 mile", [976, 700], T_MILE + 0.3, { dy: 10, size: 24 });
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-6: Heth's column comes east down the baked pike from the west edge (5 boxes, 40 map px apart), halts W of Marsh Creek before the shot
const CHE = [[-5, 345], [35, 353], [75, 363], [116, 374], [157, 383], [198, 393], [237, 405], [277, 417], [322, 429]];
const RC1 = { rc1: [322, 429], rc2: [277, 417], rc3: [237, 405], rc4: [198, 393], rc5: [157, 383] };
const RCK = Object.keys(RC1);
RCK.forEach((id, i) => { const start = [CHE[0][0] - 40 * i, CHE[0][1] - 10 * i]; UNIT(id, "british", start, "infantry", { ech: "X", t: T_730 + 0.6 + i * 0.15 });
  const k = CHE.findIndex((q) => q[0] === RC1[id][0]); march(id, [start, ...CHE.slice(0, k + 1)], T_730 + 0.8 + i * 0.15, TSHOT - 0.45 - (T_730 + 0.8 + i * 0.15), { trail: false, dustSize: 9, dustOp: 0.4 }); });
// "a cavalry lieutenant near Marsh Creek": the carved creek name, the picket pulses; "fence rail": a short rail by the picket
RIVER("marsh_creek", "Marsh Creek", T_MC + 0.05, { s: 2.1, near: [316, 470], side: "below" });
PULSE(BLK("p1"), T_LT + 0.2, 1.3, 0.68);
PULSE(BLK("p1"), T_BORR + 0.2, 1.3, 0.68);
INKL([[344, 452], [376, 455]], "#5a4126", T_RAIL + 0.1, 0.4, END + 1, 2.6, 0.95);
INKL([[346, 446], [346, 460]], "#5a4126", T_RAIL + 0.1, 0.1, END + 1, 2.0, 0.95); INKL([[374, 449], [374, 463]], "#5a4126", T_RAIL + 0.2, 0.1, END + 1, 2.0, 0.95);
// ONE carbine shot in the pause after "coming down the road." (aim at the column's lead box: it hit nothing -> no BW.hit)
BW.musketShot([352, 440], TSHOT, { aim: [328, 432] });
// "the first shot of the battle of Gettysburg": the stamp (the narrator's words)
wstampL("FIRST SHOT", 420, 375, T_FIRST + 0.1, T_FIRST + 2.8, null, 30);
// "It hit nothing": the column keeps coming (a short step east, still W of the creek)
RCK.forEach((id, i) => march(id, [RC1[id], [RC1[id][0] + 4, RC1[id][1] + 1]], T_HIT + 0.2 + i * 0.05, 0.9, { trail: false, dust: false }));
if (GD.var.audit) LABEL_AUDIT([3, 8, 13, 17, 21, 27, 32, 36, 40], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.15, wind: [42, -6] }) });
}
