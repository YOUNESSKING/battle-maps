// M1E (m1-6, m1-7), Jeb Stuart #25, MOVE 1 THE RIDE: dawn 14 June 1862 at the flooded Chickahominy (Forge Bridge gone, Cooke behind); "What would
// you do?" (E.decide); Stuart built the bridge (Burke), crossed, burned it; Cooke reached the river too late. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire (no smoke preset; BW.gl not called). Build (from stuart/): python3 kit/build_scene.py m1e ride m1-6 m1-7 --borrow
// Map `ride` (z12). Map px: Talleysville 1833,959; the courthouse road crosses the Chickahominy at the Forge site 1942,1279 -> 1933,1334
//   (Forge Bridge 1940,1310); Providence Forge 1924,1261. Weather (FACT): the river in flood (drawn as wide pale water + shimmer), no rain.
// FACTS (FACT_NOTES move 1): 14 Jun: the Chickahominy in flood; Forge Bridge rebuilt by Lt. Redmond Burke's party from the old bridge's timbers +
//   warehouse lumber in ~3 h; all across ~1 PM, the bridge burned behind [V/H]; pursuer Brig. Gen. Philip St. George Cooke = Stuart's
//   father-in-law, never caught him [V]. Cooke has no portrait: a name TAG on the lead red box.
// Beats (m1-6 pauses 3.23-3.73, 5.41-5.91, 7.27-7.56, 10.92-11.47, 18.15-18.70, end 20.85; m1-7 from 21.45: 22.83-23.31, 26.59-26.79, 32.12-32.51,
//   36.03-36.43, 38.59-38.88, 40.01-40.56, 41.99-42.21, end 44.46):
//   frame 0 = m1d's end (night). "Now stop": the column rides on to the river; "put yourself in Stuart's place": his banner pulses; "the morning of
//   the fourteenth": dawn + plaque 14 JUNE 1862; "in flood": the river widens + shimmers; "the bridge is gone": the broken piers + the light;
//   "Union cavalry is on your trail": three red cavalry boxes at Talleysville following. "Do you swim": the decision card on the dimmed map (A),
//   "or do you stop" (B), "Tell us" (comments line + ticks); under it the column closes up on the bank, a thin arrow across, the piers glow.
//   m1-7 "Stuart built the bridge": the card returns, B lights; "Redmond Burke": tag; "found the wreck": piers pulse; "three hours ... timbers":
//   the timber bridge drawn plank by plank; "The guns went over": the boxes cross one by one (gun 5th, the rear guard last); "burned it": fire;
//   "When the Union cavalry reached": the red boxes halt at the north bank; "Cooke": tag COOKE; "never caught him": it pulses.
//   Last frame = m1f frame 0 (camera 1930,1300 x1.9; the column south of the river, lead at route 3610, spacing 42, order c1 c2 st c3 gn c4).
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
const P = "m1-6", Q = "m1-7";
const T_STOP = at(P, "Now stop for a moment"), T_PUT = at(P, "put yourself in Stuart's place"), T_MORN = at(P, "It is the morning"), T_14 = at(P, "the fourteenth"),
  T_FLOOD = at(P, "The river is in flood"), T_GONE = at(P, "the bridge is gone"), T_TRAIL = at(P, "Union cavalry is on your trail"), T_DO = at(P, "Do you swim"),
  T_LEAVE = at(P, "leave the guns behind"), T_B = at(P, "or do you stop"), T_ENEMY = at(P, "with the enemy coming"), T_TELL = at(P, "Tell us in the comments");
const T_BUILT = at(Q, "Stuart built the bridge"), T_BURKE = at(Q, "Redmond Burke"), T_WRECK = at(Q, "found the wreck"), T_3H = at(Q, "in about three hours"),
  T_TIMB = at(Q, "with its timbers"), T_GUNS = at(Q, "The guns went over"), T_BURN = at(Q, "burned it behind them"), T_REACH = at(Q, "When the Union cavalry reached"),
  T_GONE2 = at(Q, "Stuart was gone"), T_COOKE = at(Q, "Philip St. George Cooke"), T_FIL = at(Q, "his own father-in-law"), T_NEVER = at(Q, "never caught him");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });
