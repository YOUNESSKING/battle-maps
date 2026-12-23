// P1 (p-1, p-2), Battle 29 "Geronimo Was Never Caught", THE PROMISE (the payoff; the film's LAST scene): was the promise kept? the families came
// months late, the home not in his lifetime; November 2011 the Interior proclaims a reservation for the Fort Sill Apache Tribe (descendants of the
// prisoners who stayed in Oklahoma): 30 acres near Deming, Luna County NM, 125 years after Skeleton Canyon; chairman Jeff Haozous: "the start of a
// long journey home"; 2023 about 1,880 acres more; September 2026 55 acres at Cochise Stronghold, Arizona; he is still buried in Oklahoma; the
// final question (E.final) and a CLEAN MAP after the last word for the 16 s end-screen tail (tools/add_tail.py holds the last frame).
// Style W borrow look (LOCK v2 = r22), content only. No gunfire, no smoke preset.
// Build (from geronimo/): python3 kit/build_scene.py p1 apacheria p-1 p-2 --borrow
// Map `apacheria` (z7, 0.97 px/km). Map px: Skeleton Canyon 1398,886; Fort Bowie 1365,827; Deming 1518,814; Cochise Stronghold 1316,851
//   (31.923N 109.970W); Fort Sill 2369,553. The 2011 reservation at Akela (Luna County, ~20 km E of Deming) = LYT(32.25, -107.55) (approximate).
// TRACT SIZES: true size at this zoom is sub-pixel (30 acres = 0.34 map px a side). All three tracts are drawn 6x their true side length, keeping
//   their proportions to each other: 2011 30 acres = 2.0 px square; 2023 ~1,880 acres = an 18 x 14 px block beside it (shape + side schematic:
//   NOT labelled "reservation", label "2023"); Cochise Stronghold 55 acres = 2.7 px square. Red hatching FORM 1 (the LB p2 TERR helper; ground
//   changes hands back), with a gold ring to find each.
// FACTS (OWNER_DECISIONS 3; FACT_NOTES_part2 N; FACTCHECK_A p-1/p-2): proclaimed 16 Nov 2011 (Federal Register 28 Nov 2011), 30 acres, Luna County,
//   125 years; Haozous quote (the spoken words); 1,880 acres added 2023 (land exchange with New Mexico); 10 Sept 2026 title to 55 acres at Cochise
//   Stronghold (tucson.com; Trust for Public Land). Plaque: 1886 (the promise) -> NOV. 2011 -> 2023 -> SEPT. 2026 (no days spoken); out before E.final.
// E.final: the script's question "SHOULD HE HAVE KEPT RUNNING?" on the locked engage.final card, TELL US IN THE COMMENTS on "Tell us", the next-film
//   line NEXT: AFTER THE LITTLE BIGHORN on "what happened after the Little Bighorn"; no corner subscribe (not spoken in this paragraph); the card +
//   dim leave 0.3 s after the last word: clean map (border country) to the end.
// r2 (full_r1): +0.9 s retime (p-1 and p-2 offsets now +0.9; p-2 at 38.16), apacheria rebaked without the railroad, the PROCLAIMED seal sits over
//   the reservation point with a ring (camera held there), r3: Fort Sill = an edge pointer FORT SILL, OKLAHOMA -> at the
//   right frame edge (no label or dots on the map), the 1854 border = a dashed overlay (not baked), the end card line clear of the tract.
// Voice (r1 measured word starts; add 0.9, faster-whisper base.en, scene s; p-2 starts 37.26): pauses p-1 1.56-2.08, 6.96-7.56, 9.56-10.20, 15.22-15.58,
//   18.20-18.62, 23.56-24.14, 27.06-27.82, 30.78-31.10, 31.90-32.34, 32.98-33.52 | p-2 39.32-39.62, 41.96-42.60, 47.36-47.98, 49.86-50.18, 53.10-53.48,
//   55.08-55.48, 57.52-57.94, 60.62-61.16, 63.48-63.88, 64.86-65.34, 66.04-66.40, 67.56-67.92, 69.22-69.66, last word ends ~73.7, end 75.35.
// Beats: frame 0 Skeleton Canyon at s 3: the band (small red boxes) and a blue box; "Miles" 2.42: his banner; "their families" 4.1: red family marks;
//   "a home of their own in the West" 5.24: a gold ring round the old country; "The families came, months late" 7.62: caption; "The home did not
//   come" 10.24: the boxes fade; "a century longer" 13.44: the camera pulls back east; "November two thousand and eleven" 16.12: plaque; "proclaimed"
//   20.0: wax seal PROCLAIMED; "Fort Sill Apache Tribe" 21.88: label Fort Sill + red marks; "descendants of the prisoners" 24.2: a red ink trace
//   Fort Sill -> Akela; "Oklahoma" 26.2: label; the camera dives to Akela; "thirty acres" 28.0: card + the tiny red tract + label FORT SILL APACHE
//   RESERVATION · 2011; "Luna County, New Mexico" 29.92: label; "Deming" 32.48: label; "a hundred and twenty-five" 34.1: card; "Skeleton Canyon"
//   35.48: label + ring. p-2: "a long journey home" 40.66: parchment note; "twenty twenty-three" 42.66: plaque; "eighteen hundred and eighty acres"
//   45.0: card + the 2023 block, label 2023; "September twenty twenty-six" 48.16: plaque; the camera glides west; "fifty-five acres" 50.66: card;
//   "Cochise Stronghold" 53.56: the tract + label COCHISE STRONGHOLD · 2026; "old Chiricahua country" 55.58: pull back, ring; "buried in Oklahoma"
//   59.7: wide, label + ring at Fort Sill; "never caught him" 62.5: stamp NEVER CAUGHT; "A promise did" 63.92: wax seal THE PROMISE + ring on
//   Skeleton Canyon; "What do you think" 65.2: E.final; the camera settles over the border country; clean map after the last word.
{
const P = "p-1", Q = "p-2";
const _p = [at(P, "was the promise kept"), at(P, "Miles had promised"), at(P, "their families"), at(P, "a home of their own in the West"), at(P, "The families came, months late"),
  at(P, "The home did not come"), at(P, "a century longer"), at(P, "November two thousand and eleven"), at(P, "proclaimed a reservation"), at(P, "Fort Sill Apache Tribe"),
  at(P, "the descendants of the prisoners who stayed in Oklahoma"), at(P, "thirty acres"), at(P, "Luna County, New Mexico"), at(P, "near Deming"), at(P, "a hundred and twenty-five years"),
  at(P, "Skeleton Canyon"), at(Q, "Jeff Haozous"), at(Q, "the start of a long journey home"), at(Q, "twenty twenty-three"), at(Q, "eighteen hundred and eighty acres"),
  at(Q, "September twenty twenty-six"), at(Q, "fifty-five acres in Arizona"), at(Q, "Cochise Stronghold"), at(Q, "the old Chiricahua country"), at(Q, "still buried in Oklahoma"),
  at(Q, "Five thousand soldiers never caught him"), at(Q, "A promise did"), at(Q, "What do you think"), at(Q, "Tell us in the comments"), at(Q, "what happened after the Little Bighorn"), at(Q, "right here")];   // (phrases checked)
const T_MIL = 3.32, T_FAM = 5.00, T_HOME = 6.14, T_CAME = 8.52, T_NOT = 11.14, T_CENT = 14.34, T_NOV = 17.02, T_2011 = 17.42, T_PROC = 20.90, T_FSAT = 22.78,
  T_DESC = 25.10, T_OK = 27.10, T_30 = 28.90, T_ACR = 29.26, T_LUNA = 30.82, T_DEM = 33.38, T_125 = 35.00, T_SKEL = 36.38;
const O2 = 38.16, T_JOUR = O2 + 3.4, T_2023 = O2 + 5.4, T_1880 = O2 + 7.74, T_SEPT = O2 + 10.9, T_2026 = O2 + 11.68, T_55 = O2 + 13.4, T_ARIZ = O2 + 15.04,
  T_COCH = O2 + 16.3, T_OLD = O2 + 18.32, T_BUR = O2 + 21.74, T_OKL = O2 + 22.44, T_NEVER = O2 + 25.24, T_PROM = O2 + 26.66, T_WHAT = O2 + 27.94,
  T_TELL = O2 + 30.7, T_AFTER = O2 + 33.2, T_HERE = O2 + 35.86, T_LASTW = O2 + 36.4;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.3 });
