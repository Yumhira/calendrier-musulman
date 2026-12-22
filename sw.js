/*
 * Calendrier musulman — service worker.
 * L'application fonctionne hors ligne : la page et ses scripts sont gardés
 * en cache, et mis à jour dès qu'une connexion est disponible.
 * Change VERSION à chaque publication qui modifie la liste des fichiers.
 */
const VERSION = "v36";
const CACHE = "calendrier-" + VERSION;
const FICHIERS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "js/langues.js",
  "js/noms.js",
  "js/dhikr.js",
  "js/calendrier.js",
  "js/ajustements.js",
  "css/app.css",
  "js/app.js",
  "js/modules/accueil.js",
  "js/modules/jeunes.js",
  "js/modules/dhikr.js",
  "js/modules/noms.js",
  "js/modules/avenir.js",
  "js/modules/dates.js",
  "js/modules/zakat.js",
  "js/modules/plus.js",
  "polices/alexandria-arabic-wght-normal.woff2",
  "polices/alexandria-latin-wght-normal.woff2",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "icones/apple-touch-icon.png",
  "icones/favicon-32.png",
  "icones/lune.webp"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("calendrier-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Garde une copie de la réponse. waitUntil laisse le temps de finir l'écriture ; si elle échoue
// (stockage plein, par exemple), la page s'affiche quand même.
function garder(e, res) {
  if (!res.ok) return;
  const copie = res.clone();
  e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copie)).catch(() => {}));
}

// Réseau d'abord pour la page, les scripts et les agendas (les annonces arrivent vite),
// cache d'abord pour les polices et les icônes.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (/\/(polices|icones)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      garder(e, res);
      return res;
    })));
    return;
  }

  e.respondWith(
    fetch(req).then(res => {
      garder(e, res);
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
