/* Mellow prototype: French (source) -> English. Language is chosen on the first screen (or ?lang=en|fr).
   English is applied to the live DOM (text, aria-label, placeholder, title, alt), so every screen, sheet and test card is covered. */
(function () {
  var q = new URLSearchParams(location.search), l = q.get("lang");
  window.LANG = l === "en" || l === "fr" ? l : null;

  var D = {
    // welcome / start
    "Annule tes abonnements.": "Cancel your subscriptions.",
    "Connecte ta banque. Mellow trouve les paiements qui reviennent et t’aide à les annuler.": "Connect your bank. Mellow finds recurring payments and helps you cancel them.",
    "Commencer": "Get started", "J’ai déjà un compte": "I already have an account",
    "Ce prototype a besoin de JavaScript.": "This prototype needs JavaScript.",
    "Par où commencer ?": "Where do you want to start?",
    "Choisis la façon la plus simple de retrouver tes abonnements.": "Pick the easiest way to find your subscriptions.",
    "Connecter ma banque": "Connect my bank", "Le plus rapide et complet": "Fastest and most complete", "Recommandé": "Recommended",
    "Importer un relevé": "Import a statement", "Un fichier PDF ou CSV de ta banque": "A PDF or CSV file from your bank",
    "Chercher dans mes courriels": "Search my emails", "Repère les confirmations et reçus": "Finds confirmations and receipts",
    "Importer depuis iCloud": "Import from iCloud", "Tes abonnements Apple": "Your Apple subscriptions",
    "Je le ferai plus tard": "I’ll do it later", "Retour": "Back",
    "Connecter ma banque. Le plus rapide et complet": "Connect my bank. Fastest and most complete",
    "Importer un relevé. Un fichier PDF ou CSV de ta banque": "Import a statement. A PDF or CSV file from your bank",
    "Chercher dans mes courriels. Repère les confirmations et reçus": "Search my emails. Finds confirmations and receipts",
    "Importer depuis iCloud. Tes abonnements Apple": "Import from iCloud. Your Apple subscriptions",
    // bank + consent
    "Choisis ta banque": "Choose your bank", "Rechercher une banque": "Search for a bank", "Effacer la recherche": "Clear search",
    "Banques populaires": "Popular banks", "RBC Banque Royale": "RBC Royal Bank", "Particuliers et entreprises": "Personal and business",
    "Banque Scotia": "Scotiabank", "Banque TD": "TD Bank", "Banque": "Bank",
    "Connecter ta banque": "Connect your bank", "Connexion sécurisée": "Secure connection",
    "Tu gardes le contrôle.": "You stay in control.", "Lecture seule": "Read-only", "On ne peut rien payer ni déplacer.": "We can’t pay or move anything.",
    "Ton mot de passe reste privé": "Your password stays private", "Tu te connectes chez ta banque.": "You sign in at your bank.",
    "Tu peux couper en tout temps": "You can cut access any time", "Tes données ne sont jamais vendues.": "Your data is never sold.",
    "Seulement tes paiements": "Only your payments", "Les récurrents, sur 12 mois.": "The recurring ones, over 12 months.",
    "Pas maintenant": "Not now", "Services bancaires aux particuliers": "Personal banking", "Se connecter": "Sign in",
    "Aperçu des comptes": "Account overview", "Soldes sans te connecter": "Balances without signing in",
    "Page simulée pour la démo. Mellow n’affiche jamais la vraie page de ta banque.": "Simulated page for the demo. Mellow never shows your bank’s real page.",
    "Connexion": "Sign in", "Identifiant": "Username", "Mot de passe": "Password",
    "On relie ton compte de façon sécurisée. Ça prend environ 30 secondes.": "We’re linking your account securely. It takes about 30 seconds.",
    "Annuler": "Cancel", "Plaid transmet les données de RBC à Mellow": "Plaid passes RBC’s data to Mellow",
    "Quels comptes partager ?": "Which accounts to share?", "Lecture seule · Révocable en tout temps · Via Plaid": "Read-only · Revocable any time · Via Plaid",
    "Compte chèques": "Chequing account", "Compte épargne": "Savings account", "Carte de crédit Visa": "Visa credit card", "Carte de crédit Mastercard": "Mastercard credit card",
    "Carte de crédit": "Credit card", "Chèques": "Chequing", "Épargne": "Savings", "Visa": "Visa",
    "Refuser": "Decline", "Zone sécurisée · rbcroyalbank.com": "Secure area · rbcroyalbank.com",
    "Ce que Mellow lit": "What Mellow reads", "Solde, transactions, dates des relevés et détails des paiements.": "Balance, transactions, statement dates and payment details.",
    "Ce que Mellow ne lit pas": "What Mellow doesn’t read", "Ton nom et n° de compte": "Your name and account number", "Mellow n’en a pas besoin.": "Mellow doesn’t need them.",
    "Aucun pouvoir sur ton argent": "No power over your money",
    "Révoque en tout temps dans l’app RBC, sur rbcroyalbank.com ou dans Mellow, sous Réglages.": "Revoke any time in the RBC app, on rbcroyalbank.com or in Mellow under Settings.",
    "Connexion…": "Connecting…", "Banque connectée": "Bank connected",
    "Mellow peut lire tes paiements des 12 derniers mois. Il ne peut rien payer ni déplacer.": "Mellow can read your payments from the last 12 months. It can’t pay or move anything.",
    "Analyser mes comptes": "Scan my accounts", "Comptes liés": "Linked accounts", "Choisis au moins un compte": "Pick at least one account",
    // scanning / results
    "On analyse 12 mois…": "Scanning 12 months…", "Voir les résultats pour l’instant": "See results so far", "Progression de l’analyse": "Scan progress",
    "Abonnements trouvés": "Subscriptions found", "Analyse terminée": "Scan complete", "Par mois": "Per month", "Total mensuel": "Monthly total",
    "À confirmer": "To confirm", "par mois": "per month", "par an": "per year", "/mois": "/mo", "/an": "/yr",
    "On n’est pas sûr de leur nom": "We’re not sure of their name", "Continuer": "Continue", "Rien n’est annulé sans ton accord.": "Nothing is cancelled without your OK.",
    "On pense que c’est": "We think it’s", "Voir la preuve dans ta banque": "See the proof in your bank",
    "Oui, c’est Adobe Acrobat": "Yes, it’s Adobe Acrobat", "Non, c’est autre chose": "No, it’s something else", "Pas sûr, plus tard": "Not sure, later",
    "Ligne de ton relevé bancaire": "Line from your bank statement", "Paiement à confirmer": "Payment to confirm",
    "Par compte": "By account", "Tes comptes, fais glisser": "Your accounts, swipe", "Comptes": "Accounts",
    "Reconnu": "Recognized", "Écrit sur ton relevé": "Written on your statement", "Derniers paiements": "Latest payments", "Fermer": "Close",
    "Chaque mois, vers le 18": "Every month, around the 18th", "Chaque mois, vers le 16": "Every month, around the 16th",
    "Non reconnu": "Not recognized", "Inconnu": "Unknown",
    // categories + names
    "Vidéo": "Video", "Repas": "Meals", "Sport": "Fitness", "Télé": "TV", "Téléphonie": "Phone", "Actualités": "News", "Sécurité": "Security", "Stockage": "Storage",
    "Vidéo et musique": "Video and music", "Boîte repas": "Meal kit", "Salle de sport": "Gym", "Bell Média": "Bell Media", "Forfait mobile": "Mobile plan",
    "Journal": "Newspaper", "Stockage cloud": "Cloud storage", "À nommer": "Needs a name", "À vérifier": "To check",
    "Logiciel": "Software", "Livraison et vidéo": "Delivery and video", "Musique": "Music", "Non reconnu ": "Not recognized",
    "Streaming": "Streaming", "Logiciel et stockage": "Software and storage", "Vie de tous les jours": "Everyday life", "Autre": "Other", "Autres": "Other",
    "Jeux": "Gaming", "Télécom": "Telecom", "Abonnement au gym": "Gym membership", "Abonnement personnalisé": "Custom subscription",
    // dashboard
    "Tu dépenses": "You spend", "Actifs": "Active", "Filtrer": "Filter", "Navigation principale": "Main navigation", "Ajouter un abonnement": "Add a subscription",
    "Abonnements": "Subscriptions", "Calendrier": "Calendar", "Réglages": "Settings",
    "Aucun abonnement pour l’instant": "No subscriptions yet", "Ajoute-les à ta façon, quand tu veux.": "Add them your way, whenever you want.",
    "Ou retrouve-les automatiquement": "Or find them automatically", "Ma banque": "My bank", "Un relevé": "A statement", "Courriels": "Emails", "Aucun abonnement": "No subscriptions",
    // import
    "Cherche ces mots dans ta boîte courriel pour retrouver des abonnements cachés.": "Search your inbox for these words to find hidden subscriptions.",
    "Copie un mot": "Copy a word", "Renouvellement": "Renewal", "Confirmation d’abonnement": "Subscription confirmation", "Facture": "Invoice", "Reçu": "Receipt",
    "Essai gratuit": "Free trial", "Prélèvement": "Direct debit", "Colle-le dans la recherche de ton application de courriels": "Paste it into your email app’s search",
    "Fais une capture d’écran des résultats": "Take a screenshot of the results", "Importer ma capture": "Import my screenshot",
    "Importe tes abonnements Apple dans Mellow.": "Bring your Apple subscriptions into Mellow.", "Ouvre tes abonnements iCloud": "Open your iCloud subscriptions",
    "Ouvrir sur Apple": "Open on Apple", "Fais une capture d’écran de tes abonnements actifs": "Take a screenshot of your active subscriptions",
    "Relevé bancaire": "Bank statement", "On repère les paiements récurrents dans ton relevé.": "We spot recurring payments in your statement.",
    "Télécharge un relevé": "Download a statement", "ou": "or", "depuis ta banque": "from your bank", "Choisis-le ici": "Choose it here",
    "Lecture seule. Ton fichier sert à trouver les paiements, puis il est supprimé.": "Read-only. Your file is used to find payments, then it’s deleted.",
    "Choisir un fichier": "Choose a file", "Garde ceux qui sont à toi. Tu pourras modifier les détails ensuite.": "Keep the ones that are yours. You can edit details afterwards.",
    // add
    "Rechercher un abonnement": "Search for a subscription", "Créer un abonnement personnalisé": "Create a custom subscription",
    "Nom de l’abonnement": "Subscription name", "Prix en dollars": "Price in dollars", "Prochain paiement": "Next payment", "Fréquence": "Frequency",
    "Chaque mois": "Every month", "Chaque année": "Every year", "Catégorie": "Category", "Payé avec": "Paid with", "Rappel": "Reminder",
    "1 jour avant": "1 day before", "3 jours avant": "3 days before", "1 semaine avant": "1 week before", "Aucun": "None", "Enregistrer": "Save",
    "Nom et prix": "Name and price", "Nom": "Name", "Suggestions": "Suggestions", "Paiement": "Payment", "Classement": "Sorting",
    "Aucun résultat. Crée-le toi-même ci-dessus.": "No results. Create it yourself above.",
    "Abonnement": "Subscription", "Une fois par an": "Once a year", "Annuel": "Yearly", "Mensuels": "Monthly", "Annuels": "Yearly", "Tous": "All", "Tout": "All", "Type": "Type",
    "Voir les abonnements": "See subscriptions", "Réinitialiser": "Reset", "Tout afficher": "Show all",
    "Aucun abonnement ne correspond à ce filtre.": "No subscription matches this filter.",
    // calendar
    "à payer ·": "to pay ·", "paiement": "payment", "paiements": "payments", "Ce mois-ci": "This month", "Paiements annuels": "Yearly payments",
    "Rien d’autre à payer ce mois-ci.": "Nothing else to pay this month.", "Rien à payer ce jour-là.": "Nothing to pay that day.",
    "Mois précédent": "Previous month", "Mois suivant": "Next month", "Chaque mois ": "Every month",
    "Rien à venir pour l’instant. Ajoute un abonnement pour voir tes prochains paiements ici.": "Nothing coming up. Add a subscription to see your next payments here.",
    // settings
    "Notifications": "Notifications", "Notifications push": "Push notifications", "Alertes d’essai et de frais": "Trial and fee alerts",
    "Activé par défaut. On te prévient 1 jour avant la fin d’un essai ou un paiement.": "On by default. We warn you 1 day before a trial ends or a payment.",
    "Compte": "Account", "Banques connectées": "Connected banks", "Aide": "Help", "Se déconnecter": "Log out",
    // detail / cancel
    "Détails": "Details", "Garder cet abonnement": "Keep this subscription", "Annule-le pour moi": "Cancel it for me",
    "Adobe est annulé": "Adobe is cancelled", "Tu viens d’économiser": "You just saved",
    "Plus aucun paiement de 14,99 $. On te prévient si Adobe te facture encore.": "No more $14.99 payments. We’ll warn you if Adobe charges you again.",
    "Retour aux abonnements": "Back to subscriptions",
    "Ça prend plus de temps que prévu": "This is taking longer than expected",
    "Certaines banques mettent quelques minutes. Tu peux quitter cet écran : Mellow continue et te prévient quand c’est prêt.": "Some banks take a few minutes. You can leave this screen: Mellow keeps going and tells you when it’s ready.",
    "Me prévenir quand c’est prêt": "Notify me when it’s ready", "Continuer en arrière-plan": "Keep going in the background", "Annuler l’analyse": "Cancel the scan",
    "Aucun paiement récurrent": "No recurring payments", "On a vérifié 12 mois de transactions sur ce compte. Essaie un autre compte, ou ajoute un abonnement toi-même.": "We checked 12 months of transactions on this account. Try another account, or add a subscription yourself.",
    "Connecter un autre compte": "Connect another account",
    // review / reward
    "Tout est en ordre": "All set", "Tout est vérifié": "All checked",
    // tester
    "Test utilisateur · 10 minutes": "User test · 10 minutes", "Merci de tester Mellow": "Thanks for testing Mellow",
    "Tu vas faire": "You’ll do", "3 petites tâches": "3 small tasks", "dans l’app.": "in the app.",
    "Connecte ta banque": "Connect your bank", "Annule Adobe Acrobat": "Cancel Adobe Acrobat", "Trouve ton paiement annuel": "Find your yearly payment",
    "À savoir": "Good to know", "C’est un prototype.": "This is a prototype.", "Rien n’est réel. On teste l’app,": "Nothing is real. We’re testing the app,", "pas toi": "not you",
    "Dis à voix haute ce que tu penses, si tu peux.": "Say out loud what you’re thinking, if you can.", "Une question rapide": "One quick question", "après chaque tâche.": "after each task.",
    "À la fin, copie tes résultats et envoie-les à la personne qui t’a invité.": "At the end, copy your results and send them to the person who invited you.",
    "Aucune donnée n’est envoyée ni enregistrée par ce site.": "No data is sent or stored by this site.", "Les 3 tâches": "The 3 tasks",
    "Ta tâche": "Your task",
    "Tu viens de télécharger Mellow. Connecte ta banque (choisis celle que tu veux) et vérifie les frais que l’app a trouvés.": "You just downloaded Mellow. Connect your bank (pick any you like) and check the fees the app found.",
    "Tu ne te sers plus d’Adobe Acrobat. Fais en sorte de ne plus payer pour cet abonnement.": "You no longer use Adobe Acrobat. Make sure you stop paying for this subscription.",
    "Tu veux savoir quand ton prochain gros paiement annuel va arriver. Trouve-le et ouvre-le.": "You want to know when your next big yearly payment will hit. Find it and open it.",
    "Le chronomètre démarre quand tu touches le bouton. Touche la pastille 1/3 en haut pour relire la consigne.": "The timer starts when you tap the button. Tap the 1/3 pill at the top to re-read the task.",
    "Commencer la tâche": "Start the task", "Relire": "Re-read", "Abandonner": "Give up", "Tâche en cours": "Task in progress",
    "Connecter ta banque": "Connect your bank", "Arrêter un abonnement": "Stop a subscription", "Trouver le paiement annuel": "Find the yearly payment",
    "Bien joué.": "Well done.", "Pas de souci, ça aide quand même.": "No worries, it still helps.", "On passe à la suite": "On to the next one",
    "Dans l’ensemble, cette tâche était…": "Overall, this task was…", "1 · Très difficile": "1 · Very hard", "7 · Très facile": "7 · Very easy",
    "De 1, très difficile, à 7, très facile": "From 1, very hard, to 7, very easy", "C’est la dernière tâche.": "This is the last task.",
    "C’est terminé": "All done", "Merci, c’est très utile !": "Thank you, that’s really useful!", "Réussie": "Success", "Temps": "Time", "Touches": "Taps", "Facilité": "Ease", "Tâche": "Task",
    "Dernière étape : copie ce texte et envoie-le à la personne qui t’a invité (texto ou courriel).": "Last step: copy this text and send it to the person who invited you (text or email).",
    "Résultats": "Results", "Copier les résultats": "Copy results", "Recommencer le test": "Restart the test",
    "Mellow · Prototype de test": "Mellow · Test prototype", "Prototype Mellow": "Mellow prototype", "Tâche en cours ": "Task in progress",
    "L’essai d’Adobe Acrobat se termine demain": "Your Adobe Acrobat trial ends tomorrow", "Dès le 4 déc. : 14,99 $/mois.": "From Dec 4: $14.99/mo.",
    "Touche pour annuler ou garder": "Tap to cancel or keep", "maintenant": "now", "Oui": "Yes", "Non": "No", "OK": "OK",
    "Notification Mellow : l’essai d’Adobe Acrobat se termine demain": "Mellow notification: your Adobe Acrobat trial ends tomorrow",
    "Choisir": "Choose", "Terminer": "Done",
    "Mois": "Month", "Nommer ce paiement": "Name this payment", "Nomme ce paiement": "Name this payment", "Nom du paiement": "Payment name", "ex. Abonnement au gym": "e.g. Gym membership",
    "Masquer ce paiement": "Hide this payment", "Oui, c’est ça": "Yes, that’s it", "Pas sûr, demande-moi plus tard": "Not sure, ask me later", "Plus tard": "Later", "Tout est en ordre": "All set", "Ce qui est en place": "What’s in place", "suivis ·": "tracked ·", "Alerte": "Alert", "avant chaque paiement": "before every payment",
    "Rien n’est annulé": "Nothing is cancelled", "sans ton accord": "without your OK", "Voir mes abonnements": "See my subscriptions", "On ne reconnaît pas ce nom": "We don’t recognize this name",
    "dans ta liste": "in your list", "· dans ta liste": "· in your list", "Vérification": "Review", "Résultats": "Results", "Compte lié": "Account linked", "Commencer ": "Get started"
  };

  var MO = { "janv.": "Jan", "févr.": "Feb", "mars": "Mar", "avr.": "Apr", "mai": "May", "juin": "Jun", "juil.": "Jul", "août": "Aug", "sept.": "Sep", "oct.": "Oct", "nov.": "Nov", "déc.": "Dec" };
  var MN = { "janvier": "January", "février": "February", "mars": "March", "avril": "April", "mai": "May", "juin": "June", "juillet": "July", "août": "August", "septembre": "September", "octobre": "October", "novembre": "November", "décembre": "December" };
  var MOre = "janv\\.|févr\\.|mars|avr\\.|mai|juin|juil\\.|août|sept\\.|oct\\.|nov\\.|déc\\.", MNre = "janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre";
  var ord = function (n) { n = +n; var v = n % 100; return n + (v >= 11 && v <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th")); };

  // Ordered pattern rules applied when there is no exact match (and after, on the result).
  var R = [
    [/^Copié : (.+)$/, "Copied: $1"],
    [/^(.+) ajouté$/, "$1 added"], [/^(.+) confirmé$/, "$1 confirmed"],
    [/^dans ta liste$/, "in your list"], [/^· dans ta liste$/, "· in your list"],
    [/^\/mois · ajouté à tes abonnements$/, "/mo · added to your subscriptions"],
    [/^(\d+) abonnements? ajoutés?$/, function (m, n) { return n + (n > 1 ? " subscriptions added" : " subscription added"); }],
    [/^(\d+) abonnements? trouvés?$/, function (m, n) { return n + " found"; }],
    [/^(\d+) trouvés?$/, "$1 found"],
    [/^(\d+) abonnements?$/, function (m, n) { return n + (n > 1 ? " subscriptions" : " subscription"); }],
    [/^(\d+) au total$/, "$1 in total"],
    [/^Ajouter \((\d+)\)$/, "Add ($1)"],
    [/^Autoriser · (\d+) comptes?$/, function (m, n) { return "Allow · " + n + (n > 1 ? " accounts" : " account"); }],
    [/^(\d+) paiements? à confirmer$/, function (m, n) { return n + " payment" + (n > 1 ? "s" : "") + " to confirm"; }],
    [/^(\d+) paiements identiques sur 12 mois$/, "$1 identical payments over 12 months"],
    [/^\+ (\d+) paiements plus anciens, même montant$/, "+ $1 older payments, same amount"],
    [/^(\d+) sur 3 · prélevé sur ce compte$/, "$1 of 3 · charged to this account"],
    [/^(\d+) paiements récurrents ·$/, "$1 recurring payments ·"],
    [/^(\d+) que tu n’utilises peut-être pas · (.+)$/, "$1 you may not use · $2"],
    [/^Tâche (\d+) sur 3$/, "Task $1 of 3"], [/^Tâche (\d+) sur 3 : (.+)$/, function (m, n, x) { return "Task " + n + " of 3: " + (D[x] || x); }], [/^Tâche (\d+) terminée$/, "Task $1 done"],
    [/^Tâche (\d+)$/, "Task $1"], [/^Tâche (\d+) · réussie$/, "Task $1 · done"], [/^Tâche (\d+) · abandonnée$/, "Task $1 · gave up"],
    [/^(\d)\/3 · (.+)$/, function (m, n, x) { return n + "/3 · " + (D[x] || x); }],
    [/^Après celle-ci, il reste (\d+) tâches?\. On te les montre une à la fois\.$/, function (m, n) { return "After this one, " + n + " task" + (n > 1 ? "s" : "") + " left. We show them one at a time."; }],
    [/^Une question rapide sur cette tâche, puis on passe à la tâche (\d+)\.$/, "One quick question about this task, then on to task $1."],
    [/^Une question rapide sur cette tâche, puis c’est fini\.$/, "One quick question about this task, then you’re done."],
    [/^Bien joué\. (.+)$/, "Well done. $1"],
    [/^Paid with (.+)$/, "Paid with $1"], [/^Payé avec (.+)$/, "Paid with $1"], [/^Prélevé sur (.+)$/, "Charged to $1"],
    [/^Créer « (.+) »$/, "Create “$1”"],
    [/^(\d+) paiements? confirmés?(?:, (\d+) pour plus tard)?\.$/, function (m, a, b) { return a + " payment" + (a > 1 ? "s" : "") + " confirmed" + (b ? ", " + b + " for later" : "") + "."; }],
    [/^Oui, c’est (.+)$/, "Yes, it’s $1"],
    [/^(.+) · (\$[\d.,]+)\/mo$/, null],
    [/^Copier (.+)$/, function (m, x) { return "Copy " + (D[x] || x); }],
    [/^Connexion à (.+)$/, "Connecting to $1"], [/^Comptes de (.+)$/, "$1 accounts"], [/^Plaid transmet les données de (.+) à Mellow$/, "Plaid passes $1’s data to Mellow"],
    [/^En touchant Autoriser, je demande à (.+) de partager les informations de mes comptes avec Mellow, via Plaid, jusqu’à l’expiration de l’accès ou jusqu’à ce que je demande l’arrêt\.$/, "By tapping Allow, I ask $1 to share my account information with Mellow, through Plaid, until access expires or I ask it to stop."],
    [/^Révoque en tout temps dans l’app (.+), sur (.+) ou dans Mellow, sous Réglages\.$/, "Revoke any time in the $1 app, on $2 or in Mellow under Settings."],
    [/^Connexion à (.+) · (.+)$/, "Connecting to $1 · $2"],
    [/^Calendrier de (.+)$/, "Calendar for $1"],
    [/^(\d+) (\S+) · (.+)$/, null]
  ];
  // Phrase fragments (substring replace) applied last.
  var P = [
    [/Renouvelle le /g, "Renews "], [/renouvelle le /g, "renews "], [/ par mois/g, " per month"], [/ par an/g, " per year"],
    [/ · fin de l’essai/g, " · trial ends"], [/Annulation en cours/g, "Cancellation in progress"], [/Chaque mois/g, "Every month"], [/Une fois par an/g, "Once a year"],
    [/Essai gratuit/g, "Free trial"], [/Ajouté par toi/g, "Added by you"], [/ · annuel/g, " · yearly"], [/ · une fois par an/g, " · once a year"],
    [/ ·\s*(\d+) /g, " · $1 "], [/ · ajouté à tes abonnements/g, " · added to your subscriptions"], [/ · dans ta liste/g, " · in your list"], [/ pour plus tard/g, " for later"]
  ];

  function num(x) { return x.replace(/[\s ]/g, ",").replace(/,(\d{2})$/, ".$1"); }
  function fmtMoney(s) {
    // 1 234,56 $  /  16,49 $  /  412 $  -> $1,234.56 etc.
    s = s.replace(/(\d[\d\s ]*),(\d{2})\s?\$/g, function (m, a, b) { return "$" + a.replace(/[\s ]/g, ",") + "." + b; });
    s = s.replace(/(\d[\d\s ]*)\s\$(?!\w)/g, function (m, a) { return "$" + a.replace(/[\s ]/g, ","); });
    s = s.replace(/(−)(\d+),(\d{2})/g, "$1$2.$3");
    s = s.replace(/^(\d+),(\d{2})$/, "$1.$2");
    return s;
  }
  function fmtDates(s) {
    s = s.replace(new RegExp("(\\d{1,2}) (" + MOre + ") (\\d{4})", "g"), function (m, d, mo, y) { return MO[mo] + " " + d + ", " + y; });
    s = s.replace(new RegExp("(\\d{1,2}) (" + MOre + ")", "g"), function (m, d, mo) { return MO[mo] + " " + d; });
    s = s.replace(new RegExp("^(\\d{1,2}) (" + MNre + ")$", ""), function (m, d, mo) { return MN[mo] + " " + d; });
    s = s.replace(new RegExp("(" + MNre + ") (\\d{4})", "g"), function (m, mo, y) { return MN[mo] + " " + y; });
    s = s.replace(new RegExp("^(\\d{1,2}) (" + MNre + ") : (.+)$"), function (m, d, mo, rest) { return MN[mo] + " " + d + ": " + rest; });
    s = s.replace(/vers le (\d+)/g, function (m, n) { return "around the " + ord(n); });
    return s;
  }
  var KEYS = null;
  function subPhrases(t) {
    if (!KEYS) KEYS = Object.keys(D).filter(function (k) { return k.length >= 5 && k !== D[k]; }).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i], at = t.indexOf(k);
      if (at < 0) continue;
      var pre = at ? t.charAt(at - 1) : "", post = t.charAt(at + k.length);
      if (/[A-Za-zÀ-ÿ]/.test(pre) || /[A-Za-zÀ-ÿ]/.test(post)) continue;
      t = t.split(k).join(D[k]);
    }
    return t;
  }
  var cache = Object.create(null);
  function tr(s) {
    if (s in cache) return cache[s];
    var out = s;
    if (Object.prototype.hasOwnProperty.call(D, s)) out = D[s];
    else {
      var t = s;
      for (var i = 0; i < R.length; i++) {
        if (!R[i][1] && R[i][1] !== "") continue;
        var re = R[i][0];
        if (re.test(t)) { t = t.replace(re, R[i][1]); break; }
      }
      t = fmtDates(t);
      for (var j = 0; j < P.length; j++) t = t.replace(P[j][0], P[j][1]);
      t = fmtMoney(t);
      t = t.replace(/\/mois/g, "/mo").replace(/\/an(?![a-zé])/g, "/yr");
      if (/[éèêàâîôûçœ]|\b(le|la|les|de|du|des|un|une|ton|tes|pour|et|sur|dans|par|avec|pas|mois)\b/i.test(t)) t = subPhrases(t);
      // second pass on pieces that still have a dictionary hit after rewriting (e.g. "Payé avec Compte chèques ····4821")
      t = t.replace(/(Paid with |Charged to )(.+)$/, function (m, a, b) { return a + (Object.prototype.hasOwnProperty.call(D, b.replace(/ ·{4}\d+$/, "")) ? D[b.replace(/ ·{4}\d+$/, "")] + (b.match(/ ·{4}\d+$/) || [""])[0] : b); });
      t = t.replace(/^(Compte chèques|Compte épargne|Carte de crédit Visa|Carte de crédit Mastercard|Carte de crédit) (····\d+)$/, function (m, a, b) { return D[a] + " " + b; });
      t = t.replace(/^(Chèques|Épargne|Carte de crédit) · (····\d+)$/, function (m, a, b) { return D[a] + " · " + b; });
      t = t.replace(/^(.+), (\$[\d,.]+) per (month|year), (.+)$/, "$1, $2 per $3, $4");
      out = t;
    }
    cache[s] = out; return out;
  }
  window.tr = tr;

  var ATTRS = ["aria-label", "placeholder", "title", "alt"];
  function inDev(n) { var e = n.nodeType === 1 ? n : n.parentElement; return e && e.closest && e.closest("#dev"); }
  function fixText(n) {
    if (inDev(n)) return;
    var v = n.nodeValue; if (!v || !v.trim()) return;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v), r = tr(m[2]);
    if (r !== m[2]) n.nodeValue = m[1] + r + m[3];
  }
  function fixEl(e) {
    if (inDev(e)) return;
    for (var i = 0; i < ATTRS.length; i++) { var v = e.getAttribute && e.getAttribute(ATTRS[i]); if (v) { var r = tr(v); if (r !== v) e.setAttribute(ATTRS[i], r); } }
  }
  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName)) return;
    fixEl(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) { if (n.parentElement && n.parentElement.tagName !== "TEXTAREA" && n.parentElement.tagName !== "SCRIPT" && n.parentElement.tagName !== "STYLE") fixText(n); } else fixEl(n); }
  }
  var mo = null;
  function start() {
    if (mo) return;
    document.documentElement.lang = "en";
    document.title = tr(document.title);
    var md = document.querySelector('meta[name="description"]'); if (md) md.content = "Interactive prototype of Mellow, an app that finds your subscriptions and cancels them for you. User-test version.";
    walk(document.body);
    mo = new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") { if (m.target.parentElement && m.target.parentElement.tagName !== "TEXTAREA") fixText(m.target); }
        else if (m.type === "attributes") fixEl(m.target);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  window.setLang = function (l) { window.LANG = l; if (l === "en") start(); else document.documentElement.lang = "fr"; };
  if (window.LANG === "en") start();
})();
