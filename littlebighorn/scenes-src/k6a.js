// K6A (ch6-1), Battle 27 "After the Little Bighorn", CHAPTER 6 CAMP ROBINSON: 6 May 1877, Crazy Horse rides in to Camp Robinson at the head of a
// long column (~900 people by the Army's count, with their horses), the last big band of free Oglala; the left-hand handshake (as it was told).
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k6a hills ch6-1 ch6-1 --borrow
// Map `hills` (z9, 4.53 px/km). Camp Robinson 1434,1352, Red Cloud Agency 1445,1350. The Black Hills = BLUE hatching from frame 0 (taken by the
//   1877 act in k4d; it stays blue in every later hills scene), polygon BHP = k4d's. The column's road in from the north-west (Hat Creek side) is
//   schematic.
// FACTS (FACT_NOTES 141-142, FACTCHECK_A ch6-1): surrender 6 May 1877 at Camp Robinson / Red Cloud Agency; 889 (Army count) to 1,100+ followers
//   ("roughly nine hundred ... by the Army's count", as spoken); the left-hand quote "as it was told" (Lt. W. P. Clark's account; the script does
//   not name him: no tag). Crazy Horse = a name TAG on a red box only (no portrait, no banner: no photograph of him exists).
// Voice (voice silences, scene s): pauses 2.30-2.62, 7.00-7.64, 9.02-9.50, 11.56-11.94, 14.08-14.88, 19.52-20.00, 21.30-21.94, 24.78-25.48,
//   27.20-end 27.93.
// Beats: frame 0 the title card CHAPTER 6 / CAMP ROBINSON alone over the south of the hills map (to "Crazy Horse rode in"); "sixth of May":
//   plaque 6 MAY 1877; "Crazy Horse rode in": the long red column (many small marks + boxes, horse dust) comes down from the north-west, tag on
//   the lead box; "Camp Robinson": label, a blue box, gold ring; "about two miles long": caption; "nine hundred people": card ABOUT 900 PEOPLE;
//   "with their horses": horse marks along the column; "the last big band of free Oglala": the light on the column; "One army lieutenant":
//   a blue box rides out to meet the lead box (stops short); "offered his left hand": both pulse, a gold ring; "I shake with this hand": the
//   parchment quote card, the second sentence on "I want this peace".
{
const P = "ch6-1";
const T_6 = at(P, "sixth of May"), T_RODE = at(P, "Crazy Horse rode in"), T_CR = at(P, "Camp Robinson"), T_2MI = at(P, "about two miles long"),
  T_900 = at(P, "nine hundred people"), T_HORSES = at(P, "with their horses"), T_LAST = at(P, "the last big band"), T_LT = at(P, "One army lieutenant"),
  T_LEFT = at(P, "offered his left hand"), T_SHAKE = at(P, "I shake with this hand"), T_PEACE = at(P, "I want this peace");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const CRB = [1434, 1352];
const BHP = [[1220, 306], [1232, 319], [1248, 314], [1256, 324], [1269, 334], [1291, 344], [1306, 332], [1320, 330], [1335, 338], [1359, 349], [1381, 346], [1398, 345],
  [1416, 346], [1431, 351], [1449, 361], [1468, 360], [1485, 358], [1507, 358], [1514, 376], [1527, 389], [1539, 395], [1548, 407], [1549, 422], [1564, 434], [1568, 450],
  [1576, 465], [1586, 475], [1583, 902], [1575, 937], [1545, 958], [1514, 970], [1491, 992], [1473, 995], [1459, 1001], [1449, 1030], [1413, 1048], [1384, 1030],
  [1378, 1047], [1370, 1058], [1343, 1059], [1329, 1039], [1298, 1028], [1272, 1003], [1248, 976]];
camera([[0, 1260, 1130, 1.22], [T_RODE, 1250, 1135, 1.24, "sine.inOut"], [T_900, 1290, 1160, 1.36, "sine.inOut"], [T_LAST + 0.4, 1300, 1170, 1.4, "sine.inOut"],
  [T_LT + 0.2, 1380, 1260, 2.3, "power2.inOut"], [T_SHAKE, 1390, 1270, 2.4, "sine.inOut"], [END, 1385, 1265, 2.2, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// territory hatch (fix full r2, critic A 5: lines 5.6/13 px at full opacity + a 14 px band so a 720p crop samples locked red; fix full r1, critic A 8; the SAME helper in c3, k3c, k4a, k4b, k4c-free, k4d, k6a, p2): the kit's HATCH_LAYER in the locked side colour
//   (#bc2528 red / #2c57b7 blue), lines wide enough to read RED (not brown) over the green map, a side-colour band inside the edge and a thin gold boundary
//   line on the edge (proper polygons only: no clipping rectangles). TERR_T(polys, side, t, { out, fin, fout }) = in at t (t <= 0: up at frame 0), out at o.out.
const TERR = (polys, side) => { const col = side === "allies" ? "#2c57b7" : "#bc2528", d = HATCH_LAYER(polys, col, 5.6, 13, 1), sv = d.querySelector("svg"), NS = "http://www.w3.org/2000/svg", E = [];
  (Array.isArray(polys[0][0]) ? polys : [polys]).forEach((pl, i) => { const pts = pl.map((q) => q.join(",")).join(" "), id = `${sv.querySelector("pattern").id}c${i}`;
    const cp = document.createElementNS(NS, "clipPath"), cq = document.createElementNS(NS, "polygon"); cp.setAttribute("id", id); cq.setAttribute("points", pts); cp.appendChild(cq); sv.querySelector("defs").appendChild(cp);
    [[col, 14, 0.95, `url(#${id})`], ["#ecc762", 2.2, 0.95, null]].forEach(([c, w, op, clip]) => { const e = document.createElementNS(NS, "polygon"); e.setAttribute("points", pts);
      Object.entries({ fill: "none", stroke: c, "stroke-linejoin": "round", opacity: op, "stroke-width": w }).forEach(([k, v]) => e.setAttribute(k, v)); if (clip) e.setAttribute("clip-path", clip);
      e.dataset.w = w; sv.appendChild(e); E.push(e); }); });
  onCam((s) => E.forEach((e) => e.setAttribute("stroke-width", (e.dataset.w / s).toFixed(3)))); return d; };
const TERR_T = (polys, side, t, o = {}) => { const d = TERR(polys, side); if (t <= 0) gsap.set(d, { autoAlpha: 1 }); else tl.to(d, { autoAlpha: 1, duration: o.fin ?? 0.5, ease: "sine.inOut" }, t);
  if (o.out != null) tl.to(d, { autoAlpha: 0, duration: o.fout ?? 0.8, ease: "sine.inOut" }, o.out); return d; };
// the Black Hills: BLUE hatching from frame 0 (taken by the 1877 act; it stays)
TERR_T(BHP, "allies", 0);
// the chapter title card (alone from frame 0)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 6</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">CAMP ROBINSON</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: T_RODE - 0.15 });
BW.dateNow("1877");
BW.date("6 MAY 1877", T_6 + 0.05); SFX("tick", T_6 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// the road in from the north-west and helpers to walk along it
const ROAD = [[760, 820], [900, 930], [1040, 1040], [1180, 1150], [1300, 1250], [1380, 1318], [1404, 1336]];
const SEG = ROAD.slice(1).map((p, i) => Math.hypot(p[0] - ROAD[i][0], p[1] - ROAD[i][1])), LT = SEG.reduce((a, b) => a + b, 0);
const PT = (s) => { s = Math.max(0, Math.min(LT, s)); let i = 0; while (i < SEG.length - 1 && s > SEG[i]) { s -= SEG[i]; i++; } const a = ROAD[i], b = ROAD[i + 1], q = s / SEG[i]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; };
const SUB = (s0, s1, n = 8) => [...Array(n + 1)].map((_, k) => PT(s0 + (s1 - s0) * k / n));
const COLL = 380, D = LT - COLL, TM0 = T_RODE + 0.3, TMD = T_LT - 0.6 - TM0;   // the column (COLL map px) walks D along the road; the lead stops short of the post
// "Crazy Horse rode in to Camp Robinson at the head of a column": many small red marks + boxes (horse dust), the lead box tagged
for (let k = 0; k < 44; k++) { const h = (n) => { const v = Math.sin((k * 13 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const s0 = COLL - 30 - k * (COLL - 40) / 44, side = (h(1) - 0.5) * 12, pts = SUB(s0, s0 + D).map((p) => [p[0] + side * 0.6, p[1] - side * 0.8]);
  const el = GG.pin(`<div style="width:5px;height:5px;border-radius:50%;background:#bc2528;border:1px solid #f3e6c8;box-shadow:0 1px 2px rgba(0,0,0,.5)"></div>`, pts[0][0], pts[0][1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.95, duration: 0.3 }, T_RODE + 0.05 + 0.025 * k);
  tl.to(el, { keyframes: pts.slice(1).map((p) => ({ x: p[0] - pts[0][0], y: p[1] - pts[0][1], duration: TMD / 8, ease: "none" })) }, TM0); }
const CB = { chx: COLL - 6, c2: COLL - 150, c3: COLL - 300 };
Object.entries(CB).forEach(([id, s0], i) => { UNIT(id, "british", PT(s0), "cavalry", { ech: "", t: T_RODE + 0.05 + 0.2 * i, ...(id === "chx" ? { name: "CRAZY HORSE", nameAt: T_RODE + 0.1 } : {}) });
  march(id, SUB(s0, s0 + D), TM0, TMD, { trail: false, dustSize: 9, dustOp: 0.45 }); });
// "Camp Robinson": the post (a blue box), its label, a gold ring
UNIT("post", "allies", [1452, 1372], "infantry", { ech: "", t: T_CR + 0.05 });
PLACE_LABEL("Camp Robinson", CRB, T_CR + 0.1, { size: 26, dx: 90, dy: 30 });
RING(CRB, 20, T_CR + 0.15, T_2MI + 1.5);
BW.legend(T_CR + 0.8, END + 1, [{ name: "US Army", sub: "Camp Robinson", color: "#2c57b7" }, { name: "Oglala Lakota", sub: "Crazy Horse's band", color: "#bc2528" }]);
// "about two miles long": caption
B.caption("A COLUMN ABOUT TWO MILES LONG", T_2MI + 0.05, T_900 - 0.1);
// "roughly nine hundred people, by the Army's count": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:80px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 900 PEOPLE</div>`, "", 860, T_900 + 0.05, T_HORSES + 0.6);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_900 + 0.12); }
// "with their horses": horse marks beside the column (they walk with it)
for (let k = 0; k < 16; k++) { const s0 = COLL - 60 - k * 20, f = Math.min(1, (T_HORSES - TM0) / TMD), sNow = s0 + D * f, rest = (1 - f) * D;
  const pts = SUB(sNow, sNow + rest, 4).map((p) => [p[0] - 9, p[1] + 8]);
  const el = GG.pin(`<svg width="8" height="5" viewBox="-5 -3 10 6"><ellipse rx="4.4" ry="2.4" fill="#4a321c" stroke="#e6d7b0" stroke-width=".9"/></svg>`, pts[0][0], pts[0][1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.9, duration: 0.3 }, T_HORSES + 0.05 + 0.04 * k);
  tl.to(el, { keyframes: pts.slice(1).map((p) => ({ x: p[0] - pts[0][0], y: p[1] - pts[0][1], duration: Math.max(0.1, (TM0 + TMD - T_HORSES - 0.1) / 4), ease: "none" })) }, T_HORSES + 0.1); }
// "the last big band of free Oglala": the light on the column
focus(PT(COLL + D * 0.75 - 150), 170, T_LAST + 0.05, T_LT + 0.2);
// "One army lieutenant who met him": a blue box rides out from the post to meet the lead box (stops short); "offered his left hand": both pulse
const MEET = [1418, 1352];
march("post", [[1452, 1372], [1440, 1342]], T_LT + 0.2, 1.2, { trail: false, dustSize: 4, dustOp: 0.35 });
PULSE(BLK("chx"), T_LEFT + 0.1, 1.22); PULSE(BLK("post"), T_LEFT + 0.2, 1.22);
RING([1420, 1336], 16, T_LEFT + 0.15, T_SHAKE + 0.4);
// "I shake with this hand, because my heart is on this side. I want this peace to last forever.": the parchment quote card
{ const NOTE = scr0(`<div style="max-width:1300px;padding:22px 50px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1deg)">
    <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;line-height:1.25;color:#2a2014">&ldquo;I shake with this hand, because my heart is on this side.<span class="q2"> I want this peace to last forever.&rdquo;</span></div>
    <div style="font-family:Oswald;font-weight:700;font-size:20px;letter-spacing:.3em;color:#7a2f1c;margin-top:12px">CRAZY HORSE &middot; AS IT WAS TOLD &middot; MAY 1877</div></div>`,
    "left:0;right:0;top:150px;display:flex;justify-content:center;");
  const Q2 = NOTE.querySelector(".q2"); gsap.set(Q2, { opacity: 0 });
  tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_SHAKE - 0.05);
  tl.to(Q2, { opacity: 1, duration: 0.5 }, T_PEACE - 0.05); SFX("tick", T_SHAKE); }
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
