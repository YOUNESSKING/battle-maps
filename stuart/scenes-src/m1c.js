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
// M1C (m1-3, m1-4), Jeb Stuart #25, MOVE 1 THE RIDE: 13 June 1862 east past Hanover Court House; the charge near Old Church (Linney's Corner),
// Latané killed; Porter's flank "in the air"; the way back full of Union cavalry. Style W borrow look (LOCK v2 = r22), smoke preset "musket.day".
// Build (from stuart/): python3 kit/build_scene.py m1c ride m1-3 m1-4 --borrow
// Map `ride` (z12). Map px: Hanover CH 974,70; Haw's Shop 1178,425; Linney's Corner 1266,462 (the fight on the studley road ~1285,429); Old Church
//   1408,518; Porter's corps 1040,668 (north of the Chickahominy, Beaver Dam Creek front 1032,742 -> 1008,590). The column on ONE route (RIDE COMMON).
// FACTS (FACT_NOTES move 1): 13 Jun east: Hanover Court House (Union cavalry fell back) [V]; Linney's Corner near Old Church: Capt. William
//   Latané (9th Va) killed leading the charge, the only man killed [V]; Porter's flank "in the air" (Stuart's word) [V]; Lee's orders: return.
// Beats (m1-3 pauses 3.29-3.58, 6.80-7.40, 8.56-8.82, 11.78-12.32, 15.73-16.07, 19.57-20.04; m1-4 from 22.30: 24.22-24.70, 26.04-26.19, 28.33-28.72,
//   30.68-30.98, end 35.25):
//   frame 0 = m1b's end. "thirteenth": plaque 13 JUNE 1862; "turned east": the column along the Ashland - Hanover road (route trace); "Hanover Court
//   House": label + a red picket on the road; "pushed back": it falls back (fades); "Old Church": label; "a Union cavalry squadron": two red boxes
//   across the road; the lead two boxes deploy ~80 px short; carbine volley in the pause 11.8; "William Latané": tag; "led the charge": the charge
//   with dust, stops ~40 px short; "was killed": BW.hit on Latané's box; "the only man": caption 1 KILLED; "broke": the squadron routs east.
//   m1-4: "Stuart now had": the camera pulls back (Porter + Old Church in frame), the column re-forms at Old Church; "Porter's flank": tag PORTER +
//   a red ink trace up his front; "in the air": gold ring at the open north end + caption IN THE AIR; "Lee's orders": the note returns small, Lee's
//   banner pulses; "But the way back": a thin blue arrow back west (fades); "angry Union cavalry": three red cavalry boxes on that road.
//   Last frame = m1d frame 0 (camera 1215,615 x0.97; column lead at route 2010).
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
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
{
const P = "m1-3", Q = "m1-4";
const T_13 = at(P, "On the thirteenth"), T_EAST = at(P, "they turned east"), T_HAN = at(P, "Near Hanover Court House"), T_PUSH = at(P, "pushed back a Union picket"),
  T_OLD = at(P, "Near Old Church"), T_SQ = at(P, "a Union cavalry squadron"), T_ACROSS = at(P, "stood across the road"), T_LAT = at(P, "William Latané"),
  T_CHG = at(P, "led the charge"), T_KILL = at(P, "and was killed"), T_ONLY = at(P, "He was the only man"), T_BROKE = at(P, "The Union troopers broke");
const T_NOW = at(Q, "Stuart now had"), T_PORT = at(Q, "Porter's flank was open"), T_ANCH = at(Q, "not anchored"), T_AIR = at(Q, "in the air"),
  T_ORD = at(Q, "Lee's orders said"), T_BUT = at(Q, "But the way back"), T_CAV = at(Q, "angry Union cavalry");
const V1 = 11.8;   // voice pause 11.78-12.32 (after "stood across the road.")
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const C0 = [860, 470, 1.15], CF = [1290, 420, 1.7], CEND = [1215, 615, 0.97];   // C0 = m1b's last framing; CEND = m1d frame 0
const _CK = [[0, ...C0], [T_EAST, 870, 465, 1.15], [T_HAN + 0.6, 1010, 432, 1.25, "power2.inOut"], [T_PUSH + 0.6, 1030, 440, 1.27],
  [T_OLD + 0.6, 1170, 430, 1.4, "power2.inOut"], [T_SQ + 1.2, ...CF, "power2.inOut"], [T_BROKE + 1.0, 1296, 428, 1.72],
  [T_NOW + 2.0, 1200, 620, 0.95, "power2.inOut"], [END, ...CEND, "sine.inOut"]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (m1b's 12 JUNE at frame 0), THE ARMIES
BW.dateNow("12 JUNE 1862");
BW.date("13 JUNE 1862", T_13 + 0.05); SFX("tick", T_13 + 0.15);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 = m1b's end: the Union army, Lee's line + banner, the column on the Brook road below Ashland, the route trace behind it
REDARMY({ porter: true, porterAt: T_PORT + 0.05 });
Object.entries(BLUE0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const LEE0 = BANNER("lee", "Robert E. Lee", "sc", "bl1", 0, { side: "west", until: T_EAST + 1.5 });   // off frame from here; back on "Lee's orders"
const LEE = BANNER("lee", "Robert E. Lee", "sc", "bl1", T_ORD + 0.05, { side: "west" });
const L0 = 790, L1 = 1180, L2 = 1500, L3 = 1745;
COL.forEach((id) => UNIT(id, "allies", CPOS(L0, id), CTYPE(id), { ech: "", name: id === "c1" ? "LATANÉ" : undefined, nameAt: T_LAT + 0.05 }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "sw", until: T_NOW + 0.3 });   // re-staked "up" when the column turns east (m1d keeps "up")
const STU2 = BANNER("stuart", "Jeb Stuart", "sc", "st", T_NOW + 0.6, { side: "up" });
TRACE(L0 - 5 * GAP - 290, L0, 0, 0);
// "they turned east, behind the Union army": along the Ashland - Hanover road; "Near Hanover Court House": label, a red picket on the road south
CMARCH(COL, L0, L1, T_EAST + 0.1, T_PUSH - T_EAST - 0.6);
TRACE(L0, L1, T_EAST + 0.3, T_PUSH);
PLACE_LABEL("Hanover Court House", [974, 70], T_HAN + 0.05, { dx: 120, dy: 4, size: 26 });
UNIT("pk", "british", [992, 168], "cavalry", { ech: "", t: T_HAN + 0.2 });
// "they pushed back a Union picket": it falls back down the road (fades); the column follows
march("pk", [[992, 168], [998, 205], [1009, 252], [1026, 300], [1044, 346]], T_PUSH + 0.1, 2.4, { trail: false, dustSize: 20, dustOp: 0.45 });
tl.to(B.units.pk.el, { autoAlpha: 0, duration: 0.6 }, T_PUSH + 2.2);
CMARCH(COL, L1, L2, T_PUSH + 0.5, T_OLD - T_PUSH - 0.5);
TRACE(L1, L2, T_PUSH + 0.6, T_OLD);
// "Near Old Church": label; "a Union cavalry squadron stood across the road" (near Linney's Corner, short of Old Church)
PLACE_LABEL("Old Church", [1408, 518], T_OLD + 0.05, { dx: 0, dy: 30, size: 26 });
CMARCH(COL, L2, L3, T_OLD + 0.05, T_SQ + 1.0 - T_OLD);
TRACE(L2, L3 - 40, T_OLD + 0.2, T_SQ + 1.1);
const RS = { r1: [1306, 424], r2: [1314, 474] };
Object.entries(RS).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_SQ + 0.1 + i * 0.12 }));
// the lead two boxes deploy abreast ~80 px short (marches end >= 0.3 s before the volley); Stuart's box steps aside north
const D = { c1: [1250, 466], c2: [1242, 412] }, tD = T_SQ + 1.1;
march("c1", [CPOS(L3, "c1"), [1238, 440], D.c1], tD, V1 - 0.35 - tD, { trail: false, dustSize: 20, dustOp: 0.45 });
march("c2", [CPOS(L3, "c2"), [1180, 425], [1215, 425], D.c2], tD, V1 - 0.35 - tD, { trail: false, dustSize: 20, dustOp: 0.45 });
march("st", [CPOS(L3, "st"), [1200, 372]], tD, 0.8, { trail: false, dustSize: 16, dustOp: 0.35 });
// carbine volley in the pause; the red squadron is shaken
VFRONT([D.c1, D.c2], [1310, 449], V1, { seed: 121, shake: ["r1", "r2"] });
BW.hit("r1", V1 + 0.35, { from: D.c2, at: RS.r1, loss: 0.06, marks: 1, until: T_BROKE + 1 });
BW.hit("r2", V1 + 0.45, { from: D.c1, at: RS.r2, loss: 0.06, marks: 1, until: T_BROKE + 1 });
// "Captain William Latané": the tag on the lead box; "led the charge into it": the charge (dust), it stops ~40 px short; "and was killed": the hit
tl.to(B.units.c1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_NOW + 0.2);   // the tag leaves with the fight
march("c1", [D.c1, [1263, 468]], T_CHG + 0.05, 0.9, { trail: false, dustSize: 26, dustOp: 0.6 });
march("c2", [D.c2, [1256, 418]], T_CHG + 0.15, 0.9, { trail: false, dustSize: 26, dustOp: 0.6 });
BW.hit("c1", T_KILL + 0.1, { from: RS.r2, at: [1263, 468], loss: 0.1, marks: 2, until: T_BROKE + 1.5 });
SFX("hit", T_KILL + 0.15);
// "He was the only man Stuart would lose on the whole ride": the card (lower third), Stuart's banner pulses
B.caption("1 KILLED", T_ONLY + 0.1, T_BROKE - 0.2);
PULSE(STU.firstElementChild, T_ONLY + 0.6, 1.12);
// "The Union troopers broke": the squadron routs east
BW.rout("r1", T_BROKE + 0.1, { dir: [0.9, 0.3], n: 4, seed: 131 });
BW.rout("r2", T_BROKE + 0.2, { dir: [0.8, 0.5], n: 4, seed: 132 });
// m1-4 "Stuart now had what he came for": the camera pulls back (Porter's corps and Old Church both in frame); the column re-forms at Old Church
const L4 = 2010, tR = T_NOW + 0.1;
march("c1", [[1263, 468], [1297, 451], [1308, 473], [1343, 517], [1370, 523], CPOS(L4, "c1")], tR, 2.4, { trail: false, dustSize: 22, dustOp: 0.45 });
march("c2", [[1256, 418], [1291, 440], [1305, 470], [1330, 510], CPOS(L4, "c2")], tR + 0.7, 2.0, { trail: false, dustSize: 22, dustOp: 0.45 });
march("st", [[1200, 372], [1226, 415], [1257, 419], [1285, 429], [1297, 451], [1312, 484], [1340, 515], CPOS(L4, "st")], tR + 0.4, 2.6, { trail: false, dustSize: 18, dustOp: 0.4 });
CMARCH(["c3", "gn", "c4"], L3, L4, tR + 0.9, 2.6);
TRACE(L3 - 40, L4, tR + 0.3, tR + 3.0);
// "Porter's flank was open": the tag on Porter's box (REDARMY), a red ink trace up his front to its open north end; "in the air": a gold ring there + caption
PULSE(BLK("por"), T_PORT + 0.3, 1.22);
inkTrace([[1032, 742], [1025, 705], [1018, 660], [1012, 620], [1008, 590]], T_ANCH, T_AIR + 2.4, 3.0).setAttribute("stroke", "#bc2528");
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-46px;top:-46px;width:92px;height:92px;border-radius:50%;border:5px solid #e8c25a;box-shadow:0 0 18px 4px rgba(232,194,90,.55)"></div></div>`, 1008, 585, {});
gsap.set(RING, { autoAlpha: 0 });
tl.fromTo(RING.firstElementChild, { scale: 0.4 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_AIR + 0.05);
tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_AIR + 0.05);
tl.to(RING.firstElementChild, { scale: 1.25, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, T_AIR + 0.6);
tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_AIR + 3.0);
B.caption("IN THE AIR", T_AIR + 0.1, T_ORD - 0.15);
// "Lee's orders said to come back": the note returns small, Lee's banner pulses
const NOTE = scr0(`<div style="padding:14px 34px 16px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 18px 36px rgba(0,0,0,.5);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.32em;color:#7a2f1c">LEE'S ORDERS</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:32px;color:#2a2014;margin-top:6px">do not unnecessarily risk the command</div></div>`,
  "left:0;right:0;top:150px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_ORD + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_BUT + 0.1); SFX("tick", T_ORD + 0.1);
PULSE(LEE.firstElementChild, T_ORD + 0.4, 1.12);
// "But the way back was now full of awake and angry Union cavalry": a thin blue arrow back west (it fades); red cavalry boxes drop on that road
arw({ pts: [CPOS(L4, "c4"), RAT(1650), RAT(1520), RAT(1400), RAT(1300)], side: "carth", t: T_BUT + 0.1, dur: 1.4, width: AW(0.96, 10) });
const RC = { rc1: RAT(1290), rc2: RAT(1390), rc3: RAT(1490) };
Object.entries(RC).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_CAV - 0.3 + i * 0.15 }));
Object.entries(RC).forEach(([id, p], i) => B.move(id, T_CAV + 0.6 + i * 0.2, 2.5, p[0] + 14, p[1] + 6));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.6, wind: [38, -18] }) });
}
