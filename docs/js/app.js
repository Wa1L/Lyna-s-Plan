import { lang, ask } from './lang.js';
import { UNITS } from './units.js';
import { DAYS } from './plan.js';
import { CARDS } from './cards.js';
import { VIDEOS } from './videos.js';
import { TESTS } from './exam.js';
import * as db from './store.js';
import * as audio from './audio.js';
import * as sy from './sync.js';
import * as practice from './practice.js';
import * as two from './together.js';
import * as wr from './writing.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const D = s => new Date(`${s}T12:00`);
const FR = lang === 'fr', WD = FR ? ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'] : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], WDL = FR ? ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] : ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const MON = FR ? ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] : ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const long = s => FR ? `${WDL[D(s).getDay()]} ${D(s).getDate() === 1 ? '1er' : D(s).getDate()} ${MON[D(s).getMonth()]}` : `${WDL[D(s).getDay()]}, ${D(s).getDate()}. ${MON[D(s).getMonth()]}`;
const dm = s => FR ? `${D(s).getDate()}/${D(s).getMonth() + 1}` : `${D(s).getDate()}.${D(s).getMonth() + 1}.`;
const short = s => `${WD[D(s).getDay()]} ${dm(s)}`;
const unitName = u => u === 0 ? 'Start' : `Einheit ${u}`;
const hue = de => /^der .+\/ die /.test(de) ? '' : /^der /.test(de) ? 'der' : /^die /.test(de) ? 'die' : /^das /.test(de) ? 'das' : '';
const tint = de => esc(de).replace(/(^|\/ |, )(der|die|das)(?= )/g, '$1<span class="$2">$2</span>');
const dur = m => m < 60 ? `${m} min` : `${m / 60 | 0} h${m % 60 ? ` ${m % 60}` : ''}`;
const ICON = {
  review: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
  new: '<rect x="4" y="6" width="12" height="14" rx="2.500"/><path d="M9 3h8.500A2.500 2.500 0 0 1 20 5.500V16M10 10v6M7 13h6"/>',
  learn: '<path d="M3 9l9-4 9 4-9 4zM7 11v5c3 2.300 7 2.300 10 0v-5"/>',
  book: '<path d="M12 6.500C10 5 7 4.500 4 5v13.500c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V20"/>',
  listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.500" height="6" rx="2"/><rect x="16.500" y="14" width="4.500" height="6" rx="2"/>',
  write: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.500v5l4.500-2.500z"/>',
  wail: '<path d="M12 20s-7.500-4.600-7.500-10A4 4 0 0 1 12 7.500 4 4 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
  speak: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  test: '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 1.500M9.500 3h5"/>',
  game: '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
  dictation: '<path d="M4 9v3M8 6v9M12 8v5M16 5v7M4 20h9M15 20l1-3 4-4 2 2-4 4z"/>',
  build: '<rect x="3" y="5" width="8" height="6" rx="2"/><rect x="13" y="5" width="8" height="6" rx="2"/><rect x="3" y="14" width="12" height="6" rx="2"/>',
  call: '<rect x="3" y="6" width="12.500" height="12" rx="3"/><path d="M15.500 11l5.500-3v8l-5.500-3"/>',
  break: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2 2 0 0 1 0 5H16M8 3v2.500M12 3v2.500"/>',
  play: '<path d="M4 10v4h3l5 4V6l-5 4zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', undo: '<path d="M8 5L4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const sayBtn = (hash, text, cls = '') => `<button class="say ${cls}" data-say="${hash}" data-text="${esc(text)}" aria-label="Play: ${esc(text)}">${ic('play')}</button>`;
let toastT; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); };

const planDay = () => { const t = db.today(); if (t < db.START) return { d: DAYS[0], phase: 'before' }; if (t > db.END) return { d: DAYS.at(-1), phase: 'after' }; return { d: DAYS.find(x => x.date === t), phase: 'on' }; };

/* ---------- Scene ---------- */
const skyline = () => {
  const win = (x, y) => `<rect x="${x}" y="${y}" width="5" height="7" rx="1"/>`;
  let w = ''; [[62, 172], [76, 172], [62, 188], [138, 158], [138, 174], [152, 190], [236, 184], [250, 184], [250, 200], [336, 168], [350, 184], [336, 200], [742, 176], [756, 176], [742, 194], [838, 160], [852, 176], [838, 192], [938, 186], [952, 186], [1040, 170], [1054, 186], [1040, 202], [1122, 180], [1136, 196]].forEach(([x, y]) => { w += win(x, y); });
  return `<svg class="sky" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g class="far"><path d="M0 240V170h60v-22l30-20 30 20v26h50v-40h70v34h60v-20l34-24 34 24v30h80v-28h50v18h70v-40l26-20 26 20v52h90v-34h60v-26h60v36h80v-24l30-22 30 22v40h70v-30h60v18h60v78z"/></g>
  <g class="tv"><path d="M596 240l7-122h6l7 122z"/><circle cx="606" cy="106" r="17"/><path d="M604 92l1.500-68h1L608 92z"/><rect class="lit" x="591" y="103" width="30" height="3.500" rx="1.700"/><circle class="blink" cx="606" cy="24" r="2.600"/></g>
  <g class="near"><path d="M0 240v-34h48v-46l22-16 22 16v18h32v-34h48v40h48v-12l24-18 24 18v14h48v-34h50v54h50v-26h30v50z"/>
  <path d="M440 240v-46h6v-8h-4v-8h100v8h-4v8h6v46h-8v-44h-10v44h-8v-44h-10v44h-8v-44h-10v44h-8v-44h-10v44h-8v-44h-10v44zM474 178v-8h36v8zM480 170l4-9 6 4 5-6 4 6 5 5z"/>
  <path d="M660 240v-24h64v-52l20-14 26 14v24h52v-42h48v56h52v-20l24-16 24 16v8h54v-36h48v46h44v-18l22-14 22 14v66z"/></g>
  <g class="win">${w}</g></svg>`;
};
const SNOW = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37.7) % 100}%;--d:${7 + (i * 13) % 9}s;--o:${-(i * 1.7) % 14}s;--s:${2 + (i * 7) % 3}px"></i>`).join('');
function scene(day, head, sub, extra = '') {
  const idx = DAYS.indexOf(day), pct = idx / (DAYS.length - 1);
  return `<section class="scene"><div class="snow" aria-hidden="true">${SNOW}</div>${skyline()}
    <div class="scene-in"><p class="when">${long(day.date)}</p><h1>${head}</h1><p class="lead">${sub}</p>${extra}</div>
    <div class="rail" role="img" aria-label="Day ${idx + 1} of ${DAYS.length}"><div class="train" style="--p:${pct}"><span></span><span></span><span></span></div>
    ${DAYS.map((d, i) => `<b class="${d.off ? 'off' : d.wail ? 'w' : ''}${i < idx ? ' past' : ''}${i === idx ? ' here' : ''}" style="--i:${i / (DAYS.length - 1)}"></b>`).join('')}</div></section>`;
}

