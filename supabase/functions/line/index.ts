import { createClient } from 'jsr:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';
import { calendar, goodTz, localNow, reminder } from './lib.ts';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const SITE = 'https://lyna-s-plan-docs.vercel.app/';
// The plan comes from the website itself, so editing plan.js is enough.
let plan: any[] = [], planAt = 0;
async function days() {
  if (Date.now() - planAt > 36e5) { const r = await fetch(`${SITE}schedule.json`); if (r.ok) { plan = await r.json(); planAt = Date.now(); } else if (!plan.length) throw new Error('no schedule'); }
  return plan;
}
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type,x-line-code,x-line-login', 'access-control-allow-methods': 'POST,GET,OPTIONS', 'access-control-max-age': '86400' };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, 'content-type': 'application/json', 'cache-control': 'no-store' } });
const ok = <T>(r: { data: T; error: any }): T => { if (r.error) throw new Error(r.error.message); return r.data; };
const sha = async (s: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const conf = async (k: string) => (ok(await db.from('config').select('v').eq('k', k).maybeSingle()) as any)?.v as string | undefined;
const AUDIO: Record<string, string> = { 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/aac': 'aac', 'audio/webm': 'webm', 'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav' };
// Only real browser push services, so a stored address can never point anywhere else.
const pushHost = (u: string) => { try { const { protocol, hostname: h } = new URL(u); return protocol === 'https:' && (h === 'fcm.googleapis.com' || /\.(push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/.test(h)); } catch { return false; } };

async function vapid() {
  // Created once, on first use. The private half never leaves the locked table.
  if (!(await conf('vapid'))) await db.from('config').upsert({ k: 'vapid', v: JSON.stringify(webpush.generateVAPIDKeys()) }, { onConflict: 'k', ignoreDuplicates: true });
  return JSON.parse((await conf('vapid'))!);
}
async function send(d: any, msg: unknown, ttl = 3600) {
  if (!pushHost(d.endpoint)) return 400;
  const v = await vapid();
  const r = webpush.generateRequestDetails({ endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } }, JSON.stringify(msg), { TTL: ttl, urgency: 'high', vapidDetails: { subject: SITE, publicKey: v.publicKey, privateKey: v.privateKey } });
  const { 'Content-Length': _, ...headers } = r.headers as Record<string, string>;
  const res = await fetch(r.endpoint, { method: 'POST', headers, body: r.body as any, redirect: 'manual' });
  await res.body?.cancel(); if (res.status === 404 || res.status === 410) await db.from('devices').delete().eq('endpoint', d.endpoint);
  return res.status;
}

const tell = async (role: string, msg: unknown) => { try { for (const d of ok(await db.from('devices').select('*').eq('role', role)) as any[]) await send(d, msg).catch(() => 0); } catch (e) { console.error(e); } };
const str = (v: unknown, n: number) => typeof v === 'string' ? v.trim().slice(0, n) : '';
const pts = (v: unknown, max: number) => typeof v === 'number' && v >= 0 && v <= max ? Math.round(v * 2) / 2 : null;

async function tick() {
  const devs = ok(await db.from('devices').select('*')) as any[]; if (!devs.length) return { sent: 0 };
  const DAYS = await days(); const p = ok(await db.from('progress').select('doc,rev,tz,updated_at').eq('id', 1).single()) as any, now = new Date(); let sent = 0;
  // A streak from an old sync may be out of date, so leave it out.
  const sum = p.doc?.sum ? { ...p.doc.sum, streak: +now - Date.parse(p.updated_at) < 1296e5 ? p.doc.sum.streak : 0 } : null;
  for (const d of devs) {
    const t = localNow(now, d.role === 'coach' && p.rev ? p.tz : d.tz); // lessons run on Lyna's clock
    if (d.last_sent === t.date) continue;
    if (!reminder(DAYS, d.role, t)) continue;
    const note = d.role === 'learner' && (ok(await db.from('notes').select('id').eq('unlock_on', t.date).is('heard_at', null)) as any[]).length > 0;
    const msg = reminder(DAYS, d.role, t, p.doc?.done?.[t.date] ?? [], note, sum); if (!msg) continue;
    // Claim the day first, so two overlapping runs can never send twice.
    const claim = ok(await db.from('devices').update({ last_sent: t.date }).eq('endpoint', d.endpoint).or(`last_sent.is.null,last_sent.neq.${t.date}`).select('endpoint')) as any[];
    if (!claim.length) continue;
    const s = await send(d, msg).catch(() => 599);
    if (s >= 200 && s < 300) sent++; else if (s >= 429) await db.from('devices').update({ last_sent: null }).eq('endpoint', d.endpoint);
  }
  return { sent };
}

const signed = async (n: any) => ({ id: n.id, title: n.title, unlock_on: n.unlock_on, secs: n.secs, heard: !!n.heard_at, url: ok(await db.storage.from('notes').createSignedUrl(n.path, 6 * 3600)).signedUrl });
const learnerTz = async () => (ok(await db.from('progress').select('tz').eq('id', 1).single()) as any).tz as string;

Deno.serve(async req => {
  try {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    if (req.method === 'GET') {
      const kind = url.searchParams.get('cal'); if (kind !== 'lessons' && kind !== 'study') return json({ error: 'not found' }, 404);
      return new Response(calendar(await days(), kind, goodTz(url.searchParams.get('tz')) ?? 'UTC', SITE), { headers: { ...CORS, 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `inline; filename="linie-a1-${kind}.ics"` } });
    }
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    if (req.headers.get('x-cron')) return req.headers.get('x-cron') === await conf('cron_secret') ? json(await tick()) : json({ error: 'no' }, 403);

    if (+(req.headers.get('content-length') ?? 0) > 6_500_000) return json({ error: 'too big' }, 413);
    if (req.headers.get('x-line-login')) {
      // The database checks the password and slows down after five wrong tries.
      const b = await req.json(), token = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
      const r = ok(await db.rpc('sign_in', { p_name: str(b.user, 20).toLowerCase(), p_pw: typeof b.pw === 'string' ? b.pw.slice(0, 72) : '', p_token_hash: await sha(token) })) as any;
      return r.error ? json(r, r.error === 'wait' ? 429 : 401) : json({ role: r.role, code: token });
    }

    const code = (req.headers.get('x-line-code') ?? '').trim().toLowerCase(); if (code.length < 20 || code.length > 60) return json({ error: 'code' }, 401);
    const role = (ok(await db.from('access').select('role').eq('code_hash', await sha(code)).maybeSingle()) as any)?.role; if (!role) return json({ error: 'code' }, 401);

    if ((req.headers.get('content-type') ?? '').startsWith('multipart/form-data')) {
      if (role !== 'coach') return json({ error: 'role' }, 403);
      const f = await req.formData(), file = f.get('file'), title = String(f.get('title') ?? '').trim().slice(0, 120), day = String(f.get('unlock_on') ?? ''), secs = Math.max(0, Math.min(3600, Math.round(+(f.get('secs') ?? 0)) || 0));
      if (!(file instanceof File) || !file.size || file.size > 6_000_000) return json({ error: 'file' }, 400);
      const mime = file.type.split(';')[0].toLowerCase(); if (!AUDIO[mime]) return json({ error: 'type' }, 415);
      if (!title || !/^\d{4}-\d\d-\d\d$/.test(day) || isNaN(Date.parse(day))) return json({ error: 'fields' }, 400);
      const path = `${crypto.randomUUID()}.${AUDIO[mime]}`;
      ok(await db.storage.from('notes').upload(path, file, { contentType: mime }));
      const ins = await db.from('notes').insert({ title, unlock_on: day, path, mime, secs }); if (ins.error) { await db.storage.from('notes').remove([path]); throw new Error(ins.error.message); }
      return json({ ok: true });
    }

    const b = await req.json(), tz = goodTz(b.tz);
    switch (b.a) {
      case 'logout': await db.from('access').delete().eq('code_hash', await sha(code)); return json({ ok: true });
      case 'pull': {
        const p = ok(await db.from('progress').select('rev,tz,updated_at').eq('id', 1).single()) as any;
        if (!p.rev) p.tz = null; // Lyna has not connected yet
        if (b.rev === p.rev) return json({ ...p, role, same: true });
        return json({ ...(ok(await db.from('progress').select('doc,rev,updated_at').eq('id', 1).single()) as any), tz: p.tz, role });
      }
      case 'push': {
        if (role !== 'learner') return json({ error: 'role' }, 403);
        if (!b.doc || typeof b.doc !== 'object' || b.doc.v !== 1 || !Number.isInteger(b.rev)) return json({ error: 'doc' }, 400);
        const r = ok(await db.from('progress').update({ doc: b.doc, rev: b.rev + 1, updated_at: new Date().toISOString(), ...(tz ? { tz } : {}) }).eq('id', 1).eq('rev', b.rev).select('rev')) as any[];
        return r.length ? json({ rev: r[0].rev }) : json({ error: 'conflict' }, 409);
      }
      case 'notes': {
        const all = ok(await db.from('notes').select('*').order('unlock_on')) as any[];
        if (role === 'coach') return json({ notes: await Promise.all(all.map(signed)), locked: [] });
        const today = localNow(new Date(), await learnerTz()).date;
        return json({ notes: await Promise.all(all.filter(n => n.unlock_on <= today).map(signed)), locked: all.filter(n => n.unlock_on > today).map(n => n.unlock_on) });
      }
      case 'note-heard': if (role === 'learner') await db.from('notes').update({ heard_at: new Date().toISOString() }).eq('id', b.id).is('heard_at', null).lte('unlock_on', localNow(new Date(), await learnerTz()).date); return json({ ok: true });
      case 'note-del': {
        if (role !== 'coach') return json({ error: 'role' }, 403);
        const n = ok(await db.from('notes').delete().eq('id', b.id).select('path')) as any[]; if (n.length) await db.storage.from('notes').remove(n.map(x => x.path)); return json({ ok: true });
      }
      case 'texts': return json({ texts: ok(await db.from('texts').select('*').order('sent_at', { ascending: false }).limit(200)), scores: ok(await db.from('scores').select('*')) });
      case 'text-send': {
        if (role !== 'learner') return json({ error: 'role' }, 403);
        const task = str(b.task, 20), body = str(b.body, 3000), title = str(b.title, 80); if (!/^[a-z0-9]+$/.test(task) || !body) return json({ error: 'fields' }, 400);
        // Sending again before the correction replaces the waiting text.
        const up = ok(await db.from('texts').update({ body, sent_at: new Date().toISOString() }).eq('task', task).is('fixed_at', null).select('id')) as any[];
        if (!up.length) ok(await db.from('texts').insert({ task, body }));
        await tell('coach', { title: 'Lyna sent you a text', body: `${title || 'A new text'} is ready to correct.`, url: `./#/schreiben/${task}` });
        return json({ ok: true });
      }
      case 'text-fix': {
        if (role !== 'coach') return json({ error: 'role' }, 403);
        const fixed = str(b.fixed, 3000), points = pts(b.points, 10); if (!fixed || points === null) return json({ error: 'fields' }, 400);
        const r = ok(await db.from('texts').update({ fixed, comment: str(b.comment, 1000), points, fixed_at: new Date().toISOString(), seen_at: null }).eq('id', str(b.id, 40)).eq('sent_at', str(b.sent_at, 40)).select('task')) as any[];
        if (!r.length) return json({ error: 'changed' }, 409);
        await tell('learner', { title: 'Wail corrected your text', body: `${str(b.title, 80) || 'Your text'}: ${points} of 10 points.`, url: `./#/schreiben/${r[0].task}` });
        return json({ ok: true });
      }
      case 'text-seen': if (role === 'learner') await db.from('texts').update({ seen_at: new Date().toISOString() }).eq('task', str(b.task, 20)).not('fixed_at', 'is', null).is('seen_at', null); return json({ ok: true });
      case 'score': {
        if (role !== 'coach') return json({ error: 'role' }, 403);
        const points = pts(b.points, 15); if (![1, 2, 3].includes(b.test) || points === null) return json({ error: 'fields' }, 400);
        ok(await db.from('scores').upsert({ test: b.test, points, note: str(b.note, 1000), at: new Date().toISOString() })); return json({ ok: true });
      }
      case 'push-key': return json({ key: (await vapid()).publicKey });
      case 'sub': {
        const s = b.sub; if (!s?.keys?.p256dh || !s?.keys?.auth || !pushHost(s.endpoint) || s.endpoint.length > 1000) return json({ error: 'sub' }, 400);
        const d = { endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth, role, tz: tz ?? 'UTC' }; ok(await db.from('devices').upsert(d));
        const st = await send(d, { title: 'Reminders are on', body: role === 'coach' ? 'You will hear from me 20 minutes before each lesson.' : 'I will call you 5 minutes before each train.', url: './#/' }, 60).catch(() => 599);
        if (st >= 300) { await db.from('devices').delete().eq('endpoint', d.endpoint); return json({ error: 'push', status: st }, 502); }
        return json({ ok: true });
      }
      case 'unsub': await db.from('devices').delete().eq('endpoint', String(b.endpoint)); return json({ ok: true });
    }
    return json({ error: 'action' }, 400);
  } catch (e) { console.error(e); return json({ error: 'server' }, 500); }
});
