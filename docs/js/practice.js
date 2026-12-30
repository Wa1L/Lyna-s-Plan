// The der/die/das speed game and the dictation.
import * as db from './store.js';
import * as audio from './audio.js';
const pick = (pool, skip) => { const p = pool.filter(x => !skip.includes(x.c.id)), use = p.length ? p : pool; let n = Math.random() * use.reduce((a, x) => a + x.w, 0); return (use.find(x => (n -= x.w) <= 0) || use.at(-1)).c; };
const tickToday = (kind, days) => { const d = days.find(x => x.date === db.today()), it = d?.items.find(x => x.kind === kind); if (it) db.toggle(d.date, it.i, true); };
let stopFn = null; export const stop = () => { stopFn?.(); stopFn = null; };
export const isNoun = c => /^(der|die|das) [^/]+$/.test(c.de) && !c.de.includes('(Pl.)');

export function game({ main, $, $$, esc, ic, sayBtn, tint, DAYS }) {
  const LEN = 60; stop();
  const intro = () => { main.innerHTML = `<div class="study end"><div class="fin"><p class="gdd"><span class="der">der</span><span class="die">die</span><span class="das">das</span></p><h1>Speed game</h1><p>${LEN} seconds. Pick the right article. The nouns you get wrong come back more often.</p>${db.state.best ? `<p>Your best: <b>${db.state.best}</b></p>` : ''}<div class="row"><button class="btn" data-g="go">Start</button><a class="btn line" href="#/karten">Back</a></div></div></div>`; $('[data-g=go]').onclick = play; };
  function play() {
    const pool = db.practisePool('game', isNoun), recent = [], wrong = new Map(), retry = []; let score = 0, n = 0, run = 0, cur, lock = false, left = LEN * 1000, last = performance.now(), alive = true;
    main.innerHTML = `<div class="study game"><header><a class="round" href="#/karten" aria-label="Close">${ic('x')}</a><div class="prog"><i style="width:100%"></i></div><span class="left"></span></header><article class="card"><p class="meta score" aria-live="polite"></p><div class="face"></div></article><footer><div class="arts">${['der', 'die', 'das'].map((a, i) => `<button class="${a}" data-art="${a}">${a}<small>${i + 1}</small></button>`).join('')}</div></footer></div>`;
    const next = () => { lock = false; const r = retry.findIndex(x => x.at <= n); cur = r >= 0 ? retry.splice(r, 1)[0].c : pick(pool, recent); recent.push(cur.id); if (recent.length > 6) recent.shift(); $('.card').className = 'card'; $$('.arts button').forEach(b => b.classList.remove('hit', 'miss')); $('.face').innerHTML = `<span class="emo" aria-hidden="true">${cur.ic}</span><p class="de">${esc(cur.de.slice(4).replace(/ \(.*\)/, ''))}</p><p class="pl">${esc(cur.en)}</p>`; $('.score').textContent = `${score} right${run > 2 ? `, ${run} in a row` : ''}`; };
    const answer = a => {
      if (lock || !alive) return; lock = true; n++; const right = cur.de.slice(0, 3), ok = a === right; db.drill('game', cur.id, ok); $(`[data-art=${right}]`).classList.add('hit'); $('.card').classList.add(right); $('.face .de').innerHTML = tint(cur.de);
      if (ok) { score++; run++; } else { run = 0; wrong.set(cur.id, cur); retry.push({ c: cur, at: n + 3 }); $(`[data-art=${a}]`).classList.add('miss'); audio.play(cur.a, cur.de); }
      // The clock pauses while a mistake is shown, so there is time to look and listen.
      setTimeout(() => { if (!alive) return; last = performance.now(); next(); }, ok ? 260 : 1500);
    };
    const clock = setInterval(() => { const t = performance.now(); if (!lock && document.visibilityState === 'visible') left -= t - last; last = t; $('.prog i').style.width = `${Math.max(0, left / LEN / 10)}%`; $('.left').textContent = `${Math.max(0, Math.ceil(left / 1000))} s`; if (left <= 0) end(); }, 100);
    const key = e => { const a = { 1: 'der', 2: 'die', 3: 'das' }[e.key]; if (a) { e.preventDefault(); answer(a); } };
    const off = () => { alive = false; clearInterval(clock); removeEventListener('keydown', key); }; stopFn = off;
    const end = () => { off(); const rec = db.best(score); tickToday('game', DAYS); main.innerHTML = `<div class="study end"><div class="fin"><h1>${score} right${rec ? ', a new best!' : ''}</h1><p>${wrong.size ? 'Look at these once more:' : n ? 'No mistakes. Perfekt!' : 'Next time, tap an article.'}</p>${wrong.size ? `<ul class="words short">${[...wrong.values()].slice(0, 8).map(c => `<li>${sayBtn(c.a, c.de)}<div><strong>${tint(c.de)}</strong></div><span>${esc(c.en)}</span></li>`).join('')}</ul>` : ''}<div class="row"><button class="btn" data-g="go">Play again</button><a class="btn line" href="#/">Back to today</a></div></div></div>`; $('[data-g=go]').onclick = play; };
    addEventListener('keydown', key); $$('[data-art]').forEach(b => { b.onclick = () => answer(b.dataset.art); }); next();
  }
  intro();
}