const SKEL = [1398, 886], BOWIE = [1365, 827], DEM = [1518, 814], COCH = [1316, 851], FSILL = [2369, 553], AK = LYT(32.25, -107.55);
camera([[0, 1405, 875, 3.0], [T_NOT, 1410, 872, 3.1, "none"], [T_CENT + 1.6, 1470, 850, 2.6, "sine.inOut"], [T_FSAT - 0.2, 1490, 845, 2.5, "none"], [T_FSAT + 1.4, 1640, 800, 2.2, "power2.inOut"], [T_OK + 0.4, 1630, 805, 2.25, "none"],
  [T_ACR + 0.4, AK[0] - 6, AK[1] + 6, 5.0, "power2.inOut"], [T_125 + 0.4, AK[0] - 8, AK[1] + 8, 5.1, "none"], [T_SKEL + 0.6, 1468, 850, 3.4, "sine.inOut"],
  [T_JOUR - 0.6, 1470, 850, 3.45, "none"], [T_2023 + 1.2, AK[0] + 6, AK[1] + 6, 4.6, "power2.inOut"], [T_SEPT + 1.0, AK[0] + 4, AK[1] + 6, 4.7, "none"],
  [T_COCH - 0.4, COCH[0] + 10, COCH[1] + 6, 4.8, "power2.inOut"], [T_OLD, COCH[0] + 10, COCH[1] + 6, 4.9, "none"], [T_BUR - 1.2, 1400, 860, 2.8, "sine.inOut"],
  [T_OKL + 0.6, 1600, 820, 1.9, "power2.inOut"], [T_NEVER + 0.8, 1590, 822, 1.95, "none"], [T_WHAT + 0.6, 1440, 795, 2.2, "power2.inOut"], [END, 1436, 797, 2.25, "none"]]);   // r3: end card line clear of the tract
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
let SEAL_YR = "2011";
const PLQ = BW.dateNow("1886");
BW.date("NOV. 2011", T_2011 + 0.3); SFX("tick", T_2011 + 0.4);
BW.date("2023", T_2023 + 0.4); SFX("tick", T_2023 + 0.5);
BW.date("SEPT. 2026", T_2026 + 0.4); SFX("tick", T_2026 + 0.5);
tl.to(PLQ, { autoAlpha: 0, duration: 0.5 }, T_WHAT - 0.3);
const TERR = (polys, side) => { const col = side === "allies" ? "#2c57b7" : "#bc2528", d = HATCH_LAYER(polys, col, 5.6, 13, 1), sv = d.querySelector("svg"), NS = "http://www.w3.org/2000/svg", E = [];
  (Array.isArray(polys[0][0]) ? polys : [polys]).forEach((pl, i) => { const pts = pl.map((q) => q.join(",")).join(" "), id = `${sv.querySelector("pattern").id}c${i}`;
    const cp = document.createElementNS(NS, "clipPath"), cq = document.createElementNS(NS, "polygon"); cp.setAttribute("id", id); cq.setAttribute("points", pts); cp.appendChild(cq); sv.querySelector("defs").appendChild(cp);
    [[col, 14, 0.95, `url(#${id})`], ["#ecc762", 2.2, 0.95, null]].forEach(([c, w, op, clip]) => { const e = document.createElementNS(NS, "polygon"); e.setAttribute("points", pts);
      Object.entries({ fill: "none", stroke: c, "stroke-linejoin": "round", opacity: op, "stroke-width": w }).forEach(([k, v]) => e.setAttribute(k, v)); if (clip) e.setAttribute("clip-path", clip);
      e.dataset.w = w; sv.appendChild(e); E.push(e); }); });
  onCam((s) => E.forEach((e) => e.setAttribute("stroke-width", (e.dataset.w / s).toFixed(3)))); return d; };
