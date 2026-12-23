#!/usr/bin/env node
/*
 * Produit docs/relecture-textes.md : tous les textes religieux du calendrier,
 * en français, anglais et arabe, avec leur source, pour qu'une personne de
 * savoir puisse les vérifier. À relancer après chaque modification de js/langues.js :
 *   node scripts/relecture.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const L = require("../js/langues.js");

// Quand l'explication s'affiche, et ce qu'elle affirme et qu'il faut vérifier.
const ENTREES = [
  ["ram", "Tout le mois de Ramadan", "Obligation du jeûne et ses conditions ; rattrapage pour malades et voyageurs."],
  ["dixn", "Du 21 Ramadan à la fin du mois", "Effort redoublé et i'tikaf du Prophète ﷺ (Boukhari, Muslim) ; la 21e nuit commence au coucher du soleil le 20."],
  ["qadr", "Nuits impaires des dix derniers jours (21, 23, 25, 27, 29)", "Sourate 97 ; recherche dans les nuits impaires ; chaque nuit est annoncée le jour où elle commence, au coucher du soleil (la 27e nuit : le soir du 26)."],
  ["fitr", "1 Chawwal", "Zakat al-fitr avant la prière ; interdiction de jeûner."],
  ["chaw", "2 au 7 Chawwal (proposés)", "Hadith des six jours (Muslim) ; consécutifs ou non ; à partir du 2."],
  ["dix", "1 au 8 Dhou al-hijja", "Meilleurs jours (Boukhari) ; jeûne recommandé du 1er au 9."],
  ["tarw", "8 Dhou al-hijja", "Les pèlerins vont à Mina ; jeûne recommandé pour les autres."],
  ["arafa", "9 Dhou al-hijja", "Expiation de deux années (Muslim) ; pour qui n'est pas pèlerin."],
  ["adha", "10 Dhou al-hijja", "Sacrifice possible jusqu'au coucher du soleil du 13 ; interdiction de jeûner."],
  ["tach", "11 au 13 Dhou al-hijja", "« Jours où l'on mange, boit et évoque Allah » (Muslim) ; jeûne interdit ; takbir."],
  ["nouv", "1 Mouharram", "Années comptées depuis l'arrivée du Prophète ﷺ à Médine (Boukhari 3934) ; simple repère de date, aucun acte prescrit."],
  ["tasua", "9 Mouharram", "Jeûner le 9 avec le 10 (Muslim)."],
  ["achoura", "10 Mouharram", "Expiation de l'année passée (Muslim) ; Moïse sauvé de Pharaon."],
  ["bid", "13, 14 et 15 de chaque mois (sauf Ramadan et le 13 Dhou al-hijja)", "Trois jours par mois comme toute l'année ; les 13, 14, 15 (Nasa'i, Tirmidhi)."],
  ["lj", "Chaque lundi et jeudi (hors Ramadan et jours interdits)", "Jeûne du Prophète ﷺ ; présentation des œuvres (Tirmidhi)."],
  ["jum", "Chaque vendredi", "Obligation pour les hommes ; sourate al-Kahf ; vendredi seul déconseillé pour le jeûne."],
  ["doute", "29 Cha'bane, 29 Ramadan et 29 Dhou al-qi'da", "On guette le croissant ce soir-là ; hadith « Jeûnez à sa vue… » (Boukhari 1909)."]
];
const NOTES = [[1, "Mouharram"], [7, "Rajab"], [8, "Cha'bane"], [9, "Ramadan"], [11, "Dhou al-qi'da"], [12, "Dhou al-hijja"]];

const l = [];
l.push("# Relecture des textes religieux", "");
l.push("Ce document rassemble toutes les explications affichées par le calendrier, dans les trois langues, pour qu'une personne de savoir (imam, enseignant, étudiant en sciences islamiques) puisse les vérifier.", "");
l.push("Il est généré à partir de [`js/langues.js`](../js/langues.js) par `node scripts/relecture.js` : ne le modifie pas à la main, corrige le texte dans `js/langues.js` puis relance le script.", "");
l.push("## Comment relire", "");
l.push("Pour chaque entrée, vérifie :", "");
l.push("1. que l'affirmation est juste et formulée selon l'avis le plus répandu ;");
l.push("2. que la source citée (Boukhari, Muslim, Tirmidhi…) est la bonne ;");
l.push("3. que les traductions anglaise et arabe disent la même chose que le français.", "");
l.push("Coche « Validé » ou écris ta correction sous « Remarque », puis ouvre une issue ou une pull request avec ce fichier. Indique ton nom et ta qualité si tu le souhaites.", "");
l.push("Les dates elles-mêmes (Umm al-Qura, annonces par pays) ne sont pas l'objet de cette relecture.", "");
l.push("## Explications des événements", "");
for (const [id, quand, verif] of ENTREES) {
  const SP = { qadr: "Nuits impaires et Laylat al-Qadr", lj: "Jeûne du lundi et du jeudi" };
  const ev = L.fr.ev[id] || [id];
  const titre = SP[id] || (ev[1] || ev[0]).replace(/ \{y\}| \{d\}/g, "");
  l.push(`### ${titre}`, "");
  l.push(`**Affiché :** ${quand}`, "");
  l.push(`**À vérifier :** ${verif}`, "");
  l.push(`- **Français :** ${L.fr.desc[id]}`);
  l.push(`- **English:** ${L.en.desc[id]}`);
  l.push(`- **العربية:** ${L.ar.desc[id]}`, "");
  if (L.fr.faire && L.fr.faire[id]) {
    l.push("**À faire :**", "");
    let n = 0;
    L.fr.faire[id].forEach((f, i) => {
      if (f.startsWith("§ ")) l.push("", `*${f.slice(2)}* / *${L.en.faire[id][i].slice(2)}* / *${L.ar.faire[id][i].slice(2)}*`, "");
      else l.push(`${++n}. ${f}  `, `   ${L.en.faire[id][i]}  `, `   ${L.ar.faire[id][i]}`);
    });
    l.push("");
  }
  l.push("- [ ] Validé", "- Remarque :", "");
}
l.push("## Notes sur les mois", "");
for (const [m, nom] of NOTES) {
  l.push(`### ${nom}`, "");
  l.push(`- **Français :** ${L.fr.notes[m]}`, `- **English:** ${L.en.notes[m]}`, `- **العربية:** ${L.ar.notes[m]}`, "");
  l.push("- [ ] Validé", "- Remarque :", "");
}
l.push("## Rattrapage du Ramadan", "");
for (const k of ["objAicha", "objAide", "objTrop"]) l.push(`- **Français :** ${L.fr.ui[k]}`, `- **English:** ${L.en.ui[k]}`, `- **العربية:** ${L.ar.ui[k]}`, "");
l.push("- [ ] Validé", "- Remarque :", "");
l.push("## Zakat", "");
l.push("Calcul (`js/modules/zakat.js`) : liquidités, or et argent, marchandises et créances, moins les dettes à payer maintenant ; nissab de 85 g d'or ou 595 g d'argent, au choix ; 2,5 % du total. À vérifier en particulier : le retrait des dettes et l'équivalence en grammes.", "");
l.push(`- **Français :** ${L.fr.ui.zkSeuilAide}`, `- **English:** ${L.en.ui.zkSeuilAide}`, `- **العربية:** ${L.ar.ui.zkSeuilAide}`, "");
L.fr.ui.zkPoints.forEach((x, i) => l.push(`${i + 1}. ${x}  `, `   ${L.en.ui.zkPoints[i]}  `, `   ${L.ar.ui.zkPoints[i]}`));
l.push("", "- [ ] Validé", "- Remarque :", "");
l.push("## Les 99 noms d'Allah", "");
l.push("Liste de Tirmidhi (3507), dans son ordre. Les noms arabes viennent de l'API Aladhan, corrigés ; la translittération et les sens français et anglais ont été rédigés pour ce projet (fichier [`js/noms.js`](../js/noms.js)). En arabe, l'appli n'affiche que le nom.", "");
l.push(`- **Introduction :** ${L.fr.ui.nomsIntro}`, `- **Note sur la liste :** ${L.fr.ui.nomsListe}`, "");
l.push("| N° | Nom | Translittération | Sens (français) | Sens (anglais) |", "|---|---|---|---|---|");
require("../js/noms.js").forEach(([a, t, fr, en], i) => l.push(`| ${i + 1} | ${a} | ${t} | ${fr} | ${en} |`));
l.push("", "- [ ] Validé", "- Remarque :", "");
l.push("## Adhkar du matin, du soir, après la prière et au coucher", "");
l.push("Sélection du fichier [`js/dhikr.js`](../js/dhikr.js). Sourates 112 à 114 et verset du Trône : texte « quran-simple » d'api.alquran.cloud. Textes des hadiths comparés à Bayan (`npm run sources`). La translittération, les traductions du sens et les phrases sur le mérite ont été rédigées pour ce projet. À vérifier : le texte arabe et ses voyelles, la translittération, le nombre de répétitions, le moment (matin, soir ou les deux), la traduction et la source.", "");
l.push(`- **Introduction :** ${L.fr.ui.dhIntro}`, `- **Introduction (après la prière) :** ${L.fr.ui.dhIntroP}`, `- **Introduction (coucher) :** ${L.fr.ui.dhIntroN}`, `- **Note :** ${L.fr.ui.dhNote}`, "");
const QUAND = { m: "matin", s: "soir", ms: "matin et soir", p: "après chaque prière obligatoire", n: "au coucher" };
for (const d of require("../js/dhikr.js")) {
  const v = (x, p) => (x && typeof x === "object" ? x[p] : x);
  const P = typeof d.ar === "object" ? ["m", "s"] : [d.quand.includes("m") ? "m" : "s"];
  l.push(`### ${d.id} : ${QUAND[d.quand]}, ${d.n} fois (${d.src.fr})`, "");
  for (const p of P) {
    if (P.length > 1) l.push(`*${p === "m" ? "Matin" : "Soir"}*`, "");
    l.push(`- **Arabe :** ${v(d.ar, p).replace(/\n/g, " / ")}`, `- **Translittération :** ${v(d.tr, p).replace(/\n/g, " / ")}`, `- **Français :** ${v(d.fr, p)}`, `- **English:** ${v(d.en, p)}`, "");
  }
  if (d.etapes) l.push("- **Étapes, dites à la suite :** " + d.etapes.map(e => `${e.n} × ${e.tr}`).join(" ; "), "");
  l.push(`- **Mérite :** ${d.fadl.fr}`, `- **Merit:** ${d.fadl.en}`, `- **الفضل:** ${d.fadl.ar}`, "");
  l.push("- [ ] Validé", "- Remarque :", "");
}
l.push("## Choix de classement", "");
l.push("Ces choix ne sont pas des textes mais engagent aussi le contenu :", "");
l.push("- Aucune commémoration sans fondement établi n'est proposée : le Mawlid, l'Isra wal-Mi'raj, la mi-Cha'bane, l'anniversaire de Badr et une 27e nuit mise en avant ont été retirés en décembre 2026. Le nouvel an hégirien est affiché comme simple repère de date, sans acte associé. Les cinq nuits impaires sont présentées à égalité.");
l.push("- Le 13 Dhou al-hijja n'est pas compté parmi les jours blancs, puisqu'il fait partie des jours de Tachriq.");
l.push("- Les jours blancs et les lundis et jeudis ne sont pas proposés pendant le Ramadan ni les jours où le jeûne est interdit.");
l.push("- Les six jours de Chawwal sont affichés du 2 au 7, à titre indicatif : ils peuvent être jeûnés à d'autres dates du mois.", "");
l.push("- [ ] Validé", "- Remarque :", "");

const cible = path.join(__dirname, "..", "docs", "relecture-textes.md");
fs.mkdirSync(path.dirname(cible), { recursive: true });
fs.writeFileSync(cible, l.join("\n"));
console.log("docs/relecture-textes.md : " + ENTREES.length + " explications, " + NOTES.length + " notes de mois");
