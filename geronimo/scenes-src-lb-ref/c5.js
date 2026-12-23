// C5 (c-5), Battle 27 "After the Little Bighorn". Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py c5 lbh c-5 c-5 --borrow
// Model: scenes-src-hancock-ref/hook-b.js (the title: the shot dims, BW.goldTitle + its subtitle; NO name slam here).
// NOTE (LOCK.md 2): a gold-title scene can crash the local snapshot ("Target closed"): judge the title from a rendered mp4.
// Map `lbh`: Last Stand Hill 1182,224; Calhoun Hill 1295,329; the river below the ridge (west); no units (the empty ridge, after the battle).
// Voice (voice_kokoro.wav silences, scene s = film s - 78.58): "Everyone knows how the battle ended." 0.13-2.17 | pause | "This is the story of
//   what happened next, to both sides." 2.77-5.94 ("both sides" ~5.2) | pause | "Not the battle." 6.36-7.10 | pause | "Everything that came after
//   it." 7.58-9.04 | silence to 10.62 (then CHAPTER 1).
// (the gold title fades in ~0.5 s before its tOn: tOn = "Not the battle" + 0.5 puts the letters on the words, as hancock hook-b fix1)
// Beats: frame 0 = the ridge in the evening light (LIGHT dusk from frame 0), empty, the river glinting below; a slow drift down the ridge from Last
//   Stand Hill toward the river ("Everyone knows how the battle ended"); "the story of what happened next": the camera turns away from the ridge
//   and drifts south over the empty valley (the village gone); "to both sides": THE ARMIES returns (both colours); "Not the battle": the key steps
//   out, the shot dims, the gold title THE LAKOTA WON; "Everything that came after it": its subtitle SO WHY DID THEY LOSE EVERYTHING?
{
const P = "c-5";
const _p = [at(P, "Everyone knows how the battle ended"), at(P, "This is the story of what happened next"), at(P, "to both sides"), at(P, "Not the battle"),
  at(P, "Everything that came after it")];   // (the phrases, checked to exist)
const W_ = { knows: 0.13, story: 2.77, both: 5.2, notb: 6.36, every: 7.58 };   // measured onsets
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "dusk", lightK: 0.35 });
camera([[0, 1205, 285, 2.45], [W_.story, 1250, 380, 2.2, "sine.inOut"], [W_.notb, 1340, 560, 1.9, "sine.inOut"], [END, 1360, 600, 1.85, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// plaque: the year of the battle (no day spoken here); it steps out with the title
{ const PQ = BW.dateNow("1876"); tl.to(PQ, { autoAlpha: 0, duration: 0.4 }, W_.notb - 0.1); }
// "Everyone knows how the battle ended": a pale gold ring breathes once on Last Stand Hill (no label: the place is not named)
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", 1182); c.setAttribute("cy", 224); c.setAttribute("r", 14);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.4 }, W_.knows + 0.9);
  tl.fromTo(c, { attr: { r: 14 } }, { attr: { r: 26 }, duration: 1.4, ease: "sine.out", immediateRender: false }, W_.knows + 0.9);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, W_.knows + 2.0); }
// fix full r2 (critic B: dead air at c-5 78.6-84.8): "This is the story of what happened next": the evening light runs down the Little Bighorn below the
//   ridge as a travelling glint (the empty valley, the village gone), then a second, softer one; something new every 2-3 s up to the title
{ const RL = [[45.5349, -107.41194], [45.53497, -107.41139], [45.53493, -107.4099], [45.53547, -107.40907], [45.53634, -107.4086], [45.53679, -107.40861], [45.53769, -107.40978],
    [45.53825, -107.41017], [45.53909, -107.41001], [45.54048, -107.40989], [45.5419, -107.41034], [45.54359, -107.41174], [45.5446, -107.41259], [45.54486, -107.41298],
    [45.54586, -107.41522], [45.54642, -107.4159], [45.54712, -107.41635], [45.54794, -107.41693], [45.54834, -107.41725], [45.54898, -107.41917], [45.54838, -107.42059],
    [45.54863, -107.42144], [45.54981, -107.42208], [45.55038, -107.42217], [45.55172, -107.42261], [45.55242, -107.42323], [45.55308, -107.4237], [45.5542, -107.4243],
    [45.55495, -107.4254], [45.55611, -107.42782], [45.55703, -107.429], [45.55797, -107.42956], [45.55833, -107.43059], [45.55824, -107.43098], [45.558, -107.43106],
    [45.55657, -107.43069], [45.55626, -107.43102], [45.55591, -107.43181], [45.55579, -107.43282], [45.55592, -107.43361]].map(([a, b]) => LYT(a, b)).reverse();   // north -> south (toward the camera's drift)
  let L = 0; for (let i = 1; i < RL.length; i++) L += Math.hypot(RL[i][0] - RL[i - 1][0], RL[i][1] - RL[i - 1][1]);
  const d = "M" + RL.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  [[W_.story + 0.15, 2.6, 46, 3.2, 0.95], [W_.story + 1.6, 2.4, 30, 2.4, 0.7]].forEach(([t, dur, dash, w, op]) => {
    const g = document.createElementNS(NSs, "path"); Object.entries({ d, fill: "none", stroke: "#fff0c0", "stroke-width": w, "stroke-linecap": "round", opacity: 0,
      "stroke-dasharray": `${dash} ${L + 200}`, "stroke-dashoffset": dash }).forEach(([k, v]) => g.setAttribute(k, v));
    g.style.filter = "drop-shadow(0 0 4px rgba(255,214,120,.95))"; OVL.appendChild(g);
    tl.to(g, { attr: { opacity: op }, duration: 0.35 }, t);
    tl.fromTo(g, { attr: { "stroke-dashoffset": dash } }, { attr: { "stroke-dashoffset": -L }, duration: dur, ease: "sine.inOut", immediateRender: false }, t);
    tl.to(g, { attr: { opacity: 0 }, duration: 0.4 }, t + dur - 0.4); }); }
// "to both sides": THE ARMIES returns; it steps out for the title (one big thing at a time)
BW.legend(W_.both, W_.notb - 0.25, [{ name: "US Army", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", color: "#bc2528" }]);
// "Not the battle": the shot dims, the gold title; "Everything that came after it": the subtitle
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, W_.notb - 0.05);
SFX("hit", W_.notb + 0.1);
const GNAME = " ".repeat(3) + "THE LAKOTA WON" + " ".repeat(3);
BW.goldTitle(GNAME, W_.notb + 0.5, END + 5, { y: 470, w: 1500, tGrow: W_.notb + 0.95, sub: ["SO WHY DID THEY LOSE EVERYTHING?", W_.every] });
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7, 9], { show: true });
}
