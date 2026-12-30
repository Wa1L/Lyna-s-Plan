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
const id = CARDS[0].id, before = JSON.stringify(db.state.cards[id]); db.grade(id, 1)(); assert.equal(JSON.stringify(db.state.cards[id]), before, 'undo'); console.log('all ok');
