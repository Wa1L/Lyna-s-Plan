// Writing tasks and weekly mini-tests. Original texts in the format of the A1 exam (Start Deutsch 1).
// After changing a listening text run: node tools/build-cards.mjs && python3 tools/make-audio.py
const T = (id, from, title, de, points, words, hint, en) => ({ id, from, title, de, points, words, hint, en });
export const TASKS = [
  T('ich', '2026-12-31', 'Das bin ich!', 'Stellen Sie sich vor. Schreiben Sie vier Sätze.', ['Wie heißen Sie?', 'Woher kommen Sie?', 'Wo wohnen Sie?', 'Welche Sprachen sprechen Sie?'], 15, 'Ich heiße … · Ich komme aus … · Ich wohne in … · Ich spreche …', 'Your very first text: four sentences about you.'),
  T('m1', '2027-01-08', 'E-Mail an die Lehrerin', 'Sie sind neu im Deutschkurs. Schreiben Sie eine E-Mail an Ihre Lehrerin, Frau Blum.', ['Wer sind Sie?', 'Woher kommen Sie, und wo wohnen Sie?', 'Was essen und trinken Sie gern?'], 30, 'Liebe Frau Blum, … · Viele Grüße', 'Part of Mini-Test 1.'),
  T('termin', '2027-01-10', 'Eine Einladung', 'Laden Sie einen Freund in Ihre Stadt ein. Schreiben Sie eine E-Mail.', ['Wann soll er kommen?', 'Was machen Sie zusammen?', 'Wie kommt er zu Ihnen (Bus, Bahn, zu Fuß)?'], 30, 'Lieber … · am Samstag um … · Du kannst mit … fahren.', 'Invite a friend to your city.'),
  T('zimmer', '2027-01-11', 'Mein Zimmer', 'Wo ist was in Ihrem Zimmer? Schreiben Sie zehn kurze Sätze.', ['Was steht im Zimmer?', 'Wo ist es? (auf, unter, neben, in, an)', 'Was finden Sie schön?'], 40, 'Das Buch ist auf dem Tisch. · Die Tasche ist unter dem Stuhl.', 'Practise the dative from today’s call.'),
  T('m2', '2027-01-15', 'Eine Antwort an Paul', 'Ihr Freund Paul möchte am Samstag mit Ihnen schwimmen gehen. Antworten Sie ihm.', ['Sie können am Samstag nicht. Warum?', 'Wann haben Sie Zeit?', 'Was möchten Sie zusammen machen?'], 30, 'Lieber Paul, … · Ich kann leider nicht, … · Bis bald!', 'Part of Mini-Test 2.'),
  T('familie', '2027-01-17', 'Meine Familie', 'Schreiben Sie über zwei Personen aus Ihrer Familie.', ['Wer sind die Personen?', 'Was machen sie beruflich oder in der Freizeit?', 'Was haben Sie zusammen gemacht?'], 35, 'Das ist mein … / meine … · Wir haben zusammen …', 'An extra task, whenever you have time.'),
  T('m3', '2027-01-22', 'Mein Wochenende', 'Ihre Freundin Nina fragt: „Wie war dein Wochenende?“ Schreiben Sie ihr eine E-Mail.', ['Was haben Sie gemacht?', 'Wen haben Sie getroffen oder besucht?', 'Was haben Sie gegessen oder gekauft?'], 30, 'Liebe Nina, … · Am Samstag habe ich … · Viele Grüße', 'Part of Mini-Test 3.'),
  T('krank', '2027-01-23', 'Ich bin krank', 'Sie sind krank und können nicht zum Deutschkurs kommen. Schreiben Sie an Ihren Lehrer, Herrn Wolf.', ['Warum schreiben Sie?', 'Was tut Ihnen weh, und was sagt der Arzt?', 'Wann kommen Sie wieder?'], 30, 'Lieber Herr Wolf, … · Der Arzt sagt, ich soll … · Mit freundlichen Grüßen', 'A classic in the exam.'),
  T('postkarte', '2027-01-29', 'Viele Grüße!', 'Sie sind im Urlaub. Schreiben Sie eine Postkarte an eine Freundin oder einen Freund.', ['Wo sind Sie, und wie ist das Wetter?', 'Was haben Sie schon gemacht?', 'Was wollen Sie morgen machen?'], 30, 'Liebe … / Lieber … · Das Wetter ist … · Morgen will ich …', 'Your last exam text before the big day.'),
  T('rueckblick', '2027-01-30', 'Noch einmal: Das bin ich!', 'Lesen Sie Ihren ersten Text. Schreiben Sie ihn neu, besser und länger.', ['Wer sind Sie, und was machen Sie?', 'Was haben Sie in diesem Monat gemacht?', 'Was wollen Sie jetzt machen?'], 50, 'Vor einem Monat … · Jetzt kann ich … · Im Februar will ich …', 'Compare it with day one!'),
];

