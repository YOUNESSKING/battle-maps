// K3B (ch3-3), Battle 27 "After the Little Bighorn", CHAPTER 3: the news reaches the East in the middle of the Centennial (4-6 July 1876).
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called). No unit boxes (the moored steamer only):
// no THE ARMIES.
// Build (from littlebighorn/): python3 kit/build_scene.py k3b usa ch3-3 ch3-3 --borrow
// Map `usa` (z6, 0.55 px/km). Map px (kit/PLACES.md + the usa bake): Bismarck 995,503, St. Paul 1345,625, Chicago 1594,817, New York 2214,888,
//   Philadelphia 2161,933 (Centennial grounds 2159,932), Washington 2076,996 (all painted unlabelled towns); telegraph bends (LYT of the cities):
//   Fargo 1177,499, Toledo 1780,831, Cleveland 1864,841, Buffalo 1992,755, Albany 2226,770.
// FACTS (FACT_NOTES 1 "Telegraph" + the script): 4 July 1876 = the US centennial; the Centennial Exposition in Philadelphia (the telephone shown
//   there); the news reached the East on 6 July. Bismarck sent it east by telegraph (to the New York Herald): the line runs Bismarck - St. Paul -
//   Chicago - New York, then on to Philadelphia and Washington (the line is drawn as one telegraph route, not a surveyed wire).
// Voice (scene s; pauses 1.83-2.40, 4.94-5.28, 7.99-8.46, 9.36-9.63, 13.90-14.31, 17.41-17.82, 19.13-19.50, 21.98-22.75, 24.06-24.40, 27.12-):
//   "could not have been worse" ~0.7 | "fourth of July" ~2.8 | "one hundred years old" ~7.0 | "In Philadelphia" ~8.4 | "tens of thousands" ~10.4 |
//   "Centennial Exposition" ~13.1 | "steam engines" ~15.7 | "new inventions" ~16.8 | "the telephone" ~18.6 | "how far" ~20.4 | "sixth of July"
//   ~23.1 | "the news landed" ~24.1 | "the celebrations" ~26.2.
// Beats: frame 0 the Far West moored at Bismarck, a gold pulse on the landing (the story waiting at the telegraph key); "fourth of July":
//   plaque 4 JULY 1876, the camera flies east to Philadelphia; "one hundred years old": card 100 YEARS; "In Philadelphia": the label;
//   "tens of thousands": caption; "Centennial Exposition": a gold ring on the grounds + label; "steam engines" / "new inventions" / "the
//   telephone": a parchment list, each on its word; "how far the young country had come": the camera pulls back over the whole country;
//   "sixth of July": plaque 6 JULY 1876, the telegraph line races east from Bismarck to New York, Philadelphia and Washington; "the news
//   landed": a flash on Philadelphia; "the celebrations": the light closes on the city.
{
const P = "ch3-3";
const T_WORSE = at(P, "could not have been worse"), T_4JUL = at(P, "fourth of July"), T_100 = at(P, "one hundred years old"), T_PHIL = at(P, "In Philadelphia"),
  T_TENS = at(P, "tens of thousands"), T_CENT = at(P, "Centennial Exposition"), T_STEAM = at(P, "steam engines"), T_NEW = at(P, "new inventions"),
  T_TEL = at(P, "the telephone"), T_FAR = at(P, "how far the young country"), T_6JUL = at(P, "sixth of July"), T_NEWS = at(P, "the news landed"),
  T_CELE = at(P, "the celebrations");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const BIS = [995, 503], PHI = [2161, 933], NYC = [2214, 888], WAS = [2076, 996];
camera([[0, 1130, 590, 1.9], [T_4JUL - 0.1, 1150, 598, 1.95, "sine.inOut"], [T_4JUL + 3.4, 2110, 905, 2.3, "power2.inOut"], [T_FAR - 0.1, 2125, 915, 2.45, "sine.inOut"],
  [T_6JUL - 0.2, 1560, 720, 1.25, "power2.inOut"], [T_NEWS + 0.6, 1600, 740, 1.3, "sine.inOut"], [END, 1960, 860, 1.75, "power2.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("JULY 1876");
BW.date("4 JULY 1876", T_4JUL + 0.1); SFX("tick", T_4JUL + 0.2);
BW.date("6 JULY 1876", T_6JUL + 0.1); SFX("tick", T_6JUL + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the steamer moored at Bismarck; a gold pulse on the landing (the story at the telegraph key)
const FW = ship("transport", [[978, 492], [979, 492]], 0, 0.1, null, { s: 34 }); tl.getTweensOf(FW.el).forEach((tw) => tw.kill()); gsap.set(FW.el, { autoAlpha: 1 });
const PUL = RING(BIS, 26, 0.3, T_4JUL + 1.2);
tl.to(PUL.firstElementChild, { scale: 1.35, opacity: 0.35, duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.8);
// "one hundred years old": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:80px;letter-spacing:0.08em;color:#f7f3ea;white-space:nowrap">100 YEARS</div>`, "", 850, T_100 + 0.05, T_TENS - 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("tick", T_100 + 0.1); }
PLACE_LABEL("Philadelphia", PHI, T_PHIL + 0.15, { size: 30, dy: -50 });
B.caption("CROWDS BY THE TENS OF THOUSANDS", T_TENS + 0.05, T_CENT - 0.2);
// "the great Centennial Exposition": the gold ring on the grounds + its label
RING([2159, 932], 34, T_CENT + 0.05, T_FAR + 0.4);
PLACE_LABEL("Centennial Exposition", [2159, 932], T_CENT + 0.1, { size: 30, dy: 40 });
SFX("tick", T_CENT + 0.1);
// "a world's fair of steam engines and new inventions, among them the telephone": the parchment list, each on its word
const LIST = scr0(`<div style="padding:18px 40px 22px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(-1deg);min-width:420px">
  <div style="font-family:Oswald;font-weight:700;font-size:20px;letter-spacing:.32em;color:#7a2f1c">CENTENNIAL EXPOSITION &middot; 1876</div>
  ${["steam engines", "new inventions", "the telephone"].map((w) => `<div class="li" style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:6px">${w}</div>`).join("")}</div>`,
  "left:180px;top:300px;");
tl.fromTo(LIST, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_STEAM - 0.1);
[...LIST.querySelectorAll(".li")].forEach((li, i) => { gsap.set(li, { autoAlpha: 0 }); tl.fromTo(li, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.35, immediateRender: false }, [T_STEAM, T_NEW, T_TEL][i] + 0.02); SFX("tick", [T_STEAM, T_NEW, T_TEL][i] + 0.05); });
tl.to(LIST, { autoAlpha: 0, duration: 0.4 }, T_FAR + 1.2);
// "On the sixth of July": the telegraph line races east from Bismarck; "the news landed": the flash on Philadelphia
const WIRE = [BIS, [1177, 499], [1345, 625], [1594, 817], [1780, 831], [1864, 841], [1992, 755], [2226, 770], NYC, PHI];
const LINE = document.createElementNS(NSs, "path"); LINE.setAttribute("d", "M" + WIRE.map((q) => q.join(" ")).join(" L"));
Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => LINE.setAttribute(k, v));
LINE.style.filter = "drop-shadow(0 0 3px rgba(255,214,120,.9))"; OVL.appendChild(LINE); onCam((s) => LINE.setAttribute("stroke-width", (3.0 / s).toFixed(3)));
const T_W0 = T_6JUL - 0.2, T_W1 = T_NEWS + 0.45;
{ const L = LINE.getTotalLength(); gsap.set(LINE, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(LINE, { opacity: 0.95, duration: 0.2 }, T_W0); tl.to(LINE, { attr: { "stroke-dashoffset": 0 }, duration: T_W1 - T_W0, ease: "power1.in" }, T_W0); }
const SPUR = document.createElementNS(NSs, "path"); SPUR.setAttribute("d", `M${PHI.join(" ")} L${WAS.join(" ")}`);
Object.entries({ fill: "none", stroke: "#f2d98a", "stroke-linecap": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => SPUR.setAttribute(k, v));
SPUR.style.filter = LINE.style.filter; OVL.appendChild(SPUR); onCam((s) => SPUR.setAttribute("stroke-width", (3.0 / s).toFixed(3)));
{ const L = SPUR.getTotalLength(); gsap.set(SPUR, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(SPUR, { opacity: 0.95, duration: 0.1 }, T_W1); tl.to(SPUR, { attr: { "stroke-dashoffset": 0 }, duration: 0.5, ease: "sine.out" }, T_W1); }
// the spark running the wire
{ const SP = pinS(GG.pin(`<div style="width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fffbe6 0%,#ffd76a 45%,rgba(255,190,60,0) 72%)"></div>`, BIS[0], BIS[1], {}));
  gsap.set(SP, { autoAlpha: 0 }); tl.to(SP, { autoAlpha: 1, duration: 0.15 }, T_W0); const n = 30;
  for (let k = 1; k <= n; k++) { const q = posOn(WIRE, Math.pow(k / n, 2)); tl.to(SP, { left: q[0], top: q[1], duration: (T_W1 - T_W0) / n, ease: "none" }, T_W0 + (k - 1) * (T_W1 - T_W0) / n); }
  tl.to(SP, { autoAlpha: 0, duration: 0.3 }, T_W1 + 0.1); }
SFX("whoosh", T_W0 + 0.1);
RING(PHI, 30, T_W1, END + 1, "#f6e3a0"); SFX("hit", T_W1 + 0.05); K.shake(T_W1 + 0.05, 2.5, 0.25);
focus(PHI, 90, T_CELE - 0.3, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 9, 12, 15, 18, 21, 24, 27], { show: true });
}
