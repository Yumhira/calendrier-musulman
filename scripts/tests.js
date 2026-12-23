#!/usr/bin/env node
/* Vérifications rapides : node scripts/tests.js */
"use strict";
process.env.TZ = "UTC";
const assert = require("assert");
const CM = require("../js/calendrier.js");
const ANNONCES = require("../js/ajustements.js");

const C = CM.creer();
const h = s => { const r = C.hij(CM.parse(s)); return r.d + "/" + r.m + "/" + r.y; };

// Dates Umm al-Qura connues
assert.strictEqual(h("2027-02-08"), "1/9/1448", "1er Ramadan 1448");
assert.strictEqual(h("2027-05-16"), "10/12/1448", "Aïd al-Adha 1448");
assert.strictEqual(h("2027-06-06"), "1/1/1449", "Nouvel an 1449");

// Une annonce décale le mois et ce qui suit
const A = CM.creer({ ajustements: [{ mois: "1448-09", debut: "2027-02-09" }] });
const a = s => { const r = A.hij(CM.parse(s)); return r.d + "/" + r.m; };
assert.strictEqual(a("2027-02-08"), "30/8", "veille décalée = 30 Cha'bane");
assert.strictEqual(a("2027-02-09"), "1/9", "Ramadan annoncé");
assert.strictEqual(a("2027-03-10"), "1/10", "Aïd décalé");
// … mais pas les années suivantes, et la veille n'est jamais un deuxième « 30 »
assert.strictEqual(a("2028-01-28"), "1/9", "Ramadan 1449 revient au calcul");
assert.strictEqual(a("2027-05-07"), "1/12", "Dhou al-hijja 1448 revient au calcul");
assert.strictEqual(a("2027-02-07"), "29/8", "Cha'bane garde 30 jours au plus, sans jour en double");
for (const aj of [["1448-09", "2027-02-09"], ["1448-09", "2027-02-07"], ["1448-10", "2027-03-10"], ["1448-12", "2027-05-08"]]) {
  const X = CM.creer({ ajustements: [{ mois: aj[0], debut: aj[1] }] });
  let long = 0;
  for (let i = 0; i < 900; i++) {
    const x = X.hij(CM.add(CM.parse("2026-06-16"), i));
    if (x.d === 1) { assert.ok(!i || long === 29 || long === 30, "mois de " + long + " jours après l'annonce " + aj); long = 0; }
    assert.strictEqual(x.d, ++long, "jours qui se suivent après l'annonce " + aj);
  }
}
// Une annonce égale au calcul ne change aucune date
const EG = CM.creer({ ajustements: [{ mois: "1448-09", debut: "2027-02-08" }] });
for (let i = 0; i < 900; i++) { const d = CM.add(CM.parse("2026-01-01"), i); assert.deepStrictEqual(EG.hij(d), C.hij(d), "annonce égale au calcul"); }

// Conversion dans les deux sens, y compris avec une annonce
for (const X of [C, A, CM.creer({ adj: 1 })]) for (let i = 0; i < 1500; i += 7) {
  const d = CM.add(CM.parse("2025-01-01"), i), x = X.hij(d);
  assert.strictEqual(CM.key(X.jour(x.y, x.m, x.d)), CM.key(d), "aller-retour hégirien du " + CM.key(d));
}
assert.strictEqual(CM.key(C.jour(1448, 9, 1)), "2027-2-8", "1er Ramadan 1448 en grégorien");
assert.strictEqual(C.jour(1448, 9, 30), null, "Ramadan 1448 compte 29 jours selon le calcul");
for (const [y, m] of [[1357, 1], [1400, 6], [1500, 12]]) { const d = C.jour(y, m, 1), x = C.hij(d); assert.deepStrictEqual([x.y, x.m, x.d], [y, m, 1], "début de " + m + "/" + y); }

// Nuit du doute le 29 de Cha'bane, de Ramadan et de Dhou al-qi'da ; grandes dates « à confirmer » sans annonce
assert.ok(C.evs(CM.parse("2027-02-06")).some(x => x.id === "doute"), "nuit du doute le 29 Cha'bane 1448");
assert.ok(C.evs(CM.parse("2027-02-08")).find(x => x.id === "ram").aConfirmer, "Ramadan à confirmer sans annonce");
assert.ok(!A.evs(CM.parse("2027-02-09")).find(x => x.id === "ram").aConfirmer, "Ramadan confirmé par l'annonce");
const rap = C.ics(CM.parse("2027-01-01"), 365, { rappel: true, stamp: new Date(2026, 0, 1) });
assert.ok(/Nuit du doute[\s\S]*?TRIGGER:PT17H/.test(rap), "rappel de la nuit du doute à 17 h");
assert.ok(/croissant/.test(rap), "mention « à confirmer » dans l'agenda");

// Les 99 noms : 99 entrées complètes, sans doublon
const NOMS = require("../js/noms.js");
assert.strictEqual(NOMS.length, 99, "99 noms");
assert.ok(NOMS.every(n => n.length === 4 && n.every(x => typeof x === "string" && x.trim())), "chaque nom a arabe, translittération, sens fr et en");
assert.strictEqual(new Set(NOMS.map(n => n[0])).size, 99, "pas de nom arabe en double");

