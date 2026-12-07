# Calendrier musulman

Un calendrier libre qui rassemble tout ce qui compte dans l'année d'un musulman : le Ramadan, les fêtes, les jours de jeûne recommandés, les jours où le jeûne est interdit, les nuits importantes et les horaires de prière de ta ville.

Ce calendrier tient en une seule page web : pas de compte à créer, pas de publicité, aucun traceur. Tout est calculé dans le navigateur.

**Site :** `https://yumhira.github.io/calendrier-musulman/`

## Ce qu'il contient

| Catégorie | Événements |
|---|---|
| Ramadan | Le mois entier ; les nuits impaires des dix derniers jours (Laylat al-Qadr) |
| Fêtes | Aïd al-Fitr, Aïd al-Adha |
| Jeûnes recommandés | 6 jours de Chawwal, dix premiers jours de Dhou al-hijja, jour de Arafat, Tassou'a et Achoura, jours blancs (13, 14, 15 de chaque mois) |
| Jeûne interdit | Les deux Aïds, les jours de Tachriq (11, 12, 13 Dhou al-hijja) |
| Chaque semaine | Jeûne du lundi et du jeudi, Joumou'a |
| Occasions | Nouvel an hégirien, mois sacrés, bataille de Badr |
| Commémorations discutées | Mawlid, Isra wal-Mi'raj, mi-Cha'bane, signalées comme sujettes à divergence et masquables |

Chaque jour affiche aussi :

- sa date hégirienne, en français et en arabe ;
- une courte explication de l'événement, avec sa source (Boukhari, Muslim…) ;
- les **horaires de prière** de la ville choisie. Pendant le Ramadan, le Fajr est signalé comme la fin du souhour et le Maghrib comme l'iftar.

## Choisir sa ville

Le bouton avec le nom de la ville, en haut de la page, ouvre le choix du lieu :