const words = s => s.replace(/[„“"]/g, '').split(/[\s–]+/).map(w => w.replace(/[.,!?…:;]/g, '')).filter(Boolean);
const low = w => w.toLocaleLowerCase('de').normalize('NFC');
/** Word-by-word comparison (longest common subsequence). Capital letters are pointed out but not counted as wrong. */
export function compare(want, got) {
  const a = words(want), b = words(got), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = low(a[i]) === low(b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, caps = false;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && low(a[i]) === low(b[j])) { if (a[i] !== b[j]) caps = true; out.push([a[i], 'ok']); i++; j++; }
    else if (j < b.length && (i === a.length || L[i][j + 1] >= L[i + 1][j])) out.push([b[j++], 'extra']); else out.push([a[i++], 'miss']);
  }
  return { out, ok: out.every(x => x[1] === 'ok'), caps };
}
export function dictation({ main, $, esc, ic, sayBtn, DAYS }) {
  stop(); const ROUND = 8, pool = db.practisePool('dict', c => c.ex && !/\d/.test(c.ex)), used = []; let n = 0, right = 0, c;
  while (used.length < ROUND) { const x = pick(pool, used.map(u => u.id)); used.push(x); } used.sort((a, b) => a.ex.length - b.ex.length);
  const next = () => {
    c = used[n]; if (!c) return end();
    main.innerHTML = `<div class="study dict"><header><a class="round" href="#/karten" aria-label="Close">${ic('x')}</a><div class="prog"><i style="width:${n / ROUND * 100}%"></i></div><span class="left">${n + 1} of ${ROUND}</span></header>
    <article class="card"><p class="meta">Listen and write</p><div class="face"><div class="row mid">${sayBtn(c.ax, 'the sentence', 'big')}<button class="btn line" data-slow>Slower</button></div>
    <form><label for="dt">What do you hear?</label><textarea id="dt" rows="2" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></textarea><div class="uml">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(x => `<button type="button" data-u="${x}">${x}</button>`).join('')}</div></form><div class="res" aria-live="polite"></div></div></article><footer><button class="btn wide" data-check>Check</button></footer></div>`;
    const t = $('#dt'), say = $('.say.big'), btn = $('[data-check]'); let done = false; say.dataset.text = c.ex;
    const play = slow => audio.play(c.ax, c.ex, say, slow);
    $('[data-slow]').onclick = () => play(true); play(false); if (matchMedia('(hover:hover)').matches) t.focus();
    $('.uml').onclick = e => { const u = e.target.dataset.u; if (!u || done) return; t.setRangeText(u, t.selectionStart, t.selectionEnd, 'end'); t.focus(); };
    const check = () => {
      if (done) { n++; return next(); } if (!t.value.trim()) return t.focus(); done = true; const r = compare(c.ex, t.value); db.drill('dict', c.id, r.ok); if (r.ok) right++; t.readOnly = true;
      $('.res').innerHTML = `<p class="verdict ${r.ok ? 'good' : 'bad'}">${r.ok ? 'Richtig!' : 'Almost. Look at the marked words:'}</p>${r.ok ? '' : `<p class="diff">${r.out.map(([w, k]) => k === 'ok' ? esc(w) : k === 'miss' ? `<ins>${esc(w)}</ins>` : `<del>${esc(w)}</del>`).join(' ')}</p>`}<p><b>${esc(c.ex)}</b><br>${esc(c.exEn)}</p>${r.caps ? '<p class="note">Remember: nouns and the first word start with a capital letter.</p>' : ''}`;
      btn.textContent = n + 1 < ROUND ? 'Next sentence' : 'Finish'; btn.focus({ preventScroll: true }); $('.res').scrollIntoView({ block: 'nearest' });
    };
    btn.onclick = check; $('form').onsubmit = e => { e.preventDefault(); check(); }; t.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!done) check(); } };
  };
  const end = () => { audio.stop(); tickToday('dictation', DAYS); main.innerHTML = `<div class="study end"><div class="fin"><span class="roundel xl">${ic('check')}</span><h1>${right} of ${ROUND} perfect</h1><p>${right === ROUND ? 'Every single word. Wunderbar!' : 'Sentences you missed will come back soon.'}</p><div class="row"><button class="btn" data-more>Another round</button><a class="btn line" href="#/">Back to today</a></div></div></div>`; $('[data-more]').onclick = () => { dictation({ main, $, esc, ic, sayBtn, DAYS }); }; };
  next();
}
