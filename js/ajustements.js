/*
 * Calendrier musulman — débuts de mois annoncés, par pays.
 *
 * Le calendrier calcule les dates avec le calendrier Umm al-Qura. Quand une
 * instance annonce un début de mois différent (observation du croissant),
 * ajoute une ligne dans la liste du pays concerné :
 *
 *   { mois: "1448-09", debut: "2027-02-09", source: "Grande Mosquée de Paris, Nuit du doute, https://…" },
 *
 * Ajoute la ligne même quand la date annoncée est celle du calcul : c'est ce qui retire
 * la mention « date à confirmer ».
 *
 * mois  : année et mois hégiriens (09 = Ramadan, 10 = Chawwal, 12 = Dhou al-hijja)
 * debut : date grégorienne du 1er jour du mois, au format AAAA-MM-JJ
 * source: qui l'a annoncé, avec un lien si possible (obligatoire pour qu'une contribution soit acceptée)
 *
 * Le plus simple pour proposer une annonce : le formulaire « Annonce d'un début de mois »
 * dans les Issues du dépôt. Un rappel s'ouvre tout seul la veille de chaque Nuit du doute.
 *
 * Une annonce ne change que son mois. Les mois voisins suivent le calcul, sauf s'il faut
 * les déplacer d'un jour pour qu'ils gardent 29 ou 30 jours. Le site et les agendas .ics se mettent à jour d'eux-mêmes.
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM_AJUSTEMENTS = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  return {
    // « calcul » ne reçoit jamais d'annonce : c'est le calendrier Umm al-Qura brut.
    calcul: [],
    arabie: [],
    // France : le CFCM fixe ses dates à l'avance par le calcul ; la Grande Mosquée de Paris annonce les siennes à la Nuit du doute.
    france: [
      { mois: "1448-09", debut: "2027-02-08", source: "CFCM, communiqué du 16 décembre 2026, https://www.algerie360.com/ramadan-2027-france-dates-debut-jeune-aid-el-fitr/" },
      { mois: "1448-10", debut: "2027-03-09", source: "CFCM, communiqué du 16 décembre 2026, https://www.algerie360.com/ramadan-2027-france-dates-debut-jeune-aid-el-fitr/" }
    ],
    paris: [],
    belgique: [],
    maroc: [],
    algerie: [],
    tunisie: []
  };
});
