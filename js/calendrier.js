/*
 * Calendrier musulman — logique des dates et des événements.
 * Fonctionne dans le navigateur (window.CM) et dans Node (require).
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const HM = ["Mouharram", "Safar", "Rabi' al-awwal", "Rabi' ath-thani", "Joumada al-oula", "Joumada ath-thania", "Rajab", "Cha'bane", "Ramadan", "Chawwal", "Dhou al-qi'da", "Dhou al-hijja"];
  const HA = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];

  const CATS = [
    ["ram", "Ramadan"], ["fete", "Fêtes"], ["sun", "Jeûnes recommandés"], ["int", "Jeûne interdit"],
    ["nuit", "Nuits & occasions"], ["heb", "Lundi, jeudi, vendredi"], ["disc", "Commémorations discutées"]
  ];

  const D = {
    ram: "4e pilier de l'islam. Jeûne de l'aube au coucher du soleil, obligatoire pour tout musulman pubère, sain d'esprit et en capacité (malades et voyageurs rattrapent plus tard).",
    dixn: "Les dix dernières nuits du Ramadan : le Prophète ﷺ y redoublait d'efforts et faisait la retraite spirituelle (i'tikaf) à la mosquée (Boukhari, Muslim). La 21e nuit commence au coucher du soleil le 20.",
    qadr: "Laylat al-Qadr est « meilleure que mille mois » (sourate 97). On la recherche dans les nuits impaires des dix derniers jours ; chaque nuit commence au coucher du soleil la veille.",
    badr: "Anniversaire de la bataille de Badr (an 2 de l'Hégire). Simple commémoration, sans rite particulier.",
    fitr: "Fête de la rupture du jeûne. La zakat al-fitr se verse avant la prière de l'Aïd. Jeûner ce jour est interdit.",
    chaw: "Jeûner six jours de Chawwal après le Ramadan équivaut au jeûne de toute l'année (hadith rapporté par Muslim). Ils peuvent être consécutifs ou non, dès le 2 Chawwal.",
    dix: "Les dix premiers jours de Dhou al-hijja sont les meilleurs jours de l'année pour les bonnes œuvres (Boukhari). Jeûne recommandé du 1er au 9 ; on multiplie le takbir et le dhikr.",
    tarw: "Yawm at-Tarwiya : les pèlerins se rendent à Mina. Pour les autres, jour de jeûne recommandé parmi les dix premiers jours.",
    arafa: "Pour qui n'est pas en pèlerinage, ce jeûne expie les péchés de l'année passée et de l'année à venir (Muslim). Meilleur jour pour l'invocation.",
    adha: "Fête du sacrifice. Prière de l'Aïd, puis sacrifice (oudhiya) possible jusqu'au coucher du soleil du 13. Jeûner ce jour est interdit.",
    tach: "Jours de Tachriq : « jours où l'on mange, boit et évoque Allah » (Muslim). Jeûne interdit. Takbir après les prières.",
    nouv: "Début de l'année hégirienne, en souvenir de l'Hégire de 622. Pas de rite particulier ; Mouharram est le meilleur mois pour jeûner après le Ramadan (Muslim).",
    tasua: "Tassou'a : il est recommandé de jeûner le 9 avec Achoura, pour se distinguer (Muslim).",
    achoura: "Le jeûne d'Achoura expie les péchés de l'année passée (Muslim). Jour où Allah sauva Moïse de Pharaon.",
    bid: "Les jours blancs : jeûner trois jours par mois équivaut à jeûner toute l'année ; le Prophète ﷺ recommandait les 13, 14 et 15 (Nasa'i, Tirmidhi).",
    lj: "Le Prophète ﷺ jeûnait le lundi et le jeudi, jours où les œuvres sont présentées à Allah (Tirmidhi).",
    jum: "Prière du Joumou'a, obligatoire pour les hommes. Lecture recommandée de la sourate al-Kahf. Il est déconseillé de jeûner le vendredi seul.",
    mawlid: "Naissance du Prophète ﷺ, célébrée par certains. La date et la célébration font l'objet de divergences entre savants.",
    isra: "Voyage nocturne et ascension (al-Isra wal-Mi'raj). La date exacte n'est pas établie ; commémorée par certains.",
    bara: "Nuit du milieu de Cha'bane (Laylat al-Bara'a), honorée par certains. Les avis divergent sur ses mérites particuliers."
  };

  const NOTES = {
    1: "mois sacré, meilleur mois pour jeûner après le Ramadan", 7: "mois sacré",
    8: "le Prophète ﷺ y jeûnait plus qu'en tout autre mois hors Ramadan",
    9: "mois du jeûne obligatoire et du Coran", 11: "mois sacré", 12: "mois sacré, mois du Hajj"
  };

  // ---- Dates (toujours à midi, heure locale, pour éviter les pièges de fuseau) ----
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
  const key = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const days = (a, b) => Math.round((b - a) / 864e5);
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const ymd = d => "" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");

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

  /**
   * Crée un calendrier.
   * @param {object} o
   * @param {number} [o.adj=0] décalage personnel en jours (−1, 0, +1)
   * @param {Array<{mois:string,debut:string}>} [o.ajustements] débuts de mois annoncés, ex. {mois:"1448-09", debut:"2027-02-09"}
   */
  function creer(o = {}) {
    const adj = o.adj || 0;
    // Chaque annonce décale le calcul à partir de sa date, jusqu'à l'annonce suivante.
    const AJ = (o.ajustements || []).map(a => {
      const [Y, M] = a.mois.split("-").map(Number), S = parse(a.debut);
      let b0 = null;
      for (let k = -5; k <= 5 && !b0; k++) { const t = add(S, k), b = base(t); if (b.y === Y && b.m === M && b.d === 1) b0 = t; }
      return b0 ? { Y, M, S, b0, delta: days(b0, S) } : null;
    }).filter(Boolean).sort((a, b) => a.S - b.S);

    const cache = new Map();
    function core(d) {
      let shift = 0, cur = null;
      for (const a of AJ) if (a.S <= d) { shift = a.delta; cur = a; }
      // Mois annoncé plus tard que le calcul : les jours entre les deux prolongent le mois précédent.
      for (const a of AJ) {
        if (a.delta > 0 && a.b0 <= d && d < a.S) {
          const prev = core(add(a.b0, -1));
          return { y: prev.y, m: prev.m, d: Math.min(30, prev.d + days(add(a.b0, -1), d)) };
        }
      }
      return base(add(d, -shift));
    }
    function hij(d) {
      const k = key(d);
      if (cache.has(k)) return cache.get(k);
      const r = core(add(d, -adj));
      cache.set(k, r);
      return r;
    }

    function evs(dt, on) {
      const h = hij(dt), m = h.m, d = h.d, wd = dt.getDay(), L = [];
      const e = (cat, t, desc, op = {}) => L.push({
        cat, t, desc, g: (op.g || t) + "|" + h.y + "|" + m, gt: (op.g || t).replace(/ \d{4}$/, ""),
        major: !!op.major, minor: !!op.minor, disc: !!op.disc, grille: op.grille !== false
      });
      if (m === 9) {
        e("ram", "Ramadan, jour " + d, D.ram, { g: "Ramadan " + h.y, major: true });
        if (d >= 21) e("nuit", "Dix dernières nuits", D.dixn, { g: "Dix dernières nuits", major: d === 21 });
        if ([21, 23, 25, 27, 29].includes(d)) e("nuit", d === 27 ? "27e nuit, Laylat al-Qadr ?" : "Nuit impaire du " + d, D.qadr,
          { g: d === 27 ? "27e nuit, Laylat al-Qadr ?" : "Nuit du " + d, minor: d !== 27, grille: d === 27 });
        if (d === 17) e("nuit", "Bataille de Badr", D.badr, { minor: true, grille: false });
      }
      if (m === 10) {
        if (d === 1) { e("fete", "Aïd al-Fitr", D.fitr, { major: true }); e("int", "Jeûne interdit", D.fitr, { g: "Interdit Fitr", minor: true }); }
        if (d >= 2 && d <= 7) e("sun", "6 jours de Chawwal", D.chaw);
      }
      if (m === 12) {
        if (d <= 8) e("sun", "Dix premiers jours", D.dix);
        if (d === 8) e("sun", "Yawm at-Tarwiya", D.tarw, { minor: true, grille: false });
        if (d === 9) e("sun", "Jour de Arafat", D.arafa, { major: true });
        if (d === 10) { e("fete", "Aïd al-Adha", D.adha, { major: true }); e("int", "Jeûne interdit", D.adha, { g: "Interdit Adha", minor: true }); }
        if (d >= 11 && d <= 13) e("int", "Jours de Tachriq", D.tach);
      }
      if (m === 1) {
        if (d === 1) e("nuit", "Nouvel an hégirien " + h.y, D.nouv, { major: true });
        if (d === 9) e("sun", "Tassou'a", D.tasua, { minor: true });
        if (d === 10) e("sun", "Achoura", D.achoura, { major: true });
      }
      if (m === 3 && d === 12) e("nuit", "Mawlid", D.mawlid, { disc: true });
      if (m === 7 && d === 27) e("nuit", "Isra wal-Mi'raj", D.isra, { disc: true });
      if (m === 8 && d === 15) e("nuit", "Mi-Cha'bane", D.bara, { disc: true });
      const forb = L.some(x => x.cat === "int");
      if (d >= 13 && d <= 15 && m !== 9 && !forb) e("sun", "Jour blanc", D.bid, { g: "Jours blancs (13, 14, 15)" });
      if (m !== 9 && !forb && (wd === 1 || wd === 4)) e("heb", "Jeûne " + (wd === 1 ? "lundi" : "jeudi"), D.lj, { minor: true });
      if (wd === 5) e("heb", "Joumou'a", D.jum, { minor: true });
      return on ? L.filter(x => on[x.cat] && (!x.disc || on.disc)) : L;
    }

    // Regroupe les jours consécutifs d'un même événement (ex. tout le Ramadan).
    function groups(from, n, on) {
      const G = new Map(), out = [];
      for (let i = 0; i < n; i++) {
        const dt = add(from, i);
        for (const x of evs(dt, on)) {
          if (x.cat === "heb") continue;
          let g = G.get(x.g);
          if (g && days(g.end, dt) === 1) g.end = dt;
          else { g = { x, start: dt, end: dt }; G.set(x.g, g); out.push(g); }
        }
      }
      return out;
    }

    function ics(from, n, op = {}) {
      const G = groups(from, n, op.on), st = op.stamp || new Date();
      const stamp = ymd(st) + "T" + String(st.getHours()).padStart(2, "0") + String(st.getMinutes()).padStart(2, "0") + "00";
      const esc = s => s.replace(/\\/g, "\\\\").replace(/[,;]/g, c => "\\" + c).replace(/\n/g, "\\n");
      const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Calendrier musulman//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
        "X-WR-CALNAME:" + esc(op.nom || "Calendrier musulman"), "X-PUBLISHED-TTL:PT12H", "REFRESH-INTERVAL;VALUE=DURATION:PT12H"];
      for (const g of G) {
        const h = hij(g.start);
        L.push("BEGIN:VEVENT", "UID:" + g.x.g.replace(/[^\w-]+/g, "-").toLowerCase() + "@calendrier-musulman", "DTSTAMP:" + stamp,
          "DTSTART;VALUE=DATE:" + ymd(g.start), "DTEND;VALUE=DATE:" + ymd(add(g.end, 1)),
          "SUMMARY:" + esc(g.x.gt), "DESCRIPTION:" + esc(g.x.desc + "\n" + h.d + " " + HM[h.m - 1] + " " + h.y), "TRANSP:TRANSPARENT");
        if (op.rappel && !g.x.minor && g.x.cat !== "int")
          L.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc("Demain : " + g.x.gt), "TRIGGER:-PT4H", "END:VALARM");
        L.push("END:VEVENT");
      }
      L.push("END:VCALENDAR");
      // Lignes repliées à 75 octets (RFC 5545).
      return L.map(fold).join("\r\n") + "\r\n";
    }

    return { hij, evs, groups, ics, adj };
  }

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

  return { HM, HA, CATS, D, NOTES, add, key, days, parse, ymd, creer, calendrier: calName };
});
