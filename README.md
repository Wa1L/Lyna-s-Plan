# Linie A1: Lynas Deutschplan

One month of German A1 (31 December 2026 to 30 January 2027) built around two books: *Deutsch A1 – Mein Kursbuch* (Wail) and *Das Leben A1* (Cornelsen). The app only refers to page and track numbers of the books, it does not contain them.

- `docs/` is the website (plain HTML, CSS and JS, served by Vercel from the main branch at https://lyna-s-plan-docs.vercel.app, no build step)
- `content/vocab.txt`, `content/grammar.txt` are the flashcards. After editing run `node tools/build-cards.mjs`
- Two versions: German with English help, and French. The French texts are `docs/js/fr.js` (interface, plan, units, videos, tests) and `content/fr-cards.txt` (cards; after editing run `node tools/build-fr.mjs`). `docs/js/lang.js` puts them in place. `node tools/test.mjs` reports plan or card texts without French
- `docs/js/plan.js` is the daily plan, `docs/js/units.js` the Einheiten, `docs/js/videos.js` the daily videos
- `tools/make-audio.py` pre-records the clips with Fish Audio (needs `FISH_API_KEY` in the environment, never commit it)
- `node tools/test.mjs` checks the plan and simulates the whole month
- Preview any day by adding `?date=2027-01-06` to the address

Scheduling uses FSRS-7 through [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) 6 (MIT). Fonts: Barlow (OFL). Progress is stored in the browser only.

## Shared progress, voice notes and reminders

Optional: without signing in the app works on its own in one browser.

- `supabase/functions/line/` is one server function: progress sync, voice notes that unlock by date, push reminders and calendar feeds. `supabase/schema.sql` is the database. The tables cannot be reached with the public API key.
- There are two accounts, Lyna (learner) and Wail (coach: read-only progress, plus voice notes and corrections). Passwords are stored as bcrypt hashes in the database, and after five wrong tries sign-in is blocked for 1 minute, then longer, up to an hour. How to set a password is at the top of `supabase/schema.sql`. Never commit a password.
- Two devices are merged card by card and tick by tick (`docs/js/merge.js`).
- After editing `docs/js/plan.js`, run `node tools/build-schedule.mjs`. Reminders and calendars read `docs/schedule.json` from the live site.
- `docs/js/exam.js` holds the writing tasks and the three mini-tests. After changing a listening text run `node tools/build-cards.mjs`, then `tools/make-audio.py`.
- Tests: `node tools/test.mjs`, `node tools/e2e.cjs`, `node tools/e2e-two.cjs`, `node tools/e2e-new.cjs`, `node tools/e2e-fr.cjs`.
