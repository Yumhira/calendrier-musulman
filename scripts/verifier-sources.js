// Vérifie les hadiths cités dans les textes du calendrier avec l'API Bayan (bayan.alwa7i.com).
// Pour chaque référence de sources/hadiths.json : récupère le hadith à ce numéro, contrôle que
// le texte contient les mots attendus, relève le jugement disponible et écrit
// docs/verification-sources.md. Usage : node scripts/verifier-sources.js
// Bayan : sans clé, 120 requêtes par minute. Textes OpenITI (CC BY-NC-SA 4.0) : on n'en garde
// qu'un court extrait, avec le lien vers la source.
"use strict";
const fs = require("fs");
const path = require("path");

const RACINE = path.join(__dirname, "..");
const { references, hors_bayan } = JSON.parse(fs.readFileSync(path.join(RACINE, "sources/hadiths.json"), "utf8"));
const API = "https://bayan.alwa7i.com/api/hadith/";

const LIVRES = {
  "sahih-al-bukhari": "Boukhari", "sahih-muslim": "Muslim", "sunan-abi-dawud": "Abou Dawoud",
  "jami-al-tirmidhi": "Tirmidhi", "sunan-al-nasai": "Nasa'i", "sunan-ibn-majah": "Ibn Maja",
  "musnad-ahmad": "Ahmad", "al-muwatta": "Muwatta"
};
const SAHIHAYN = ["sahih-al-bukhari", "sahih-muslim"];

// Retire voyelles, tatweel et variantes de lettres pour comparer des textes arabes.
const normal = s => (s || "")
  .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "")
  .replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/\s+/g, " ");

const pause = ms => new Promise(r => setTimeout(r, ms));

async function lire(livre, numero, seq) {
  for (let essai = 0; essai < 3; essai++) {
    const r = await fetch(seq ? `${API}${livre}/${seq}` : `${API}${livre}?number=${numero}`, { headers: { "User-Agent": "calendrier-musulman (verification des sources)" } });
    if (r.status === 503) { await pause(1000 * (Number(r.headers.get("retry-after")) || 5)); continue; }
    if (!r.ok) return { erreur: "HTTP " + r.status };
    return r.json();
  }
  return { erreur: "service occupé" };
}

// Jugement : celui de Bayan s'il existe, sinon le verdict du compilateur à la fin du texte (Tirmidhi),
// sinon l'authenticité reconnue des deux Sahih.
function jugement(livre, h) {
  if (h.grade) return typeof h.grade === "object" ? (h.grade.label || "") : h.grade;
  const t = normal(h.fullText || h.text);
  // Verdict du compilateur : « حديث حسن صحيح », « حديث غريب »… (le dernier du texte compte)
  const v = [...t.matchAll(/حديث ((?:حسن|صحيح|غريب|ضعيف|منكر)(?: (?:حسن|صحيح|غريب))*)/g)];
  if (v.length && livre === "jami-al-tirmidhi") return "Tirmidhi : « " + v[v.length - 1][1] + " »";
  if (SAHIHAYN.includes(livre)) return "Sahih (recueil authentique)";
  return "non indiqué par Bayan";
}

(async () => {
  const lignes = [];
  let ok = 0;
  for (const ref of references) {
    const h = await lire(ref.livre, ref.numero, ref.seq);
    await pause(600);
    const nom = `${LIVRES[ref.livre] || ref.livre} ${ref.numero}`;
    if (h.erreur) { lignes.push({ ref, nom, etat: "❓ " + h.erreur, jug: "", lien: "" }); continue; }
    const trouve = normal(h.fullText || h.text).includes(normal(ref.cle));
    if (trouve) ok++;
    lignes.push({ ref, nom, etat: trouve ? "✅ texte conforme" : "⚠️ mots « " + ref.cle + " » absents", jug: jugement(ref.livre, h), lien: (h.link || "").replace(/\?utm_[^ ]*$/, "") });
  }

  const md = [
    "# Vérification des hadiths cités",
    "",
    "Fichier généré par `node scripts/verifier-sources.js` à partir de `sources/hadiths.json`, avec l'API [Bayan](https://bayan.alwa7i.com) (textes OpenITI, CC BY-NC-SA 4.0). Ne pas modifier à la main.",
    "",
    `Dernière vérification : ${new Date().toISOString().slice(0, 10)}. **${ok} référence(s) sur ${references.length}** ont un texte conforme au numéro indiqué.`,
    "",
    "« Texte conforme » veut dire que le hadith à ce numéro contient bien les mots attendus. Cela ne remplace pas la relecture par une personne de savoir : elle vérifie aussi que le texte du calendrier rend fidèlement le sens du hadith.",
    "",
    "| Événement | Affirmation du calendrier | Référence | Vérification | Jugement |",
    "|---|---|---|---|---|",
    ...lignes.map(l => `| ${l.ref.evenements.join(", ")} | ${l.ref.affirmation} | ${l.lien ? `[${l.nom}](${l.lien})` : l.nom} | ${l.etat} | ${l.jug} |`),
    "",
    "## Sources hors Bayan, à vérifier à la main",
    "",
    "| Événement | Affirmation | Source |",
    "|---|---|---|",
    ...hors_bayan.map(x => `| ${x.evenements.join(", ")} | ${x.affirmation} | ${x.source} |`),
    ""
  ].join("\n");
  fs.writeFileSync(path.join(RACINE, "docs/verification-sources.md"), md);
  console.log(`docs/verification-sources.md : ${ok}/${references.length} référence(s) conformes`);
  const ko = lignes.filter(l => !l.etat.startsWith("✅"));
  ko.forEach(l => console.log("  " + l.nom + " : " + l.etat));
  process.exitCode = ko.length ? 1 : 0;
})();
