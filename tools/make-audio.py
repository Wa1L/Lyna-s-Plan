#!/usr/bin/env python3
"""Pre-records every German clip with Fish Audio -> docs/audio/<hash>.mp3. Resumable: existing files are kept.

  FISH_API_KEY=... python3 tools/make-audio.py [--limit N] [--only hash,hash]

The key is only read from the environment and never written anywhere.
Needs ffmpeg (trims silence, evens out loudness).
"""
import argparse, concurrent.futures as cf, json, os, pathlib, subprocess, sys, time, urllib.error, urllib.request
VOICE = "90042f762dbf49baa2e7776d011eee6b"
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "docs/audio"
ap = argparse.ArgumentParser(); ap.add_argument("--limit", type=int); ap.add_argument("--only", default=""); ap.add_argument("--model", default="s2.1-pro-free"); ap.add_argument("--jobs", type=int, default=4)
a = ap.parse_args()
texts = json.loads((ROOT / "content/audio-texts.json").read_text())
only = set(filter(None, a.only.split(",")))
todo = [(h, t) for h, t in texts.items() if (h in only) or (not only and not (OUT / f"{h}.mp3").exists())][: a.limit]
KEY = os.environ.get("FISH_API_KEY", "set-by-proxy")

def make(item):
    h, text = item
    if text[-1] not in ".!?": text += "."
    body = json.dumps({"text": text, "reference_id": VOICE, "format": "mp3", "mp3_bitrate": 128, "normalize": True, "latency": "normal", "temperature": 0.5, "top_p": 0.7}).encode()
    for n in range(5):
        try:
            req = urllib.request.Request("https://api.fish.audio/v1/tts", body, {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json", "model": a.model})
            raw = urllib.request.urlopen(req, timeout=60).read(); break
        except urllib.error.HTTPError as e:
            if e.code in (401, 402, 403, 404, 422): return h, f"HTTP {e.code}: {e.read()[:200]!r}"
            time.sleep(2 ** n)
        except Exception: time.sleep(2 ** n)
    else: return h, "gave up after 5 tries"
    trim = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-1.5"
    tmp = OUT / f".{h}.mp3"
    p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "pipe:0", "-af", trim, "-ar", "44100", "-ac", "1", "-b:a", "64k", str(tmp)], input=raw, capture_output=True)
    if p.returncode or tmp.stat().st_size < 1500: tmp.unlink(missing_ok=True); return h, "bad audio " + p.stderr.decode()[:120]
    tmp.rename(OUT / f"{h}.mp3"); return h, None

bad = 0
with cf.ThreadPoolExecutor(a.jobs) as ex:
    for i, (h, err) in enumerate(ex.map(make, todo), 1):
        if err: bad += 1; print(texts[h], "->", err)
        if err and err.startswith(("HTTP 401", "HTTP 402", "HTTP 403")) and bad >= 3: ex.shutdown(cancel_futures=True); break
        if i % 100 == 0: print(i, "/", len(todo), flush=True)
for f in OUT.glob("*.mp3"):
    if f.stem not in texts: print("unused clip:", f.name)
have = sorted(h for h in texts if (OUT / f"{h}.mp3").exists())
(OUT / "index.json").write_text(json.dumps(have, separators=(",", ":")))
print(f"{len(have)}/{len(texts)} clips ready, {bad} failed"); sys.exit(bool(bad))
