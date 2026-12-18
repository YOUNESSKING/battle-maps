// M1F (m1-8), Jeb Stuart #25, MOVE 1 THE RIDE: 15 June 1862, Stuart rides ahead up the River Road to Lee; the loop complete (gold ink trace); the
// ledger; Porter's flank in the air; method card row 1 KEEP GOING. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset).
// Build (from stuart/): python3 kit/build_scene.py m1f ride m1-8 m1-8 --borrow
// Map `ride` (z12). The River Road (baked "river") dips off the map's bottom edge between ~x 1400 and 1845: boxes ride along y <= 1580 there
//   (RAT clamps); the trace follows the real road. Richmond 789,907 (baked name 698-880 x 827-861).
// FACTS (FACT_NOTES move 1): 15 Jun Stuart rode ahead by the River Road, reported to Lee at daylight [V]; more than 100 miles (100-104) [H];
//   165 prisoners, 260 horses and mules, 1 killed [V]; Porter's flank "in the air" [V]; ~1,200 riders [V].
// Beats (pauses 0.88-1.06, 4.87-5.28, 15.88-16.28, 17.77-18.13, 19.74-20.34, 21.03-21.44, end 23.64):
//   frame 0 = m1e's end. "fifteenth": plaque 15 JUNE 1862; "Stuart rode ahead": his box alone up the River Road to Richmond (the camera pulls out
//   to the whole map), the column follows, Cooke's boxes turn back north; "James River road": the carved name; "reported to Lee": Lee's banner
//   pulses. "More than a hundred miles": the whole loop as a gold ink trace + the ledger (THE ARMIES out): MORE THAN 100 MILES / TAKEN: 165
//   PRISONERS, 260 HORSES AND MULES / LOST: 1 MAN KILLED, each on its words; "all the way around an army": the red corps pulse. "And he brought
//   Lee": his banner pulses; "Porter's flank was in the air": tag PORTER, red ink up his front, the gold ring again. "keep going": the method
//   card THE STUART METHOD, row 1 KEEP GOING (shown on its words; m1g holds it ~2.5 s more).
// ---- RIDE COMMON (same block in m1b..m1f, e2, end): the ride loop as ONE route along the baked roads; the column = boxes at arc lengths on it ----
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const RD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const ROUTE = [].concat(...["brook", "ashland_hanover", "hanover_studley", "studley", "old_church_tunstall", "new_kent", "courthouse", "river"].map(RD));
const CUM = [0]; for (let i = 1; i < ROUTE.length; i++) CUM.push(CUM[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]));
const RLEN = CUM[CUM.length - 1];
const RAT = (d) => { d = Math.max(0, Math.min(RLEN, d)); let i = 1; while (i < CUM.length - 1 && CUM[i] < d) i++; const f = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * f, Math.min(1580, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * f)]; };   // y <= 1580: the River Road dips off the map's bottom edge
const RSUB = (d0, d1, step = 16) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => RAT(d0 + (d1 - d0) * k / n)); };
const COL = ["c1", "st", "c2", "c3", "gn", "c4"], GAP = 56;   // lead box c1, Stuart's HQ box st (his banner), the two guns gn, the rear guard c4
const CTYPE = (id) => (id === "gn" ? "artillery" : "cavalry");
const CPOS = (lead, id) => RAT(lead - COL.indexOf(id) * GAP);
const CMARCH = (ids, a, b, t, dur, o = {}) => ids.forEach((id) => { const k = COL.indexOf(id);
  march(id, RSUB(a - k * GAP, b - k * GAP), t + (o.stag || 0) * k, dur, { trail: false, dustSize: o.dustSize ?? 22, dustOp: o.dustOp ?? 0.45, n: o.n || 40 }); });
