# CLAUDE.md : contexte du projet pour un agent

Ce fichier explique le projet à un agent (Claude ou autre) ou à un nouveau collaborateur.

## Règles sur ce fichier (obligatoires)

1. **Lis ce fichier en priorité**, en entier, au début de chaque session et avant toute modification du projet.
2. **Mets-le à jour à chaque modification du projet**, dans le même commit que le changement : nouveau fichier, décision, comportement modifié, problème résolu ou ouvert, piste abandonnée. Un changement qui n'y figure pas est considéré comme incomplet.
3. **Il doit rester dans le dépôt GitHub**, à la racine (`CLAUDE.md`), pour être partagé avec tous les collaborateurs. Ne le déplace pas, ne le renomme pas et ne l'ajoute pas au `.gitignore`.

## En bref

**Calendrier musulman** est une application web libre (licence MIT) créée par **Haytham** (GitHub : `Yumhira`). Elle rassemble les événements de l'année d'un musulman : Ramadan, fêtes, jeûnes recommandés, jours où le jeûne est interdit, nuits importantes et jeûnes du lundi et du jeudi. Elle sert aussi à noter ses jeûnes, à suivre les jours de Ramadan à rattraper, à dire les adhkar du matin, du soir, après la prière et au coucher avec un compteur, à convertir une date, à calculer sa zakat et à apprendre les 99 noms d'Allah.

- Site : https://yumhira.github.io/calendrier-musulman/
- Dépôt : https://github.com/Yumhira/calendrier-musulman, branche `main`. GitHub Pages publie la racine de `main`.
- Langues : français (langue de référence), anglais et arabe (affiché de droite à gauche).
- Le projet ne comporte ni serveur, ni compte, ni traceur, ni dépendance à l'exécution. Tout est calculé dans le navigateur, et les données personnelles (jeûnes notés, réglages) restent dans le `localStorage`.
- Le site s'installe comme application (PWA) sous le nom « Calendrier musulman ».

### Équipe

- **Haytham** (GitHub : `Yumhira`) : créateur et propriétaire du dépôt. Il valide les annonces (label `validée`) et les choix du projet.
- **Diae** (GitHub : `DiCR77`) : collaborateur, avec accès en écriture au dépôt. Il est à l'origine des listes « À faire » et du contexte ajouté à chaque événement.

### Ce qui est volontairement exclu

- **Les heures de prière.** Haytham a demandé explicitement de ne garder que le calendrier.
- **Les bibliothèques et les étapes de build.** Le projet reste en HTML, CSS et JS écrits à la main, servis tels quels.

### Ce qui est prévu

Le projet ne restera pas seulement un calendrier. Le **dhikr** et le **calcul de la zakat** ont été ajoutés en décembre 2026. L'interface a été refaite en décembre 2026 pour les accueillir : chaque fonction est un module (voir « Interface et style » et `CONTRIBUTING.md`).

