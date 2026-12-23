# Calendrier musulman

Créé par **Haytham**.

Un calendrier libre qui rassemble tout ce qui compte dans l'année d'un musulman : le Ramadan, les fêtes, les jours de jeûne recommandés, les jours où le jeûne est interdit et les nuits importantes. Il permet aussi de noter ses jeûnes et de suivre les jours de Ramadan à rattraper.

Ce calendrier tient en une seule page web, en français, en anglais et en arabe : pas de compte à créer, pas de publicité, aucun traceur. Tout est calculé et enregistré dans le navigateur.

**Site :** https://yumhira.github.io/calendrier-musulman/

## Ce qu'il contient

| Catégorie | Événements |
|---|---|
| Ramadan | Le mois entier ; les dix dernières nuits et les nuits impaires (Laylat al-Qadr) |
| Fêtes | Aïd al-Fitr, Aïd al-Adha |
| Jeûnes recommandés | 6 jours de Chawwal, dix premiers jours de Dhou al-hijja, jour de Arafat, Tassou'a et Achoura, jours blancs (13, 14, 15 de chaque mois) |
| Jeûne interdit | Les deux Aïds, les jours de Tachriq (11, 12, 13 Dhou al-hijja) |
| Chaque semaine | Jeûne du lundi et du jeudi, Joumou'a |
| Occasions | Nouvel an hégirien (1er Mouharram, simple repère de date), mois sacrés, nuit du doute (29 Cha'bane, Ramadan, Dhou al-qi'da) |

Le calendrier ne propose que des fêtes et des actes établis par le Coran et la Sunna. Les commémorations sans fondement établi (Mawlid, Isra wal-Mi'raj, mi-Cha'bane, anniversaire de Badr) n'y figurent pas.

Pour chaque jour, le calendrier montre :

- sa date hégirienne, avec la phase de la lune ;
- une frise du mois lunaire, où les jours importants ressortent en couleur ;
- une courte explication de chaque événement, avec sa source (Boukhari, Muslim…) ;
- un bouton pour noter son jeûne, et un bouton Partager qui envoie la date avec un lien direct vers ce jour.

L'onglet **99 noms** présente les noms d'Allah (liste de Tirmidhi) avec leur translittération et leur sens, un nom du jour et une recherche.

En haut de l'accueil, un geste suffit pour noter le jeûne du jour, et le calendrier annonce ce qui arrive le lendemain. Pendant le Ramadan, il suit les dix dernières nuits et les jeûnes notés. La veille du début du Ramadan, de l'Aïd al-Fitr et du mois du Hajj, la **nuit du doute** rappelle de guetter le croissant, et les grandes dates restent marquées « à confirmer » tant qu'aucune annonce n'est enregistrée. À la première ouverture, trois questions règlent la langue, l'annonce suivie et l'agenda.

L'onglet **Dhikr** rassemble les adhkar du matin, du soir, après la prière et au coucher, chacun avec sa source et un compteur.

L'outil **Convertir une date** passe du calendrier grégorien au calendrier hégirien et inversement (1938 à 2076), puis ouvre le jour choisi.

L'outil **Zakat** calcule les 2,5 % à partir du nissab de l'or ou de l'argent, sans enregistrer les montants, et rappelle chaque année sa date hégirienne.

## Suivre ses jeûnes

Sur chaque jour passé, un bouton « J'ai jeûné » et un bouton « Rattrapage du Ramadan ». Pendant le Ramadan, le second devient « Pas jeûné, à rattraper ». L'onglet **Jeûnes** affiche :

- le nombre de **jours de Ramadan à rattraper**, avec + et − pour reporter ceux des années précédentes ;
- l'objectif de rattrapage : les jours qui restent avant le Ramadan, le rythme à tenir et des dates proposées ;
- le bilan de l'année hégirienne : lundis et jeudis, jours blancs, Chawwal sur 6, dix premiers jours, Arafat, Achoura et Tassou'a ;
- l'export et l'import d'une sauvegarde, pour garder ses données ou changer de téléphone.

Ces données restent sur l'appareil. Rien n'est envoyé nulle part.

## L'installer comme une application

Le site est une application web installable (PWA). Elle s'ouvre en plein écran depuis l'écran d'accueil et marche même sans connexion.

