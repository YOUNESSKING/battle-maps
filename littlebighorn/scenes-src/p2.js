// P2 (p-2, p-3), Battle 27 "After the Little Bighorn", THE ACCOUNT (the payoff; the film's LAST scene): the 1980 award ($17.1M + 5% a year since
// 1877 = about $105M), the Lakota refusal ("the Black Hills are not for sale"), the trust fund ($1.3B in 2011, well over a billion now), Mount
// Rushmore, the recap, the final question (E.final) and a clean map for the end screen after the last word. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire, no smoke preset.
// Build (from littlebighorn/): python3 kit/build_scene.py p2 hills p-2 p-3 --borrow
// Map `hills` (z9, 4.53 px/km). The Black Hills polygon = k4d's BHP (ceded by the 1877 act: BLUE hatching from frame 0, it stays blue, as k4d
//   left it). Map px (kit/PLACES.md): Mount Rushmore 1437,745; French Creek gold 1384,803; Pine Ridge (43.03N 102.55W), Rosebud (43.24N 100.86W),
//   Cheyenne River (44.95N 101.25W) = today's Lakota reservations (LYT; red boxes, no flag; schematic).
// FACTS (OWNER_DECISIONS 2, FACT_NOTES part2 M): US v. Sioux Nation (1980): value in 1877 $17.1M + 5% simple interest since 1877 = about $105M;
//   the Lakota refused the money ("the Black Hills are not for sale"); the 2011 quote of an Oglala leader (the card = the spoken words, unnamed as
//   spoken); the trust fund passed $1.3B in 2011 (PBS NewsHour, 24 Aug 2011); no current balance published (narration: "well over a billion":
//   no card number for today). Mount Rushmore = a label only (no faces). Plaque: 1980 -> 1877 (spoken) -> 1980 -> 2011 (spoken) -> 2026 ("now").
// E.final: the script's question ("What would you have done with that money? Tell us in the comments.") on the locked engage.final card (no
//   numbered move cards, no 1-2-3: unspoken); TELL US IN THE COMMENTS on "Tell us"; the next-film line on "how Custer got to that ridge"; no corner
//   subscribe here (not spoken in this paragraph; the ask is in ch8-1). The card + dim leave ~0.3 s after the last word: clean map to the end.
// Voice (scene s; pauses 6.27-6.69, 9.34-9.75, 12.49-13.18, 14.89-15.45, 17.01-17.37, 18.71-18.98, 22.51-23.18, 26.44-26.92, 27.84-28.16, 30.43-31.03,
//   31.71-31.98, 34.91-35.44, 37.24-37.97 | p-3 37.93: 40.24-40.71, 42.95-43.56, 48.09-48.63, 51.42-51.83, 54.07-54.40, 56.56-57.21, 59.07-59.48,
//   62.76-63.07, 67.32-67.91, 70.06-70.54, 72.42-72.87, 74.15-74.70, 76.76-77.36, 78.76-79.15, 80.29-80.75, 84.05-84.38, last word ~86.24, end 87.77).
// Beats: frame 0 the Black Hills wide in BLUE hatching (since ch4), plaque 1980; "Black Hills": label; "eighteen seventy-seven": plaque 1877, the
//   ledger THE BLACK HILLS AWARD / 1980, rows on "seventeen point one million" ($17,100,000 in 1877), "five percent" (+ 5% a year since 1877),
//   "hundred and five million" (about $105,000,000 in all); "ordered to pay": plaque 1980, wax seal ORDERED TO PAY; "And the Lakota": red boxes on
//   today's reservations + THE ARMIES; "refused": stamp REFUSED; "selling the Black Hills": the hatching pulses; "the broken treaty": a gold line
//   round the hills; "two thousand and eleven": plaque 2011 + the parchment quote; "not for sale": wax seal NOT FOR SALE. p-3 evening light;
//   "federal trust account": caption; "one point three billion": card $1,300,000,000 IN 2011; "it is now": plaque 2026, caption WELL OVER A
//   BILLION; "spent a cent": caption NOT ONE CENT SPENT; "French Creek": carved name + gold glint; "Mount Rushmore": label; "the hills the treaty
//   promised": the hatching pulses; "The Lakota won": the camera rises slowly; "lost the Black Hills": pulse; "never agreed": the red boxes pulse;
//   "turned down the money": they pulse; THE ARMIES out; "What would you have done": E.final; clean map after the last word.
{
const P = "p-2", Q = "p-3";
const _p = [at(P, "value of the Black Hills"), at(P, "eighteen seventy-seven"), at(P, "seventeen point one million"), at(P, "five percent"), at(P, "a hundred and five million"),
  at(P, "ordered to pay"), at(P, "And the Lakota"), at(P, "refused"), at(P, "selling the Black Hills"), at(P, "the broken treaty"), at(P, "As one Oglala leader"),
  at(P, "two thousand and eleven"), at(P, "we accept the money"), at(P, "Their answer"), at(P, "not for sale"), at(Q, "federal trust account"), at(Q, "earning interest"),
  at(Q, "one point three billion"), at(Q, "has not published"), at(Q, "it is now worth"), at(Q, "well over a billion"), at(Q, "spent a cent"), at(Q, "French Creek"),
  at(Q, "found gold"), at(Q, "Mount Rushmore"), at(Q, "the hills the treaty promised"), at(Q, "The Lakota won the battle"), at(Q, "They lost the Black Hills"),
  at(Q, "They never agreed"), at(Q, "And in nineteen eighty"), at(Q, "turned down the money"), at(Q, "What would you have done"), at(Q, "Tell us in the comments"),
  at(Q, "how Custer got to that ridge"), at(Q, "right here")];   // (the phrases, checked to exist)
// fix full r1 (critic B 1 + 8): every cue on the MEASURED word start (faster-whisper small.en on voice_owner.wav, scene s); the at() estimate ran
//   1-2.7 s ahead in p-3's long sentences
const T_BH = 0.9, T_1877 = 2.4, T_17 = 4.0, T_5 = 6.84, T_105 = 10.0, T_ORD = 13.92, T_LAK = 15.4, T_REF = 16.06, T_SELL = 19.32, T_BROKE = 21.0,
  T_OGL = 23.1, T_2011 = 25.02, T_WEACC = 26.78, T_ANS = 31.0, T_NFS = 36.3;
const T_TRUST = 39.22, T_INT = 41.22, T_13 = 45.78, T_NOTPUB = 49.36, T_NOW = 54.62, T_WELL = 55.18, T_CENT = 58.18, T_FC = 60.08, T_GOLD = 61.72,
  T_RUSH = 64.8, T_PROM = 65.82, T_WON = 67.88, T_LOST = 70.46, T_NEVER = 72.76, T_1980 = 74.78, T_TURN = 75.88, T_WHAT = 77.28, T_TELL = 79.14,
  T_CUST = 81.56, T_HERE = 85.66;
const T_LASTW = 86.24;   // the last word ends (voice silence); the card leaves just after it
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const BHC = [1400, 680];
const BHP = [[1220, 306], [1232, 319], [1248, 314], [1256, 324], [1269, 334], [1291, 344], [1306, 332], [1320, 330], [1335, 338], [1359, 349], [1381, 346], [1398, 345],
  [1416, 346], [1431, 351], [1449, 361], [1468, 360], [1485, 358], [1507, 358], [1514, 376], [1527, 389], [1539, 395], [1548, 407], [1549, 422], [1564, 434], [1568, 450],
  [1576, 465], [1586, 475], [1583, 902], [1575, 937], [1545, 958], [1514, 970], [1491, 992], [1473, 995], [1459, 1001], [1449, 1030], [1413, 1048], [1384, 1030],
  [1378, 1047], [1370, 1058], [1343, 1059], [1329, 1039], [1298, 1028], [1272, 1003], [1248, 976]];
const CLP = (p) => [Math.max(120, Math.min(2760, p[0])), Math.max(90, Math.min(1530, p[1]))];
const RES = { pr: CLP([1760, 1200]), rb: CLP([2250, 1190]), cr: CLP([2080, 430]) };   // schematic: Pine Ridge (round Wounded Knee), Rosebud, Cheyenne River
// fix full r3 (critic A 4): a slow continuous push (linear keys) through the ledger (T_1877-T_ORD) and through p-2/p-3 (T_2011-T_FC): no static stretch
camera([[0, 1400, 700, 1.3], [T_1877, 1395, 700, 1.36, "sine.inOut"], [T_ORD, 1405, 712, 1.46, "none"], [T_LAK + 0.2, 1880, 820, 0.95, "power2.inOut"],
  [T_SELL, 1600, 800, 1.05, "sine.inOut"], [T_2011 + 0.3, 1450, 720, 1.25, "power2.inOut"], [T_TRUST, 1438, 736, 1.41, "none"], [T_FC - 0.4, 1420, 760, 1.6, "none"],
  [T_RUSH + 0.6, 1420, 770, 2.0, "power2.inOut"], [T_WON - 0.1, 1415, 765, 1.95, "sine.inOut"], [T_LOST + 0.4, 1405, 700, 1.32, "power2.inOut"], [T_TURN, 1440, 740, 1.2, "sine.inOut"], [T_WHAT, 1560, 820, 1.0, "power1.inOut"], [END, 1580, 830, 0.95, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const SEAL = (year, txt, css, t, until) => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${year}</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc;white-space:nowrap">${txt}</div></div>`, css);
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); K.shake(t + 0.32, 3, 0.25); return el; };
const CARD = (txt, t, until, fs = 76) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:${fs}px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 850, t, until);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("tick", t + 0.05); return C; };
const PLQ = BW.dateNow("1980");
BW.date("1877", T_1877 + 0.1); SFX("tick", T_1877 + 0.2);
BW.date("1980", T_ORD + 0.05);
BW.date("2011", T_2011 + 0.1); SFX("tick", T_2011 + 0.2);
BW.date("2026", T_NOW + 0.05); SFX("tick", T_NOW + 0.15);
BW.date("1980", T_1980 + 0.15); SFX("tick", T_1980 + 0.25);
tl.to(PLQ, { autoAlpha: 0, duration: 0.5 }, T_WHAT - 0.3);
// ---------------------------------------------------------------------------------------------------------------------------------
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
// frame 0: the Black Hills in BLUE hatching (taken by the 1877 act, ch4); it stays blue
const HB = TERR_T(BHP, "allies", 0);
const HPULSE = (t) => tl.fromTo(HB, { autoAlpha: 1 }, { autoAlpha: 0.45, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t);
PLACE_LABEL("Black Hills", BHC, T_BH + 0.4, { size: 32, dy: -14 });
// "in eighteen seventy-seven at seventeen point one million dollars, plus five percent ... about a hundred and five million dollars in all": the ledger
BW.O.ledger.show(T_1877 + 0.1, { title: "THE BLACK HILLS AWARD", sub: "1980" });
BW.rowParts("blue", [["value in 1877: $17,100,000", T_17 + 0.05]]);
BW.rowParts("blue", [["+ 5% a year since 1877", T_5 + 0.05]]);
BW.rowParts("blue", [["about $105,000,000 in all", T_105 + 0.05]]);
BW.O.ledger.hide(T_ORD + 0.1);
SEAL("1980", "ORDERED TO PAY", "left:1250px;top:240px;", T_ORD + 0.3, T_REF - 0.2);
// "And the Lakota refused.": red boxes on today's reservations; the stamp
Object.entries(RES).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_LAK + 0.05 + i * 0.12 }));
B.move("pr", T_LAK + 0.6, 3.0, RES.pr[0] + 6, RES.pr[1] - 4); B.move("rb", T_LAK + 0.7, 3.0, RES.rb[0] - 6, RES.rb[1] - 3); B.move("cr", T_LAK + 0.8, 3.0, RES.cr[0] - 5, RES.cr[1] + 5);
BW.legend(T_LAK + 0.5, T_OGL - 0.2, [{ name: "United States", sub: "holds the Black Hills", color: "#2c57b7" }, { name: "Lakota", sub: "the claim", color: "#bc2528" }]);
SEAL("1980", "REFUSED", "left:300px;top:300px;", T_REF + 0.02, T_BROKE + 1.0);
Object.keys(RES).forEach((id, i) => PULSE(BLK(id), T_REF + 0.3 + i * 0.07, 1.25));
// "would mean selling the Black Hills, and making the broken treaty legal": the hatching pulses; a gold line round the hills
HPULSE(T_SELL + 0.1);
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", "M" + BHP.map((q) => q.join(" ")).join(" L") + " Z");
  Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linejoin": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.85))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.2 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.95, duration: 0.2 }, T_BROKE); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "sine.inOut" }, T_BROKE);
  tl.to(G, { opacity: 0, duration: 0.8 }, T_OGL + 0.6); }