LIGHT("morning", T_MORN + 0.1, 3.0, 0.4);
const C0 = [1880, 905, 1.3], CEND = [1930, 1300, 1.9];   // C0 = m1d's last framing; CEND = m1f frame 0
camera([[0, ...C0], [T_MORN - 0.2, 1930, 1060, 1.4, "sine.inOut"], [T_FLOOD + 0.6, 1925, 1230, 1.6, "power2.inOut"], [T_TRAIL - 0.2, 1920, 1220, 1.6],
  [T_TRAIL + 1.3, 1915, 1150, 1.4, "power2.inOut"], [T_DO, 1918, 1160, 1.42], [T_TELL + 1.0, 1932, 1250, 1.75, "sine.inOut"], [T_BUILT + 0.2, 1934, 1258, 1.78],
  [T_BURKE + 0.6, 1935, 1285, 2.0, "power2.inOut"], [T_GUNS + 2.0, 1934, 1300, 2.0], [T_REACH + 0.4, 1935, 1285, 1.95, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("13 JUNE 1862");
BW.date("14 JUNE 1862", T_14 + 0.05); SFX("tick", T_14 + 0.15);
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Cooke's cavalry", color: "#bc2528" }];
BW.legend(0, T_DO - 0.5, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_BUILT + 2.2, END + 1, ARMIES);
// frame 0 = m1d's end (night): the column on the New Kent road past Talleysville (order c1 c2 st c3 gn c4), the route trace behind it
const ORD2 = ["c1", "c2", "st", "c3", "gn", "c4"], OPOS = (lead, id, g = GAP) => RAT(lead - ORD2.indexOf(id) * g);
const OMARCH = (ids, a, b, t, dur, o = {}) => ids.forEach((id) => { const k = ORD2.indexOf(id), g0 = o.g0 ?? GAP, g1 = o.g1 ?? GAP;
  march(id, RSUB(a - k * g0, b - k * g1), t + (o.stag || 0) * k, dur, { trail: false, dustSize: o.dustSize ?? 22, dustOp: o.dustOp ?? 0.45, n: o.n || 40 }); });
const L0 = 2760, L1 = 3240, LW = 3275, GW = 42, LX = 3610;
ORD2.forEach((id) => UNIT(id, "allies", OPOS(L0, id), CTYPE(id), { ech: "", name: id === "c1" ? "BURKE" : undefined, nameAt: T_BURKE + 0.05 }));
BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "up", until: T_PUT + 0.1 });   // as m1d ends; re-staked west for the run south (the column runs N-S)
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", T_PUT + 0.4, { side: "west" });
TRACE(L0 - 5 * GAP - 2400, L0, 0, 0);
// "Now stop for a moment": the column rides on to the Chickahominy at the Forge site (dawn on "the morning of the fourteenth"); Stuart's banner pulses
OMARCH(ORD2, L0, L1, 0.15, T_FLOOD - 0.3);
TRACE(L0, L1, 0.3, T_FLOOD);
PULSE(STU.firstElementChild, T_PUT + 0.8, 1.12);
// "The river is in flood": the Chickahominy widens (wide pale water over its bed, the baked bridge drowned) and shimmers
const CH = GD.rivers.chickahominy.filter((q) => q[0] > 1480 && q[0] < 2420);
const FL = riverLine(CH, 24, { col: "rgb(96,140,166)" }), FL2 = riverLine(CH, 14, { col: "rgb(150,186,204)" });
gsap.set([FL, FL2], { opacity: 0 });
tl.to(FL, { opacity: 0.92, duration: 1.4 }, T_FLOOD + 0.05); tl.to(FL2, { opacity: 0.35, duration: 1.4 }, T_FLOOD + 0.3);
tl.to(FL2, { opacity: 0.12, duration: 0.9, yoyo: true, repeat: Math.round((END - T_FLOOD - 2) / 0.9), ease: "sine.inOut" }, T_FLOOD + 1.8);
// "the bridge is gone": the broken piers of the old Forge Bridge, marked (dark stumps + a light ring)
const BN = [1942, 1279], BS = [1933, 1334], BP = (f) => [BN[0] + (BS[0] - BN[0]) * f, BN[1] + (BS[1] - BN[1]) * f];
const NSv = "http://www.w3.org/2000/svg", BRG = document.createElementNS(NSv, "g"); OVL.appendChild(BRG);
const PIERS = [0.12, 0.38, 0.62, 0.88].map((f) => { const [x, y] = BP(f), r = document.createElementNS(NSv, "rect");
  Object.entries({ x: x - 5, y: y - 3, width: 10, height: 6, rx: 1.5, fill: "#3b2a1a", stroke: "#1c140c", "stroke-width": 1, opacity: 0 }).forEach(([k, v]) => r.setAttribute(k, v)); BRG.appendChild(r); return r; });
tl.to(PIERS, { opacity: 1, duration: 0.4, stagger: 0.12 }, T_GONE + 0.05);
focus([1938, 1306], 60, T_GONE + 0.1, T_TRAIL + 0.3);
// "and Union cavalry is on your trail": red cavalry at Talleysville behind them, following the road (Cooke's pursuit)
const RP = { rp1: 2770, rp2: 2715, rp3: 2660 };
Object.entries(RP).forEach(([id, d], i) => UNIT(id, "british", RAT(d), "cavalry", { ech: "", t: T_TRAIL + 0.1 + i * 0.12, name: id === "rp1" ? "COOKE" : undefined, nameAt: T_COOKE + 0.05 }));
Object.entries(RP).forEach(([id, d]) => march(id, RSUB(d, d + 120), T_TRAIL + 0.8, 8.0, { trail: false, dustSize: 20, dustOp: 0.4 }));
// the column closes up on the north bank (under the card: not idle)
OMARCH(ORD2, L1, LW, T_DO + 0.6, 4.0, { g0: GAP, g1: GW });
// the decision card (silent overlay; the kit SFX here): A on "Do you swim", B on "or do you stop", the comments line + 3 ticks
BW.O.engage.decide({ sub: "THE CHICKAHOMINY · 14 JUNE 1862", a: "SWIM THE HORSES, LEAVE THE GUNS", b: "BUILD A BRIDGE", real: 1, t: T_DO - 0.25,
  tA: T_DO + 0.1, tB: T_B + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.7 });
const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DIM = [...BW.O.root.querySelectorAll(".dim")].pop();
SFX("hit", T_DO - 0.2); SFX("tick", T_DO + 0.15); SFX("tick", T_B + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
tl.set([DC, DIM], { autoAlpha: 0 }, T_BUILT - 0.06);
// under the card: A = a thin blue arrow straight across the flood; B = the pier line glows; the guns pulse on "leave the guns"
arw({ pts: [[1905, 1250], [1900, 1292], [1896, 1340]], side: "carth", t: T_DO + 0.3, dur: 0.9, width: AW(1.42, 10) });
PULSE(BLK("gn"), T_LEAVE + 0.1, 1.25);
tl.to(PIERS, { attr: { fill: "#e8c25a" }, duration: 0.3, yoyo: true, repeat: 3 }, T_B + 0.3);
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_ENEMY + 0.1 + i * 0.08, 1.18));
// m1-7 "Stuart built the bridge": the choice comes back for ~1.9 s and B lights (the kit's decide reveal; no comments line, no ticks)
BW.O.engage.decide({ sub: "THE CHICKAHOMINY · 14 JUNE 1862", a: "SWIM THE HORSES, LEAVE THE GUNS", b: "BUILD A BRIDGE", real: 1, t: T_BUILT - 0.05, instant: true,
  tReveal: T_BUILT + 0.25, until: T_BUILT + 1.9, dim: 0.45 });
{ const D2 = [...BW.O.root.querySelectorAll(".eng-dec")].pop(); tl.set(D2.querySelector(".cm"), { autoAlpha: 0 }, T_BUILT - 0.05); }
SFX("tick", T_BUILT + 0.3);
// "Redmond Burke": the tag on the lead box (BURKE); "found the wreck of an old one": the piers pulse; "in about three hours the men rebuilt it
// with its timbers and lumber": a timber bridge drawn plank by plank over the old piers
tl.to(PIERS, { attr: { fill: "#e8c25a" }, duration: 0.25, yoyo: true, repeat: 1 }, T_WRECK + 0.2);
const ux = BS[0] - BN[0], uy = BS[1] - BN[1], ul = Math.hypot(ux, uy), nx = -uy / ul, ny = ux / ul;
const STR = [-1, 1].map((s) => { const l = document.createElementNS(NSv, "line"); Object.entries({ x1: BN[0] + nx * 6 * s, y1: BN[1] + ny * 6 * s, x2: BN[0] + nx * 6 * s, y2: BN[1] + ny * 6 * s,
  stroke: "#4a3520", "stroke-width": 2.2, "stroke-linecap": "round", opacity: 0 }).forEach(([k, v]) => l.setAttribute(k, v)); BRG.appendChild(l); return l; });
