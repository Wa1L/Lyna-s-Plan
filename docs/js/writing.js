// Writing corner (Lyna writes, Wail corrects) and the weekly mini-tests.
import { ask, locale } from './lang.js';
import * as db from './store.js';
import * as sy from './sync.js';
import * as audio from './audio.js';
import { diff } from './practice.js';
import { TASKS, TESTS, FULL, formOk, wordCount } from './exam.js';
import { CLIPS } from './exam-audio.js';

const local = (k, v) => { k = `linie-a1-${db.isPreview ? 'preview-' : ''}${k}`; try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
let cache = null, at = 0;
/** Texts and speaking points from the server; the last known copy when offline. */
export async function load(force) {
  if (!sy.live()) return { texts: [], scores: [] };
  if (!cache || force || Date.now() - at > 6e4) try { cache = await sy.call('texts'); at = Date.now(); local('texts', cache); } catch { cache ||= local('texts') || { texts: [], scores: [], offline: true }; }
  return cache;
}
const task = id => TASKS.find(t => t.id === id), of = (data, id) => data.texts.filter(t => t.task === id).sort((a, b) => a.sent_at < b.sent_at ? 1 : -1);
const waiting = t => t && !t.fixed_at;
const UML = `<div class="uml">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(x => `<button type="button" data-u="${x}">${x}</button>`).join('')}</div>`;
const umlauts = (box, get) => { box.onclick = e => { const u = e.target.dataset.u, t = get(); if (!u || !t) return; t.setRangeText(u, t.selectionStart, t.selectionEnd, 'end'); t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); }; };
const tokens = s => s.trim().replace(/\n+/g, ' \n ').split(/ +/);
const marked = (x, mine, fixed) => diff(tokens(fixed), tokens(mine)).map(([w, k]) => w === '\n' ? '<br>' : k === 'ok' ? x.esc(w) : k === 'miss' ? `<ins>${x.esc(w)}</ins>` : `<del>${x.esc(w)}</del>`).join(' ');
const when = s => new Date(s).toLocaleDateString(locale, { day: 'numeric', month: 'short' });
const paper = (x, s) => `<p class="paper" lang="de">${x.esc(s).replace(/\n/g, '<br>')}</p>`;
const drafts = () => local('drafts') || {}, setDraft = (id, v) => { const d = drafts(); if (v) d[id] = v; else delete d[id]; local('drafts', d); };
const result = (x, t) => `<article class="panel text"><header><h3>${waiting(t) ? 'Sent' : 'Corrected'} <small>${when(t.fixed_at || t.sent_at)}</small></h3>${waiting(t) ? '' : `<b class="pts">${+t.points}<small> of 10</small></b>`}</header>${waiting(t) ? paper(x, t.body) : `<p class="paper diff" lang="de">${marked(x, t.body, t.fixed)}</p>${t.body.trim() === t.fixed.trim() ? '<p class="verdict good">No mistakes. Wunderbar!</p>' : '<p class="soft">Red was wrong or extra, green is how it should be.</p>'}${t.comment ? `<p class="note"><b>Wail:</b> ${x.esc(t.comment)}</p>` : ''}`}</article>`;

async function send(x, id, body) { await sy.call('text-send', { task: id, title: task(id).title, body }); setDraft(id); db.tickLink(`#/schreiben/${id}`); await load(true); }
const why = () => db.isPreview ? 'This is a preview, so nothing can be sent.' : 'Sign in under Fortschritt, then you can send it to Wail. Your draft is saved here.';