// "As one Oglala leader put it in two thousand and eleven: we accept the money, then we don't have the treaty obligations.": the parchment quote
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.1deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">AN OGLALA LEADER &middot; 2011</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px">&ldquo;We accept the money, then we don't have the treaty obligations.&rdquo;</div></div>`,
  "left:0;right:0;top:760px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_WEACC - 0.1);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_ANS + 0.2); SFX("tick", T_WEACC);
// "the Black Hills are not for sale": the wax seal (their own words)
SEAL("1980", "THE BLACK HILLS ARE NOT FOR SALE", "left:0;right:0;top:330px;display:flex;justify-content:center;", T_NFS + 0.02, T_INT);
// ---------------------------------------------------------------------------------------------------------------------------------
// p-3: evening light
LIGHT("dusk", T_TRUST - 0.5, 8.0);
B.caption("A FEDERAL TRUST ACCOUNT", T_TRUST + 0.02, T_13 - 0.2);
CARD("$1,300,000,000 IN 2011", T_13 + 0.05, T_NOW - 0.15);
B.caption("NOW: WELL OVER A BILLION", T_WELL + 0.05, T_CENT - 0.1);
B.caption("NOT ONE CENT SPENT", T_CENT + 0.05, T_FC - 0.2);
// "Not far from French Creek, where Custer's miners found gold": carved name + a gold glint
RIVER("french_creek_h", "French Creek", T_FC + 0.05, { near: [1470, 832], side: "below", size: 34 });
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", 1384); c.setAttribute("cy", 803); c.setAttribute("r", 6);
  Object.entries({ fill: "#ffd76a", opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v)); c.style.filter = "drop-shadow(0 0 6px rgba(255,214,110,1))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.3 }, T_GOLD); tl.fromTo(c, { attr: { r: 4 } }, { attr: { r: 9 }, duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_GOLD);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.6 }, T_PROM); SFX("tick", T_GOLD + 0.05); }
