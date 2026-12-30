// All progress lives in this browser (localStorage). No accounts, no server.
import { DefaultScheduler } from './vendor/ts-fsrs.js';
import { CARDS } from './cards.js';
import { DAYS } from './plan.js';

const KEY = 'linie-a1';
const fresh = () => ({ v: 1, cards: {}, log: [], done: {}, set: { front: 'de', autoplay: true, theme: 'auto', newMax: 50 } });
let S = fresh();
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw?.v === 1) S = { ...S, ...raw, set: { ...S.set, ...raw.set } }; } catch { /* storage blocked or empty */ }
export const state = S;
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } };

// The study day rolls over at 04:00, so a late session still counts for the evening.
const offset = new URLSearchParams(location.search).get('date');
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
  const n = now(), prev = S.cards[id] || null;
  const card = memory(id) || scheduler.newCard({ now: n });
  S.cards[id] = scheduler.review({ card, grade: g, now: n }).card;
  S.log.push([+n, id, g, prev ? 0 : 1]);
  save();
  return () => { if (prev) S.cards[id] = prev; else delete S.cards[id]; S.log.pop(); save(); };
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

export const doneOf = date => S.done[date] || (S.done[date] = []);
export function toggle(date, i, on) { const a = doneOf(date), at = a.indexOf(i); if ((on ?? at < 0)) { if (at < 0) a.push(i); } else if (at >= 0) a.splice(at, 1); save(); }
export const dayDone = d => !d.off && d.items.filter(x => x.kind !== 'break').every(x => (S.done[d.date] || []).includes(x.i));
export function streak() {
  const active = new Set(S.log.map(l => ymd(new Date(l[0] - 4 * 36e5)))); Object.entries(S.done).forEach(([d, a]) => a.length && active.add(d));
  let n = 0; const d = new Date(`${today()}T12:00`);
  if (!active.has(ymd(d))) d.setDate(d.getDate() - 1);
  for (;;) { const k = ymd(d); if (active.has(k)) n++; else if (!DAYS.find(x => x.date === k)?.off) break; d.setDate(d.getDate() - 1); }
  return n;
}
export const replaceAll = obj => { if (obj?.v !== 1 || typeof obj.cards !== 'object' || !Array.isArray(obj.log)) throw new Error('bad'); localStorage.setItem(KEY, JSON.stringify(obj)); };
export const wipe = () => localStorage.removeItem(KEY);