export async function corner(x, stay) {
  const data = await load(); if (!stay()) return; const t = db.today(), dr = drafts();
  const row = k => { const l = of(data, k.id)[0], s = l ? waiting(l) ? (db.coach ? '<b class="chip hot">To correct</b>' : '<b class="chip">With Wail</b>') : `<b class="chip good">${+l.points}/10${!db.coach && !l.seen_at ? ', new!' : ''}</b>` : db.coach ? '' : dr[k.id] ? '<b class="chip">Draft</b>' : ''; return `<li><a href="#/schreiben/${k.id}"><span><strong>${x.esc(k.title)}</strong><small>${k.from > t && !l ? `Planned for ${x.short(k.from)}` : x.esc(k.en)}</small></span>${s}</a></li>`; };
  const list = [...TASKS]; if (db.coach) list.sort((a, b) => !!waiting(of(data, b.id)[0]) - !!waiting(of(data, a.id)[0]));
  x.main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Schreibecke</h1><p>${db.coach ? 'Lyna’s texts. Fix them right in the text; the app marks what you changed.' : 'Short texts like in the exam. Write one, send it, and Wail corrects it here.'}</p></header>${data.offline ? '<p class="soft">Offline right now. You see the last saved copy.</p>' : ''}<ul class="tasks">${list.map(row).join('')}</ul></div>`;
}

export async function write(x, id, stay) {
  const k = task(id); if (!k) { location.hash = '#/schreiben'; return; }
  const data = await load(); if (!stay()) return; const all = of(data, id), last = all[0];
  const head = `<nav class="pn"><a href="#/schreiben">← All texts</a></nav><header class="ph"><h1>${x.esc(k.title)}</h1></header><section class="panel brief"><p lang="de"><b>${x.esc(k.de)}</b></p><ul>${k.points.map(p => `<li lang="de">${x.esc(p)}</li>`).join('')}</ul><p class="soft">${db.coach ? `Goal: about ${k.words} words.` : `Write something about every point, about ${k.words} words. Useful: <span lang="de">${x.esc(k.hint)}</span>`}</p></section>`;
  if (db.coach) {
    if (!last) { x.main.innerHTML = `<div class="wrap page narrow">${head}<p>Lyna has not sent this text yet.</p></div>`; return; }
    x.main.innerHTML = `<div class="wrap page narrow">${head}<h2>What Lyna wrote <small class="soft">${wordCount(last.body)} words</small></h2>${paper(x, last.body)}
      <form class="fix"><label>Your correction<textarea name="fixed" rows="9" lang="de" maxlength="3000" spellcheck="false">${x.esc(last.fixed || last.body)}</textarea></label><div><h3>What she will see</h3><p class="paper diff" lang="de" data-live></p></div>
      <label>A short comment<textarea name="comment" rows="3" maxlength="1000" placeholder="What was good? What should she look at again?">${x.esc(last.comment || '')}</textarea></label>
      <label>Points <output>${+(last.points ?? 8)}</output> of 10<input type="range" name="points" min="0" max="10" step="0.5" value="${+(last.points ?? 8)}"></label><p class="soft">Like in the exam: 3 points for each of the three topics, 1 for greeting and goodbye.</p><button class="btn">${last.fixed_at ? 'Update the correction' : 'Send back to Lyna'}</button></form>${all.slice(1).filter(t => t.fixed_at).map(t => result(x, t)).join('')}</div>`;
    const f = x.$('.fix'), live = () => { x.$('[data-live]').innerHTML = marked(x, last.body, f.fixed.value); }; live(); f.fixed.oninput = live; f.points.oninput = () => { x.$('output').textContent = +f.points.value; };
    f.onsubmit = async e => { e.preventDefault(); if (!f.fixed.value.trim()) return; const b = x.$('.btn', f); b.disabled = true; try { await sy.call('text-fix', { id: last.id, sent_at: last.sent_at, title: k.title, fixed: f.fixed.value, comment: f.comment.value, points: +f.points.value }); await load(true); x.toast('Sent back to Lyna'); location.hash = '#/schreiben'; } catch (er) { b.disabled = false; if (er.status === 409) { await load(true); x.toast('Lyna sent a newer version. Open the text again.'); } else x.toast('Could not send it. Your correction is still here.'); } };
    return;
  }
  x.main.innerHTML = `<div class="wrap page narrow">${head}<form class="fix"><label>${last ? waiting(last) ? 'Change it before Wail corrects it' : 'Write it again, even better' : 'Your text'}<textarea name="body" rows="9" lang="de" maxlength="3000" autocomplete="off" autocorrect="off" spellcheck="false"></textarea></label>${UML}<div class="row"><button class="btn">Send to Wail</button><span class="soft" data-n></span></div>${sy.live() ? '' : `<p class="soft">${why()}</p>`}</form>${all.map(t => result(x, t)).join('')}</div>`;
  const f = x.$('.fix'), n = () => { const c = wordCount(f.body.value); x.$('[data-n]').textContent = `${c} of about ${k.words} words`; }; f.body.value = drafts()[id] ?? (waiting(last) ? last.body : ''); n();
  f.body.oninput = () => { setDraft(id, f.body.value); n(); }; umlauts(x.$('.uml'), () => f.body);
  f.onsubmit = async e => { e.preventDefault(); if (!f.body.value.trim()) return f.body.focus(); if (!sy.live()) return x.toast(why()); const b = x.$('.btn', f); b.disabled = true; try { await send(x, id, f.body.value); x.toast('Sent! Wail gets a message.'); x.celebrate(); if (stay()) write(x, id, stay); } catch { b.disabled = false; x.toast('No connection. Your draft is saved, try again later.'); } };
  if (last?.fixed_at && !last.seen_at && sy.live()) { last.seen_at = 'now'; sy.call('text-seen', { task: id }).catch(() => {}); }
}

/* ---------- Mini-tests ---------- */
const SK = [['hoeren', 'Hören'], ['lesen', 'Lesen'], ['schreiben', 'Schreiben'], ['sprechen', 'Sprechen']];
/** Points per skill; null = still open. */
export function skills(n, data) {
  const r = db.state.tests[n], t = TESTS[n - 1], w = of(data, t.task).find(z => z.fixed_at), s = data.scores.find(z => z.test === n);
  return { hoeren: r ? r.hp : null, lesen: r ? r.lp : null, schreiben: r && w ? r.fp + +w.points : null, sprechen: s ? +s.points : null, form: r?.fp ?? null };
}
const pct = (v, k) => Math.round(v / FULL[k] * 100);
const bars = (x, s, wait) => `<ul class="skills">${SK.map(([k, l]) => `<li><span>${l}</span><span class="bar" aria-hidden="true"><b style="width:${s[k] === null ? 0 : pct(s[k], k)}%"></b></span><b>${s[k] === null ? `<small>${wait[k]}</small>` : `${pct(s[k], k)}%`}</b></li>`).join('')}</ul>`;
const waits = (n, data) => { const tx = of(data, TESTS[n - 1].task)[0], done = db.state.tests[n]; return { hoeren: 'open', lesen: 'open', schreiben: !done ? 'open' : tx ? 'with Wail' : 'not sent', sprechen: 'with Wail' }; };
const total = s => { const v = SK.map(([k]) => s[k]).every(z => z !== null) ? SK.reduce((a, [k]) => a + s[k] / FULL[k] * 25, 0) : null; return v === null ? '' : `<p class="total"><b>${Math.round(v)} of 100</b> ${v >= 60 ? 'That would be a pass.' : 'The exam needs 60.'}</p>`; };
export async function summary(x) {
  const box = x.$('[data-tests]'); if (!box) return; const data = await load(); if (!box.isConnected) return;
  box.innerHTML = `<div class="trio">${TESTS.map(t => { const s = skills(t.id, data); return `<a class="panel" href="#/test/${t.id}"><h3>Mini-Test ${t.id}</h3><p class="soft">${x.esc(t.units)}, ${x.short(t.date)}</p>${bars(x, s, waits(t.id, data))}${total(s)}</a>`; }).join('')}</div>`;
}

const KEY = 'test'; // the test in progress survives a reload
export async function test(x, n, stay) {
  const t = TESTS[n - 1]; if (!t) { location.hash = '#/karten'; return; }
  const data = await load(); if (!stay()) return; const saved = local(KEY);
  if (!db.coach && saved?.n === n) return run(x, t, saved, stay);
  overview(x, t, data, stay);
}
function overview(x, t, data, stay) {
  const r = db.state.tests[t.id], s = skills(t.id, data), sc = data.scores.find(z => z.test === t.id);
  x.main.innerHTML = `<div class="wrap page narrow"><header class="ph"><h1>Mini-Test ${t.id}</h1><p>${x.esc(t.units)}. ${r ? 'Points per skill, as in the exam.' : 'About 30 minutes for Hören, Lesen and Schreiben. The speaking part is with Wail.'}</p></header>
  <section class="panel">${bars(x, s, waits(t.id, data))}${total(s)}</section>
  ${db.coach ? '' : `<div class="row gap-top"><button class="btn ${r ? 'line' : ''}" data-start>${r ? 'Take it again' : 'Start the test'}</button>${r ? `<a class="btn line" href="#/schreiben/${t.task}">See my text</a>` : ''}</div>`}
  <section class="block gap-top2"><h2>Speaking part <small class="soft">10 minutes, 15 points</small></h2><ol class="speakp">${t.speak.map(([a, b, p]) => `<li><strong>${x.esc(a)} <small>${p} points</small></strong><span>${x.esc(b)}</span></li>`).join('')}</ol>
  ${db.coach ? `<form class="fix score"><label>Speaking points <output>${+(sc?.points ?? 10)}</output> of 15<input type="range" name="points" min="0" max="15" step="0.5" value="${+(sc?.points ?? 10)}"></label><label>Note for Lyna<textarea name="note" rows="2" maxlength="1000">${x.esc(sc?.note || '')}</textarea></label><button class="btn">${sc ? 'Update the points' : 'Save the points'}</button></form>` : sc?.note ? `<p class="note"><b>Wail:</b> ${x.esc(sc.note)}</p>` : '<p class="soft">Prepare these. Wail asks you in your next lesson and enters the points.</p>'}</section>
  ${r ? review(x, t, r) : ''}</div>`;
  const b = x.$('[data-start]'); if (b) b.onclick = () => { const s0 = { n: t.id, step: 0, h: [], l: [], f: [], plays: [], text: '' }; local(KEY, s0); run(x, t, s0, stay); };
  const f = x.$('.score'); if (f) { f.points.oninput = () => { x.$('output').textContent = +f.points.value; }; f.onsubmit = async e => { e.preventDefault(); const b = x.$('.btn', f); b.disabled = true; try { await sy.call('score', { test: t.id, points: +f.points.value, note: f.note.value }); const d = await load(true); x.toast('Points saved'); if (stay()) overview(x, t, d, stay); } catch { b.disabled = false; x.toast('Could not save. Please try again.'); } }; }
  x.$$('[data-clip]').forEach(b => { const [i, k] = [+b.dataset.clip, t.hoeren]; b.onclick = () => audio.play(CLIPS[t.id][i], k[i].say, b); });
}
const src = (x, q) => q.ads ? `<div class="ads">${q.ads.map(([u, s], i) => `<div class="ad"><b>${'ab'[i]}</b><strong>${x.esc(u)}</strong><p lang="de">${x.esc(s)}</p></div>`).join('')}</div>` : q.where ? `<div class="sign"><small lang="de">${x.esc(q.where)}</small><p lang="de">${x.esc(q.read).replace(/\n/g, '<br>')}</p></div>` : q.read ? paper(x, q.read) : '';
function review(x, t, r) {
  const li = (q, a, i, hoer) => `<li class="${a === q.ok ? 'ok' : 'bad1'}"><span class="mark">${x.ic(a === q.ok ? 'check' : 'x')}</span><div><strong lang="de">${x.esc(q.text)}</strong><p>${a === q.ok ? '' : `<del>${x.esc(q.opts[a] ?? 'no answer')}</del> `}<b lang="de">${x.esc(q.opts[q.ok])}</b></p>${hoer ? `<p class="script"><button class="say" data-clip="${i}" aria-label="Listen again">${x.ic('play')}</button><span lang="de">${x.esc(q.say)}</span></p>` : ''}</div></li>`;
  return `<section class="block"><h2>Your answers</h2><h3>Hören</h3><ol class="rev">${t.hoeren.map((q, i) => li(q, r.h[i], i, true)).join('')}</ol><h3 class="gap-top">Lesen</h3><ol class="rev">${t.lesen.map((q, i) => li(q, r.l[i], i)).join('')}</ol><h3 class="gap-top">Formular</h3><ol class="rev">${t.form.fields.map((f, i) => `<li class="${formOk(f, r.f[i]) ? 'ok' : 'bad1'}"><span class="mark">${x.ic(formOk(f, r.f[i]) ? 'check' : 'x')}</span><div><strong lang="de">${x.esc(f[0])}</strong><p>${formOk(f, r.f[i]) ? '' : `<del>${x.esc(r.f[i] || 'empty')}</del> `}<b>${x.esc(f[1][0])}</b></p></div></li>`).join('')}</ol></section>`;
}
const PART = { h: ['', 'Teil 1: What is right? Choose a, b or c.', 'Teil 2: Announcements. Richtig oder falsch?', 'Teil 3: On the phone. Choose a, b or c.'], l: ['', 'Teil 1: Read the e-mail. Richtig oder falsch?', 'Teil 2: Which website helps? Choose a or b.', 'Teil 3: Signs. Richtig oder falsch?'] };
function run(x, t, s, stay) {
  audio.stop(); document.body.classList.add('studying'); const keep = () => local(KEY, s), k = task(t.task);
  const qs = (list, key) => list.map((q, i) => `${q.part !== list[i - 1]?.part ? `<h2>${PART[key][q.part]}</h2>` : ''}<fieldset class="panel q1">${key === 'l' && q.read && q.read === list[i - 1]?.read ? '' : src(x, q)}${key === 'h' ? `<button type="button" class="say big" data-hear="${i}" aria-label="Play recording ${i + 1}">${x.ic('play')}</button><small class="soft" data-left="${i}"></small>` : ''}<legend lang="de">${i + 1}. ${x.esc(q.text)}</legend><div class="opts">${q.opts.map((o, j) => `<label><input type="radio" name="${key}${i}" value="${j}" ${s[key][i] === j ? 'checked' : ''}><span lang="de">${q.opts.length === 3 ? `<b>${'abc'[j]}</b> ` : ''}${x.esc(o)}</span></label>`).join('')}</div></fieldset>`).join('');
  const step = [
    () => `<p class="soft">Read the question first. You can play each recording twice.</p>${qs(t.hoeren, 'h')}`,
    () => qs(t.lesen, 'l'),
    () => `<h2>Teil 1: Fill in the form</h2><section class="panel"><p lang="de">${x.esc(t.form.text)}</p><h3 class="gap-top" lang="de">${x.esc(t.form.title)}</h3><div class="formf">${t.form.fields.map((f, i) => `<label lang="de">${x.esc(f[0])}<input name="f${i}" autocomplete="off" autocorrect="off" spellcheck="false" value="${x.esc(s.f[i] || '')}"></label>`).join('')}</div></section><h2>Teil 2: Write a short text</h2><section class="panel brief"><p lang="de"><b>${x.esc(k.de)}</b></p><ul>${k.points.map(p => `<li lang="de">${x.esc(p)}</li>`).join('')}</ul><label class="fix">About ${k.words} words<textarea name="text" rows="8" lang="de" maxlength="3000" autocomplete="off" autocorrect="off" spellcheck="false">${x.esc(s.text)}</textarea></label><p class="soft" data-n></p></section>${UML}`,
  ];
  x.main.innerHTML = `<div class="study exam"><header><a class="round" href="#/karten" aria-label="Close, continue later">${x.ic('x')}</a><div class="prog"><i style="width:${(s.step + 1) / 3 * 100}%"></i></div><span class="left">${s.step + 1} of 3</span></header><h1>${['Hören', 'Lesen', 'Schreiben'][s.step]}</h1><form>${step[s.step]()}<button class="btn wide gap-top">${s.step < 2 ? `Continue to ${['Lesen', 'Schreiben'][s.step]}` : 'Finish the test'}</button></form></div>`; scrollTo(0, 0);
  const f = x.$('.exam form'), left = i => { const e = x.$(`[data-left="${i}"]`), r = 2 - (s.plays[i] || 0); e.textContent = r ? `${r} ${r > 1 ? 'plays' : 'play'} left` : 'No plays left'; x.$(`[data-hear="${i}"]`).disabled = !r; };
  if (!s.step) t.hoeren.forEach((_, i) => { left(i); x.$(`[data-hear="${i}"]`).onclick = e => { s.plays[i] = (s.plays[i] || 0) + 1; keep(); left(i); audio.play(CLIPS[t.id][i], t.hoeren[i].say, e.currentTarget); }; });
  f.addEventListener('change', e => { if (e.target.type === 'radio') { s[e.target.name[0]][+e.target.name.slice(1)] = +e.target.value; keep(); } });
  if (s.step === 2) { const n = () => { x.$('[data-n]').textContent = `${wordCount(f.text.value)} of about ${k.words} words`; }; n(); let field = f.text; f.addEventListener('focusin', e => { if (e.target.matches('input,textarea')) field = e.target; }); f.addEventListener('input', () => { s.text = f.text.value; s.f = t.form.fields.map((_, i) => f[`f${i}`].value.trim()); keep(); n(); }); umlauts(x.$('.uml'), () => field); }
  f.onsubmit = async e => {
    e.preventDefault(); const list = [t.hoeren, t.lesen][s.step], a = [s.h, s.l][s.step], open = list ? list.filter((_, i) => a[i] === undefined).length : 0;
    if (open && !ask(`${open} ${open > 1 ? 'answers are' : 'answer is'} still empty. Continue anyway?`)) return;
    if (s.step < 2) { s.step++; keep(); return run(x, t, s, stay); }
    if (!s.text.trim() && !ask('Your text is still empty. Finish anyway?')) return;
    const r = { h: t.hoeren.map((_, i) => s.h[i] ?? null), l: t.lesen.map((_, i) => s.l[i] ?? null), f: t.form.fields.map((_, i) => s.f[i] || '') };
    r.hp = r.h.filter((v, i) => v === t.hoeren[i].ok).length; r.lp = r.l.filter((v, i) => v === t.lesen[i].ok).length; r.fp = r.f.filter((v, i) => formOk(t.form.fields[i], v)).length;
    db.saveTest(t.id, r); db.tickLink(`#/test/${t.id}`); local(KEY, null); let msg = 'Test finished!';
    if (s.text.trim()) { setDraft(t.task, s.text); try { if (!sy.live()) throw 0; await send(x, t.task, s.text); msg = 'Test finished! Wail has your text.'; } catch { msg = 'Test finished! Your text is saved as a draft. Send it from the Schreibecke.'; } }
    x.toast(msg); if (!stay()) return; document.body.classList.remove('studying'); overview(x, t, await load(), stay); scrollTo(0, 0); x.celebrate();
  };
}
