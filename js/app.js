// Noyau de l'application : état partagé, textes, navigation et registre des modules.
//
// Ajouter une fonction (dhikr, zakat…) :
//   1. créer js/modules/<nom>.js qui appelle APP.module({ id, titre, icone, place, html, init, rendre });
//   2. ajouter son <script> dans index.html et le fichier dans sw.js (FICHIERS) ;
//   3. ajouter ses textes dans la partie ui de js/langues.js, en fr, en et ar.
// place : "principal" (barre du bas et menu latéral) ou "outil" (page Plus et menu latéral).
(function () {
"use strict";
const { add, key, days, parse, fill, LANGUES } = CM;
const LS = {
  get(k, d) { try { const v = localStorage.getItem("cm-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("cm-" + k, JSON.stringify(v)); } catch (e) {} }
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

// Icônes au trait, dessinées pour le projet.
const ICONES = {
  hilal: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#171B3F"/><path d="M19.5 6.2a10 10 0 1 0 0 19.6a8.2 8.2 0 1 1 0-19.6z" fill="#F3D36B"/></svg>',
  jour: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  mois: svg('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'),
  jeunes: svg('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.2l2.7 2.7L16.2 9.4"/>'),
  avenir: svg('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/>'),
  dates: svg('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 2.8V7M16 2.8V7M8.5 15.2h7M13 12.8l2.5 2.4-2.5 2.4"/>'),
  zakat: svg('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>'),
  noms: svg('<path d="M12.0 2.5L14.8 5.3L18.7 5.3L18.7 9.2L21.5 12.0L18.7 14.8L18.7 18.7L14.8 18.7L12.0 21.5L9.2 18.7L5.3 18.7L5.3 14.8L2.5 12.0L5.3 9.2L5.3 5.3L9.2 5.3z"/>'),
  dhikr: svg('<circle cx="12" cy="3.6" r="1.5"/><circle cx="16.6" cy="5.4" r="1.5"/><circle cx="18.4" cy="10" r="1.5"/><circle cx="16.6" cy="14.6" r="1.5"/><circle cx="7.4" cy="14.6" r="1.5"/><circle cx="5.6" cy="10" r="1.5"/><circle cx="7.4" cy="5.4" r="1.5"/><path d="M12 15v3.5M10 21.5l2-3 2 3"/>'),
  plus: svg('<circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/>'),
  installer: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  partager: svg('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  cible: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>'),
  gauche: svg('<path d="M15 5l-7 7 7 7"/>', ' class="sens"'),
  droite: svg('<path d="M9 5l7 7-7 7"/>', ' class="sens"'),
  check: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.3l2.3 2.3 4.7-4.9"/></svg>'
};

// ---- État partagé ----
const nav = (navigator.language || "fr").slice(0, 2);
const midi = n => new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12);
const E = {
  lang: LS.get("lang", null) || (LANGUES[nav] ? nav : "fr"),
  src: LS.get("src", "calcul"),
  on: LS.get("on", { ram: 1, fete: 1, sun: 1, int: 1, nuit: 1, heb: 1 }),
  adj: LS.get("adj", 0),
  S: LS.get("jeunes", {}),
  dette0: LS.get("dette0", 0),
  T0: midi(new Date())
};
if (!LANGUES[E.lang]) E.lang = "fr";
if (!(E.src in CM_AJUSTEMENTS)) E.src = "calcul";
if (typeof E.S !== "object" || !E.S) E.S = {};
E.sel = new Date(E.T0);
E.view = new Date(E.T0.getFullYear(), E.T0.getMonth(), 1, 12);

const APP = {
  CM, add, key, days, parse, fill, LS, $, esc, ICONES, etat: E, modules: [], F: {},
  ETATS: { j: "jeune", r: "rattrapage", m: "nonJeune" },
  PRIO: ["fete", "int", "ram", "sun", "nuit"],
  SITE: "https://yumhira.github.io/calendrier-musulman/",
  vue: "jour"
};

APP.preparer = () => {
  APP.C = CM.creer({ adj: E.adj, ajustements: CM_AJUSTEMENTS[E.src], langue: E.lang });
  APP.T = APP.C.T; APP.U = APP.T.ui;
  const loc = APP.T.locale, f = o => new Intl.DateTimeFormat(loc, o);
  APP.F = {
    M: f({ month: "long", year: "numeric" }),
    L: f({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    J: f({ weekday: "long", day: "numeric", month: "long" }),
    Mo: f({ month: "short" }),
    D: f({ day: "numeric", month: "short" })
  };
};

APP.cap = s => s.charAt(0).toUpperCase() + s.slice(1);
APP.hs = h => h.d + " " + APP.T.mois[h.m - 1] + " " + h.y;
APP.isT = d => key(d) === key(E.T0);
APP.sansPt = s => s.replace(/\.$/, "").replace(/\. /, " ");
APP.plage = (a, b) => {
  const fa = APP.sansPt(APP.F.D.format(a)), fb = APP.sansPt(APP.F.D.format(b));
  if (key(a) === key(b)) return fa;
  return a.getMonth() === b.getMonth() ? a.getDate() + "–" + fb : fa + " – " + fb;
};
APP.dette = () => { let n = E.dette0; for (const v of Object.values(E.S)) { if (v === "m") n++; if (v === "r") n--; } return Math.max(0, n); };
APP.enregistrerJeunes = () => { LS.set("jeunes", E.S); LS.set("dette0", E.dette0); APP.proteger(); };
// Demande au navigateur de ne pas effacer les données de lui-même (une fois par visite, sans fenêtre dans la plupart des cas).
APP.proteger = () => { if (APP._protege) return; APP._protege = true; try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {} };
// Safari efface les données d'un site non installé après sept jours d'utilisation sans y revenir.
APP.autonome = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
APP.safari = () => /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
// Rattrapage : combien de jours avant le prochain Ramadan, à quel rythme, et quelles dates proposer.
// Rien pendant le Ramadan, ni quand il n'y a plus rien à rattraper.
APP.objectif = () => {
  const n = APP.dette(), C = APP.C, T0 = E.T0;
  if (!n || C.hij(T0).m === 9) return null;
  const libres = []; let j = 0;
  for (let d = T0; C.hij(d).m !== 9 && j < 400; d = add(T0, ++j)) if ((j || !E.S[key(d)]) && !C.evs(d).some(x => x.cat === "int")) libres.push(d);
  const r = Math.ceil(n / (libres.length / 7)), U = APP.U;
  const rythme = n > libres.length ? U.objTrop : r <= 1 ? U.objUn : libres.length < 14 ? U.objVite : fill(U.objPlus, { k: Math.min(7, r) });
  const avenir = libres.filter(d => d !== T0), lj = avenir.filter(d => d.getDay() === 1 || d.getDay() === 4), assez = lj.length >= n;
  return { n, j, phrase: j === 1 ? U.objReste1 : fill(U.objReste, { j, r: rythme }), dates: (assez ? lj : avenir).slice(0, Math.min(n, 5)), lj: assez };
};
APP.toast = t => { const e = $("toast"); e.textContent = t; e.hidden = false; clearTimeout(APP.toast.h); APP.toast.h = setTimeout(() => { e.hidden = true; }, 2200); };
// Suivi des jeûnes : jour notable ? quels choix ? noter ou effacer.
APP.peutNoter = d => days(E.T0, d) <= 0 && !APP.C.evs(d).some(x => x.cat === "int");
APP.choixJeune = (d, court) => {
  if (APP.C.hij(d).m === 9) return ["j", "m"];
  // Sur l'accueil, « rattrapage » n'apparaît que s'il reste des jours à rattraper.
  return court && APP.dette() === 0 && E.S[key(d)] !== "r" ? ["j"] : ["j", "r"];
};
APP.boutonsJeune = (d, court) => {
  const v = E.S[key(d)];
  return `<div class="choix">${APP.choixJeune(d, court).map(c => `<button data-s="${c}" class="${c}${APP.vientDe === key(d) + c ? " pop" : ""}" aria-pressed="${v === c}">${v === c ? ICONES.check : ""}${APP.U[APP.ETATS[c]]}</button>`).join("")}</div>`;
};
// APP.vientDe marque le choix qui vient d'être fait, pour l'animer une seule fois.
APP.noter = (d, s) => { const k = key(d); if (E.S[k] === s) delete E.S[k]; else { E.S[k] = s; APP.vientDe = k + s; } APP.enregistrerJeunes(); APP.tout(); APP.vientDe = null; };

// Glisser vers la gauche ou la droite (téléphone) : suivant(+1) ou précédent(−1), en tenant compte de l'arabe.
APP.glisser = (el, f) => {
  let x0 = null, y0 = 0;
  el.addEventListener("touchstart", e => { if (e.touches.length !== 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", e => {
    if (x0 === null) return;
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    f((dx < 0) !== (APP.T.dir === "rtl") ? 1 : -1);
  }, { passive: true });
};

// Rejoue une animation : retire la classe, force le calcul, la remet.
// La classe est retirée ensuite, pour qu'un nouveau rendu ne rejoue pas l'animation.
APP.rejouer = (el, cls) => {
  el.classList.remove("suiv", "prec"); void el.offsetWidth; el.classList.add(cls);
  clearTimeout(el._anim); el._anim = setTimeout(() => el.classList.remove(cls), 700);
};

APP.categorie = (Ev) => APP.PRIO.find(c => Ev.some(e => e.cat === c));

// La Lune du jour, à sa phase : l'image de la NASA, éclairée seulement du côté du Soleil.
// La partie dans l'ombre reste à peine visible (lumière cendrée). Le masque dépasse du disque (R > r)
// pour que son flou adoucisse la limite de l'ombre sans ternir le bord. Si l'image manque, le disque uni reste.
APP.lune = h => {
  const ph = ((h.d - 1) + .5) / 29.53, r = 46, R = 60, c = 50, k = Math.cos(ph * 2 * Math.PI), rx = Math.abs(k) * r, wax = ph < .5, gib = k < 0;
  const p = `M${c} ${c - R}A${R} ${R} 0 0 1 ${c} ${c + R}V${c + r}A${rx} ${r} 0 0 ${gib ? 1 : 0} ${c} ${c - r}Z`;
  const id = "lune" + (APP._lune = (APP._lune || 0) + 1);
  const img = cls => `<image href="icones/lune.webp" x="${c - r}" y="${c - r}" width="${2 * r}" height="${2 * r}" class="${cls}"/>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(APP.U.lune)}"><defs>`
    + `<clipPath id="${id}c"><circle cx="${c}" cy="${c}" r="${r}"/></clipPath>`
    + `<filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1"/></filter>`
    + `<mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><path d="${p}" fill="#fff" filter="url(#${id}f)" transform="${wax ? "" : "translate(100 0) scale(-1 1)"}"/></mask></defs>`
    + `<g clip-path="url(#${id}c)"><circle cx="${c}" cy="${c}" r="${r}" class="lune-fond"/>${img("lune-ombre")}`
    + `<g mask="url(#${id}m)"><circle cx="${c}" cy="${c}" r="${r}" class="lune-clair"/>${img("")}</g></g></svg>`;
};

// Choisit pour chaque libellé [data-l] la forme la plus longue qui tient, puis une taille
// un peu plus petite, et sinon un retour à la ligne entre deux mots (jamais au milieu d'un mot).
const mesure = document.createElement("canvas").getContext("2d");
APP.ajuster = racine => {
  for (const el of racine.querySelectorAll("[data-l]")) {
    const L = JSON.parse(el.dataset.l); el.style.fontSize = ""; el.classList.remove("w");
    const st = getComputedStyle(el), dispo = el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - 1;
    if (dispo <= 0) continue;
    const fs = parseFloat(st.fontSize), f = t => { mesure.font = `${st.fontWeight} ${t}px ${st.fontFamily}`; };
    let choix = null;
    for (const taille of [fs, fs - 1, fs - 2]) { f(taille); for (const t of L) { if (mesure.measureText(t).width <= dispo) { choix = [t, taille]; break; } } if (choix) break; }
    if (choix) { el.textContent = choix[0]; if (choix[1] !== fs) el.style.fontSize = choix[1] + "px"; }
    else {
      f(fs - 1);
      const c = L.find(t => t.includes(" ") && t.split(" ").every(m => mesure.measureText(m).width <= dispo));
      if (c) { el.textContent = c; el.style.fontSize = (fs - 1) + "px"; el.classList.add("w"); }
      else el.textContent = "";
    }
  }
};

// ---- Registre des modules ----
APP.module = m => { APP.modules.push(Object.assign({ place: "outil", ordre: 50 }, m)); };
const trie = () => APP.modules.sort((a, b) => a.ordre - b.ordre);
APP.tout = () => { for (const m of APP.modules) if (m.rendre) m.rendre(); };

APP.va = (id, garder) => {
  const m = APP.modules.find(x => x.id === id); if (!m) return;
  APP.vue = id; document.body.dataset.v = id;
  for (const s of document.querySelectorAll(".view")) s.classList.toggle("on", s.id === "v-" + id);
  for (const b of document.querySelectorAll("[data-go]")) {
    const actif = b.dataset.go === id || (b.dataset.go === "plus" && m.place === "outil" && b.closest(".bas"));
    if (actif) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  }
  if (!garder) try { history.replaceState(null, "", id === "jour" ? location.pathname + location.search : "#" + id); } catch (e) {}
  if (m.ouvrir) m.ouvrir();
  scrollTo(0, 0);
};
// Ouvre la fiche d'un jour (fenêtre de l'accueil) ; « rester » ne fait que choisir le jour.
APP.choisirJour = (d, rester) => {
  E.sel = d;
  if (d.getMonth() !== E.view.getMonth() || d.getFullYear() !== E.view.getFullYear()) E.view = new Date(d.getFullYear(), d.getMonth(), 1, 12);
  if (rester || !APP.ouvrirJour) { APP.tout(); return; }
  APP.va("jour", true); APP.ouvrirJour(d);
};

// Textes fixes : éléments [data-t] (texte) et [data-ta] (aria-label).
APP.textes = () => {
  const U = APP.U;
  document.documentElement.lang = E.lang; document.documentElement.dir = APP.T.dir; document.title = U.titre;
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = U[el.dataset.t];
  for (const el of document.querySelectorAll("[data-ta]")) el.setAttribute("aria-label", U[el.dataset.ta]);
  for (const el of document.querySelectorAll("[data-tp]")) el.placeholder = U[el.dataset.tp];
  for (const m of APP.modules) { const sec = $("v-" + m.id); if (sec) sec.setAttribute("aria-label", U[m.titre]); if (m.textes) m.textes(); }
};

// Menu : barre du bas sur téléphone (modules principaux), menu latéral sur grand écran (tous).
function menu() {
  const bouton = (m, cls) => `<button class="${cls}" data-go="${m.id}">${ICONES[m.icone] || ICONES.plus}<span data-t="${m.titre}"></span></button>`;
  const P = APP.modules.filter(m => m.place === "principal"), O = APP.modules.filter(m => m.place === "outil");
  $("menu").innerHTML =
    `<div class="lat">${P.filter(m => m.id !== "plus").map(m => bouton(m, "")).join("")}` +
    (O.length ? `<p class="sec" data-t="outils"></p>${O.map(m => bouton(m, "")).join("")}` : "") +
    `${P.filter(m => m.id === "plus").map(m => bouton(m, "")).join("")}</div>` +
    `<div class="bas">${P.map(m => bouton(m, "")).join("")}</div>`;
  $("menu").addEventListener("click", e => { const b = e.target.closest("button[data-go]"); if (b) APP.va(b.dataset.go); });
}

function lireAdresse() {
  const h = location.hash.slice(1), m = h.match(/^d-(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) { const d = new Date(+m[1], +m[2] - 1, +m[3], 12); if (!isNaN(d)) APP.choisirJour(d); }
  else if (h === "reg") APP.va("plus", true);
  else if (h === "mois") APP.va("jour", true);
  else if (APP.modules.some(x => x.id === h)) APP.va(h, true);
}

// ---- Adresse publique, partage et fichiers ----
let encadre = true; try { encadre = window.top !== window.self; } catch (e) {}
APP.hebergee = !window.claude && !encadre && /^https?:$/.test(location.protocol);
APP.base = APP.hebergee && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname.replace(/[^/]*$/, "") : APP.SITE;
let dl = null; window.claude?.use?.("downloads").then(x => { dl = x; }).catch(() => {});
// Renvoie "fichier" si le fichier est parti, "copie" s'il a été copié, "" sinon.
APP.enregistrer = async (nom, txt, type) => {
  try { if (dl) { await dl.save({ filename: nom, data: txt }); return "fichier"; } } catch (e) {}
  if (!window.claude) { try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); return "fichier"; } catch (e) {} }
  try { await navigator.clipboard.writeText(txt); return "copie"; } catch (e) { return ""; }
};

// ---- Installation (PWA) ----
function installation() {
  const autonome = APP.autonome();
  if (APP.hebergee && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const recent = Date.now() - LS.get("inst-ignore", 0) < 14 * 864e5;
  let invite = null;
  const montrer = () => { if (!recent && !($("bienvenue") && $("bienvenue").open)) $("inst").hidden = false; }, cacher = () => { $("inst").hidden = true; };
  if (ios) { $("instTxt").dataset.t = "instIos"; $("instOui").dataset.t = "compris"; }
  if (APP.hebergee && !autonome) {
    addEventListener("beforeinstallprompt", e => { e.preventDefault(); invite = e; $("instBtn").hidden = false; setTimeout(montrer, 2500); });
    if (ios) { $("instBtn").hidden = false; setTimeout(montrer, 2500); }
  }
  $("instOui").onclick = async () => { if (invite) { invite.prompt(); try { const r = await invite.userChoice; if (r.outcome === "accepted") $("instBtn").hidden = true; } catch (e) {} invite = null; } else LS.set("inst-ignore", Date.now()); cacher(); };
  $("instNon").onclick = () => { LS.set("inst-ignore", Date.now()); cacher(); };
  $("instBtn").onclick = () => { if (invite) $("instOui").click(); else $("inst").hidden = false; };
  addEventListener("appinstalled", () => { cacher(); $("instBtn").hidden = true; invite = null; });
}

// ---- Démarrage ----
APP.demarrer = () => {
  trie();
  $("instBtn").innerHTML = ICONES.installer + '<span data-t="installer"></span>';
  $("marque").innerHTML = ICONES.hilal + '<span data-t="titre"></span>';
  const main = $("app");
  for (const m of APP.modules) {
    if (m.css) { const s = document.createElement("style"); s.textContent = m.css; document.head.appendChild(s); }
    const sec = document.createElement("section");
    sec.className = "view"; sec.id = "v-" + m.id;
    sec.innerHTML = m.html ? m.html() : "";
    main.appendChild(sec);
  }
  menu();
  for (const m of APP.modules) if (m.init) m.init();
  installation();
  APP.preparer(); APP.textes(); APP.tout(); APP.va(APP.vue, true); lireAdresse();
  if (APP.nouveau && !location.hash && APP.bienvenue) APP.bienvenue();
  addEventListener("hashchange", lireAdresse);
  // Changement de jour à minuit, sans recharger la page. À 5 h, l'accueil passe de « cette nuit » à « ce soir ».
  let heure = new Date().getHours();
  setInterval(() => { const d = midi(new Date()), hh = new Date().getHours(); if (heure < 5 && hh >= 5) APP.tout(); heure = hh; if (key(d) !== key(E.T0)) { const suivre = APP.isT(E.sel); E.T0 = d; if (suivre) E.sel = new Date(E.T0); APP.tout(); } }, 60000);
};

window.APP = APP;
})();
