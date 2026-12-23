// K4A (ch4-1), Battle 27 "After the Little Bighorn", CHAPTER 4 SELL OR STARVE: the Fort Laramie Treaty of 1868 and the Great Sioux Reservation
// (all of today's South Dakota west of the Missouri, the Black Hills inside). Style W borrow look (LOCK v2 = r22), content only. No gunfire, no
// unit boxes (no THE ARMIES).
// Build (from littlebighorn/): python3 kit/build_scene.py k4a plains ch4-1 ch4-1 --borrow
// Map `plains` (z7, 1.17 px/km). Reservation polygon (scratch geo, LYT of the plains bake): N edge 45.94N (today's ND-SD line) from 104.05W to
//   the Missouri, E edge = the Missouri (river_lines missouri_p) down to 43.0N, S edge 43.0N (Nebraska line) back to 104.05W: plains px x 1436..1937,
//   y 766..1142. Fort Laramie 42.21N 104.56W = 1390,1239. Black Hills ~1480,1010.
// FACTS (FACT_NOTES 89 + FACTCHECK_A ch4-1): Fort Laramie Treaty 1868, Art. II: the Great Sioux Reservation incl. the Black Hills "set apart for the
//   absolute and undisturbed use and occupation of the Indians herein named" (the card shows the spoken words); "all of what is now western South
//   Dakota" = all of SD west of the Missouri (OK). Art. XII = three-fourths (spoken in ch4-2, not shown here: only "one article").
// Voice (scene s; pauses 1.67-2.00, 3.67-4.24, 7.05-7.52, 11.07-11.53, 13.98-14.35, 15.73-16.18, 18.16-18.56, 22.77-23.35, 25.98-26.82):
//   "go back eight years" ~2.9 | "Fort Laramie Treaty" ~4.7 | "eighteen sixty-eight" ~6.2 | "promised the Lakota" ~8.9 | "Great Sioux Reservation"
//   ~10.3 | "western South Dakota" ~13.2 | "the Black Hills" ~15.4 | "set apart" ~16.5 | "for the absolute and undisturbed" ~18.8 | "one article"
//   ~23.6 | "hard to break" ~25.5.
// Beats: frame 0 the title card CHAPTER 4 / SELL OR STARVE alone over the plains (to the pause at 3.7); "Fort Laramie Treaty": the camera
//   drifts to Fort Laramie, its label + gold ring, wax seal TREATY OF FORT LARAMIE; "eighteen sixty-eight": plaque 1868; "Great Sioux
//   Reservation": red hatching over the reservation (FORM 1) + its label; "western South Dakota": an ink trace down the Missouri (its east
//   edge); "the Black Hills": label + the light; "set apart, in the treaty's words, for the absolute and undisturbed use": the parchment
//   note (the treaty's words); "one article made that promise hard to break": a gold line runs round the reservation's edge and holds.
{
const P = "ch4-1";
const T_BACK = at(P, "go back eight years"), T_FLT = at(P, "Fort Laramie Treaty"), T_TREATY = at(P, "Treaty of"), T_1868 = at(P, "eighteen sixty-eight"),
  T_PROM = at(P, "promised the Lakota"), T_GSR = at(P, "Great Sioux Reservation"), T_SD = at(P, "western South Dakota"), T_BH = at(P, "the Black Hills"),
  T_APART = at(P, "set apart"), T_ABS = at(P, "for the absolute"), T_ART = at(P, "one article"), T_HARD = at(P, "hard to break");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const FLR = [1390, 1239], BH = [1480, 1010];
const RES = [[1436, 766], [1759, 766], [1775, 793], [1767, 822], [1781, 855], [1773, 884], [1758, 915], [1747, 927], [1754, 956], [1780, 974], [1815, 985],
  [1836, 1003], [1843, 1003], [1863, 1029], [1854, 1058], [1870, 1085], [1898, 1110], [1922, 1131], [1937, 1142], [1436, 1142]];
camera([[0, 1560, 990, 1.35], [T_BACK, 1550, 1000, 1.38, "sine.inOut"], [T_FLT + 1.2, 1440, 1150, 1.85, "power2.inOut"], [T_PROM, 1450, 1140, 1.9, "sine.inOut"],
  [T_GSR + 0.8, 1680, 960, 1.55, "power2.inOut"], [T_BH - 0.3, 1660, 965, 1.58, "sine.inOut"], [T_APART + 0.6, 1560, 990, 1.9, "power2.inOut"],
  [T_ART, 1580, 985, 1.85, "sine.inOut"], [T_ART + 1.6, 1680, 960, 1.5, "power2.inOut"], [END, 1685, 958, 1.52, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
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
// the chapter title card (alone from frame 0)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 4</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">SELL OR STARVE</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 3.7 });
BW.dateNow("1876");
BW.date("1868", T_1868 + 0.05); SFX("tick", T_1868 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// "the Fort Laramie Treaty": the fort, its ring and label; the wax seal on "Treaty"
RING(FLR, 28, T_FLT + 0.05, T_GSR);
PLACE_LABEL("Fort Laramie", FLR, T_FLT + 0.1, { size: 28, dy: 34 });
SEAL("1868", "TREATY OF FORT LARAMIE", "left:1250px;top:240px;", T_TREATY + 0.05, T_GSR - 0.3);
// "a Great Sioux Reservation": the red hatching (Lakota land by the treaty) + its label; it stays
const HR = TERR_T(RES, "british", T_GSR + 0.05); SFX("tick", T_GSR + 0.1);
PLACE_LABEL("Great Sioux Reservation", [1700, 850], T_GSR + 0.2, { size: 30, dy: 0 });
// "all of what is now western South Dakota": an ink trace down the Missouri, the reservation's east edge
inkTrace(RES.slice(1, 19), T_SD + 0.05, T_BH + 1.2, 2.6);
// "including the Black Hills": label + the light
PLACE_LABEL("Black Hills", BH, T_BH + 0.1, { size: 28, dy: -14 });
focus(BH, 90, T_BH + 0.15, T_ABS + 2.2);
// "set apart, in the treaty's words, for the absolute and undisturbed use and occupation of the Indians": the parchment note
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">FORT LARAMIE TREATY &middot; 1868</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;for the absolute and undisturbed use and occupation of the Indians&rdquo;</div></div>`,
  "left:0;right:0;top:770px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_ABS - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_ART - 0.2); SFX("tick", T_ABS);
// "And one article made that promise hard to break": a gold line runs round the reservation's edge and holds
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", "M" + RES.map((q) => q.join(" ")).join(" L") + " Z");
  Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linejoin": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.85))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.4 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.95, duration: 0.2 }, T_ART + 0.1); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 1.8, ease: "sine.inOut" }, T_ART + 0.1);
  tl.fromTo(G, { opacity: 0.95 }, { opacity: 0.55, duration: 0.4, yoyo: true, repeat: 1, immediateRender: false }, T_HARD + 0.1); SFX("tick", T_HARD + 0.1); }
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