STR.forEach((l, i) => { const s = i ? 1 : -1; tl.to(l, { opacity: 1, duration: 0.2 }, T_3H + 0.2); tl.to(l, { attr: { x2: BS[0] + nx * 6 * s, y2: BS[1] + ny * 6 * s }, duration: T_TIMB + 2.2 - T_3H, ease: "none" }, T_3H + 0.2); });
const PL = Array.from({ length: 11 }, (_, k) => { const [x, y] = BP(k / 10), l = document.createElementNS(NSv, "line");
  Object.entries({ x1: x - nx * 8, y1: y - ny * 8, x2: x + nx * 8, y2: y + ny * 8, stroke: "#8a6a42", "stroke-width": 3.4, "stroke-linecap": "butt", opacity: 0 }).forEach(([kk, v]) => l.setAttribute(kk, v));
  BRG.appendChild(l); tl.to(l, { opacity: 1, duration: 0.15 }, T_3H + 0.3 + k * (T_TIMB + 2.0 - T_3H) / 11); return l; });
[0, 1, 2].forEach((k) => SFX("tick", T_3H + 0.6 + k * 1.2));
tl.to(B.units.c1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_GUNS - 0.6);
// "The guns went over, and the last troopers burned it behind them": the boxes cross one by one (the guns 5th, the rear guard last); the bridge burns
const tX = T_TIMB + 2.3;
OMARCH(ORD2, LW, LX, tX, 2.6, { g0: GW, g1: GW, stag: 0.5, dustSize: 18, dustOp: 0.35 });
TRACE(L1, LX, tX, tX + 5.0);
const tF = Math.max(T_BURN + 0.4, tX + 2.5 + 2.3);
fireGlowS(1938, 1306, 30, tF, END + 1); bonfire(1937, 1300, tF + 0.1, END + 1, 14); bonfire(1940, 1318, tF + 0.3, END + 1, 11);
tl.to([...PL, ...STR], { attr: { stroke: "#2a1a10" }, opacity: 0.55, duration: 2.5 }, tF + 0.2);
SFX("hit", tF + 0.1);
// "When the Union cavalry reached the river, Stuart was gone": the red boxes come down to the north bank and halt; "Philip St. George Cooke": the tag
const RB = { rp1: [1944, 1238], rp2: [1898, 1226], rp3: [1990, 1222] };
Object.entries(RP).forEach(([id, d], i) => march(id, [...RSUB(d + 120, 3200, 20), RB[id]], tF - 1.4 + i * 0.25, T_REACH + 1.6 - (tF - 1.4), { trail: false, dustSize: 20, dustOp: 0.45 }));
PULSE(STU.firstElementChild, T_GONE2 + 0.1, 1.12);
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_FIL + 0.2 + i * 0.08, 1.15));
PULSE(BLK("rp1"), T_NEVER + 0.1, 1.25);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42], { show: true });
}
