// Progress lives in localStorage. If a line code is connected, sync.js also keeps a copy on the server.
import { DefaultScheduler } from './vendor/ts-fsrs.js';
import { CARDS } from './cards.js';
import { DAYS } from './plan.js';
import { merge, logKey } from './merge.js';

const offset = new URLSearchParams(location.search).get('date');
const CONN = 'linie-a1-conn';
export let conn = null; try { conn = JSON.parse(localStorage.getItem(CONN)); } catch { /* none */ }
export const setConn = c => { conn = c; try { c ? localStorage.setItem(CONN, JSON.stringify(c)) : localStorage.removeItem(CONN); } catch { /* storage blocked */ } };
export const isPreview = !!offset;                       // ?date=... is a sandbox and never touches real progress
export const coach = !isPreview && conn?.role === 'coach'; // Wail's device mirrors Lyna's progress, read-only
const KEY = isPreview ? 'linie-a1-preview' : coach ? 'linie-a1-coach' : 'linie-a1';
const fresh = () => ({ v: 1, e: 0, cards: {}, cm: {}, log: [], gone: [], done: {}, dm: {}, game: {}, dict: {}, best: 0, sm: 0, set: { front: 'de', autoplay: true, theme: 'auto', newMax: 50 } });
const S = fresh();
const load = raw => { if (raw?.v === 1) { const f = fresh(); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, f, raw, { set: { ...f.set, ...raw.set } }); } };
try { load(JSON.parse(localStorage.getItem(KEY))); } catch { /* storage blocked or empty */ }
export const state = S;
let changed = 0; const subs = []; export const onChange = f => subs.push(f); export const version = () => changed;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } };
export const save = () => { if (coach) return true; changed++; const k = store(); subs.forEach(f => f()); return k; };
/** Take in a copy from the server or another tab. */
export const absorb = doc => { load(coach ? doc : merge(S, doc)); store(); };
if (!coach && !isPreview) globalThis.addEventListener?.('storage', e => { if (e.key === KEY && e.newValue) try { load(merge(S, JSON.parse(e.newValue))); } catch { /* ignore */ } });

// The study day rolls over at 04:00, so a late session still counts for the evening.
const shift = offset ? new Date(`${offset}T19:30:00`) - Date.now() : 0;
export const now = () => new Date(Date.now() + shift);
const pad = n => String(n).padStart(2, '0');
export const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => ymd(new Date(+now() - 4 * 36e5));
const dayEnd = () => { const d = new Date(+now() - 4 * 36e5); d.setDate(d.getDate() + 1); d.setHours(4, 0, 0, 0); return +d; };

export const START = DAYS[0].date, END = DAYS.at(-1).date;
// During the course nothing disappears for more than two weeks, so every card returns before the mock exam.
export const scheduler = await DefaultScheduler({ version: 'FSRS-7', desiredRetention: 0.92, maximumInterval: today() <= END ? 14 : 365 });

const revive = c => ({ ...c, dueAt: new Date(c.dueAt), lastReviewAt: c.lastReviewAt ? new Date(c.lastReviewAt) : null });
export const memory = id => S.cards[id] ? revive(S.cards[id]) : null;
export const preview = id => { const n = now(); const card = memory(id) || scheduler.newCard({ now: n }); return [...scheduler.preview({ card, now: n })].map(x => ({ grade: x.grade, ms: x.card.dueAt - n })); };
export function grade(id, g) {
  if (coach) return () => {};
  const n = now(), prev = S.cards[id] || null;
  const card = memory(id) || scheduler.newCard({ now: n });
  S.cards[id] = scheduler.review({ card, grade: g, now: n }).card;
  const entry = [+n, id, g, prev ? 0 : 1]; S.cm[id] = Date.now(); S.log.push(entry);
  save();
  return () => { if (prev) S.cards[id] = prev; else delete S.cards[id]; S.cm[id] = Date.now(); S.gone.push(logKey(entry)); S.log = S.log.filter(l => logKey(l) !== logKey(entry)); save(); };
}

export const BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
const deckDate = {}; DAYS.forEach(d => d.cards.forEach(k => { deckDate[k] = d.date; }));
export const deckDay = k => deckDate[k];
export const deck = k => CARDS.filter(c => c.d === k);

