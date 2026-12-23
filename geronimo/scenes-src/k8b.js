// K8B (ch8-3), Battle 29 "Geronimo Was Never Caught", CHAPTER 8: by 1910 the Army wants Fort Sill for a school of field artillery; the land it had
// called the Chiricahua's permanent home is needed back; politicians in Arizona and New Mexico fight any move west; August 1912 Congress votes
// money to free them. Style W borrow look (LOCK v2 = r22), content only. No gunfire, no smoke preset: the artillery school = kit gun boxes that
// only appear (NO firing, no shots, no sound of guns).
// Build (from geronimo/): python3 kit/build_scene.py k8b sill ch8-3 ch8-3 --borrow
// Map `sill` (z12). Map px: old post 1586,966; Apache villages 1644,740 + Geronimo's village 1717,757 (LOW: the village area is schematic).
// FACTS (FACT_NOTES_part2 K, N): the Army made Fort Sill an artillery school and moved them off (1910-1913); Fort Sill had been promised (as they
//   understood it) as their permanent home; Act of 24 Aug 1912 (37 Stat. 518, 534) money "for the relief and settlement" of the prisoners.
//   Plaque 1910 at frame 0 ("By then"), AUG. 1912 on "August nineteen twelve" (no day spoken; the seal names the act's date).
// Territory: the village ground goes back to the Army on "needed back" = BLUE hatching FORM 1 (the LB p2 TERR helper), it stays.
// Voice (measured word starts, scene s; pauses 3.06-3.44, 5.06-5.50, 9.22-10.02, 15.08-15.72, 17.26-17.78, 20.14-end 20.89):
//   frame 0: the post + the villages (red family marks, the garrison box); "the Army wanted Fort Sill" 0.64: label Fort Sill; "a school of field
//   artillery" 3.48: three blue gun boxes drop onto the post, tag ARTILLERY SCHOOL; "permanent home" 7.44: the marks pulse, parchment note
//   A PERMANENT HOME; "needed back" 8.52: blue hatching over the village ground; "Politicians in Arizona and New Mexico" 10.02: caption; "bring
//   them west" 14.16: a thin red line starts west from the villages and stops short (it fades); "August nineteen twelve" 15.78: plaque; "Congress"
//   17.64: wax seal ACT OF CONGRESS / 24 AUGUST 1912; "voted money to free them" 18.68: its line MONEY TO FREE THEM; the marks pulse.
{
const P = "ch8-3";
const _p = [at(P, "the Army wanted Fort Sill"), at(P, "a school of field artillery"), at(P, "permanent home"), at(P, "was needed back"), at(P, "Politicians in Arizona and New Mexico"),
  at(P, "bring them west"), at(P, "In August nineteen twelve"), at(P, "Congress finally voted money to free them")];   // (phrases checked)
const T_FS = 1.4, T_ART = 3.48, T_LAND = 5.68, T_PERM = 7.44, T_BACK = 8.52, T_POL = 10.02, T_WEST = 14.16, T_AUG = 15.78, T_CONG = 17.64, T_VOTED = 18.68, T_FREE = 19.66;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const POST = [1586, 966];
camera([[0, 1640, 905, 2.05], [T_ART - 0.2, 1625, 915, 2.15, "sine.inOut"], [T_LAND + 0.2, 1640, 900, 2.15, "sine.inOut"], [T_POL, 1650, 895, 2.1, "none"],
  [T_WEST + 0.4, 1600, 860, 1.95, "sine.inOut"], [T_CONG, 1600, 870, 2.0, "sine.inOut"], [END, 1600, 872, 2.05, "none"]]);
// helpers (copied from agent C's scenes; SEALP year = SEAL_YR)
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
const CHTITLE = (n, name, until) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER ${n}</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">${name}</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
  slam(el, 0.02, { from: 1.6, shake: 4, until }); return el; };
