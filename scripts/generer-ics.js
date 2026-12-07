#!/usr/bin/env node
/*
 * Génère les agendas auxquels on peut s'abonner (dossier ics/).
 * Lancé par GitHub Actions à chaque modification de js/ajustements.js
 * et chaque mois. Usage local : node scripts/generer-ics.js
 *
 * Pour chaque pays d'annonce : ics/<pays>.ics, <pays>-rappels.ics,
 * <pays>-lundi-jeudi.ics et <pays>-lundi-jeudi-rappels.ics.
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
const tout = { ram: 1, fete: 1, sun: 1, int: 1, nuit: 1, heb: 1, disc: 1 };
const essentiel = Object.assign({}, tout, { disc: 0 });

const dossier = path.join(__dirname, "..", "ics");
fs.mkdirSync(dossier, { recursive: true });
let total = 0;
function ecrire(fichier, txt) {
  const cible = path.join(dossier, fichier);
  const avant = fs.existsSync(cible) ? fs.readFileSync(cible, "utf8") : "";
  if (avant !== txt) { fs.writeFileSync(cible, txt); total++; }
}

for (const pays of Object.keys(ANNONCES)) {
  const C = CM.creer({ ajustements: ANNONCES[pays], langue: "fr" });
  const nom = "Calendrier musulman" + (pays === "calcul" ? "" : " (" + CM.LANGUES.fr.sources[pays] + ")");
  for (const [suffixe, op] of [["", {}], ["-rappels", { rappel: true }], ["-lundi-jeudi", { hebdo: true }], ["-lundi-jeudi-rappels", { hebdo: true, rappel: true }]]) {
    ecrire(pays + suffixe + ".ics", C.ics(debut, n, Object.assign({ stamp, on: tout, nom }, op)));
  }
  if (pays === "calcul") {
    // Anciennes adresses, gardées pour les abonnements déjà en place.
    ecrire("calendrier-musulman.ics", C.ics(debut, n, { stamp, on: tout, nom }));
    ecrire("calendrier-musulman-rappels.ics", C.ics(debut, n, { stamp, on: tout, nom, rappel: true }));
    ecrire("calendrier-musulman-sans-commemorations.ics", C.ics(debut, n, { stamp, on: essentiel, nom }));
  }
}
console.log(total + " fichier(s) mis à jour, période " + debut.getFullYear() + "–" + (fin.getFullYear() - 1) + ", calendrier " + CM.calendrier);