const q = (part, text, opts, ok, more = {}) => ({ part, text, opts, ok, ...more });
const RF = ['Richtig', 'Falsch'];
const h = (part, say, text, opts, ok) => q(part, text, opts, ok, { say });
const mail = (t, text, ok) => q(1, text, RF, ok, { read: t });
const ads = (text, a, b, ok) => q(2, text, ['a', 'b'], ok, { ads: [a, b] });
const sign = (where, t, text, ok) => q(3, text, RF, ok, { where, read: t });
const M1 = 'Hallo Sofia,\nich bin jetzt in Köln. Mein Deutschkurs ist super! Im Kurs sind zwölf Personen aus acht Ländern. Meine Lehrerin heißt Frau Blum, sie kommt aus Bremen. Ich wohne in der Gartenstraße 15. Und du? Wie geht es dir?\nLiebe Grüße\nAmir';
const M2 = 'Lieber Max,\nam Samstag habe ich Geburtstag! Die Party beginnt um 19 Uhr in meiner Wohnung. Ich wohne jetzt in der Lindenstraße 8, im zweiten Stock. Du kannst mit der U-Bahn kommen, Linie 2. Kannst du bitte deine Gitarre mitbringen?\nBis Samstag!\nDeine Julia';
const M3 = 'Liebe Nina,\nich habe eine neue Wohnung! Sie ist nicht groß, aber sehr schön. Gestern habe ich ein Bett und einen Schrank gekauft. Das Sofa ist von meinem Bruder. Am Samstag muss ich noch die Küche putzen. Kannst du mir helfen?\nViele Grüße\nSamira';

