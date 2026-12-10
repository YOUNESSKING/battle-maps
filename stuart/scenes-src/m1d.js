// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-custer-ref/m3c.js.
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
// M1D (m1-5), Jeb Stuart #25, MOVE 1 THE RIDE: Stuart keeps going east from Old Church (13 June 1862): Garlick's Landing, Tunstall's Station (the
// train, the bridge), the night ride south. Style W borrow look (LOCK v2 = r22), smoke preset "musket.day" (the carbine ripple at the train).
// Build (from stuart/): python3 kit/build_scene.py m1d ride m1-5 m1-5 --borrow
// Map `ride` (z12). Map px: Old Church 1408,518; Garlick's Landing 1691,561 (on the Pamunkey, LOW 800 m); Tunstall's Station ~1797,766 on the
//   Richmond & York River RR (baked "ryr"; LOW 1000 m); Black Creek crosses the RR there; Talleysville 1833,959 (no label: not spoken).
// FACTS (FACT_NOTES move 1): at Old Church Stuart chose to go on [V]; Garlick's Landing: transports / schooners and wagons burned [V]; Tunstall's
//   Station: fired into a train, burned the Black Creek bridge [V]; night 13-14 Jun to Talleysville and on [V].
// Beats (pauses 2.55-3.05, 8.09-8.73, 9.18-9.48, 13.84-14.22, 18.84-18.90, 20.98-21.50, end 23.95):
//   frame 0 = m1c's end. "did not turn back": the red cavalry on the way back pulses + Stuart's banner; "Instead": a thin blue arrow east; "kept
//   going east": the column rides east (route trace), the red cavalry trails behind. "burned supply ships and wagons": a red ship + wagon mark at
//   the landing, the lead box rides at them, fire; "Garlick's Landing": label; "Pamunkey": carved river name. "Tunstall's Station": the column to
//   the station, label; "McClellan's own railroad": the RR traced red; "passing train": a red supply mark runs east along the RR, a short carbine
//   ripple at 20.98 (the pause after "bridge."), hit; "burned a bridge": the bridge east of the station burns. "That night": night light (start value: LIVING afternoon);
//   "rode south": the column down the New Kent road through Talleysville + a thin blue arrow. Last frame = m1e frame 0 (camera 1880,905 x1.3;
//   lead at route 2760, order c1 c2 st c3 gn c4).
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
const P = "m1-5";
const T_BUT = at(P, "But at Old Church"), T_NOT = at(P, "did not turn back"), T_INST = at(P, "Instead"), T_EAST = at(P, "kept going east"),
  T_DEEP = at(P, "deeper behind the Union army"), T_NOB = at(P, "nobody would expect"), T_FIRST = at(P, "First, his men"), T_BURN = at(P, "burned supply ships"),
  T_GAR = at(P, "Garlick's Landing"), T_PAM = at(P, "on the Pamunkey"), T_TUN = at(P, "Then at Tunstall's Station"), T_RR = at(P, "McClellan's own railroad"),
  T_TRAIN = at(P, "fired into a passing train"), T_BRIDGE = at(P, "burned a bridge"), T_NIGHT = at(P, "That night"), T_SOUTH = at(P, "they rode south"),
  T_ALL = at(P, "all night long");
