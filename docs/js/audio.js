// Plays pre-recorded clips; falls back to the browser's German voice for clips that don't exist yet.
let have = new Set(); const player = new Audio(); let btn = null;
export const ready = fetch('audio/index.json').then(r => r.json()).then(a => { have = new Set(a); }).catch(() => {});
const end = () => { btn?.classList.remove('playing'); btn = null; };
player.addEventListener('ended', end); player.addEventListener('error', end);
export const recorded = () => have.size > 0;
export function stop() { player.pause(); window.speechSynthesis?.cancel(); end(); }
export async function play(hash, text, el, slow = false) {
  stop(); btn = el || null; btn?.classList.add('playing');
  if (have.has(hash)) { player.src = `audio/${hash}.mp3`; player.playbackRate = slow ? 0.7 : 1; try { await player.play(); return; } catch (e) { end(); if (e.name === 'NotAllowedError' || e.name === 'AbortError') return; } }
  if (!window.speechSynthesis) return end();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = slow ? 0.6 : 0.9;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('de')); if (v) u.voice = v;
  u.onend = u.onerror = end; speechSynthesis.speak(u);
}