## Organisation des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Cadre de la page seulement : en-tête, menu, bandeau d'installation, chargement des scripts. Le contenu vient des modules. |
| `css/app.css` | Système graphique « Hilal » : couleurs (`--c-ram`, `--c-fete`, `--c-sun`, `--c-int`, `--c-nuit`, `--c-heb`), police, et composants communs (`.section`, `.lignes`/`.ligne`, `.trait`, `.ico`, `.btn`, `.choix`). Pas de cartes ni de tuiles. |
| `js/app.js` | Noyau : état partagé (`APP.etat`), textes (`APP.textes`), navigation (`APP.va`, `APP.choisirJour` qui ouvre la fiche du jour), registre des modules (`APP.module`), icônes (`APP.ICONES`), installation PWA, partage et fichiers. |
| `js/modules/*.js` | Un fichier par fonction : `accueil` (module `jour` : le calendrier en mosaïque et la fiche du jour), `jeunes`, `dhikr` (adhkar du matin et du soir), `noms` (les 99 noms d'Allah), `avenir` (outil), `dates` (outil : convertir une date), `zakat` (outil), `plus` (outils et réglages). Chaque module apporte son HTML, son CSS et son rendu. |
| `js/calendrier.js` | Le moteur, en module UMD (navigateur et Node). `CM.creer({adj, ajustements, langue})` renvoie `{hij, jour (hégirien vers grégorien), evs, groups, ics, adj, T}`. |
| `js/langues.js` | Tous les textes en fr, en et ar : `mois`, `notes`, `cats`, `ev` (titres), `court`, `desc` (explications), `faire` (listes « À faire »), `sources`, `ui`. |
| `js/noms.js` | Les 99 noms d'Allah (`CM_NOMS`), liste de Tirmidhi 3507 dans son ordre : `[arabe, translittération, sens fr, sens en]`. Noms arabes repris de l'API Aladhan (`api.aladhan.com/v1/asmaAlHusna`) puis corrigés ; translittération et sens rédigés pour le projet. |
| `js/dhikr.js` | Les adhkar du matin, du soir, après la prière et au coucher (`CM_DHIKR`), module UMD : `{id, quand ("m", "s", "ms", "p", "n"), n (répétitions), ar, tr (translittération), fr, en (texte, ou `{m, s}` quand le matin et le soir diffèrent), etapes (facultatif : `[{n, ar, tr, fr, en}]` dites à la suite, somme des `n` = `n`), fadl {fr, en, ar}, src {fr, en, ar}}`. Sourates 112 à 114 et verset du Trône copiés depuis api.alquran.cloud (`quran-simple`). |
| `js/ajustements.js` | Débuts de mois annoncés par pays (`calcul`, `arabie`, `france` = CFCM, `paris` = Grande Mosquée de Paris, `belgique`, `maroc`, `algerie`, `tunisie`). Seul le CFCM a des dates pour l'instant (Ramadan et Chawwal 1448, communiqué du 16 décembre 2026). |
| `sw.js` | Service worker, avec un cache versionné par `VERSION` (actuellement `v37`). |
| `manifest.webmanifest`, `icones/` | Manifest et icônes de la PWA, et `lune.webp` (image de la Lune). `short_name` vaut « Calendrier musulman ». |
| `polices/` | Alexandria (arabe et latin, variable, licence OFL dans `OFL.txt`), prise dans le paquet npm `@fontsource-variable/alexandria` 5.3.1. Hébergée ici depuis décembre 2026 : aucune requête vers Google, et elle est gardée hors ligne. |
| `icones/partage.png` | Image d'aperçu du lien (1200 × 630), générée par `scripts/image-partage.py`. Les balises `og:` sont dans `index.html`. |
| `ics/` | Agendas générés, à ne jamais modifier à la main. Pour chaque pays, `<pays>.ics` et `<pays>-rappels.ics` (avec alarmes) en français, `<pays>-en…` et `<pays>-ar…` en anglais et en arabe, plus d'anciens fichiers `calendrier-musulman*.ics` gardés pour la compatibilité. |
| `scripts/generer-ics.js` | Régénère les 51 fichiers `.ics` (8 sources × 3 langues × 2, plus 3 anciennes adresses). La période couvre l'année précédente et les années suivantes, environ cinq ans (par exemple 2025–2029). |
| `scripts/tests.js` | Tests du moteur (dates, événements, ICS). Doit afficher « Tous les tests passent. » |
| `scripts/audit.py` | Audit visuel Playwright : textes coupés, éléments hors écran, erreurs JS. Il faut un serveur local sur le port 8765. |
| `scripts/relecture.js` | Génère `docs/relecture-textes.md`, qui rassemble tous les textes religieux dans les trois langues pour une relecture par une personne de savoir. |
| `scripts/verifier-sources.js`, `sources/hadiths.json` | Vérification des hadiths cités avec l'API [Bayan](https://bayan.alwa7i.com) (sans clé, 120 requêtes par minute). `hadiths.json` relie chaque affirmation à un livre et un numéro, avec des mots arabes attendus (`cle`) et, si plusieurs hadiths partagent le numéro, leur position (`seq`). Le script écrit `docs/verification-sources.md`. |
| `scripts/rappel-annonce.js`, `scripts/appliquer-annonce.js` | Automatisation des annonces de début de mois (voir plus bas). |
| `scripts/verifier-version.js` | Vérifie que `VERSION` a augmenté dans `sw.js` quand un fichier en cache a changé, et que la liste `FICHIERS` est complète. Il lit un `git diff` sur son entrée et ne lance aucune commande lui-même : passe par `npm run version-cache`. |
| `scripts/audit-requirements.txt` | Versions et empreintes verrouillées de Playwright, pour `tests.yml`. |
| `.github/workflows/` | `tests.yml` vérifie chaque pull request (moteur, agendas et relecture à jour, `VERSION`, audit de l'interface). `agenda.yml` régénère les `.ics` (à chaque push qui touche le moteur ou les textes, chaque mois, ou à la main). `rappel-annonce.yml` et `appliquer-annonce.yml` gèrent les annonces. |
| `.github/ISSUE_TEMPLATE/annonce.yml` | Formulaire d'issue « Annonce d'un début de mois ». |
| `CONTRIBUTING.md` | Guide pour les membres de l'équipe et les contributeurs : installation, façon de travailler, règles. |
| `.github/pull_request_template.md` | Liste de vérifications proposée à chaque pull request. |

## Commandes

```bash
node scripts/tests.js          # npm test
node scripts/generer-ics.js    # npm run ics
node scripts/relecture.js      # npm run relecture
node scripts/verifier-sources.js # npm run sources (accès réseau requis)
npm run version-cache          # VERSION augmentée par rapport à origin/main (après le commit)
python3 -m http.server 8765 &  # puis :
python3 scripts/audit.py       # npm run audit (Playwright requis) : bienvenue, fiche du jour, puis les 8 pages avec APP.va() (dhikr : matin, soir, après la prière, passage à la phrase suivante après 33 appuis, coucher)
```

Avant chaque commit qui touche l'interface ou le moteur, lance les tests, régénère les `.ics`, lance l'audit (qui doit afficher « 0 problème(s) ») et incrémente `VERSION` dans `sw.js`. Sans ce dernier point, les utilisateurs installés garderont l'ancienne version en cache. Le workflow `tests.yml` refait ces vérifications sur chaque pull request : attends qu'il soit vert avant de fusionner. Regarde aussi SonarCloud, relié au dépôt, qui analyse chaque pull request.

## Fonctionnement du moteur

- **Dates hégiriennes.** Le moteur utilise `Intl.DateTimeFormat` avec le calendrier `islamic-umalqura`. Il applique ensuite les ajustements du pays choisi et le décalage personnel de l'utilisateur (`adj`, de −2 à +2 jours).
- **Ajustements.** Une entrée `{mois: "1448-09", debut: "2027-02-09", source: "…"}` fixe le début de **ce mois seulement**. Les mois voisins suivent le calcul, sauf s'il faut les déplacer d'un jour pour garder 29 ou 30 jours (`debuts` dans `creer`). Avant décembre 2026, une annonce décalait toutes les dates jusqu'à la suivante, années suivantes comprises. Enregistre donc une annonce même si elle est égale au calcul : elle retire « date à confirmer ».
- **Événements.** `evs(date)` renvoie les objets `{id, cat, t, gt, desc, faire, g, major, minor, grille, jeune}`.
  - Catégories : `ram`, `fete`, `sun` (jeûne recommandé), `int` (jeûne interdit), `nuit`, `heb` (lundi, jeudi, vendredi).
  - `rappel` vaut vrai pour la **nuit du doute** (`doute`, le 29 de Cha'bane, de Ramadan et de Dhou al-qi'da) : elle apparaît dans « Prochainement » et « À venir », et son alarme ICS sonne le jour même à 17 h (`TRIGGER:PT17H`).
  - `aConfirmer` vaut vrai pour le Ramadan, l'Aïd al-Fitr, Arafat, l'Aïd al-Adha et le nouvel an hégirien tant qu'aucune annonce n'est enregistrée pour leur mois dans la source choisie. L'interface affiche alors « date à confirmer » (seulement si le mois n'a pas commencé), et la description ICS ajoute une phrase sur la vue du croissant (seulement pour les dates futures).
  - Les nuits impaires des dix derniers jours (21, 23, 25, 27, 29) sont toutes au même niveau (`nuit`, mineures) : aucune n'est mise en avant. Elles portent `soir: true` et `n` (numéro de la nuit) et sont placées **le jour où elles commencent** : la 27e nuit est annoncée le 26, au coucher du soleil. Avant décembre 2026, elles s'affichaient un soir trop tard. Le ciel dit « Ce soir : nuit du 27 » (`#cSoir`), puis « Cette nuit » entre minuit et 5 h (pas d'heures de prière dans l'appli) ; l'agenda sonne à 17 h ce jour-là.
  - Les jours blancs et le jeûne du lundi et du jeudi ne sont jamais proposés pendant le Ramadan ni les jours où le jeûne est interdit.
- **Groupes.** `groups()` réunit les jours consécutifs d'un même événement (par exemple tout le Ramadan). La clé de groupe est `g = id(+"-"+n)+"|"+année+"|"+mois`.
- **ICS (RFC 5545).**
  - Lignes repliées à 75 octets, en coupant par caractère et jamais au milieu d'un emoji.
  - `DTSTAMP` en UTC (suffixe `Z`).
  - Événements sur la journée entière, avec `TRANSP:TRANSPARENT`.
  - Alarme `VALARM` 4 h avant (la veille à 20 h), seulement dans les fichiers `-rappels` ; 17 h le jour même pour la nuit du doute et les nuits impaires.
  - `X-WR-CALNAME` vaut « Calendrier musulman » (traduit dans les agendas anglais et arabe). `REFRESH-INTERVAL` et `X-PUBLISHED-TTL` valent 12 h.
  - **Les UID sont stables** : `id-année-mois(-AAAAMMJJ pour les événements hebdomadaires)@calendrier-musulman`. Ne change jamais leur format. Les agendas abonnés y verraient de nouveaux événements et garderaient les anciens en double.
  - **Emoji en tête de titre.** Les agendas ignorent la couleur par événement, donc un emoji la remplace : 🌙 Ramadan, 🎉 Aïd, ✅ jeûne recommandé et lundi/jeudi, ⛔ jeûne interdit, ✨ nuits, 🕌 vendredi, 🔭 nuit du doute, 📅 nouvel an hégirien. Le tableau est dans `calendrier.js` (`EMOJI_ID`, `EMOJI_CAT`).
  - La description contient l'explication, puis la liste « À faire », puis la date hégirienne.

## Agenda du téléphone

L'utilisateur **s'abonne à un lien**, il n'importe pas un fichier. Haytham y tient : les dates corrigées après une annonce doivent arriver toutes seules.

- La section Réglages, « Agenda du téléphone », contient :
  - l'option « Rappel la veille », qui choisit le fichier `-rappels` ;
  - un bouton « Ajouter à Google Agenda », qui ouvre `https://calendar.google.com/calendar/r?cid=<webcal encodé>` ;
  - l'adresse `https://…/ics/<pays>(-en|-ar)(-rappels).ics` avec un bouton Copier. Elle suit la langue de l'application (décembre 2026) ; le français garde l'adresse sans langue pour les abonnés déjà en place.
- Le bouton webcal « Ajouter à mon agenda » a été **retiré à la demande de Haytham**. Sur iPhone, Mac et Outlook, l'utilisateur copie l'adresse et l'ajoute comme calendrier avec abonnement.
- Limites connues de Google Agenda :
  - Le lien `cid` ne fonctionne que **depuis un ordinateur**. L'appli mobile n'ajoute rien.
  - Le premier chargement peut prendre des heures.
  - Sur iPhone, il faut activer l'agenda dans calendar.google.com/calendar/syncselect.
  - Google ignore les `VALARM` des agendas abonnés. Haytham l'a accepté.
- **Résolu (décembre 2026).** L'ajout sur Google Agenda « n'importait rien » parce qu'il était fait depuis le téléphone. Fait depuis un ordinateur, il fonctionne. L'aide du site le précise maintenant dans les trois langues.

## Annonces de début de mois (Nuit du doute)

1. Le 29 de Cha'bane, de Ramadan et de Dhou al-qi'da, `rappel-annonce.yml` ouvre une issue de rappel qui mentionne `@Yumhira`.
2. Tout le monde peut proposer une annonce avec le formulaire d'issue `annonce.yml`. La source est obligatoire.
3. Quand Haytham ajoute le label **`validée`**, `appliquer-annonce.yml` lance `scripts/appliquer-annonce.js`. Le script lit le formulaire, valide les données, réécrit `js/ajustements.js`, régénère les `.ics` et commit.
4. **Publication.** Un commit poussé avec `GITHUB_TOKEN` ne relance ni GitHub Pages ni les autres workflows. `appliquer-annonce.yml` et `agenda.yml` demandent donc eux-mêmes la publication (`POST /pages/builds`, permission `pages: write`). Lancer `agenda.yml` à la main republie aussi le site.

**France : deux sources (décembre 2026).** Le CFCM fixe ses dates à l'avance par le calcul ; la Grande Mosquée de Paris annonce les siennes à la Nuit du doute. Elles peuvent différer, donc chacune a sa liste. `france` garde son nom de fichier pour les abonnés.

## Contenu religieux : règles à respecter

- Chaque affirmation cite sa source (Boukhari, Muslim, Tirmidhi, Nasa'i, sourate). Choisis l'avis le plus répandu et reste neutre sur les sujets qui divisent.
- **Pas d'innovation (décision de Haytham, décembre 2026).** Le calendrier ne propose que des dates et des actes établis par le Coran et la Sunna, ou présentés clairement comme pratique des compagnons. Ont été retirés : le Mawlid, l'Isra wal-Mi'raj, la mi-Cha'bane, l'anniversaire de Badr, la 27e nuit mise en avant, la catégorie « Commémorations discutées » (`disc`) et les lignes « À faire » sans base (préparer ses invocations à l'avance pour Arafat, limiter l'invocation de Arafat à l'après-midi). La félicitation « Taqabbala Allahou minna wa minkoum » est attribuée aux compagnons, la zakat al-fitr en nourriture est donnée comme l'avis majoritaire, et la joie de l'Aïd est sourcée (Boukhari 952, Muslim 892). N'ajoute aucune date sans preuve établie, même signalée comme discutée. Le fichier `ics/calendrier-musulman-sans-commemorations.ics` est gardé pour les abonnés, identique à `calendrier-musulman.ics`.
- **Nouvel an hégirien (retiré puis remis en décembre 2026, à la demande de l'équipe).** Le 1er Mouharram (`nouv`, catégorie `nuit`) est un **simple repère de date**, pas une fête : ni `major`, ni jeûne, ni liste « À faire », et le texte dit qu'aucun acte particulier n'est prescrit (Boukhari 3934 pour le compte des années depuis l'arrivée à Médine). Ne lui ajoute ni bilan de l'année, ni vœux, ni bonnes résolutions.
- Les listes « À faire » (`faire`) ont été ajoutées en décembre 2026, à la suggestion de Diae, puis approfondies : chaque action est détaillée et sourcée (environ 120 lignes pour 15 événements). Elles sont rangées par identifiant d'événement ou par clé de `desc`. L'événement `interdit` n'a pas de liste, pour ne pas répéter celle de l'Aïd.
- **Intertitres.** Dans une liste, une ligne qui commence par `§ ` est un intertitre qui découpe la journée (« § Le matin », « § La prière », « § Le sacrifice »…). L'interface l'affiche en sous-titre (dans `js/modules/accueil.js`), l'agenda en ligne seule sans puce. Les intertitres doivent être aux mêmes places dans les trois langues : `scripts/tests.js` le vérifie.
- En français, mets une espace insécable avant `:`, `;`, `»` et après `«` dans ces textes, pour éviter qu'un signe se retrouve seul en début de ligne.
- **Sources vérifiées avec Bayan (décembre 2026).** Toutes les références de hadiths citées ont été retrouvées à leur numéro (total à jour dans `docs/verification-sources.md`, dont Boukhari 1909 pour la nuit du doute, et Boukhari 2736, Muslim 2677 et Tirmidhi 3507 pour les 99 noms). La liste énumérée des 99 noms (Tirmidhi 3507) est jugée « gharib » par Tirmidhi lui-même : l'appli le dit de façon neutre sous l'introduction. Les jugements de Tirmidhi relevés montrent que trois hadiths utilisés sont classés « gharib » par lui : l'invocation du jour de Arafat (3585), ne rien manger avant la prière de l'Aïd al-Adha (542) et, en « hasan gharib », la rupture avec des dattes (696). D'autres savants les renforcent par d'autres chaînes, mais un relecteur doit trancher. Quatre sources ne sont pas dans Bayan (section « hors Bayan » du rapport). Quand tu ajoutes ou modifies une affirmation sourcée, ajoute sa référence dans `sources/hadiths.json` et relance `npm run sources`.
- **Les 99 noms (décembre 2026, demandés par Haytham).** Onglet « 99 noms » (`#noms`) : le nom du jour (le même pour tous, `jour UTC % 99`), le hadith de Boukhari et Muslim, une note sur la liste de Tirmidhi, une recherche sans accents ni voyelles arabes, puis la liste. En arabe, seuls les noms s'affichent (pas de translittération ni de sens). Les sens sont dans `docs/relecture-textes.md` pour relecture.
- **Dhikr (décembre 2026, idée proposée à Haytham et acceptée).** Onglet « Dhikr » (`#dhikr`, titre « Adhkar ») : choix Matin / Soir / Après la prière / Coucher (par défaut matin avant 14 h, soir ensuite, coucher de 22 h à 4 h), puis 8 adhkar courts et authentiques (7 par moment) : les trois sourates, Asbahna / Amsayna (Muslim 2723), Allahoumma bika (Tirmidhi 3391), sayyid al-istighfar (Boukhari 6306), Bismillahi lladhi la yadourrou (Abou Dawoud 5088), A'oudhou bi kalimati llah le soir (Muslim 2709), Soubhana llahi wa bihamdihi ×100 (Muslim 2692), La ilaha illa llah wahdahou ×100 le matin (Boukhari 6403). Chaque dhikr : arabe voyellé, translittération en italique (notation des 99 noms : u, sh, kh, â, î, û, ' pour le 'ayn) et traduction du sens (toutes deux cachées en arabe), mérite tiré du hadith, source, nombre de fois et un compteur rond à toucher (vibration courte, coche à la fin). **Après la prière (décembre 2026, demandé par Haytham)** : le tasbih de Muslim 597 (`id: "tasbih"`, `quand: "p"`), en 4 étapes : 33 « Subhâna llâh », 33 « Al-hamdu lillâh », 33 « Allâhu akbar », puis 1 « Lâ ilâha illa llâhu wahdahû… » pour compléter la centaine. Un seul compteur par phrase (`etape()` et `ligneEtapes()` dans `js/modules/dhikr.js`) : au nombre atteint, il vibre plus longtemps et passe tout seul à la phrase suivante ; la phrase en cours est mise en avant (`aria-current="step"`), les phrases dites sont pâlies, et le compteur reste collé sous l'en-tête pendant le défilement. **Istighfar et salam (décembre 2026)** : avant le tasbih, 3 « Astaghfiru llâh » puis « Allâhumma anta s-salâm » (`id: "salam"`, Muslim 591) ; les phrases sont comptées à la suite. **Coucher (décembre 2026)** : `quand: "n"`, dans l'ordre les trois sourates dans les mains (Boukhari 5017), le verset du Trône (Boukhari 2311), le tasbih de Fatima 33/33/34 (Boukhari 5362, Muslim 2727), Bismika llâhumma (Boukhari 6324), et en dernier Allâhumma innî aslamtu wajhî ilayk (Muslim 2710), car le hadith demande d'en faire ses dernières paroles. L'en-tête dit « Phrase k sur 6 », puis « Terminé » avec « Recommencer » à toucher après la prière suivante. Les comptes du jour sont dans `cm-dhikr` (`{j, m, s, p, n}`) et repartent de zéro le lendemain ; « Recommencer » remet le moment affiché à zéro. Les textes arabes ont été comparés à Bayan sans les voyelles : tous correspondent, sauf le matin de Muslim 2723, adapté du soir comme le hadith l'indique (« et le matin il disait de même : Asbahna… »). Pour Allahoumma bika, Tirmidhi et Abou Dawoud diffèrent sur « al-masir » / « an-nouchour » : on suit Tirmidhi et on signale Abou Dawoud. Les voyelles des textes hors Muslim et la translittération ont été écrites pour le projet : à faire relire (section « Adhkar » de `docs/relecture-textes.md`). `scripts/tests.js` vérifie que chaque dhikr est complet dans les trois langues.
- **Zakat (décembre 2026, idée proposée à Haytham et acceptée).** Outil `#zakat` : nissab de l'or (85 g) ou de l'argent (595 g) au choix, prix du gramme saisi à la main (pas de serveur), avoirs moins dettes à payer maintenant, 2,5 %. **Les montants ne sont jamais enregistrés** ; seule la date hégirienne de zakat l'est (`cm-zakat`, `{d, m}`, incluse dans la sauvegarde). `APP.zakat()` donne la prochaine échéance : rappel sur l'accueil 30 jours avant, et fichier `zakat.ics` des cinq prochaines dates (`CM.agendaPerso`), à importer une fois. Ce n'est pas une date religieuse du calendrier : elle est propre à chacun. Les cas discutés (bijoux portés, dettes longues, actions) renvoient à une personne de savoir.
- **Ces textes n'ont pas encore été validés par une personne de savoir.** L'application ne l'affiche pas (décision de Haytham, décembre 2026 : la note du Dhikr ne le dit plus) ; n'ajoute pas de phrase de ce genre dans l'interface. Après chaque modification de `js/langues.js`, relance `node scripts/relecture.js` pour mettre à jour `docs/relecture-textes.md`.
- Les trois langues doivent dire la même chose. Toute nouvelle clé se met dans `fr`, `en` et `ar`, et le français fait foi.

## Interface et style

- **Refonte « Hilal » (décembre 2026).** Haytham trouvait la version précédente (« Zellige », cartes et tuiles colorées) « trop IA ». Principe : pas de cartes, pas de boîtes teintées, des lignes et du texte. Une seule police, **Alexandria** (latin et arabe), texte de base 17 px, cibles tactiles de 48 px. Un seul élément fort : le bandeau « ciel » en bleu nuit (`--nuit`) en haut de l'accueil, avec la date hégirienne en très grand, la Lune du jour et la graduation du mois lunaire (un trait par jour, couleur de l'événement, jaune lune pour aujourd'hui). Le reste est blanc (ou bleu nuit en mode sombre).
- **La Lune (décembre 2026, demandée par Haytham).** Une vraie image remplace le disque jaune : `icones/lune.webp`, face visible tirée de la carte « CGI Moon Kit » de la NASA (images de la sonde LRO, https://svs.gsfc.nasa.gov/4720, crédit NASA/Goddard SVS), projetée en disque. `APP.lune(h)` (`js/app.js`) la masque selon le jour hégirien et laisse la partie dans l'ombre à peine visible. Hors ligne : elle est dans la liste de `sw.js`.
- **Le mois.** Chaque jour affiche son numéro, le jour hégirien en petit et, dessous, une barre continue de la couleur de l'événement (Ramadan, fête, jeûne recommandé, nuit). Les barres d'un même événement se rejoignent d'un jour à l'autre ; le jeûne interdit est rayé, un point gris marque le lundi et le jeudi. Sur ordinateur, le nom de l'événement s'écrit sur la barre. Couleurs : `var(--c-<cat>)`.
- **Accueil = calendrier (décision de Haytham, décembre 2026).** L'accueil réunit le ciel, une phrase sur le prochain grand événement (et les jours à rattraper), le mois, puis « Ce mois-ci » et « Prochainement ». Sur grand écran, ces deux listes passent dans une colonne à droite. Menu : Accueil, Jeûnes, Dhikr, 99 noms, Plus (barre du bas sur téléphone, colonne à gauche sur ordinateur avec « Prochainement » dans les outils).
- **Fiche du jour.** Un clic sur un carreau, un événement ou une tuile ouvre une fenêtre (`<dialog>` natif, `#fiche`) : date hégirienne, Lune, « Mon jeûne », événements avec leur liste « À faire », partage, et flèches jour précédent / suivant (aussi au clavier). Son en-tête reprend le bleu nuit du ciel. Elle s'ouvre en bas de l'écran sur téléphone, au centre sur ordinateur, et se ferme avec Échap, la croix ou un clic à côté. `APP.choisirJour(d)` l'ouvre depuis n'importe quel module.
- **Expérience utilisateur (décembre 2026, PR « experience-utilisateur »).**
  - *Jeûne en un geste* : le ciel affiche « J'ai jeûné » pour aujourd'hui (et « Pas jeûné, à rattraper » en Ramadan, « Rattrapage du Ramadan » s'il reste des jours dus). Fonctions communes dans `app.js` : `APP.peutNoter`, `APP.choixJeune`, `APP.boutonsJeune`, `APP.noter`. Un jour noté « rattrapage » fait déjà baisser le compteur (`APP.dette`).
  - *Demain* : le ciel annonce le jeûne, la fête ou la nuit du doute du lendemain (sauf la suite du Ramadan).
  - *Mode Ramadan* : pendant le mois, le ciel dit quand commencent les dix dernières nuits (le soir du 20) ou combien il en reste, et combien de jeûnes sont notés ; dans la graduation, les jours jeûnés sont en blanc.
  - *Mode Chawwal* (décembre 2026) : du 2 à la fin de Chawwal, le ciel dit combien des six jours sont notés (jours notés « jeûné » seulement, pas « rattrapage ») et combien de jours restent dans le mois, puis « les six sont notés ». Caché si la catégorie « Jeûnes recommandés » est masquée. Même emplacement que le mode Ramadan (`#cRam`), textes `chawNotes` et `chawFait`.
  - *Premier lancement* : fenêtre `#bienvenue` en 3 étapes (langue, annonce suivie, agenda). Elle ne s'ouvre que pour un nouveau venu (`APP.nouveau` : rien dans le `localStorage`), puis `cm-accueil` est enregistré. `APP.bienvenue()` la rouvre ; l'audit la parcourt.
  - *Téléphone* : glisser à gauche ou à droite change de mois (grille) ou de jour (fiche), via `APP.glisser`, inversé en arabe. Le nom des événements s'écrit en petit sur les barres (12 px), caché s'il ne tient pas.
  - *Sauvegarde* (onglet Jeûnes) : « Exporter mes données » écrit `calendrier-musulman-sauvegarde.json` en version 2 : `{version, jeunes, dette0, reglages: {lang, src, adj, on, alm, zakat}}`. L'import accepte aussi les anciens fichiers en version 1 (sans réglages). Les réglages importés sont vérifiés un par un (`reglages()` dans `js/modules/jeunes.js`) et une valeur inconnue est ignorée.
  - *Objectif rattrapage* (décembre 2026) : `APP.objectif()` compte les jours avant le prochain Ramadan (sans les jours interdits), donne un rythme par semaine et propose les prochains lundis et jeudis, ou d'autres jours s'il n'y en a pas assez. Phrase sous « Jours de Ramadan à rattraper » sur l'accueil, section `#obj` dans l'onglet Jeûnes. Caché pendant le Ramadan. Les textes ne disent pas que l'intention du rattrapage se cumule avec celle du lundi ou du jeudi (sujet discuté).
  - *Données sur Safari* (décembre 2026) : Safari efface les données d'un site non installé après sept jours d'utilisation sans y revenir, et l'application installée a son propre stockage. L'onglet Jeûnes l'explique (`#sauvSafari`, seulement dans Safari hors application). `APP.proteger()` demande aussi un stockage durable au premier jeûne noté.
  - *Ciel sur téléphone* (décembre 2026) : la Lune n'est à côté que de la date ; les phrases et les boutons (`.infos`) prennent toute la largeur, pour que le mois soit visible plus tôt.
  - *Lecteurs d'écran* : chaque case et chaque trait de la graduation a une étiquette complète (date, date hégirienne, événements, jeûne noté) ; aujourd'hui porte `aria-current="date"` ; le titre du mois est `aria-live`.
- **Animations (décembre 2026, demandées par Haytham : « sympa sans trop alourdir »).** CSS seulement (aucune bibliothèque), uniquement `transform` et `opacity`, toutes coupées par `prefers-reduced-motion` (règle globale dans `css/app.css`). Un seul moment orchestré : à l'ouverture, la Lune se lève et la graduation du mois pousse (classe `.entree` sur `#ciel`, retirée après 1,6 s). Le reste répond à un geste : changement de page (fondu), pilule du menu, mois qui glisse dans le sens de la navigation avec des barres qui s'étirent, fiche qui monte du bas (téléphone) ou apparaît (ordinateur), jour suivant ou précédent qui glisse, coche qui « saute » quand on note un jeûne (`APP.vientDe`), boutons qui s'enfoncent au toucher. `APP.rejouer(el, "suiv"|"prec")` relance une animation puis retire la classe après 700 ms pour qu'un nouveau rendu ne la rejoue pas. Le sens est inversé en arabe.
- **Navigation.** Téléphone : barre du bas à 5 entrées (Accueil, Jeûnes, Dhikr, 99 noms, Plus), le maximum : une nouvelle fonction ira dans les outils. Sous 380 px, la barre se resserre (12 px, marges réduites) pour que les cinq libellés tiennent à 320 px dans les trois langues. Grand écran : menu latéral avec tous les modules, dont les outils. Les réglages sont une page (« Plus »). Adresses : `#jeunes`, `#dhikr`, `#noms`, `#avenir`, `#dates`, `#zakat`, `#plus`, `#d-AAAA-M-J` ouvre la fiche d'un jour ; `#mois` mène à l'accueil et `#reg` à `#plus`.
- **Convertir une date (décembre 2026).** Outil `#dates` : grégorien vers hégirien et inversement (1938 à 2076, période couverte par Umm al-Qura), avec « Ouvrir ce jour ». Le bouton « Aller à une date », sous le mois de l'accueil, y mène.
- **Modules.** Ajouter une fonction = un fichier `js/modules/<nom>.js` qui appelle `APP.module({id, titre, icone, place, ordre, css, html, init, rendre})`. `place: "outil"` le met dans la liste des outils de « Plus » et dans le menu latéral sans toucher au reste. Procédure complète dans `CONTRIBUTING.md`. Garde la barre du bas à 4 ou 5 entrées au maximum.
- Les libellés ne doivent jamais être coupés au milieu d'un mot. `APP.ajuster()` essaie les versions courtes (`court` dans `langues.js`), puis une taille plus petite, puis un retour à la ligne entre deux mots, et sinon n'affiche rien (la couleur du carreau suffit). L'audit vérifie ce point.
- Pour l'arabe, utilise les propriétés CSS logiques (`padding-inline-start`, etc.).
- Le site affiche « Créé par Haytham » dans « À propos ». Le README, le `LICENSE` (« Haytham et contributeurs ») et le `package.json` le mentionnent aussi.

## Façon de travailler avec l'équipe

- Haytham et Diae écrivent en français, de façon informelle, et attendent qu'on fasse le travail directement, sans longue proposition préalable.
- Ils préfèrent les explications courtes et concrètes. Réponds en français.
- Messages de commit en français, à l'impératif ou au nominatif, qui décrivent le changement visible.
- **Ne pousse jamais directement sur `main`.** Avant tout commit, crée une branche distincte pour chaque changement (`git switch -c nom-du-changement`), une branche par sujet, puis ouvre une pull request vers `main`, que Haytham relit et fusionne. Cette règle vaut aussi pour les petites corrections. `main` n'est pas protégée techniquement, parce que les workflows y poussent eux-mêmes : c'est donc à chacun de respecter la règle.
- Ne fais pas de push forcé sur `main`. Le workflow `agenda.yml` peut avoir ajouté un commit de `.ics` entre-temps : fais `git pull --rebase` avant de pousser.

## Pistes envisagées, non faites

- Un abonnement par catégorie (fêtes, jeûnes, nuits, etc.) pour que chaque catégorie ait sa propre couleur dans l'agenda. Proposé, mais Haytham a choisi les emojis dans un seul lien.
- Remplir `js/ajustements.js` au fil des annonces réelles : Grande Mosquée de Paris, Maroc, etc. pour le Ramadan 1448 (nuit du doute le 6 ou 7 février 2027).
- Faire relire `docs/relecture-textes.md` par un imam ou un enseignant.