const V1 = 20.98;   // critic B r1: the pause after "bridge." (20.98-21.50): one shot + a short ripple (18.85 sat on the word "train")
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
// critic A/B r1: the night dim tweens the filter of #pins / #overlay; with no start value GSAP began it at brightness(0) (units snapped black 1.6 s)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T_NIGHT + 0.05, 2.0, 0.7);
const C0 = [1215, 615, 0.97], CEND = [1880, 905, 1.3];   // C0 = m1c's last framing; CEND = m1e frame 0
const _CK = [[0, ...C0], [T_INST, 1225, 612, 0.98], [T_NOB + 0.6, 1520, 600, 1.2, "power2.inOut"], [T_FIRST + 0.2, 1560, 600, 1.25],
  [T_BURN + 0.8, 1665, 585, 1.6, "power2.inOut"], [T_PAM + 0.8, 1672, 590, 1.62], [T_RR + 0.4, 1765, 745, 1.65, "power2.inOut"], [T_NIGHT, 1772, 750, 1.66],
  [END, ...CEND, "sine.inOut"]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("13 JUNE 1862");
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 = m1c's end: the Union army, Lee's line + banner, the column at Old Church, the route trace, the red cavalry on the way back
REDARMY();
Object.entries(BLUE0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const LEE = BANNER("lee", "Robert E. Lee", "sc", "bl1", 0, { side: "west" });
const L0 = 2010, L1 = 2260, L2 = 2470, L3 = 2760;
COL.forEach((id) => UNIT(id, "allies", CPOS(L0, id), CTYPE(id), { ech: "" }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "up" });
TRACE(L0 - 5 * GAP - 1500, L0, 0, 0);
const RC = { rc1: RAT(1290), rc2: RAT(1390), rc3: RAT(1490) };
Object.entries(RC).forEach(([id, p]) => UNIT(id, "british", [p[0] + 14, p[1] + 6], "cavalry", { ech: "" }));
// "Stuart did not turn back": the red cavalry on the way back pulses, Stuart's banner pulses; "Instead, he kept going east": a thin blue arrow east
Object.keys(RC).forEach((id, i) => PULSE(BLK(id), T_NOT + 0.1 + i * 0.08, 1.18));
PULSE(STU.firstElementChild, T_NOT + 0.5, 1.12);
arw({ pts: [RAT(L0 + 20), RAT(2150), RAT(2280), RAT(2400)], side: "carth", t: T_INST + 0.05, dur: 1.4, width: AW(1.0, 10) });
CMARCH(COL, L0, L1, T_EAST + 0.05, T_FIRST - T_EAST - 0.2);
TRACE(L0, L1, T_EAST + 0.2, T_FIRST);
Object.keys(RC).forEach((id, i) => march(id, [[RC[id][0] + 14, RC[id][1] + 6], [RC[id][0] + 40, RC[id][1] + 14]], T_DEEP + i * 0.2, 2.5, { trail: false, dustSize: 18, dustOp: 0.35 }));
// "First, his men burned supply ships and wagons at Garlick's Landing on the Pamunkey": red marks there, the lead box rides at them, they burn
UNIT("ship", "british", [1724, 536], "ship", { ech: "", box: true, t: T_FIRST + 0.2 });
UNIT("wg", "british", [1688, 572], "supply", { ech: "", t: T_FIRST + 0.35 });
const C1G = CPOS(L1, "c1");
march("c1", [C1G, [1650, 596], [1660, 590]], T_BURN - 0.1, 0.8, { trail: false, dustSize: 20, dustOp: 0.5 });
[["ship", [1724, 536]], ["wg", [1688, 572]]].forEach(([id, p], i) => { const tb = T_BURN + 0.8 + i * 0.25;
  fireGlowS(p[0], p[1] - 6, 22, tb, END + 1); bonfire(p[0] + 8, p[1] - 10, tb + 0.1, END + 1, 12);
  tl.to(B.units[id].el, { opacity: 0.35, duration: 1.2 }, tb + 0.6); });
SFX("hit", T_BURN + 0.85);
march("c1", [[1660, 590], [1650, 596], C1G], T_GAR + 0.3, 0.9, { trail: false, dustSize: 18, dustOp: 0.4 });
PLACE_LABEL("Garlick's Landing", [1700, 560], T_GAR + 0.05, { dx: 0, dy: -56, size: 26 });
RIVER("pamunkey", "Pamunkey", T_PAM + 0.05, { near: [1610, 455], side: "above" });
// "Then at Tunstall's Station, on McClellan's own railroad": the column to the station; label; the railroad lights up red
CMARCH(COL, L1, L2, T_TUN + 0.05, 2.6);
TRACE(L1, L2, T_TUN + 0.2, T_TUN + 2.7);
PLACE_LABEL("Tunstall's Station", [1797, 766], T_TUN + 0.6, { dx: 70, dy: 34, size: 26 });
const RYR = GD.bake.rails.find((r) => r.id === "ryr").path;
const RS = RYR.filter((q) => q[0] > 1540 && q[0] < 2160);
inkTrace(RS.filter((q, i) => i % 3 === 0), T_RR + 0.05, T_TRAIN + 0.6, 3.0).setAttribute("stroke", "#bc2528");
// the two lead boxes deploy beside the line (marches end >= 0.3 s before the shots)
const DC1 = CPOS(L2, "c1"), DC2 = [1728, 752];
march("c2", [CPOS(L2, "c2"), [1712, 706], DC2], T_TUN + 2.8, V1 - 0.35 - (T_TUN + 2.8), { trail: false, dustSize: 18, dustOp: 0.4 });
// "they fired into a passing train": a red supply mark runs east along the railroad; a short carbine ripple at it; it runs on east, damaged
const NEARI = (p) => RS.reduce((b, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(RS[b][0] - p[0], RS[b][1] - p[1]) ? i : b), 0);
const iS = NEARI([1754, 770]);
UNIT("tr", "british", RS[0], "supply", { ech: "", t: T_RR - 0.4 });
march("tr", RS.slice(0, iS + 1), T_RR - 0.2, V1 - (T_RR - 0.2), { trail: false, dustSize: 18, dustOp: 0.35, n: 30 });
march("tr", RS.slice(iS, Math.max(iS + 2, NEARI([1786, 766]))), V1 + 0.05, 1.6, { trail: false, dustSize: 18, dustOp: 0.35, n: 30 });   // it stops short of the burning bridge (the volley now follows "burned a bridge")
tl.to(B.units.tr.el, { autoAlpha: 0, duration: 0.6 }, V1 + 2.4);
BW.musketVolley([[DC2[0] - 18, DC2[1] + 14], [DC2[0] + 10, DC2[1] + 16], [DC1[0] - 14, DC1[1] + 14], [DC1[0] + 16, DC1[1] + 12]], V1, 0.22, 11, { seed: 151, shake: ["tr"] });
BW.hit("tr", V1 + 0.3, { from: DC1, at: RS[iS], loss: 0.06, marks: 1, until: V1 + 2.4 });
// "and burned a bridge": the railroad bridge over Black Creek, east of the station, burns
fireGlowS(1810, 760, 26, T_BRIDGE + 0.1, END + 1); bonfire(1812, 756, T_BRIDGE + 0.2, END + 1, 14);
SFX("hit", T_BRIDGE + 0.2);
// "That night, they rode south, all night long": night; the column down the New Kent road through Talleysville (c2 slots in behind the lead)
const ORD2 = ["c1", "c2", "st", "c3", "gn", "c4"];   // the column order from here (m1e)
const OPOS = (lead, id) => RAT(lead - ORD2.indexOf(id) * GAP);
const tS = T_NIGHT + 0.2, dS = END - 0.3 - tS;
march("c1", RSUB(L2, L3), tS, dS, { trail: false, dustSize: 22, dustOp: 0.4, n: 40 });
march("c2", [DC2, [1760, 760], ...RSUB(L2 + 10, L3 - GAP)], tS + 0.6, dS - 0.6, { trail: false, dustSize: 22, dustOp: 0.4, n: 40 });
["st", "c3", "gn", "c4"].forEach((id) => march(id, RSUB(L2 - COL.indexOf(id) * GAP, L3 - ORD2.indexOf(id) * GAP), tS + 0.1, dS - 0.1, { trail: false, dustSize: 22, dustOp: 0.4, n: 40 }));
TRACE(L2, L3, tS + 0.3, END - 0.2);
arw({ pts: [RAT(L2 + 30), RAT(2620), RAT(2740), RAT(2840)], side: "carth", t: T_SOUTH + 0.05, dur: 1.4, width: AW(1.4, 10) });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.65, wind: [38, -18] }) });
}
