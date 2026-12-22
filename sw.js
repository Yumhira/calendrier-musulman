/*
 * Calendrier musulman — service worker.
 * L'application fonctionne hors ligne : la page et ses scripts sont gardés
 * en cache, et mis à jour dès qu'une connexion est disponible.
 * Change VERSION à chaque publication qui modifie la liste des fichiers.
 */
const VERSION = "v27";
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
  "js/modules/plus.js",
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

// Réseau d'abord pour la page, les scripts et les agendas (les annonces arrivent vite),
// cache d'abord pour les polices et les icônes.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const police = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !police) return;

  if (police || url.pathname.includes("/icones/")) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copie = res.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
      return res;
    })));
    return;
  }

  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copie = res.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
