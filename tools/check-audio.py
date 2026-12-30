#!/usr/bin/env python3
"""Lists clips whose length does not fit their text (cut off or rambling)."""
import concurrent.futures as cf, json, pathlib, statistics as st, subprocess
R = pathlib.Path(__file__).resolve().parent.parent; T = json.loads((R / "content/audio-texts.json").read_text())
def d(h): return h, float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(R / f"docs/audio/{h}.mp3")], capture_output=True, text=True).stdout)
with cf.ThreadPoolExecutor(8) as x: D = dict(x.map(d, T))
import re
size = lambda t: sum(3 if c in ",.?!–" else 1 for c in t.replace("9", "neun").replace("17", "siebzehn").replace("200", "zweihundert"))
n = len(T); xs = [size(t) for t in T.values()]; ys = [D[h] for h in T]; mx, my = st.mean(xs), st.mean(ys)
b = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs); a = my - b * mx
print(f"{n} clips, {sum(ys)/60:.1f} min, about {a:.2f}s + {b:.3f}s per letter"); bad = []
for h, t in T.items():
    r = D[h] / (a + b * size(t))
    if r > 1.55 or r < 0.6: bad.append(h); print(f"{r:.2f}x {D[h]:.2f}s {t}  [{h}]")
print(",".join(bad))