- **Android, Chrome, Edge (ordinateur)** : une fenêtre « Installer le calendrier » apparaît en bas de la page. Le bouton « Installer » en haut de la page permet de le faire plus tard.
- **iPhone, iPad** : Safari n'autorise pas l'installation en un clic. La fenêtre explique la marche à suivre : bouton Partager, puis « Sur l'écran d'accueil ».

## Choisir l'annonce que l'on suit

Le calendrier calcule les dates avec le calendrier **Umm al-Qura**. Dans beaucoup de pays, le début du Ramadan, de Chawwal et de Dhou al-hijja est fixé par l'**observation du croissant**, annoncée la veille au soir.

Dans les réglages, « Annonces suivies » permet de choisir son pays : Arabie saoudite, France (CFCM ou Grande Mosquée de Paris), Belgique, Maroc, Algérie, Tunisie, ou le calcul seul. Chaque pays a sa liste d'annonces dans [`js/ajustements.js`](js/ajustements.js). Tant qu'aucune annonce n'est enregistrée pour un pays, ses dates suivent le calcul. Une annonce ne change que son mois (et un mois voisin d'un jour, si c'est nécessaire pour garder 29 ou 30 jours) : les années suivantes reviennent au calcul.

Le réglage « Décalage personnel » (un jour avant ou après) reste disponible pour suivre sa mosquée.

### Enregistrer une annonce