const span = c => new Date(c.dueAt) - new Date(c.lastReviewAt);
const isShort = c => span(c) < 6 * 36e5;
export function isDue(id) { const c = S.cards[id]; if (!c) return false; return isShort(c) ? new Date(c.dueAt) <= now() : +new Date(c.dueAt) < dayEnd(); }
export const soon = id => { const c = S.cards[id]; return !!c && isShort(c) && +new Date(c.dueAt) < dayEnd(); };
export const newToday = () => S.log.filter(l => l[3] && ymd(new Date(l[0] - 4 * 36e5)) === today()).length;

/** Cards for the daily session: due first, then new ones from every deck the plan has opened so far. */
export function queue(scope = null) {
  const pool = scope ? CARDS.filter(scope) : CARDS;
  const due = pool.filter(c => isDue(c.id) || soon(c.id)).sort((a, b) => new Date(S.cards[a.id].dueAt) - new Date(S.cards[b.id].dueAt)).map(c => c.id);
  let fresh = pool.filter(c => !S.cards[c.id]);
  if (!scope) fresh = fresh.filter(c => deckDate[c.d] <= today()).sort((a, b) => deckDate[a.d] < deckDate[b.d] ? -1 : deckDate[a.d] > deckDate[b.d] ? 1 : 0).slice(0, Math.max(0, S.set.newMax - newToday()));
  return { due, fresh: fresh.map(c => c.id) };
}

export const doneOf = date => S.done[date] || [];
export function toggle(date, i, on) { if (coach) return; const a = S.done[date] || (S.done[date] = []), at = a.indexOf(i); if ((on ?? at < 0)) { if (at < 0) a.push(i); } else if (at >= 0) a.splice(at, 1); (S.dm[date] ||= {})[i] = Date.now(); save(); }
export const dayDone = d => !d.off && d.items.filter(x => x.kind !== 'break').every(x => (S.done[d.date] || []).includes(x.i));
export function streak() {
  const active = new Set(S.log.map(l => ymd(new Date(l[0] - 4 * 36e5)))); Object.entries(S.done).forEach(([d, a]) => a.length && active.add(d));
  let n = 0; const d = new Date(`${today()}T12:00`);
  if (!active.has(ymd(d))) d.setDate(d.getDate() - 1);
  for (;;) { const k = ymd(d); if (active.has(k)) n++; else if (!DAYS.find(x => x.date === k)?.off) break; d.setDate(d.getDate() - 1); }
  return n;
}
export const setting = (k, v) => { S.set[k] = v; S.sm = Date.now(); save(); };
export const drill = (kind, id, ok) => { if (coach) return; const [r = 0, w = 0] = S[kind][id] || []; S[kind][id] = [r + (ok ? 1 : 0), w + (ok ? 0 : 1), Date.now()]; save(); };
export const best = n => { if (!coach && n > S.best) { S.best = n; save(); return true; } return false; };
const again = () => { const m = {}; for (const [, id, g] of S.log) if (g < 3) (m[id] ||= [0, 0])[g - 1]++; return m; };
/** Cards she struggles with most: forgotten in reviews, wrong article in the game, missed in dictation. */
export function hardest(type, n = 12) {
  const a = again();
  return CARDS.filter(c => c.t === type).map(c => { const [f = 0, h = 0] = a[c.id] || [], g = S.game[c.id]?.[1] || 0, d = S.dict[c.id]?.[1] || 0; return { c, forgot: f, game: g, dict: d, score: f * 2 + h * .5 + g * 1.5 + d }; }).filter(x => x.score >= 1.5).sort((x, y) => y.score - x.score).slice(0, n);
}
export const open = c => deckDate[c.d] <= today() || !!S.cards[c.id];
export function practisePool(kind, test) {
  const a = again(); let p = CARDS.filter(c => c.t === 'v' && test(c)); const now = p.filter(open); p = now.length >= 12 ? now : p.filter(c => c.u <= 1);
  return p.map(c => { const [r = 0, w = 0] = S[kind][c.id] || []; return { c, w: 1 + 4 * w / (r + 1) + 2 * (a[c.id]?.[0] || 0) }; });
}
export const summary = () => ({ streak: streak(), top: hardest('v', 3).map(x => x.c.de) });
export const replaceAll = obj => { if (obj?.v !== 1 || typeof obj.cards !== 'object' || !Array.isArray(obj.log)) throw new Error('bad'); load({ ...obj, e: Date.now() }); save(); };
export const wipe = () => { load({ ...fresh(), e: Date.now() }); save(); };
