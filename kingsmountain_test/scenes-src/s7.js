// S7 (k-7), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s7 kmwide k-7 k-7 --borrow
// Model: littlebighorn/scenes-src/c5.js (the shot dims, BW.goldTitle + its subtitle, NO slam) and k1a.js (the chapter title card).
// NOTE (LOCK.md 2): a gold-title scene can crash the local snapshot ("Target closed"): judge the title from a rendered mp4.
// The scene runs to the end of the film (timing.json duration 121.46 s = scene 13.54 s; the last word ends at 12.12: a 1.4 s tail is inside it).
// Map `kmwide` wide: Kings Mountain 1787,1040; Biggerstaff's 1140,509. No units (both armies are in the title).
// FACTS (FACT_NOTES 19): "fire and sword" = Shelby's 1823 account of Ferguson's message ("as one of the victors told it").
// Voice (word_times.json, scene s = film s - 107.92): "Everyone remembers who won at Kings Mountain." 0.13-2.69 ("Kings Mountain" 1.81) | pause |
//   "This is the story of what happened next," 3.27-5.3 ("what happened next" 4.46) | "to both armies." 5.34-6.61 | pause | "And it begins,"
//   7.08-7.93 | "as one of the victors told it," 8.26-9.6 | "with a threat:" 9.70-10.30 | pause | "fire and sword." 10.81-12.12 | to 13.54.
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = the whole border country in daylight, still, the plaque 1780; "who won at Kings
//   Mountain" 1.81: the label on the ridge + a pale gold ring; "This is the story" 3.27: the shot dims, a slow push; "what happened next" 4.46:
//   the gold title WHAT HAPPENED NEXT; "to both armies" 5.34: its subtitle TO BOTH ARMIES; "with a threat" 9.70: the title leaves;
//   "fire and sword" 10.81: the chapter card CHAPTER 1 / FIRE AND SWORD lands ON the phrase (the slam's hit frame = the onset), alone to the end.
{
const P = "k-7";
const _p = [at(P, "who won at Kings Mountain"), at(P, "This is the story of what happened next"), at(P, "to both armies"), at(P, "And it begins"),
  at(P, "with a threat"), at(P, "fire and sword")];   // (the phrases, checked to exist)
const W_ = { km: 1.81, story: 3.27, next: 4.46, both: 5.34, begins: 7.08, threat: 9.70, fire: 10.81 };   // measured onsets (scene s)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
camera([[0, 1560, 840, 1.0], [W_.story, 1548, 834, 1.04, "sine.inOut"], [W_.threat, 1500, 810, 1.26, "none"], [END, 1490, 806, 1.34, "none"]]);   // r2 (critic B 9): a steady push-in under the title (nothing holds still)
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// plaque: the year; it steps out with the title
{ const PQ = BW.dateNow("1780"); tl.to(PQ, { autoAlpha: 0, duration: 0.4 }, W_.next - 0.5); }
// "who won at Kings Mountain": the label on the ridge + a pale gold ring that breathes once
const KM = [1787, 1040];
PLACE_LABEL("Kings Mountain", KM, W_.km, { size: 34, dy: 26, hold: W_.next - 0.6 - W_.km });
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", KM[0]); c.setAttribute("cy", KM[1]); c.setAttribute("r", 12);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.4, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.3 }, W_.km);
  tl.fromTo(c, { attr: { r: 12 } }, { attr: { r: 26 }, duration: 1.4, ease: "sine.out", immediateRender: false }, W_.km);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, W_.km + 1.3); }
// "This is the story of": the shot dims; "what happened next": the gold title; "to both armies": the subtitle
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, immediateRender: false }, W_.story + 0.3);
// (the gold title fades in over ~0.5 s up to its tOn; sheet r1 with tOn = phrase + 0.3: faint at 4.33, half at 4.47, full at 4.8; r2 = phrase + 0.15)
const GNAME = " ".repeat(2) + "WHAT HAPPENED NEXT" + " ".repeat(2);
BW.goldTitle(GNAME, W_.next + 0.15, W_.threat + 0.1, { y: 470, w: 1500, tGrow: W_.next + 0.6, sub: ["TO BOTH ARMIES", W_.both - 0.1] });
// "fire and sword": the chapter title card, alone to the end (slam 0.24 s: started so that its hit frame is the onset)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">FIRE AND SWORD</div></div>`,
  "left:0;right:0;top:400px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, W_.fire - 0.22, { from: 1.6, shake: 4 });
}
