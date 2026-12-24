// Open a built scene in Chromium. node probe.cjs SCENEDIR            -> land.json (landings, visibility 5 frames before + at the landing), kit warnings, page errors (exit 1)
const root = require('child_process').execSync('npm root -g').toString().trim();
const { chromium } = require(root + '/playwright'); const fs = require('fs'), path = require('path');
(async () => { const dir = path.resolve(process.argv[2]); const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('missing file ' + r.url())); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + dir + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  if (errs.length) { console.error(errs.join('\n')); await b.close(); process.exit(1); }
  { const o = await p.evaluate(() => { const tl = window.__timelines.main, vis = (el) => { let o = 1; for (let e = el; e && e.id !== 'root'; e = e.parentElement) { const c = getComputedStyle(e); if (c.visibility === 'hidden' || c.display === 'none') return 0; o *= +c.opacity; } return +o.toFixed(3); };
      const box = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
      for (const c of window.LAND) { const el = window.LAND_EL[c.id]; if (!el) continue; tl.time(Math.max(0, c.t - 5 / 30), false); c.before = c.t < 5 / 30 ? 0 : vis(el); tl.time(Math.min(c.t + 0.002, tl.duration()), false); c.at = vis(el); c.box = box(el); c.slip = !!el.closest('.slip,.line,.scr,.carve,.dbanner'); }
      return { land: window.LAND, shots: window.SHOTS, paper: window.PAPER, warn: window.DESK_WARN, plates: window.PLATE_RUNS, switches: window.PLATE_SWITCH }; });
    fs.writeFileSync(path.join(dir, 'land.json'), JSON.stringify(o, null, 1)); console.log(`${o.land.length} landings, ${o.shots.length} camera moves, ${o.paper.length} papers`); for (const r of o.plates || []) console.log(`PLATE ${r.a}-${r.b} s ${r.plate}  enlarged ${r.mag}x  shifted ${r.shift} px  grown ${r.grow}x`); for (const w of o.warn) console.log('KIT WARNING ' + w); }
  await b.close(); })().catch(e => { console.error(e.message); process.exit(1); });
