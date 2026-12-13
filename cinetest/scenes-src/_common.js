// ===== cinetest common (prepended to every c*.js by tools_ct/build_ct.sh) =====
// Helpers copied from stuart/scenes-src/m3*.js + the two new screen devices of the playbook test:
//   U7 CHIP: a small counter plate top-right, in the style of the black date plate (warm charcoal, gold hairline + gold left bar, ivory Cinzel)
//   U9 TRACKER: three move markers (I II III) under the title / at the move's end; filled = done, gold glow = the current move
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280, t, until);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const GRING = (p, t, until, r = 46) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---- U7: the counter chip (top-right; the borrow look has no side-key plate there). CHIP(t0, t1, [[t, top, big], ...]) rolls its text.
const CHIP = (t0, t1, rows) => { const el = scr0(`<div style="display:flex;align-items:stretch;background:rgb(26,23,20);box-shadow:0 10px 26px rgba(0,0,0,.55);border-top:1px solid #c9a75a;border-bottom:1px solid #c9a75a">
  <div style="width:6px;background:#c9a75a"></div><div style="padding:9px 26px 11px 20px;text-align:left">
  <div class="ct" style="font-family:Cinzel;font-weight:600;font-size:17px;letter-spacing:.24em;color:#c9a75a;white-space:nowrap"></div>
  <div class="cb" style="font-family:Cinzel;font-weight:700;font-size:40px;letter-spacing:.06em;color:#f4ecdb;line-height:1.08;white-space:nowrap"></div></div></div>`,
  "right:56px;top:46px;");
  const top = el.querySelector(".ct"), big = el.querySelector(".cb");
  rows.forEach(([t, a, b], i) => { tl.call(() => { top.textContent = a; big.textContent = b; }, null, Math.max(0, t));
    if (i) { tl.fromTo(big, { y: -6, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.18, ease: "power2.out", immediateRender: false }, t); } });
  gsap.set(el, { autoAlpha: 0 }); top.textContent = rows[0][1]; big.textContent = rows[0][2];
  tl.fromTo(el, { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, t0);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, t1); return el; };
// ---- U9: the move tracker. TRACKER(t0, t1, cur, fillAt): markers I II III; < cur filled; cur glows (filled at fillAt if given)
const TRACKER = (t0, t1, cur, fillAt, css = "left:0;right:0;top:500px;") => {
  const mk = (n) => `<div class="mk" data-n="${n}" style="display:flex;flex-direction:column;align-items:center;gap:6px">
    <div class="dot" style="width:34px;height:34px;transform:rotate(45deg);border:3px solid #c9a75a;background:${n < cur ? "#c9a75a" : "rgba(20,17,14,.85)"};box-shadow:0 3px 10px rgba(0,0,0,.6)"></div>
    <div style="font-family:Cinzel;font-weight:700;font-size:20px;letter-spacing:.2em;color:${n <= cur ? "#f4ecdb" : "#9c8f78"};text-shadow:0 2px 6px rgba(0,0,0,.9)">${["I", "II", "III"][n - 1]}</div></div>`;
  const el = scr0(`<div style="display:flex;justify-content:center;align-items:flex-start;gap:0">${[1, 2, 3].map((n) => mk(n)).join(`<div style="width:70px;height:3px;margin-top:17px;background:#c9a75a;opacity:.7"></div>`)}</div>`, css);
  tl.fromTo(el, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, t0);
  const cd = el.querySelectorAll(".dot")[cur - 1];
  tl.fromTo(cd, { boxShadow: "0 0 0px rgba(232,193,90,0)" }, { boxShadow: "0 0 26px rgba(232,193,90,.95)", duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, t0 + 0.3);
  if (fillAt != null) { tl.to(cd, { backgroundColor: "#c9a75a", duration: 0.35 }, fillAt); tl.fromTo(cd, { scale: 1 }, { scale: 1.35, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, fillAt); SFX("tick", fillAt + 0.05); }
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, t1); return el; };
// ---- black frame (cold open cut, U5/U8)
const BLACK = (t0, t1, fin = 0.06, fout = 0.35) => { const el = scr0("", "left:0;top:0;width:1920px;height:1080px;background:#000;z-index:50;");
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: fin, immediateRender: false }, t0); if (t1 != null) tl.to(el, { autoAlpha: 0, duration: fout }, t1); return el; };
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Pleasonton's cavalry", color: "#bc2528" }];
// ===== end common =====
