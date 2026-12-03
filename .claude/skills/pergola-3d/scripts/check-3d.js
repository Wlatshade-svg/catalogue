// Usage: NODE_PATH=$(npm root -g) node check-3d.js <url> <shots-dir> <three-package-dir>
// Opens a three.js r128 page at phone and desktop size, serving three.js and
// OrbitControls from a local npm copy (the sandbox browser cannot reach the CDNs;
// the live site can). Prints errors and saves screenshots of each view.
const { chromium } = require('playwright');
const [url, out, T] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  let bad = 0;
  for (const vp of [{ width: 390, height: 844, n: 'phone' }, { width: 1366, height: 850, n: 'desktop' }]) {
    const p = await b.newPage({ viewport: vp }); const errs = [];
    await p.route('**/three.min.js', r => r.fulfill({ path: T + '/build/three.min.js', contentType: 'text/javascript' }));
    await p.route('**/OrbitControls.js', r => r.fulfill({ path: T + '/examples/js/controls/OrbitControls.js', contentType: 'text/javascript' }));
    p.on('pageerror', e => errs.push('pageerror ' + e.message));
    p.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
    await p.goto(url, { waitUntil: 'load', timeout: 30000 });
    await p.waitForTimeout(2500);
    for (const v of (vp.n === 'desktop' ? ['corner', 'front', 'top', 'inside'] : ['corner'])) {
      await p.evaluate(v => window.__scene && window.__scene.go(v, true), v);
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${out}/${vp.n}-${v}.png` });
    }
    const info = await p.evaluate(() => ({ canvases: document.querySelectorAll('canvas').length, overflowX: document.documentElement.scrollWidth - innerWidth }));
    console.log(vp.n, JSON.stringify(info), errs);
    if (errs.length || !info.canvases || info.overflowX > 0) bad++;
    await p.close();
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
