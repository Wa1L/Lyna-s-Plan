const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../docs'), out = process.argv[2]; const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, b) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': T[path.extname(p)] || 'text/plain' }), r.end(b))); }).listen(8123);
(async () => { const b = await chromium.launch(); const errs = [];
  const ic = await (await b.newContext({ viewport: { width: 512, height: 512 } })).newPage(); for (const s of [180, 512]) { await ic.setViewportSize({ width: s, height: s }); await ic.goto('http://localhost:8123/icon.svg'); await ic.screenshot({ path: path.join(root, `icon-${s}.png`) }); }
  for (const [name, o] of [['m', { viewport: { width: 390, height: 844 } }], ['d', { viewport: { width: 1280, height: 850 } }], ['k', { viewport: { width: 390, height: 844 }, colorScheme: 'dark' }]]) {
    const c = await b.newContext(o), p = await c.newPage(); p.on('pageerror', e => errs.push(name + ' ' + e.message)); p.on('console', m => m.type() === 'error' && errs.push(name + ' ' + m.text() + ' ' + m.location().url));
    const U = 'http://localhost:8123/?date=2027-01-06';
    await p.goto('http://localhost:8123/'); await p.waitForTimeout(1900); await p.screenshot({ path: `${out}/${name}-0before.png` });
    for (const [n, h] of [['1today', '#/'], ['2plan', '#/plan'], ['3cards', '#/karten'], ['4units', '#/einheiten'], ['5unit', '#/einheit/3'], ['6prog', '#/fortschritt'], ['7off', '#/tag/2027-01-02']]) { await p.goto(U + h); await p.waitForTimeout(n === '1today' ? 1900 : 400); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (w > 0) errs.push(`${name} ${n} overflow ${w}`); await p.screenshot({ path: `${out}/${name}-${n}.png`, fullPage: ['1today', '5unit', '6prog'].includes(n) }); }
    await p.goto(U + '#/lernen/v3'); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}-8front.png` }); await p.keyboard.press('Space'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${name}-9back.png` });
    await p.goto(U + '#/lernen/g5'); for (let i = 0; i < 7; i++) { await p.keyboard.press('Space'); await p.keyboard.press('4'); } await p.keyboard.press('Space'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${name}-10gram.png` });
    await c.close();
  } console.log(errs.join('\n') || 'no errors'); await b.close(); srv.close(); })();
