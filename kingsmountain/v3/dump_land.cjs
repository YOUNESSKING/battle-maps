// Dump the land-on-the-word table + sound cue times of a built page. usage: node dump_land.cjs [index.html] [land.json]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const html = path.resolve(process.argv[2] || path.join(__dirname, 'index.html')), outf = process.argv[3] || path.join(__dirname, 'land.json');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('PAGEERROR', e.message)); p.on('console', m => m.type()==='error' && console.log('CONSOLE', m.text())); await p.goto('file://' + html); 
const out = await p.evaluate(() => ({ land: window.LAND, shots: window.SHOTS, paper: window.PAPER }));
fs.writeFileSync(outf, JSON.stringify(out, null, 1)); console.log(out.land.length, 'cues', out.shots.length, 'shots', out.paper.length, 'paper'); await b.close(); })();
