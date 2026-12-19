// K5B (ch5-2b), Battle 27 "After the Little Bighorn", CHAPTER 5 THE WINTER WAR: autumn 1876, the Army disarms the agency Lakota who never fought
// (Red Cloud's and Red Leaf's camps, ~22-23 Oct 1876; the Missouri agencies the same month). Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k5b plains ch5-2b ch5-2b --borrow
// Map `plains` (z7, 1.17 px/km). Map px (kit/PLACES.md): Red Cloud Agency / Camp Robinson 1492,1182; Spotted Tail Agency 1555,1160; Standing Rock
//   1747,747; Cheyenne River Agency (44.75N 100.45W, LYT) 1764,921. Red Cloud's camp (Chadron Creek, ~40 km NE of the agency) ~1522,1146,
//   schematic; the bands still out (Powder River country) ~1250-1330, 760-880, schematic.
// FACTS (FACT_NOTES 79-84, FACTCHECK_A ch5-2b): Mackenzie's troops surrounded Red Cloud's and Red Leaf's camps ~22-23 Oct 1876 and took their horses
//   and guns; the Missouri agencies (Standing Rock, Cheyenne River) were disarmed by Terry's troops the same autumn. Red Cloud signed the 1868
//   treaty. "Red Cloud removed as head chief" NOT shown (unconfirmed). Red Cloud = a name TAG on a red box only. Plaque: "FALL 1876" on "That
//   autumn" (no month is spoken; "AUTUMN 1876" overflows the plaque).
// Voice (voice silences, scene s): pauses 4.64-5.36, 5.94-6.36, 10.08-10.48, 14.52-15.40, 16.44-16.78, 19.16-19.54, 20.14-20.80, 22.04-22.54,
//   25.52-end 26.33.
// Beats: frame 0 = the agencies wide (plaque 9 SEPTEMBER 1876 from k5a); "the Army turned on the Lakota": blue boxes at Camp Robinson and on the
//   Missouri; "never left the agencies at all": red boxes at the four agencies, gold rings; "That autumn": plaque FALL 1876; "troops surrounded
//   the camps": the blue boxes close round the camps (Missouri + Red Cloud), the camera pushes onto Red Cloud's camp; "Red Cloud": tag; "had not
//   fought at the Little Bighorn": caption; "took away their horses and their guns": horse and rifle marks slide from the red boxes to the blue,
//   the red boxes shrink and dim, card HORSES AND GUNS TAKEN; "the treaty of eighteen sixty-eight": wax seal 1868 / FORT LARAMIE TREATY; "The
//   message was simple": the camera pulls back wide; "which side of the war": the bands still out in the west pulse with the agency bands,
//   caption IT NO LONGER MATTERED WHICH SIDE.
{
const P = "ch5-2b";
const T_SAME = at(P, "At the same time"), T_TURN = at(P, "the Army turned on"), T_NEVER = at(P, "never left the agencies"), T_AUT = at(P, "That autumn"),
  T_SURR = at(P, "troops surrounded"), T_RC = at(P, "the camps of Red Cloud"), T_OTHER = at(P, "other agency chiefs"), T_NOTF = at(P, "had not fought"),
  T_TOOK = at(P, "took away their horses"), T_GUNS = at(P, "and their guns"), T_HIM = at(P, "Red Cloud himself"), T_1868 = at(P, "eighteen sixty-eight"),
  T_MSG = at(P, "The message was simple"), T_SIDE = at(P, "It no longer mattered");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const AG = { rc: [1492, 1182], st: [1555, 1160], cr: [1764, 921], sr: [1747, 747] }, RCC = [1522, 1146];
camera([[0, 1620, 975, 1.38], [T_TURN, 1625, 970, 1.42, "sine.inOut"], [T_SURR + 0.3, 1620, 975, 1.42, "sine.inOut"], [T_RC + 1.2, 1522, 1140, 2.7, "power2.inOut"],
  [T_HIM, 1522, 1142, 2.8, "sine.inOut"], [T_MSG - 0.1, 1520, 1140, 2.75, "sine.inOut"], [T_MSG + 1.5, 1500, 960, 1.22, "power2.inOut"], [END, 1490, 955, 1.2, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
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
BW.dateNow("9 SEPTEMBER 1876");
BW.date("FALL 1876", T_AUT + 0.05); SFX("tick", T_AUT + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// "the Army turned on the Lakota": blue boxes at Camp Robinson and on the Missouri (Standing Rock, Cheyenne River)
const BL0 = { b1: [1440, 1236], b2: [1470, 1262], b3: [1826, 958], b4: [1810, 790] };
Object.entries(BL0).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: 0.25 + i * 0.12 }));
BW.legend(0.9, END + 1, [{ name: "US Army", sub: "the agency troops", color: "#2c57b7" }, { name: "Lakota", sub: "the agency bands", color: "#bc2528" }]);
// "who had never left the agencies at all": red boxes at the agencies, gold rings (Red Cloud's camp north-east of his agency)
const RD = { rc1: RCC, rc2: [1552, 1124], a3: [1722, 902], a4: [1716, 722] };
Object.entries(RD).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_NEVER + 0.05 + i * 0.12, ...(id === "rc1" ? { name: "RED CLOUD", nameAt: T_RC + 0.3 } : {}) }));
TAGOUT("rc1", T_MSG + 0.6);
[AG.rc, AG.st, AG.cr, AG.sr].forEach((p, i) => RING(p, 22, T_NEVER + 0.1 + i * 0.12, T_AUT + 0.6));
// "troops surrounded the camps": the blue boxes close round the camps (stop ~45 screen px off)
const SURR = { b1: [1490, 1154], b2: [1532, 1182], b3: [1790, 932], b4: [1772, 704] };
Object.entries(SURR).forEach(([id, q], i) => march(id, [BL0[id], q], T_SURR + 0.1 + i * 0.1, T_RC + 1.0 - T_SURR, { trail: false, dustSize: 6, dustOp: 0.4 }));
// a third blue box comes round the north of Red Cloud's camp (the ring closes)
UNIT("b5", "allies", [1580, 1080], "cavalry", { ech: "", t: T_SURR + 0.2 }); march("b5", [[1600, 1080], [1584, 1112]], T_SURR + 0.4, T_RC + 0.8 - T_SURR, { trail: false, dustSize: 6, dustOp: 0.4 });
// "the camps of Red Cloud": tag on his name
PLACE_LABEL("Red Cloud Agency", AG.rc, T_RC + 0.6, { size: 22, dy: 30 });
// "men who had not fought at the Little Bighorn": caption
B.caption("THEY HAD NOT FOUGHT AT THE LITTLE BIGHORN", T_NOTF + 0.05, T_TOOK - 0.1);
// "took away their horses and their guns": horse and rifle marks slide from the red boxes to the blue; the red boxes shrink and dim
const HORSE = `<svg width="9" height="6" viewBox="-5 -3 10 6"><ellipse rx="4.4" ry="2.4" fill="#4a321c" stroke="#e6d7b0" stroke-width=".9"/></svg>`;
const GUN = `<svg width="10" height="4" viewBox="-5 -2 10 4"><line x1="-4.5" y1="0.8" x2="4.5" y2="-0.8" stroke="#1d160c" stroke-width="1.6" stroke-linecap="round"/><line x1="-4.5" y1="0.8" x2="4.5" y2="-0.8" stroke="#e6d7b0" stroke-width=".5"/></svg>`;
const TAKE = (svg, from, to, t) => { const el = GG.pin(svg, from[0], from[1], {}); gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: 1, duration: 0.2 }, t); tl.to(el, { x: to[0] - from[0], y: to[1] - from[1], duration: 1.4, ease: "power1.inOut" }, t + 0.1); tl.to(el, { autoAlpha: 0, duration: 0.4 }, t + 1.4); };
for (let k = 0; k < 10; k++) { const h = (n) => { const v = Math.sin((k * 5 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const src = k % 2 ? RD.rc2 : RCC, dst = [SURR.b1, SURR.b2, [1584, 1112]][k % 3];
  TAKE(HORSE, [src[0] + 12 * (h(1) - 0.5), src[1] + 10 * (h(2) - 0.5)], [dst[0] + 6 * (h(3) - 0.5), dst[1] + 6 * (h(4) - 0.5)], T_TOOK + 0.05 + 0.1 * k);
  TAKE(GUN, [src[0] + 12 * (h(5) - 0.5), src[1] + 10 * (h(6) - 0.5)], [dst[0] + 6 * (h(7) - 0.5), dst[1] + 6 * (h(8) - 0.5)], T_GUNS + 0.05 + 0.1 * k); }
["rc1", "rc2", "a3", "a4"].forEach((id, i) => tl.to(BLK(id), { scale: 0.8, opacity: 0.75, duration: 0.6 }, T_GUNS + 0.5 + 0.06 * i));
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:72px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">HORSES AND GUNS TAKEN</div>`, "", 860, T_GUNS + 0.6, T_HIM - 0.15);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_GUNS + 0.7); }
// "Red Cloud himself, who had signed the treaty of eighteen sixty-eight": his box pulses, the wax seal
PULSE(BLK("rc1"), T_HIM + 0.1, 1.25);
SEAL("1868", "FORT LARAMIE TREATY", "left:1240px;top:240px;", T_1868 + 0.02, T_MSG + 0.2);
// "The message was simple. It no longer mattered which side of the war you had been on": wide; the bands still out pulse with the agency bands
hideU(["b1", "b2", "b3", "b4", "b5"], T_MSG + 0.4);
const OUT = { o1: [1260, 770], o2: [1330, 840], o3: [1240, 880] };
Object.entries(OUT).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_MSG + 0.6 + i * 0.12 }));
[...Object.keys(OUT), "rc1", "rc2", "a3", "a4"].forEach((id, i) => PULSE(BLK(id), T_SIDE + 0.15 + i * 0.07, 1.22));
B.caption("IT NO LONGER MATTERED WHICH SIDE", T_SIDE + 0.1, END - 0.1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 25], { show: true });
}
