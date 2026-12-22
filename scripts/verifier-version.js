#!/usr/bin/env node
/*
 * Vérifie que VERSION a augmenté dans sw.js quand un fichier gardé en cache a changé,
 * et que chaque script et module de la page est dans la liste FICHIERS.
 * Sans cela, les utilisateurs installés gardent l'ancienne version.
 * Lit les changements sur l'entrée standard : npm run version-cache, ou
 *   git diff -U0 origin/main...HEAD -- . ':!ics' | node scripts/verifier-version.js
 */
"use strict";
const fs = require("fs");
const path = require("path");

const RACINE = path.join(__dirname, "..");
const lire = f => fs.readFileSync(path.join(RACINE, f), "utf8");
const numero = m => (m ? Number(m[1]) : 0);

const diff = fs.readFileSync(0, "utf8");
const sw = lire("sw.js"), page = lire("index.html");
const liste = [...sw.slice(sw.indexOf("FICHIERS"), sw.indexOf("];")).matchAll(/"([^"]+)"/g)].map(m => m[1]);
const erreurs = [];

for (const [, f] of page.matchAll(/<(?:script src|link rel="stylesheet" href)="([^":]+)"/g))
  if (!liste.includes(f)) erreurs.push(f + " est chargé par index.html mais absent de FICHIERS dans sw.js.");
for (const f of liste)
  if (f !== "./" && !fs.existsSync(path.join(RACINE, f))) erreurs.push(f + " est dans FICHIERS mais n'existe pas.");

const changes = [...diff.matchAll(/^diff --git a\/(\S+) b\//gm)].map(m => m[1]).filter(f => liste.includes(f));
const apres = numero(sw.match(/const VERSION = "v(\d+)"/));
// Sans ligne « -const VERSION » dans le diff, la version n'a pas bougé.
const ancienne = diff.match(/^-const VERSION = "v(\d+)"/m);
const avant = ancienne ? numero(ancienne) : apres;
if (changes.length && apres <= avant) erreurs.push(`VERSION doit dépasser v${avant} dans sw.js : ${changes.join(", ")} a changé.`);

for (const e of erreurs) console.log("::error::" + e);
if (!erreurs.length) console.log(`Cache : v${avant} → v${apres}, ${changes.length} fichier(s) en cache modifié(s).`);
process.exit(erreurs.length ? 1 : 0);
