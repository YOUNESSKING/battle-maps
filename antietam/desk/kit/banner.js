/* COMMANDER'S BANNER ON A POLE = the approved V7 look (owner 2026-12-23; kingsmountain_test NOTES "V7"). The BN block below is copied VERBATIM
   from marion/kit/yt_kit.js (STYLE_LOCK 2f item 1; pole, plaque, cloth, portrait treatment, pennant, sway); V7 shows it at units.json
   banner_scale. Only the wrapper at the end is ours. The one file to swap if the banner changes again.
   Contract: window.DeskBanner.build({side:"b"|"r", name, src|null, focus, pennant:"us"|"gb"|null, U}) -> {el, plaque, frame(t)};
   el = zero-size box whose origin is the POLE FOOT, drawn upward in 1920-frame px; frame(t) = the cloth sway, a pure function of t.
   src null = no authentic likeness: name + plain cloth in the side's colour (V7's Campbell), never a face. */
(function(){
const BN = (() => {
  const C = { ivory: "#efe3c8", gold: "#c8a86a", goldHi: "#ead39a", goldLo: "#8f6f36", goldDk: "#5e4620", char: "#15110c", ink: "#2a1c0d" };
  const SIDE = {
    us: { cloth: "#25407e", clothHi: "#3a5ca3", clothLo: "#132551", str: "#1b3168", strLo: "#0f1d40", pen: "#1d356c" },
    cs: { cloth: "#a82a20", clothHi: "#c8402f", clothLo: "#5e140e", str: "#a12a21", strLo: "#5e140e", pen: "#8c221b" },   // yorktown r2: clear British red cloth + red streamers
  };
  const FB = typeof BN_FONT_BASE === "string" ? BN_FONT_BASE : (typeof PC_FONT_BASE === "string" ? PC_FONT_BASE : "assets/fonts/");
  // layout (px, card coordinates; card = 124 x 200, pole axis at X, foot at the bottom)
  const CW = 124, CH = 200, X = 62;
  const L = { finT: -9, plT: 25, plH: 25, bar1: 55, clT: 58, clW: 66, clH: 92, bar2: 150, peT: 153, peW: 46, peH: 23, stW: 9, stH: 70, stGap: 4, bar1W: 102, bar2W: 86 };
  const rope = (ang) => `repeating-linear-gradient(${ang}deg,#f3e7c6 0 1.5px,#d6c296 1.5px 2.3px,#8f7650 2.3px 3.1px)`;
  const css = `
@font-face{font-family:"Cinzel";font-weight:700;src:url("${FB}cinzel-latin-700-normal.woff2") format("woff2")}
@font-face{font-family:"Cinzel";font-weight:600;src:url("${FB}cinzel-latin-600-normal.woff2") format("woff2")}
.bn{--bn-sw:0;--bn-a:calc(var(--bn-sw) * 1.74533rad);position:absolute;width:${CW}px;height:${CH}px;transform-origin:50% 100%;
  filter:drop-shadow(.8px 1px .5px rgba(10,7,3,.55)) drop-shadow(4px 6px 4px rgba(10,7,3,.32))}
.bn>*{position:absolute;z-index:1}
.bn-pole{z-index:0 !important;left:${X - 2.4}px;width:4.8px;top:18px;height:${CH - 18}px;border-radius:2px 2px 1px 1px;
  background:linear-gradient(90deg,rgba(40,26,8,.55),rgba(255,255,255,0) 30%,rgba(255,250,230,.25) 48%,rgba(40,26,8,.0) 62%,rgba(40,26,8,.6)),${rope(-58)}}
.bn-pole::after{content:"";position:absolute;left:.3px;right:.3px;bottom:-3px;height:5px;background:linear-gradient(90deg,#3a2a14,#6b5230 50%,#2a1c0d);clip-path:polygon(0 0,100% 0,50% 100%)}
.bn-bar{height:4.4px;border-radius:2px;
  background:linear-gradient(180deg,rgba(255,250,230,.3),rgba(255,255,255,0) 40%,rgba(40,26,8,.55)),${rope(32)}}
.bn-end{width:12px;height:12px;margin:-4px 0 0 0}
.bn-svg{overflow:visible;pointer-events:none}
.bn-cloth,.bn-str,.bn-pen{transform-origin:50% 0}
.bn .bn-cloth{transform:rotate(calc(sin(var(--bn-a)) * .9deg)) skewX(calc(sin(var(--bn-a)) * -.7deg))}
.bn .bn-str{transform:rotate(calc(sin(var(--bn-a) - .7rad) * 2.3deg))}
.bn .bn-str+.bn-str{transform:rotate(calc(sin(var(--bn-a) - 1.1rad) * 2.3deg))}
.bn .bn-pen{transform:rotate(calc(sin(var(--bn-a) - .5rad) * -2.2deg)) skewX(calc(sin(var(--bn-a) - .5rad) * 1deg))}
.bn .bn-sheen{background-position-x:calc(-5px + sin(var(--bn-a) - .3rad) * 35px)}
.bn-cloth{left:${X - L.clW / 2}px;top:${L.clT}px;width:${L.clW}px;height:${L.clH}px;overflow:hidden;
  background:var(--bn-cloth)}
.bn-cloth::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,.34),rgba(255,255,255,.07) 14%,rgba(0,0,0,.10) 33%,rgba(255,255,255,.09) 55%,rgba(0,0,0,.14) 76%,rgba(255,255,255,.05) 88%,rgba(0,0,0,.36)),
    linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 9%,rgba(0,0,0,0) 90%,rgba(0,0,0,.25))}
.bn-cloth::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;z-index:3;
  background:repeating-linear-gradient(90deg,${C.goldHi} 0 1px,${C.goldLo} 1px 2px),${C.gold};box-shadow:0 -0.75px 0 ${C.goldDk}}
.bn-sheen{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(100deg,rgba(255,250,235,0) 30%,rgba(255,250,235,.13) 46%,rgba(255,250,235,0) 62%) -40px 0/160% 100% no-repeat;mix-blend-mode:screen}
.bn-ph{position:absolute;left:4px;right:4px;top:4px;bottom:7px;overflow:hidden;z-index:1;
  background:radial-gradient(ellipse 75% 62% at 50% 38%,#cdb486 0%,#8c7149 62%,#3c2e1e 100%);
  box-shadow:inset 0 0 0 .8px rgba(234,211,154,.75),inset 0 0 0 1.8px rgba(20,12,4,.45),inset 0 0 8px rgba(10,6,2,.55)}
.bn-ph img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 16%;
  filter:grayscale(1) sepia(.55) contrast(1.32) brightness(.95) saturate(1.05) drop-shadow(0 0 2px rgba(10,6,2,.35))}
.bn-ph::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(ellipse 80% 72% at 50% 42%,rgba(20,12,4,0) 55%,rgba(20,12,4,.38) 100%),
    repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,rgba(0,0,0,.035) 1px 2px)}
.bn-str{top:${L.clT}px;width:${L.stW}px;height:${L.stH}px;
  background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.12) 45%,rgba(0,0,0,.3)),var(--bn-str);
  clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);box-shadow:inset 0 0 0 .6px var(--bn-strLo)}
.bn-pen{left:${X - L.peW / 2}px;top:${L.peT}px;width:${L.peW}px;height:${L.peH}px;
  background:linear-gradient(90deg,rgba(0,0,0,.3),rgba(255,255,255,.08) 40%,rgba(0,0,0,.3)),var(--bn-pen);
  clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.bn-pen img{position:absolute;left:4px;top:2.5px;width:${L.peW - 8}px;height:${L.peH - 6}px;object-fit:fill;
  box-shadow:0 0 0 .7px ${C.gold},0 0 0 1.4px rgba(0,0,0,.55);filter:saturate(.85) contrast(1.03) brightness(.97)}
.bn-pen::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:repeating-linear-gradient(90deg,${C.goldHi} 0 1px,${C.goldLo} 1px 2px)}
.bn-name,.bn-name~div{position:absolute !important;top:${L.plT}px !important;bottom:auto !important;right:auto !important;left:var(--pl-l) !important;width:var(--pl-w) !important;
  height:${L.plH}px !important;box-sizing:border-box;padding:0 !important;line-height:${L.plH + 1}px !important;text-align:center;white-space:nowrap;
  font-family:"Cinzel","Liberation Serif",Georgia,serif !important;font-weight:700 !important;font-size:var(--pl-fs,13.5px) !important;letter-spacing:var(--pl-ls,.03em);
  color:${C.ink} !important;background:none !important;border:0 !important;text-shadow:0 .6px 0 rgba(255,250,235,.55) !important;isolation:isolate;
  filter:drop-shadow(0 0 .45px #3a2812) drop-shadow(0 0 .45px #3a2812) drop-shadow(1px 2px 1.5px rgba(10,7,3,.45))}
.bn-name::before,.bn-name~div::before{content:"";position:absolute;inset:0;z-index:-1;
  background:linear-gradient(180deg,#f7eed7 0%,${C.ivory} 45%,#dccbaa 100%);
  -webkit-mask:radial-gradient(circle at 0 0,#0000 4.2px,#000 4.8px) 0 0/51% 51% no-repeat,radial-gradient(circle at 100% 0,#0000 4.2px,#000 4.8px) 100% 0/51% 51% no-repeat,
    radial-gradient(circle at 0 100%,#0000 4.2px,#000 4.8px) 0 100%/51% 51% no-repeat,radial-gradient(circle at 100% 100%,#0000 4.2px,#000 4.8px) 100% 100%/51% 51% no-repeat;
  mask:radial-gradient(circle at 0 0,#0000 4.2px,#000 4.8px) 0 0/51% 51% no-repeat,radial-gradient(circle at 100% 0,#0000 4.2px,#000 4.8px) 100% 0/51% 51% no-repeat,
    radial-gradient(circle at 0 100%,#0000 4.2px,#000 4.8px) 0 100%/51% 51% no-repeat,radial-gradient(circle at 100% 100%,#0000 4.2px,#000 4.8px) 100% 100%/51% 51% no-repeat}
.bn-name::after,.bn-name~div::after{content:"";position:absolute;inset:2.4px 6px;z-index:-1;border-top:.6px solid rgba(120,88,44,.45);border-bottom:.6px solid rgba(120,88,44,.45)}
.bn-gnd{position:absolute;pointer-events:none;width:26px;height:8px;border-radius:50%;
  background:radial-gradient(ellipse at 50% 50%,rgba(14,10,4,.72) 0%,rgba(14,10,4,.3) 45%,rgba(14,10,4,0) 72%)}
.bn-cast{position:absolute;pointer-events:none;width:92px;height:16px;transform-origin:0 50%;transform:rotate(24deg) skewX(-10deg);
  background:radial-gradient(ellipse 100% 50% at 0% 50%,rgba(14,10,4,.30) 0%,rgba(14,10,4,.16) 45%,rgba(14,10,4,0) 100%);filter:blur(1.5px)}`;
  let done = false;
  const inject = () => { if (done || typeof document === "undefined") return; done = true; const st = document.createElement("style"); st.id = "bn-css"; st.textContent = css; document.head.appendChild(st); };
  // plaque fit: measured Cinzel 700 advances (em), font 13.5 px down to 12 px (phone-readable), plaque 58-150 px wide (wider than the crossbar only for long names)
  const ADV = { A: .72, B: .67, C: .78, D: .83, E: .63, F: .6, G: .84, H: .86, I: .39, J: .38, K: .76, L: .62, M: .95, N: .86, O: .88, P: .66, Q: .88, R: .75, S: .58, T: .67,
    U: .82, V: .73, W: .97, X: .73, Y: .7, Z: .66, a: .64, b: .6, c: .68, d: .75, e: .56, f: .53, g: .73, h: .75, i: .35, j: .34, k: .67, l: .55, m: .86, n: .78, o: .78, p: .59,
    q: .77, r: .66, s: .51, t: .6, u: .7, v: .64, w: .87, x: .65, y: .64, z: .61, " ": .25, ".": .22, "'": .2, "-": .38, "?": .55 };
  const fit = (name) => { const s = String(name), n = s.length, em = [...s].reduce((a, ch) => a + (ADV[ch] ?? .7), 0) + 0.03 * n, PAD = 20, MAXW = 150;
    const fs = Math.max(12, Math.min(13.5, (MAXW - PAD) / Math.max(em, 1))), w = Math.max(58, Math.min(MAXW, fs * em + PAD));
    const over = fs * em + PAD - MAXW, ls = over > 0 ? (0.03 * fs - Math.min(1, over / n)).toFixed(2) + "px" : ".03em";
    return { w, s: `--pl-fs:${fs.toFixed(2)}px;--pl-ls:${ls};--pl-w:${w.toFixed(1)}px;--pl-l:${(X - w / 2).toFixed(1)}px` }; };
  // gilt gradient defs (unique ids per banner)
  let uid = 0;
  const gilt = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e4ad"/><stop offset=".35" stop-color="${C.gold}"/><stop offset=".6" stop-color="#8a6a32"/><stop offset=".8" stop-color="#e2c88e"/><stop offset="1" stop-color="#6e5226"/></linearGradient></defs>`;
  // crest finials, drawn 30 x 24, shown at 40 x 32 (pole tip at the bottom centre)
  const EAGLE = (g) => `<svg class="bn-svg" width="40" height="32" viewBox="0 0 30 24">${gilt(g)}<g fill="url(#${g})" stroke="#3b2a12" stroke-width=".5" stroke-linejoin="round">
    <circle cx="15" cy="20.6" r="2.7"/>
    <path d="M13.4 11.2 C10.5 10.6 6.8 8 2.6 2.4 L4.4 6.6 L1.4 6.2 L5.2 9.4 L2.6 10.2 L7.4 12.1 L5.6 13.4 L10.6 13.6 L13.2 14.6 Z"/>
    <path d="M16.6 11.2 C19.5 10.6 23.2 8 27.4 2.4 L25.6 6.6 L28.6 6.2 L24.8 9.4 L27.4 10.2 L22.6 12.1 L24.4 13.4 L19.4 13.6 L16.8 14.6 Z"/>
    <path d="M15 8.6 C16.9 8.6 17.4 11 17.1 13.4 C16.9 15.4 16 16.6 15 17.6 C14 16.6 13.1 15.4 12.9 13.4 C12.6 11 13.1 8.6 15 8.6 Z"/>
    <path d="M13.6 16.4 L15 18.6 L16.4 16.4 Z"/>
    <path d="M15 5.2 C16.4 5.2 17 6.1 17 7 L18.9 7.6 L16.9 8.3 C16.4 9.2 13.6 9.2 13.2 8 C12.9 6.6 13.6 5.2 15 5.2 Z"/></g>
    <circle cx="15.6" cy="6.7" r=".45" fill="#2a1c0d"/></svg>`;
  const SPEAR = (g) => `<svg class="bn-svg" width="40" height="32" viewBox="0 0 30 24">${gilt(g)}<g fill="url(#${g})" stroke="#3b2a12" stroke-width=".5" stroke-linejoin="round">
    <path d="M15 0 C18 4.6 18.6 9.6 15 15.6 C11.4 9.6 12 4.6 15 0 Z"/>
    <rect x="13.2" y="15.4" width="3.6" height="2.4" rx=".6"/><circle cx="15" cy="20.4" r="2.5"/></g>
    <path d="M15 1.6 L15 14.2" stroke="#6e5226" stroke-width=".55"/></svg>`;
  // crossbar ends, 12 x 12, centred on the bar end: Union gilt ball + point, Confederate small spear point (pointing out)
  const END_US = (g, flip) => `<svg class="bn-svg" width="15" height="15" viewBox="0 0 12 12" style="transform:scaleX(${flip ? -1 : 1})">${gilt(g)}<g fill="url(#${g})" stroke="#3b2a12" stroke-width=".5">
    <rect x="7.4" y="4.6" width="2.2" height="2.8" rx=".5"/><circle cx="5.4" cy="6" r="2.6"/><path d="M2.9 5.2 L.4 6 L2.9 6.8 Z"/></g></svg>`;
  const END_CS = (g, flip) => `<svg class="bn-svg" width="15" height="15" viewBox="0 0 12 12" style="transform:scaleX(${flip ? -1 : 1})">${gilt(g)}<g fill="url(#${g})" stroke="#3b2a12" stroke-width=".5">
    <rect x="8" y="4.8" width="2" height="2.4" rx=".4"/><path d="M8.2 6 C6 3.9 3.4 4 .2 6 C3.4 8 6 8.1 8.2 6 Z"/></g></svg>`;
  const isUnion = (flag) => !/gb_|_gb|brit|csa/i.test(String(flag));   // 1781: blue = allies (US / French pennant), red = British
  const build = (photo, flag, name, side = "up", union) => { inject();
    const U = union ?? isUnion(flag), P = SIDE[U ? "us" : "cs"], k = "bn" + (++uid), f = fit(name);
    const w = document.createElement("div");
    w.style.cssText = "position:absolute;left:50%;top:-1px;width:0;height:0;pointer-events:none;z-index:5";
    const vars = `--bn-cloth:${P.cloth};--bn-hi:${P.clothHi};--bn-lo:${P.clothLo};--bn-str:${P.str};--bn-strLo:${P.strLo};--bn-pen:${P.pen};${f.s}`;
    const b1 = (L.bar1W) / 2, b2 = (L.bar2W) / 2, end = U ? END_US : END_CS, sx = L.clW / 2 + L.stGap;
    const plY = L.plT + 1, plHalf = f.w / 2 - 6;
    w.innerHTML = `<div class="bn" style="left:${-X}px;top:${-CH}px;${vars}">`
      // DOM order: pennant (flag = img[0]; above the pole, below the bars), pole, chains, finial, streamers, cloth (photo = img[1]), bars + ends, plaque (last)
      + `<div class="bn-pen" style=""><img src="${flag}" alt=""></div>`
      + `<div class="bn-pole"></div>`
      + `<svg class="bn-svg" style="left:0;top:0" width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}"><g fill="none" stroke="#3a2a14" stroke-width="1" stroke-dasharray="1.6 .9" stroke-linecap="round">`
      + `<path d="M${X - 1.5} 21 L${X - plHalf} ${plY}"/><path d="M${X + 1.5} 21 L${X + plHalf} ${plY}"/></g>`
      + `<g fill="none" stroke="#d6bf86" stroke-width=".45" stroke-dasharray="1.6 .9" stroke-dashoffset=".3"><path d="M${X - 1.5} 21 L${X - plHalf} ${plY}"/><path d="M${X + 1.5} 21 L${X + plHalf} ${plY}"/></g></svg>`
      + `<div style="left:${X - 20}px;top:${L.finT}px">${SPEAR(k + "f")}</div>`
      + `<div class="bn-str" style="left:${X - sx - L.stW}px"></div><div class="bn-str" style="left:${X + sx}px"></div>`
      + `<div class="bn-cloth"><div class="bn-ph"><img src="${photo}" alt=""></div><div class="bn-sheen"></div></div>`
      + `<div class="bn-bar" style="left:${X - b1}px;top:${L.bar1}px;width:${2 * b1}px"></div>`
      + `<div style="left:${X - b1 - 11.5}px;top:${L.bar1 - 5.3}px">${end(k + "a", false)}</div><div style="left:${X + b1 - 3.5}px;top:${L.bar1 - 5.3}px">${end(k + "b", true)}</div>`
      + `<div class="bn-bar" style="left:${X - b2}px;top:${L.bar2}px;width:${2 * b2}px"></div>`
      + `<div style="left:${X - b2 - 11.5}px;top:${L.bar2 - 5.3}px">${end(k + "c", false)}</div><div style="left:${X + b2 - 3.5}px;top:${L.bar2 - 5.3}px">${end(k + "d", true)}</div>`
      + `<div class="bn-name">${name}</div></div>`
      + `<div class="bn-gnd" style="left:-13px;top:-4px"></div><div class="bn-cast" style="left:0;top:-8px"></div>`;
    const off = Array.isArray(side) ? side : ({ up: [0, -1], right: [58, 38], left: [-58, 38], west: [-92, 18], ne: [64, -6], nw: [-64, -6], sw: [-120, 135], se: [120, 135], east: [92, 18] }[side] || [0, -1]);   // yorktown: + nw / sw / se / east stakes, or [dx, dy] screen px
    if (side !== "up") { w.style.left = `calc(50% + ${off[0]}px)`; w.style.top = off[1] + "px"; }
    return w; };
  // the cloth sway: ONE linear tween of the card's --bn-sw (seconds since t) on the scene timeline; CSS turns it into sin() poses
  // (cloth +-0.9 deg + tiny skew, streamers +-2.3 deg and pennant +-2.2 deg out of phase, a sheen drifting across; period 3.6 s).
  // Seekable and deterministic; never inserted before t (a negative position would shift the whole scene timeline).
  const swayEnd = () => { const r = typeof document !== "undefined" && document.getElementById("root"); const d = r && parseFloat(r.dataset.duration); return isFinite(d) ? d : 120; };
  const sway = (w, t, end, T = typeof tl !== "undefined" ? tl : null) => { if (!T) return; const span = Math.max(1, (end ?? swayEnd()) - t);
    T.fromTo(w.firstElementChild, { "--bn-sw": 0 }, { "--bn-sw": span, duration: span, ease: "none", immediateRender: false }, Math.max(0, t)); };
  // name reveal: photo swap + a new plaque (refitted to the new name) cross-faded in at t
  const reveal = (w, photo, name, t) => { const card = w.firstElementChild, ph = card.querySelectorAll("img")[1], nm = card.lastElementChild, f = fit(name);
    const n2 = document.createElement("div"); n2.textContent = name; n2.style.cssText = f.s; card.appendChild(n2);
    gsap.set(n2, { autoAlpha: 0 }); tl.set(ph, { attr: { src: photo } }, t); tl.to(nm, { autoAlpha: 0, duration: 0.15 }, t); tl.to(n2, { autoAlpha: 1, duration: 0.15 }, t); return n2; };
  const flagFor = (side, iso, base = "assets/media/") => base + ({ gb: "gb_flag_1606.png", cs: "gb_flag_1606.png", fr: "fr_royal_pennant.png", sc: "moultrie_pennant.png" }[side] || "us_flag_13star.png");
  const MYST = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="76" height="100" viewBox="0 0 76 100"><path d="M38 18 C27 18 22 26 22 35 C22 44 27 51 31 54 L31 58 C18 61 8 70 6 100 L70 100 C68 70 58 61 45 58 L45 54 C49 51 54 44 54 35 C54 26 49 18 38 18 Z" fill="#120e09" fill-opacity=".86"/><text x="38" y="49" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="30" fill="#e2c88e">?</text></svg>');
  return { build, reveal, sway, fit, flagFor, MYST, inject, CW, CH };
})();
window.DeskBanner={ build(o){
  const flag={us:"assets/us34_flag.png",gb:"assets/csa1_13_flag.png",cs:"assets/csa1_13_flag.png"}[o.pennant||(o.side==="b"?"us":"cs")];   // Antietam 1862: 34-star US, Confederate First National (both opened and counted)
  const w=BN.build(o.src||"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",flag,o.name,"up",o.side==="b"), card=w.firstElementChild, [pen,ph]=card.querySelectorAll("img");
  if(o.src){ ph.style.filter="grayscale(1) sepia(.7) contrast(1.15) brightness(1.08)"; if(o.focus) ph.style.objectPosition=o.focus; }      // yt_block.js BANNER's portrait setting, as V7
  else { ph.remove(); card.querySelector(".bn-ph").style.background=o.side==="b"?"linear-gradient(180deg,#0f3cb4,#0b3098)":"linear-gradient(180deg,#c8402f,#a82a20)"; }
  if(o.pennant===null){ pen.parentElement.remove(); }
  const el=document.createElement("div"); el.style.cssText="position:absolute;left:0;top:0;width:0;height:0"; w.style.left="0"; w.style.top="0"; card.style.scale=String(o.U.banner_scale||1.7); for(const c of [...w.children].slice(1)) c.style.scale=String(o.U.banner_scale||1.7); el.appendChild(w);
  return {el, plaque:card.querySelector(".bn-name"), box:card, frame(t){ card.style.setProperty("--bn-sw",t.toFixed(4)); }}; } };
})();