// the route trace: a thin solid blue line along the ridden road, drawn as the column rides it, kept (constant on-screen width)
const TRACE = (d0, d1, t0, t1, o = {}) => { const pts = RSUB(d0, d1, 10), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.0;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.0) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.7 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  if (t1 <= 0.01) gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": 0 } });
  else { gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "none" }, t0); }
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// the Union army in front of Richmond (as m1a): four corps south of the Chickahominy, Porter's corps north of it near Mechanicsville, the base at White House
const RED0 = { por: [1040, 668], s1: [1075, 905], s2: [1168, 952], s3: [1268, 985], s4: [1372, 1012] };
const REDARMY = (o = {}) => { Object.entries(RED0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX", name: id === "por" && o.porter ? "PORTER" : undefined, nameAt: o.porterAt ?? 0 }));
  UNIT("wh", "british", [1935, 712], "supply", { ech: "" }); };
const BLUE0 = { bl1: [935, 780], bl2: [955, 990] };   // Lee's thin line in front of Richmond (the baked name is N of the town: 698-880 x 827-861)
// ---- end RIDE COMMON ----
{
const P = "m1-8";
const T_15 = at(P, "On the fifteenth"), T_AHEAD = at(P, "Stuart rode ahead"), T_JAMES = at(P, "James River road"), T_LEE = at(P, "reported to Lee"),
  T_MILES = at(P, "More than a hundred miles"), T_AROUND = at(P, "all the way around an army"), T_165 = at(P, "a hundred and sixty-five prisoners"),
  T_260 = at(P, "two hundred and sixty horses"), T_ONE = at(P, "for one man killed"), T_BROUGHT = at(P, "And he brought Lee"), T_PORT = at(P, "Porter's flank was in the air"),
  T_AIR = at(P, "in the air"), T_RULE = at(P, "Rule one"), T_CLOSED = at(P, "when the way back is closed"), T_KEEP = at(P, "keep going");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.25 });
const C0 = [1930, 1300, 1.9];   // = m1e's last framing
camera([[0, ...C0], [T_AHEAD, 1925, 1290, 1.88], [T_LEE + 0.8, 1440, 810, 0.667, "power2.inOut"], [T_BROUGHT, 1440, 810, 0.667],
  [T_PORT + 0.6, 1250, 760, 0.8, "power2.inOut"], [END, 1240, 770, 0.82, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("14 JUNE 1862");
BW.date("15 JUNE 1862", T_15 + 0.05); SFX("tick", T_15 + 0.15);
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }];
BW.legend(0, T_MILES - 0.3, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_BROUGHT + 0.3, T_RULE + 0.2, ARMIES);
// frame 0 = m1e's end: the column south of the Chickahominy (spacing 42), the burning bridge, Cooke's boxes on the north bank; off frame: the Union
// army, Lee's line + banner, the route trace
const ORD2 = ["c1", "c2", "st", "c3", "gn", "c4"], GW = 42, LX = 3610, OP = (lead, id) => RAT(lead - ORD2.indexOf(id) * GW);
ORD2.forEach((id) => UNIT(id, "allies", OP(LX, id), CTYPE(id), { ech: "" }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "west" });
REDARMY({ porter: true, porterAt: T_PORT + 0.05 });
Object.entries(BLUE0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const LEE = BANNER("lee", "Robert E. Lee", "sc", "bl1", 0, { side: "west" });
const TR0 = TRACE(0, LX, 0, 0);
const RB = { rp1: [1944, 1238], rp2: [1898, 1226], rp3: [1990, 1222] };
Object.entries(RB).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "" }));
fireGlowS(1938, 1306, 30, 0, T_LEE + 1.5); bonfire(1937, 1300, 0, T_LEE + 1.5, 14);
{ const NSv = "http://www.w3.org/2000/svg", g = document.createElementNS(NSv, "g"); OVL.appendChild(g);
  const CH = GD.rivers.chickahominy.filter((q) => q[0] > 1480 && q[0] < 2420); const FL = riverLine(CH, 24, { col: "rgb(96,140,166)" }); gsap.set(FL, { opacity: 0.92 });
  tl.to(FL, { opacity: 0, duration: 2.0 }, T_LEE + 0.6); }   // the flood (as m1e) fades as the camera pulls out