// "the four presidents carved into Mount Rushmore": the label (no faces on the map)
PLACE_LABEL("Mount Rushmore", [1437, 745], T_RUSH + 0.05, { size: 30, dy: -40 });
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", 1437); c.setAttribute("cy", 745); c.setAttribute("r", 9);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v)); OVL.appendChild(c); onCam((s) => c.setAttribute("stroke-width", (3 / s).toFixed(3)));
  tl.to(c, { attr: { opacity: 0.95 }, duration: 0.4 }, T_RUSH + 0.05); tl.to(c, { attr: { opacity: 0 }, duration: 0.6 }, T_WON); }
// "in the hills the treaty promised": the hatching pulses; the reservation boxes step out before the recap (critic B 1: no stray edge boxes)
HPULSE(T_PROM + 0.1);
hideU(Object.keys(RES), T_OGL - 0.4);   // fix full r3 (critic A 4): they step out as the camera pushes back onto the hills (no stray corner box)
// the recap, ONE visual beat per line, each on its word (one big card at a time):
// "The Lakota won the battle at the Little Bighorn.": a ghost of the cold open's red stamp
{ const ST = scr0(`<div style="font-family:Oswald;font-weight:700;font-size:70px;letter-spacing:.16em;color:#b3221c;border:6px solid #b3221c;padding:2px 28px;transform:rotate(-7deg);background:rgba(240,228,200,.14);text-shadow:0 0 1px #b3221c;white-space:nowrap">THEY WON THE BATTLE &middot; 1876</div>`,
    "left:0;right:0;top:330px;display:flex;justify-content:center;");
  tl.fromTo(ST, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 0.92, scale: 1, duration: 0.3, ease: "power4.in", immediateRender: false }, T_WON + 0.4);
  tl.to(ST, { autoAlpha: 0, duration: 0.4 }, T_LOST - 0.1); SFX("hit", T_WON + 0.7); }
