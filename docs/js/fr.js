// The French version. Everything here is a translation of a text in the app; German that Lyna is learning stays German.
// One line per text: original => French. RULES handle texts with numbers, dates or names in them.
const lines = s => Object.fromEntries(s.trim().split('\n').filter(Boolean).map(l => l.split(' => ')));

export const UI = lines(`
Skip to content => Aller au contenu
Lynas Linie => La ligne de Lyna
Heute => Aujourd’hui
Karten => Cartes
Einheiten => Unités
Fortschritt => Progrès
Für Wail => Pour Wail
Account and language => Compte et langue
Account => Compte
Language => Langue
Log out => Se déconnecter
Sign in => Se connecter
You are not signed in. Your progress stays in this browser only. => Tu n’es pas connectée. Tes progrès restent uniquement dans ce navigateur.
Close => Fermer
Download file => Télécharger le fichier
Who is travelling today? => Qui voyage aujourd’hui ?
Password => Mot de passe
Look around without signing in => Regarder sans se connecter
That password is not right. Please try again. => Ce mot de passe n’est pas le bon. Réessaie.
No connection. Please try again. => Pas de connexion. Réessaie.
Log out on this device? The progress stays saved. => Se déconnecter sur cet appareil ? Les progrès restent enregistrés.
Go to the test => Aller au test
Write it here => Écris-le ici
Start => Commencer
Open cards => Ouvrir les cartes
Go to video => Voir la vidéo
Lesson plan => Programme du cours
Play => Jouer
Free time => Temps libre
Jetzt => Maintenant
Open on YouTube => Ouvrir sur YouTube
Video call with Wail => Appel vidéo avec Wail
In person with Wail => En personne avec Wail
Have ready: => À préparer :
Bring: => À apporter :
Her hardest words right now => Ses mots les plus difficiles en ce moment
New cards => Nouvelles cartes
Nachholen => À rattraper
Open => Ouvrir
open => à faire
A lesson with Wail is still open => Un cours avec Wail reste à faire
No stress. Spread out, it looks like this. Your cards catch up by themselves. => Pas de stress. Voici comment répartir le travail. Tes cartes se rattrapent toutes seules.
No stress. There is no free room left in the plan, so pick what matters to you. => Pas de stress. Il n’y a plus de place libre dans le plan, alors choisis ce qui compte pour toi.
Spread it out => Répartir
I did all this => J’ai déjà tout fait
Skip it => Laisser tomber
Heute frei => Jour de repos
Fahrplan => Programme
The course is done. Keep the cards going so it stays. => Le cours est terminé. Continue les cartes pour ne rien oublier.
See the whole line => Voir toute la ligne
Cards done for today => Cartes terminées pour aujourd’hui
All days => Tous les jours
Der Plan => Le plan
31 days, 17 stops. Weeknights from 19:00 and always done by 21:15. Weekends in three easy blocks, Fridays light with a mini-test. Weekday lessons are video calls, at weekends you meet. => 31 jours, 17 arrêts. En semaine à partir de 19:00, et toujours fini à 21:15. Le week-end en trois blocs tranquilles, le vendredi léger avec un mini-test. En semaine, les cours sont des appels vidéo ; le week-end, vous vous voyez.
Study day => Jour d’étude
Call with Wail => Appel avec Wail
In person => En personne
Light day => Jour léger
Day off => Repos
day off => repos
Erste Schritte => Premiers pas
Café, Essen, Zeit => Café, repas, heure
Stadt, Job, Hobbys => Ville, travail, loisirs
Familie, Arbeit, Markt => Famille, travail, marché
Mode, Wetter, Urlaub => Mode, météo, vacances
to review => à réviser
new today => nouvelles aujourd’hui
Your first cards arrive on 31 December. You can already try any deck below. => Tes premières cartes arrivent le 31 décembre. Tu peux déjà essayer n’importe quel paquet ci-dessous.
All done for today. Schönen Abend! => Tout est fait pour aujourd’hui. Bonne soirée !
Dictation => Dictée
Hear a sentence, type it => Écoute une phrase, écris-la
Satzbau => Construire des phrases
Put mixed-up words in order => Remets les mots dans l’ordre
Schreibecke => Coin écriture
Write, and Wail corrects it => Écris, et Wail corrige
Mini-Test => Mini-test
One a week, scores per skill => Un par semaine, une note par compétence
Wortschatz => Vocabulaire
Grammatik => Grammaire
Every stop on the line, with its grammar, words and pages in both books. => Chaque arrêt de la ligne, avec sa grammaire, ses mots et ses pages dans les deux livres.
All units => Toutes les unités
You will be able to => Tu sauras
In the books => Dans les livres
Opener => Introduction
Grammar => Grammaire
Exercises => Exercices
Homework => Devoirs
Word list => Liste de mots
Translation drill => Exercice de traduction
Whole unit => Toute l’unité
Audio tracks => Pistes audio
On the plan => Dans le plan
Days in a row => Jours d’affilée
Cards started => Cartes commencées
Cards you know well => Cartes bien connues
Remembered in reviews => Retenu aux révisions
Study time ticked off => Temps d’étude coché
The month => Le mois
Stempelheft => Carnet de tampons
A stamp for every Einheit: finish its tasks and meet all its cards. => Un tampon par Einheit : termine ses tâches et vois toutes ses cartes.
Mini-tests => Mini-tests
Your hardest words => Tes mots les plus difficiles
Settings => Réglages
Word cards show first => Les cartes montrent d’abord
Deutsch => Allemand
English => Français
Both, mixed => Les deux, mélangés
Play audio automatically => Lire l’audio automatiquement
On => Oui
Off => Non
Most new cards per day => Nouvelles cartes par jour, au maximum
Look => Apparence
Like my phone => Comme mon téléphone
Light => Clair
Dark => Sombre
Backup => Sauvegarde
Your progress is also saved online. A backup file is an extra copy. => Tes progrès sont aussi enregistrés en ligne. Le fichier de sauvegarde est une copie en plus.
Your progress is saved in this browser only. Sign in on your other devices, or save a backup before you switch phones. => Tes progrès sont enregistrés uniquement dans ce navigateur. Connecte-toi sur tes autres appareils, ou fais une sauvegarde avant de changer de téléphone.
Save backup => Enregistrer une sauvegarde
Load backup => Charger une sauvegarde
Delete all progress => Supprimer tous les progrès
Neu => Nouveau
Undo last answer => Annuler la dernière réponse
Again => À revoir
Hard => Difficile
Good => Bien
Easy => Facile
Show answer => Voir la réponse
Space to flip, 1 to 4 to answer, R to repeat the audio => Espace pour retourner, 1 à 4 pour répondre, R pour réécouter
Super gemacht! => Super travail !
Nothing due here => Rien à réviser ici
Every card in this deck is resting. FSRS will bring them back at the right moment. => Toutes les cartes de ce paquet se reposent. FSRS les ramènera au bon moment.
Back to the cards => Retour aux cartes
Back to today => Retour à aujourd’hui
Neue Stempel! => Nouveaux tampons !
Neuer Stempel! => Nouveau tampon !
Weiter => Continuer
Only Lyna can learn her cards => Seule Lyna peut apprendre ses cartes
Endstation A1. Herzlichen Glückwunsch, Lyna! => Terminus A1. Félicitations, Lyna !
Done. You will find it under “Nachholen”. => C’est fait. Tu les trouveras sous « À rattraper ».
Skip these tasks for good? You can still tick them off later. => Laisser tomber ces tâches pour de bon ? Tu pourras toujours les cocher plus tard.
Backup saved => Sauvegarde enregistrée
Delete all card progress and ticks on all your devices? This cannot be undone. => Supprimer tous les progrès et toutes les coches sur tous tes appareils ? C’est définitif.
Delete all card progress and ticks? This cannot be undone. => Supprimer tous les progrès et toutes les coches ? C’est définitif.
That file is not a Linie A1 backup. => Ce fichier n’est pas une sauvegarde de Linie A1.
Saved => Enregistré
Speed game => Jeu de vitesse
60 seconds. Pick the right article. The nouns you get wrong come back more often. => 60 secondes. Choisis le bon article. Les noms où tu te trompes reviennent plus souvent.
Your best: => Ton record :
Back => Retour
Look at these once more: => Regarde encore ceux-ci :
No mistakes. Perfekt! => Aucune faute. Parfait !
Next time, tap an article. => La prochaine fois, touche un article.
Play again => Rejouer
Listen and write => Écoute et écris
Slower => Plus lentement
What do you hear? => Qu’est-ce que tu entends ?
Check => Vérifier
Richtig! => Correct !
Almost. Look at the marked words: => Presque. Regarde les mots marqués :
Remember: nouns and the first word start with a capital letter. => Rappel : les noms et le premier mot prennent une majuscule.
Next sentence => Phrase suivante
Finish => Terminer
Every single word. Wunderbar! => Chaque mot est juste. Magnifique !
Sentences you missed will come back soon. => Les phrases ratées reviendront bientôt.
Another round => Encore une partie
Put the words in order => Remets les mots dans l’ordre
Your sentence => Ta phrase
Words => Mots
The usual order is: => L’ordre habituel est :
Say it out loud. => Dis-la à voix haute.
Perfect word order. Wunderbar! => Ordre des mots parfait. Magnifique !
Remember: the verb is always in position 2, unless it is a yes/no question. => Rappel : le verbe est toujours en position 2, sauf dans une question oui/non.
Not quite. Where does the verb go? Try once more. => Pas tout à fait. Où va le verbe ? Essaie encore une fois.
Sent => Envoyé
Corrected => Corrigé
No mistakes. Wunderbar! => Aucune faute. Magnifique !
Red was wrong or extra, green is how it should be. => En rouge : faux ou en trop. En vert : la bonne version.
This is a preview, so nothing can be sent. => Ceci est un aperçu, rien ne peut être envoyé.
Sign in under Fortschritt, then you can send it to Wail. Your draft is saved here. => Connecte-toi dans Progrès, puis tu pourras l’envoyer à Wail. Ton brouillon est enregistré ici.
To correct => À corriger
With Wail => Chez Wail
with Wail => chez Wail
Draft => Brouillon
Lyna’s texts. Fix them right in the text; the app marks what you changed. => Les textes de Lyna. Corrige directement dans le texte ; l’appli marque tes changements.
Short texts like in the exam. Write one, send it, and Wail corrects it here. => De courts textes comme à l’examen. Écris-en un, envoie-le, et Wail le corrige ici.
Offline right now. You see the last saved copy. => Hors ligne. Tu vois la dernière copie enregistrée.
← All texts => ← Tous les textes
All texts => Tous les textes
Lyna has not sent this text yet. => Lyna n’a pas encore envoyé ce texte.
What Lyna wrote => Ce que Lyna a écrit
Your correction => Ta correction
What she will see => Ce que Lyna verra
A short comment => Un petit commentaire
What was good? What should she look at again? => Qu’est-ce qui était bien ? Que faut-il revoir ?
Points => Points
Like in the exam: 3 points for each of the three topics, 1 for greeting and goodbye. => Comme à l’examen : 3 points pour chacun des trois sujets, 1 pour la formule de début et de fin.
Update the correction => Mettre à jour la correction
Send back to Lyna => Renvoyer à Lyna
Sent back to Lyna => Renvoyé à Lyna
Lyna sent a newer version. Open the text again. => Lyna a envoyé une version plus récente. Rouvre le texte.
Could not send it. Your correction is still here. => Envoi impossible. Ta correction est toujours là.
Change it before Wail corrects it => Modifie-le avant la correction de Wail
Write it again, even better => Réécris-le, encore mieux
Your text => Ton texte
Send to Wail => Envoyer à Wail
Sent! Wail gets a message. => Envoyé ! Wail reçoit un message.
No connection. Your draft is saved, try again later. => Pas de connexion. Ton brouillon est enregistré, réessaie plus tard.
not sent => pas envoyé
That would be a pass. => Ce serait réussi.
The exam needs 60. => Il faut 60 à l’examen.
Hören => Écouter
Lesen => Lire
Schreiben => Écrire
Sprechen => Parler
Take it again => Refaire le test
Start the test => Commencer le test
See my text => Voir mon texte
Speaking part => Partie orale
10 minutes, 15 points => 10 minutes, 15 points
Speaking points => Points à l’oral
Note for Lyna => Mot pour Lyna
Update the points => Mettre à jour les points
Save the points => Enregistrer les points
Prepare these. Wail asks you in your next lesson and enters the points. => Prépare ces sujets. Wail t’interroge au prochain cours et note les points.
Points saved => Points enregistrés
Could not save. Please try again. => Enregistrement impossible. Réessaie.
no answer => pas de réponse
Listen again => Réécouter
Your answers => Tes réponses
Formular => Formulaire
empty => vide
Teil 1: What is right? Choose a, b or c. => Partie 1 : qu’est-ce qui est juste ? Choisis a, b ou c.
Teil 2: Announcements. Richtig oder falsch? => Partie 2 : annonces. Vrai (richtig) ou faux (falsch) ?
Teil 3: On the phone. Choose a, b or c. => Partie 3 : au téléphone. Choisis a, b ou c.
Teil 1: Read the e-mail. Richtig oder falsch? => Partie 1 : lis l’e-mail. Vrai (richtig) ou faux (falsch) ?
Teil 2: Which website helps? Choose a or b. => Partie 2 : quel site convient ? Choisis a ou b.
Teil 3: Signs. Richtig oder falsch? => Partie 3 : panneaux. Vrai (richtig) ou faux (falsch) ?
Read the question first. You can play each recording twice. => Lis d’abord la question. Tu peux écouter chaque enregistrement deux fois.
Teil 1: Fill in the form => Partie 1 : remplis le formulaire
Teil 2: Write a short text => Partie 2 : écris un petit texte
Close, continue later => Fermer et continuer plus tard
Continue to Lesen => Continuer : lire
Continue to Schreiben => Continuer : écrire
Finish the test => Terminer le test
No plays left => Plus d’écoute possible
Your text is still empty. Finish anyway? => Ton texte est encore vide. Terminer quand même ?
Test finished! => Test terminé !
Test finished! Wail has your text. => Test terminé ! Wail a reçu ton texte.
Test finished! Your text is saved as a draft. Send it from the Schreibecke. => Test terminé ! Ton texte est enregistré comme brouillon. Envoie-le depuis le Coin écriture.
just now => à l’instant
Voice notes from Wail => Messages vocaux de Wail
A voice note from Wail => Un message vocal de Wail
Delete => Supprimer
Reminders => Rappels
Calendar => Calendrier
Lessons with Wail => Les cours avec Wail
, with an alert 30 minutes before. The calendar follows the plan if it changes. => , avec une alerte 30 minutes avant. Le calendrier suit le plan s’il change.
To invite Lyna, send this calendar: => Pour inviter Lyna, envoie ce calendrier :
Share with Lyna => Partager avec Lyna
Every study day => Chaque jour d’étude
, with an alert 5 minutes before. => , avec une alerte 5 minutes avant.
Google Calendar => Google Agenda
Apple or Outlook => Apple ou Outlook
Play: the sentence => Écouter la phrase
This is a preview. Nothing here is saved to the real plan. => Ceci est un aperçu. Rien n’est enregistré dans le vrai plan.
Signed in as => Compte connecté :
. You see Lyna’s progress and cannot change it. => . Tu vois les progrès de Lyna sans pouvoir les modifier.
. Your progress is saved online and shared with your other devices. Wail can see your streak, ticks and hardest words. => . Tes progrès sont enregistrés en ligne et partagés avec tes autres appareils. Wail voit tes jours d’affilée, tes coches et tes mots les plus difficiles.
You need to => Tu dois
sign in again => te reconnecter
. Everything is still saved here. => . Tout est encore enregistré ici.
Offline right now. Everything is saved here and will sync later. => Hors ligne. Tout est enregistré ici et sera synchronisé plus tard.
Syncing… => Synchronisation…
Sync now => Synchroniser
Synced => Synchronisé
Could not sync right now => Synchronisation impossible pour le moment
Sign in to keep the same progress on every device. => Connecte-toi pour garder les mêmes progrès sur chaque appareil.
A message 20 minutes before each lesson, with Lyna’s streak and hardest words. => Un message 20 minutes avant chaque cours, avec les jours d’affilée de Lyna et ses mots les plus difficiles.
Weeknights at 18:55 and weekends at 9:55, five minutes before your first train. Nothing on your day off or when you are already done. => En semaine à 18:55 et le week-end à 9:55, cinq minutes avant ton premier train. Rien le jour de repos, ni si tu as déjà tout fini.
Sign in first. => Connecte-toi d’abord.
On iPhone: open this site in Safari, tap Share, then “Add to Home Screen”. Open it from there and sign in, then switch reminders on here. => Sur iPhone : ouvre ce site dans Safari, touche Partager, puis « Sur l’écran d’accueil ». Ouvre-le depuis là et connecte-toi, puis active les rappels ici.
This browser cannot show reminders. The calendar below works everywhere. => Ce navigateur ne peut pas afficher de rappels. Le calendrier ci-dessous marche partout.
Notifications are blocked for this site. Allow them in your browser settings first. => Les notifications sont bloquées pour ce site. Autorise-les d’abord dans les réglages du navigateur.
Turn reminders off => Désactiver les rappels
Turn reminders on => Activer les rappels
Reminders are on. A test message is on its way. => Les rappels sont activés. Un message de test arrive.
Reminders are off => Les rappels sont désactivés
You need to allow notifications first => Il faut d’abord autoriser les notifications
That did not work. Please try again. => Ça n’a pas marché. Réessaie.
Copied. Paste it in a message to Lyna. => Copié. Colle-le dans un message à Lyna.
often hard => souvent difficile
Nothing yet. This fills up after a few evenings of cards. => Rien pour l’instant. Ça se remplira après quelques soirées de cartes.
Still open => Encore à faire
Nothing to correct right now. => Rien à corriger pour l’instant.
Sign in as Wail to see this page. => Connecte-toi avec le compte de Wail pour voir cette page.
Lynas Woche => La semaine de Lyna
No cards yet. => Pas encore de cartes.
Done today => Fait aujourd’hui
Cards waiting => Cartes en attente
Speed game best => Record au jeu de vitesse
Hardest words => Mots les plus difficiles
Hardest grammar => Grammaire la plus difficile
Stamps => Tampons
Voice notes => Messages vocaux
Record something for Lyna. She can only hear it from the day you choose. => Enregistre quelque chose pour Lyna. Lyna ne pourra l’écouter qu’à partir du jour choisi.
Record => Enregistrer
Record again => Réenregistrer
Choose a file => Choisir un fichier
Title => Titre
Unlocks on => Disponible le
Save voice note => Enregistrer le message
Recording does not work in this browser. Choose a file instead. => L’enregistrement ne marche pas dans ce navigateur. Choisis plutôt un fichier.
Please allow the microphone first => Autorise d’abord le microphone
That file is too big. The limit is 6 MB. => Ce fichier est trop gros. La limite est de 6 Mo.
Could not load the voice notes. => Impossible de charger les messages vocaux.
Saved. Lyna will hear it on that day. => Enregistré. Lyna pourra l’écouter ce jour-là.
That audio format is not supported. Try M4A or MP3. => Ce format audio n’est pas accepté. Essaie M4A ou MP3.
Could not save it. Please try again. => Enregistrement impossible. Réessaie.
Delete this voice note? => Supprimer ce message vocal ?
Could not delete it => Suppression impossible
`);

