#!/usr/bin/env node
/*
 * Génère les agendas auxquels on peut s'abonner (ics/*.ics).
 * Lancé par GitHub Actions à chaque modification de js/ajustements.js
 * et chaque mois. Usage local : node scripts/generer-ics.js
 *
 * Les fichiers ne changent que si les dates changent (période fixée à
 * l'année civile), pour éviter un commit à chaque exécution.
 */
"use strict";
process.env.TZ = process.env.TZ || "UTC";
const fs = require("fs");
const path = require("path");
const CM = require("../js/calendrier.js");
const ajustements = require("../js/ajustements.js");

const ANS = 10;
const an = new Date().getFullYear();
const debut = new Date(an - 1, 0, 1, 12);
const fin = new Date(an + ANS, 0, 1, 12);
const n = CM.days(debut, fin);
const stamp = new Date(an, 0, 1, 0, 0);

const C = CM.creer({ ajustements });
const tout = { ram: 1, fete: 1, sun: 1, int: 1, nuit: 1, heb: 0, disc: 1 };
const essentiel = { ram: 1, fete: 1, sun: 1, int: 1, nuit: 1, heb: 0, disc: 0 };

const sorties = [
  ["calendrier-musulman.ics", { on: tout, nom: "Calendrier musulman" }],
  ["calendrier-musulman-rappels.ics", { on: tout, rappel: true, nom: "Calendrier musulman" }],
  ["calendrier-musulman-sans-commemorations.ics", { on: essentiel, nom: "Calendrier musulman" }]
];

const dossier = path.join(__dirname, "..", "ics");
fs.mkdirSync(dossier, { recursive: true });
for (const [fichier, op] of sorties) {
  const txt = C.ics(debut, n, Object.assign({ stamp }, op));
  const cible = path.join(dossier, fichier);
  const avant = fs.existsSync(cible) ? fs.readFileSync(cible, "utf8") : "";
  if (avant !== txt) fs.writeFileSync(cible, txt);
  const nb = (txt.match(/BEGIN:VEVENT/g) || []).length;
  console.log((avant === txt ? "inchangé " : "écrit    ") + fichier + " (" + nb + " événements, " + debut.getFullYear() + "–" + (fin.getFullYear() - 1) + ")");
}
console.log("Calendrier : " + CM.calendrier + ", ajustements : " + ajustements.length);
