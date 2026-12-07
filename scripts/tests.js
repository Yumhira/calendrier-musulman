#!/usr/bin/env node
/* Vérifications rapides : node scripts/tests.js */
"use strict";
process.env.TZ = "UTC";
const assert = require("assert");
const CM = require("../js/calendrier.js");
const P = require("../js/priere.js");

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

// Jeûne interdit jamais compté comme jeûne recommandé
for (let i = 0; i < 800; i++) {
  const E = C.evs(CM.add(CM.parse("2026-12-01"), i));
  if (E.some(x => x.cat === "int")) assert.ok(!E.some(x => x.cat === "sun" || /^Jeûne (lundi|jeudi)/.test(x.t)), "jour interdit sans jeûne recommandé");
}

// Horaires : lever et coucher du soleil à Paris le 7 décembre 2026 (≈ 08:30 et 16:54)
const r = P.horaires(new Date(2026, 11, 7, 12), { lat: 48.8566, lng: 2.3522, tz: "Europe/Paris" }, "mwl");
assert.strictEqual(P.hhmm(r.chourouq), "08:30");
assert.strictEqual(P.hhmm(r.maghrib), "16:54");
assert.strictEqual(P.hhmm(r.dhohr), "12:42");

// Fichier .ics valide
const ics = C.ics(CM.parse("2027-01-01"), 365, {});
assert.ok(ics.startsWith("BEGIN:VCALENDAR") && ics.trim().endsWith("END:VCALENDAR"));
assert.ok(ics.split("\r\n").every(l => Buffer.byteLength(l) <= 75), "lignes de 75 octets maximum");

console.log("Tous les tests passent.");
