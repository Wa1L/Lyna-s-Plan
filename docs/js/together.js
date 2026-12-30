// Everything for two: signing in, Wail's page, voice notes, reminders and calendars.
import { ask, lang, setLang } from './lang.js';
import * as db from './store.js';
import * as sy from './sync.js';
import * as wr from './writing.js';
import { TASKS } from './exam.js';
const ago = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 2 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const noteItem = (n, x, del) => `<li data-note="${x.esc(n.id)}"><div><strong>${x.esc(n.title)}</strong><small>${del ? `${n.unlock_on > db.today() ? 'Unlocks' : 'Unlocked'} ${x.short(n.unlock_on)}${n.heard ? ', heard' : ''}` : x.short(n.unlock_on)}${n.secs ? ` · ${mmss(n.secs)}` : ''}</small></div><audio controls preload="none" src="${x.esc(n.url)}"></audio>${del ? `<button class="link danger" data-del>Delete</button>` : ''}</li>`;

/** Fills [data-notes] boxes: "date" shows that day's note, "all" the whole collection. */
export async function fillNotes(x) {
  const boxes = x.$$('[data-notes]'); if (!boxes.length || !sy.live()) return;
  try {
    const { notes, locked } = await sy.notes();
    for (const b of boxes) {
      const k = b.dataset.notes, mine = k === 'all' ? notes : notes.filter(n => n.unlock_on === k || (k === db.today() && !n.heard && n.unlock_on < k));
      const nx = locked.filter(d => k === 'all' || d === k).sort()[0];
      if (!mine.length && !nx) continue;
      b.hidden = false; b.innerHTML = `<h2>${x.ic('speak')} ${k === 'all' ? 'Voice notes from Wail' : 'A voice note from Wail'}</h2>${mine.length ? `<ul class="notes">${mine.map(n => noteItem(n, x)).join('')}</ul>` : ''}${nx ? `<p class="lock">${k === 'all' ? `${locked.length} more ${locked.length > 1 ? 'are' : 'is'} waiting. The next one opens ${x.long(nx)}.` : 'Something is waiting here. It opens on this day.'}</p>` : ''}`;
      b.querySelectorAll('audio').forEach(a => a.addEventListener('play', () => { if (!db.coach) sy.call('note-heard', { id: a.closest('li').dataset.note }).catch(() => {}); }, { once: true }));
    }
  } catch { /* offline: simply no notes */ }
}

