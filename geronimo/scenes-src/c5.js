// C5 (c-5), Battle 29 "Geronimo Was Never Caught". Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py c5 skel c-5 c-5 --borrow
// Model: scenes-src-lb-ref/c5.js (the title: the shot dims, BW.goldTitle + its subtitle; NO name slam here).
// NOTE (LOCK.md 2): a gold-title scene can crash the local snapshot ("Target closed"): judge the title from a rendered mp4.
// Map `skel` (z12): the surrender bluff 1460,675 at the canyon mouth; the wash runs down from the north to the bluff and on east up the canyon (canyon
//   point 1568,708); the surrender camp: 3 blue boxes west of the bluff, the band's 3 greyed red boxes beside it (fix full r1, critic A 9a).
// Voice (voice_kokoro.wav silences + char timing, scene s = film s - 105.51): "Everyone remembers the chase." 0.12-1.93 | pause | "This is the story of how
//   it really ended," 2.48-5.04 ("how it really ended" ~3.85) | pause | "and of the twenty-seven years that came after it," 5.42-8.00 ("twenty-seven"
//   ~6.0) | "for him" 8.26-8.79 | "and for his people." 9.04-9.92 | silence to 11.47 (then CHAPTER 1).
// (the gold title fades in ~0.5 s before its tOn: tOn = "how it really ended" + 0.5 puts the letters on the words, as littlebighorn c5 / hancock hook-b fix1)
// Beats: frame 0 = Skeleton Canyon in the evening light (LIVING dusk from frame 0), empty, a slow drift down to the canyon mouth; "Everyone remembers the
//   chase": THE ARMIES returns (both colours) and a pale gold ring breathes once on the surrender bluff (no label); "This is the story": the evening light
//   runs down the wash and up the canyon as a travelling glint (twice); "how it really ended": the key steps out, the shot dims, the gold title GERONIMO
//   WAS NEVER CAUGHT; "the twenty-seven years": its subtitle SO WHY DID HE DIE A PRISONER?; the camera keeps drifting under the title.
{
const P = "c-5";
const _p = [at(P, "Everyone remembers the chase"), at(P, "This is the story"), at(P, "how it really ended"), at(P, "twenty-seven years"), at(P, "for his people")];   // (the phrases, checked to exist)
const W_ = { chase: 0.12, story: 2.48, ended: 3.85, years: 6.0, him: 8.26, people: 9.04 };   // measured onsets
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "dusk", lightK: 0.35 });
camera([[0, 1420, 610, 2.4], [W_.story, 1455, 660, 2.25, "sine.inOut"], [W_.ended + 0.3, 1495, 690, 2.05, "sine.inOut"], [END, 1525, 705, 1.92, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// plaque: the date of the surrender (c3's last plate; no day spoken); it steps out with the title
{ const PQ = BW.dateNow("SEPT. 1886"); tl.to(PQ, { autoAlpha: 0, duration: 0.4 }, W_.ended - 0.1); }
// "Everyone remembers the chase": a pale gold ring breathes once on the surrender bluff (no label: the place is not named here)
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", 1460); c.setAttribute("cy", 675); c.setAttribute("r", 14);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.4 }, W_.chase + 0.8);
  tl.fromTo(c, { attr: { r: 14 } }, { attr: { r: 30 }, duration: 1.4, ease: "sine.out", immediateRender: false }, W_.chase + 0.8);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, W_.chase + 1.9); }
// "This is the story": the evening light travels down the wash to the bluff and on up the canyon (two glints)
{ const RL = [[1380, 470], [1387, 573], [1400, 588], [1425, 598], [1445, 633], [1460, 675], [1472, 698], [1485, 708], [1515, 710], [1550, 708], [1572, 708], [1610, 704]];
  let L = 0; for (let i = 1; i < RL.length; i++) L += Math.hypot(RL[i][0] - RL[i - 1][0], RL[i][1] - RL[i - 1][1]);
  const d = "M" + RL.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  [[W_.story + 0.1, 2.4, 40, 3.0, 0.95], [W_.story + 1.4, 2.2, 26, 2.2, 0.7]].forEach(([t, dur, dash, w, op]) => {
    const g = document.createElementNS(NSs, "path"); Object.entries({ d, fill: "none", stroke: "#fff0c0", "stroke-width": w, "stroke-linecap": "round", opacity: 0,
      "stroke-dasharray": `${dash} ${L + 200}`, "stroke-dashoffset": dash }).forEach(([k, v]) => g.setAttribute(k, v));
    g.style.filter = "drop-shadow(0 0 4px rgba(255,214,120,.95))"; OVL.appendChild(g);
    tl.to(g, { attr: { opacity: op }, duration: 0.35 }, t);
    tl.fromTo(g, { attr: { "stroke-dashoffset": dash } }, { attr: { "stroke-dashoffset": -L }, duration: dur, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(g, { attr: { opacity: 0 }, duration: 0.4 }, t + dur - 0.4); }); }
// fix full r1 (critic A 9a): the surrender camp at dusk, as c3 left it: the soldiers' camp west of the bluff, the band beside it (greyed: arms laid down)
{ const BLK = (id) => B.units[id].el.querySelector(".blk");
  [["b0", [1418, 680], "cavalry"], ["b2", [1346, 636], "cavalry"], ["b1", [1388, 724], "infantry"]].forEach(([id, p, ty]) => UNIT(id, "allies", p, ty, { ech: "", t: 0 }));
  [["r0", [1446, 712]], ["r1", [1498, 722]], ["r2", [1550, 706]]].forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "", t: 0 }); gsap.set(BLK(id), { scale: 0.82, filter: "saturate(0.45) brightness(0.92)" }); });
  tl.to(["b0", "b1", "b2", "r0", "r1", "r2"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.5 }, W_.ended - 0.15); }   // out under the title (no boxes through the gold letters)
// THE ARMIES returns on "the chase" (both sides); it steps out for the title (one big thing at a time)
BW.legend(W_.chase + 0.9, W_.ended - 0.3, [{ name: "US Army", color: "#2c57b7" }, { name: "Chiricahua Apache", color: "#bc2528" }]);
// "how it really ended": the shot dims, the gold title; "the twenty-seven years": the subtitle
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, W_.ended - 0.05);
SFX("hit", W_.ended + 0.1);
const GNAME = " ".repeat(4) + "GERONIMO WAS NEVER CAUGHT" + " ".repeat(4);
BW.goldTitle(GNAME, W_.ended + 0.5, END + 5, { y: 470, w: 1800, tGrow: W_.ended + 0.95, sub: ["SO WHY DID HE DIE A PRISONER?", W_.years] });
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7, 9], { show: true });
}
