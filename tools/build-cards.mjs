// content/*.txt -> docs/js/cards.js + content/audio-texts.json
import fs from 'node:fs'; import { createHash } from 'node:crypto';
const root = new URL('..', import.meta.url).pathname;
const slug = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,32);
const hash = s => createHash('sha1').update(s).digest('hex').slice(0,10);
const audio = {}; const say = t => { const h = hash(t); audio[h] = t; return h; };
const parse = f => { let u; const out = []; for (const l of fs.readFileSync(`${root}content/${f}`,'utf8').split('\n')) { if (!l.trim()) continue; if (l.startsWith('## ')) { u = +l.slice(3); continue; } out.push([u, ...l.split('|')]); } return out; };
const spoken = de => de.replace(/\(Pl\.\)|\(PLZ\)|\(Uni\)|\(Arzt\)|\(\+ Adjektiv\)/g,'').replace(/ \((ich )?([^)]+)\)/g, (_, a, b) => `, ${a||''}${b}`).replace(/ \/ /g,', ').replace(/ …/g,'').replace(/-? \?$/,'').replace(/-$/,'').replace(/„|“/g,'').trim();
const seen = new Set(); const id = (p, s) => { let k = `${p}-${s}`, n = 2; while (seen.has(k)) k = `${p}-${s}-${n++}`; seen.add(k); return k; };
const cards = [];
const vocab = parse('vocab.txt'); const count = {}; vocab.forEach(v => count[v[0]] = (count[v[0]]||0)+1); const pos = {};
for (const [u, de, en, pl, ex, exEn, ic] of vocab) {
  pos[u] = (pos[u]||0)+1; const half = pos[u] <= Math.ceil(count[u]/2) ? 'a' : 'b';
  let s = spoken(de); if (de === 'welch- ?') s = 'welcher, welche, welches'; if (de === 'dies-') s = 'dieser, diese, dieses'; if (de === 'so … wie') s = 'so wie';
  cards.push({ id: id(`v${u}`, slug(de)), u, d: `v${u}${half}`, t: 'v', de, en, pl: pl||undefined, ex, exEn, ic, a: say(s), ax: say(ex) });
}
for (const [u, front, ans, en, note, sayT] of parse('grammar.txt')) {
  let s = sayT;
  if (!s) { const parts = ans.split(' … '); let i = 0; s = front.replace(/___/g, () => parts.length > 1 ? parts[i++] : ans).replace(/ ?\([^)]*\)/g,'').trim(); }
  cards.push({ id: id(`g${u}`, slug(front + '-' + ans)), u, d: `g${u}`, t: 'g', q: front, ans, en, note, a: say(s) });
}
fs.writeFileSync(`${root}docs/js/cards.js`, 'export const CARDS = [\n' + cards.map(c => JSON.stringify(c)).join(',\n') + '\n];\n');
fs.writeFileSync(`${root}content/audio-texts.json`, JSON.stringify(audio, null, 1));
console.log(cards.length, 'cards,', Object.keys(audio).length, 'audio clips,', Object.values(audio).join('').length, 'characters');