const TERR_T = (polys, side, t, o = {}) => { const d = TERR(polys, side); if (t <= 0) gsap.set(d, { autoAlpha: 1 }); else tl.to(d, { autoAlpha: 1, duration: o.fin ?? 0.5, ease: "sine.inOut" }, t);
  if (o.out != null) tl.to(d, { autoAlpha: 0, duration: o.fout ?? 0.8, ease: "sine.inOut" }, o.out); return d; };
// r3: apacheria is baked WITHOUT the 1854 border: a thin dark dashed overlay from frame 0 (kit/PLACES.md "apacheria border polyline (overlay)")
{ const BP = [[1629.6, 866.1], [1476.6, 866.1], [1476.6, 914.2], [1215.7, 914.2], [875.5, 790.4]], g = document.createElementNS(NSs, "path");
  g.setAttribute("d", "M" + BP.map((q) => q.join(" ")).join(" L")); Object.entries({ fill: "none", stroke: "#3a3024", "stroke-linejoin": "round", opacity: 0.72 }).forEach(([k, v]) => g.setAttribute(k, v));
  OVL.insertBefore(g, OVL.firstChild); onCam((sc) => { g.setAttribute("stroke-width", (2.6 / sc).toFixed(3)); g.setAttribute("stroke-dasharray", `${(11 / sc).toFixed(2)} ${(8 / sc).toFixed(2)}`); }); }
