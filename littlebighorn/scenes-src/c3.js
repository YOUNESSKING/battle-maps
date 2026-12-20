// C3 (c-3), Battle 27 "After the Little Bighorn". Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py c3 plains c-3 c-3 --borrow
// Map `plains` (z7, 1.17 px/km). Map px: LBH 1129,815; Black Hills centre ~1484,1010 (the hatch polygon = the real Black Hills outline in lat/lon, BH_LL below, an organic oval
//   ~103.27-104.06 W, 43.42-44.60 N; fix r2, critic A 4: no rectangle);
//   Fort Robinson 1489,1183; Spotted Tail Agency 1555,1160; Fort Randall 1936,1137; Standing Rock 1747,747.
// FACTS (FACT_NOTES part1 F + part2; OWNER_DECISIONS 2-3): the Act of 28 Feb 1877 took the Black Hills (~7.3 million acres, "more than seven
//   million acres" as spoken), land the 1868 Fort Laramie Treaty had promised; within a few years: Crazy Horse dead (Camp Robinson, Sept 1877),
//   Sitting Bull a prisoner of war (Fort Randall, 1881-83), the rest on the agencies' rations. No leader is named in this paragraph: no tags.
// Voice (voice_kokoro.wav silences, scene s = film s - 38.06): "And yet eight months later," 0.11-1.35 | "by an act of Congress," 1.69-2.94 |
//   "the United States took the Black Hills," 3.38-5.45 ("took" ~4.5, "Black Hills" ~4.9) | "more than seven million acres of the land the Lakota
//   had been promised forever." 5.91-10.20 ("seven million acres" ~6.4, "promised forever" ~9.2) | "Within a few years," 11.02-12.12 | "the men who
//   beat Custer were dead," 12.49-14.27 ("were dead" ~13.6) | "in prison," 14.42-15.04 | "or living on the charity of the government that had
//   beaten them." 15.46-18.55 ("charity" ~16.3, "the government" ~16.9) | silence to 19.38 (then the archive c-4).
// Beats: a white flash cut onto `plains`: the Black Hills in red hatching (Lakota land by the 1868 treaty), the warriors' boxes at the Little
//   Bighorn; plaque 1876 -> 1877 on "eight months later"; the camera travels to the hills; "act of Congress": the wax seal ACT OF CONGRESS · 1877
//   slams; "took": the hatching turns BLUE (FORM 1, slow: ground changes hands), the label BLACK HILLS on its word; "seven million acres": card
//   MORE THAN 7,000,000 ACRES; "Within a few years": the camera pulls back over the plains, the four red boxes leave the Little Bighorn; "were
//   dead": the box at Camp Robinson greys and fades, tag DEAD; "in prison": the box at Fort Randall turns grey, tag PRISON; "living on the charity of the
//   government": the boxes at the Spotted Tail and Standing Rock agencies turn grey, tag AGENCY on each (fix r2: no unexplained supply boxes).
{
const P = "c-3";
const _p = [at(P, "eight months later"), at(P, "act of Congress"), at(P, "took the Black Hills"), at(P, "Black Hills"), at(P, "seven million acres"),
  at(P, "Within a few years"), at(P, "the men who beat Custer"), at(P, "were dead"), at(P, "in prison"), at(P, "charity of the government")];   // (the phrases, checked to exist)
const W_ = { later: 0.11, act: 1.69, took: 4.16, bh: 4.6,   // fix r2 (critic B 14): "took" 4.16, "Black Hills" 4.6 (whisper)
  acres: 6.4, forever: 9.2, few: 11.02, men: 12.49, dead: 13.6, prison: 14.42, charity: 16.3, govt: 16.9 };
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
const C0 = [1400, 960, 1.45], CH = [1486, 1012, 2.6], CW = [1600, 965, 1.28];
camera([[0, ...C0], [0.4, 1404, 962, 1.47], [W_.act + 0.2, 1450, 990, 1.9, "power2.inOut"], [W_.took - 0.3, ...CH, "power2.inOut"], [W_.forever, 1488, 1014, 2.7, "sine.inOut"],
  [W_.few - 0.1, 1488, 1014, 2.68, "sine.inOut"], [W_.men + 0.3, ...CW, "power2.inOut"], [END, 1604, 968, 1.3, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const BLK = (id) => B.units[id].el.querySelector(".blk");
// the white flash cut (the cold open jumps from the battlefield to the plains)
{ const WF = scr0("", "inset:0;background:#f6f1e4;"); gsap.set(WF, { autoAlpha: 0.95 }); tl.to(WF, { autoAlpha: 0, duration: 0.32, ease: "power2.out" }, 0.02); SFX("whoosh", 0.0); }
// plaque: 1876 at frame 0 (year only), 1877 on "eight months later"
BW.dateNow("1876");
BW.date("1877", W_.later + 0.3); SFX("tick", W_.later + 0.4);
// ---------------------------------------------------------------------------------------------------------------------------------
// the Black Hills: red hatching (Lakota land by the 1868 treaty) from frame 0; "took": it turns blue (FORM 1, slow) and stays
// fix r2 (critic A 4): the real Black Hills outline (the uplift inside the Red Valley ring, lat/lon; the same LLYT outline serves k4d on `hills`),
//   ~103.25-104.06 W, 43.42-44.60 N (west side on the Dakota line, the 1868 reservation's edge): an organic oval, no rectangle
const BH_LL = [[44.60, -103.88], [44.56, -103.66], [44.45, -103.48], [44.27, -103.34], [44.07, -103.27], [43.86, -103.29], [43.66, -103.35], [43.50, -103.46],
  [43.42, -103.61], [43.45, -103.80], [43.58, -103.95], [43.80, -104.04], [44.05, -104.06], [44.30, -104.05], [44.50, -104.00]];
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
const BHILLS = LLYT(BH_LL);
const HR = TERR_T(BHILLS, "british", 0, { out: W_.took + 0.2, fout: 1.6 });
const HB = TERR_T(BHILLS, "allies", W_.took, { fin: 1.6 });
SFX("hit", W_.took + 0.1);
PLACE_LABEL("Black Hills", [1470, 1012], W_.bh, { size: 30, dy: -14 });
// "act of Congress": the wax seal (screen, right of the hills)
{ let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const SEAL = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1877</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc">ACT OF CONGRESS</div></div>`,
    "left:1240px;top:300px;");
  tl.fromTo(SEAL, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, W_.act + 0.05);
  tl.to(SEAL, { autoAlpha: 0, duration: 0.4 }, W_.acres - 0.35); SFX("hit", W_.act + 0.37); K.shake(W_.act + 0.37, 3, 0.25); }
// "seven million acres": the card (alone: the seal is gone)
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">MORE THAN 7,000,000 ACRES</div>`, "", 860, W_.acres + 0.05, W_.few - 0.4);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// THE ARMIES (units on screen)
const ARMIES = [{ name: "US Army", sub: "the government", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the warriors", color: "#bc2528" }];   // fix r2 (critic B 7): no phrase before its words
BW.legend(0, W_.acres - 0.2, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(W_.few + 0.2, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// the warriors at the Little Bighorn (frame 0); "Within a few years": they leave for their fates (paths never cross)
const RW = { a: [1150, 840], b: [1210, 862], c: [1270, 830], d: [1330, 870] };
// fix r2 (critic B 8): each fate gets a small tag on its word (DEAD / PRISON / AGENCY), one at a time
const TAGS = { a: ["DEAD", 13.72], d: ["PRISON", 14.5], b: ["AGENCY", 16.4], c: ["AGENCY", 16.6] };
Object.entries(RW).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "", name: TAGS[id][0], nameAt: TAGS[id][1] }));
gsap.set(Object.keys(RW).map((id) => BLK(id)), { scale: 0.9 });
const FATE = { a: [1458, 1160], b: [1552, 1148], c: [1740, 760], d: [1922, 1130] };   // Camp Robinson (beside the painted fort, off it), Spotted Tail Agency, Standing Rock, Fort Randall
const VIA = { a: [[1292, 960], [1342, 1090]], b: [[1420, 905], [1560, 982]] };   // a: south-west of the hills, b: round their north end (no box over the painted hills / grass)   // fix r2 (critic A 14): Camp Robinson's rider goes round the painted grass west of the hills
const ARR = { a: W_.dead - 0.3, b: W_.charity - 0.6, c: W_.charity - 0.3, d: W_.prison - 0.2 };
Object.entries(FATE).forEach(([id, q], i) => { const p = RW[id], t0 = W_.few + 0.3 + 0.12 * i;
  march(id, [p, ...(VIA[id] || [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]]), q], t0, ARR[id] - t0, { trail: false, dustSize: 6, dustOp: 0.35 }); });
// "were dead": the box at Camp Robinson greys and fades away (no marks, no slam; fix r2, critic A 13: a plain fade leaves no glow square behind)
BW.captured("a", W_.dead + 0.1, 0.5); tl.to(B.units.a.el, { autoAlpha: 0.35, duration: 1.4, ease: "sine.inOut" }, W_.dead + 0.6);
// "in prison": Fort Randall, grey
BW.captured("d", W_.prison + 0.1, 0.6);
// "living on the charity of the government": the agencies, grey, tagged AGENCY
BW.captured("b", W_.charity + 0.05, 0.6); BW.captured("c", W_.charity + 0.25, 0.6);
// (fix r2, critic A 14 / B 8: the unexplained blue "supply" wheel boxes are gone; the AGENCY tags say it)
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19], { show: true });
}
