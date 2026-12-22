#!/usr/bin/env node
/*
 * Ajoute à js/ajustements.js l'annonce décrite dans une issue créée avec le
 * formulaire « Annonce d'un début de mois ». Lancé par le workflow
 * « Appliquer une annonce » quand l'étiquette « validée » est posée.
 *
 * Entrée : le texte de l'issue dans la variable d'environnement CORPS.
 * Sortie : une ligne JSON {ok, message} ; le fichier n'est modifié que si ok.
 * Usage local : CORPS="$(cat issue.md)" node scripts/appliquer-annonce.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const CM = require("../js/calendrier.js");

const FICHIER = path.join(__dirname, "..", "js", "ajustements.js");
const PAYS = { "Arabie saoudite": "arabie", "France (CFCM)": "france", "France (Grande Mosquée de Paris)": "paris", "Belgique": "belgique", "Maroc": "maroc", "Algérie": "algerie", "Tunisie": "tunisie" };
const fin = (ok, message) => { console.log(JSON.stringify({ ok, message })); process.exit(0); };

// Le formulaire GitHub produit des sections « ### Titre » suivies de la réponse.
const corps = (process.env.CORPS || "").replace(/\r/g, "");
const champ = titre => {
  const m = corps.match(new RegExp("###\\s*" + titre + "[^\\n]*\\n+([\\s\\S]*?)(?=\\n###|$)"));
  const v = m ? m[1].trim() : "";
  return v === "_No response_" ? "" : v;
};
const pays = PAYS[champ("Pays")];
const moisNum = (champ("Mois").match(/\((\d{2})\)/) || [])[1];
const annee = champ("Année hégirienne");
const debut = champ("Date du 1er jour du mois");
const source = champ("Source de l'annonce").replace(/\s+/g, " ").slice(0, 300);

if (!pays) fin(false, "Pays « " + (champ("Pays") || "vide") + " » : il n'a pas de liste d'annonces. Ajoute-le à la main dans js/ajustements.js et js/langues.js.");
if (!moisNum) fin(false, "Mois non reconnu : choisis un mois de la liste, ou ajoute l'annonce à la main.");
if (!/^1[3-5]\d\d$/.test(annee)) fin(false, "Année hégirienne invalide : « " + annee + " ».");
if (!/^\d{4}-\d{2}-\d{2}$/.test(debut) || isNaN(CM.parse(debut))) fin(false, "Date invalide : « " + debut + " ». Format attendu : AAAA-MM-JJ.");
if (source.length < 5) fin(false, "Source manquante : une annonce sans source ne peut pas être retenue.");

const mois = annee + "-" + moisNum;
// Contrôle de cohérence : la date annoncée doit être à un ou deux jours du calcul.
const calc = CM.creer().hij(CM.parse(debut));
const proche = [-2, -1, 0, 1, 2].some(k => { const h = CM.creer().hij(CM.add(CM.parse(debut), k)); return h.y === +annee && h.m === +moisNum && h.d === 1; });
if (!proche) fin(false, `Le ${debut} est loin du début de ${mois} selon le calcul (ce jour-là : ${calc.d}/${calc.m}/${calc.y}). Vérifie le mois, l'année et la date.`);

// Mise à jour : une seule annonce par pays et par mois, la plus récente remplace l'ancienne.
const A = require(FICHIER);
const liste = (A[pays] || []).filter(x => x.mois !== mois);
const remplace = liste.length !== (A[pays] || []).length;
liste.push({ mois, debut, source });
liste.sort((a, b) => a.mois.localeCompare(b.mois));
A[pays] = liste;

// Réécrit le fichier en gardant son en-tête.
const texte = fs.readFileSync(FICHIER, "utf8");
const entete = texte.slice(0, texte.indexOf("  return {"));
const COMMENTAIRES = {
  calcul: "« calcul » ne reçoit jamais d'annonce : c'est le calendrier Umm al-Qura brut.",
  france: "France : le CFCM fixe ses dates à l'avance par le calcul ; la Grande Mosquée de Paris annonce les siennes à la Nuit du doute."
};
const ligne = x => `      { mois: ${JSON.stringify(x.mois)}, debut: ${JSON.stringify(x.debut)}, source: ${JSON.stringify(x.source)} }`;
const blocs = Object.keys(A).map(k => {
  const L = A[k];
  const com = COMMENTAIRES[k] ? "    // " + COMMENTAIRES[k] + "\n" : "";
  return com + (L.length ? `    ${k}: [\n${L.map(ligne).join(",\n")}\n    ]` : `    ${k}: []`);
});
fs.writeFileSync(FICHIER, entete + "  return {\n" + blocs.join(",\n") + "\n  };\n});\n");

const nom = require("../js/langues.js").fr;
fin(true, `${remplace ? "Annonce remplacée" : "Annonce ajoutée"} : début de ${nom.mois[+moisNum - 1]} ${annee} le ${debut} pour ${nom.sources[pays]} (source : ${source}).`);
