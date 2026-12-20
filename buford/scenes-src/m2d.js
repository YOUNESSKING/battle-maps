// M2D (m2-7), John Buford #28, MOVE 2 THE FORD: the cost (about 14 hours; Union about 900, Stuart about 500), "a draw at best", McClellan's
// verdict ("it made the Federal cavalry"), Rule two (method card row 2 HIT THEM IN CAMP). Style W borrow look (LOCK v2 = r22), content only.
// No fire (no smoke preset; BW.gl not called).
// Build (from buford/): python3 kit/build_scene.py m2d brandy m2-7 m2-7 --borrow
// Map `brandy` (z13). Map px: Fleetwood 1365,729; Beverly's Ford 1603,491; the Kelly's Ford road (baked `kelly`); St. James Church 1465,649.
// FACTS (FACT_NOTES move 2): ~14 hours; Union ~900 (866-907), Confederates ~500 (433-523) -> "about"; Stuart's adjutant H. B. McClellan: "it made
//   the Federal Cavalry" [SOLID]; first time the Union cavalry rode into Stuart's camps and fought him all day. The card header names only what is
//   spoken ("STUART'S ADJUTANT"; McClellan's name is not spoken). Late afternoon light (as m2c ends).
// Beats (spoken words, scene s; voice pauses 3.88-4.12, 5.58-6.19, 6.80-7.04, 8.21-8.77, 12.95-13.58, 17.62-17.83, 18.58-19.28, 19.98-20.45, end 23.80):
//   frame 0 = m2c's end (wide: Buford's boxes back over Beverly's Ford, Gregg's down the Kelly's Ford road, Stuart's boxes on Fleetwood Hill, the
//   gold ring). "fourteen hours": the ledger BRANDY STATION (THE ARMIES out), "Union lost / about 900" and "Stuart lost / about 500" on their
//   words; "a draw at best": both sides' boxes pulse; the ledger leaves before "But". "Stuart's own adjutant": parchment card header STUART'S ADJUTANT;
//   "made the Federal cavalry": the quote IT MADE THE FEDERAL CAVALRY. "For the first time": THE ARMIES back; "ridden into Stuart's camps": a blue
//   ink trace of the morning's route over the ford into the camps; "all day, toe to toe": the blue and red boxes pulse in turn. "Rule two": method
//   card 2 (row 1 COUNT, DON'T GUESS lit, slot 2 a placeholder), HIT THEM IN CAMP on "hit him first"; the blue boxes pulse.
{
const P = "m2-7";
const T_14 = at(P, "fourteen hours"), T_UL = at(P, "the Union lost"), T_900 = at(P, "about nine hundred"), T_ST = at(P, "Stuart about"), T_500 = at(P, "five hundred"),
  T_DRAW = at(P, "a draw at best"), T_BUT = at(P, "But Stuart's own"), T_MADE = at(P, "made the Federal cavalry"), T_FIRST = at(P, "For the first time"),
  T_RIDDEN = at(P, "ridden into Stuart's camps"), T_TOE = at(P, "toe to toe"), T_RULE = at(P, "Rule two"), T_HIT = at(P, "hit him first");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03 });
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280);
LIGHT("afternoon", 0.05, 0.1, 0.35);   // start value = m2c's end
LIGHT("dusk", T_14 + 0.5, 6.0, 0.3);   // the day ends ("after about fourteen hours")
const C0 = [1600, 700, 1.25];
camera([[0, ...C0], [T_BUT, 1580, 690, 1.3, "sine.inOut"], [T_FIRST + 0.3, 1540, 640, 1.45, "power2.inOut"], [T_RULE, 1535, 636, 1.46], [END, 1520, 650, 1.42, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const GRING = (p, t, until, r = 46) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  if (t <= 0.05) gsap.set(el, { autoAlpha: 1 }); else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// plaque: m2c's "Afternoon" on screen at frame 0
BW.time(0, { header: "9 JUNE 1863", label: "Afternoon" });
{ const p = BW.O.root.querySelector(".pdate") || BW.O.root.querySelector(".plaque"); if (p) { tl.getTweensOf(p).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(p, { autoAlpha: 1, y: 0 }); } }
// THE ARMIES: out for the ledger, back between the note card and the method card
BW.legend(T_FIRST + 0.2, T_RULE - 0.3, [{ name: "Union", sub: "Pleasonton's cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2c's end
const RD = { cJ: [1318, 655], pk: [1300, 722], hq: [1372, 700], cH: [1380, 640], cL: [1430, 612], rl1: [1322, 574], rl2: [1390, 562] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
UNIT("a1", "british", [1482, 630], "artillery", { ech: "" }); UNIT("a2", "british", [1548, 572], "artillery", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "gb", "hq", 0, { side: "up" });
const BL = { dv: [1650, 462, "cavalry"], b3: [1668, 520, "cavalry"], bi: [1735, 500, "infantry"], bu: [1705, 445, "cavalry"] };
Object.entries(BL).forEach(([id, [x, y, ty]]) => UNIT(id, "allies", [x, y], ty, { ech: id === "bu" ? "" : "X" }));
BANNER("buford", "John Buford", "us", "bu", 0, { side: "ne" });
BANNER("pleasonton", "Alfred Pleasonton", "us", "bi", 0, { side: "se" });
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();
const CUM = KR.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - KR[i - 1][0], p[1] - KR[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < KR.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [KR[i - 1][0] + (KR[i][0] - KR[i - 1][0]) * k, KR[i - 1][1] + (KR[i][1] - KR[i - 1][1]) * k]; } return KR[KR.length - 1].slice(); };
const DOF = (p) => { let b = 0, bd = 1e9; KR.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return CUM[b]; };
const DH = DOF([1430, 760]), GAP = 62;
const COL = { g1: 0, g2: 1, gi: 2 };
Object.entries(COL).forEach(([id, k]) => { UNIT(id, "allies", PT(DH - k * GAP - 200), id === "gi" ? "infantry" : "cavalry", { ech: "X" });
  march(id, [PT(DH - k * GAP - 200), PT(DH - k * GAP - 280)], 0.1 + k * 0.1, 3.0, { trail: false, dustSize: 16, dustOp: 0.35 }); });   // still riding back (not idle)
["dv", "b3", "bi", "bu"].forEach((id, i) => march(id, [BL[id].slice(0, 2), [BL[id][0] + 14, BL[id][1]]], 0.2 + i * 0.15, 2.4, { trail: false, dustSize: 14, dustOp: 0.3 }));   // settling on the far bank (not idle)
GRING([1360, 690], 0, T_14 + 1.0, 82);
// "After about fourteen hours, the Union lost about nine hundred men, Stuart about five hundred": the ledger, each part on its words
BW.O.ledger.show(T_14 + 0.05, { title: "BRANDY STATION", sub: "9 June 1863 · about 14 hours" });
BW.rowParts("blue", [["Union lost ", T_UL + 0.05], ["about 900", T_900 + 0.2]]);
BW.rowParts("red", [["Stuart lost ", T_ST + 0.05], ["about 500", T_500 + 0.1]]);
BW.O.ledger.hide(T_BUT - 0.15);
// "On paper, it was a draw at best": both sides' boxes pulse
["dv", "b3", "bi", "cJ", "hq", "rl1"].forEach((id, i) => PULSE(BLK(id), T_DRAW + 0.1 + i * 0.06, 1.15));
// "But Stuart's own adjutant later wrote that this battle made the Federal cavalry": the parchment card, the quote on its words
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">STUART'S ADJUTANT</div>
  <div class="q" style="font-family:Georgia,serif;font-style:italic;font-size:50px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;It made the Federal cavalry&rdquo;</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_BUT + 0.6);
{ const q = NOTE.querySelector(".q"); gsap.set(q, { autoAlpha: 0 }); tl.to(q, { autoAlpha: 1, duration: 0.4 }, T_MADE + 0.05); }
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_RIDDEN + 0.2); SFX("tick", T_BUT + 0.7); SFX("tick", T_MADE + 0.1);
// "For the first time, they had ridden into Stuart's camps": a blue ink trace of the morning's route over the ford into the camps
inkTrace([[1650, 462], [1622, 482], [1603, 491], [1560, 515], [1533, 545], [1492, 560], [1445, 572]], T_RIDDEN + 0.1, T_RULE + 0.4, 5.0).setAttribute("stroke", "#2c57b7");
// "and fought him all day, toe to toe": the blue and red boxes pulse in turn
["dv", "b3", "bi"].forEach((id, i) => PULSE(BLK(id), T_TOE - 0.6 + i * 0.07, 1.18));
["cL", "rl2", "rl1", "cH"].forEach((id, i) => PULSE(BLK(id), T_TOE + 0.2 + i * 0.07, 1.18));
// "Rule two: if the enemy is about to strike, hit him first, in his own camp": method card 2 (row 1 lit, slot 2 a placeholder until its words)
GG.METHOD = ["COUNT, DON'T GUESS", "HIT THEM IN CAMP", "TRADE GROUND FOR TIME"]; GG.METHOD_TITLE = "THE BUFORD METHOD";
const MC = GG.method(2, T_RULE + 0.05, END + 1, [T_RULE + 0.3, T_HIT + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
{ const R2 = MC.querySelectorAll(".row.lit")[1], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">2</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R2.offsetLeft}px;top:${R2.offsetTop}px`;
  R2.parentNode.insertBefore(PH, R2); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_HIT + 0.05); }
SFX("tick", T_RULE + 0.1); SFX("tick", T_HIT + 0.1);
["dv", "b3", "bi"].forEach((id, i) => PULSE(BLK(id), T_HIT + 0.5 + i * 0.08, 1.2));
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