/* ---------- Day ---------- */
function timetable(d) {
  const done = db.doneOf(d.date), t = db.now(), isToday = d.date === db.today(), mins = t.getHours() * 60 + t.getMinutes();
  let last = 0;
  return `<ol class="tt">${d.items.map(x => {
    const [h, m] = x.at.split(':').map(Number), s = h * 60 + m, gap = last && s - last > 45; last = s + x.min;
    const live = isToday && mins >= s && mins < s + x.min, on = done.includes(x.i);
    const act = x.link ? `<a class="mini" href="${x.link}">${x.kind === 'test' ? 'Go to the test' : 'Write it here'}</a>` : x.kind === 'build' ? '<a class="mini" href="#/satzbau">Start</a>' : x.kind === 'review' || x.kind === 'new' ? `<a class="mini" href="#/lernen">Open cards</a>` : x.kind === 'video' && VIDEOS[d.date] ? `<button class="mini" data-go="#video">Go to video</button>` : x.kind === 'wail' ? `<button class="mini" data-go="#wail">Lesson plan</button>` : x.kind === 'game' ? '<a class="mini" href="#/spiel">Play</a>' : x.kind === 'dictation' ? '<a class="mini" href="#/diktat">Start</a>' : '';
    return `${gap ? '<li class="gap">Free time</li>' : ''}<li class="${x.kind}${on ? ' done' : ''}${live ? ' live' : ''}"><time>${x.at}</time><span class="knob">${ic(x.kind === 'wail' && d.wail.online ? 'call' : x.kind)}</span><div class="what"><h3>${esc(x.title)}${live ? ' <em>Jetzt</em>' : ''}</h3><p>${esc(x.detail)}</p>${act}</div><span class="min">${x.min} min</span>${x.kind === 'break' ? '<span></span>' : `<button class="tick" role="checkbox" aria-checked="${on}" aria-label="Done: ${esc(x.title)}" data-tick="${d.date}|${x.i}">${ic('check')}</button>`}</li>`;
  }).join('')}</ol>`;
}
function videoCard(d) {
  const v = VIDEOS[d.date]; if (!v) return ''; const e = v.eps[0];
  return `<section class="panel video" id="video"><h2>Nicos Weg <small>${v.total} min in total</small></h2>${ytBox(e)}<ol class="eps">${v.eps.map((x, i) => `<li><button data-ep="${d.date}|${i}" ${i ? '' : 'aria-current="true"'}><span>${ic('video')}${esc(x.title)}</span><b>${x.len}</b></button></li>`).join('')}</ol><p>${esc(v.note)}</p><a class="link" href="https://www.youtube.com/watch?v=${e.id}" target="_blank" rel="noopener">Open on YouTube</a></section>`;
}
const ytBox = e => `<button class="yt" data-yt="${e.id}" aria-label="Play video: ${esc(e.title)}"><img src="https://i.ytimg.com/vi/${e.id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.hidden=true"><span>${ic('video')}</span></button>`;
const ytFrame = id => `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=de" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
function wailCard(d) {
  if (!d.wail) return '';
  return `<section class="panel wail-card" id="wail"><h2>${ic(d.wail.online ? 'call' : 'wail')} ${d.wail.online ? 'Video call with Wail' : 'In person with Wail'}</h2><p>${esc(d.wail.why)}</p><ol>${d.wail.steps.map(([m, s]) => `<li><b>${m}</b><span>${esc(s)}</span></li>`).join('')}</ol><p class="bring"><b>${d.wail.online ? 'Have ready' : 'Bring'}:</b> ${esc(d.wail.bring)}</p>${db.coach ? `<h3 class="gap-top">Her hardest words right now</h3>${two.hardList(X, 'v', 6)}` : ''}</section>`;
}
function decksCard(d) {
  if (!d.cards.length) return '';
  return `<section class="panel"><h2>New cards</h2><ul class="decks">${d.cards.map(k => { const c = db.deck(k), n = c.filter(x => db.state.cards[x.id]).length; return `<li><a href="#/lernen/${k}"><span>${unitName(c[0].u)} · ${k[0] === 'g' ? 'Grammatik' : 'Wortschatz'}</span><b>${n}/${c.length}</b></a></li>`; }).join('')}</ul></section>`;
}
const notesBox = k => `<section class="panel notes-card" data-notes="${k}" hidden></section>`;
function extraList(d) {
  const e = db.extras(d.date); if (!e.length) return '';
  return `<div class="extra"><h3>Nachholen <small>${dur(e.reduce((a, q) => a + q.x.min, 0))}, after the timetable</small></h3><ul>${e.map(({ d: o, x, k }) => { const on = db.doneOf(o.date).includes(x.i); return `<li class="${on ? 'done' : ''}"><div><strong>${esc(x.title)}</strong><small>${esc(x.detail)} From ${short(o.date)}, ${x.min} min.</small>${x.link ? `<a class="mini" href="${x.link}">Open</a>` : ''}</div><button class="tick" role="checkbox" aria-checked="${on}" aria-label="Done: ${esc(x.title)}" data-tick="${k}">${ic('check')}</button></li>`; }).join('')}</ul></div>`;
}
/* Catch-up: only ever a suggestion, nothing moves on its own. */
function catchUp() {
  if (db.coach) return ''; const m = db.missed(), l = db.missed(['wail']); if (!m.length && !l.length) return '';
  const { placed, left } = db.proposal(), days = [...new Set(m.map(e => e.d.date))], per = {}; placed.forEach(p => { (per[p.to] ||= []).push(p); });
  return `<section class="panel catch"><h2>${m.length ? `${m.length} task${m.length > 1 ? 's' : ''} still open: ${days.map(short).join(', ')}` : 'A lesson with Wail is still open'}</h2>${m.length ? `<p>No stress. ${placed.length ? 'Spread out, it looks like this. Your cards catch up by themselves.' : 'There is no free room left in the plan, so pick what matters to you.'}</p>` : ''}
  ${placed.length ? `<ul>${Object.entries(per).sort().map(([to, ps]) => `<li><b>${short(to)}</b><span>${ps.map(p => esc(p.x.title)).join(', ')}</span><small>+${ps.reduce((a, p) => a + p.x.min, 0)} min</small></li>`).join('')}</ul>` : ''}${left.length && placed.length ? `<p class="soft">No room for: ${left.map(p => esc(p.x.title)).join(', ')}.</p>` : ''}
  ${l.length ? `<p>${l.map(e => esc(e.x.title)).join(', ')}: find a new time with Wail, or tick it off on <a class="link" href="#/tag/${l[0].d.date}">${short(l[0].d.date)}</a></p>` : ''}
  ${m.length ? `<div class="row">${placed.length ? '<button class="btn" data-catch="spread">Spread it out</button>' : ''}<button class="btn line" data-catch="did">I did all this</button><button class="link" data-catch="skip">Skip it</button></div>` : ''}</section>`;
}
const dayBody = d => d.off
  ? `${notesBox(d.date)}<section class="panel off-card"><h2>Heute frei</h2><p>No lesson, no homework, no guilt. The next train leaves tomorrow at ${DAYS[DAYS.indexOf(d) + 1]?.items[0].at ?? '10:00'}.</p></section>`
  : `<div class="cols"><section class="board"><header><h2>Fahrplan</h2><p>${d.items[0].at} to ${d.end} · ${dur(d.minutes)} of study</p></header>${timetable(d)}${extraList(d)}</section><aside>${notesBox(d.date)}${wailCard(d)}${videoCard(d)}${decksCard(d)}</aside></div>`;

function viewToday() {
  const { d, phase } = planDay(), q = db.queue(), n = q.due.length + q.fresh.length, st = db.streak(), h = db.now().getHours();
  const hi = h >= 4 && h < 11 ? 'Guten Morgen' : h < 18 && h >= 4 ? 'Guten Tag' : 'Guten Abend';
  const daysTo = Math.round((D(db.START) - D(db.today())) / 864e5);
  const head = phase === 'before' ? 'Hallo, Lyna!' : phase === 'after' ? 'Angekommen, Lyna!' : `${hi}, Lyna!`;
  const sub = phase === 'before' ? `Your line to A1 departs ${daysTo === 1 ? 'tomorrow' : `in ${daysTo} days`} at ${DAYS[0].items[0].at}. Here is the first evening.` : phase === 'after' ? 'The course is done. Keep the cards going so it stays.' : `Day ${DAYS.indexOf(d) + 1}: ${esc(d.title)} ${/[!?.]$/.test(d.title) ? '' : '· '}${esc(d.tag)}`;
  const cta = n && phase !== 'before' ? `<a class="btn" href="#/lernen">Learn ${n} card${n > 1 ? 's' : ''}${ic('arrow')}</a>` : phase === 'before' ? `<a class="btn" href="#/plan">See the whole line${ic('arrow')}</a>` : `<span class="btn quiet">${ic('check')} Cards done for today</span>`;
  main.innerHTML = scene(d, head, sub, `<div class="cta">${cta}${st > 1 ? `<span class="streak">${st} days in a row</span>` : ''}</div>`) + `<div class="wrap">${catchUp()}${dayBody(d)}</div>`;
}
function viewDay(date) {
  const d = DAYS.find(x => x.date === date); if (!d) return go('#/plan');
  const i = DAYS.indexOf(d), p = DAYS[i - 1], nx = DAYS[i + 1];
  main.innerHTML = scene(d, esc(d.title), esc(d.tag)) + `<div class="wrap"><nav class="pn">${p ? `<a href="#/tag/${p.date}">← ${short(p.date)}</a>` : '<span></span>'}<a href="#/plan">All days</a>${nx ? `<a href="#/tag/${nx.date}">${short(nx.date)} →</a>` : '<span></span>'}</nav>${dayBody(d)}</div>`;
}

/* ---------- Plan ---------- */
function viewPlan() {
  const t = db.today(), weeks = []; let w;
  DAYS.forEach(d => { if (!w || D(d.date).getDay() === 1) weeks.push(w = []); w.push(d); });
  const names = ['Erste Schritte', 'Café, Essen, Zeit', 'Stadt, Job, Hobbys', 'Familie, Arbeit, Markt', 'Mode, Wetter, Urlaub'];
  main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Der Plan</h1><p>31 days, 17 stops. Weeknights from 19:00 and always done by 21:15. Weekends in three easy blocks, Fridays light with a mini-test. Weekday lessons are video calls, at weekends you meet.</p>
  <ul class="key"><li><i class="k-n"></i>Study day</li><li><i class="k-c"></i>Call with Wail</li><li><i class="k-w"></i>In person</li><li><i class="k-l"></i>Light day</li><li><i class="k-o"></i>Day off</li></ul></header>
  ${weeks.map((ds, i) => `<section class="week"><h2>${names[i]}</h2><ol class="line">${ds.map(d => {
    const light = !d.off && !d.cards.length && !d.wail, cls = [d.off ? 'off' : '', d.wail ? d.wail.online ? 'w call' : 'w' : '', light ? 'light' : '', d.date === t ? 'today' : '', db.dayDone(d) ? 'done' : '', d.date < t ? 'past' : ''].join(' ');
    const nCards = d.cards.reduce((a, k) => a + db.deck(k).length, 0);
    return `<li class="${cls}"><a href="#/tag/${d.date}"><span class="date"><b>${WD[D(d.date).getDay()]}</b>${dm(d.date)}</span><i class="stop">${db.dayDone(d) ? ic('check') : d.wail ? ic(d.wail.online ? 'call' : 'wail') : ''}</i><span class="t"><strong>${esc(d.title)}</strong><small>${esc(d.tag)}</small></span><span class="m">${d.off ? '' : `${dur(d.minutes)}${nCards ? ` · ${nCards} new cards` : ''}`}</span></a></li>`;
  }).join('')}</ol></section>`).join('')}</div>`;
}