const cal = (kind, zone) => { const u = sy.calUrl(kind, zone), w = u.replace('https:', 'webcal:'); return `<div class="row"><a class="btn line" href="https://calendar.google.com/calendar/r?cid=${encodeURIComponent(w)}" target="_blank" rel="noopener">Google Calendar</a><a class="btn line" href="${w}">Apple or Outlook</a><a class="link" href="${u}">Download file</a></div>`; };
export function linkBlocks() {
  const on = sy.live();
  return `<section class="block" id="sync"><h2>Account</h2><div data-sync></div></section>
  <section class="block"><h2>Reminders</h2><div data-push></div></section>
  <section class="block"><h2>Calendar</h2><p><b>Lessons with Wail</b>, with an alert 30 minutes before. The calendar follows the plan if it changes.</p>${cal('lessons', on && db.coach && sy.status.learnerTz || undefined)}${db.coach ? `<p class="gap-top">To invite Lyna, send this calendar:</p><button class="btn line" data-share-cal>Share with Lyna</button>` : `<p class="gap-top"><b>Every study day</b>, with an alert 5 minutes before.</p>${cal('study')}`}</section>`;
}
export function wireLinks(x) {
  const s = x.$('[data-sync]'), p = x.$('[data-push]');
  const draw = () => {
    if (!s) return; const st = sy.status;
    s.innerHTML = db.isPreview ? '<p>This is a preview. Nothing here is saved to the real plan.</p>' : sy.live()
      ? `<p>${db.coach ? 'Signed in as <b>Wail</b>. You see Lyna’s progress and cannot change it.' : 'Signed in as <b>Lyna</b>. Your progress is saved online and shared with your other devices. Wail can see your streak, ticks and hardest words.'}</p><p class="soft">${st.error === 'code' ? 'You need to <a class="link" href="#/anmelden">sign in again</a>. Everything is still saved here.' : st.error ? 'Offline right now. Everything is saved here and will sync later.' : st.at ? `Synced ${ago(st.at)}.` : 'Syncing…'}</p><div class="row"><button class="btn line" data-t="sync">Sync now</button><button class="link danger" data-t="off">Log out</button></div>`
      : `<p>Sign in to keep the same progress on every device.</p><a class="btn" href="#/anmelden">Sign in</a>`;
  };
  draw(); if (s) { sy.onSync(() => s.isConnected && draw()); s.onclick = async e => { const t = e.target.closest('[data-t]')?.dataset.t; if (t === 'sync') { await sy.sync(); x.toast(sy.status.error ? 'Could not sync right now' : 'Synced'); } if (t === 'off') logOut(); }; }
  const push = async () => {
    if (!p) return; const st = await sy.pushState(); if (!p.isConnected) return;
    const what = db.coach ? 'A message 20 minutes before each lesson, with Lyna’s streak and hardest words.' : 'Weeknights at 18:55 and weekends at 9:55, five minutes before your first train. Nothing on your day off or when you are already done.';
    p.innerHTML = `<p>${what}</p>` + (!sy.live() ? '<p class="soft">Sign in first.</p>' : st === 'no' ? `<p class="soft">${sy.isIos() ? 'On iPhone: open this site in Safari, tap Share, then “Add to Home Screen”. Open it from there and sign in, then switch reminders on here.' : 'This browser cannot show reminders. The calendar below works everywhere.'}</p>` : st === 'denied' ? '<p class="soft">Notifications are blocked for this site. Allow them in your browser settings first.</p>' : `<button class="btn ${st === 'on' ? 'line' : ''}" data-p="${st === 'on' ? 'off' : 'on'}">${st === 'on' ? 'Turn reminders off' : 'Turn reminders on'}</button>`);
    const b = p.querySelector('[data-p]'); if (b) b.onclick = async () => { b.disabled = true; try { if (b.dataset.p === 'on') { await sy.pushOn(); x.toast('Reminders are on. A test message is on its way.'); } else { await sy.pushOff(); x.toast('Reminders are off'); } } catch (e) { x.toast(e.message === 'denied' ? 'You need to allow notifications first' : 'That did not work. Please try again.'); } push(); };
  }; push();
  const sh = x.$('[data-share-cal]'); if (sh) sh.onclick = async () => { const url = sy.calUrl('lessons', sy.status.learnerTz || undefined).replace('https:', 'webcal:'), text = `Deutsch mit Wail: add our lessons to your calendar\n${url}`; try { navigator.share ? await navigator.share({ title: 'Deutsch mit Wail', text }) : (await navigator.clipboard.writeText(text), x.toast('Copied. Paste it in a message to Lyna.')); } catch { /* closed */ } };
}
export async function logOut() { if (!ask('Log out on this device? The progress stays saved.')) return; if (!db.coach && db.conn.dirty) await sy.sync(); await sy.signOut(); location.hash = '#/'; location.reload(); }
export function switchLang(l) { if (l === lang) return; setLang(l); location.reload(); }
const LANGS = `<div class="langs" translate="no">${[['fr', 'Français', 'tout en français'], ['de', 'Deutsch', 'help in English']].map(([k, n, h]) => `<button type="button" lang="${k}" data-lang="${k}" aria-pressed="${k === lang}"><b>${n}</b><small>${h}</small></button>`).join('')}</div>`;
/** Behind the round button at the top: who is signed in, language, log out. */
export function account(x) {
  const on = sy.live(), d = document.createElement('dialog'); d.className = 'acct';
  d.innerHTML = `<form method="dialog"><button class="round" aria-label="Close">${x.ic('x')}</button></form><h2>Account</h2>${on ? `<p><span>Signed in as</span> <b>${db.coach ? 'Wail' : 'Lyna'}</b></p>` : '<p>You are not signed in. Your progress stays in this browser only.</p>'}<h3>Language</h3>${LANGS}${on ? '<button class="btn line" data-out>Log out</button>' : '<a class="btn" href="#/anmelden">Sign in</a>'}`;
  d.onclose = () => d.remove(); d.onclick = e => { if (e.target === d || e.target.closest('a')) d.close(); }; document.body.append(d); d.showModal();
  const o = d.querySelector('[data-out]'); if (o) o.onclick = logOut;
}

