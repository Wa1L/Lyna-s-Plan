// Only shows reminders. It caches nothing, so the site is always fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// The server writes reminders in English. This turns them into French when the app is used in French (sw.js?l=fr).
const FR = new URL(self.location.href).searchParams.get('l') === 'fr' ? [
  [/^Your train leaves at (.+)$/, 'Ton train part à $1'], [/\bCall with Wail at (\d+:\d+)\./, 'Appel avec Wail à $1.'], [/\bLesson with Wail at (\d+:\d+)\./, 'Cours avec Wail à $1.'], [/\b(\d+) minutes today\./, '$1 minutes aujourd’hui.'], [/There is a voice note from Wail\./, 'Il y a un message vocal de Wail.'],
  [/^Call with Lyna today$/, 'Appel avec Lyna aujourd’hui'], [/^Lesson with Lyna today$/, 'Cours avec Lyna aujourd’hui'], [/^Call with Wail: (.+), in about 20 minutes\./, 'Appel : $1, dans environ 20 minutes.'], [/^Lesson with Wail: (.+), in about 20 minutes\./, 'Cours : $1, dans environ 20 minutes.'], [/^Speaking exam with Wail, in about 20 minutes\./, 'Examen oral, dans environ 20 minutes.'], [/(\d+) days in a row\./, '$1 jours d’affilée.'], [/Hardest words: /, 'Mots les plus difficiles : '], [/ Bring: .*$/, ' Le programme est dans l’appli.'],
  [/^Lyna sent you a text$/, 'Lyna t’a envoyé un texte'], [/^(.+) is ready to correct\.$/, '$1 : à corriger.'], [/^Wail corrected your text$/, 'Wail a corrigé ton texte'], [/^(.+): (\S+) of 10 points\.$/, '$1 : $2 points sur 10.'],
  [/^Reminders are on$/, 'Les rappels sont activés'], [/^You will hear from me 20 minutes before each lesson\.$/, 'Je te préviens 20 minutes avant chaque cours.'], [/^I will call you 5 minutes before each train\.$/, 'Je t’appelle 5 minutes avant chaque train.'],
] : [];
const say = t => FR.reduce((s, [a, b]) => s.replace(a, b), t || '');
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* empty push */ }
  e.waitUntil(self.registration.showNotification(say(m.title) || 'Linie A1', { body: say(m.body) || 'Zeit für Deutsch!', icon: 'icon-512.png', badge: 'icon-180.png', tag: 'linie-a1', lang: FR.length ? 'fr' : 'en', data: { url: m.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async ws => { const w = ws.find(x => x.url.startsWith(self.registration.scope)); if (w) { await w.focus(); return w.navigate(url).catch(() => {}); } return self.clients.openWindow(url); }));
});