const SEALP = (word, sub, t, until, css = "left:0;right:0;top:250px;", extra = "") => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${SEAL_YR}</text></svg>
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
let SEAL_YR = "1912";
BW.dateNow("1910");
BW.date("AUG. 1912", T_AUG + 0.3); SFX("tick", T_AUG + 0.4);
const ARMIES = [{ name: "US Army", sub: "Fort Sill: the artillery school", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "prisoners of war at Fort Sill", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
UNIT("gar", "allies", [POST[0] - 70, POST[1] + 10], "infantry", { ech: "" });
const FAM = [[1640, 742], [1662, 728], [1622, 726], [1700, 748], [1726, 740], [1736, 764], [1680, 770]].map((p) => MARK(p, 0, "#bc2528", null, 8));
const FDOT = FAM.map((m) => m.querySelector(".dot"));
const FPULSE = (t) => tl.fromTo(FDOT, { scale: 1 }, { scale: 1.4, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.05, immediateRender: false }, t);
// "the Army wanted Fort Sill for something else, a school of field artillery": label; gun boxes appear on the post (no firing)
PLACE_LABEL("Fort Sill", [POST[0] - 75, POST[1] - 40], T_FS + 0.05, { size: 28, dy: 0 });
[[1600, 1012, "g1"], [1662, 985, "g2"], [1712, 1022, "g3"]].forEach(([x, y, id], i) => UNIT(id, "allies", [x, y], "artillery", { ech: "", t: T_ART + 0.1 + i * 0.25 }));
TAGP("ARTILLERY SCHOOL", [1662, 985], T_ART + 0.5, T_ART + 3.6, "#2c57b7", 26, -46);
// "the land it had called the Chiricahua's permanent home was needed back": the marks pulse; the note; blue hatching over the village ground
FPULSE(T_LAND + 0.1);
NOTE("FORT SILL &middot; AS THEY UNDERSTOOD IT IN 1894", "&ldquo;A permanent home.&rdquo;", T_PERM, T_POL - 0.1, 400, 56);   // r2: clear of the gun boxes
const TERR = (polys, side) => { const col = side === "allies" ? "#2c57b7" : "#bc2528", d = HATCH_LAYER(polys, col, 5.6, 13, 1), sv = d.querySelector("svg"), NS = "http://www.w3.org/2000/svg", E = [];
  (Array.isArray(polys[0][0]) ? polys : [polys]).forEach((pl, i) => { const pts = pl.map((q) => q.join(",")).join(" "), id = `${sv.querySelector("pattern").id}c${i}`;
    const cp = document.createElementNS(NS, "clipPath"), cq = document.createElementNS(NS, "polygon"); cp.setAttribute("id", id); cq.setAttribute("points", pts); cp.appendChild(cq); sv.querySelector("defs").appendChild(cp);
    [[col, 14, 0.95, `url(#${id})`], ["#ecc762", 2.2, 0.95, null]].forEach(([c, w, op, clip]) => { const e = document.createElementNS(NS, "polygon"); e.setAttribute("points", pts);
      Object.entries({ fill: "none", stroke: c, "stroke-linejoin": "round", opacity: op, "stroke-width": w }).forEach(([k, v]) => e.setAttribute(k, v)); if (clip) e.setAttribute("clip-path", clip);
      e.dataset.w = w; sv.appendChild(e); E.push(e); }); });
  onCam((s) => E.forEach((e) => e.setAttribute("stroke-width", (e.dataset.w / s).toFixed(3)))); return d; };
const TERR_T = (polys, side, t, o = {}) => { const d = TERR(polys, side); if (t <= 0) gsap.set(d, { autoAlpha: 1 }); else tl.to(d, { autoAlpha: 1, duration: o.fin ?? 0.5, ease: "sine.inOut" }, t);
  if (o.out != null) tl.to(d, { autoAlpha: 0, duration: o.fout ?? 0.8, ease: "sine.inOut" }, o.out); return d; };
const VILG = [[1580, 700], [1640, 672], [1712, 680], [1786, 712], [1800, 770], [1760, 812], [1690, 818], [1612, 800], [1574, 756]];
TERR_T(VILG, "allies", T_BACK + 0.05, { fin: 0.8 });
// "Politicians in Arizona and New Mexico still fought any move to bring them west": caption; a thin red line west that stops short and fades
B.caption("ARIZONA AND NEW MEXICO: NO RETURN WEST", T_POL + 0.05, T_WEST + 0.6);
ROUTE_T([[1600, 745], [1500, 735], [1400, 728], [1330, 726]], T_WEST + 0.05, 1.0, T_WEST + 1.4, "#bc2528", 4.2);
// "In August nineteen twelve, Congress finally voted money to free them": plaque (above), the seal; its line on "voted money"
const SL = SEALP("ACT OF CONGRESS", "24 AUGUST 1912", T_CONG + 0.05, END + 1, "left:240px;top:400px;", `<div class="mn" style="font-family:Oswald;font-weight:700;font-size:24px;letter-spacing:.22em;color:#f4eedd;background:rgba(44,87,183,.92);padding:3px 14px">MONEY TO FREE THEM</div>`);
PART(SL, ".mn", T_VOTED + 0.05);
FPULSE(T_FREE + 0.1);
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7.5, 9.5, 12, 14.5, 17, 19.5], { show: true });
}
