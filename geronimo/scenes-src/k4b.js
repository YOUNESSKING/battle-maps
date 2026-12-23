// K4B (ch4-3), Battle 29 "Geronimo Was Never Caught", CHAPTER 4: Miles's own report (prisoners of war, lives spared, sent out of Arizona, left to
// the government to decide); Washington told the President it was an unconditional surrender; two weeks before Skeleton Canyon Cleveland had
// written: "I hope nothing will be done with Geronimo which will prevent our treating him as a prisoner of war, if we cannot hang him, which I
// would much prefer." Style W borrow look (LOCK v2 = r22), content only. No unit moves (the camp as k4a ended), no gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k4b skel ch4-3 ch4-3 --borrow
// Map `skel` (z12). The camp at the canyon mouth as k4a ended: Miles 1400,660, Lawton's column W, the band beside the camp.
// FACTS (FACT_NOTES_part2 P; part1 F; the script as spoken): Miles's report = prisoners of war, lives spared, sent out of Arizona, the government
//   to decide; the President told "unconditional"; Cleveland's note (23 Aug 1886) quoted verbatim as spoken. Plaque SEPT. 1886, AUG. 1886 on
//   "two weeks before Skeleton Canyon" (no day spoken).
// Beats (voice pauses, scene s: 2.64-3.23, 5.48-5.86, 7.03-7.36, 11.01-11.67, 12.52-12.95, 16.31-16.72, 19.18-19.67, 22.73-23.38, 23.90-24.21,
//   24.56-25.08, 30.00-30.44, 31.53-32.01, 33.33-end 34.08):
//   frame 0: the camp, the light on Miles's banner; "Miles's own report": the parchment note MILES'S REPORT; "prisoners of war" / "their lives
//   spared" / "sent out of Arizona" / "left to the government to decide": each line on its words; "In Washington": a sepia ink line east off the
//   map + label "to Washington"; "an unconditional surrender": the wax seal UNCONDITIONAL SURRENDER (what the President was told); "two weeks
//   before Skeleton Canyon": plaque AUG. 1886; "Grover Cleveland": the seal goes, the camera drifts back; "I hope": the parchment note PRESIDENT GROVER
//   CLEVELAND, its three parts each on their words; the light on Geronimo's box on "hang him".
{
const P = "ch4-3";
const T_REP = at(P, "Miles's own report"), T_POW = at(P, "as prisoners of war"), T_LIVES = at(P, "their lives spared"), T_OUT = at(P, "sent out of Arizona"),
  T_GOV = at(P, "left to the government"), T_WASH = at(P, "In Washington"), T_UNC = at(P, "an unconditional surrender"), T_2W = at(P, "two weeks before"),
  T_GC = at(P, "Grover Cleveland"), T_HOPE = at(P, "I hope, he wrote"), T_NOTH = at(P, "nothing will be done"), T_IFNOT = at(P, "if we cannot hang him"),
  T_PREF = at(P, "which I would much prefer");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
camera([[0, 1450, 670, 2.2], [T_REP, 1452, 672, 2.22], [T_WASH + 0.2, 1500, 660, 1.9, "sine.inOut"], [T_GC, 1495, 662, 1.95], [T_HOPE + 1.0, 1470, 690, 2.1, "sine.inOut"],
  [END, 1465, 695, 2.2]]);
// helpers (shared by agent C's scenes)
const PULSE = (el, t, k = 1.2) => { const s0 = +gsap.getProperty(el, "scale") || 1; return tl.fromTo(el, { scale: s0 }, { scale: s0 * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); };
const BLK = (id) => B.units[id].el.querySelector(".blk");
const SMALL = (id, k = 0.74) => gsap.set(BLK(id), { scale: k });
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const MARK = (p, t, col = "#bc2528", tag = null, r = 7, tagSide = "r") => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div class="dot" style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div>
  ${tag ? `<div class="tg" style="position:absolute;${tagSide === "l" ? "right:14px" : "left:14px"};top:-34px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid ${col}">${tag}</div>` : ""}</div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); if (t <= 0) gsap.set(el, { autoAlpha: 1 }); else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const TAGAT = (el, t, until) => { const g = el.querySelector(".tg"); gsap.set(g, { autoAlpha: 0 }); tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); tl.to(g, { autoAlpha: 0, duration: 0.4 }, until); };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "none" }, t + (k - 1) * dur / (pts.length - 1)); };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 3.6) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