/* ---------- Cards ---------- */
const deckStat = f => { const c = CARDS.filter(f), seen = c.filter(x => db.state.cards[x.id]), strong = seen.filter(x => db.state.cards[x.id].stability >= 7); return { n: c.length, seen: seen.length, strong: strong.length, due: seen.filter(x => db.isDue(x.id)).length }; };
const bar = s => `<span class="bar" role="img" aria-label="${s.strong} strong, ${s.seen} seen, ${s.n} total"><i style="width:${s.seen / s.n * 100}%"></i><b style="width:${s.strong / s.n * 100}%"></b></span>`;
function viewCards() {
  const q = db.queue(), n = q.due.length + q.fresh.length;
  main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Karten</h1><p>${CARDS.length} cards, scheduled by FSRS-7. It learns how well you remember each one and brings it back just before you forget.</p></header>
  <section class="now"><div><strong>${q.due.length}</strong><span>to review</span></div><div><strong>${q.fresh.length}</strong><span>new today</span></div>${n ? `<a class="btn" href="#/lernen">Start${ic('arrow')}</a>` : `<p>${db.today() < db.START ? 'Your first cards arrive on 31 December. You can already try any deck below.' : 'All done for today. Schönen Abend!'}</p>`}</section>
  <div class="play"><a href="#/spiel"><span class="knob">${ic('game')}</span><span><strong>Der, die, das</strong><small>60 seconds, your hardest nouns first${db.state.best ? `. Best: ${db.state.best}` : ''}</small></span></a><a href="#/diktat"><span class="knob">${ic('dictation')}</span><span><strong>Dictation</strong><small>Hear a sentence, type it</small></span></a><a href="#/satzbau"><span class="knob">${ic('build')}</span><span><strong>Satzbau</strong><small>Put mixed-up words in order</small></span></a><a href="#/schreiben"><span class="knob">${ic('write')}</span><span><strong>Schreibecke</strong><small>Write, and Wail corrects it</small></span></a><a href="#/test/${[...TESTS].reverse().find(t => t.date <= db.today())?.id || 1}"><span class="knob">${ic('test')}</span><span><strong>Mini-Test</strong><small>One a week, scores per skill</small></span></a></div>
  <div class="dl">${UNITS.map(u => { const v = deckStat(c => c.u === u.id && c.t === 'v'), g = deckStat(c => c.u === u.id && c.t === 'g');
    return `<article><header><span class="no">${u.id || 'S'}</span><h2>${esc(u.de)}</h2><small>opens ${short(db.deckDay(`v${u.id}a`))}</small></header>
    <a href="#/lernen/v${u.id}"><span>Wortschatz</span>${bar(v)}<b>${v.due ? `${v.due} due` : `${v.seen}/${v.n}`}</b></a><a href="#/lernen/g${u.id}"><span>Grammatik</span>${bar(g)}<b>${g.due ? `${g.due} due` : `${g.seen}/${g.n}`}</b></a></article>`; }).join('')}</div></div>`;
}

/* ---------- Units ---------- */
function viewUnits() {
  main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Einheiten</h1><p>Every stop on the line, with its grammar, words and pages in both books.</p></header><ol class="ug">${UNITS.map(u => { const s = deckStat(c => c.u === u.id); return `<li><a href="#/einheit/${u.id}"><span class="em" aria-hidden="true">${u.icon}</span><span class="no">${u.id || 'S'}</span><strong>${esc(u.de)}</strong><small>${esc(u.en)}</small>${bar(s)}${db.state.stamps[u.id] ? `<span class="got">${stamp(u)}</span>` : ''}</a></li>`; }).join('')}</ol></div>`;
}
function viewUnit(id) {
  const u = UNITS[id]; if (!u) return go('#/einheiten');
  const days = DAYS.filter(d => d.cards.some(k => k.slice(1).replace(/[ab]$/, '') === String(id)) || (d.units.length <= 2 && d.units.includes(id))), vs = CARDS.filter(c => c.u === id && c.t === 'v'), gs = CARDS.filter(c => c.u === id && c.t === 'g');
  main.innerHTML = `<div class="wrap page"><nav class="pn">${id ? `<a href="#/einheit/${id - 1}">← ${unitName(id - 1)}</a>` : '<span></span>'}<a href="#/einheiten">All units</a>${id < 16 ? `<a href="#/einheit/${id + 1}">${unitName(id + 1)} →</a>` : '<span></span>'}</nav>
  <header class="ph uh"><span class="no big">${id || 'S'}</span><div><h1>${esc(u.de)}</h1><p>${esc(u.en)}</p></div></header>
  <div class="cols"><div><section class="block"><h2>Grammatik</h2><dl class="gram">${u.grammar.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><a class="link" href="#/lernen/g${id}">Practise ${gs.length} grammar cards</a></section>
  <section class="block"><h2>Wortschatz</h2><a class="link" href="#/lernen/v${id}">Practise ${vs.length} word cards</a><ul class="words">${vs.map(c => `<li class="${hue(c.de)}">${sayBtn(c.a, c.de)}<div><strong>${tint(c.de)}</strong>${c.pl ? `<small>${esc(c.pl)}</small>` : ''}</div><span>${esc(c.en)}</span></li>`).join('')}</ul></section></div>
  <aside><section class="panel"><h2>You will be able to</h2><ul class="goals">${u.goals.map(g => `<li>${ic('check')}${esc(g)}</li>`).join('')}</ul></section>
  <section class="panel"><h2>In the books</h2><table class="pages"><caption>Mein Kursbuch</caption>${[['Opener', u.mk.open], ['Grammar', u.mk.gram], ['Exercises', u.mk.ex], ['Homework', u.mk.hw], ['Word list', u.mk.voc], ['Translation drill', u.mk.drill]].map(([a, b]) => `<tr><th>${a}</th><td>p. ${b}</td></tr>`).join('')}</table><table class="pages"><caption>Das Leben A1</caption><tr><th>Whole unit</th><td>p. ${u.dl.join('–')}</td></tr><tr><th>Audio tracks</th><td>${u.tracks}</td></tr></table></section>
  <section class="panel"><h2>On the plan</h2><ul class="decks">${days.map(d => `<li><a href="#/tag/${d.date}"><span>${esc(d.title)}</span><b>${short(d.date)}</b></a></li>`).join('')}</ul></section></aside></div></div>`;
}

