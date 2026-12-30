# Linie A1: Lynas Deutschplan

One month of German A1 (31 December 2026 to 30 January 2027) built around two books: *Deutsch A1 – Mein Kursbuch* (Wail) and *Das Leben A1* (Cornelsen). The app only refers to page and track numbers of the books, it does not contain them.

- `docs/` is the website (plain HTML, CSS and JS, served by GitHub Pages, no build step)
- `content/vocab.txt`, `content/grammar.txt` are the flashcards. After editing run `node tools/build-cards.mjs`
- `docs/js/plan.js` is the daily plan, `docs/js/units.js` the Einheiten, `docs/js/videos.js` the daily videos
- `tools/make-audio.py` pre-records the clips with Fish Audio (needs `FISH_API_KEY` in the environment, never commit it)
- `node tools/test.mjs` checks the plan and simulates the whole month
- Preview any day by adding `?date=2027-01-06` to the address

Scheduling uses FSRS-7 through [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) 6 (MIT). Fonts: Barlow (OFL). Progress is stored in the browser only.
