/*
 * Calendrier musulman — textes en français, anglais et arabe.
 * Pour ajouter une langue : copier le bloc "fr", traduire chaque valeur,
 * garder les clés et les marques {d} (jour) et {y} (année) telles quelles.
 * Les explications religieuses sont à faire relire : voir docs/relecture-textes.md.
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM_LANGUES = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  return {
    fr: {
      nom: "Français", locale: "fr-FR", dir: "ltr",
      mois: ["Mouharram", "Safar", "Rabi' al-awwal", "Rabi' ath-thani", "Joumada al-oula", "Joumada ath-thania", "Rajab", "Cha'bane", "Ramadan", "Chawwal", "Dhou al-qi'da", "Dhou al-hijja"],
      notes: { 1: "mois sacré, meilleur mois pour jeûner après le Ramadan", 7: "mois sacré", 8: "le Prophète ﷺ y jeûnait plus qu'en tout autre mois hors Ramadan", 9: "mois du jeûne obligatoire et du Coran", 11: "mois sacré", 12: "mois sacré, mois du Hajj" },
      cats: { ram: "Ramadan", fete: "Fêtes", sun: "Jeûnes recommandés", int: "Jeûne interdit", nuit: "Nuits et occasions", heb: "Lundi, jeudi et vendredi", disc: "Commémorations discutées" },
      ev: {
        ram: ["Ramadan, jour {d}", "Ramadan"], dixn: ["Dix dernières nuits"], nuit: ["Nuit impaire du {d}", "Nuit du {d}"],
        qadr27: ["27e nuit, Laylat al-Qadr ?"], badr: ["Bataille de Badr"], fitr: ["Aïd al-Fitr"], interdit: ["Jeûne interdit"],
        chaw: ["6 jours de Chawwal"], dix: ["Dix premiers jours"], tarw: ["Yawm at-Tarwiya"], arafa: ["Jour de Arafat"],
        adha: ["Aïd al-Adha"], tach: ["Jours de Tachriq"], nouv: ["Nouvel an hégirien {y}", "Nouvel an hégirien"],
        tasua: ["Tassou'a"], achoura: ["Achoura"], mawlid: ["Mawlid"], isra: ["Isra wal-Mi'raj"], bara: ["Mi-Cha'bane"],
        bid: ["Jour blanc", "Jours blancs (13, 14, 15)"], lundi: ["Jeûne du lundi"], jeudi: ["Jeûne du jeudi"], jum: ["Joumou'a"]
      },
      court: {
        ram: ["Ramadan", "Ram."], fitr: ["Aïd al-Fitr", "Aïd"], adha: ["Aïd al-Adha", "Aïd"], arafa: ["Jour de Arafat", "Arafat"],
        bid: ["Jours blancs (13, 14, 15)", "Jours blancs", "Blancs"], chaw: ["6 jours de Chawwal", "6 jours", "6 j."],
        dix: ["Dix premiers jours", "10 premiers jours", "10 jours", "10 j."], dixn: ["Dix dernières nuits", "10 dernières nuits", "10 nuits"],
        qadr27: ["27e nuit, Laylat al-Qadr ?", "Laylat al-Qadr ?", "27e nuit", "27e"], nouv: ["Nouvel an hégirien", "Nouvel an"],
        isra: ["Isra wal-Mi'raj", "Isra"], tach: ["Jours de Tachriq", "Tachriq"], bara: ["Mi-Cha'bane", "Mi-Cha'b."],
        tasua: ["Tassou'a", "Tass."], achoura: ["Achoura", "Ach."], mawlid: ["Mawlid", "Mawl."],
        lundi: ["Jeûne du lundi", "Jeûne lundi", "Jeûne"], jeudi: ["Jeûne du jeudi", "Jeûne jeudi", "Jeûne"]
      },
      desc: {
        ram: "4e pilier de l'islam. Jeûne de l'aube au coucher du soleil, obligatoire pour tout musulman pubère, sain d'esprit et en capacité (malades et voyageurs rattrapent plus tard).",
        dixn: "Les dix dernières nuits du Ramadan : le Prophète ﷺ y redoublait d'efforts et faisait la retraite spirituelle (i'tikaf) à la mosquée (Boukhari, Muslim). La 21e nuit commence au coucher du soleil le 20.",
        qadr: "Laylat al-Qadr est « meilleure que mille mois » (sourate 97). On la recherche dans les nuits impaires des dix derniers jours ; chaque nuit commence au coucher du soleil la veille.",
        badr: "Anniversaire de la bataille de Badr (an 2 de l'Hégire). Simple commémoration, sans rite particulier.",
        fitr: "Fête de la rupture du jeûne. La zakat al-fitr se verse avant la prière de l'Aïd. Jeûner ce jour est interdit.",
        chaw: "Jeûner six jours de Chawwal après le Ramadan équivaut au jeûne de toute l'année (hadith rapporté par Muslim). Ils peuvent être consécutifs ou non, dès le 2 Chawwal.",
        dix: "Les dix premiers jours de Dhou al-hijja sont les meilleurs jours de l'année pour les bonnes œuvres (Boukhari). Jeûne recommandé du 1er au 9 ; on multiplie le takbir et le dhikr.",
        tarw: "Yawm at-Tarwiya : les pèlerins se rendent à Mina. Pour les autres, jour de jeûne recommandé parmi les dix premiers jours.",
        arafa: "Pour qui n'est pas en pèlerinage, ce jeûne expie les péchés de l'année passée et de l'année à venir (Muslim). Meilleur jour pour l'invocation.",
        adha: "Fête du sacrifice. Prière de l'Aïd, puis sacrifice (oudhiya) possible jusqu'au coucher du soleil du 13. Jeûner ce jour est interdit.",
        tach: "Jours de Tachriq : « jours où l'on mange, boit et évoque Allah » (Muslim). Jeûne interdit. Takbir après les prières.",
        nouv: "Début de l'année hégirienne, en souvenir de l'Hégire de 622. Pas de rite particulier ; Mouharram est le meilleur mois pour jeûner après le Ramadan (Muslim).",
        tasua: "Tassou'a : il est recommandé de jeûner le 9 avec Achoura, pour se distinguer (Muslim).",
        achoura: "Le jeûne d'Achoura expie les péchés de l'année passée (Muslim). Jour où Allah sauva Moïse de Pharaon.",
        bid: "Les jours blancs : jeûner trois jours par mois équivaut à jeûner toute l'année ; le Prophète ﷺ recommandait les 13, 14 et 15 (Nasa'i, Tirmidhi).",
        lj: "Le Prophète ﷺ jeûnait le lundi et le jeudi, jours où les œuvres sont présentées à Allah (Tirmidhi).",
        jum: "Prière du Joumou'a, obligatoire pour les hommes. Lecture recommandée de la sourate al-Kahf. Il est déconseillé de jeûner le vendredi seul.",
        mawlid: "Naissance du Prophète ﷺ, célébrée par certains. La date et la célébration font l'objet de divergences entre savants.",
        isra: "Voyage nocturne et ascension (al-Isra wal-Mi'raj). La date exacte n'est pas établie ; commémorée par certains.",
        bara: "Nuit du milieu de Cha'bane (Laylat al-Bara'a), honorée par certains. Les avis divergent sur ses mérites particuliers."
      },
      sources: { calcul: "Calcul Umm al-Qura", arabie: "Arabie saoudite", france: "France", belgique: "Belgique", maroc: "Maroc", algerie: "Algérie", tunisie: "Tunisie" },
      ui: {
        titre: "Calendrier musulman", auteur: "Créé par Haytham", installer: "Installer", reglages: "Réglages", fermer: "Fermer",
        tJour: "Jour", tMois: "Mois", tJeunes: "Jeûnes", tAvenir: "À venir",
        retour: "Revenir à aujourd'hui", partager: "Partager", copie: "Lien copié", aujourdhui: "Aujourd'hui",
        moisPrec: "Mois précédent", moisSuiv: "Mois suivant", et: "et", ceMois: "Ce mois-ci", aucunMois: "Pas d'événement ce mois-ci avec ces réglages.",
        aucunJour: "Pas d'événement particulier ce jour.", aVenir: "À venir", aucunAvenir: "Aucun événement avec ces réglages.",
        divergence: "divergence", jour: "jour", jours: "jours", demain: "demain", dansJ: "dans {n} j", nJours: "{n} jours",
        premier: "1er", nieme: "{n}e", frise: "Jours du mois lunaire", lune: "Phase de la lune",
        legRam: "Ramadan", legFete: "Fête", legSun: "Jeûne recommandé", legInt: "Jeûne interdit", legNuit: "Nuit ou occasion", legLj: "Jeûne du lundi et du jeudi",
        foot: "Dates calculées avec le calendrier Umm al-Qura et corrigées par les annonces enregistrées dans le projet. Un début de mois peut changer d'un jour selon l'observation du croissant : choisis l'annonce que tu suis dans les réglages.",
        // suivi
        monJeune: "Mon jeûne", jeune: "J'ai jeûné", rattrapage: "Rattrapage du Ramadan", nonJeune: "Pas jeûné, à rattraper", effacer: "Effacer",
        interditJ: "Jeûner ce jour est interdit.", futur: "Tu pourras noter ton jeûne quand ce jour sera arrivé.",
        mesJeunes: "Mes jeûnes", aRattraper: "Jours de Ramadan à rattraper", aRattraperAide: "Les jours notés « pas jeûné » pendant le Ramadan, moins les rattrapages. Ajuste avec + et − pour les années précédentes.",
        bilan: "Cette année hégirienne ({y})", bLj: "Lundis et jeudis", bBid: "Jours blancs", bChaw: "Jours de Chawwal", bArafa: "Jour de Arafat", bAchoura: "Achoura et Tassou'a", bDix: "Dix premiers jours", bTotal: "Jeûnes surérogatoires", bRam: "Jours de Ramadan jeûnés",
        oui: "oui", non: "non", sauvegarde: "Sauvegarde", sauvegardeAide: "Tes jeûnes restent sur cet appareil. Exporte-les pour les garder ou les passer sur un autre téléphone.",
        exporter: "Exporter mes jeûnes", exportOk: "Sauvegarde prête : garde le fichier en lieu sûr.", exportCopie: "Sauvegarde copiée : colle-la dans une note pour la garder.", importer: "Importer", importOk: "{n} jours importés.", importKo: "Fichier illisible : choisis un fichier exporté depuis ce calendrier.", moins: "Retirer un jour", plus: "Ajouter un jour",
        // réglages
        langue: "Langue", annonces: "Annonces suivies", annoncesAide: "Le pays dont tu suis l'annonce du début des mois.", nbAnnonces: "{n} annonce(s) enregistrée(s), la dernière : {m}.", aucuneAnnonce: "Aucune annonce enregistrée pour l'instant : les dates suivent le calcul.",
        signaler: "Signaler une annonce", decalage: "Décalage personnel", decalageAide: "Si ta mosquée a commencé le mois un jour avant ou après, décale toutes les dates ici.",
        avant: "Un jour avant", calcul: "Aucun", apres: "Un jour après", afficher: "Afficher",
        agenda: "Agenda du téléphone", agendaAide: "Un lien qui relie ton agenda au calendrier : tous les événements y apparaissent, lundis, jeudis et vendredis compris, et les dates corrigées après l'observation du croissant arrivent toutes seules.", abonnerGoogle: "Ajouter à Google Agenda", aboAide: "Le bouton ouvre Google Agenda : connecte-toi puis confirme l'ajout.", ouCopie: "Sur iPhone, Mac ou Outlook, copie l'adresse puis ajoute-la comme calendrier avec abonnement (sur iPhone : Réglages, Calendrier, Comptes, Ajouter un compte, Autre) :",
        copier: "Copier", copiee: "Copiée", selection: "Sélectionnée", rappel: "Rappel la veille à 20 h", inclureLj: "Inclure les lundis et jeudis",
        fichierAide: "Tu peux aussi télécharger un fichier à importer une fois. Il ne recevra pas les corrections.", periode: "Période",
        an: "1 an", ans: "{n} ans", telecharger: "Télécharger le fichier .ics", evPrets: "{n} événements prêts. Ouvre le fichier pour les ajouter à ton agenda.",
        evCopies: "Téléchargement impossible ici : le contenu du fichier ({n} événements) a été copié.", exportKo: "Export impossible dans cette vue.",
        apropos: "À propos", aproposT: "Projet libre et gratuit, sans publicité ni traceur. Code source, corrections et annonces :",
        instT: "Installer le calendrier", instTxt: "Garde-le sur ton écran d'accueil : il s'ouvre en un geste et fonctionne sans connexion.", instIos: "Touche Partager dans Safari, puis « Sur l'écran d'accueil ».", plusTard: "Plus tard", compris: "J'ai compris",
        dows: ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."]
      }
    },

    en: {
      nom: "English", locale: "en-GB", dir: "ltr",
      mois: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhira", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qa'dah", "Dhu al-Hijjah"],
      notes: { 1: "sacred month, the best month to fast after Ramadan", 7: "sacred month", 8: "the Prophet ﷺ fasted more in it than in any month other than Ramadan", 9: "month of obligatory fasting and of the Qur'an", 11: "sacred month", 12: "sacred month, month of Hajj" },
      cats: { ram: "Ramadan", fete: "Eids", sun: "Recommended fasts", int: "Fasting forbidden", nuit: "Nights and occasions", heb: "Monday, Thursday and Friday", disc: "Disputed commemorations" },
      ev: {
        ram: ["Ramadan, day {d}", "Ramadan"], dixn: ["Last ten nights"], nuit: ["Odd night {d}", "Night {d}"],
        qadr27: ["27th night, Laylat al-Qadr?"], badr: ["Battle of Badr"], fitr: ["Eid al-Fitr"], interdit: ["Fasting forbidden"],
        chaw: ["Six days of Shawwal"], dix: ["First ten days"], tarw: ["Day of Tarwiyah"], arafa: ["Day of Arafah"],
        adha: ["Eid al-Adha"], tach: ["Days of Tashriq"], nouv: ["Islamic New Year {y}", "Islamic New Year"],
        tasua: ["Tasu'a"], achoura: ["Ashura"], mawlid: ["Mawlid"], isra: ["Isra and Mi'raj"], bara: ["Mid-Sha'ban"],
        bid: ["White day", "White days (13, 14, 15)"], lundi: ["Monday fast"], jeudi: ["Thursday fast"], jum: ["Jumu'ah"]
      },
      court: {
        ram: ["Ramadan", "Ram."], fitr: ["Eid al-Fitr", "Eid"], adha: ["Eid al-Adha", "Eid"], arafa: ["Day of Arafah", "Arafah"],
        bid: ["White days (13, 14, 15)", "White days", "White"], chaw: ["Six days of Shawwal", "6 days", "6 d."],
        dix: ["First ten days", "10 days", "10 d."], dixn: ["Last ten nights", "10 nights"],
        qadr27: ["27th night, Laylat al-Qadr?", "Laylat al-Qadr?", "27th night", "27th"], nouv: ["Islamic New Year", "New Year"],
        isra: ["Isra and Mi'raj", "Isra"], tach: ["Days of Tashriq", "Tashriq"], bara: ["Mid-Sha'ban", "Mid-Sha'b."],
        tasua: ["Tasu'a"], achoura: ["Ashura"], mawlid: ["Mawlid"],
        lundi: ["Monday fast", "Fast"], jeudi: ["Thursday fast", "Fast"]
      },
      desc: {
        ram: "Fourth pillar of Islam. Fasting from dawn to sunset, obligatory for every adult Muslim who is sane and able (the sick and travellers make up the days later).",
        dixn: "The last ten nights of Ramadan: the Prophet ﷺ strove hardest in them and made spiritual retreat (i'tikaf) in the mosque (Bukhari, Muslim). The 21st night begins at sunset on the 20th.",
        qadr: "Laylat al-Qadr is \"better than a thousand months\" (Surah 97). It is sought in the odd nights of the last ten days; each night begins at sunset the evening before.",
        badr: "Anniversary of the Battle of Badr (year 2 AH). A remembrance only, with no particular rite.",
        fitr: "Festival of breaking the fast. Zakat al-Fitr is paid before the Eid prayer. Fasting on this day is forbidden.",
        chaw: "Fasting six days of Shawwal after Ramadan is like fasting the whole year (hadith reported by Muslim). They may be consecutive or not, from 2 Shawwal.",
        dix: "The first ten days of Dhu al-Hijjah are the best days of the year for good deeds (Bukhari). Fasting is recommended from the 1st to the 9th, with much takbir and dhikr.",
        tarw: "Day of Tarwiyah: the pilgrims go to Mina. For others, a recommended fast within the first ten days.",
        arafa: "For those not on pilgrimage, this fast expiates the sins of the past year and the coming year (Muslim). The best day for supplication.",
        adha: "Festival of sacrifice. Eid prayer, then the sacrifice (udhiyah) may be made until sunset on the 13th. Fasting on this day is forbidden.",
        tach: "Days of Tashriq: \"days of eating, drinking and remembering Allah\" (Muslim). Fasting is forbidden. Takbir after the prayers.",
        nouv: "Start of the Hijri year, in memory of the Hijrah of 622. No particular rite; Muharram is the best month for fasting after Ramadan (Muslim).",
        tasua: "Tasu'a: it is recommended to fast the 9th together with Ashura, to differ from others (Muslim).",
        achoura: "Fasting Ashura expiates the sins of the past year (Muslim). The day Allah saved Moses from Pharaoh.",
        bid: "The white days: fasting three days a month is like fasting the whole year; the Prophet ﷺ recommended the 13th, 14th and 15th (Nasa'i, Tirmidhi).",
        lj: "The Prophet ﷺ fasted on Mondays and Thursdays, the days when deeds are presented to Allah (Tirmidhi).",
        jum: "Friday prayer, obligatory for men. Reading Surah al-Kahf is recommended. Singling out Friday alone for fasting is disliked.",
        mawlid: "Birth of the Prophet ﷺ, celebrated by some. Its date and its celebration are matters of scholarly disagreement.",
        isra: "The Night Journey and Ascension (al-Isra wal-Mi'raj). The exact date is not established; commemorated by some.",
        bara: "The night of mid-Sha'ban (Laylat al-Bara'ah), honoured by some. Scholars differ on its particular merits."
      },
      sources: { calcul: "Umm al-Qura calculation", arabie: "Saudi Arabia", france: "France", belgique: "Belgium", maroc: "Morocco", algerie: "Algeria", tunisie: "Tunisia" },
      ui: {
        titre: "Muslim calendar", auteur: "Created by Haytham", installer: "Install", reglages: "Settings", fermer: "Close",
        tJour: "Day", tMois: "Month", tJeunes: "Fasts", tAvenir: "Upcoming",
        retour: "Back to today", partager: "Share", copie: "Link copied", aujourdhui: "Today",
        moisPrec: "Previous month", moisSuiv: "Next month", et: "and", ceMois: "This month", aucunMois: "No events this month with these settings.",
        aucunJour: "Nothing in particular on this day.", aVenir: "Upcoming", aucunAvenir: "No events with these settings.",
        divergence: "disputed", jour: "day", jours: "days", demain: "tomorrow", dansJ: "in {n} d", nJours: "{n} days",
        premier: "1st", nieme: "{n}th", frise: "Days of the lunar month", lune: "Moon phase",
        legRam: "Ramadan", legFete: "Eid", legSun: "Recommended fast", legInt: "Fasting forbidden", legNuit: "Night or occasion", legLj: "Monday and Thursday fast",
        foot: "Dates calculated with the Umm al-Qura calendar and corrected by the announcements recorded in the project. A month may start a day earlier or later depending on the moon sighting: choose the announcement you follow in the settings.",
        monJeune: "My fast", jeune: "I fasted", rattrapage: "Making up Ramadan", nonJeune: "Did not fast, to make up", effacer: "Clear",
        interditJ: "Fasting on this day is forbidden.", futur: "You can record your fast once this day has come.",
        mesJeunes: "My fasts", aRattraper: "Ramadan days to make up", aRattraperAide: "Days marked \"did not fast\" during Ramadan, minus the make-up days. Adjust with + and − for previous years.",
        bilan: "This Hijri year ({y})", bLj: "Mondays and Thursdays", bBid: "White days", bChaw: "Days of Shawwal", bArafa: "Day of Arafah", bAchoura: "Ashura and Tasu'a", bDix: "First ten days", bTotal: "Voluntary fasts", bRam: "Ramadan days fasted",
        oui: "yes", non: "no", sauvegarde: "Backup", sauvegardeAide: "Your fasts stay on this device. Export them to keep them or move them to another phone.",
        exporter: "Export my fasts", exportOk: "Backup ready: keep the file somewhere safe.", exportCopie: "Backup copied: paste it into a note to keep it.", importer: "Import", importOk: "{n} days imported.", importKo: "Unreadable file: choose a file exported from this calendar.", moins: "Remove a day", plus: "Add a day",
        langue: "Language", annonces: "Announcements followed", annoncesAide: "The country whose announcement of the start of the month you follow.", nbAnnonces: "{n} announcement(s) recorded, latest: {m}.", aucuneAnnonce: "No announcement recorded yet: dates follow the calculation.",
        signaler: "Report an announcement", decalage: "Personal offset", decalageAide: "If your mosque started the month a day earlier or later, shift every date here.",
        avant: "A day earlier", calcul: "None", apres: "A day later", afficher: "Show",
        agenda: "Phone calendar", agendaAide: "A link that connects your calendar to this one: every event appears, Mondays, Thursdays and Fridays included, and dates corrected after the moon sighting arrive on their own.", abonnerGoogle: "Add to Google Calendar", aboAide: "The button opens Google Calendar: sign in, then confirm.", ouCopie: "On iPhone, Mac or Outlook, copy the address and add it as a subscribed calendar (on iPhone: Settings, Calendar, Accounts, Add Account, Other):",
        copier: "Copy", copiee: "Copied", selection: "Selected", rappel: "Reminder the evening before at 8 pm", inclureLj: "Include Mondays and Thursdays",
        fichierAide: "You can also download a file to import once. It will not receive corrections.", periode: "Period",
        an: "1 year", ans: "{n} years", telecharger: "Download the .ics file", evPrets: "{n} events ready. Open the file to add them to your calendar.",
        evCopies: "Download not possible here: the file content ({n} events) has been copied.", exportKo: "Export not possible in this view.",
        apropos: "About", aproposT: "Free and open project, no ads and no trackers. Source code, corrections and announcements:",
        instT: "Install the calendar", instTxt: "Keep it on your home screen: it opens in one tap and works offline.", instIos: "Tap Share in Safari, then \"Add to Home Screen\".", plusTard: "Later", compris: "Got it",
        dows: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      }
    },

    ar: {
      nom: "العربية", locale: "ar-u-nu-latn", dir: "rtl",
      mois: ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"],
      notes: { 1: "شهر حرام، وأفضل الصيام بعد رمضان", 7: "شهر حرام", 8: "كان النبي ﷺ يكثر فيه الصيام أكثر من غيره بعد رمضان", 9: "شهر الصيام والقرآن", 11: "شهر حرام", 12: "شهر حرام، شهر الحج" },
      cats: { ram: "رمضان", fete: "الأعياد", sun: "الصيام المستحب", int: "صيام محرم", nuit: "الليالي والمناسبات", heb: "الاثنين والخميس والجمعة", disc: "مناسبات مختلف فيها" },
      ev: {
        ram: ["رمضان، اليوم {d}", "رمضان"], dixn: ["العشر الأواخر"], nuit: ["الليلة الوترية {d}", "ليلة {d}"],
        qadr27: ["ليلة السابع والعشرين، ليلة القدر؟"], badr: ["غزوة بدر"], fitr: ["عيد الفطر"], interdit: ["يحرم الصيام"],
        chaw: ["ست من شوال"], dix: ["عشر ذي الحجة"], tarw: ["يوم التروية"], arafa: ["يوم عرفة"],
        adha: ["عيد الأضحى"], tach: ["أيام التشريق"], nouv: ["رأس السنة الهجرية {y}", "رأس السنة الهجرية"],
        tasua: ["تاسوعاء"], achoura: ["عاشوراء"], mawlid: ["المولد النبوي"], isra: ["الإسراء والمعراج"], bara: ["ليلة النصف من شعبان"],
        bid: ["من الأيام البيض", "الأيام البيض"], lundi: ["صيام الاثنين"], jeudi: ["صيام الخميس"], jum: ["الجمعة"]
      },
      court: {
        ram: ["رمضان"], fitr: ["عيد الفطر", "العيد"], adha: ["عيد الأضحى", "العيد"], arafa: ["يوم عرفة", "عرفة"],
        bid: ["الأيام البيض", "البيض"], chaw: ["ست من شوال", "ست شوال"], dix: ["عشر ذي الحجة", "العشر"], dixn: ["العشر الأواخر", "العشر"],
        qadr27: ["ليلة السابع والعشرين، ليلة القدر؟", "ليلة القدر؟", "ليلة 27"], nouv: ["رأس السنة الهجرية", "رأس السنة"],
        isra: ["الإسراء والمعراج", "الإسراء"], tach: ["أيام التشريق", "التشريق"], bara: ["ليلة النصف من شعبان", "نصف شعبان"],
        tasua: ["تاسوعاء"], achoura: ["عاشوراء"], mawlid: ["المولد النبوي", "المولد"],
        lundi: ["صيام الاثنين", "صيام"], jeudi: ["صيام الخميس", "صيام"]
      },
      desc: {
        ram: "الركن الرابع من أركان الإسلام. صيام من الفجر إلى غروب الشمس، واجب على كل مسلم بالغ عاقل قادر، ويقضي المريض والمسافر لاحقًا.",
        dixn: "العشر الأواخر من رمضان: كان النبي ﷺ يجتهد فيها ويعتكف في المسجد (البخاري ومسلم). تبدأ ليلة الحادي والعشرين بغروب شمس اليوم العشرين.",
        qadr: "ليلة القدر خير من ألف شهر (سورة القدر). تُلتمس في الليالي الوترية من العشر الأواخر، وتبدأ كل ليلة بغروب شمس اليوم الذي قبلها.",
        badr: "ذكرى غزوة بدر (السنة الثانية للهجرة). ذكرى فقط، دون عبادة مخصوصة.",
        fitr: "عيد الفطر. تُخرج زكاة الفطر قبل صلاة العيد. يحرم صيام هذا اليوم.",
        chaw: "من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر (رواه مسلم). يجوز صيامها متتابعة أو متفرقة ابتداءً من الثاني من شوال.",
        dix: "عشر ذي الحجة أفضل أيام السنة للعمل الصالح (البخاري). يُستحب صيام الأيام التسعة الأولى والإكثار من التكبير والذكر.",
        tarw: "يوم التروية: يتوجه الحجاج إلى منى. ولغير الحاج يوم صيام مستحب من أيام العشر.",
        arafa: "صيام يوم عرفة لغير الحاج يكفّر السنة الماضية والباقية (رواه مسلم). وهو أفضل أيام الدعاء.",
        adha: "عيد الأضحى. صلاة العيد ثم الأضحية حتى غروب شمس اليوم الثالث عشر. يحرم صيام هذا اليوم.",
        tach: "أيام التشريق «أيام أكل وشرب وذكر لله» (رواه مسلم). يحرم صيامها، ويُسن التكبير بعد الصلوات.",
        nouv: "بداية السنة الهجرية تذكيرًا بالهجرة سنة 622. لا عبادة مخصوصة، وشهر المحرم أفضل الصيام بعد رمضان (رواه مسلم).",
        tasua: "تاسوعاء: يُستحب صيام التاسع مع عاشوراء مخالفةً لأهل الكتاب (رواه مسلم).",
        achoura: "صيام عاشوراء يكفّر السنة الماضية (رواه مسلم). وهو اليوم الذي نجّى الله فيه موسى من فرعون.",
        bid: "الأيام البيض: صيام ثلاثة أيام من كل شهر كصيام الدهر، وكان النبي ﷺ يوصي بالثالث عشر والرابع عشر والخامس عشر (النسائي والترمذي).",
        lj: "كان النبي ﷺ يصوم الاثنين والخميس، وفيهما تُعرض الأعمال على الله (الترمذي).",
        jum: "صلاة الجمعة واجبة على الرجال. تُستحب قراءة سورة الكهف، ويُكره إفراد يوم الجمعة بالصيام.",
        mawlid: "ذكرى مولد النبي ﷺ، يحتفل بها بعض المسلمين. وفي تاريخه والاحتفال به خلاف بين العلماء.",
        isra: "رحلة الإسراء والمعراج. تاريخها الدقيق غير ثابت، ويحييها بعض المسلمين.",
        bara: "ليلة النصف من شعبان، يعظّمها بعض المسلمين، واختلف العلماء في فضلها الخاص."
      },
      sources: { calcul: "حساب أم القرى", arabie: "السعودية", france: "فرنسا", belgique: "بلجيكا", maroc: "المغرب", algerie: "الجزائر", tunisie: "تونس" },
      ui: {
        titre: "التقويم الإسلامي", auteur: "من إعداد هيثم", installer: "تثبيت", reglages: "الإعدادات", fermer: "إغلاق",
        tJour: "اليوم", tMois: "الشهر", tJeunes: "الصيام", tAvenir: "القادم",
        retour: "العودة إلى اليوم", partager: "مشاركة", copie: "تم نسخ الرابط", aujourdhui: "اليوم",
        moisPrec: "الشهر السابق", moisSuiv: "الشهر التالي", et: "و", ceMois: "هذا الشهر", aucunMois: "لا مناسبات هذا الشهر بهذه الإعدادات.",
        aucunJour: "لا مناسبة خاصة في هذا اليوم.", aVenir: "القادم", aucunAvenir: "لا مناسبات بهذه الإعدادات.",
        divergence: "مختلف فيه", jour: "يوم", jours: "أيام", demain: "غدًا", dansJ: "بعد {n} يوم", nJours: "{n} أيام",
        premier: "1", nieme: "{n}", frise: "أيام الشهر القمري", lune: "طور القمر",
        legRam: "رمضان", legFete: "عيد", legSun: "صيام مستحب", legInt: "صيام محرم", legNuit: "ليلة أو مناسبة", legLj: "صيام الاثنين والخميس",
        foot: "التواريخ محسوبة بتقويم أم القرى ومصححة بالإعلانات المسجلة في المشروع. قد يتقدم بدء الشهر أو يتأخر يومًا حسب رؤية الهلال: اختر الإعلان الذي تتبعه في الإعدادات.",
        monJeune: "صيامي", jeune: "صمت", rattrapage: "قضاء رمضان", nonJeune: "لم أصم، للقضاء", effacer: "مسح",
        interditJ: "يحرم صيام هذا اليوم.", futur: "يمكنك تسجيل صيامك عندما يحين هذا اليوم.",
        mesJeunes: "صيامي", aRattraper: "أيام رمضان للقضاء", aRattraperAide: "الأيام المسجلة «لم أصم» في رمضان، ناقص أيام القضاء. عدّل بـ + و − للسنوات السابقة.",
        bilan: "هذه السنة الهجرية ({y})", bLj: "الاثنين والخميس", bBid: "الأيام البيض", bChaw: "أيام شوال", bArafa: "يوم عرفة", bAchoura: "عاشوراء وتاسوعاء", bDix: "عشر ذي الحجة", bTotal: "صيام التطوع", bRam: "أيام رمضان المصومة",
        oui: "نعم", non: "لا", sauvegarde: "نسخة احتياطية", sauvegardeAide: "يبقى صيامك على هذا الجهاز. صدّره لتحتفظ به أو تنقله إلى هاتف آخر.",
        exporter: "تصدير صيامي", exportOk: "النسخة الاحتياطية جاهزة: احفظ الملف في مكان آمن.", exportCopie: "تم نسخ النسخة الاحتياطية: الصقها في ملاحظة للاحتفاظ بها.", importer: "استيراد", importOk: "تم استيراد {n} يوم.", importKo: "ملف غير مقروء: اختر ملفًا مصدّرًا من هذا التقويم.", moins: "إنقاص يوم", plus: "إضافة يوم",
        langue: "اللغة", annonces: "الإعلان المتبع", annoncesAide: "البلد الذي تتبع إعلانه لبداية الشهر.", nbAnnonces: "{n} إعلان مسجل، آخرها: {m}.", aucuneAnnonce: "لا إعلان مسجل بعد: التواريخ تتبع الحساب.",
        signaler: "الإبلاغ عن إعلان", decalage: "تعديل شخصي", decalageAide: "إذا بدأ مسجدك الشهر قبل يوم أو بعده، أزح كل التواريخ هنا.",
        avant: "قبل يوم", calcul: "بدون", apres: "بعد يوم", afficher: "عرض",
        agenda: "تقويم الهاتف", agendaAide: "رابط يربط تقويمك بهذا التقويم: تظهر فيه كل المناسبات بما فيها الاثنين والخميس والجمعة، وتصل التواريخ المصححة بعد رؤية الهلال تلقائيًا.", abonnerGoogle: "إضافة إلى تقويم Google", aboAide: "الزر يفتح تقويم Google: سجّل الدخول ثم أكّد الإضافة.", ouCopie: "على iPhone أو Mac أو Outlook، انسخ العنوان وأضفه كتقويم مشترك فيه (على iPhone: الإعدادات، التقويم، الحسابات، إضافة حساب، آخر):",
        copier: "نسخ", copiee: "تم النسخ", selection: "تم التحديد", rappel: "تذكير في المساء السابق الساعة 20", inclureLj: "تضمين الاثنين والخميس",
        fichierAide: "يمكنك أيضًا تنزيل ملف لاستيراده مرة واحدة. لن يتلقى التصحيحات.", periode: "المدة",
        an: "سنة", ans: "{n} سنوات", telecharger: "تنزيل ملف ‎.ics", evPrets: "{n} مناسبة جاهزة. افتح الملف لإضافتها إلى تقويمك.",
        evCopies: "التنزيل غير ممكن هنا: تم نسخ محتوى الملف ({n} مناسبة).", exportKo: "التصدير غير ممكن هنا.",
        apropos: "حول", aproposT: "مشروع حر ومجاني، بلا إعلانات ولا تتبع. الشيفرة المصدرية والتصحيحات والإعلانات:",
        instT: "تثبيت التقويم", instTxt: "ضعه على شاشتك الرئيسية: يُفتح بلمسة ويعمل دون اتصال.", instIos: "اضغط مشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».", plusTard: "لاحقًا", compris: "فهمت",
        dows: ["اثن", "ثلا", "أرب", "خمي", "جمع", "سبت", "أحد"]
      }
    }
  };
});
