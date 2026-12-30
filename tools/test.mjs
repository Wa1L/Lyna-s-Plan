// Simulates the whole month with the real store + FSRS-7. Run: node tools/test.mjs
import assert from 'node:assert/strict';
const RealDate = Date; let T = +new RealDate('2026-12-31T19:05:00');
globalThis.Date = class extends RealDate { constructor(...a) { a.length ? super(...a) : super(T); } static now() { return T; } };
const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: k => delete mem[k] }; globalThis.location = { search: '' };
const { DAYS } = await import('../docs/js/plan.js'), { CARDS } = await import('../docs/js/cards.js'), db = await import('../docs/js/store.js');
assert.equal(new Set(CARDS.map(c => c.id)).size, CARDS.length, 'unique ids');
const decks = DAYS.flatMap(d => d.cards); assert.equal(new Set(decks).size, decks.length); for (const c of CARDS) assert.ok(decks.includes(c.d), c.d); for (const k of decks) assert.ok(db.deck(k).length, k);
for (const d of DAYS) if (!d.off) { assert.ok(d.items.some(x => x.kind === 'video'), d.date); if (!d.weekend) assert.ok(d.end <= '21:15', d.date + d.end); }
assert.deepEqual(DAYS.filter(d => d.wail).flatMap(d => d.units).filter(u => u === 3 || u === 4), [3, 4]);
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const load = [];
for (const d of DAYS) {
  T = +new RealDate(`${d.date}T19:05:00`); assert.equal(db.today(), d.date); if (d.off) { load.push(`${d.date.slice(5)} off`); continue; }
  let n = 0, q = db.queue(); const start = `${q.due.length} due + ${q.fresh.length} new`;
  while ((q = db.queue(), q.due.length + q.fresh.length) && n < 900) { const id = q.due.find(db.isDue) ?? q.fresh[0] ?? q.due[0]; const isNew = !db.state.cards[id]; db.grade(id, isNew ? (rnd() < .35 ? 1 : 3) : rnd() < .1 ? 1 : rnd() < .2 ? 2 : 3); T += 8000; n++; }
  assert.ok(n < 900, 'session ends'); load.push(`${d.date.slice(5)} ${start}, ${n} answers, ${Math.round(n * 8 / 60)} min`);
}
assert.equal(Object.keys(db.state.cards).length, CARDS.length, 'every card introduced'); console.log(load.join('\n'));
const id = CARDS[0].id, before = JSON.stringify(db.state.cards[id]); db.grade(id, 1)(); assert.equal(JSON.stringify(db.state.cards[id]), before, 'undo');

// Merge of two devices
const { merge } = await import('../docs/js/merge.js'), dev = (o = {}) => ({ v: 1, e: 0, cards: {}, cm: {}, log: [], gone: [], done: {}, dm: {}, game: {}, dict: {}, best: 0, sm: 0, set: {}, ...o });
const a = dev({ cards: { x: { n: 1 }, y: { n: 1 } }, cm: { x: 10, y: 10 }, log: [[10, 'x', 3, 1], [11, 'y', 3, 1]], done: { d: [0, 1] }, dm: { d: { 0: 5, 1: 5 } }, best: 4 }), b = dev({ cards: { x: { n: 2 } }, cm: { x: 20, y: 30 }, log: [[10, 'x', 3, 1], [20, 'x', 1, 0]], gone: ['11|y'], done: { d: [0, 3], q: [2] }, dm: { d: { 0: 4, 1: 9, 3: 2 }, q: { 2: 1 } }, best: 7 });
for (const m of [merge(a, b), merge(b, a)]) { assert.deepEqual(m.cards, { x: { n: 2 } }, 'newer review wins, undone card stays gone'); assert.deepEqual(m.log.map(l => l[0]), [10, 20]); assert.deepEqual(m.done, { d: [0, 3], q: [2] }); assert.equal(m.best, 7); assert.deepEqual(merge(m, a), m, 'idempotent'); }
assert.deepEqual(merge(a, dev({ e: 1 })).cards, {}, 'wipe wins everywhere');
// Dictation and game
globalThis.Audio = class { addEventListener() {} }; globalThis.fetch = async () => ({ json: async () => [] });
const pr = await import('../docs/js/practice.js'); assert.ok(pr.compare('Ich heiße Lyna.', 'ich heiße lyna').ok); assert.deepEqual(pr.compare('Ich bin müde.', 'Ich mude').out, [['Ich', 'ok'], ['mude', 'extra'], ['bin', 'miss'], ['müde', 'miss']]);
const nouns = CARDS.filter(c => c.t === 'v' && pr.isNoun(c)); assert.ok(nouns.length > 150, 'nouns ' + nouns.length); T = +new RealDate('2026-12-31T19:05:00'); assert.ok(db.practisePool('game', pr.isNoun).length >= 12); assert.ok(db.practisePool('dict', c => c.ex && !/\d/.test(c.ex)).length >= 8);
const w = nouns[0]; for (let i = 0; i < 60; i++) db.drill('game', w.id, false); assert.equal(db.hardest('v')[0].c.id, w.id, 'hardest first');
// Reminders and calendars
globalThis.Date = RealDate; const fs = await import('node:fs'), rows = JSON.parse(fs.readFileSync(new URL('../docs/schedule.json', import.meta.url))), L = await import('../supabase/functions/line/lib.ts');
for (const r of rows) { const d = DAYS.find(x => x.date === r.date); assert.deepEqual([r.title, r.start, r.end, r.min], [d.title, d.items[0].at, d.end, d.minutes], 'run tools/build-schedule.mjs'); }
for (const d of DAYS) d.items.forEach((x, i) => { const n = d.items[i + 1]; if (n) assert.ok(L.mins(x.at) + x.min <= L.mins(n.at), `${d.date} overlap at ${n.at}`); });
const R = (date, t, role = 'learner', done = [], sum) => L.reminder(rows, role, { date, min: L.mins(t) }, done, false, sum);
assert.equal(R('2027-01-04', '18:54'), null); assert.match(R('2027-01-04', '18:55').title, /19:00/); assert.equal(R('2027-01-04', '19:10'), null); assert.match(R('2027-01-03', '09:55').title, /10:00/); assert.equal(R('2027-01-02', '18:55'), null, 'day off'); assert.equal(R('2027-01-04', '18:55', 'learner', rows.find(r => r.date === '2027-01-04').ticks), null, 'already done');
const wd = rows.find(r => r.date === '2027-01-04'), at = L.mins(wd.wail.at) - 20, hm = `${String(at / 60 | 0).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`; assert.match(R('2027-01-04', hm, 'coach', [], { streak: 4, top: ['der Apfel'] }).body, /4 days in a row.*der Apfel/); assert.equal(R('2027-01-05', '18:55', 'coach'), null);
assert.equal(L.localToUtc('2027-01-04', '19:00', 'Africa/Algiers').toISOString(), '2027-01-04T18:00:00.000Z'); assert.equal(L.localToUtc('2027-01-04', '19:00', 'America/New_York').toISOString(), '2027-01-05T00:00:00.000Z');
const ics = L.calendar(rows, 'lessons', 'Europe/Berlin', 'https://x/'); assert.equal(ics.match(/BEGIN:VEVENT/g).length, 6); assert.ok(ics.split('\r\n').every(l => Buffer.byteLength(l) <= 75)); assert.equal(L.calendar(rows, 'study', 'UTC', 'https://x/').match(/BEGIN:VEVENT/g).length, 30);
console.log('all ok');