/** The sign-in screen. Tap a name, type the password. */
export function loginView(x) {
  const last = db.conn?.role === 'coach' ? 'wail' : db.conn ? 'lyna' : '';
  x.main.innerHTML = `<div class="login"><form class="panel"><span class="roundel" aria-hidden="true">A1</span><h1>${lang === 'fr' ? 'Bienvenue\u00a0!' : 'Willkommen!'}</h1><fieldset class="who"><legend>Who is travelling today?</legend>${['Lyna', 'Wail'].map(n => `<label><input type="radio" name="who" value="${n.toLowerCase()}" ${last === n.toLowerCase() ? 'checked' : ''} required><span><i aria-hidden="true">${n[0]}</i>${n}</span></label>`).join('')}</fieldset>
    <input class="sr" name="username" autocomplete="username" tabindex="-1" aria-hidden="true" value="${last}"><label class="pw">Password<input type="password" name="pw" autocomplete="current-password" maxlength="72" required></label><p class="err" role="alert"></p><button class="btn">Sign in</button><button type="button" class="link" data-guest>Look around without signing in</button>${LANGS}</form></div>`;
  const f = x.$('.login form'), err = f.querySelector('.err'), btn = f.querySelector('.btn');
  f.onchange = e => { if (e.target.name === 'who') { f.username.value = e.target.value; f.pw.focus(); } };
  f.querySelector('[data-guest]').onclick = () => { db.setGuest(true); location.hash === '#/anmelden' ? location.hash = '#/' : x.route(); };
  f.onsubmit = async e => {
    e.preventDefault(); btn.disabled = true; err.textContent = '';
    try {
      const role = await sy.signIn(f.who.value, f.pw.value), h = location.hash;
      if (role === 'coach' && (h.length < 3 || /anmelden|verbinden/.test(h))) location.hash = '#/wail'; else if (/anmelden|verbinden/.test(h)) location.hash = '#/';
      location.reload();
    } catch (e) { btn.disabled = false; err.textContent = e.message === 'login' ? 'That password is not right. Please try again.' : e.message === 'wait' ? `Too many tries. Please wait ${e.mins} minute${e.mins > 1 ? 's' : ''}.` : 'No connection. Please try again.'; if (e.message === 'login') f.pw.select(); }
  };
}