const RINGP = (p, t, r0 = 12, r1 = 30) => { const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", r0);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.35 }, t); tl.fromTo(c, { attr: { r: r0 } }, { attr: { r: r1 }, duration: 1.4, ease: "sine.out", immediateRender: false }, t);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, t + 1.2); return c; };
const DUST = { trail: false, dustSize: 16, dustOp: 0.3 };
const CARD = (txt, t, until, top = 820) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", top, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
const NOTE = (kicker, line, t, until, top = 640, fs = 50) => { const el = scr0(`<div style="max-width:1400px;padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">${kicker}</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:${fs}px;color:#2a2014;margin-top:8px;letter-spacing:.01em;line-height:1.3">${line}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t - 0.05);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t); return el; };
// parts of a card / note that appear on their own words: el.querySelector(sel) hidden until t
const PART = (el, sel, t) => { const e = el.querySelector(sel); gsap.set(e, { autoAlpha: 0 }); tl.fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); return e; };
const CHTITLE = (n, name, until) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER ${n}</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">${name}</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
  slam(el, 0.02, { from: 1.6, shake: 4, until }); return el; };
const SEALP = (word, sub, t, until, css = "left:0;right:0;top:250px;", extra = "") => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1886</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:30px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 18px;border:2px solid #efe6cc">${word}</div>
    ${sub ? `<div style="font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.24em;color:#efe6cc;background:rgba(27,25,20,.85);padding:2px 12px">${sub}</div>` : ""}${extra}</div>`, css + "display:flex;justify-content:center;");
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); return el; };
const TAGP = (txt, p, t, until, col = "#bc2528", dx = 22, dy = -40) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:${dx}px;top:${dy}px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:${col};padding:2px 9px">${txt}</div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
const GLOWLINE = (pts, t, dur, until, col = "#f0cf6e", w = 3.6) => { const g = document.createElementNS(NSs, "path"); g.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); g.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0, "stroke-width": w }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = `drop-shadow(0 0 3px ${col})`; OVL.appendChild(g); INKS.push(g); const L = g.getTotalLength(); gsap.set(g, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(g, { opacity: 0.9, duration: 0.2 }, t); tl.to(g, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "sine.inOut" }, t); tl.to(g, { opacity: 0, duration: 0.8 }, until); return g; };
const FIRE = (p, t, until) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#ffe7a0 0%,#ff9a3c 45%,rgba(255,120,40,0) 75%);filter:blur(.5px)"></div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t);
  tl.fromTo(el.firstElementChild.firstElementChild, { scale: 0.85 }, { scale: 1.15, duration: 0.35, yoyo: true, repeat: Math.max(1, Math.round((until - t) / 0.35)), ease: "sine.inOut", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.6 }, until); return el; };
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) g.style.background = "#6f6c66"; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("SEPT. 1886");
BW.date("AUG. 1886", T_2W + 0.3); SFX("tick", T_2W + 0.4);
BW.legend(0, T_REP + 0.2, [{ name: "US Army", sub: "Miles + Lawton's column", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: the camp as k4a ended (no moves)
const LW = { lw1: [1330, 610], lw2: [1318, 690], lw3: [1345, 765] };
Object.entries(LW).forEach(([id, p], i) => UNIT(id, "allies", p, i === 1 ? "infantry" : "cavalry", { ech: "" }));
const MIL = [1400, 660];
UNIT("mil", "allies", MIL, "cavalry", { ech: "" });
BANNER("miles", "Nelson Miles", "us", "mil", 0, { side: "nw" });
const RB = { r1: [1470, 676], nai: [1545, 650], r2: [1590, 700], r3: [1570, 740] };
Object.entries(RB).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const FAM = [[1660, 745], [1690, 728], [1650, 790]].map((p) => MARK(p, 0, "#bc2528", null, 6));
focus(MIL, 60, 0.1, T_WASH);
PULSE(BLK("mil"), 0.6, 1.25); SFX("tick", 0.6);
// "Miles's own report says something narrower": the parchment note, each part on its words
{ const N = NOTE("MILES&rsquo;S REPORT", `<div class="a">&ldquo;prisoners of war&rdquo;</div><div class="b" style="font-size:38px">their lives spared</div><div class="c" style="font-size:38px">sent out of Arizona</div><div class="d" style="font-size:38px">left to the government to decide</div>`, T_POW - 0.4, T_WASH - 0.15, 700);
  PART(N, ".a", T_POW + 0.05); PART(N, ".b", T_LIVES + 0.05); PART(N, ".c", T_OUT + 0.05); PART(N, ".d", T_GOV + 0.05); }
// "In Washington": a sepia ink line east off the map + label
{ const p = document.createElementNS(NSs, "path"), pts = [[1420, 640], [1600, 575], [2000, 545], [2860, 520]]; p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = 2.6;
  Object.entries({ fill: "none", stroke: "#463a1e", "stroke-width": 2.6, "stroke-linecap": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p); INKS.push(p);
  const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, T_WASH + 0.05); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: 1.4, ease: "none" }, T_WASH + 0.05); tl.to(p, { opacity: 0, duration: 0.8 }, T_GC + 0.4); }
PLACE_LABEL("to Washington", [1900, 552], T_WASH + 0.8, { size: 30, dy: -46, hold: 3.0 });
// "the President had been told it was an unconditional surrender": the wax seal (screen), alone
SEALP("UNCONDITIONAL SURRENDER", "WHAT THE PRESIDENT WAS TOLD", T_UNC + 0.05, T_GC - 0.2, "left:860px;right:0;top:220px;");
// "Grover Cleveland had written down what he really wanted": the light on Geronimo's box
focus(RB.r1, 50, T_GC + 0.2, END + 1);
// "I hope, he wrote, nothing will be done with Geronimo ...": the parchment note, each part on its words
{ const N = NOTE("PRESIDENT GROVER CLEVELAND", `<div class="a">&ldquo;I hope nothing will be done with Geronimo<br>which will prevent our treating him as a prisoner of war,</div><div class="b">if we cannot hang him,</div><div class="c">which I would much prefer.&rdquo;</div>`, T_HOPE + 0.05, END + 1, 690, 40);
  PART(N, ".a", T_HOPE + 0.15); PART(N, ".b", T_IFNOT + 0.05); PART(N, ".c", T_PREF + 0.05); }
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 33], { show: true });
}
