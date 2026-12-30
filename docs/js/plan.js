import { UNITS } from './units.js';
// Task: [minutes, kind, title, detail]. A string "HH:MM" jumps the clock (weekend blocks).
const R = (m = 15) => [m, 'review', 'Review your due cards', 'Clear what FSRS has ready for today.'];
const N = (m = 15) => [m, 'new', 'Learn today’s new cards', 'Say each word out loud after the audio.'];
const V = [10, 'video', 'Watch Nicos Weg', 'Today’s short episodes. Once for the story, then again with subtitles.'];
const B = (m = 10) => [m, 'break', 'Pause', 'Tea, stretch, no phone.'];
const G = [5, 'game', 'Der, die, das: speed game', 'One minute, your hardest nouns first. Two rounds.'];
const L = (m = 10) => [m, 'dictation', 'Dictation', 'Eight sentences you already know. Listen, then type.'];
const K = [5, 'build', 'Sentence builder', 'Eight mixed-up sentences. Put the words in order.'];
const T = (n, extra) => [30, 'test', `Mini-Test ${n}`, `Hören, Lesen and Schreiben, like in the exam. ${extra}`, `#/test/${n}`];
const S = (id, title, detail, m = 15) => [m, 'write', title, detail, `#/schreiben/${id}`]; // Wail corrects these in the app
const mk = u => UNITS[u].mk, dl = u => UNITS[u].dl[0];
const learn = (u, m = 30, extra = '') => [m, 'learn', `Einheit ${u}: opener and grammar`, `Kursbuch p. ${mk(u).open}–${mk(u).gram.split('–').pop()}. ${extra || 'Read the text aloud, then copy the main table by hand.'}`];
const mag = (u, m = 25) => [m, 'book', 'Das Leben: first pages', `Das Leben p. ${dl(u)}–${dl(u) + 3}. Look at the pictures first, then read.`];
const seq = (u, m = 25) => [m, 'book', 'Das Leben: second part', `Das Leben p. ${dl(u) + 4}–${dl(u) + 5}. Speak the dialogues out loud.`];
const ex = (u, m = 30) => [m, 'listen', 'Exercises with audio', `Kursbuch p. ${mk(u).ex}, tracks ${UNITS[u].tracks}.`];
const ub = (u, m = 35) => [m, 'book', 'Das Leben: Übungen', `Das Leben p. ${dl(u) + 6}–${dl(u) + 10}. Choose the exercises that feel hardest.`];
const hw = (u, m = 25) => [m, 'write', 'Homework', `Kursbuch p. ${mk(u).hw}, with the Selbstcheck. Check with the Lösungen from p. 157.`];
const fit = (u, m = 10) => [m, 'write', `Fit für Einheit ${u + 1}?`, `Das Leben p. ${dl(u) + 11}. Tick what you can already do.`];
const W = (m, title, detail) => [m, 'wail', title, detail];

const D = (date, units, title, tag, cards, tasks, wail = null) => ({ date, units, title, tag, cards, tasks, wail });