/* ---------- Progress ---------- */
const month = () => `<ol class="month">${DAYS.map(d => { const it = d.items.filter(x => x.kind !== 'break'), p = it.length ? it.filter(x => (db.state.done[d.date] || []).includes(x.i)).length / it.length : 0; return `<li class="${d.off ? 'off' : ''}${d.date === db.today() ? ' today' : ''}"><a href="#/tag/${d.date}" style="--f:${p}" aria-label="${long(d.date)}: ${d.off ? 'day off' : `${Math.round(p * 100)}% done`}"><span>${D(d.date).getDate()}</span></a></li>`; }).join('')}</ol>`;
const X = { route: () => route(), main, $, $$, esc, ic, sayBtn, tint, toast, short, long, month, deckStat, DAYS, stampBook: () => stampBook(), celebrate: () => celebrate() };
function viewProgress() {
  const s = deckStat(() => true), log = db.state.log, old = log.filter(l => !l[3]), ok = old.length ? Math.round(old.filter(l => l[2] > 1).length / old.length * 100) : null;
  const mins = DAYS.reduce((a, d) => a + d.items.filter(x => (db.state.done[d.date] || []).includes(x.i)).reduce((b, x) => b + x.min, 0), 0), set = db.state.set;
  const opt = (k, v, l) => `<label><input type="radio" name="${k}" value="${v}" ${String(set[k]) === v ? 'checked' : ''}><span>${l}</span></label>`;
  main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Fortschritt</h1></header>
  <dl class="stats"><div><dt>Days in a row</dt><dd>${db.streak()}</dd></div><div><dt>Cards started</dt><dd>${s.seen}<small> of ${s.n}</small></dd></div><div><dt>Cards you know well</dt><dd>${s.strong}</dd></div><div><dt>Remembered in reviews</dt><dd>${ok === null ? '–' : `${ok}%`}</dd></div><div><dt>Study time ticked off</dt><dd>${dur(mins)}</dd></div></dl>
  <section class="block"><h2>The month</h2>${month()}</section>
  <section class="block"><h2>Stempelheft</h2><p>A stamp for every Einheit: finish its tasks and meet all its cards.</p>${stampBook()}</section>
  <section class="block"><h2>Mini-tests</h2><div data-tests></div></section>
  <section class="block"><h2>Your hardest words</h2>${two.hardList(X, 'v', 8)}</section><section class="block notes-card" data-notes="all" hidden></section>
  ${two.linkBlocks()}
  <section class="block settings"><h2>Settings</h2>
  <fieldset><legend>Word cards show first</legend>${opt('front', 'de', 'Deutsch')}${opt('front', 'en', 'English')}${opt('front', 'mix', 'Both, mixed')}</fieldset>
  <fieldset><legend>Play audio automatically</legend>${opt('autoplay', 'true', 'On')}${opt('autoplay', 'false', 'Off')}</fieldset>
  <fieldset><legend>Most new cards per day</legend>${opt('newMax', '20', '20')}${opt('newMax', '35', '35')}${opt('newMax', '50', '50')}</fieldset>
  <fieldset><legend>Look</legend>${opt('theme', 'auto', 'Like my phone')}${opt('theme', 'light', 'Light')}${opt('theme', 'dark', 'Dark')}</fieldset></section>
  <section class="block"><h2>Backup</h2><p>${sy.live() ? 'Your progress is also saved online. A backup file is an extra copy.' : 'Your progress is saved in this browser only. Sign in on your other devices, or save a backup before you switch phones.'}</p><div class="row"><button class="btn line" data-act="export">Save backup</button><label class="btn line">Load backup<input type="file" accept="application/json,.json" data-act="import" hidden></label><button class="link danger" data-act="wipe">Delete all progress</button></div></section></div>`;
  two.wireLinks(X); wr.summary(X);
}

/* ---------- Study session ---------- */
let sess = null;
const DECK = k => { const m = /^([vg])(\d+)([ab]?)$/.exec(k || ''); return m ? c => c.t === m[1] && c.u === +m[2] && (!m[3] || c.d === k) : null; };
function startStudy(k) {
  const scope = DECK(k), q = db.queue(scope);
  sess = { k, scope, due: q.due, fresh: q.fresh, total: q.due.length + q.fresh.length, n: 0, good: 0, undo: null, cur: null, open: false };
  document.body.classList.add('studying'); next();
}
function pick() {
  const s = sess, ready = s.due.filter(id => db.isDue(id));
  // One new card after every three reviews keeps the session lively.
  if (s.fresh.length && (!ready.length || s.n % 4 === 3)) return s.fresh.shift();
  const id = ready[0] ?? s.due[0]; if (id) s.due.splice(s.due.indexOf(id), 1); return id;
}
function next() {
  audio.stop(); const id = pick(); sess.open = false; sess.cur = id || null;
  if (!id) return finish();
  const c = db.BY_ID[id], f = db.state.set.front; sess.face = c.t === 'g' ? 'g' : f === 'mix' ? ((db.state.cards[id]?.reps || 0) % 2 ? 'en' : 'de') : f;
  draw(); if (sess.face === 'de' && db.state.set.autoplay) audio.play(c.a, c.de, $('.say'));
}
const fill = c => { const p = c.ans.split(' … '); let i = 0; const n = (c.q.match(/___/g) || []).length; return n ? esc(c.q).replace(/___/g, () => `<mark>${esc(n > 1 ? p[i++] ?? '' : c.ans)}</mark>`) : `${esc(c.q)}<br><mark>${esc(c.ans)}</mark>`; };
const span = ms => { const m = ms / 6e4; return m < 60 ? `${Math.max(1, Math.round(m))} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} d`; };
function draw() {
  const s = sess, c = db.BY_ID[s.cur], left = s.due.length + s.fresh.length + 1, isNew = !db.state.cards[c.id];
  let face;
  if (c.t === 'g') face = `<p class="q">${s.open ? fill(c) : esc(c.q).replace(/___/g, '<u>&emsp;&emsp;</u>')}</p>${s.open ? `<div class="back">${sayBtn(c.a, (() => { const d = document.createElement('i'); d.innerHTML = fill(c); return d.textContent.replace(/\([^)]*\)/g, ''); })(), 'big')}<p class="en">${esc(c.en)}</p><p class="note">${esc(c.note)}</p></div>` : ''}`;
  else {
    const de = `<p class="de">${tint(c.de)}</p>`, en = `<p class="en-big">${esc(c.en)}</p>`;
    face = s.face === 'de' ? `${de}${sayBtn(c.a, c.de, 'big')}` : en;
    if (s.open) face = `<span class="emo" aria-hidden="true">${c.ic}</span>${de}${c.pl ? `<p class="pl">${esc(c.pl)}</p>` : ''}${sayBtn(c.a, c.de, 'big')}<div class="back">${en}<p class="exm">${sayBtn(c.ax, c.ex)}<span><b>${esc(c.ex)}</b><small>${esc(c.exEn)}</small></span></p></div>`;
  }
  const pv = s.open ? db.preview(c.id) : null, names = ['', 'Again', 'Hard', 'Good', 'Easy'];
  main.innerHTML = `<div class="study"><header><a class="round" href="${s.k ? '#/karten' : '#/'}" aria-label="Close">${ic('x')}</a><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(s.n / (s.n + left) * 100)}"><i style="width:${s.n / (s.n + left) * 100}%"></i></div><span class="left">${left} left</span><button class="round" data-act="undo" aria-label="Undo last answer" ${s.undo ? '' : 'disabled'}>${ic('undo')}</button></header>
  <article class="card ${c.t === 'v' && (s.open || s.face === 'de') ? hue(c.de) : ''} ${s.open ? 'open' : ''}" ${s.open ? '' : 'data-act="flip"'}><p class="meta">${unitName(c.u)} · ${c.t === 'g' ? 'Grammatik' : 'Wortschatz'}${isNew ? ' <em>Neu</em>' : ''}</p><div class="face">${face}</div></article>
  <footer>${s.open ? `<div class="grades">${pv.map(p => `<button data-grade="${p.grade}" class="g${p.grade}"><b>${names[p.grade]}</b><small>${span(p.ms)}</small></button>`).join('')}</div>` : `<button class="btn wide" data-act="flip">Show answer</button>`}<p class="keys">Space to flip, 1 to 4 to answer, R to repeat the audio</p></footer></div>`;
}
function flip() {
  if (!sess?.cur || sess.open) return; sess.open = true; draw(); const c = db.BY_ID[sess.cur];
  if (db.state.set.autoplay && sess.face !== 'de') { const b = $('.say.big'); audio.play(c.a, b.dataset.text, b); }
  $('.g3')?.focus({ preventScroll: true });
}
function answer(g) {
  if (!sess?.open) return; const id = sess.cur, s = sess, snap = { due: [...s.due], fresh: [...s.fresh], n: s.n, good: s.good, cur: id };
  const back = db.grade(id, g); s.undo = () => { back(); Object.assign(s, snap, { undo: null, open: false }); const c = db.BY_ID[id]; if (c.t === 'v' && s.face === 'g') s.face = 'de'; if (c.t === 'g') s.face = 'g'; draw(); };
  s.n++; if (g > 1) s.good++; if (db.soon(id)) s.due.push(id); next();
}
function finish() {
  const s = sess, q = db.queue(), t = db.today(), d = DAYS.find(x => x.date === t);
  if (d && !d.off && s.n) d.items.forEach(x => { if ((x.kind === 'review' && !q.due.length) || (x.kind === 'new' && !q.fresh.length && !q.due.length)) db.toggle(t, x.i, true); });
  const more = q.due.length + q.fresh.length;
  celebrate();
  main.innerHTML = `<div class="study end"><div class="fin"><span class="roundel xl">${ic('check')}</span><h1>${s.n ? 'Super gemacht!' : 'Nothing due here'}</h1><p>${s.n ? `${s.n} answer${s.n > 1 ? 's' : ''}, ${Math.round(s.good / s.n * 100)}% remembered.` : 'Every card in this deck is resting. FSRS will bring them back at the right moment.'}</p><div class="row">${s.k && more ? `<a class="btn" href="#/lernen">Learn today’s ${more} cards</a>` : ''}<a class="btn ${s.k && more ? 'line' : ''}" href="${s.k ? '#/karten' : '#/'}">${s.k ? 'Back to the cards' : 'Back to today'}</a></div></div></div>`;
}

/* ---------- Router & events ---------- */
const go = h => { location.hash = h; };
/* ---------- Stamps ---------- */
function stamp(u, ts = db.state.stamps[u.id]) {
  const d = new Date(ts), id = `st${u.id}-${stamp.n = (stamp.n || 0) + 1}`;
  return `<svg class="stamp" style="--r:${(u.id * 47) % 25 - 12}deg" viewBox="0 0 120 120" role="img" aria-label="Stamp: ${esc(u.de)}"><defs><path id="${id}" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1-82 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="35"/><text class="ring"><textPath href="#${id}" startOffset="25%" text-anchor="middle">${esc(u.de.toUpperCase())}</textPath></text><text class="num" x="60" y="67">${u.id || 'S'}</text><text class="dt" x="60" y="82">${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}</text></svg>`;
}
const stampBook = () => `<ol class="book">${UNITS.map(u => { if (db.state.stamps[u.id]) return `<li>${stamp(u)}</li>`; const n = db.stampNeeds(u.id); return `<li class="empty"><a href="#/einheit/${u.id}" aria-label="${unitName(u.id)}: ${n.tasks} of ${n.allTasks} tasks, ${n.cards} of ${n.allCards} cards"><b>${u.id || 'S'}</b><small>${n.tasks}/${n.allTasks} tasks</small><small>${n.cards}/${n.allCards} cards</small></a></li>`; }).join('')}</ol>`;
function celebrate() {
  const got = db.earnStamps(); if (!got.length) return;
  $('.won')?.remove(); const el = document.createElement('dialog'); el.className = 'won'; el.innerHTML = `<h2>${got.length > 1 ? 'Neue Stempel!' : 'Neuer Stempel!'}</h2><div>${got.map(i => stamp(UNITS[i])).join('')}</div><p>${got.map(unitName).join(', ')}: geschafft!</p><form method="dialog"><button class="btn">Weiter</button></form>`; el.onclose = () => el.remove(); document.body.append(el); el.showModal();
}
if (db.coach) { const n = $('[data-nav=progress]'); n.href = '#/wail'; n.lastChild.textContent = 'Für Wail'; }
{ const b = $('.me'), n = db.conn ? db.conn.role === 'coach' ? 'W' : 'L' : ''; if (n) b.textContent = n; b.onclick = () => two.account(X); }
let trip = 0;
function route(quiet) {
  const me = ++trip, stay = () => me === trip;
  audio.stop(); practice.stop(); two.stopRec(); sess = null; document.body.classList.remove('studying');
  const [, a = '', b] = location.hash.split('/'), gate = db.gated() || a === 'anmelden' || a === 'verbinden';
  document.body.classList.toggle('gate', gate); if (gate) return two.loginView(X);
  const nav = { '': 'today', tag: 'plan', plan: 'plan', karten: 'cards', einheiten: 'units', einheit: 'units', fortschritt: 'progress', wail: 'progress', schreiben: 'cards', test: 'cards' }[a];
  $$('[data-nav]').forEach(n => n.dataset.nav === nav ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
  ({ '': viewToday, tag: () => viewDay(b), plan: viewPlan, karten: viewCards, lernen: () => { if (db.coach) { toast('Only Lyna can learn her cards'); return history.length > 1 ? history.back() : go('#/wail'); } startStudy(b); }, spiel: () => { document.body.classList.add('studying'); practice.game(X); }, diktat: () => { document.body.classList.add('studying'); practice.dictation(X); }, satzbau: () => { document.body.classList.add('studying'); practice.builder(X); }, schreiben: () => b ? wr.write(X, b, stay) : wr.corner(X, stay), test: () => wr.test(X, +b, stay), wail: () => two.wailView(X), einheiten: viewUnits, einheit: () => viewUnit(+b), fortschritt: () => db.coach ? two.wailView(X) : viewProgress() }[a] || viewToday)();
  if (!quiet) scrollTo(0, 0); two.fillNotes(X); if (!document.body.classList.contains('studying')) celebrate();
}
// Show progress that arrived from another device, but never interrupt what someone is doing.
sy.onSync(news => { if (news && !sess && !document.body.classList.contains('studying') && !/^#\/(anmelden|schreiben|test)/.test(location.hash) && !$('dialog[open]') && !document.activeElement?.matches('input,textarea') && !$('iframe') && !$('.rec .on') && !$('.rec>audio:not([hidden])') && !$$('audio').some(a => !a.paused)) route(true); });
addEventListener('hashchange', () => { route(); main.focus({ preventScroll: true }); });

document.addEventListener('click', e => {
  const el = e.target.closest('[data-lang],[data-catch],[data-say],[data-tick],[data-yt],[data-ep],[data-go],[data-act],[data-grade],.skip'); if (!el) return;
  if (el.matches('.skip')) { e.preventDefault(); return main.focus(); }
  if (el.dataset.lang) return two.switchLang(el.dataset.lang);
  if (el.dataset.say) return audio.play(el.dataset.say, el.dataset.text, el, el.dataset.last === '1' ? (el.dataset.last = '', true) : (el.dataset.last = '1', false));
  if (el.dataset.tick) {
    const [date, i] = el.dataset.tick.split('|'); db.toggle(date, +i); const on = db.doneOf(date).includes(+i);
    el.setAttribute('aria-checked', on); el.closest('li').classList.toggle('done', on);
    const d = DAYS.find(x => x.date === date); if (on && db.dayDone(d)) { const nx = DAYS[DAYS.indexOf(d) + 1]; toast(nx ? `Geschafft! Nächster Halt: ${nx.title}` : 'Endstation A1. Herzlichen Glückwunsch, Lyna!'); }
    if (on) celebrate(); return;
  }
  if (el.dataset.catch) {
    const k = el.dataset.catch; if (k === 'spread') { db.move(db.proposal().placed); toast('Done. You will find it under “Nachholen”.'); }
    if (k === 'did') db.missed().forEach(m => db.toggle(m.d.date, m.x.i, true));
    if (k === 'skip') { if (!ask('Skip these tasks for good? You can still tick them off later.')) return; db.move(db.missed().map(m => ({ k: m.k, to: 0 }))); }
    return route(true);
  }
  if (el.dataset.yt) { el.outerHTML = ytFrame(el.dataset.yt); return; }
  if (el.dataset.ep) { const [date, i] = el.dataset.ep.split('|'), e2 = VIDEOS[date].eps[+i], box = el.closest('.video'); $('.yt', box).outerHTML = ytFrame(e2.id); $$('[data-ep]', box).forEach(b => b === el ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); $('a.link', box).href = `https://www.youtube.com/watch?v=${e2.id}`; return; }
  if (el.dataset.go) return $(el.dataset.go)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  if (el.dataset.grade) return answer(+el.dataset.grade);
  const act = el.dataset.act;
  if (act === 'flip') flip();
  if (act === 'undo') sess?.undo?.();
  if (act === 'export') { const u = URL.createObjectURL(new Blob([JSON.stringify(db.state)], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = `linie-a1-${db.today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1e3); toast('Backup saved'); }
  if (act === 'wipe' && ask(`Delete all card progress and ticks${sy.live() ? ' on all your devices' : ''}? This cannot be undone.`)) { db.wipe(); location.reload(); }
});
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.dataset.act === 'import') { try { db.replaceAll(JSON.parse(await el.files[0].text())); location.reload(); } catch { toast('That file is not a Linie A1 backup.'); el.value = ''; } return; }
  if (el.type === 'radio' && el.closest('.settings')) { const v = el.value; db.setting(el.name, v === 'true' ? true : v === 'false' ? false : /^\d+$/.test(v) ? +v : v); if (el.name === 'theme') v === 'auto' ? delete document.documentElement.dataset.theme : document.documentElement.dataset.theme = v; toast('Saved'); }
});
document.addEventListener('keydown', e => {
  if (!sess?.cur || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === ' ' || e.key === 'Enter') && !sess.open && !e.target.closest('a,.say,.round')) { e.preventDefault(); flip(); }
  else if (sess.open && /^[1-4]$/.test(e.key)) answer(+e.key);
  else if (e.key.toLowerCase() === 'r') $('.say')?.click();
  else if (e.key === 'Escape') go(sess.k ? '#/karten' : '#/');
});
await audio.ready; route(); sy.sync();
