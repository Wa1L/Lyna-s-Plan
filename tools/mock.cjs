// In-memory copy of the server function, for the browser tests
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const root = path.join(__dirname, '../docs'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const serve = port => http.createServer((q, r) => { const p = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); fs.readFile(p, (e, b) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }), r.end(b))); }).listen(port);
const LY = 'lyna-aaaaa-bbbbb-ccccc-ddddd', WA = 'wail-aaaaa-bbbbb-ccccc-ddddd', S = { doc: {}, rev: 0, notes: [], uploads: 0, bad: 0, texts: [], scores: [], today: '2027-01-04' };
const api = async r => {
  const q = r.request(), code = q.headers()['x-line-code'], role = { [LY]: 'learner', [WA]: 'coach' }[code], H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, out = (b, status = 200) => r.fulfill({ status, headers: H, json: b });
  if (q.method() === 'OPTIONS') return r.fulfill({ status: 200, headers: H }); if (q.headers()['x-line-login']) { const { user, pw } = q.postDataJSON(); return pw === 'pw-' + user ? out({ role: user === 'lyna' ? 'learner' : 'coach', code: user === 'lyna' ? LY : WA }) : ++S.bad > 2 ? out({ error: 'wait', mins: 2 }, 429) : out({ error: 'login' }, 401); } if (!role) return out({ error: 'code' }, 401);
  if (/multipart/.test(q.headers()['content-type'])) { S.uploads++; const day = /name="unlock_on"\r\n\r\n(\S+)/.exec(q.postDataBuffer().toString('latin1'))[1]; S.notes.push({ id: 'n' + S.uploads, title: 'Viel Glück!', unlock_on: day, secs: 7, heard: false, url: 'http://localhost:8125/audio/none.mp3' }); return out({ ok: true }); }
  const b = q.postDataJSON();
  if (b.a === 'pull') return out(b.rev === S.rev ? { rev: S.rev, role, tz: 'Europe/Berlin', same: true } : { doc: S.doc, rev: S.rev, tz: S.rev ? 'Europe/Berlin' : null, role });
  if (b.a === 'push') { assert.equal(role, 'learner'); if (b.rev !== S.rev) return out({ error: 'conflict' }, 409); S.doc = b.doc; S.rev++; return out({ rev: S.rev }); }
  if (b.a === 'texts') return out({ texts: S.texts, scores: S.scores });
  if (b.a === 'text-send') { assert.equal(role, 'learner'); const o = S.texts.find(t => t.task === b.task && !t.fixed_at), sent_at = new Date(S.n = (S.n || Date.parse('2027-01-08T18:00:00Z')) + 1000).toISOString(); o ? Object.assign(o, { body: b.body.trim(), sent_at }) : S.texts.push({ id: 't' + S.texts.length, task: b.task, body: b.body.trim(), sent_at, fixed: null, comment: null, points: null, fixed_at: null, seen_at: null }); return out({ ok: true }); }
  if (b.a === 'text-fix') { assert.equal(role, 'coach'); const t = S.texts.find(t => t.id === b.id && t.sent_at === b.sent_at); if (!t) return out({ error: 'changed' }, 409); Object.assign(t, { fixed: b.fixed, comment: b.comment, points: b.points, fixed_at: t.sent_at }); return out({ ok: true }); }
  if (b.a === 'score') { assert.equal(role, 'coach'); S.scores = [{ test: b.test, points: b.points, note: b.note }]; return out({ ok: true }); }
  if (b.a === 'notes') return out(role === 'coach' ? { notes: S.notes, locked: [] } : { notes: S.notes.filter(n => n.unlock_on <= S.today), locked: S.notes.map(n => n.unlock_on).filter(d => d > S.today) }); return out({ ok: true });
};
const join = async (p, U, who) => { await p.goto(`${U}#/anmelden`); await p.check(`[name=who][value=${who}]`, { force: true }); await p.fill('[name=pw]', 'pw-' + who); await p.click('.login .btn'); await p.waitForFunction(() => !document.querySelector('.login') && !location.hash.includes('anmelden') && document.querySelector('#main')?.children.length); await p.waitForTimeout(300); };
module.exports = { serve, api, S, join };