// Jeûne interdit : jamais de jeûne recommandé ni de jour « à jeûner » ce jour-là
for (let i = 0; i < 800; i++) {
  const E = C.evs(CM.add(CM.parse("2026-12-01"), i));
  if (E.some(x => x.cat === "int")) {
    assert.ok(!E.some(x => x.cat === "sun" || x.id === "lundi" || x.id === "jeudi"), "jour interdit sans jeûne recommandé");
    assert.ok(!E.some(x => x.jeune), "jour interdit jamais marqué comme jour de jeûne");
  }
}

// Toutes les langues ont les mêmes clés que le français
const fr = CM.LANGUES.fr;
for (const [code, L] of Object.entries(CM.LANGUES)) {
  for (const bloc of ["ev", "desc", "ui", "sources", "cats", "court"]) {
    for (const k of Object.keys(fr[bloc])) assert.ok(k in L[bloc], `${code}.${bloc}.${k} manquant`);
  }
  assert.strictEqual(L.mois.length, 12, code + " : 12 mois");
  assert.strictEqual(L.ui.dows.length, 7, code + " : 7 jours");
  const E = CM.creer({ langue: code }).evs(CM.parse("2027-05-15"));
  assert.ok(E.some(x => x.id === "arafa" && x.t && x.desc), code + " : Arafat traduit");
}

// Les listes « À faire » ont la même structure dans chaque langue (mêmes lignes, intertitres aux mêmes places)
for (const code of Object.keys(CM.LANGUES)) {
  for (const [id, liste] of Object.entries(CM.LANGUES.fr.faire)) {
    const autre = CM.LANGUES[code].faire[id];
    assert.ok(autre && autre.length === liste.length, code + " : « À faire » de " + id + " complet");
    liste.forEach((f, i) => assert.strictEqual(f.startsWith("§ "), autre[i].startsWith("§ "), code + " : intertitre " + id + "[" + i + "]"));
  }
}

// Adhkar : chaque dhikr est complet dans les trois langues, pour chaque moment où il s'affiche
const DHIKR = require("../js/dhikr.js");
const ids = new Set();
for (const d of DHIKR) {
  assert.ok(!ids.has(d.id), "dhikr " + d.id + " en double"); ids.add(d.id);
  assert.ok(["m", "s", "ms", "p", "n"].includes(d.quand) && Number.isInteger(d.n) && d.n > 0, "dhikr " + d.id + " : moment et répétitions");
  if (d.etapes) {
    assert.strictEqual(d.etapes.reduce((t, e) => t + e.n, 0), d.n, "dhikr " + d.id + " : la somme des étapes vaut n");
    for (const e of d.etapes) for (const k of ["ar", "tr", "fr", "en"]) assert.ok(typeof e[k] === "string" && e[k].length > 3, "dhikr " + d.id + " : étape " + k);
  }
  for (const p of d.quand) for (const k of ["ar", "tr", "fr", "en"]) {
    const v = typeof d[k] === "object" ? d[k][p] : d[k];
    assert.ok(typeof v === "string" && v.length > 3, "dhikr " + d.id + " : " + k + " (" + p + ")");
  }
  for (const k of ["fr", "en", "ar"]) assert.ok(d.fadl[k] && d.src[k], "dhikr " + d.id + " : mérite et source en " + k);
}

// Ordre et nombre de répétitions rapportés par les hadiths
{
  const de = q => DHIKR.filter(d => d.quand.includes(q)).map(d => d.id), pas = id => DHIKR.find(d => d.id === id).etapes.map(e => e.n);
  assert.deepStrictEqual(de("p"), ["salam", "tasbih"], "istighfar avant le tasbih");
  assert.deepStrictEqual([pas("salam"), pas("tasbih"), pas("fatima")], [[3, 1], [33, 33, 33, 1], [33, 33, 34]], "répétitions");
  assert.strictEqual(de("n").pop(), "aslamtu", "dernières paroles avant de dormir (Muslim 2710)");
}

// Chaque pays d'annonce a un nom dans chaque langue et des annonces bien formées
for (const [pays, liste] of Object.entries(ANNONCES)) {
  for (const L of Object.values(CM.LANGUES)) assert.ok(L.sources[pays], "nom du pays " + pays);
  for (const x of liste) {
    assert.ok(/^\d{4}-\d{2}$/.test(x.mois) && /^\d{4}-\d{2}-\d{2}$/.test(x.debut) && x.source, "annonce mal formée : " + JSON.stringify(x));
  }
}

