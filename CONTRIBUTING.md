# Contribuer au Calendrier musulman

Ce guide s'adresse aux membres de l'équipe, comme Diae, et à toute personne qui veut contribuer.

## Avant tout : lire `CLAUDE.md`

[`CLAUDE.md`](CLAUDE.md) décrit l'état actuel du projet : son fonctionnement, les décisions déjà prises et les règles à respecter. Il faut le lire en entier avant de modifier le projet, et le mettre à jour dans le même commit que chaque changement. Si tu travailles avec Claude (Claude Code ou claude.ai), il lit ce fichier tout seul quand il ouvre le dépôt.

## Installer le projet

Il n'y a rien à installer à part Node 18 ou plus. Python et Playwright servent seulement à l'audit visuel.

```sh
git clone https://github.com/Yumhira/calendrier-musulman.git
cd calendrier-musulman
python3 -m http.server 8765      # puis ouvre http://localhost:8765
```

## Façon de travailler

1. Récupère les derniers changements : `git pull --rebase origin main`.
2. **Crée toujours une branche distincte** pour chaque changement, avant tout commit : `git switch -c nom-du-changement`. Ne travaille jamais directement sur `main`.
3. Fais ton changement, puis vérifie :

   ```sh
   npm test            # doit afficher « Tous les tests passent. »
   npm run ics         # régénère les agendas si le moteur ou les textes ont changé
   npm run relecture   # si tu as modifié un texte de js/langues.js
   npm run sources     # si tu as ajouté ou changé un hadith cité (référence dans sources/hadiths.json)
   npm run audit       # si tu as touché l'interface (serveur local sur le port 8765)
   ```

4. Si l'interface a changé, augmente `VERSION` dans `sw.js` (par exemple `v11` devient `v12`). Sans ça, les personnes qui ont installé l'application gardent l'ancienne version.
5. Mets à jour `CLAUDE.md`.
6. Pousse ta branche et ouvre une pull request vers `main`. Haytham la relit avant la fusion.

**Règle : on ne pousse jamais directement sur `main`**, même pour une faute de frappe. Chaque changement passe par sa propre branche et une pull request. Une branche par sujet : ne mélange pas deux changements sans rapport dans la même branche.

Ne fais jamais de push forcé sur `main` : des robots GitHub y ajoutent eux-mêmes des commits, par exemple pour régénérer les agendas.

## Ajouter une fonction

L'application est découpée en modules : un fichier par fonction dans `js/modules/`. Pour en ajouter une, par exemple le dhikr :

1. Crée `js/modules/dhikr.js` sur le modèle de `js/modules/avenir.js`. Il appelle `APP.module({...})` avec :
   - `id` : nom court (`"dhikr"`), qui sert aussi d'adresse (`#dhikr`) ;
   - `titre` : clé du texte du titre dans `ui` (`"tDhikr"`) ;
   - `icone` : nom d'une icône de `APP.ICONES` (ajoute-la dans `js/app.js` si besoin) ;
   - `place` : `"outil"` pour apparaître dans les outils de « Plus » et dans le menu latéral, `"principal"` pour la barre du bas (elle en a 3, à garder au maximum à 5) ;
   - `ordre` : position dans les menus ;
   - `css` : les styles propres au module, qui n'utilisent que les variables de `css/app.css` ;
   - `html()` : le contenu de la page ; `init()` : les événements ; `rendre()` : la mise à jour quand la date, la langue ou les réglages changent.
2. Ajoute `<script src="js/modules/dhikr.js"></script>` dans `index.html`, avant `APP.demarrer()`.
3. Ajoute le fichier à la liste `FICHIERS` de `sw.js` et augmente `VERSION`.
4. Ajoute ses textes dans la partie `ui` de `js/langues.js`, en fr, en et ar (les tests vérifient que rien ne manque).
5. Utilise les composants communs : `.section`, `.lignes`/`.ligne`, `.trait`, `.ico`, `.btn`, `.choix`, et les couleurs `--c-ram`, `--c-fete`, `--c-sun`, `--c-int`, `--c-nuit`, `--c-heb`. Pas de cartes ni de boîtes colorées : des lignes et du texte (style « Hilal », voir `CLAUDE.md`).
6. Animations : seulement `transform` et `opacity`, courtes (moins de 0,5 s), en réponse à un geste. `prefers-reduced-motion` les coupe toutes ; ne mets jamais de `!important` qui l'en empêcherait.

## Règles du projet

- **Pas d'heures de prière** : le projet reste un calendrier.
- **Pas de bibliothèque ni d'étape de build** : HTML, CSS et JS écrits à la main.
- **Trois langues** : tout texte ajouté va dans `fr`, `en` et `ar` de `js/langues.js`. Le français fait foi.
- **Textes religieux** : chaque affirmation cite sa source (Boukhari, Muslim, sourate…). Choisis l'avis le plus répandu et reste neutre là où les savants divergent.
- **Agendas** : ne change jamais le format des identifiants d'événements (UID). Les agendas déjà abonnés afficheraient des doublons.
- **Commits** en français, en décrivant ce qui change pour l'utilisateur.

## Les annonces de début de mois

N'importe qui peut proposer une annonce avec le formulaire d'issue « Annonce d'un début de mois », source obligatoire. Une fois l'annonce vérifiée, Haytham ajoute le label `validée` et le robot met le calendrier à jour.
