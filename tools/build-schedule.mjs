// docs/js/plan.js -> docs/schedule.json (what the server needs for reminders and calendars)
import fs from 'node:fs'; import { DAYS } from '../docs/js/plan.js';
const rows = DAYS.filter(d => !d.off).map(d => { const w = d.items.find(x => x.kind === 'wail'); return { date: d.date, title: d.title, start: d.items[0].at, end: d.end, min: d.minutes, ticks: d.items.filter(x => x.kind !== 'break').map(x => x.i), wail: w ? { at: w.at, min: w.min, title: w.title, detail: w.detail, bring: d.wail.bring, online: d.wail.online } : null }; });
fs.writeFileSync(new URL('../docs/schedule.json', import.meta.url), JSON.stringify(rows));
console.log(rows.length, 'days,', rows.filter(r => r.wail).length, 'lessons');