/* Wail's page */
const why = h => [h.forgot && `forgot ${h.forgot}×`, h.game && `wrong article ${h.game}×`, h.dict && `misspelt ${h.dict}×`, h.build && `wrong order ${h.build}×`].filter(Boolean).join(', ') || 'often hard';
export const hardList = (x, type, n = 12) => { const l = db.hardest(type, n); return l.length ? `<ul class="hard">${l.map(h => `<li>${x.sayBtn(h.c.a, type === 'v' ? h.c.de : h.c.ans)}<div><strong>${type === 'v' ? x.tint(h.c.de) : x.esc(h.c.q)}</strong><small>${x.esc(type === 'v' ? h.c.en : h.c.ans)}</small></div><span>${why(h)}</span></li>`).join('')}</ul>` : '<p class="soft">Nothing yet. This fills up after a few evenings of cards.</p>'; };
const behind = x => { const m = db.missed(), l = db.missed(['wail']), days = [...new Set(m.map(e => e.d.date))]; return m.length || l.length ? `<section class="block"><h2>Still open</h2>${m.length ? `<p>${m.length} task${m.length > 1 ? 's' : ''} from ${days.map(x.short).join(', ')} Lyna can spread them over the next days on her start page.</p>` : ''}${l.length ? `<p>Not ticked off: ${l.map(e => `<a class="link" href="#/tag/${e.d.date}">${x.esc(e.x.title)}, ${x.short(e.d.date)}</a>`).join(' ')}</p>` : ''}</section>` : ''; };
async function toWrite(x) {
  const box = x.$('[data-towrite]'), { texts } = await wr.load(true); if (!box.isConnected) return; const w = texts.filter(t => !t.fixed_at);
  box.hidden = false; box.innerHTML = `<h2>Schreibecke</h2>${w.length ? `<ul class="tasks">${w.map(t => { const k = TASKS.find(z => z.id === t.task); return `<li><a href="#/schreiben/${x.esc(t.task)}"><span><strong>${x.esc(k?.title || t.task)}</strong><small>Sent ${ago(+new Date(t.sent_at))}</small></span><b class="chip hot">To correct</b></a></li>`; }).join('')}</ul>` : '<p class="soft">Nothing to correct right now.</p>'}<a class="link" href="#/schreiben">All texts</a>`;
}
export function wailView(x) {
  if (!db.coach) { x.main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Für Wail</h1><p>Sign in as Wail to see this page.</p></header>${linkBlocks()}</div>`; return wireLinks(x); }
  const t = db.today(), next = x.DAYS.find(d => d.wail && d.date >= t), day = x.DAYS.find(d => d.date === t), pct = d => { const it = d.items.filter(i => i.kind !== 'break'); return it.length ? Math.round(it.filter(i => db.doneOf(d.date).includes(i.i)).length / it.length * 100) : 0; };
  const st = x.deckStat(() => true), W = next?.items.find(i => i.kind === 'wail'), last = db.state.log.at(-1)?.[0];
  x.main.innerHTML = `<div class="wrap page"><header class="ph"><h1>Lynas Woche</h1><p>${last ? `Last cards ${ago(last)}.` : 'No cards yet.'}</p></header>
  <dl class="stats"><div><dt>Days in a row</dt><dd>${db.streak()}</dd></div><div><dt>Done today</dt><dd>${day && !day.off ? `${pct(day)}%` : '–'}</dd></div><div><dt>Cards started</dt><dd>${st.seen}<small> of ${st.n}</small></dd></div><div><dt>Cards waiting</dt><dd>${st.due}</dd></div><div><dt>Speed game best</dt><dd>${db.state.best || '–'}</dd></div></dl>
  ${next ? `<a class="nextl ${next.wail.online ? 'viacall' : ''}" href="#/tag/${next.date}"><span class="stop">${x.ic(next.wail.online ? 'call' : 'wail')}</span><span><strong>${x.esc(W.title)}</strong><small>${x.long(next.date)}, ${W.at}${sy.status.learnerTz && sy.status.learnerTz !== sy.tz() ? ` (${x.esc(sy.status.learnerTz.split('/').pop().replace(/_/g, ' '))} time)` : ''}. Open the lesson plan</small></span></a>` : ''}
  <section class="block" data-towrite hidden></section>
  ${behind(x)}<div class="cols even"><section class="block"><h2>Hardest words</h2>${hardList(x, 'v', 12)}</section><section class="block"><h2>Hardest grammar</h2>${hardList(x, 'g', 8)}</section></div>
  <section class="block"><h2>Mini-tests</h2><div data-tests></div></section>
  <section class="block"><h2>The month</h2>${x.month()}</section>
  <section class="block"><h2>Stamps</h2>${x.stampBook()}</section>
  <section class="block" id="notes"><h2>Voice notes</h2><p>Record something for Lyna. She can only hear it from the day you choose.</p><form class="rec"><div class="row"><button type="button" class="btn" data-r="rec">${x.ic('speak')}<span>Record</span></button><label class="btn line">Choose a file<input type="file" accept="audio/*" hidden></label></div><audio controls hidden></audio><div class="fields"><label>Title<input name="title" maxlength="120" required placeholder="Viel Glück!"></label><label>Unlocks on<input name="day" type="date" required min="${t}" value="${next?.date || t}"></label></div><button class="btn" data-r="send" disabled>Save voice note</button></form><ul class="notes" data-list></ul></section>${linkBlocks()}</div>`;
  wireLinks(x); recorder(x); wr.summary(x); toWrite(x);
}
let live = null; export const stopRec = () => { live?.(); live = null; };
function recorder(x) {
  const f = x.$('.rec'), au = f.querySelector('audio'), rb = x.$('[data-r=rec]'), sb = x.$('[data-r=send]'), list = x.$('[data-list]'); let blob = null, secs = 0, mr = null, tm;
  const have = (b, s) => { blob = b; secs = s; au.src = URL.createObjectURL(b); au.hidden = false; sb.disabled = false; };
  rb.onclick = async () => {
    if (mr) return mr.stop();
    if (!window.MediaRecorder || !navigator.mediaDevices) return x.toast('Recording does not work in this browser. Choose a file instead.');
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return x.toast('Please allow the microphone first'); }
    // MP4 first: it plays everywhere, including older iPhones.
    const type = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t)), parts = [], t0 = Date.now(); mr = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 64000 });
    const end = () => { clearInterval(tm); stream.getTracks().forEach(t => t.stop()); live = null; };
    mr.ondataavailable = e => e.data.size && parts.push(e.data); mr.onstop = () => { end(); const mt = (mr.mimeType || type || 'audio/mp4').split(';')[0]; mr = null; rb.classList.remove('on'); rb.lastElementChild.textContent = 'Record again'; if (parts.length) have(new Blob(parts, { type: mt }), Math.round((Date.now() - t0) / 1000)); };
    live = () => { if (mr) { mr.onstop = null; mr.stop(); mr = null; } end(); }; mr.start(); rb.classList.add('on'); const lab = () => { const s = Math.round((Date.now() - t0) / 1000); rb.lastElementChild.textContent = `Stop (${mmss(s)})`; if (s >= 300) mr?.stop(); }; lab(); tm = setInterval(lab, 500);
  };
  f.querySelector('[type=file]').onchange = e => { const b = e.target.files[0]; if (!b) return; if (b.size > 6e6) return x.toast('That file is too big. The limit is 6 MB.'); have(b, 0); au.onloadedmetadata = () => { if (isFinite(au.duration)) secs = Math.round(au.duration); }; };
  const show = async force => { try { const { notes } = await sy.notes(force); if (list.isConnected) list.innerHTML = notes.map(n => noteItem(n, x, true)).join(''); } catch { if (list.isConnected) list.innerHTML = '<li>Could not load the voice notes.</li>'; } };
  f.onsubmit = async e => { e.preventDefault(); if (!blob) return; sb.disabled = true; const d = new FormData(); d.set('file', blob, 'note'); d.set('title', f.title.value); d.set('unlock_on', f.day.value); d.set('secs', secs); try { await sy.call('', d); x.toast('Saved. Lyna will hear it on that day.'); f.reset(); au.hidden = true; blob = null; await show(true); } catch (er) { sb.disabled = false; x.toast(er.message === 'type' ? 'That audio format is not supported. Try M4A or MP3.' : 'Could not save it. Please try again.'); } };
  list.onclick = async e => { if (!e.target.matches('[data-del]') || !ask('Delete this voice note?')) return; try { await sy.call('note-del', { id: e.target.closest('li').dataset.note }); } catch { x.toast('Could not delete it'); } show(true); }; show();
}
