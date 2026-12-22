#!/usr/bin/env node
/*
 * Génère les agendas auxquels on peut s'abonner (dossier ics/).
 * Lancé par GitHub Actions à chaque modification de js/ajustements.js
 * et chaque mois. Usage local : node scripts/generer-ics.js
 *
 * Pour chaque pays d'annonce : ics/<pays>.ics et ics/<pays>-rappels.ics (en français),
 * puis ics/<pays>-en(-rappels).ics et ics/<pays>-ar(-rappels).ics,
 * avec tous les événements (lundis, jeudis et vendredis compris).
 * Les fichiers ne changent que si les dates changent (période fixée à
 * l'année civile), pour éviter un commit à chaque exécution.
 */
"use strict";
process.env.TZ = process.env.TZ || "UTC";
const fs = require("fs");
const path = require("path");
const CM = require("../js/calendrier.js");
const ANNONCES = require("../js/ajustements.js");

const an = new Date().getFullYear();
const debut = new Date(an - 1, 0, 1, 12);
const fin = new Date(an + 4, 0, 1, 12);
const n = CM.days(debut, fin);
const stamp = new Date(an, 0, 1, 0, 0);
const tout = { ram: 1, fete: 1, sun: 1, int: 1, nuit: 1, heb: 1 };

const dossier = path.join(__dirname, "..", "ics");
fs.mkdirSync(dossier, { recursive: true });
let total = 0;
function ecrire(fichier, txt) {
  const cible = path.join(dossier, fichier);
  const avant = fs.existsSync(cible) ? fs.readFileSync(cible, "utf8") : "";
  if (avant !== txt) { fs.writeFileSync(cible, txt); total++; }
}

for (const pays of Object.keys(ANNONCES)) {
  // Tous les événements, jours de la semaine compris ; avec ou sans rappel la veille.
  // Le français garde l'adresse sans langue, pour les abonnés déjà en place.
  for (const langue of Object.keys(CM.LANGUES)) {
    const X = CM.creer({ ajustements: ANNONCES[pays], langue });
    for (const [suffixe, op] of [["", {}], ["-rappels", { rappel: true }]]) {
      ecrire(pays + (langue === "fr" ? "" : "-" + langue) + suffixe + ".ics", X.ics(debut, n, Object.assign({ stamp, on: tout, nom: X.T.ui.titre, hebdo: true }, op)));
    }
  }
  const C = CM.creer({ ajustements: ANNONCES[pays], langue: "fr" }), nom = "Calendrier musulman";
  if (pays === "calcul") {
    // Anciennes adresses, gardées pour les abonnements déjà en place.
    ecrire("calendrier-musulman.ics", C.ics(debut, n, { stamp, on: tout, nom, hebdo: true }));
    ecrire("calendrier-musulman-rappels.ics", C.ics(debut, n, { stamp, on: tout, nom, hebdo: true, rappel: true }));
    // Les commémorations ont été retirées : ce fichier est désormais identique au précédent.
    ecrire("calendrier-musulman-sans-commemorations.ics", C.ics(debut, n, { stamp, on: tout, nom, hebdo: true }));
  }
}
console.log(total + " fichier(s) mis à jour, période " + debut.getFullYear() + "–" + (fin.getFullYear() - 1) + ", calendrier " + CM.calendrier);