export const DAYS = [
  D('2026-12-31', [0], 'Hallo, Deutsch!', 'A short first evening, done before the fireworks.', ['v0a', 'g0'], ['19:00',
    [25, 'learn', 'Start: opener and grammar', 'Kursbuch p. 4–6. Greetings, the alphabet and W-questions.'],
    [20, 'listen', 'Alphabet and first exercises', 'Kursbuch p. 6–8, tracks 1.04, 1.06, 1.10. Spell your own name aloud.'],
    B(), V, S('ich', 'Das bin ich!', 'Write four sentences about yourself and send them to Wail. Kursbuch p. 10, H4 helps.'), N(20)]),
  D('2027-01-01', [0, 1], 'Frohes neues Jahr!', 'Finish the Start unit and meet the Sommerkurs people.', ['v0b', 'v1a'], ['19:00', R(10),
    [20, 'book', 'Das Leben: Willkommen!', 'Das Leben p. 10–15. Name everything in the classroom picture.'],
    [15, 'write', 'Homework: Start', 'Kursbuch p. 9 (H1–H3) and the drill on p. 12.'],
    learn(1, 30), B(), V, N(20)]),
  D('2027-01-02', [], 'Frei!', 'Day off. No German today, really.', [], []),
  D('2027-01-03', [1, 2], 'Menschen und Zahlen', 'First full day: finish Einheit 1, then all of Einheit 2.', ['v1b', 'g1', 'v2a'], ['10:00', R(15), mag(1, 25), ex(1, 30), B(15), hw(1, 30),
    '14:00', G, K, learn(2, 35, 'Count out loud to 100 while you make coffee.'), mag(2, 25), B(15), ex(2, 30), V,
    '18:00', [15, 'write', 'Homework: Einheit 2', `Kursbuch p. ${mk(2).hw}. Colour the nouns blue, red and green.`], N(30)]),
  D('2027-01-04', [3], 'Im Café mit Wail', 'First lesson on a call: order, pay, meet up.', ['v2b', 'g2'], ['19:00', R(15),
    W(75, 'Call with Wail: Einheit 3', 'Video call. Kursbuch p. 29–32. Tracks 1.40, 1.47, 1.50.'), B(), V, N(20)],
    { why: 'Einheit 3 is the first real conversation. Ordering only sticks when someone answers you.', steps: [['10 min', 'Warm-up: introduce yourselves, then count euros from 1 to 50'], ['15 min', 'ein/eine and der/die/das, p. 30. Each of you holds things up to the camera: Das ist ein … Der … ist …'], ['10 min', 'sein and haben as a quick verb ping-pong'], ['25 min', 'Café role play, p. 30–32. Wail sends a photo of a menu in the chat. Lyna orders, Wail is the waiter, then swap'], ['15 min', 'Wail plays track 1.47 with his screen and sound shared. Then set the homework, p. 33–34']], bring: 'Headphones, the Kursbuch, a drink, and five things from your room. Wail: a photo of a café menu' }),
  D('2027-01-05', [3], 'Zahlen, bitte!', 'Make yesterday’s lesson yours.', ['v3a', 'v3b'], ['19:00', R(20), [20, 'book', 'Das Leben: Arbeiten im Café', 'Das Leben p. 40–45. Read Frieda and Lorenzo’s dialogues aloud.'], ub(3, 25), B(), hw(3, 25), V, N(25)]),
  D('2027-01-06', [4], 'Lecker mit Wail', 'Second call: food and the accusative.', ['g3', 'v4a'], ['19:00', R(15),
    W(75, 'Call with Wail: Einheit 4', 'Video call. Kursbuch p. 37–40. Tracks 1.58, 1.60.'), B(), V, N(25)],
    { why: 'The accusative is the biggest grammar step of A1. Everything after Einheit 4 uses it.', steps: [['10 min', 'Check the Einheit 3 homework, p. 33–34. Lyna sends photos of the pages before the call'], ['20 min', 'Accusative, p. 38. Only der changes. Wail types a noun in the chat, Lyna says: Ich nehme den … / einen …'], ['10 min', 'nicht or kein? Wail says a sentence, Lyna says no to it'], ['20 min', 'Restaurant role play with an online menu on the shared screen: starter, main, dessert, and one complaint'], ['15 min', 'Ich mag / Ich möchte: compare favourite foods, then set the homework, p. 41–42']], bring: 'Headphones and the Kursbuch. Wail: the website of a German restaurant with its menu' }),
  D('2027-01-07', [4], 'Den, einen, keinen', 'Drill the accusative until it feels normal.', ['v4b', 'g4'], ['19:00', R(20), [20, 'book', 'Das Leben: Lecker essen!', 'Das Leben p. 52–57. Compare the dishes with food at home.'], ub(4, 30), B(), hw(4, 25), V, N(20)]),
  D('2027-01-08', [0, 1, 2, 3, 4], 'Plateau 1', 'Easy Friday with the first mini-test. No new cards.', [], ['19:00', R(25),
    [35, 'book', 'Plateau 1: Nicos Weg and games', 'Das Leben p. 64–69. The videos and word games are for fun.'], B(), L(), G, V,
    T(1, 'Start to Einheit 4.')]),
  D('2027-01-09', [5], 'Hast du Zeit?', 'A full day about time, so take your time.', ['v5a', 'v5b'], ['10:00', R(20), learn(5, 40, 'Say your own day with separable verbs.'), B(15), mag(5, 25), seq(5, 20),
    '14:00', G, K, ex(5, 40), B(15), ub(5, 35), V, '18:00', hw(5, 25), N(25)]),
  D('2027-01-10', [6], 'Meine Stadt', 'Take the U-Bahn through a whole Einheit.', ['g5', 'v6a', 'v6b'], ['10:00', R(20), learn(6, 40, 'Draw a small map and describe the way from your home to a café.'), B(15), mag(6, 25), seq(6, 20),
    '14:00', G, K, ex(6, 40), B(15), ub(6, 35), V, '18:00', hw(6, 25), S('termin', 'Eine Einladung', 'An e-mail of about 30 words. Invite a friend to your city.'), N(30)]),
  D('2027-01-11', [7], 'Der neue Job mit Wail', 'A call about the dative, made simple.', ['g6', 'v7a'], ['19:00', R(20),
    W(65, 'Call with Wail: Einheit 7', 'Video call. Kursbuch p. 63–66. Tracks 2.27, 2.29, 2.30.'), B(), S('zimmer', 'Mein Zimmer', 'Ten short sentences: where is what in your room?', 10), V, N(20)],
    { why: 'First contact with the dative. Moving real objects around on camera explains it faster than any table.', steps: [['10 min', 'Mini-Test 1, speaking part. Wail enters the points in the app'], ['5 min', 'Warm-up: Wie komme ich zu …?'], ['20 min', 'Wo? + dative, p. 64. Lyna hides a pen off camera, Wail guesses: Ist er auf dem Tisch? Unter dem Buch? Then swap'], ['10 min', 'Floors and ordinal numbers with the building on p. 65, track 2.27 over shared sound'], ['20 min', 'First day at work: greet the boss with Sie and a colleague with du']], bring: 'Headphones, a pen to hide and five small objects on your desk' }),
  D('2027-01-12', [7], 'Im Büro', 'Finish Einheit 7.', ['v7b', 'g7'], ['19:00', R(20), [20, 'book', 'Das Leben: Der neue Job', 'Das Leben p. 94–99.'], ub(7, 25), B(), hw(7, 25), V, N(20)]),
  D('2027-01-13', [8], 'Was kannst du?', 'Hobbies and your first modal verb.', ['v8a'], ['19:00', R(20), learn(8, 30, 'Write five things you can do and two you can’t.'), mag(8, 25), B(), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 73, track 2.38.'], V, N(15)]),
  D('2027-01-14', [8], 'War und hatte', 'Talk about yesterday for the first time.', ['v8b', 'g8'], ['19:00', R(20), [25, 'listen', 'Exercises with audio', 'Kursbuch p. 74, track 2.39.'], ub(8, 25), B(), hw(8, 25), V, N(20)]),
  D('2027-01-15', [5, 6, 7, 8], 'Plateau 2', 'Halfway! Mini-test, but no new cards.', [], ['19:00', R(30),
    [35, 'book', 'Plateau 2: Nicos Weg and games', 'Das Leben p. 118–123.'], B(), L(), G, V,
    T(2, 'Einheit 5 to 8.')]),
  D('2027-01-16', [9], 'Zuhause', 'Learn it by walking through your own home.', ['v9a', 'v9b'], ['10:00', R(25), learn(9, 40, 'Stick notes with article and noun on your furniture.'), B(15), mag(9, 25), seq(9, 20),
    '14:00', G, K, ex(9, 40), B(15), ub(9, 35), V, '18:00', hw(9, 25), N(25)]),
  D('2027-01-17', [10], 'Familie und Perfekt mit Wail', 'Lesson together: finally talk about the past.', ['g9', 'v10a', 'v10b'], ['10:00', R(25), [15, 'learn', 'Family words first', 'Kursbuch p. 88–89. Draw your own family tree.'], B(),
    W(85, 'Lesson with Wail: Einheit 10', 'In person. Kursbuch p. 89–92. Tracks 3.10, 3.16, 3.17.'),
    '14:30', G, K, [40, 'book', 'Das Leben: Familie Schumann', 'Das Leben p. 136–141.'], B(15), ub(10, 30), V, '18:00', hw(10, 25), N(30)],
    { why: 'The Perfekt is how Germans talk about yesterday. It needs a lot of speaking and quick correction.', steps: [['10 min', 'Mini-Test 2, speaking part. Wail enters the points in the app'], ['15 min', 'Lyna presents the family tree: Das ist mein … Er ist …'], ['20 min', 'Perfekt with haben, p. 90. Regular ge-…-t first, then the ten most useful irregular ones'], ['15 min', 'Two truths and a lie: Gestern habe ich …'], ['15 min', 'meinen Bruder, meine Schwester: who do you visit, call, love?'], ['10 min', 'Listen to track 3.16 and set the homework, p. 93–94']], bring: 'A few family photos' }),
  D('2027-01-18', [11], 'Viel Arbeit', 'Jobs and workplaces.', ['g10', 'v11a'], ['19:00', R(25), learn(11, 30, 'Write down the jobs of five people you know.'), mag(11, 20), B(), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 99, tracks 3.18, 3.23.'], V, N(15)]),
  D('2027-01-19', [11], 'Was hast du gemacht?', 'More Perfekt: angerufen, bezahlt, studiert.', ['v11b', 'g11'], ['19:00', R(25), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 100, track 3.26.'], ub(11, 25), B(), hw(11, 25), V, N(15)]),
  D('2027-01-20', [12], 'Auf dem Markt', 'Quantities, shopping and müssen.', ['v12a'], ['19:00', R(25), learn(12, 30, 'Write your real shopping list in German.'), mag(12, 25), B(), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 107–108, tracks 3.27, 3.29, 3.30.'], V, N(15)]),
  D('2027-01-21', [12], 'Zuerst, dann, danach', 'Explain a recipe step by step.', ['v12b', 'g12'], ['19:00', R(25), [15, 'listen', 'Exercises with audio', 'Kursbuch p. 109, track 3.32.'], ub(12, 25), B(), hw(12, 25), V, N(20)]),
  D('2027-01-22', [9, 10, 11, 12], 'Plateau 3', 'Easy Friday with a mini-test, no new cards.', [], ['19:00', R(30),
    [35, 'book', 'Plateau 3: Nicos Weg and games', 'Das Leben p. 172–177.'], B(), L(), G, V,
    T(3, 'Einheit 9 to 12.')]),
  D('2027-01-23', [13], 'Fit und gesund', 'Body, doctor and the imperative.', ['v13a', 'v13b'], ['10:00', R(25), learn(13, 40, 'Do the imperatives while you say them: Steh auf! Lauf! Trink Wasser!'), B(15), mag(13, 25), seq(13, 20),
    '14:00', G, K, ex(13, 40), B(15), ub(13, 35), V, '18:00', hw(13, 25), S('krank', 'Ich bin krank', 'An e-mail of about 30 words to your teacher.'), N(25)]),
  D('2027-01-24', [14], 'Voll im Trend mit Wail', 'Lesson together: adjective endings without tears.', ['g13', 'v14a', 'v14b'], ['10:00', R(25), [15, 'learn', 'Clothes and colours first', 'Kursbuch p. 123–124. Describe what you are wearing.'], B(),
    W(85, 'Lesson with Wail: Einheit 14', 'In person. Kursbuch p. 124–126. Tracks 4.09, 4.15.'),
    '14:30', G, K, [40, 'book', 'Das Leben: Voll im Trend', 'Das Leben p. 190–195.'], B(15), ub(14, 30), V, '18:00', hw(14, 25), N(30)],
    { why: 'Adjective endings confuse everyone. One hour with real clothes saves a week of tables.', steps: [['10 min', 'Mini-Test 3, speaking part. Wail enters the points in the app'], ['10 min', 'At the doctor: Wail has a problem, Lyna gives advice with the imperative'], ['20 min', 'ein blauer Rock, eine blaue Hose, ein blaues Hemd, p. 124. Use clothes from the wardrobe'], ['10 min', 'Now with Ich trage einen …: only der changes'], ['25 min', 'Shop role play: size, colour, trying on, too big, too expensive'], ['10 min', 'Compliments: Das steht dir gut! Then set the homework, p. 127–128']], bring: 'Six pieces of clothing in different colours' }),
  D('2027-01-25', [15], 'Wie ist das Wetter?', 'Small talk, months and dates.', ['g14', 'v15a'], ['19:00', R(25), learn(15, 30, 'Say the birthdays of five people with am … -ten.'), mag(15, 20), B(), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 133, tracks 4.19, 4.22.'], V, N(20)]),
  D('2027-01-26', [15], 'Größer, besser, mehr', 'Compare everything.', ['v15b', 'g15'], ['19:00', R(25), [15, 'write', 'Komparativ exercises', 'Kursbuch p. 134.'], ub(15, 25), B(), hw(15, 25), V, N(20)]),
  D('2027-01-27', [16], 'Ab in den Urlaub!', 'The last Einheit starts.', ['v16a'], ['19:00', R(25), learn(16, 30, 'Plan a dream trip with Ich will …'), mag(16, 25), B(), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 141, track 4.25.'], V, N(15)]),
  D('2027-01-28', [16], 'Viele Grüße!', 'Postcards, and the last exercises.', ['v16b', 'g16'], ['19:00', R(25), [20, 'listen', 'Exercises with audio', 'Kursbuch p. 142, tracks 4.26, 4.27.'], ub(16, 25), B(), hw(16, 25), V, N(20)]),
  D('2027-01-29', [13, 14, 15, 16], 'Plateau 4', 'Everything at a glance. Go to bed early.', [], ['19:00', R(30),
    [30, 'learn', 'Grammatik auf einen Blick', 'Kursbuch p. 147–156. Mark the three tables you still need.'], B(),
    [25, 'book', 'Plateau 4', 'Das Leben p. 226–231. Pick the parts you enjoy.'], G, V, S('postkarte', 'Viele Grüße!', 'A holiday postcard of about 30 words.')]),
  D('2027-01-30', [0, 16], 'Endstation: A1!', 'Mock exam in the morning, speaking with Wail in the afternoon.', [], ['10:00', R(20),
    [20, 'test', 'Modelltest: Hören', 'Das Leben p. 232–233. No pauses, two listens as in the exam.'], [25, 'test', 'Modelltest: Lesen', 'Das Leben p. 233–236. Set a timer.'], B(15),
    [20, 'test', 'Modelltest: Schreiben', 'Das Leben p. 236. A form and a short text of about 30 words.'], V,
    '14:30', W(60, 'Speaking exam with Wail', 'In person. Das Leben p. 236–237, all three parts.'),
    S('rueckblick', 'Look back', 'Read your four sentences from day one. Write them again, better and longer.', 20)],
    { why: 'The speaking part needs a partner. It is also the best way to see how far a month can take you.', steps: [['15 min', 'Teil 1: Sich vorstellen. Name, age, country, home, languages, job, free time'], ['15 min', 'Teil 2: Ask and answer with the topic cards on p. 237'], ['15 min', 'Teil 3: Make a request for each picture and react to it'], ['15 min', 'Correct Schreiben together, then celebrate']], bring: 'Something sweet for afterwards' }),
];

// Resolve clock times
for (const d of DAYS) {
  let t = 0; const out = [];
  for (const x of d.tasks) {
    if (typeof x === 'string') { const [h, m] = x.split(':'); t = h * 60 + +m; continue; }
    const [min, kind, title, detail, link] = x;
    out.push({ i: out.length, min, kind, title, detail, link, at: `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` });
    t += min;
  }
  d.items = out; d.end = `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  d.minutes = out.filter(x => x.kind !== 'break').reduce((a, x) => a + x.min, 0);
  d.off = !out.length;
  const wd = new Date(d.date + 'T12:00').getDay(); d.weekend = wd === 0 || wd === 6;
  if (d.wail) d.wail.online = !d.weekend; // Wail and Lyna meet at weekends and call on weekdays
}