// Cooke's boxes turn back north (no idle units)
Object.entries(RB).forEach(([id, p], i) => march(id, [p, [p[0] - 10, p[1] - 70], [p[0] - 30, p[1] - 160]], 0.6 + i * 0.2, 4.0, { trail: false, dustSize: 18, dustOp: 0.35 }));
hideU(Object.keys(RB), T_LEE + 0.4);   // gone before the wide shot (they would sit on each other at s 0.67)
// "Stuart rode ahead up the James River road, and reported to Lee at dawn": his box alone along the River Road to Richmond; the column follows
const dS0 = LX - 2 * GW, dS1 = 5120;
march("st", RSUB(dS0, dS1, 24), T_AHEAD + 0.05, T_LEE + 0.9 - T_AHEAD, { trail: false, dustSize: 26, dustOp: 0.35, n: 60 });
TRACE(LX, 5356, T_AHEAD + 0.1, T_LEE + 0.9, { op: 0.7 });
RIVER("james_w", "James", T_JAMES + 0.05, { near: [1000, 1470], side: "above" });
PULSE(LEE.firstElementChild, T_LEE + 1.0, 1.14);
const tC = T_AHEAD + 0.6, LC = 5040;
["c1", "c2", "c3", "gn", "c4"].forEach((id, i) => { const k = ORD2.indexOf(id), d0 = LX - k * GW, d1 = LC - [0, 1, 3, 4, 5][i] * 52;
  march(id, RSUB(d0, d1, 24), tC + i * 0.15, T_RULE - tC - 0.6, { trail: false, dustSize: 26, dustOp: 0.3, n: 60 }); });
// "More than a hundred miles, all the way around an army of a hundred thousand": the whole loop as a gold ink trace; the ledger (THE ARMIES out)
const GOLD = TRACE(0, RLEN, T_MILES + 0.05, T_MILES + 3.4, { col: "#e0b84a", w: 4.6, op: 0.95, until: T_RULE + 0.4 });
tl.fromTo(GOLD, { opacity: 0.95 }, { opacity: 0.6, duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_AROUND + 0.3);
["por", "s1", "s2", "s3", "s4", "wh"].forEach((id, i) => PULSE(BLK(id), T_AROUND + 0.4 + i * 0.07, 1.18));
BW.O.ledger.show(T_MILES - 0.05, { title: "THE RIDE AROUND McCLELLAN", sub: "12-15 June 1862 · about 1,200 riders" });
BW.rowParts("blue", [["More than 100 miles", T_MILES + 0.1]]);
BW.rowParts("red", [["Taken: ", T_165 - 0.1], ["165 prisoners", T_165 + 0.1], [", 260 horses and mules", T_260 + 0.1]]);
BW.rowParts("blue", [["Lost: ", T_ONE - 0.1], ["1 man killed", T_ONE + 0.1]]);
BW.O.ledger.hide(T_BROUGHT + 0.1);
// "And he brought Lee what he needed: Porter's flank was in the air": Lee's banner pulses; tag PORTER; the gold ring at the open end again
PULSE(LEE.firstElementChild, T_BROUGHT + 0.5, 1.14);
PULSE(BLK("por"), T_PORT + 0.2, 1.22);
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-46px;top:-46px;width:92px;height:92px;border-radius:50%;border:5px solid #e8c25a;box-shadow:0 0 18px 4px rgba(232,194,90,.55)"></div></div>`, 1008, 585, {});
gsap.set(RING, { autoAlpha: 0 });
tl.fromTo(RING.firstElementChild, { scale: 0.4 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_AIR + 0.05);
tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_AIR + 0.05);
tl.to(RING.firstElementChild, { scale: 1.25, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, T_AIR + 0.6);
tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_RULE + 0.6);
inkTrace([[1032, 742], [1025, 705], [1018, 660], [1012, 620], [1008, 590]], T_PORT + 0.1, T_RULE + 0.4, 3.0).setAttribute("stroke", "#bc2528");
// "Rule one: when the way back is closed, keep going": the method card (row 1 only, on its words: no empty slot), alone to the cut (m1g holds it ~2.5 s)
GG.METHOD = ["KEEP GOING", "MASS THE GUNS", "HOLD THE HILL"]; GG.METHOD_TITLE = "THE STUART METHOD";
const MC = GG.method(1, T_KEEP - 0.15, null, [T_KEEP + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
focus(RAT(dS1), 80, T_CLOSED + 0.1, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22], { show: true });
}