// Fichier .ics valide, UID uniques, lundis et jeudis en option
for (const hebdo of [false, true]) {
  const ics = C.ics(CM.parse("2027-01-01"), 365, { hebdo });
  assert.ok(ics.startsWith("BEGIN:VCALENDAR") && ics.trim().endsWith("END:VCALENDAR"));
  assert.ok(ics.split("\r\n").every(l => Buffer.byteLength(l) <= 75), "lignes de 75 octets maximum");
  const uids = ics.match(/^UID:.*$/gm);
  assert.strictEqual(new Set(uids).size, uids.length, "UID uniques" + (hebdo ? " avec lundis et jeudis" : ""));
  assert.strictEqual(/Jeûne du lundi/.test(ics), hebdo, "lundis seulement si demandés");
  assert.strictEqual(/Joumou'a/.test(ics), hebdo, "vendredis seulement si demandés");
}

// Agenda dans chaque langue : mêmes événements et mêmes identifiants, titres traduits, et un fichier pour chaque adresse proposée
{
  const uid = t => t.match(/^UID:.*$/gm).join("\n");
  const A3 = ["fr", "en", "ar"].map(langue => CM.creer({ langue }).ics(CM.parse("2027-01-01"), 365, { hebdo: true }));
  assert.ok(A3.every(t => uid(t) === uid(A3[0])), "mêmes événements dans les trois langues");
  assert.ok(/Last ten nights/.test(A3[1]) && /رمضان/.test(A3[2]), "titres traduits dans l'agenda");
  const fs = require("fs"), path = require("path");
  for (const pays of Object.keys(ANNONCES)) for (const l of ["", "-en", "-ar"]) for (const r of ["", "-rappels"])
    assert.ok(fs.existsSync(path.join(__dirname, "..", "ics", pays + l + r + ".ics")), "agenda manquant : " + pays + l + r);
}

// Agenda personnel (date de zakat)
{
  const t = CM.agendaPerso({ id: "zakat", titre: "Zakat à calculer, et à donner", desc: "x".repeat(200), dates: [CM.parse("2027-02-08"), CM.parse("2028-01-28")] });
  assert.ok(t.includes("DTSTART;VALUE=DATE:20270208\r\nDTEND;VALUE=DATE:20270209") && t.includes("Zakat à calculer\\, et à donner"), "agenda de zakat");
  assert.ok(t.split("\r\n").every(l => Buffer.byteLength(l) <= 75) && t.match(/BEGIN:VALARM/g).length === 2, "agenda de zakat : lignes et rappels");
  for (const L of Object.values(CM.LANGUES)) assert.strictEqual(L.ui.zkPoints.length, CM.LANGUES.fr.ui.zkPoints.length, "règles de zakat dans chaque langue");
}

// Pas de commémoration sans fondement établi (retirées en décembre 2026) ; les nuits impaires restent à égalité
{
  const retires = ["mawlid", "isra", "bara", "badr", "qadr27"];
  const ids = new Set();
  for (let i = 0; i < 400; i++) for (const x of C.evs(CM.add(CM.parse("2027-01-01"), i))) ids.add(x.id);
  for (const r of retires) assert.ok(!ids.has(r), "événement retiré : " + r);
  for (const l of ["fr", "en", "ar"]) for (const r of retires) assert.ok(!(r in CM.LANGUES[l].ev), "texte retiré (" + l + ") : " + r);
  assert.ok(!CM.CATS.includes("disc"), "plus de catégorie « commémorations discutées »");
  // Le nouvel an hégirien est un simple repère : un jour, sans jeûne, sans mise en avant ni liste « À faire »
  for (const [an, date] of [[1449, "2027-06-06"], [1450, "2028-05-25"]]) {
    const x = C.evs(CM.parse(date)).find(x => x.id === "nouv");
    assert.ok(x && x.t.includes(an) && !x.major && !x.jeune && !x.faire.length && x.aConfirmer, "nouvel an hégirien " + an);
    assert.ok(!C.evs(CM.add(CM.parse(date), 1)).some(x => x.id === "nouv"), "nouvel an : un seul jour");
  }
  assert.ok(C.ics(CM.parse("2027-01-01"), 365).includes("UID:nouv-1449-1@calendrier-musulman"), "nouvel an dans l'agenda");
  // La nuit précède le jour : les nuits impaires sont annoncées la veille, le 20, 22, 24, 26 et 28
  const soirs = [];
  for (let i = 0; i < 29; i++) { const d = CM.add(CM.parse("2027-02-08"), i), x = C.evs(d).find(x => x.soir); if (x) { assert.ok(x.id === "nuit" && x.minor, "nuits impaires à égalité"); soirs.push(C.hij(d).d + ">" + x.n); } }
  assert.deepStrictEqual(soirs, ["20>21", "22>23", "24>25", "26>27", "28>29"], "nuits impaires annoncées le bon soir");
  const ev27 = C.ics(CM.parse("2027-01-01"), 365, { rappel: true }).split("BEGIN:VEVENT").find(v => v.includes("UID:nuit-27-1448-9@"));
  assert.ok(ev27 && ev27.includes("DTSTART;VALUE=DATE:20270305") && ev27.includes("TRIGGER:PT17H"), "27e nuit dans l'agenda : le 5 mars au soir, avec un rappel à 17 h");
}

console.log("Tous les tests passent.");