- une liste de plus de 80 villes (France, Belgique, Suisse, Canada, Maghreb, Afrique de l'Ouest, Golfe…) ;
- « Utiliser ma position » (le navigateur demande l'autorisation) ;
- ou des coordonnées saisies à la main, avec le fuseau horaire.

Chaque ville propose une méthode de calcul adaptée à son pays, que l'on peut changer : France 12°, 15° ou 18°, Ligue islamique mondiale, ISNA, Égypte, Umm al-Qura, Maroc, Algérie, Tunisie, Turquie… Le Asr peut suivre la majorité des écoles ou l'école hanafite. Le choix est retenu par le navigateur.

Les horaires sont calculés à partir de la position du soleil, avec une précision de l'ordre de la minute. Ils sont donnés à titre indicatif : le calendrier de ta mosquée fait foi.

## L'installer comme une application

Le site est une application web installable (PWA). Elle s'ouvre en plein écran depuis l'écran d'accueil et marche même sans connexion.

- **Android, Chrome, Edge (ordinateur)** : une fenêtre « Installer le calendrier » apparaît en bas de la page. Il suffit d'appuyer sur « Installer ». Le bouton « Installer l'application » en haut de la page permet de le faire plus tard.
- **iPhone, iPad** : Safari n'autorise pas l'installation en un clic. La fenêtre explique la marche à suivre : bouton Partager, puis « Sur l'écran d'accueil ».

Si la fenêtre est fermée avec « Plus tard », elle ne réapparaît pas pendant 14 jours.

## L'ajouter à l'agenda du téléphone

### S'abonner (mise à jour automatique)

Les agendas du dossier `ics/` sont régénérés automatiquement à chaque nouvelle annonce. Un abonnement suffit donc à recevoir les corrections, sans rien réimporter.

| Agenda | Contenu |
|---|---|
| `ics/calendrier-musulman.ics` | Tout (sans les lundis, jeudis et vendredis) |
| `ics/calendrier-musulman-rappels.ics` | Pareil, avec un rappel la veille à 20 h |
| `ics/calendrier-musulman-sans-commemorations.ics` | Sans Mawlid, Isra wal-Mi'raj ni mi-Cha'bane |

- **iPhone** : Réglages → Calendrier → Comptes → Ajouter un compte → Autre → « Ajouter un calendrier avec abonnement », puis colle l'adresse `https://yumhira.github.io/calendrier-musulman/ics/calendrier-musulman.ics`.
- **Android / Google Agenda** : sur ordinateur, ouvre Google Agenda, puis « Autres agendas » → « + » → « À partir de l'URL », et colle la même adresse. L'agenda apparaît ensuite sur le téléphone.
- **Outlook** : Ajouter un calendrier → « S'abonner à partir du web ».

Google Agenda relit les abonnements de lui-même, parfois avec plusieurs heures de retard.

### Importer une fois

Depuis le site, le bouton « Ajouter à mon agenda (.ics) » crée un fichier qui couvre 1 à 40 ans, selon tes filtres. C'est pratique, mais il ne recevra pas les corrections annoncées.

## Pourquoi les dates peuvent bouger d'un jour

Le calendrier calcule les dates avec le calendrier **Umm al-Qura**, celui de l'Arabie saoudite. Dans beaucoup de pays, le début du Ramadan, de Chawwal et de Dhou al-hijja est fixé par l'**observation du croissant**, et n'est annoncé que la veille au soir.

Il y a deux façons de corriger :

1. **Pour soi** : le réglage « Ajustement » (−1 ou +1 jour) décale toutes les dates dans son navigateur.
2. **Pour tout le monde** : on ajoute l'annonce dans [`js/ajustements.js`](js/ajustements.js) :

   ```js
   { mois: "1448-09", debut: "2027-02-09", source: "Grande Mosquée de Paris, Nuit du doute" },
   ```

   Dès que la modification arrive sur `main`, GitHub Actions régénère les agendas `.ics`. Les abonnés reçoivent la correction, et le site l'affiche aussitôt.

## Contribuer

Les contributions sont les bienvenues, en particulier :

- **les annonces** du début des mois (Ramadan, Chawwal, Dhou al-hijja), toujours avec leur source ;
- **des villes** à ajouter dans [`js/villes.js`](js/villes.js) (nom, pays, latitude, longitude, fuseau, méthode) ;
- **des corrections** sur les textes, les sources ou les méthodes de calcul ;
- des traductions.

Avant d'ouvrir une pull request :

```sh
npm test        # vérifie les dates, les horaires et le format .ics
npm run ics     # régénère les agendas en local
```

Il n'y a aucune dépendance à installer : Node 18 ou plus suffit.

## Organisation du code

```
index.html               la page (interface)
manifest.webmanifest     description de l'application installable
sw.js                    fonctionnement hors ligne (pense à changer VERSION si tu ajoutes un fichier)
icones/                  icônes de l'application
js/calendrier.js         dates hégiriennes, événements, export .ics
js/priere.js             calcul des horaires de prière
js/villes.js             villes proposées
js/ajustements.js        débuts de mois annoncés
scripts/generer-ics.js   génère les agendas du dossier ics/
scripts/tests.js         tests
.github/workflows/       régénération automatique des agendas
ics/                     agendas générés (ne pas modifier à la main)
```

Les modules `js/*.js` fonctionnent à la fois dans le navigateur et dans Node.

## Publier le site

1. Pousse le dépôt sur GitHub.
2. Settings → Pages → « Deploy from a branch » → branche `main`, dossier `/ (root)`.
3. Settings → Actions → General → Workflow permissions → « Read and write permissions », pour que l'action puisse enregistrer les agendas.


## Avertissement

Ce projet est un outil d'aide. Les textes rappellent l'avis le plus répandu et citent leurs sources, mais ils ne remplacent ni l'avis d'un savant ni l'annonce officielle de ta communauté.

## Licence

[MIT](LICENSE) : libre d'utiliser, de modifier et de redistribuer.
