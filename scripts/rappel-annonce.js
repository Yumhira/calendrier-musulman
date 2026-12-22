#!/usr/bin/env node
/*
 * Dit si aujourd'hui est le 29 d'un mois dont la fin dépend de l'observation
 * du croissant (Cha'bane, Ramadan, Dhou al-qi'da). Si oui, affiche en JSON le
 * titre et le texte d'un rappel, que le workflow « Rappel d'annonce » publie
 * en issue. Sinon, n'affiche rien.
 * Usage : node scripts/rappel-annonce.js [AAAA-MM-JJ]
 */
"use strict";
process.env.TZ = "UTC";
const CM = require("../js/calendrier.js");
const fr = CM.LANGUES.fr;

const arg = process.argv[2];
const jour = arg ? CM.parse(arg) : (n => new Date(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12))(new Date());
const h = CM.creer().hij(jour);
const SUIVANT = { 8: "Ramadan", 9: "Chawwal (Aïd al-Fitr)", 11: "Dhou al-hijja (Arafat et Aïd al-Adha)" };
if (h.d !== 29 || !SUIVANT[h.m]) process.exit(0);

const m = h.m + 1, a = h.y, mm = String(m).padStart(2, "0");
const C = CM.creer(), demain = CM.add(jour, 1), apres = CM.add(jour, 2);
const calcul = C.hij(demain).m === m ? demain : apres;
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
console.log(JSON.stringify({
  titre: `Nuit du doute : début de ${fr.mois[m - 1]} ${a}`,
  texte: [
    `Ce soir (29 ${fr.mois[h.m - 1]} ${a}), les instances guettent le croissant de **${SUIVANT[h.m]}**.`,
    "",
    `- Si le croissant est vu ce soir : le mois commence le **${iso(demain)}**.`,
    `- Sinon : le mois commence le **${iso(apres)}**.`,
    `- Le calcul Umm al-Qura, utilisé par défaut, le fait commencer le **${iso(calcul)}**.`,
    "",
    "Pour **chaque pays**, même si la date annoncée est celle du calcul, ajouter une ligne dans `js/ajustements.js` (c'est ce qui retire « date à confirmer ») :",
    "",
    "```js",
    `{ mois: "${a}-${mm}", debut: "AAAA-MM-JJ", source: "…" },`,
    "```",
    "",
    "Ou proposer l'annonce avec le formulaire « Annonce d'un début de mois ». Fermer ce rappel une fois les pays à jour.",
    "",
    "@Yumhira"
  ].join("\n")
}));