// "They lost the Black Hills within a year.": the blue hatch flashes, a gold line runs round the hills, the 1877 act's seal
HPULSE(T_LOST + 0.1);
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", "M" + BHP.map((q) => q.join(" ")).join(" L") + " Z");
  Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linejoin": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.85))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.2 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.95, duration: 0.2 }, T_LOST + 0.2); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "sine.inOut" }, T_LOST + 0.2);
  tl.to(G, { opacity: 0, duration: 0.8 }, T_NEVER + 0.4); }
SEAL("1877", "ACT OF CONGRESS", "left:1250px;top:250px;", T_LOST + 0.9, T_NEVER - 0.15);
// "They never agreed to sell them,": the NOT FOR SALE seal
SEAL("1868", "NOT FOR SALE", "left:0;right:0;top:300px;display:flex;justify-content:center;", T_NEVER + 0.25, T_TURN - 0.2);
// "and in nineteen eighty, they turned down the money.": plaque 1980 (above), the $ card
CARD("$105,000,000 &middot; TURNED DOWN", T_TURN + 0.1, T_WHAT - 0.25, 70);
// "What would you have done with that money? Tell us in the comments.": the locked engage.final card (no numbered cards); the next-film line;
// the card + dim leave just after the last word: a clean map for the end screen
BW.O.engage.final({ moves: [], tShow: T_WHAT, q: "WHAT WOULD YOU HAVE DONE WITH THAT MONEY?", ask: "\u00a0", tAsk: T_TELL, sub: "TELL US IN THE COMMENTS",
  extra: "NEXT: HOW CUSTER GOT TO THAT RIDGE", tExtra: T_CUST - 0.1, until: T_LASTW + 0.3 });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL);
  Object.assign(EF.querySelector(".tt").style, { fontSize: "66px", whiteSpace: "normal", overflow: "visible" });
  const ex = EF.querySelector(".ex"); if (ex) Object.assign(ex.style, { fontSize: "36px", letterSpacing: ".12em", color: "#f4eedd", marginTop: "18px" }); }
SFX("hit", T_WHAT + 0.05); SFX("tick", T_TELL + 0.05);
if (GD.var.audit) LABEL_AUDIT([3, 8, 13, 18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68, 73, 78, 83, 87], { show: true });
}