const s = n => +n > 1 ? 's' : '';
export const RULES = [
  [/^Day (\d+) of (\d+)$/, 'Jour $1 sur $2'],
  [/^Day (\d+): /, 'Jour $1 : '],
  [/^Your line to A1 departs (?:tomorrow|in (\d+) days) at (\S+)\. Here is the first evening\.$/, (_, n, t) => `Ta ligne vers l’A1 part ${n ? `dans ${n} jours` : 'demain'} à ${t}. Voici la première soirée.`],
  [/^No lesson, no homework, no guilt\. The next train leaves tomorrow at (\S+)\.$/, 'Pas de cours, pas de devoirs, pas de culpabilité. Le prochain train part demain à $1.'],
  [/^Hallo, Lyna!$/, 'Bonjour, Lyna !'], [/^Angekommen, Lyna!$/, 'Tu es arrivée, Lyna !'], [/^(?:Guten Morgen|Guten Tag), Lyna!$/, 'Bonjour, Lyna !'], [/^Guten Abend, Lyna!$/, 'Bonsoir, Lyna !'],
  [/^Learn (\d+) cards?$/, (_, n) => `Apprendre ${n} carte${s(n)}`],
  [/^Learn today’s (\d+) cards$/, (_, n) => `Apprendre les ${n} cartes du jour`],
  [/^(\d+) days in a row$/, '$1 jours d’affilée'],
  [/^(\S+) to (\S+) · (.+) of study$/, 'De $1 à $2 · $3 d’étude'],
  [/^(\S+) min in total$/, '$1 min au total'],
  [/^(.+), after the timetable$/, '$1, après le programme'],
  [/ From (\S+ \S+), (\d+) min\.$/, ' Prévu le $1, $2 min.'],
  [/^(\d+) tasks? still open: (.+)$/, (_, n, d) => `${n} tâche${s(n)} à rattraper : ${d}`],
  [/^No room for: /, 'Pas de place pour : '],
  [/: find a new time with Wail, or tick it off on$/, ' : trouve un nouveau moment avec Wail, ou coche-le le'],
  [/^(.*) · (\d+) new cards$/, '$1 · $2 nouvelles cartes'],
  [/^(\d+) strong, (\d+) seen, (\d+) total$/, (_, a, b, c) => `${a} bien connue${s(a)}, ${b} vue${s(b)}, ${c} en tout`],
  [/^(\d+) cards, scheduled by FSRS-7\. .*$/, '$1 cartes, programmées par FSRS-7. L’appli apprend à quel point tu retiens chaque carte et la ramène juste avant que tu l’oublies.'],
  [/^60 seconds, your hardest nouns first(?:\. Best: (\d+))?$/, (_, n) => `60 secondes, d’abord tes noms les plus difficiles${n ? `. Record : ${n}` : ''}`],
  [/^opens (.+)$/, 'ouvre le $1'], [/^(\d+) due$/, '$1 à réviser'],
  [/^Practise (\d+) grammar cards$/, 'Réviser $1 cartes de grammaire'], [/^Practise (\d+) word cards$/, 'Réviser $1 cartes de vocabulaire'],
  [/^(.+): (\d+)% done$/, '$1 : $2 % fait'], [/^(.+): day off$/, '$1 : repos'],
  [/^(\S+(?: \d+)? · )Wortschatz$/, '$1Vocabulaire'], [/^(\S+(?: \d+)? · )Grammatik$/, '$1Grammaire'],
  [/^(\d+) left$/, (_, n) => `${n} restante${s(n)}`], [/^(\d+) d$/, '$1 j'],
  [/^(\d+) answers?, (\d+)% remembered\.$/, (_, n, p) => `${n} réponse${s(n)}, ${p} % retenu.`],
  [/^(.+): geschafft!$/, '$1 : réussi !'],
  [/^(.+): (\d+) of (\d+) tasks, (\d+) of (\d+) cards$/, '$1 : $2 tâches sur $3, $4 cartes sur $5'],
  [/^(\d+\/\d+) tasks$/, '$1 tâches'], [/^(\d+\/\d+) cards$/, '$1 cartes'],
  [/^Geschafft! Nächster Halt: (.+)$/, 'C’est fait ! Prochain arrêt : $1'],
  [/^Done: /, 'Fait : '], [/^Play: /, 'Écouter : '], [/^Play video: /, 'Lire la vidéo : '], [/^Play recording (\d+)$/, 'Écouter l’enregistrement $1'], [/^Stamp: /, 'Tampon : '],
  [/^(\d+) right(?:, (\d+) in a row)?$/, (_, n, r) => `${n} correct${s(n)}${r ? `, ${r} d’affilée` : ''}`], [/^(\d+) right, a new best!$/, (_, n) => `${n} correct${s(n)}, nouveau record !`],
  [/^(\d+) of (\d+) perfect$/, '$1 sur $2 sans faute'], [/^(\d+) of (\d+) at first try$/, '$1 sur $2 du premier coup'],
  [/^Not quite\. The first (\d+) words are right\. Try once more\.$/, 'Pas tout à fait. Les $1 premiers mots sont justes. Essaie encore une fois.'],
  [/^(\d+) of about (\d+) words$/, (_, n, m) => `${n} mot${s(n)} sur environ ${m}`], [/^(\d+) words?$/, (_, n) => `${n} mot${s(n)}`], [/^About (\d+) words$/, 'Environ $1 mots'],
  [/^(\d+) of (\d+)$/, '$1 sur $2'], [/^of (\d+)$/, 'sur $1'],
  [/^(.+\/10), new!$/, '$1, nouveau !'], [/^Planned for (.+)$/, 'Prévu le $1'],
  [/^Goal: about (\d+) words\.$/, 'Objectif : environ $1 mots.'], [/^Write something about every point, about (\d+) words\. Useful:$/, 'Écris quelque chose sur chaque point, environ $1 mots. Utile :'],
  [/^(.+)\. Points per skill, as in the exam\.$/, '$1. Points par compétence, comme à l’examen.'], [/^(.+)\. About 30 minutes for Hören, Lesen and Schreiben\. The speaking part is with Wail\.$/, '$1. Environ 30 minutes pour écouter, lire et écrire. La partie orale se fait avec Wail.'],
  [/^(\d+) plays? left$/, (_, n) => `encore ${n} écoute${s(n)}`],
  [/^(\d+) answers? (?:is|are) still empty\. Continue anyway\?$/, (_, n) => `${n} réponse${s(n)} encore vide${s(n)}. Continuer quand même ?`],
  [/^Too many tries\. Please wait (\d+) minutes?\.$/, (_, n) => `Trop d’essais. Attends ${n} minute${s(n)}.`],
  [/\b(\d+) min ago/, 'il y a $1 min'], [/\b(\d+) h ago/, 'il y a $1 h'], [/\b(\d+) days ago/, 'il y a $1 j'], [/\bjust now/, 'à l’instant'],
  [/^Last cards /, 'Dernières cartes : '], [/^Synced /, 'Synchronisé '], [/^Sent /, 'Envoyé '],
  [/^Unlocks (.+?)(, heard)?( · .*)?$/, (_, d, h, r) => `Disponible le ${d}${h ? ', écouté' : ''}${r || ''}`], [/^Unlocked (.+?)(, heard)?( · .*)?$/, (_, d, h, r) => `Disponible depuis le ${d}${h ? ', écouté' : ''}${r || ''}`],
  [/^Stop \(/, 'Arrêter ('],
  [/^(\d+) tasks? from (.+) Lyna can spread them over the next days on her start page\.$/, (_, n, d) => `${n} tâche${s(n)} : ${d}. Lyna peut les répartir sur les prochains jours depuis sa page d’accueil.`],
  [/^Not ticked off:$/, 'Pas coché :'],
  [/ \((.+) time\)(?=\. Open)/, ' (heure de $1)'], [/\. Open the lesson plan$/, '. Ouvrir le programme du cours'],
  [/\bforgot (\d+×)/, 'oublié $1'], [/\bwrong article (\d+×)/, 'mauvais article $1'], [/\bmisspelt (\d+×)/, 'mal écrit $1'], [/\bwrong order (\d+×)/, 'mauvais ordre $1'],
];

/* ---------- Contents: plan, tests, videos, units ---------- */
export const TEXT = lines(`
Review your due cards => Révise tes cartes du jour
Clear what FSRS has ready for today. => Termine ce que FSRS a prévu pour aujourd’hui.
Learn today’s new cards => Apprends les nouvelles cartes du jour
Say each word out loud after the audio. => Répète chaque mot à voix haute après l’audio.
Watch Nicos Weg => Regarde Nicos Weg
Today’s short episodes. Once for the story, then again with subtitles. => Les courts épisodes du jour. Une fois pour l’histoire, puis encore une fois avec les sous-titres.
Tea, stretch, no phone. => Un thé, on s’étire, pas de téléphone.
Der, die, das: speed game => Der, die, das : jeu de vitesse
One minute, your hardest nouns first. Two rounds. => Une minute, d’abord tes noms les plus difficiles. Deux parties.
Dictation => Dictée
Eight sentences you already know. Listen, then type. => Huit phrases que tu connais déjà. Écoute, puis écris.
Sentence builder => Construire des phrases
Eight mixed-up sentences. Put the words in order. => Huit phrases mélangées. Remets les mots dans l’ordre.
Read the text aloud, then copy the main table by hand. => Lis le texte à voix haute, puis recopie le tableau principal à la main.
Das Leben: first pages => Das Leben : premières pages
Look at the pictures first, then read. => Regarde d’abord les images, puis lis.
Das Leben: second part => Das Leben : deuxième partie
Speak the dialogues out loud. => Dis les dialogues à voix haute.
Exercises with audio => Exercices avec audio
Das Leben: Übungen => Das Leben : exercices
Choose the exercises that feel hardest. => Choisis les exercices qui te semblent les plus difficiles.
Homework => Devoirs
Tick what you can already do. => Coche ce que tu sais déjà faire.
Pause => Pause
A short first evening, done before the fireworks. => Une première soirée courte, finie avant le feu d’artifice.
Start: opener and grammar => Start : introduction et grammaire
Greetings, the alphabet and W-questions. => Les salutations, l’alphabet et les questions en W.
Alphabet and first exercises => L’alphabet et les premiers exercices
Spell your own name aloud. => Épelle ton nom à voix haute.
Write four sentences about yourself and send them to Wail. Kursbuch p. 10, H4 helps. => Écris quatre phrases sur toi et envoie-les à Wail. Le Kursbuch p. 10, H4 peut t’aider.
Finish the Start unit and meet the Sommerkurs people. => Termine l’unité Start et découvre les gens du Sommerkurs.
Das Leben: Willkommen! => Das Leben : Willkommen!
Name everything in the classroom picture. => Nomme tout ce que tu vois sur l’image de la salle de classe.
Homework: Start => Devoirs : Start
Kursbuch p. 9 (H1–H3) and the drill on p. 12. => Kursbuch p. 9 (H1–H3) et l’exercice p. 12.
Day off. No German today, really. => Repos. Pas d’allemand aujourd’hui, vraiment.
First full day: finish Einheit 1, then all of Einheit 2. => Première journée complète : finis l’Einheit 1, puis toute l’Einheit 2.
Count out loud to 100 while you make coffee. => Compte à voix haute jusqu’à 100 en préparant le café.
Homework: Einheit 2 => Devoirs : Einheit 2
Colour the nouns blue, red and green. => Colorie les noms en bleu, rouge et vert.
First lesson on a call: order, pay, meet up. => Premier cours en appel : commander, payer, se donner rendez-vous.
Make yesterday’s lesson yours. => Approprie-toi le cours d’hier.
Das Leben: Arbeiten im Café => Das Leben : Arbeiten im Café
Read Frieda and Lorenzo’s dialogues aloud. => Lis à voix haute les dialogues de Frieda et Lorenzo.
Second call: food and the accusative. => Deuxième appel : la nourriture et l’accusatif.
Drill the accusative until it feels normal. => Travaille l’accusatif jusqu’à ce qu’il devienne naturel.
Das Leben: Lecker essen! => Das Leben : Lecker essen!
Compare the dishes with food at home. => Compare les plats avec la cuisine de chez toi.
Easy Friday with the first mini-test. No new cards. => Vendredi tranquille avec le premier mini-test. Pas de nouvelles cartes.
Plateau 1: Nicos Weg and games => Plateau 1 : Nicos Weg et jeux
Plateau 2: Nicos Weg and games => Plateau 2 : Nicos Weg et jeux
Plateau 3: Nicos Weg and games => Plateau 3 : Nicos Weg et jeux
The videos and word games are for fun. => Les vidéos et les jeux de mots sont là pour le plaisir.
A full day about time, so take your time. => Une journée entière sur l’heure, alors prends ton temps.
Say your own day with separable verbs. => Raconte ta journée avec des verbes séparables.
Take the U-Bahn through a whole Einheit. => Traverse toute une Einheit en U-Bahn.
Draw a small map and describe the way from your home to a café. => Dessine un petit plan et décris le chemin de chez toi à un café.
An e-mail of about 30 words. Invite a friend to your city. => Un e-mail d’environ 30 mots. Invite un ami ou une amie dans ta ville.
A call about the dative, made simple. => Un appel sur le datif, expliqué simplement.
Ten short sentences: where is what in your room? => Dix phrases courtes : qu’est-ce qui est où dans ta chambre ?
Finish Einheit 7. => Termine l’Einheit 7.
Das Leben: Der neue Job => Das Leben : Der neue Job
Hobbies and your first modal verb. => Les loisirs et ton premier verbe modal.
Write five things you can do and two you can’t. => Écris cinq choses que tu sais faire et deux que tu ne sais pas faire.
Talk about yesterday for the first time. => Parle d’hier pour la première fois.
Halfway! Mini-test, but no new cards. => À mi-chemin ! Un mini-test, mais pas de nouvelles cartes.
Learn it by walking through your own home. => Apprends en te promenant chez toi.
Stick notes with article and noun on your furniture. => Colle des étiquettes avec l’article et le nom sur tes meubles.
Lesson together: finally talk about the past. => Cours ensemble : enfin parler du passé.
Family words first => D’abord les mots de la famille
Draw your own family tree. => Dessine ton arbre généalogique.
Das Leben: Familie Schumann => Das Leben : Familie Schumann
Jobs and workplaces. => Les métiers et les lieux de travail.
Write down the jobs of five people you know. => Note les métiers de cinq personnes que tu connais.
More Perfekt: angerufen, bezahlt, studiert. => Encore du Perfekt : angerufen, bezahlt, studiert.
Quantities, shopping and müssen. => Les quantités, les courses et müssen.
Write your real shopping list in German. => Écris ta vraie liste de courses en allemand.
Explain a recipe step by step. => Explique une recette étape par étape.
Easy Friday with a mini-test, no new cards. => Vendredi tranquille avec un mini-test, pas de nouvelles cartes.
Body, doctor and the imperative. => Le corps, le médecin et l’impératif.
Do the imperatives while you say them: Steh auf! Lauf! Trink Wasser! => Fais les gestes en disant les impératifs : Steh auf! Lauf! Trink Wasser!
An e-mail of about 30 words to your teacher. => Un e-mail d’environ 30 mots à ton professeur.
Lesson together: adjective endings without tears. => Cours ensemble : les terminaisons des adjectifs sans larmes.
Clothes and colours first => D’abord les vêtements et les couleurs
Describe what you are wearing. => Décris ce que tu portes.
Das Leben: Voll im Trend => Das Leben : Voll im Trend
Small talk, months and dates. => Bavarder, les mois et les dates.
Say the birthdays of five people with am … -ten. => Dis les anniversaires de cinq personnes avec am … -ten.
Compare everything. => Compare tout.
Komparativ exercises => Exercices sur le comparatif
The last Einheit starts. => La dernière Einheit commence.
Plan a dream trip with Ich will … => Prépare un voyage de rêve avec Ich will …
Postcards, and the last exercises. => Les cartes postales et les derniers exercices.
Everything at a glance. Go to bed early. => Tout en un coup d’œil. Couche-toi tôt.
Mark the three tables you still need. => Marque les trois tableaux dont tu as encore besoin.
Pick the parts you enjoy. => Choisis les parties qui te plaisent.
A holiday postcard of about 30 words. => Une carte postale de vacances d’environ 30 mots.
Mock exam in the morning, speaking with Wail in the afternoon. => Examen blanc le matin, oral avec Wail l’après-midi.
Modelltest: Hören => Examen blanc : Hören
Modelltest: Lesen => Examen blanc : Lesen
Modelltest: Schreiben => Examen blanc : Schreiben
No pauses, two listens as in the exam. => Sans pause, deux écoutes comme à l’examen.
Set a timer. => Mets un minuteur.
A form and a short text of about 30 words. => Un formulaire et un petit texte d’environ 30 mots.
Speaking exam with Wail => Examen oral avec Wail
In person. Das Leben p. 236–237, all three parts. => En personne. Das Leben p. 236–237, les trois parties.
Look back => Regarde en arrière
Read your four sentences from day one. Write them again, better and longer. => Relis tes quatre phrases du premier jour. Réécris-les, plus longues et meilleures.
Einheit 3 is the first real conversation. Ordering only sticks when someone answers you. => L’Einheit 3 est la première vraie conversation. On n’apprend à commander que si quelqu’un répond.
Warm-up: introduce yourselves, then count euros from 1 to 50 => Échauffement : présentez-vous, puis comptez les euros de 1 à 50
ein/eine and der/die/das, p. 30. Each of you holds things up to the camera: Das ist ein … Der … ist … => ein/eine et der/die/das, p. 30. Chacun montre des objets à la caméra : Das ist ein … Der … ist …
sein and haben as a quick verb ping-pong => sein et haben en ping-pong rapide
Café role play, p. 30–32. Wail sends a photo of a menu in the chat. Lyna orders, Wail is the waiter, then swap => Jeu de rôle au café, p. 30–32. Wail envoie la photo d’une carte dans le chat. Lyna commande, Wail fait le service, puis on échange
Wail plays track 1.47 with his screen and sound shared. Then set the homework, p. 33–34 => Wail passe la piste 1.47 en partageant l’écran et le son. Puis donner les devoirs, p. 33–34
Headphones, the Kursbuch, a drink, and five things from your room. Wail: a photo of a café menu => Un casque, le Kursbuch, une boisson et cinq objets de ta chambre. Wail : la photo d’une carte de café
The accusative is the biggest grammar step of A1. Everything after Einheit 4 uses it. => L’accusatif est la plus grande étape de grammaire du niveau A1. Tout ce qui suit l’Einheit 4 l’utilise.
Check the Einheit 3 homework, p. 33–34. Lyna sends photos of the pages before the call => Corriger les devoirs de l’Einheit 3, p. 33–34. Lyna envoie des photos des pages avant l’appel
Accusative, p. 38. Only der changes. Wail types a noun in the chat, Lyna says: Ich nehme den … / einen … => L’accusatif, p. 38. Seul der change. Wail écrit un nom dans le chat, Lyna dit : Ich nehme den … / einen …
nicht or kein? Wail says a sentence, Lyna says no to it => nicht ou kein ? Wail dit une phrase, Lyna la met à la forme négative
Restaurant role play with an online menu on the shared screen: starter, main, dessert, and one complaint => Jeu de rôle au restaurant avec une carte en ligne sur l’écran partagé : entrée, plat, dessert et une réclamation
Ich mag / Ich möchte: compare favourite foods, then set the homework, p. 41–42 => Ich mag / Ich möchte : comparez vos plats préférés, puis donner les devoirs, p. 41–42
Headphones and the Kursbuch. Wail: the website of a German restaurant with its menu => Un casque et le Kursbuch. Wail : le site d’un restaurant allemand avec sa carte
First contact with the dative. Moving real objects around on camera explains it faster than any table. => Premier contact avec le datif. Déplacer de vrais objets devant la caméra l’explique plus vite qu’un tableau.
Mini-Test 1, speaking part. Wail enters the points in the app => Mini-Test 1, partie orale. Wail note les points dans l’appli
Mini-Test 2, speaking part. Wail enters the points in the app => Mini-Test 2, partie orale. Wail note les points dans l’appli
Mini-Test 3, speaking part. Wail enters the points in the app => Mini-Test 3, partie orale. Wail note les points dans l’appli
Warm-up: Wie komme ich zu …? => Échauffement : Wie komme ich zu …?
Wo? + dative, p. 64. Lyna hides a pen off camera, Wail guesses: Ist er auf dem Tisch? Unter dem Buch? Then swap => Wo? + datif, p. 64. Lyna cache un stylo hors caméra, Wail devine : Ist er auf dem Tisch? Unter dem Buch? Puis on échange
Floors and ordinal numbers with the building on p. 65, track 2.27 over shared sound => Les étages et les nombres ordinaux avec le bâtiment p. 65, piste 2.27 en son partagé
First day at work: greet the boss with Sie and a colleague with du => Premier jour de travail : saluer le chef avec Sie et un collègue avec du
Headphones, a pen to hide and five small objects on your desk => Un casque, un stylo à cacher et cinq petits objets sur ton bureau
The Perfekt is how Germans talk about yesterday. It needs a lot of speaking and quick correction. => Les Allemands parlent d’hier au Perfekt. Il faut beaucoup parler et corriger tout de suite.
Lyna presents the family tree: Das ist mein … Er ist … => Lyna présente son arbre généalogique : Das ist mein … Er ist …
Perfekt with haben, p. 90. Regular ge-…-t first, then the ten most useful irregular ones => Le Perfekt avec haben, p. 90. D’abord les réguliers ge-…-t, puis les dix irréguliers les plus utiles
Two truths and a lie: Gestern habe ich … => Deux vérités et un mensonge : Gestern habe ich …
meinen Bruder, meine Schwester: who do you visit, call, love? => meinen Bruder, meine Schwester : à qui rends-tu visite, qui appelles-tu, qui aimes-tu ?
Listen to track 3.16 and set the homework, p. 93–94 => Écouter la piste 3.16 et donner les devoirs, p. 93–94
A few family photos => Quelques photos de famille
Adjective endings confuse everyone. One hour with real clothes saves a week of tables. => Les terminaisons des adjectifs embrouillent tout le monde. Une heure avec de vrais vêtements évite une semaine de tableaux.
At the doctor: Wail has a problem, Lyna gives advice with the imperative => Chez le médecin : Wail a un problème, Lyna donne des conseils à l’impératif
ein blauer Rock, eine blaue Hose, ein blaues Hemd, p. 124. Use clothes from the wardrobe => ein blauer Rock, eine blaue Hose, ein blaues Hemd, p. 124. Utilisez des vêtements de l’armoire
Now with Ich trage einen …: only der changes => Maintenant avec Ich trage einen … : seul der change
Shop role play: size, colour, trying on, too big, too expensive => Jeu de rôle au magasin : taille, couleur, essayage, trop grand, trop cher
Compliments: Das steht dir gut! Then set the homework, p. 127–128 => Compliments : Das steht dir gut! Puis donner les devoirs, p. 127–128
Six pieces of clothing in different colours => Six vêtements de couleurs différentes
The speaking part needs a partner. It is also the best way to see how far a month can take you. => L’oral se passe à deux. C’est aussi la meilleure façon de voir jusqu’où un mois peut te mener.
Teil 1: Sich vorstellen. Name, age, country, home, languages, job, free time => Teil 1: Sich vorstellen. Nom, âge, pays, domicile, langues, métier, loisirs
Teil 2: Ask and answer with the topic cards on p. 237 => Teil 2 : poser des questions et répondre avec les cartes p. 237
Teil 3: Make a request for each picture and react to it => Teil 3 : faire une demande pour chaque image et y réagir
Correct Schreiben together, then celebrate => Corriger ensemble la partie écrite, puis fêter ça
Something sweet for afterwards => Quelque chose de sucré pour après
Your very first text: four sentences about you. => Ton tout premier texte : quatre phrases sur toi.
Invite a friend to your city. => Invite un ami ou une amie dans ta ville.
Practise the dative from today’s call. => Entraîne-toi au datif vu pendant l’appel du jour.
An extra task, whenever you have time. => Un exercice en plus, quand tu as le temps.
A classic in the exam. => Un classique de l’examen.
Your last exam text before the big day. => Ton dernier texte d’examen avant le grand jour.
Compare it with day one! => Compare-le avec le premier jour !
Name, Land, Wohnort, Sprachen, Beruf. Then spell your surname and say your phone number. => Name, Land, Wohnort, Sprachen, Beruf. Puis épelle ton nom de famille et donne ton numéro de téléphone.
Name, Wohnort, Beruf, Hobbys. Add what you can do well and what you can’t do. => Name, Wohnort, Beruf, Hobbys. Ajoute ce que tu sais bien faire et ce que tu ne sais pas faire.
Name, Wohnort, Beruf, Familie. Add one thing you did last weekend. => Name, Wohnort, Beruf, Familie. Ajoute une chose que tu as faite le week-end dernier.
Thema Essen und Trinken: Frühstück, Kaffee, Lieblingsessen, Restaurant. Ask one question per word, then answer Wail’s. => Thema Essen und Trinken: Frühstück, Kaffee, Lieblingsessen, Restaurant. Pose une question par mot, puis réponds à celles de Wail.
Thema Freizeit und Alltag: Wochenende, Sport, Uhrzeit, Arbeit. Ask one question per word, then answer Wail’s. => Thema Freizeit und Alltag: Wochenende, Sport, Uhrzeit, Arbeit. Pose une question par mot, puis réponds à celles de Wail.
Thema Einkaufen und Kochen: Markt, Obst, Lieblingsrezept, Familie. Explain one recipe with zuerst, dann, danach, zum Schluss. => Thema Einkaufen und Kochen: Markt, Obst, Lieblingsrezept, Familie. Explique une recette avec zuerst, dann, danach, zum Schluss.
`);
export const TEXT_RULES = [
  [/^Einheit (\d+): opener and grammar$/, 'Einheit $1 : introduction et grammaire'],
  [/^Fit für Einheit (\d+)\?$/, 'Fit für Einheit $1?'],
  [/^(Kursbuch p\. \S+), with the Selbstcheck\. Check with the Lösungen from p\. 157\.$/, '$1, avec le Selbstcheck. Vérifie avec les Lösungen à partir de la p. 157.'],
  [/^Hören, Lesen and Schreiben, like in the exam\. (?:Start|Einheit (\d+)) to (?:Einheit )?(\d+)\.$/, (_, a, b) => `Hören, Lesen et Schreiben, comme à l’examen. ${a ? `Einheit ${a}` : 'De Start'} à ${a ? '' : 'l’Einheit '}${b}.`],
  [/^(?:Start|Einheit (\d+)) bis (?:Einheit )?(\d+)$/, (_, a, b) => a ? `Einheit ${a} à ${b}` : `De Start à l’Einheit ${b}`],
  [/^Call with Wail: /, 'Appel avec Wail : '], [/^Lesson with Wail: /, 'Cours avec Wail : '], [/^Part of (Mini-Test \d)\.$/, 'Fait partie du $1.'],
  [/^Ask for: (.+)\. Then react when Wail asks you for something\.$/, (_, w) => `Demande : ${w.replace('Hilfe in der Küche', 'Hilfe in der Küche')}. Puis réagis quand Wail te demande quelque chose.`],
];
// "Kursbuch p. 40–45, tracks 1.04, 1.06." stays in front, the sentence after it is looked up in TEXT.
export const PAGES = /^((?:(?:Video call|In person)\. )?(?:Kursbuch|Das Leben) p\. [\d–]+(?:, tracks? \d\.\d+(?:, \d\.\d+)*)?\.(?: Tracks? \d\.\d+(?:, \d\.\d+)*\.)?)(?: (.+))?$/;
export const pages = p => p.replace('Video call.', 'Appel vidéo.').replace('In person.', 'En personne.').replace(/tracks/, 'pistes').replace(/track /, 'piste ').replace(/Tracks/, 'Pistes').replace(/Track /, 'Piste ');

// One line per day with a video, in the order of the plan
export const VIDEO_NOTES = `Repère chaque bonjour et au revoir appris aujourd’hui.
Mets en pause quand quelqu’un épelle un nom, et écris-le.
Note tous les nombres que tu entends.
Qui boit quoi ? Puis écoute comment on paie.
Repère les questions avec wie, wo et was.
Collecte tous les mots de nourriture que tu entends.
Compte combien de fois tu entends kein ou keine.
À regarder tranquillement. Dis à voix haute ce que tu as compris.
Note chaque heure et réponds : Wie spät ist es?
Suis le chemin avec le doigt : links, rechts, geradeaus.
Qu’est-ce qui est où ? Repère im, am et auf dem.
Un petit rappel des heures et des rendez-vous.
Qu’est-ce que les personnages aiment faire ? Dis trois choses que tu aimes.
Repère war, puis dis où tu étais.
Une récompense à mi-chemin : un petit tour d’Europe.
Nomme chaque pièce et chaque meuble avant la vidéo.
Dessine l’arbre généalogique en regardant.
Note chaque métier, aux deux formes.
Quel est ton Traumberuf ? Réponds en une phrase.
Écris la liste de courses avec les quantités et les prix.
Répète les phrases du magasin après chaque personne.
Famille, maison et vie quotidienne, tout ensemble.
Touche chaque partie du corps quand tu l’entends.
Décris une tenue avec la couleur et la terminaison.
Ensuite, présente ta propre météo du jour.
Compare : qu’est-ce qui est différent chez toi ?
Réponds pour toi : Wie war dein Urlaub?
Écris deux phrases sur ta Heimat.
Repère l’impératif une dernière fois.
Regarde tout ce que tu comprends maintenant !`.split('\n');

// subtitle | goals ; … | grammar title :: text ## …
export const UNITS_FR = `Tes tout premiers mots d’allemand|Dire bonjour et au revoir ; Te présenter ; Épeler ton nom ; Poser des questions simples|Questions en W :: Le verbe est toujours en position 2 : <b>Woher kommst du?</b> ## du ou Sie ? :: <b>du</b> pour les amis, la famille et les enfants. <b>Sie</b> pour les inconnus et au travail. Un doute ? Prends Sie. ## Lettres pièges :: J = yot, V = faou, W = vé, Z = tsett. E se dit « é », I se dit « i ».
Les gens, les pays, les langues|Te présenter et présenter les autres ; Dire d’où tu viens ; Nommer des pays et des langues ; Conjuguer les verbes réguliers|Présent :: ich <b>-e</b>, du <b>-st</b>, er/sie <b>-t</b>, wir <b>-en</b>, ihr <b>-t</b>, sie/Sie <b>-en</b> ## Le verbe en position 2 :: <b>Jetzt wohne ich</b> in Leipzig. Le verbe ne bouge pas, le sujet se déplace. ## Questions oui/non :: Le verbe vient en premier : <b>Kommst du</b> aus Spanien?
Nombres, adresses, articles|Compter de 0 à 1000 ; Donner ton adresse et ton numéro ; Utiliser der, die, das ; Faire répéter quand tu ne comprends pas|Nombres :: Les unités avant les dizaines : 47 = <b>siebenundvierzig</b> ## Articles :: <span class="der">der</span> Tisch, <span class="die">die</span> Lampe, <span class="das">das</span> Buch. Apprends chaque nom avec son article. ## Pluriel :: L’article est toujours <b>die</b> : das Buch → die Bücher
Commander, payer, se retrouver|Commander au café ; Demander l’addition et payer ; Utiliser ein et eine ; Donner rendez-vous à quelqu’un|ein ou der ? :: Chose nouvelle : <b>ein</b> Café. Chose connue : <b>das</b> Café. ## sein & haben :: ich bin / habe, du bist / hast, er ist / hat, wir sind / haben, ihr seid / habt ## Commander :: Ich möchte <b>einen</b> Kaffee, <b>eine</b> Cola, <b>ein</b> Wasser, bitte.
Ce que tu aimes ou non, l’accusatif|Parler de nourriture ; Dire ce que tu aimes ou non ; Commander à la carte ; Utiliser l’accusatif|Accusatif :: Seul le masculin change : <b>der → den, ein → einen, kein → keinen</b> ## nicht ou kein ? :: <b>kein</b> pour les noms (kein Fleisch), <b>nicht</b> pour le reste (schmeckt nicht) ## mögen / möchten :: Ich <b>mag</b> Pizza (toujours). Ich <b>möchte</b> eine Pizza (maintenant).
L’heure, les jours, la routine|Donner l’heure ; Prendre rendez-vous ; Décrire ta journée ; Répondre à une invitation|Donner l’heure :: <b>halb neun</b> = 8 h 30, à moitié <i>vers</i> neuf heures ## Quand ? :: <b>um</b> 8 Uhr, <b>am</b> Montag, <b>von</b> 9 <b>bis</b> 17 Uhr, <b>in der</b> Nacht ## Verbes séparables :: Ich <b>stehe</b> um 7 Uhr <b>auf</b>. Le préfixe va à la fin.
Monuments, transports, itinéraires|Parler de ta ville ; Dire comment tu te déplaces ; Demander et indiquer le chemin ; Dire à qui sont les choses|mit + datif :: mit <b>dem</b> Bus (der), mit <b>dem</b> Rad (das), mit <b>der</b> U-Bahn (die) ## Possessifs :: mein, dein, sein, ihr, unser, euer, Ihr. Avec les mots en die, ajoute <b>-e</b>. ## Passé de sein :: ich <b>war</b>, du <b>warst</b>, er war, wir <b>waren</b>
L’entreprise, le bureau, bavarder au travail|T’orienter dans un bâtiment ; Nommer les objets du bureau ; Saluer les gens au travail ; Dire où sont les choses|Nombres ordinaux :: 1 à 19 : <b>-te</b>, à partir de 20 : <b>-ste</b>. Attention à erste, dritte, siebte. ## Wo? + datif :: der/das → <b>dem</b>, die → <b>der</b>, pluriel → <b>den</b> … -n ## Formes courtes :: in dem = <b>im</b>, an dem = <b>am</b>
Ce que tu aimes et ce que tu sais faire|Parler de tes loisirs ; Dire ce que tu sais faire ; Dire à quelle fréquence ; Raconter ta journée|können :: Ich <b>kann</b> gut <b>schwimmen</b>. L’infinitif va à la fin. ## Combien de fois ? :: immer → oft → manchmal → selten → nie ## war & hatte :: Ich <b>war</b> in der Uni und <b>hatte</b> viele Seminare.
Les pièces, les meubles, où sont les choses|Décrire un appartement ; Nommer les pièces et les meubles ; Dire où sont les choses ; Donner ton avis|Noms composés :: Le dernier mot donne l’article : die Küche + <b>der</b> Tisch = <b>der</b> Küchentisch ## Neuf prépositions :: in, an, auf, unter, über, vor, hinter, neben, zwischen. Avec <b>Wo?</b>, elles prennent le datif. ## Donner son avis :: Ich <b>finde</b> das Sofa schön, aber <b>zu</b> teuer.
La famille, les histoires de vie, le Perfekt|Présenter ta famille ; Raconter une vie ; Parler du passé ; Utiliser meinen et meine|Perfekt avec haben :: Ich <b>habe</b> gestern Pizza <b>gegessen</b>. ## Participes :: Réguliers : <b>ge-</b>mach<b>-t</b>. Irréguliers : <b>ge-</b>trunk<b>-en</b>. Ceux-là s’apprennent par cœur. ## Possessifs à l’accusatif :: Ich besuche <b>meinen</b> Opa und <b>meine</b> Oma.
Les métiers, les lieux de travail, ce que tu as fait|Nommer des métiers et des lieux de travail ; Dire ce que font les gens ; Raconter ce que tu as fait ; Choisir du ou Sie au travail|Métiers :: Lehrer → Lehrer<b>in</b>, Arzt → <b>Ä</b>rzt<b>in</b>. Sans article : Ich bin Lehrerin. ## Participes séparables :: an<b>ge</b>rufen, ein<b>ge</b>kauft ## Sans ge- :: <b>be-, ver-, er-</b> et <b>-ieren</b> : bezahlt, verkauft, studiert
Les courses, les quantités, les recettes|Faire les courses ; Nommer des quantités ; Expliquer une recette ; Dire ce que tu préfères|Quantités :: Pas de « de » : <b>ein Kilo Äpfel</b>, eine Flasche Wasser ## müssen :: Du <b>musst</b> die Pilze <b>schneiden</b>. nicht müssen = ne pas être obligé de ## L’ordre :: <b>zuerst → dann → danach → zum Schluss</b>, et le verbe vient juste après.
Le corps, le sport, chez le médecin|Nommer les parties du corps ; Dire où tu as mal ; Donner des conseils ; Parler de sport|Impératif :: Trinken Sie! / <b>Trink!</b> / Trinkt! Prends du trinkst et enlève -st. ## sollen :: Der Arzt sagt, ich <b>soll</b> viel schlafen. ## Perfekt avec sein :: Déplacement : Ich <b>bin</b> gelaufen, gefahren, gegangen
Les vêtements, les couleurs, les achats|Décrire des vêtements ; Nommer les couleurs et les tailles ; Acheter des vêtements ; Faire des compliments|Terminaisons des adjectifs :: ein blau<b>er</b> Rock, eine blau<b>e</b> Hose, ein blau<b>es</b> Hemd ## Accusatif :: Seul der change : ein<b>en</b> blau<b>en</b> Rock ## gefallen :: Der Rock <b>gefällt</b> mir. Die Schuhe <b>gefallen</b> mir.
La météo, les fêtes, comparer|Parler de la météo ; Dire les dates et les mois ; Décrire une fête ; Comparer des choses|Mois et dates :: <b>im</b> Januar, <b>am dritten</b> Oktober ## Comparatif :: klein<b>er</b>, w<b>ä</b>rm<b>er</b>. Irréguliers : besser, mehr, lieber. ## als ou wie ? :: größer <b>als</b> (différent), so groß <b>wie</b> (égal)
Les vacances, les projets, les cartes postales|Parler de projets de vacances ; Dire ce que tu veux faire ; Écrire une carte postale ; Utiliser me, te, le|wollen :: Ich <b>will</b> ans Meer fahren. Cela veut dire « je veux », pas « je vais ». ## DOGFU :: <b>D</b>urch, <b>O</b>hne, <b>G</b>egen, <b>F</b>ür, <b>U</b>m : toujours l’accusatif ## Pronoms :: ich → <b>mich</b>, du → <b>dich</b>, er → <b>ihn</b>, wir → <b>uns</b>`.split('\n').map(l => { const [en, goals, gram] = l.split('|'); return { en, goals: goals.split(' ; '), grammar: gram.split(' ## ').map(g => g.split(' :: ')) }; });

// Grammar cards whose whole question is an instruction
export const QUESTIONS = {
  'What is the plural article of der, die and das?': 'Quel est l’article pluriel de der, die et das ?',
  'Which article changes in the accusative?': 'Quel article change à l’accusatif ?',
  'Which article follows "in, an, auf, neben" with Wo? for a die-word?': 'Quel article suit « in, an, auf, neben » avec Wo? pour un mot en die ?',
  'Order it: gut / ich / singen / kann': 'Remets dans l’ordre : gut / ich / singen / kann',
  'Order it: 2019 / geheiratet / wir / haben': 'Remets dans l’ordre : 2019 / geheiratet / wir / haben',
  'First, then, after that, finally: zuerst, ___, danach, zum Schluss': 'D’abord, puis, ensuite, pour finir : zuerst, ___, danach, zum Schluss',
  'Which five prepositions always take the accusative? (DOGFU)': 'Quelles sont les cinq prépositions toujours suivies de l’accusatif ? (DOGFU)',
};