export const TESTS = [
  { id: 1, date: '2027-01-08', units: 'Start bis Einheit 4', task: 'm1',
    hoeren: [
      h(1, 'Hallo, ich bin neu hier. Ich komme aus Polen, aber jetzt wohne ich in Leipzig. Mein Bruder wohnt in Berlin.', 'Wo wohnt die Person jetzt?', ['In Polen', 'In Leipzig', 'In Berlin'], 1),
      h(1, 'So, ein Kaffee und ein Stück Kuchen. Das macht zusammen sechs Euro vierzig, bitte.', 'Was kostet das zusammen?', ['4,60 €', '6,14 €', '6,40 €'], 2),
      h(2, 'Liebe Gäste, unser Café schließt heute um achtzehn Uhr. Morgen sind wir ab neun Uhr wieder für Sie da.', 'Das Café ist morgen geschlossen.', RF, 1),
      h(2, 'Guten Tag, meine Damen und Herren! Heute haben wir Fisch mit Kartoffeln für neun Euro und Salat für fünf Euro.', 'Der Salat kostet fünf Euro.', RF, 0),
      h(3, 'Hallo Lyna, hier ist Alex. Ich habe eine neue Handynummer. Das ist die null, eins, sieben, sechs. Dann vier, zwei, acht, drei. Bis bald!', 'Wie ist die neue Nummer?', ['0176 4283', '0176 2483', '0167 4238'], 0),
      h(3, 'Hallo Lyna, ich bin im Supermarkt. Wir haben noch Brot und Käse, aber wir haben keine Milch und keine Eier. Ich kaufe das jetzt. Tschüss!', 'Was ist noch zu Hause?', ['Brot und Käse', 'Milch und Eier', 'Brot und Milch'], 0)],
    lesen: [mail(M1, 'Im Kurs sind acht Personen.', 1), mail(M1, 'Frau Blum ist die Lehrerin von Amir.', 0),
      ads('Sie möchten am Nachmittag Kaffee trinken und Kuchen essen.', ['www.cafe-beispiel.de', 'Kaffee, Tee und Kuchen. Jeden Tag von 9 bis 18 Uhr.'], ['www.pizza-beispiel.de', 'Pizza, Pasta und Salat. Wir bringen das Essen zu Ihnen nach Hause.'], 0),
      ads('Sie essen kein Fleisch und suchen ein Restaurant.', ['www.grill-beispiel.de', 'Steak, Wurst und Hähnchen. Alles frisch vom Grill!'], ['www.gemuese-beispiel.de', 'Suppen, Salate und Gemüse. 100 % vegetarisch.'], 1),
      sign('An der Tür der Sprachschule', 'Heute kein Unterricht! Frau Blum ist krank.', 'Sie haben heute Deutschkurs.', 1),
      sign('Im Café', 'Wasser 2,00 €\nSaft 3,00 €\nKaffee 2,50 €', 'Ein Saft und ein Wasser kosten zusammen fünf Euro.', 0)],
    form: { title: 'Anmeldung: Deutschkurs', text: 'Ihre Freundin Elena Costa möchte einen Deutschkurs machen. Sie kommt aus Italien. Jetzt wohnt sie in 04109 Leipzig, in der Schillerstraße 7. Ihre Telefonnummer ist 0341 5582. Helfen Sie ihr mit dem Formular.', fields: [['Familienname', ['Costa']], ['Land', ['Italien']], ['Straße, Hausnummer', ['Schillerstraße 7', 'Schillerstr. 7']], ['Postleitzahl', ['04109']], ['Telefonnummer', ['0341 5582']]] },
    speak: [['Teil 1: Sich vorstellen', 'Name, Land, Wohnort, Sprachen, Beruf. Then spell your surname and say your phone number.', 3], ['Teil 2: Fragen und antworten', 'Thema Essen und Trinken: Frühstück, Kaffee, Lieblingsessen, Restaurant. Ask one question per word, then answer Wail’s.', 6], ['Teil 3: Bitten', 'Ask for: ein Glas Wasser, die Rechnung, die Speisekarte. Then react when Wail asks you for something.', 6]] },
  { id: 2, date: '2027-01-15', units: 'Einheit 5 bis 8', task: 'm2',
    hoeren: [
      h(1, 'Oh, es ist schon halb acht. Kein Problem, der Bus kommt erst um Viertel vor acht.', 'Wann kommt der Bus?', ['Um 7:30 Uhr', 'Um 7:45 Uhr', 'Um 8:15 Uhr'], 1),
      h(1, 'Zum Museum? Gehen Sie hier geradeaus und dann die zweite Straße links. Das Museum ist neben der Post.', 'Wo ist das Museum?', ['Neben der Post', 'Neben dem Bahnhof', 'In der ersten Straße links'], 0),
      h(2, 'Achtung an Gleis vier! Der Zug nach Hamburg fährt heute von Gleis sieben.', 'Der Zug nach Hamburg fährt heute von Gleis vier.', RF, 1),
      h(2, 'Liebe Kolleginnen und Kollegen, die Besprechung ist heute im dritten Stock. Bitte nehmen Sie die Treppe. Der Aufzug ist leider kaputt.', 'Man kann heute nicht mit dem Aufzug fahren.', RF, 0),
      h(3, 'Hallo Lyna, hier ist Alex. Am Freitag kann ich nicht, da arbeite ich. Aber am Samstag habe ich Zeit. Wir können schwimmen gehen. Ruf mich an!', 'Wann hat Alex Zeit?', ['Am Freitag', 'Am Samstag', 'Am Sonntag'], 1),
      h(3, 'Guten Tag, hier ist die Praxis Doktor Stein. Ihr Termin ist am Dienstag um zehn Uhr dreißig, nicht um neun Uhr dreißig. Auf Wiederhören!', 'Wann ist der Termin?', ['Dienstag, 9:30 Uhr', 'Donnerstag, 10:30 Uhr', 'Dienstag, 10:30 Uhr'], 2)],
    lesen: [mail(M2, 'Die Party ist am Abend.', 0), mail(M2, 'Julia sagt: Max kann mit dem Bus kommen.', 1),
      ads('Sie möchten am Sonntag mit dem Fahrrad durch die Stadt fahren.', ['www.bustour-beispiel.de', 'Die Stadt in zwei Stunden: Touren mit dem Bus. Montag bis Freitag.'], ['www.radtour-beispiel.de', 'Stadttouren mit dem Rad. Samstag und Sonntag um 11 Uhr.'], 1),
      ads('Sie möchten Gitarre lernen. Sie haben nur am Abend Zeit.', ['www.gitarre-beispiel.de', 'Gitarrenkurse für Anfänger. Montag und Mittwoch, 19 bis 20 Uhr.'], ['www.musik-beispiel.de', 'Gitarre und Klavier für alle. Kurse von 9 bis 12 Uhr.'], 0),
      sign('Im Büro', 'Frau Yilmaz ist bis 14 Uhr in einer Besprechung.', 'Um 13 Uhr hat Frau Yilmaz Zeit für Sie.', 1),
      sign('Am Schwimmbad', 'Geöffnet: Dienstag bis Sonntag, 8 bis 20 Uhr', 'Am Montag kann man hier nicht schwimmen.', 0)],
    form: { title: 'Anmeldung: Sportverein', text: 'Ihr Freund Karim Haddad möchte in einen Sportverein gehen. Er ist am 12. Mai 1998 geboren und arbeitet als Koch. Er spielt gern Fußball und hat nur am Mittwoch Zeit. Helfen Sie ihm mit dem Formular.', fields: [['Vorname', ['Karim']], ['Geburtsdatum', ['12.05.1998', '12.5.1998', '12. Mai 1998', '12.05.98', '12.5.98']], ['Beruf', ['Koch']], ['Sportart', ['Fußball', 'Fussball']], ['Welcher Tag?', ['Mittwoch', 'am Mittwoch', 'mittwochs']]] },
    speak: [['Teil 1: Sich vorstellen', 'Name, Wohnort, Beruf, Hobbys. Add what you can do well and what you can’t do.', 3], ['Teil 2: Fragen und antworten', 'Thema Freizeit und Alltag: Wochenende, Sport, Uhrzeit, Arbeit. Ask one question per word, then answer Wail’s.', 6], ['Teil 3: Bitten', 'Ask for: eine Fahrkarte, einen Stift, das Fenster (öffnen). Then react when Wail asks you for something.', 6]] },
  { id: 3, date: '2027-01-22', units: 'Einheit 9 bis 12', task: 'm3',
    hoeren: [
      h(1, 'Meine neue Wohnung hat drei Zimmer, eine Küche und ein Bad. Einen Balkon habe ich leider nicht, aber die Küche ist sehr groß.', 'Was hat die Wohnung nicht?', ['Eine Küche', 'Ein Bad', 'Einen Balkon'], 2),
      h(1, 'Guten Tag! Ich möchte bitte ein Kilo Tomaten und dreihundert Gramm Käse. Äpfel brauche ich heute nicht, danke.', 'Was kauft die Person?', ['Tomaten und Käse', 'Tomaten und Äpfel', 'Käse und Äpfel'], 0),
      h(2, 'Liebe Kundinnen und Kunden, heute im Angebot: ein Kilo Kartoffeln für nur einen Euro zwanzig.', 'Zwei Kilo Kartoffeln kosten heute 2,40 Euro.', RF, 0),
      h(2, 'Liebe Gäste, unsere Küche ist heute nur bis einundzwanzig Uhr geöffnet. Getränke bekommen Sie bis Mitternacht.', 'Um 22 Uhr kann man noch etwas essen.', RF, 1),
      h(3, 'Hallo Lyna, hier ist Alex. Oma hat gestern einen Kuchen gebacken. Kommst du am Sonntag auch zu Oma? Ich komme um drei. Lisa kommt nicht, sie muss arbeiten.', 'Wer kommt am Sonntag nicht?', ['Alex', 'Lisa', 'Oma'], 1),
      h(3, 'Guten Tag, hier ist Möbel Berger. Ihr Tisch ist da, aber die Stühle kommen erst nächste Woche. Sie können den Tisch morgen abholen.', 'Was kann man morgen abholen?', ['Die Stühle', 'Den Tisch', 'Den Tisch und die Stühle'], 1)],
    lesen: [mail(M3, 'Samira hat das Sofa gekauft.', 1), mail(M3, 'Samira braucht am Samstag Hilfe.', 0),
      ads('Sie suchen eine Wohnung für zwei Personen mit Balkon.', ['www.zimmer-beispiel.de', 'Zimmer für Studenten, 14 m². Küche und Bad für alle.'], ['www.wohnen-beispiel.de', '2 Zimmer, Küche, Bad, Balkon, 60 m². 750 € im Monat.'], 1),
      ads('Sie möchten am Sonntag frisches Brot kaufen.', ['www.markt-beispiel.de', 'Obst, Gemüse und Brot. Montag bis Samstag, 8 bis 20 Uhr.'], ['www.baeckerei-beispiel.de', 'Brot und Brötchen. Jeden Tag ab 7 Uhr, auch am Wochenende.'], 1),
      sign('Im Supermarkt', 'Kasse 3 ist geschlossen. Bitte gehen Sie zu Kasse 1 oder 2.', 'Sie können an Kasse 3 bezahlen.', 1),
      sign('Im Treppenhaus', 'Ab 22 Uhr bitte keine laute Musik!', 'Um 23 Uhr muss man hier leise sein.', 0)],
    form: { title: 'Formular: Arbeitssuche', text: 'Ihre Nachbarin Olga Petrowa sucht Arbeit. Sie ist 34 Jahre alt und verheiratet. Sie hat zwei Kinder. Sie hat fünf Jahre als Verkäuferin gearbeitet. Helfen Sie ihr mit dem Formular.', fields: [['Familienname', ['Petrowa']], ['Alter', ['34', '34 Jahre', 'vierunddreißig']], ['Familienstand', ['verheiratet']], ['Kinder (Zahl)', ['2', 'zwei', '2 Kinder', 'zwei Kinder']], ['Beruf', ['Verkäuferin']]] },
    speak: [['Teil 1: Sich vorstellen', 'Name, Wohnort, Beruf, Familie. Add one thing you did last weekend.', 3], ['Teil 2: Fragen und antworten', 'Thema Einkaufen und Kochen: Markt, Obst, Lieblingsrezept, Familie. Explain one recipe with zuerst, dann, danach, zum Schluss.', 6], ['Teil 3: Bitten', 'Ask for: ein Kilo Äpfel, das Salz, Hilfe in der Küche. Then react when Wail asks you for something.', 6]] },
];
export const FULL = { hoeren: 6, lesen: 6, schreiben: 15, sprechen: 15 };
const norm = s => s.toLocaleLowerCase('de').replace(/[\s.,\-/]/g, '');
export const formOk = (field, v) => !!v && field[1].some(x => norm(x) === norm(v));
export const wordCount = s => (s.match(/[\p{L}\d]+(?:[-’'][\p{L}\d]+)*/gu) || []).length;
