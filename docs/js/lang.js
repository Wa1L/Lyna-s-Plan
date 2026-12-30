// Two versions of the app: German with English help ("de"), and French ("fr").
// The French texts are in fr.js and fr-cards.js. They are put in place of the originals, so nothing else needs to know about them.
import { CARDS } from './cards.js';
import { UNITS } from './units.js';
import { DAYS } from './plan.js';
import { VIDEOS } from './videos.js';
import { TASKS, TESTS } from './exam.js';

const KEY = 'linie-a1-lang';
let saved = null; try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
export const lang = saved === 'fr' || saved === 'de' ? saved : (globalThis.navigator?.language || '').startsWith('fr') ? 'fr' : 'de';
export const setLang = l => { try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ } };
export const locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
// French puts a space that never breaks before ! ? : ; and inside « »
export const nb = s => s.replace(/ ([!?:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

let F = null;
const look = (map, rules, t) => { if (Object.hasOwn(map, t)) return map[t]; let out = t; for (const [re, to] of rules) out = out.replace(re, to); return out; };
/** Interface text. Unknown text comes back unchanged. */
export const tr = t => { if (!F) return t; const core = t.trim().replace(/\s+/g, ' '); if (!core) return t; const out = look(F.UI, F.RULES, core); return out === core ? t : nb(/^\s*/.exec(t)[0] + out + /\s*$/.exec(t)[0]); };
export const ask = t => confirm(tr(t));
/** Text from the plan, tests and tasks. */
export function text(F, t) {
  const p = Object.hasOwn(F.TEXT, t) ? null : F.PAGES.exec(t);
  return nb(p ? F.pages(p[1]) + (p[2] ? ` ${look(F.TEXT, F.TEXT_RULES, p[2])}` : '') : look(F.TEXT, F.TEXT_RULES, t));
}
/** Replaces the English help in all contents. */
export function apply(F, C) {
  const T = t => text(F, t);
  for (const c of CARDS) {
    const f = C[c.id]; if (!f) continue; c.en = nb(f[0]);
    if (c.t === 'v') c.exEn = nb(f[1]); else { c.note = nb(f[1]); c.q = F.QUESTIONS[c.q] ? nb(F.QUESTIONS[c.q]) : f[2] ? c.q.replace(/\([^)]*\)/, `(${nb(f[2])})`) : c.q; }
  }
  UNITS.forEach((u, i) => { const f = F.UNITS_FR[i]; u.en = nb(f.en); u.goals = f.goals.map(nb); u.grammar = f.grammar.map(g => g.map(nb)); });
  Object.values(VIDEOS).forEach((v, i) => { v.note = nb(F.VIDEO_NOTES[i]); });
  for (const d of DAYS) {
    d.tag = T(d.tag); for (const x of d.items) { x.title = T(x.title); x.detail = T(x.detail); }
    if (d.wail) { d.wail.why = T(d.wail.why); d.wail.bring = T(d.wail.bring); d.wail.steps = d.wail.steps.map(([m, s]) => [m, T(s)]); }
  }
  for (const k of TASKS) k.en = T(k.en);
  for (const t of TESTS) { t.units = T(t.units); t.speak = t.speak.map(([a, b, p]) => [a, T(b), p]); }
}

if (lang === 'fr' && globalThis.document) {
  let C; [F, { CARDS_FR: C }] = await Promise.all([import('./fr.js'), import('./fr-cards.js')]); apply(F, C);
  document.documentElement.lang = 'fr'; document.title = 'Linie A1 · L’allemand de Lyna';
  // The screens are written once, in the original. Text is swapped as it appears, before it is painted.
  const KEEP = '[lang=de],textarea,script,style,.de,.pl,.exm b,.words strong,.hard strong,.tile,[translate=no]', ATTR = ['aria-label', 'placeholder'];
  const node = n => { if (n.parentElement?.closest(KEEP)) return; const to = tr(n.data); if (to !== n.data) n.data = to; };
  const attrs = e => { for (const a of ATTR) { const v = e.getAttribute(a); if (v) { const to = tr(v); if (to !== v) e.setAttribute(a, to); } } };
  const walk = r => { if (r.nodeType === 3) return node(r); if (r.nodeType !== 1) return; attrs(r); r.querySelectorAll('[aria-label],[placeholder]').forEach(attrs); const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); while (w.nextNode()) node(w.currentNode); };
  walk(document.body);
  new MutationObserver(ms => { for (const m of ms) m.type === 'childList' ? m.addedNodes.forEach(walk) : m.type === 'characterData' ? node(m.target) : attrs(m.target); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
}
