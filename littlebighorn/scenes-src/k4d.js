// K4D (ch4-7), Battle 27 "After the Little Bighorn", CHAPTER 4: the Act of 28 February 1877 takes the Black Hills (and ends the hunting rights in
// the unceded lands); on paper. The men who beat Custer have not signed; the Army comes in the dead of winter. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k4d hills ch4-7 ch4-7 --borrow
// Map `hills` (z9, 4.53 px/km). The ceded Black Hills polygon (scratch geo, LYT of the hills bake) = between the Belle Fourche (N) and the South Fork
//   of the Cheyenne (S), from 104.05W (x ~1220) to 103W (x ~1586), river lines from kit/data/river_lines.json (as c3 on plains). The unceded hunting
//   grounds on this map = west of 104.05W (x < 1222), north of the North Platte (LOW, schematic). Camp Robinson 1434,1352.
// FACTS (FACT_NOTES 95): Act of 28 Feb 1877 (19 Stat. 254) ratified the agreement, took the Black Hills ("more than seven million acres", as
//   spoken) and ended hunting rights in the unceded territory. Eight months after Little Bighorn (June 1876 -> Feb 1877). The winter campaign
//   (Miles from the Tongue, Crook/Mackenzie from the south) = ch5; here only blue columns from the south, no names.
// Voice (scene s; pauses 0.77-1.46, 3.05-3.27, 4.58-5.02, 9.29-9.71, 11.59-12.00, 14.97-15.48, 19.47-19.67, 24.15-24.70, 25.36-25.95, 27.24-27.46,
//   30.02-30.49, 32.21-32.47, 33.54-35.11).
// Beats: frame 0 the Black Hills in red hatching (Lakota land by the 1868 treaty, as k4a/c3); "twenty-eighth of February": plaque 28 FEBRUARY
//   1877; "an act": wax seal ACT OF CONGRESS 1877; "took the Black Hills": the hatching turns BLUE (FORM 1, slow; it stays), label; "seven
//   million acres": card; "the hunting grounds the treaty had left open": the camera widens west, a red wash over them that fades away;
//   "Eight months after": caption EIGHT MONTHS; "the land the Lakota had fought for": the light on the hills; "on paper": a parchment sheen
//   over the blue hills, caption ON PAPER; "But out on the plains, the men who beat Custer": red boxes in the north-west; "had not signed
//   anything": they pulse; "the Army was coming for them": blue columns from the south with thin arrows; "dead of winter": they press on.
{
const P = "ch4-7";
const T_MAT = at(P, "It didn't matter"), T_28 = at(P, "twenty-eighth of February"), T_ACT = at(P, "an act"), T_TOOK = at(P, "took the Black Hills"),
  T_BH = at(P, "Black Hills"), T_7M = at(P, "more than seven million acres"), T_HUNT = at(P, "the hunting grounds"), T_OPEN = at(P, "left open"),
  T_8M = at(P, "Eight months after"), T_LAND = at(P, "the land the Lakota"), T_PAP1 = at(P, "on paper, to"), T_PAP2 = at(P, "On paper."),
  T_BUT = at(P, "But out on the plains"), T_MEN = at(P, "the men who beat Custer"), T_SIGN = at(P, "had not signed anything"),
  T_ARMY = at(P, "the Army was coming"), T_WINT = at(P, "dead of winter");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const BHC = [1400, 680];
const BHP = [[1220, 306], [1232, 319], [1248, 314], [1256, 324], [1269, 334], [1291, 344], [1306, 332], [1320, 330], [1335, 338], [1359, 349], [1381, 346], [1398, 345],
  [1416, 346], [1431, 351], [1449, 361], [1468, 360], [1485, 358], [1507, 358], [1514, 376], [1527, 389], [1539, 395], [1548, 407], [1549, 422], [1564, 434], [1568, 450],
  [1576, 465], [1586, 475], [1583, 902], [1575, 937], [1545, 958], [1514, 970], [1491, 992], [1473, 995], [1459, 1001], [1449, 1030], [1413, 1048], [1384, 1030],
  [1378, 1047], [1370, 1058], [1343, 1059], [1329, 1039], [1298, 1028], [1272, 1003], [1248, 976]];
// the 1868 unceded hunting grounds as a proper polygon (fix full r1, critic A 8: no clipping rectangle): north of the North Platte, east of the Bighorn
//   summits, up to the Yellowstone, west of the reservation's 104.05 W line (river courses from kit/data/river_lines.json; LOW, schematic)
const UNC_LL = [[42.85, -106.32], [42.86, -105.99], [42.84, -105.8], [42.85, -105.59], [42.83, -105.44], [42.7, -105.39], [42.64, -105.24], [42.6, -105.06], [42.48, -104.98],
  [42.39, -104.91], [42.33, -104.83], [42.25, -104.69], [42.21, -104.54], [42.13, -104.38], [42.05, -104.2], [41.99, -104.05], [47.72, -104.05], [47.52, -104.27], [47.36, -104.39],
  [47.26, -104.6], [47.1, -104.73], [46.92, -104.88], [46.85, -105.14], [46.78, -105.42], [46.63, -105.56], [46.48, -105.77], [46.34, -105.97], [46.29, -106.22], [46.27, -106.48],
  [46.26, -106.76], [46.31, -107.0], [46.32, -107.22], [46.17, -107.45], [45.75, -107.62], [45.3, -107.92], [45.0, -107.85], [44.7, -107.5], [44.38, -107.2], [44.0, -107.0],
  [43.6, -106.85], [43.2, -106.6]];
const UNC = LLYT(UNC_LL);
camera([[0, 1400, 690, 1.28], [T_ACT, 1400, 690, 1.32, "sine.inOut"], [T_HUNT - 0.2, 1400, 690, 1.3, "sine.inOut"], [T_HUNT + 1.4, 1060, 740, 0.86, "power2.inOut"],
  [T_8M + 0.4, 1080, 740, 0.86, "sine.inOut"], [T_LAND, 1390, 690, 1.3, "power2.inOut"], [T_BUT, 1395, 690, 1.34, "sine.inOut"], [T_MEN + 0.3, 960, 660, 0.86, "power2.inOut"],
  [T_ARMY + 0.6, 1020, 780, 0.76, "power2.inOut"], [END, 1030, 790, 0.76, "sine.inOut"]]);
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
BW.dateNow("1876");
BW.date("28 FEBRUARY 1877", T_28 + 0.1); SFX("tick", T_28 + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the Black Hills: red hatching from frame 0; "took the Black Hills": it turns blue (FORM 1, slow) and stays
const HR = TERR_T(BHP, "british", 0, { out: T_TOOK + 0.2, fout: 1.8 });
const HB = TERR_T(BHP, "allies", T_TOOK, { fin: 1.8 });
SFX("hit", T_TOOK + 0.1);
PLACE_LABEL("Black Hills", BHC, T_BH + 0.05, { size: 32, dy: -14 });
// "Congress passed an act": the wax seal
SEAL("1877", "ACT OF CONGRESS", "left:1250px;top:250px;", T_ACT + 0.02, T_7M - 0.3);
// "more than seven million acres": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">MORE THAN 7,000,000 ACRES</div>`, "", 860, T_7M + 0.05, T_HUNT - 0.1);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "along with the hunting grounds the treaty had left open": the camera widens west; a red wash over them, then it fades away
TERR_T(UNC, "british", T_HUNT + 0.05, { fin: 0.6, out: T_OPEN + 0.4, fout: 1.6 });
// "Eight months after one of the greatest Native victories of the Plains wars": the caption
B.caption("EIGHT MONTHS", T_8M + 0.05, T_LAND - 0.2);
// "the land the Lakota had fought for belonged, on paper, to the United States": the light on the hills; a parchment sheen over them; ON PAPER
focus(BHC, 150, T_LAND + 0.1, T_BUT + 0.2);
{ const SH = GG.pin(`<svg width="420" height="800" viewBox="1190 300 420 800" style="display:block;overflow:visible"><polygon points="${BHP.map((q) => q.join(",")).join(" ")}" fill="#efe2bf"/></svg>`, 1400, 700, {});
  gsap.set(SH, { autoAlpha: 0 }); tl.to(SH, { autoAlpha: 0.17, duration: 0.8 }, T_PAP1 + 0.05); tl.to(SH, { autoAlpha: 0, duration: 0.8 }, T_BUT + 0.3); }
B.caption("ON PAPER", T_PAP2 + 0.02, T_BUT + 0.4);
// "But out on the plains, the men who beat Custer had not signed anything": red boxes in the north-west (the Powder River country)
const RW = { r1: [520, 420], r2: [700, 330], r3: [760, 540], r4: [520, 640], r5: [900, 440] };
Object.entries(RW).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_MEN + 0.05 + i * 0.1 }));
Object.keys(RW).forEach((id, i) => PULSE(BLK(id), T_SIGN + 0.1 + i * 0.07, 1.2));
BW.legend(T_MEN + 0.6, END + 1, [{ name: "US Army", sub: "the winter columns", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the men who beat Custer", color: "#bc2528" }]);
// "And the Army was coming for them, in the dead of winter": blue columns from the south, thin arrows toward the north-west
const BL = { b1: [1180, 1500], b2: [1260, 1540], b3: [1340, 1500] }, BL1 = { b1: [980, 1180], b2: [1060, 1220], b3: [1140, 1180] };
Object.entries(BL).forEach(([id, p], i) => { UNIT(id, "allies", p, i === 1 ? "infantry" : "cavalry", { ech: "", t: T_ARMY + 0.05 + i * 0.1 });
  march(id, [p, BL1[id]], T_ARMY + 0.3 + i * 0.1, 2.8, { trail: false, dustSize: 16, dustOp: 0.4 }); });
arw({ pts: [[940, 1120], [860, 960], [780, 800]], side: "carth", t: T_WINT - 0.4, dur: 1.4, width: AW(1.1, 9) });
SFX("whoosh", T_ARMY + 0.3);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34], { show: true });
}