- **Le plus simple :** le formulaire [Annonce d'un début de mois](https://github.com/Yumhira/calendrier-musulman/issues/new?template=annonce.yml), avec la source.
- **Directement :** une ligne dans la liste du pays, dans `js/ajustements.js` :

  ```js
  paris: [
    { mois: "1448-09", debut: "2027-02-09", source: "Grande Mosquée de Paris, Nuit du doute, https://…" },
  ],
  ```

  Enregistre l'annonce même si elle tombe à la date du calcul : la mention « date à confirmer » disparaît.

Dès que la modification arrive sur `main`, GitHub Actions régénère les agendas `.ics` : les abonnés reçoivent la correction, et le site l'affiche aussitôt.

### Valider une annonce reçue par le formulaire

N'importe qui peut proposer une annonce, mais seul le propriétaire du dépôt (et ses collaborateurs) peut la valider :

1. Vérifier la source indiquée dans l'issue.
2. Poser l'étiquette **validée** sur l'issue.

L'action « Appliquer une annonce » ajoute alors la ligne dans `js/ajustements.js`, vérifie que la date est cohérente avec le calcul (à deux jours près), régénère les agendas, enregistre et ferme l'issue avec un message. Si quelque chose ne va pas (date invalide, pays absent de la liste, source manquante), elle l'explique dans l'issue et retire l'étiquette, sans rien modifier.

Pour ne pas oublier, une issue « Nuit du doute » s'ouvre toute seule le 29 de Cha'bane, de Ramadan et de Dhou al-qi'da.

## L'ajouter à l'agenda du téléphone

Dans les réglages du site, rubrique « Agenda du téléphone » :

- **Ajouter à Google Agenda** ouvre Google Agenda, qui demande de confirmer l'ajout. À faire **depuis un ordinateur** : l'appli Google Agenda du téléphone ne sait pas ajouter un agenda par lien. L'agenda apparaît ensuite sur le téléphone ;
- **sur iPhone, Mac ou Outlook**, copie l'adresse affichée et ajoute-la comme calendrier avec abonnement (sur iPhone : Réglages › Calendrier › Comptes › Ajouter un compte › Autre).

C'est un abonnement, pas un import : l'agenda reste relié au calendrier. Il contient **tous les événements**, lundis, jeudis et vendredis compris, et les dates corrigées après l'observation du croissant y arrivent toutes seules. L'option « Rappel la veille à 20 h » choisit la version avec rappels.

Les adresses suivent ce modèle, `<pays>` étant `calcul`, `arabie`, `france` (CFCM), `paris` (Grande Mosquée), `belgique`, `maroc`, `algerie` ou `tunisie` :

| Agenda | Contenu |
|---|---|
| `ics/<pays>.ics` | Tous les événements |
| `ics/<pays>-rappels.ics` | Pareil, avec un rappel la veille à 20 h pour les jours de jeûne et les grands événements |
| `ics/<pays>-en.ics`, `ics/<pays>-en-rappels.ics` | En anglais |
| `ics/<pays>-ar.ics`, `ics/<pays>-ar-rappels.ics` | En arabe |

Le site propose l'adresse qui correspond à la langue choisie.

Exemple pour une autre application : `https://yumhira.github.io/calendrier-musulman/ics/france-rappels.ics`. Les anciennes adresses (`ics/calendrier-musulman.ics`…) restent valables.

Google Agenda relit les abonnements de lui-même, parfois avec plusieurs heures de retard, et n'affiche pas les rappels des agendas auxquels on s'abonne.

## Relecture des textes religieux

Les hadiths cités sont vérifiés automatiquement avec l'API [Bayan](https://bayan.alwa7i.com) : [`docs/verification-sources.md`](docs/verification-sources.md) donne pour chacun le numéro, le lien vers le texte et le jugement disponible.

Toutes les explications, dans les trois langues, sont rassemblées dans [`docs/relecture-textes.md`](docs/relecture-textes.md), avec ce qu'il faut vérifier pour chacune. Si tu as la formation pour le faire (imam, enseignant, étudiant en sciences islamiques), ta relecture est la contribution la plus utile au projet.

## Contribuer

Membre de l'équipe ou nouveau contributeur : commence par [`CONTRIBUTING.md`](CONTRIBUTING.md) et [`CLAUDE.md`](CLAUDE.md), qui décrivent la façon de travailler et l'état du projet.

Les contributions sont les bienvenues, en particulier :

- **les annonces** du début des mois, toujours avec leur source ;
- **la relecture** des textes religieux ;
- **des traductions** : copier le bloc `fr` de [`js/langues.js`](js/langues.js) et traduire chaque valeur ;
- des corrections et des idées, par les Issues.

Avant d'ouvrir une pull request :

```sh
npm test            # dates, traductions complètes, format .ics
npm run ics         # régénère les agendas
npm run relecture   # régénère docs/relecture-textes.md après un changement de texte
npm run audit       # interface : textes coupés, débordements, erreurs (serveur local sur le port 8765 et Playwright requis)
```

Il n'y a aucune dépendance à installer : Node 18 ou plus suffit.

## Organisation du code

```
index.html                 la page : cadre, menu, chargement des modules
css/app.css                système graphique « Hilal » (couleurs, police, composants)
js/app.js                  noyau : état, textes, navigation, registre des modules
js/modules/                un fichier par fonction : accueil (calendrier et fiche du jour), jeunes, dhikr, noms, avenir, dates, zakat, plus
js/noms.js                 les 99 noms d'Allah (arabe, translittération, sens)
manifest.webmanifest       description de l'application installable
sw.js                      fonctionnement hors ligne (change VERSION si tu ajoutes un fichier)
icones/                    icônes de l'application
js/langues.js              textes en français, anglais et arabe
js/calendrier.js           dates hégiriennes, événements, export .ics
polices/                   police Alexandria (licence OFL)
js/ajustements.js          débuts de mois annoncés, par pays
scripts/generer-ics.js     génère les agendas du dossier ics/
scripts/rappel-annonce.js  détecte les veilles de Nuit du doute
scripts/appliquer-annonce.js  ajoute une annonce validée à js/ajustements.js
scripts/relecture.js       génère docs/relecture-textes.md
scripts/tests.js           tests
scripts/audit.py           audit de l'interface (largeurs, thèmes, langues)
docs/                      document de relecture
.github/                   formulaire d'annonce, validation, régénération des agendas, rappels
ics/                       agendas générés (ne pas modifier à la main)
```

`js/langues.js`, `js/calendrier.js` et `js/ajustements.js` fonctionnent à la fois dans le navigateur et dans Node. Pour ajouter une fonction à l'application, voir « Ajouter une fonction » dans [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Publier le site

1. Settings → Pages → « Deploy from a branch » → branche `main`, dossier `/ (root)`.
2. Settings → Actions → General → Workflow permissions → « Read and write permissions », pour que les actions puissent enregistrer les agendas et ouvrir les rappels.

## Avertissement

Ce projet est un outil d'aide. Les textes rappellent l'avis le plus répandu et citent leurs sources, mais ils ne remplacent ni l'avis d'un savant ni l'annonce officielle de ta communauté.

## Licence

[MIT](LICENSE) : libre d'utiliser, de modifier et de redistribuer.

Image de la Lune (`icones/lune.webp`) : NASA/Goddard Scientific Visualization Studio, [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720).
