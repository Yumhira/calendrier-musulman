/*
 * Calendrier musulman — logique des dates et des événements.
 * Fonctionne dans le navigateur (window.CM, après js/langues.js) et dans Node (require).
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./langues.js"));
  else root.CM = factory(root.CM_LANGUES);
})(typeof self !== "undefined" ? self : this, function (LANGUES) {
  "use strict";

  const CATS = ["ram", "fete", "sun", "int", "nuit", "heb"];

  // ---- Dates (toujours à midi, heure locale, pour éviter les pièges de fuseau) ----
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
  const key = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const days = (a, b) => Math.round((b - a) / 864e5);
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const ymd = d => "" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => (k in o ? o[k] : m));

  let calName = "islamic-umalqura";
  try {
    if (new Intl.DateTimeFormat("en-u-ca-islamic-umalqura").resolvedOptions().calendar !== "islamic-umalqura") calName = "islamic-civil";
  } catch (e) { calName = "islamic-civil"; }
  const HF = new Intl.DateTimeFormat("en-u-ca-" + calName + "-nu-latn", { day: "numeric", month: "numeric", year: "numeric" });
  const baseCache = new Map();
  function base(d) {
    const k = key(d);
    if (baseCache.has(k)) return baseCache.get(k);
    const p = {};
    for (const x of HF.formatToParts(d)) p[x.type] = x.value;
    const r = { y: +p.year, m: +p.month, d: +p.day };
    baseCache.set(k, r);
    return r;
  }

  // Date du 1er jour d'un mois selon le calcul seul (mois = année × 12 + mois − 1).
  const debutsCalcules = new Map();
  function debutCalcule(i) {
    if (debutsCalcules.has(i)) return debutsCalcules.get(i);
    // Estimation à partir du 1er Mouharram 1448 (16 juin 2026), puis correction mois par mois.
    let d = add(new Date(2026, 5, 16, 12), Math.round((i - 1448 * 12) * 29.530588));
    for (let k = 0; k < 6; k++) {
      const b = base(d), ecart = i - (b.y * 12 + b.m - 1);
      if (!ecart) { d = add(d, 1 - b.d); break; }
      d = add(d, ecart > 0 ? 31 - b.d : -b.d);
    }
    debutsCalcules.set(i, d);
    return d;
  }

  /**
   * Crée un calendrier.
   * @param {object} o
   * @param {number} [o.adj=0] décalage personnel en jours (−1, 0, +1)
   * @param {Array<{mois:string,debut:string}>} [o.ajustements] débuts de mois annoncés, ex. {mois:"1448-09", debut:"2027-02-09"}
   * @param {string} [o.langue="fr"] langue des titres et des explications
   */
  function creer(o = {}) {
    const adj = o.adj || 0;
    const T = LANGUES[o.langue] || LANGUES.fr;
    // Débuts de mois. Un mois est repéré par un nombre : année × 12 + (mois − 1).
    // Seul le mois annoncé change de date ; ses voisins suivent le calcul, sauf quand
    // il faut les déplacer d'un jour pour que chaque mois garde 29 ou 30 jours.
    const AJ = (o.ajustements || []).map(a => {
      const [Y, M] = a.mois.split("-").map(Number), S = parse(a.debut);
      const proche = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].some(k => { const b = base(add(S, k)); return b.y === Y && b.m === M && b.d === 1; });
      return proche ? { Y, M, S, i: Y * 12 + M - 1 } : null;
    }).filter(Boolean).sort((a, b) => a.S - b.S);

    const debuts = new Map(AJ.map(a => [a.i, a.S])), annonces = new Set(debuts.keys());
    const debut = i => debuts.get(i) || debutCalcule(i);
    for (const a of AJ) {
      // Vers l'avant : le mois annoncé et les suivants gardent 29 ou 30 jours.
      for (let i = a.i; !annonces.has(i + 1); i++) {
        const n = days(debut(i), debut(i + 1));
        if (n === 29 || n === 30) break;
        debuts.set(i + 1, add(debut(i), n < 29 ? 29 : 30));
      }
      // Vers l'arrière : un Ramadan annoncé un jour plus tard veut dire que Cha'bane avait commencé plus tard.
      for (let i = a.i - 1; !annonces.has(i); i--) {
        const n = days(debut(i), debut(i + 1));
        if (n === 29 || n === 30) break;
        debuts.set(i, add(debut(i + 1), n < 29 ? -29 : -30));
      }
    }

    const cache = new Map();
    function core(d) {
      const b = base(d);
      if (!debuts.size) return b;
      let i = b.y * 12 + b.m; // le mois suivant : une annonce peut l'avoir avancé
      while (debut(i) > d) i--;
      // Deux annonces incompatibles ne doivent jamais afficher de 31e jour.
      return { y: Math.floor(i / 12), m: i % 12 + 1, d: Math.min(30, days(debut(i), d) + 1) };
    }
    function hij(d) {
      const k = key(d);
      if (cache.has(k)) return cache.get(k);
      const r = core(add(d, -adj));
      cache.set(k, r);
      return r;
    }

    // Date grégorienne d'un jour hégirien, ou null si le mois n'a que 29 jours.
    function jour(y, m, d) {
      const i = y * 12 + m - 1, s = debut(i);
      return d >= 1 && d <= days(s, debut(i + 1)) ? add(s, d - 1 + adj) : null;
    }

    /*
     * Événements d'un jour. Chaque événement a un identifiant stable (id),
     * une catégorie, un titre et une explication dans la langue choisie,
     * et une clé de groupe (g) qui réunit les jours consécutifs d'une même période.
     */
    function evs(dt, on) {
      const h = hij(dt), m = h.m, d = h.d, wd = dt.getDay(), L = [];
      const e = (id, cat, op = {}) => {
        const tx = T.ev[id], v = { d, y: h.y, n: op.n };
        const t = fill(tx[0], v), gt = fill(tx[1] || tx[0], v).replace(/ \{y\}$/, "");
        L.push({
          id, cat, t, gt, desc: T.desc[op.desc || id],
          faire: id === "interdit" ? [] : (T.faire && T.faire[op.desc || id]) || [],
          g: id + (op.n ? "-" + op.n : "") + "|" + h.y + "|" + m,
          major: !!op.major, minor: !!op.minor, grille: op.grille !== false, rappel: !!op.rappel, soir: !!op.soir, n: op.n,
          // Grandes dates qui dépendent de la vue du croissant : à confirmer tant qu'aucune annonce n'est enregistrée.
          aConfirmer: !!op.conf && !AJ.some(a => a.Y === h.y && a.M === m),
          jeune: cat === "ram" || cat === "sun" || cat === "heb" && id !== "jum"
        });
      };
      if (m === 9) {
        e("ram", "ram", { major: true, conf: true });
        if (d >= 21) e("dixn", "nuit", { major: d === 21 });
        // Nuits impaires, toutes à égalité : la date exacte de Laylat al-Qadr n'est pas connue.
        // La nuit précède le jour : la 27e nuit commence au coucher du soleil du 26, c'est donc le 26 qu'on l'annonce.
        if ([21, 23, 25, 27, 29].includes(d + 1)) e("nuit", "nuit", { desc: "qadr", n: d + 1, soir: true, minor: true, grille: false });
      }
      if (m === 10) {
        if (d === 1) { e("fitr", "fete", { major: true, conf: true }); e("interdit", "int", { desc: "fitr", n: "fitr", minor: true }); }
        if (d >= 2 && d <= 7) e("chaw", "sun");
      }
      if (m === 12) {
        if (d <= 8) e("dix", "sun");
        if (d === 8) e("tarw", "sun", { minor: true, grille: false });
        if (d === 9) e("arafa", "sun", { major: true, conf: true });
        if (d === 10) { e("adha", "fete", { major: true, conf: true }); e("interdit", "int", { desc: "adha", n: "adha", minor: true }); }
        if (d >= 11 && d <= 13) e("tach", "int");
      }
      if (m === 1) {
        // Simple repère de date : ni « majeur », ni jeûne, ni liste « À faire ».
        if (d === 1) e("nouv", "nuit", { conf: true });
        if (d === 9) e("tasua", "sun", { minor: true });
        if (d === 10) e("achoura", "sun", { major: true });
      }
      // Le soir du 29 de Cha'bane, de Ramadan et de Dhou al-qi'da, on guette le croissant.
      if (d === 29 && (m === 8 || m === 9 || m === 11)) e("doute", "nuit", { minor: true, rappel: true, n: m });
      const forb = L.some(x => x.cat === "int");
      if (forb) for (const x of L) x.jeune = false;
      if (d >= 13 && d <= 15 && m !== 9 && !forb) e("bid", "sun");
      if (m !== 9 && !forb && (wd === 1 || wd === 4)) e(wd === 1 ? "lundi" : "jeudi", "heb", { desc: "lj", minor: true });
      if (wd === 5) e("jum", "heb", { minor: true });
      return on ? L.filter(x => on[x.cat]) : L;
    }

    // Regroupe les jours consécutifs d'un même événement (ex. tout le Ramadan).
    // Les jours de la semaine (lundi, jeudi, vendredi) ne sont gardés que si hebdo est vrai.
    function groups(from, n, on, hebdo) {
      const G = new Map(), out = [];
      for (let i = 0; i < n; i++) {
        const dt = add(from, i);
        for (const x of evs(dt, on)) {
          if (x.cat === "heb" && !hebdo) continue;
          let g = G.get(x.g);
          if (g && days(g.end, dt) === 1) g.end = dt;
          else { g = { x, start: dt, end: dt }; G.set(x.g, g); out.push(g); }
        }
      }
      return out;
    }

    function ics(from, n, op = {}) {
      const G = groups(from, n, op.on, op.hebdo), st = op.stamp || new Date();
      const stamp = st.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, ""); // UTC, ex. 20260101T000000Z
      const esc = s => s.replace(/\\/g, "\\\\").replace(/[,;]/g, c => "\\" + c).replace(/\n/g, "\\n");
      const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Haytham//Calendrier musulman//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
        "X-WR-CALNAME:" + esc(op.nom || "Calendrier musulman"), "X-PUBLISHED-TTL:PT12H", "REFRESH-INTERVAL;VALUE=DURATION:PT12H"];
      for (const g of G) {
        const h = hij(g.start);
        // Identifiant stable : une période garde le même UID quand une annonce la décale.
        const uid = (g.x.g + (g.x.cat === "heb" ? "-" + ymd(g.start) : "")).replace(/[^\w-]+/g, "-").toLowerCase();
        L.push("BEGIN:VEVENT", "UID:" + uid + "@calendrier-musulman", "DTSTAMP:" + stamp,
          "DTSTART;VALUE=DATE:" + ymd(g.start), "DTEND;VALUE=DATE:" + ymd(add(g.end, 1)),
          "SUMMARY:" + esc(emoji(g.x) + " " + g.x.gt), "DESCRIPTION:" + esc(g.x.desc + (g.x.faire.length ? "\n\n" + T.ui.aFaire + "\n" + g.x.faire.map(f => f.startsWith("§ ") ? "\n" + f.slice(2) : "• " + f).join("\n") : "") + (g.x.aConfirmer && g.start > st ? "\n\n" + T.ui.aConfirmerLong : "") + "\n\n" + h.d + " " + T.mois[h.m - 1] + " " + h.y), "TRANSP:TRANSPARENT");
        // Rappel la veille à 20 h ; pour la nuit du doute et les nuits impaires, le jour même à 17 h, avant le coucher du soleil.
        if (op.rappel && (!g.x.minor || g.x.jeune || g.x.rappel || g.x.soir) && g.x.cat !== "int")
          L.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(g.x.gt), "TRIGGER:" + (g.x.id === "doute" || g.x.soir ? "PT17H" : "-PT4H"), "END:VALARM");
        L.push("END:VEVENT");
      }
      L.push("END:VCALENDAR");
      return L.map(fold).join("\r\n") + "\r\n";
    }

    return { hij, jour, evs, groups, ics, adj, T };
  }

  // Les agendas ignorent la couleur par événement : un emoji en tête du titre la remplace.
  const EMOJI_ID = { doute: "🔭", ram: "🌙", jum: "🕌", nouv: "📅" };
  const EMOJI_CAT = { ram: "🌙", fete: "🎉", sun: "✅", heb: "✅", int: "⛔", nuit: "✨" };
  function emoji(x) { return EMOJI_ID[x.id] || EMOJI_CAT[x.cat] || "•"; }

  // Petit agenda personnel : un même événement à plusieurs dates, avec un rappel la veille à 20 h.
  function agendaPerso(o) {
    const esc = s => s.replace(/\\/g, "\\\\").replace(/[,;]/g, c => "\\" + c).replace(/\n/g, "\\n");
    const stamp = (o.stamp || new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Haytham//Calendrier musulman//FR", "CALSCALE:GREGORIAN"];
    for (const d of o.dates) L.push("BEGIN:VEVENT", "UID:" + o.id + "-" + ymd(d) + "@calendrier-musulman", "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + ymd(d), "DTEND;VALUE=DATE:" + ymd(add(d, 1)), "SUMMARY:" + esc(o.titre), "DESCRIPTION:" + esc(o.desc), "TRANSP:TRANSPARENT",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(o.titre), "TRIGGER:-PT4H", "END:VALARM", "END:VEVENT");
    L.push("END:VCALENDAR");
    return L.map(fold).join("\r\n") + "\r\n";
  }

  // Lignes repliées à 75 octets (RFC 5545).
  function fold(line) {
    const enc = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
    if (!enc || enc.encode(line).length <= 75) return line;
    const out = []; let cur = "", n = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; n = 0; }
      cur += ch; n += b;
    }
    out.push(cur);
    return out.join("\r\n ");
  }

  return { CATS, LANGUES, add, key, days, parse, ymd, fill, creer, agendaPerso, calendrier: calName };
});
