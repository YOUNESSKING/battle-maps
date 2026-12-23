// K8C (ch8-5), Battle 27 "After the Little Bighorn", CHAPTER 8 THE LAST STAND: the battlefield's one-sided story (1881 granite memorial, 1946
// Custer Battlefield National Monument), the 1991 renaming, the 2003 Indian Memorial, the red granite markers since 1999; the turn to the court.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire, no smoke preset. No unit boxes (no THE ARMIES).
// Build (from littlebighorn/): python3 kit/build_scene.py k8c lbh ch8-5 ch8-5 --borrow
// Map `lbh` (z14, 6.69 m / map px). Map px (kit/PLACES.md): Last Stand Hill 1182,224 (the 1881 granite memorial = a small grey obelisk mark);
//   the Indian Memorial ~75 yd north-west of it (~10 map px; drawn at 1170,208, LOW/schematic so the two marks read apart at s ~3.3); red markers
//   = schematic spots along Battle Ridge, Calhoun Hill, the coulees and Deep Ravine (not the surveyed marker sites).
// FACTS (FACT_NOTES part2 battlefield + the script): 1881 granite memorial with the soldiers' names, remains reburied round its base; 1946 Custer
//   Battlefield National Monument; 10 Dec 1991 renamed Little Bighorn Battlefield National Monument (the plaque shows 1991: no day spoken);
//   25 June 2003 the Indian Memorial dedicated (plaque JUNE 2003 on "anniversary"); red granite markers since 1999.
// Voice (scene s; pauses 4.36-5.06, 9.63-10.05, 11.83-12.32, 14.74-15.39, 16.90-17.23, 20.20-20.68, 23.78-24.53, 26.93-27.46, 31.82-32.29, 35.98-36.34,
//   39.55-39.93, 44.43-45.12, 46.63-47.04, 51.32-51.94, 53.00-53.47, 54.84-55.34, 56.91-).
// Beats: frame 0 the ridge close (plaque 1983, as k8b), the camera drifts up Battle Ridge; "eighteen eighty-one": plaque 1881; "granite memorial":
//   the grey obelisk mark + label; "Last Stand Hill": label; "the names of the soldiers": a gold ring; "around its base": small pale marks round
//   it; "nineteen forty-six": plaque 1946, caption CUSTER BATTLEFIELD NATIONAL MONUMENT; "had no name on it anywhere": the camera turns to the
//   empty coulees where the warriors fought; "nineteen ninety-one": plaque 1991; "renamed it": wax seal LITTLE BIGHORN BATTLEFIELD;
//   "two thousand and three": plaque 2003, "anniversary": JUNE 2003; "an Indian Memorial": its circle mark + label; "a short walk": a thin gold
//   line between the two; "Since nineteen ninety-nine": plaque 1999; "red granite markers": small red markers appear across the ridge;
//   "And the Black Hills?": the camera pulls back; "a courtroom": caption INTO A COURTROOM.
{
const P = "ch8-5";
const T_ONE = at(P, "one-sided story"), T_1881 = at(P, "eighteen eighty-one"), T_GRAN = at(P, "granite memorial"), T_LSH = at(P, "Last Stand Hill"),
  T_NAMES = at(P, "the names of the soldiers"), T_BASE = at(P, "around its base"), T_1946 = at(P, "nineteen forty-six"), T_CBNM = at(P, "Custer Battlefield"),
  T_WARR = at(P, "The warriors who won"), T_NONAME = at(P, "no name on it anywhere"), T_1991 = at(P, "nineteen ninety-one"), T_REN = at(P, "renamed it"),
  T_NOTH = at(P, "nothing stood there"), T_2003 = at(P, "two thousand and three"), T_ANNIV = at(P, "anniversary of the battle"), T_IM = at(P, "Indian Memorial"),
  T_WALK = at(P, "a short walk"), T_1999 = at(P, "Since nineteen ninety-nine"), T_RED = at(P, "red granite markers"), T_FELL = at(P, "warriors fell"),
  T_BH = at(P, "And the Black Hills?"), T_COURT = at(P, "a courtroom");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const LSH = [1182, 224], IM = [1170, 208];
camera([[0, 1280, 330, 2.3], [T_1881, 1240, 290, 2.5, "sine.inOut"], [T_GRAN + 0.3, 1190, 245, 3.2, "power2.inOut"], [T_1946, 1195, 250, 3.1, "sine.inOut"],
  [T_WARR + 0.2, 1250, 360, 2.2, "power2.inOut"], [T_1991, 1255, 370, 2.15, "sine.inOut"], [T_2003, 1190, 240, 3.3, "power2.inOut"], [T_1999 - 0.2, 1192, 244, 3.25, "sine.inOut"],
  [T_RED + 1.0, 1250, 340, 2.2, "power2.inOut"], [T_BH, 1255, 345, 2.15, "sine.inOut"], [END, 1330, 520, 1.3, "power2.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const SEAL = (year, txt, css, t, until) => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${year}</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc;white-space:nowrap">${txt}</div></div>`, css);
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); K.shake(t + 0.32, 3, 0.25); return el; };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:3px solid ${col};box-shadow:0 0 10px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("1983");
[["1881", T_1881], ["1946", T_1946], ["1991", T_1991], ["2003", T_2003], ["JUNE 2003", T_ANNIV], ["1999", T_1999]].forEach(([d, t]) => { BW.date(d, t + 0.1); SFX("tick", t + 0.2); });
// ---------------------------------------------------------------------------------------------------------------------------------
B.caption("THE SAME ONE-SIDED STORY", T_ONE - 0.1, T_1881 - 0.1);
// "a granite memorial on Last Stand Hill": the grey obelisk mark + labels
const OB = pinS(GG.pin(`<svg width="40" height="80" viewBox="-11 -40 22 44" style="overflow:visible;filter:drop-shadow(2px 3px 3px rgba(0,0,0,.6))"><path d="M-7 3 L7 3 L5 -2 L2.6 -30 L0 -36 L-2.6 -30 L-5 -2 Z" fill="#a7a8a6" stroke="#4a4b4a" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 -36 L2.6 -30 L5 -2 L0 -2 Z" fill="#7d7e7c"/></svg>`, LSH[0], LSH[1], {}));
gsap.set(OB, { autoAlpha: 0 }); tl.fromTo(OB, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, T_GRAN + 0.05); SFX("tick", T_GRAN + 0.1);
PLACE_LABEL("Granite memorial · 1881", LSH, T_GRAN + 0.15, { size: 24, dy: 40 });
PLACE_LABEL("Last Stand Hill", LSH, T_LSH + 0.1, { size: 26, dy: -58 });
RING(LSH, 22, T_NAMES + 0.05, T_BASE + 0.2);
// "buried their remains around its base": small pale marks round it
for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, el = pinS(GG.pin(`<div style="width:6px;height:9px;background:#efeee8;border:1px solid #6b6b66;border-radius:1px"></div>`, LSH[0] + Math.cos(a) * 9, LSH[1] + 5 + Math.sin(a) * 6, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.95, duration: 0.3 }, T_BASE + 0.05 + k * 0.05); }
// "In nineteen forty-six it was named the Custer Battlefield National Monument": caption
B.caption("CUSTER BATTLEFIELD NATIONAL MONUMENT", T_CBNM + 0.02, T_WARR - 0.1);
// "The warriors who won the battle had no name on it anywhere.": the camera turns to the empty coulees; a soft light there
focus([1300, 420], 120, T_NONAME - 0.3, T_1991 + 0.6);
B.caption("NO NAME ON IT ANYWHERE", T_NONAME + 0.05, T_1991 - 0.1);
// "nineteen ninety-one, when Congress renamed it the Little Bighorn Battlefield National Monument": the wax seal
SEAL("1991", "LITTLE BIGHORN BATTLEFIELD", "left:1200px;top:240px;", T_REN + 0.05, T_2003 - 0.2);
// "an Indian Memorial was dedicated a short walk from the soldiers' monument": its circle mark + label; a thin gold line between the two
const IMM = pinS(GG.pin(`<svg width="56" height="56" viewBox="-17 -17 34 34" style="overflow:visible;filter:drop-shadow(1px 2px 3px rgba(0,0,0,.6))"><circle r="12" fill="rgba(120,96,70,.55)" stroke="#d9c7a2" stroke-width="3"/><circle r="5" fill="none" stroke="#9e1f1a" stroke-width="2"/></svg>`, IM[0], IM[1], {}));
gsap.set(IMM, { autoAlpha: 0 }); tl.fromTo(IMM, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power2.out", immediateRender: false }, T_IM + 0.05); SFX("tick", T_IM + 0.1);
PLACE_LABEL("Indian Memorial · 2003", IM, T_IM + 0.15, { size: 26, dy: -44 });
{ const L = document.createElementNS(NSs, "path"); L.setAttribute("d", `M${IM[0]} ${IM[1]} L${LSH[0]} ${LSH[1] - 4}`);
  Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", opacity: 0, "stroke-width": 1 }).forEach(([k, v]) => L.setAttribute(k, v));
  L.style.filter = "drop-shadow(0 0 2px rgba(255,214,120,.9))"; OVL.appendChild(L); onCam((s) => L.setAttribute("stroke-width", (2.4 / s).toFixed(3)));
  tl.to(L, { opacity: 0.9, duration: 0.5 }, T_WALK + 0.05); tl.to(L, { opacity: 0, duration: 0.6 }, T_1999 + 0.4); }
// "Since nineteen ninety-nine, red granite markers have been set where Lakota and Cheyenne warriors fell": small red markers across the ridge
const RM = [[1300, 352], [1272, 318], [1236, 296], [1212, 262], [1150, 300], [1136, 322], [1228, 402], [1262, 384], [1340, 380], [1196, 196], [1320, 440], [1166, 262]];
RM.forEach((p, k) => { const el = pinS(GG.pin(`<svg width="18" height="25" viewBox="-5 -12 10 14" style="overflow:visible;filter:drop-shadow(1px 1px 1.5px rgba(0,0,0,.7))"><path d="M-3.5 2 L-3.5 -7 Q0 -11 3.5 -7 L3.5 2 Z" fill="#b2322a" stroke="#f0e2d0" stroke-width="1"/></svg>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.35, immediateRender: false }, T_RED + 0.05 + k * 0.16); });
SFX("tick", T_RED + 0.1);
// "And the Black Hills? That fight was still going. It had moved into a courtroom.": the camera pulls back; the caption
B.caption("INTO A COURTROOM", T_COURT + 0.02, END + 1);
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55], { show: true });
}