// frame 0: Skeleton Canyon, 1886: the band and a blue column; "Miles": his banner; "their families": family marks
BW.legend(0, T_NOT + 0.4, [{ name: "US Army", sub: "Miles, 1886", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band, 1886", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
const RB = { r1: [1418, 874], r2: [1442, 893], r3: [1412, 906] };
Object.entries(RB).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
UNIT("mil", "allies", [1372, 870], "cavalry", { ech: "" });
BANNER("miles", "Nelson Miles", "us", "mil", T_MIL + 0.05, { side: "nw", until: T_NOT + 0.2 });
const FAM = [[1462, 870], [1470, 884], [1458, 914]].map((p, i) => MARK(p, T_FAM + 0.05 + i * 0.1, "#bc2528", null, 6));
// "and a home of their own in the West": a gold ring round the old country
RINGP([1380, 860], T_HOME + 0.1, 22, 44);
B.caption("THE FAMILIES CAME, MONTHS LATE", T_CAME + 0.05, T_NOT - 0.1);
// "The home did not come in his lifetime": the 1886 boxes and marks fade
hideU(["r1", "r2", "r3", "mil"], T_NOT + 0.3); FAM.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.5 }, T_NOT + 0.3));
B.caption("HIS PEOPLE WAITED A CENTURY LONGER", T_CENT + 0.05, T_NOV - 0.2);
// "proclaimed a reservation for the Fort Sill Apache Tribe, the descendants of the prisoners who stayed in Oklahoma"
SEALP("PROCLAIMED", "DEPARTMENT OF THE INTERIOR", T_PROC + 0.05, T_FSAT - 0.1, `left:${(AK[0] - 1490) * 2.5 * 2}px;right:0;top:${Math.round((AK[1] - 845) * 2.5 + 540 - 270)}px;`);   // r2: over the reservation point (camera 1490,845 s 2.5 held)
RINGP(AK, T_PROC + 0.3, 4, 12);
// r3 (both r2 critics): Fort Sill as an EDGE POINTER at the right frame edge (no label or dots on the map), the ring on the pointer
const EDGEPTR = (t, until, top) => { const el = scr0(`<div style="display:flex;align-items:center;gap:12px;font-family:'YT Garamond',Georgia,serif;font-weight:600;font-size:30px;letter-spacing:.2em;color:#e8dca0;text-shadow:0 1px 2px rgba(18,16,8,.9),0 0 8px rgba(18,16,8,.6)">
  FORT SILL, OKLAHOMA<span style="display:inline-flex;align-items:center;justify-content:center;width:50px;height:50px;border:2.5px solid #f3cf5a;border-radius:50%;box-shadow:0 0 6px rgba(255,212,90,.8);font-family:Georgia,serif;font-size:30px;color:#f3cf5a">&rarr;</span></div>`, `right:30px;top:${top}px;`);
  tl.fromTo(el, { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
EDGEPTR(T_FSAT + 0.9, T_ACR - 0.2, 340);
{ const a = [2050, 720], b = [AK[0] + 2, AK[1] - 2], c = [1800, 700], ARC = []; for (let k = 0; k <= 18; k++) { const u = k / 18; ARC.push([(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]); }
  ROUTE_T(ARC, T_DESC + 0.1, 2.6, T_ACR + 0.6, "#bc2528", 3.2); }
// "It was thirty acres of desert in Luna County, New Mexico, near Deming": card, the tiny red tract, labels
const SQ = (c, w, h) => [[c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], [c[0] - w / 2, c[1] + h / 2]];
CARD("30 ACRES", T_30 + 0.05, T_LUNA + 1.6);
TERR_T(SQ(AK, 2.0, 2.0), "british", T_ACR + 0.1, { fin: 0.6 });
RINGP(AK, T_ACR + 0.2, 3, 9);
PLACE_LABEL("FORT SILL APACHE RESERVATION &middot; 2011", AK, T_ACR + 0.4, { size: 24, dy: -62, hold: 3.6 });
PLACE_LABEL("Luna County, New Mexico", AK, T_LUNA + 0.05, { size: 24, dy: 34, hold: 3.2 });
PLACE_LABEL("Deming", DEM, T_DEM + 0.05, { size: 26, dy: -52, hold: 3.0 });
CARD("125 YEARS", T_125 + 0.05, T_SKEL + 2.4);
PLACE_LABEL("Skeleton Canyon", SKEL, T_SKEL + 0.1, { size: 26, dy: 22, hold: 3.4 });
RINGP(SKEL, T_SKEL + 0.2, 4, 14);
// p-2 "called it the start of a long journey home": the parchment note (his words, as spoken)
NOTE("JEFF HAOZOUS &middot; TRIBAL CHAIRMAN", "&ldquo;The start of a long journey home.&rdquo;", T_JOUR - 0.05, T_2023 - 0.15, 690, 52);
// "In twenty twenty-three, the tribe gained about eighteen hundred and eighty acres more": card, the block beside it (label 2023, not "reservation")
CARD("ABOUT 1,880 ACRES", T_1880 + 0.05, T_SEPT - 0.2);
const B23 = [AK[0] + 10.5, AK[1]];
TERR_T(SQ(B23, 18, 14), "british", T_1880 + 0.3, { fin: 0.8 });
PLACE_LABEL("2023", B23, T_1880 + 0.5, { size: 26, dy: -62, hold: 3.4 });
// "it took back fifty-five acres in Arizona, at Cochise Stronghold, back in the old Chiricahua country"
CARD("55 ACRES", T_55 + 0.05, T_COCH - 0.2);
TERR_T(SQ(COCH, 2.7, 2.7), "british", T_COCH + 0.05, { fin: 0.6 });
RINGP(COCH, T_COCH + 0.15, 3, 10);
PLACE_LABEL("COCHISE STRONGHOLD &middot; 2026", COCH, T_COCH + 0.25, { size: 24, dy: -62, hold: 3.4 });
RINGP([1370, 860], T_OLD + 0.6, 26, 52);
// "Geronimo is still buried in Oklahoma": wide; ring + label at Fort Sill
EDGEPTR(T_OKL + 0.05, T_NEVER + 0.2, 470);
// "Five thousand soldiers never caught him. A promise did.": the stamp, then the wax seal + ring on Skeleton Canyon
{ const ST = scr0(`<div style="font-family:Oswald;font-weight:700;font-size:70px;letter-spacing:.16em;color:#b3221c;border:6px solid #b3221c;padding:2px 28px;transform:rotate(-7deg);background:rgba(240,228,200,.14);white-space:nowrap">NEVER CAUGHT &middot; 1886</div>`,
    "left:0;right:0;top:330px;display:flex;justify-content:center;");
  tl.fromTo(ST, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 0.92, scale: 1, duration: 0.3, ease: "power4.in", immediateRender: false }, T_NEVER + 0.3);
  tl.to(ST, { autoAlpha: 0, duration: 0.4 }, T_PROM - 0.15); SFX("hit", T_NEVER + 0.6); }
SEAL_YR = "1886";
SEALP("THE PROMISE", "SKELETON CANYON &middot; 1886", T_PROM + 0.05, T_WHAT - 0.2, "left:0;right:700px;top:190px;");   // r2: clear of the tracts
RINGP(SKEL, T_PROM + 0.4, 4, 16);
// "What do you think: should he have kept running? Tell us in the comments. And if you want to see what happened after the Little Bighorn, that
// film is right here.": the locked engage.final card; the card + dim leave just after the last word: a clean map for the end screen
BW.O.engage.final({ moves: [], tShow: T_WHAT, q: "SHOULD HE HAVE KEPT RUNNING?", ask: "\u00a0", tAsk: T_TELL, sub: "TELL US IN THE COMMENTS",
  extra: "NEXT: AFTER THE LITTLE BIGHORN", tExtra: T_AFTER, until: T_LASTW + 0.3 });
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL);
  Object.assign(EF.querySelector(".tt").style, { fontSize: "66px", whiteSpace: "normal", overflow: "visible" });
  const ex = EF.querySelector(".ex"); if (ex) Object.assign(ex.style, { fontSize: "36px", letterSpacing: ".12em", color: "#f4eedd", marginTop: "18px" }); }
SFX("hit", T_WHAT + 0.05); SFX("tick", T_TELL + 0.05);
if (GD.var.audit) LABEL_AUDIT([3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75], { show: true });
}
