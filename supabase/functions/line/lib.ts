// Pure helpers, also used by tools/test.mjs
export function localToUtc(date: string, time: string, tz: string): Date {
  const want = Date.parse(`${date}T${time}:00Z`); let t = want;
  for (let i = 0; i < 2; i++) t += want - wall(new Date(t), tz);
  return new Date(t);
}
const parts = (d: Date, tz: string) => Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(d).map(p => [p.type, p.value]));
const wall = (d: Date, tz: string) => { const p = parts(d, tz); return Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`); };
export const localNow = (d: Date, tz: string) => { const p = parts(d, tz); return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute }; };
export const goodTz = (tz: unknown): string | null => { try { new Intl.DateTimeFormat('en', { timeZone: String(tz) }); return tz ? String(tz) : null; } catch { return null; } };
export const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);

/** Reminder for a device at this moment, or null. Fires 5 minutes before the first train, within a 15 minute window. */
export function reminder(days: any[], role: string, now: { date: string; min: number }, done: number[] = [], noteToday = false, sum: any = null) {
  const d = days.find(x => x.date === now.date); if (!d || (role === 'coach' && !d.wail)) return null;
  const at = mins(role === 'coach' ? d.wail.at : d.start) - (role === 'coach' ? 20 : 5);
  if (now.min < at || now.min >= at + 15) return null;
  if (role === 'coach') return { title: d.wail.online ? 'Call with Lyna today' : 'Lesson with Lyna today', body: `${d.wail.title}, in about 20 minutes.${sum?.streak > 1 ? ` ${sum.streak} days in a row.` : ''}${sum?.top?.length ? ` Hardest words: ${sum.top.slice(0, 3).map((w: unknown) => String(w).slice(0, 40)).join(', ')}.` : ''} Bring: ${d.wail.bring}`, url: `./#/wail` };
  if (d.ticks.every((i: number) => done.includes(i))) return null;
  return { title: `Your train leaves at ${d.start}`, body: `${d.title}${/[.!?]$/.test(d.title) ? '' : '.'} ${d.wail ? `${d.wail.online ? 'Call' : 'Lesson'} with Wail at ${d.wail.at}.` : `${d.min} minutes today.`}${noteToday ? ' There is a voice note from Wail.' : ''}`, url: './#/' };
}

const esc = (s: string) => s.replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
const fold = (l: string) => { const out = []; let cur = '', n = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
export function calendar(days: any[], kind: 'lessons' | 'study', tz: string, site: string) {
  const z = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, '');
  const ev = days.filter(d => kind === 'study' || d.wail).map(d => {
    const les = kind === 'lessons', at = les ? d.wail.at : d.start, s = localToUtc(d.date, at, tz), e = les ? new Date(+s + d.wail.min * 6e4) : localToUtc(d.date, d.end, tz);
    const title = les ? `Deutsch: ${d.wail.title.replace(/^(Lesson|Call) with Wail: /, '')}${d.wail.online ? ', video call' : ''} (Wail & Lyna)` : `Deutsch: ${d.title}`, text = les ? `${d.wail.detail} Bring: ${d.wail.bring}` : `${d.min} minutes of study.`;
    return ['BEGIN:VEVENT', `UID:${kind}-${d.date}@linie-a1`, 'DTSTAMP:20261230T000000Z', `DTSTART:${z(s)}`, `DTEND:${z(e)}`, `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(`${text}\n${site}#/tag/${d.date}`)}`, ...(les ? [`LOCATION:${d.wail.online ? 'Video call' : 'In person'}`] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, `TRIGGER:-PT${les ? 30 : 5}M`, 'END:VALARM', 'END:VEVENT'];
  }).flat();
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Linie A1//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${kind === 'lessons' ? 'Deutsch mit Wail' : 'Linie A1'}`, ...ev, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
