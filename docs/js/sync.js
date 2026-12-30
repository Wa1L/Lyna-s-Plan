// Talks to the server function. Works only when someone is signed in; the app never depends on it.
import * as db from './store.js';
import { lang } from './lang.js';
export const API = 'https://dfcmhvohyhchixsjtteq.supabase.co/functions/v1/line';
export const tz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
export async function call(a, body = {}, code = db.conn?.code) {
  const form = body instanceof FormData, c = new AbortController(), t = setTimeout(() => c.abort(), form ? 60000 : 20000);
  try {
    const r = await fetch(API, { method: 'POST', signal: c.signal, headers: { ...(a === 'login' ? { 'x-line-login': '1' } : { 'x-line-code': code }), ...(form ? {} : { 'content-type': 'application/json' }) }, body: form ? body : JSON.stringify({ a, tz: tz(), ...body }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || r.status), { status: r.status, mins: j.mins }); return j;
  } finally { clearTimeout(t); }
}
export const live = () => !!db.conn && !db.isPreview;
export const status = { at: 0, error: null, learnerTz: db.conn?.tz || null, updated: null };
let busy = null, again = false, timer; const heard = []; export const onSync = f => heard.push(f);
async function run() {
  for (let i = 0; i < 5; i++) {
    const p = await call('pull', { rev: db.conn.rev ?? -1 }); status.learnerTz = p.tz; if (p.tz && p.tz !== db.conn.tz) db.setConn({ ...db.conn, tz: p.tz }); status.updated = p.updated_at; let news = false;
    if (!p.same) { if (p.doc?.v === 1) { db.absorb(p.doc); news = true; } db.setConn({ ...db.conn, rev: p.rev }); }
    if (db.coach || !db.conn.dirty) return news;
    const v = db.version();
    try { const r = await call('push', { rev: p.rev, doc: { ...db.state, sum: db.summary() } }); db.setConn({ ...db.conn, rev: r.rev, dirty: db.version() !== v }); if (!db.conn.dirty) return news; } catch (e) { if (e.status !== 409) throw e; }
  }
}
export function sync() {
  if (!live()) return Promise.resolve();
  if (busy) { again = true; return busy; }
  busy = run().then(news => { status.at = Date.now(); status.error = null; heard.forEach(f => f(news)); }, e => { status.error = e.status === 401 ? 'code' : 'offline'; heard.forEach(f => f(false)); }).finally(() => { busy = null; if (again) { again = false; sync(); } });
  return busy;
}
export async function signIn(user, pw) { const { role, code } = await call('login', { user, pw }); db.setConn({ code, role, rev: -1, dirty: role === 'learner' }); return role; }
export async function signOut() { await pushOff().catch(() => {}); await call('logout').catch(() => {}); db.setConn(null); db.setGuest(false); }
db.onChange(() => { if (!live() || db.coach) return; if (!db.conn.dirty) db.setConn({ ...db.conn, dirty: true }); clearTimeout(timer); timer = setTimeout(sync, 8000); });
if (live()) { addEventListener('online', sync); document.addEventListener('visibilitychange', sync); setInterval(() => document.visibilityState === 'visible' && sync(), 120000); }

/* Voice notes */
let noteCache = null;
export async function notes(force) { if (!live()) return { notes: [], locked: [] }; if (!noteCache || force || Date.now() - noteCache.t > 3e5) noteCache = { t: Date.now(), v: await call('notes') }; return noteCache.v; }

/* Push reminders */
export const canPush = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export async function pushState() { if (!canPush()) return 'no'; if (Notification.permission === 'denied') return 'denied'; const r = await navigator.serviceWorker.getRegistration(); return (await r?.pushManager.getSubscription()) ? 'on' : 'off'; }
// The worker reads the language of the reminders from its own address.
const SW = lang === 'fr' ? 'sw.js?l=fr' : 'sw.js';
if (live() && canPush()) navigator.serviceWorker.getRegistration().then(r => { const w = r?.active || r?.waiting || r?.installing; if (w && w.scriptURL !== new URL(SW, location.href).href) navigator.serviceWorker.register(SW); }).catch(() => {});
export async function pushOn() {
  if (await Notification.requestPermission() !== 'granted') throw new Error('denied');
  await navigator.serviceWorker.register(SW); const reg = await navigator.serviceWorker.ready, { key } = await call('push-key');
  const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
  try { await call('sub', { sub: sub.toJSON() }); } catch (e) { await sub.unsubscribe(); throw e; }
}
export async function pushOff() { const s = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription(); if (s) { await call('unsub', { endpoint: s.endpoint }).catch(() => {}); await s.unsubscribe(); } }
export const calUrl = (kind, zone = tz()) => `${API}?cal=${kind}&tz=${encodeURIComponent(zone)}`;
