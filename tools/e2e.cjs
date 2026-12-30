// End-to-end check: node tools/e2e.cjs
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const root = path.join(__dirname, '../docs'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const p = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); fs.readFile(p, (e, b) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }), r.end(b))); }).listen(8124);
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, acceptDownloads: true }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  const U = 'http://localhost:8124/?date=2026-12-31', clips = []; p.on('request', r => r.url().endsWith('.mp3') && clips.push(r.url()));
  await p.goto(U); await p.click('[data-tick] >> nth=0'); assert.equal(await p.getAttribute('[data-tick] >> nth=0', 'aria-checked'), 'true');
  await p.click('.eps button >> nth=1'); assert.match(await p.getAttribute('.yt iframe', 'src'), /upvuC9FR-xU/);
  await p.click('.scene .btn'); await p.waitForSelector('.card'); let n = 0;
  await p.click('[data-act=flip].btn'); await p.click('.g1'); await p.click('[data-act=undo]'); assert.match(await p.textContent('.left'), /28 left/);
  while (await p.$('.card')) { await p.click('[data-act=flip].btn'); await p.click(n % 5 ? '.g3' : '.g1'); assert.ok(++n < 200); }
  assert.match(await p.textContent('.fin h1'), /Super/); await p.click('.fin .btn'); await p.reload();
  assert.match(await p.textContent('.scene'), /Cards done/); assert.equal(await p.locator('.tt .done').count(), 2);
  await p.goto(U + '#/fortschritt'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-act=export]')]); const f = await d.path(); assert.match(await p.textContent('.stats'), /28 of 762/);
  p.on('dialog', x => x.accept()); await p.click('[data-act=wipe]'); await p.waitForLoadState(); await p.waitForSelector('.stats'); await p.waitForTimeout(300); assert.match(await p.textContent('.stats'), /0 of 762/);
  await p.setInputFiles('[data-act=import]', { name: 'b.json', mimeType: 'application/json', buffer: fs.readFileSync(f) }); await p.waitForTimeout(800); assert.match(await p.textContent('.stats'), /28 of 762/);
  await p.goto(U + '#/einheit/0'); await p.click('.say >> nth=0'); await p.waitForTimeout(300); console.log('clips requested', new Set(clips).size, '| answers', n);
  assert.deepEqual(errs, []); console.log('e2e ok'); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
