/*
 * Calendrier musulman — débuts de mois annoncés.
 *
 * Le calendrier calcule les dates avec le calendrier Umm al-Qura. Quand une
 * instance annonce un début de mois différent (observation du croissant),
 * ajoute une ligne ici :
 *
 *   { mois: "1448-09", debut: "2027-02-09", source: "Grande Mosquée de Paris, Nuit du doute" },
 *
 * mois  : année et mois hégiriens (09 = Ramadan, 10 = Chawwal, 12 = Dhou al-hijja)
 * debut : date grégorienne du 1er jour du mois, au format AAAA-MM-JJ
 * source: qui l'a annoncé (obligatoire pour qu'une contribution soit acceptée)
 *
 * Un ajustement décale les dates calculées à partir de ce jour, jusqu'au
 * prochain ajustement. Le site et l'agenda .ics se mettent à jour d'eux-mêmes.
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM_AJUSTEMENTS = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  return [
    // Aucun ajustement pour l'instant : les dates suivent le calcul Umm al-Qura.
  ];
});
