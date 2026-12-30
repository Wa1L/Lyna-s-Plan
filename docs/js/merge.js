// Combines two copies of the progress (two devices) without losing anything. Pure, tested in tools/test.mjs.
const stamp = (s, id) => s.cm?.[id] ?? (s.cards?.[id] ? +new Date(s.cards[id].lastReviewAt || 0) || 1 : 0);
const newest = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) if (!o[k] || b[k][2] > o[k][2]) o[k] = b[k]; return o; };
const byTime = (a = {}, b = {}, t) => { const o = { ...a }; for (const k in b) if (!(k in o) || t(b[k]) > t(o[k])) o[k] = b[k]; return o; };
export const logKey = l => `${l[0]}|${l[1]}`;
export function merge(a, b) {
  // e = epoch: "delete everything" and "load backup" start a new one, and the newest epoch wins completely.
  if ((a.e || 0) !== (b.e || 0)) return structuredClone((a.e || 0) > (b.e || 0) ? a : b);
  const o = { v: 1, e: a.e || 0, cards: {}, cm: {}, done: {}, dm: {} };
  for (const id of new Set([...Object.keys(a.cards || {}), ...Object.keys(b.cards || {}), ...Object.keys(a.cm || {}), ...Object.keys(b.cm || {})])) {
    const s = stamp(b, id) > stamp(a, id) ? b : a; o.cm[id] = stamp(s, id); if (s.cards?.[id]) o.cards[id] = s.cards[id];
  }
  o.gone = [...new Set([...(a.gone || []), ...(b.gone || [])])]; const gone = new Set(o.gone), log = new Map();
  for (const l of [...(a.log || []), ...(b.log || [])]) if (!gone.has(logKey(l))) log.set(logKey(l), l);
  o.log = [...log.values()].sort((x, y) => x[0] - y[0] || (x[1] < y[1] ? -1 : 1));
  for (const d of new Set([...Object.keys(a.done || {}), ...Object.keys(b.done || {})])) {
    const x = a.done?.[d] || [], y = b.done?.[d] || [], p = a.dm?.[d] || {}, q = b.dm?.[d] || {}; o.done[d] = []; o.dm[d] = {};
    for (const i of new Set([...x, ...y, ...Object.keys(p).map(Number), ...Object.keys(q).map(Number)])) { // every tick has its own time
      const ta = p[i] ?? +x.includes(i), tb = q[i] ?? +y.includes(i); if ((tb > ta ? y : x).includes(i)) o.done[d].push(i); o.dm[d][i] = Math.max(ta, tb);
    }
    o.done[d].sort((m, n) => m - n);
  }
  const s = (b.sm || 0) > (a.sm || 0) ? b : a; o.set = { ...s.set }; o.sm = s.sm || 0;
  o.game = newest(a.game, b.game); o.dict = newest(a.dict, b.dict); o.build = newest(a.build, b.build); o.best = Math.max(a.best || 0, b.best || 0);
  o.moves = byTime(a.moves, b.moves, x => x[1]); o.tests = byTime(a.tests, b.tests, x => x.ts); o.stamps = byTime(a.stamps, b.stamps, x => -x); // the first stamp counts
  return structuredClone(o);
}
