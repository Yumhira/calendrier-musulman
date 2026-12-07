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
2. Crée une branche pour ton travail : `git switch -c nom-du-changement`.
3. Fais ton changement, puis vérifie :

   ```sh
   npm test            # doit afficher « Tous les tests passent. »
   npm run ics         # régénère les agendas si le moteur ou les textes ont changé
   npm run relecture   # si tu as modifié un texte de js/langues.js
   npm run audit       # si tu as touché l'interface (serveur local sur le port 8765)
   ```

4. Si l'interface a changé, augmente `VERSION` dans `sw.js` (par exemple `v11` devient `v12`). Sans ça, les personnes qui ont installé l'application gardent l'ancienne version.
5. Mets à jour `CLAUDE.md`.
6. Pousse ta branche et ouvre une pull request vers `main`. Haytham la relit avant la fusion.

Pour une petite correction évidente, comme une faute de frappe, un push direct sur `main` reste possible. Ne fais jamais de push forcé : des robots GitHub ajoutent eux-mêmes des commits sur `main`, par exemple pour régénérer les agendas.

## Règles du projet

- **Pas d'heures de prière** : le projet reste un calendrier.
- **Pas de bibliothèque ni d'étape de build** : HTML, CSS et JS écrits à la main.
- **Trois langues** : tout texte ajouté va dans `fr`, `en` et `ar` de `js/langues.js`. Le français fait foi.
- **Textes religieux** : chaque affirmation cite sa source (Boukhari, Muslim, sourate…). Choisis l'avis le plus répandu et reste neutre là où les savants divergent.
- **Agendas** : ne change jamais le format des identifiants d'événements (UID). Les agendas déjà abonnés afficheraient des doublons.
- **Commits** en français, en décrivant ce qui change pour l'utilisateur.

## Les annonces de début de mois

N'importe qui peut proposer une annonce avec le formulaire d'issue « Annonce d'un début de mois », source obligatoire. Une fois l'annonce vérifiée, Haytham ajoute le label `validée` et le robot met le calendrier à jour.
