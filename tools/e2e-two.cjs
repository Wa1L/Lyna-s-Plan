// Two people, three devices, against an in-memory copy of the server. Run: node tools/e2e-two.cjs [screenshot dir]
const { chromium } = require('playwright'), path = require('path'), assert = require('assert/strict'), { serve, api, S, join } = require('./mock.cjs');
const shots = process.argv[2], srv = serve(8125);
(async () => {
  const b = await chromium.launch(), errs = [], U = 'http://localhost:8125/';
  const dev = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), p = await c.newPage(); await p.clock.install({ time: new Date('2027-01-04T19:02:00') }); await c.route('**/functions/v1/line*', api); await c.route(/ytimg|youtube/, r => r.abort()); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept()); p.setDefaultTimeout(6000); return p; };
  const snap = async (p, n) => { if (!shots) return; await p.waitForTimeout(250); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow ' + n); await p.screenshot({ path: path.join(shots, n + '.png'), fullPage: !/game|dict/.test(n) }); };
  const [phone, laptop, wail] = await Promise.all([dev(390, 844), dev(1280, 900), dev(390, 844)]);
  // The sign-in screen comes first; wrong passwords are refused
  await phone.goto(U); await phone.waitForSelector('.login'); assert.equal(await phone.locator('.nav').isVisible(), false); await snap(phone, 'login'); await phone.check('[name=who][value=lyna]', { force: true });
  for (const m of [/not right/, /not right/, /wait 2 minutes/]) { await phone.fill('[name=pw]', 'nope'); await phone.click('.login .btn'); await phone.waitForFunction(r => new RegExp(r).test(document.querySelector('.err').textContent), m.source); } await snap(phone, 'login-wrong');
  // Work without an account first, then signing in must keep it
  for (const p of [phone, laptop]) { await p.goto(U); await p.click('[data-guest]'); await p.waitForSelector('.tt'); }
  await phone.goto(U + '#/spiel'); await snap(phone, 'game-intro'); await phone.click('[data-g=go]'); await phone.waitForSelector('[data-art]');
  let right = 0; for (let i = 0; i < 9; i++) { const art = await phone.evaluate(async () => { const { CARDS } = await import('./js/cards.js'); const t = document.querySelector('.face .de').textContent, en = document.querySelector('.face .pl').textContent; return CARDS.find(c => c.en === en && c.de.slice(4).replace(/ \(.*\)/, '') === t).de.slice(0, 3); }); const wrong = i % 3 === 0; await phone.click(`[data-art=${wrong ? (art === 'der' ? 'die' : 'der') : art}]`); if (wrong && i === 0) await snap(phone, 'game-wrong'); if (!wrong) right++; await phone.clock.runFor(wrong ? 1600 : 300); }
  await phone.clock.runFor(75000); assert.match(await phone.textContent('.fin h1'), new RegExp(`^${right} right`)); await snap(phone, 'game-end');
  await phone.goto(U + '#/diktat'); await phone.waitForSelector('#dt'); await phone.click('.uml [data-u=ü]'); assert.equal(await phone.inputValue('#dt'), 'ü'); await phone.fill('#dt', 'das ist falsch'); await phone.click('[data-check]'); assert.equal(await phone.locator('.verdict.bad').count(), 1); await snap(phone, 'dict-wrong');
  for (let i = 1; i < 8; i++) { await phone.click('[data-check]'); await phone.fill('#dt', await phone.getAttribute('.say.big', 'data-text')); await phone.press('#dt', 'Enter'); assert.equal(await phone.locator('.verdict.good').count(), 1); } await phone.click('[data-check]'); assert.match(await phone.textContent('.fin h1'), /7 of 8/);
  await phone.goto(U + '#/'); await phone.click('[data-tick="2027-01-04|0"]');
  await join(phone, U, 'lyna'); await phone.clock.runFor(9000); await phone.waitForTimeout(200); assert.ok(S.rev > 0 && S.doc.done['2027-01-04'].includes(0) && S.doc.best === right, 'phone uploaded');
  // Laptop with its own offline tick: both survive
  await laptop.goto(U + '#/'); await laptop.click('[data-tick="2027-01-04|1"]'); await join(laptop, U, 'lyna'); await laptop.clock.runFor(9000); await laptop.waitForTimeout(200); assert.deepEqual([...S.doc.done['2027-01-04']].sort(), [0, 1], 'merged'); assert.equal(await laptop.locator('.tt .done').count(), 2);
  await phone.clock.runFor(125000); await phone.waitForTimeout(300); assert.equal(await phone.locator('.tt .done').count(), 2, 'phone sees laptop tick');
  // Wail
  await join(wail, U, 'wail'); await wail.waitForSelector('.hard li'); assert.match(await wail.textContent('.hard'), /wrong article/); assert.match(await wail.textContent('.nextl'), /4. Januar/); const before = S.rev;
  for (const day of ['2027-01-04', '2027-01-09']) { await wail.setInputFiles('.rec [type=file]', { name: 'a.mp3', mimeType: 'audio/mpeg', buffer: Buffer.alloc(2000) }); await wail.fill('[name=title]', 'Viel Glück!'); await wail.fill('[name=day]', day); await wail.click('[data-r=send]'); await wail.waitForFunction(n => document.querySelectorAll('[data-list] li').length === n, S.uploads + 1).catch(() => {}); await wail.waitForTimeout(200); } assert.equal(S.uploads, 2); await snap(wail, 'wail');
  await wail.goto(U + '#/tag/2027-01-04'); await wail.waitForSelector('.wail-card .hard'); await wail.click('[data-tick] >> nth=-1'); await wail.waitForTimeout(100); assert.equal(S.rev, before, 'coach cannot write'); await snap(wail, 'wail-lesson');
  // Lyna hears only what is unlocked
  await phone.goto(U + '#/plan'); await phone.reload(); await phone.goto(U + '#/'); await phone.waitForSelector('.notes li'); assert.equal(await phone.locator('.notes li').count(), 1); await snap(phone, 'today');
  await phone.goto(U + '#/tag/2027-01-09'); await phone.waitForSelector('.lock'); assert.equal(await phone.locator('.notes li').count(), 0); await phone.goto(U + '#/fortschritt'); await phone.waitForSelector('[data-p], [data-push] p'); await snap(phone, 'progress'); await laptop.goto(U + '#/karten'); await snap(laptop, 'cards');
  await phone.goto(U + '#/fortschritt'); await phone.click('[data-act=wipe]'); await phone.waitForTimeout(400); await phone.clock.runFor(9000); await phone.waitForTimeout(200); await laptop.clock.runFor(125000); await laptop.waitForTimeout(300); assert.equal(Object.keys(S.doc.done).length, 0, 'wipe wins, laptop does not bring it back');
  await wail.goto(U + '#/wail'); await wail.click('[data-t=off]'); await wail.waitForSelector('.login'); await wail.goto(U + '#/plan'); await wail.reload(); await wail.waitForSelector('.login'); assert.equal(await wail.evaluate(() => localStorage.getItem('linie-a1-conn')), null);
  assert.deepEqual(errs, []); console.log('e2e-two ok'); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
