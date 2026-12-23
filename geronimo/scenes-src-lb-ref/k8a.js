// K8A (ch8-1), Battle 27 "After the Little Bighorn", CHAPTER 8 THE LAST STAND: the subscribe ask, then Whittaker's biography (late 1876) and the
// blame put on Reno. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called). No unit boxes (no THE ARMIES).
// Build (from littlebighorn/): python3 kit/build_scene.py k8a usa ch8-1 ch8-1 --borrow
// Map `usa` (z6, 0.55 px/km). Map px (kit/PLACES.md): New York 2214,888 (painted, unlabelled), the Little Bighorn 693,585; Monroe, Michigan
//   (41.92N 83.40W, LYT) = Libbie Custer's home town (the letters start there; not labelled: not spoken).
// FACTS (FACT_NOTES part2 Whittaker + the script): Frederick Whittaker, "A Complete Life of Gen. George A. Custer" (New York, Sheldon & Co.,
//   Dec 1876), written with help from Libbie's letters; the quote card = the spoken words; Whittaker blamed Major Marcus Reno (his banner:
//   reno_head.png made here from arch_reno.jpg). The script's "New York" / "book" are not spoken in this paragraph: the gold ring on New York has
//   no label, the seal says THE FIRST BIOGRAPHY (spoken "the first big biography").
// Voice (scene s; pauses 4.84-5.32, 8.66-9.07, 9.40-9.92, 15.59-16.01, 17.73-18.25, 19.16-19.59, 23.09-23.50, 25.66-26.17, 27.85-).
// Beats: frame 0 the title card CHAPTER 8 / THE LAST STAND alone over the country (to the pause at 4.8); "Hit subscribe": the corner subscribe
//   button (locked overlay); "Now.": the camera flies east to New York; "Within six months": caption; "Frederick Whittaker": caption; "published": a gold ring on New York;
//   "the first big biography": wax seal THE FIRST BIOGRAPHY; "Libbie's letters": a small letter mark travels from Monroe to New York; "one of the
//   few really great men": the parchment note (his words); "somebody had to be blamed": a gold line runs west from New York to the Little Bighorn,
//   the camera follows; "Major Reno": Reno's banner on the battlefield.
{
const P = "ch8-1";
const T_SUB = at(P, "Hit subscribe"), T_NOW = at(P, "Now."), T_SIX = at(P, "Within six months"), T_FW = at(P, "Frederick Whittaker"), T_PUB = at(P, "published"),
  T_BIO = at(P, "first big biography"), T_LET = (at(P, "Libbie's letters"), 16.85),   // fix full r2 (critic B 10): the measured "Libbie's letters" (film 1314.98 = scene 16.85; at() was ~2 s late)
  T_GREAT = at(P, "one of the few really great men"), T_BLAME = at(P, "somebody had to be blamed"),
  T_RENO = at(P, "Major Reno");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const NY = [2214, 888], LBH = [693, 585], MON = LYT(41.92, -83.40);
camera([[0, 1420, 780, 0.9], [T_SUB, 1440, 790, 0.95, "sine.inOut"], [T_NOW + 0.2, 1470, 800, 0.97, "sine.inOut"], [T_FW + 0.6, 2010, 860, 1.6, "power2.inOut"],
  [T_GREAT, 2030, 865, 1.7, "sine.inOut"], [T_BLAME - 0.1, 2010, 860, 1.65, "sine.inOut"], [T_RENO - 0.2, 980, 640, 1.25, "power2.inOut"], [END, 920, 620, 1.35, "sine.inOut"]]);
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
BW.dateNow("1876");
// ---------------------------------------------------------------------------------------------------------------------------------
// the chapter title card (alone from frame 0 to the first pause)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 8</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE LAST STAND</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 4.9 });
// "Hit subscribe": the corner subscribe button (locked overlay; the kit ticks for click + bell)
{ const t = T_SUB - 0.2; BW.O.engage.subscribe(t, T_NOW + 0.2); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "a writer named Frederick Whittaker published the first big biography of Custer": caption, the gold ring on New York, the wax seal
B.caption("WITHIN SIX MONTHS", T_SIX + 0.05, T_FW - 0.15);
B.caption("FREDERICK WHITTAKER", T_FW + 0.05, T_BIO - 0.1);
RING(NY, 30, T_PUB + 0.05, T_BLAME + 0.4); SFX("tick", T_PUB + 0.1);
SEAL("1876", "THE FIRST BIOGRAPHY", "left:1270px;top:260px;", T_BIO + 0.02, T_GREAT - 0.3);
// "written with help from Libbie's letters": a small letter mark travels from Monroe to New York
{ const LT = pinS(GG.pin(`<svg width="34" height="24" viewBox="0 0 34 24" style="overflow:visible;filter:drop-shadow(0 2px 4px rgba(0,0,0,.6))"><rect x="1" y="1" width="32" height="22" fill="#f2e8cd" stroke="#8a6d3b" stroke-width="1.5"/><path d="M1 1 L17 13 L33 1" fill="none" stroke="#8a6d3b" stroke-width="1.5"/></svg>`, MON[0], MON[1], {}));
  gsap.set(LT, { autoAlpha: 0 }); tl.to(LT, { autoAlpha: 1, duration: 0.3 }, T_LET - 0.1);
  tl.to(LT, { left: NY[0] - 6, top: NY[1] - 4, duration: 1.8, ease: "power1.inOut" }, T_LET + 0.1); tl.to(LT, { autoAlpha: 0, duration: 0.4 }, T_LET + 2.0); }
// "Custer, he wrote, was one of the few really great men that America has produced.": the parchment note (his words)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.1deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">FREDERICK WHITTAKER &middot; 1876</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px">&ldquo;one of the few really great men that America has produced&rdquo;</div></div>`,
  "left:0;right:0;top:700px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_GREAT - 0.1);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_BLAME - 0.1); SFX("tick", T_GREAT);
// "And somebody had to be blamed for his death.": a gold line runs west from New York to the Little Bighorn
{ const G = document.createElementNS(NSs, "path"); G.setAttribute("d", `M${NY[0]} ${NY[1]} C 1800 700, 1100 560, ${LBH[0]} ${LBH[1]}`);
  Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => G.setAttribute(k, v));
  G.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.9))"; OVL.appendChild(G); onCam((s) => G.setAttribute("stroke-width", (3.0 / s).toFixed(3)));
  const L = G.getTotalLength(); gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.95, duration: 0.2 }, T_BLAME); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: T_RENO - T_BLAME - 0.2, ease: "power1.inOut" }, T_BLAME);
  SFX("whoosh", T_BLAME + 0.1); }
RING(LBH, 22, T_RENO - 0.4, END + 1, "#f3cf5a");
// "Whittaker blamed Major Reno.": Reno's banner on the battlefield
BANNER("reno", "Marcus Reno", "us", LBH, T_RENO + 0.05, { side: "ne" }); SFX("hit", T_RENO + 0.1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
