#!/usr/bin/env node
/*
 * Vérifie que VERSION a augmenté dans sw.js quand un fichier gardé en cache a changé,
 * et que chaque script et module de la page est dans la liste FICHIERS.
 * Sans cela, les utilisateurs installés gardent l'ancienne version.
 * Usage : node scripts/verifier-version.js [branche de base, par défaut origin/main]
 */
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const RACINE = path.join(__dirname, "..");
const base = process.argv[2] || "origin/main";
const git = (...a) => execFileSync("git", a, { cwd: RACINE, encoding: "utf8" });
const numero = t => +((t.match(/const VERSION = "v(\d+)"/) || [])[1] || 0);

const sw = fs.readFileSync(path.join(RACINE, "sw.js"), "utf8");
const liste = [...sw.slice(sw.indexOf("FICHIERS"), sw.indexOf("];")).matchAll(/"([^"]+)"/g)].map(m => m[1]);
const page = fs.readFileSync(path.join(RACINE, "index.html"), "utf8");
const erreurs = [];

for (const [, f] of page.matchAll(/<(?:script src|link rel="stylesheet" href)="([^":]+)"/g))
  if (!liste.includes(f)) erreurs.push(f + " est chargé par index.html mais absent de FICHIERS dans sw.js.");
for (const f of liste) if (f !== "./" && !fs.existsSync(path.join(RACINE, f))) erreurs.push(f + " est dans FICHIERS mais n'existe pas.");

const changes = git("diff", "--name-only", base + "...HEAD").split("\n").filter(f => liste.includes(f));
const avant = numero(git("show", base + ":sw.js")), apres = numero(sw);
if (changes.length && apres <= avant) erreurs.push(`VERSION doit dépasser v${avant} dans sw.js : ${changes.join(", ")} a changé.`);

for (const e of erreurs) console.log("::error::" + e);
if (!erreurs.length) console.log(`Cache : v${avant} → v${apres}, ${changes.length} fichier(s) en cache modifié(s).`);
process.exit(erreurs.length ? 1 : 0);
