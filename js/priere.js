/*
 * Calendrier musulman — horaires de prière calculés localement.
 * Formules astronomiques classiques (position du soleil d'après l'almanach
 * de l'US Naval Observatory, précision de l'ordre de la minute).
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM_PRIERE = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // fajr / icha : angle du soleil sous l'horizon (degrés), ou icha en minutes après le maghrib.
  const METHODES = {
    uoif:     { nom: "France 12° (Musulmans de France)", fajr: 12, icha: 12 },
    fr15:     { nom: "France 15°", fajr: 15, icha: 15 },
    fr18:     { nom: "France 18°", fajr: 18, icha: 18 },
    mwl:      { nom: "Ligue islamique mondiale (18° / 17°)", fajr: 18, icha: 17 },
    isna:     { nom: "Amérique du Nord, ISNA (15°)", fajr: 15, icha: 15 },
    egypte:   { nom: "Égypte (19,5° / 17,5°)", fajr: 19.5, icha: 17.5 },
    makka:    { nom: "Umm al-Qura, La Mecque (18,5° / 90 min)", fajr: 18.5, ichaMin: 90 },
    karachi:  { nom: "Karachi (18° / 18°)", fajr: 18, icha: 18 },
    maroc:    { nom: "Maroc (19° / 17°)", fajr: 19, icha: 17 },
    algerie:  { nom: "Algérie (18° / 17°)", fajr: 18, icha: 17 },
    tunisie:  { nom: "Tunisie (18° / 18°)", fajr: 18, icha: 18 },
    turquie:  { nom: "Turquie (18° / 17°)", fajr: 18, icha: 17 },
    golfe:    { nom: "Golfe, Dubaï (18,2° / 18,2°)", fajr: 18.2, icha: 18.2 },
    asie:     { nom: "Asie du Sud-Est (20° / 18°)", fajr: 20, icha: 18 }
  };

  const NOMS = [["fajr", "Fajr"], ["chourouq", "Chourouq"], ["dhohr", "Dhohr"], ["asr", "Asr"], ["maghrib", "Maghrib"], ["icha", "Icha"]];

  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const sin = d => Math.sin(rad(d)), cos = d => Math.cos(rad(d)), tan = d => Math.tan(rad(d));
  const asin = x => deg(Math.asin(x)), acos = x => deg(Math.acos(x)), atan2 = (y, x) => deg(Math.atan2(y, x));
  const acot = x => deg(Math.atan(1 / x));
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };

  function julien(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function soleil(jd) {
    const D = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
    const e = 23.439 - 0.00000036 * D;
    const RA = atan2(cos(e) * sin(L), cos(L)) / 15;
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - fix(RA, 24) };
  }

  // Décalage UTC (heures) d'un fuseau IANA pour une date donnée, heure d'été comprise.
  const fmtCache = new Map();
  function decalage(tz, y, m, d) {
    let f = fmtCache.get(tz);
    if (!f) {
      f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
      fmtCache.set(tz, f);
    }
    const t = Date.UTC(y, m - 1, d, 12), p = {};
    for (const x of f.formatToParts(new Date(t))) p[x.type] = +x.value;
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - t) / 36e5;
  }

  /**
   * Horaires d'un jour.
   * @param {Date} date jour voulu (heure ignorée)
   * @param {{lat:number,lng:number,tz:string}} lieu
   * @param {string} methode clé de METHODES
   * @param {number} [asr=1] 1 = majorité des écoles, 2 = hanafite
   * @returns {{fajr,chourouq,dhohr,asr,maghrib,icha}} heures décimales locales (NaN si impossible)
   */
  function horaires(date, lieu, methode, asr) {
    const M = METHODES[methode] || METHODES.mwl, f = asr === 2 ? 2 : 1;
    const y = date.getFullYear(), mo = date.getMonth() + 1, d = date.getDate();
    const lat = lieu.lat, tz = decalage(lieu.tz, y, mo, d);
    const jd = julien(y, mo, d) - lieu.lng / (15 * 24);
    const midi = t => fix(12 - soleil(jd + t / 24).eqt, 24);
    const angle = (a, t, avant) => {
      const s = soleil(jd + t / 24), n = midi(t);
      const T = acos((-sin(a) - sin(s.decl) * sin(lat)) / (cos(s.decl) * cos(lat))) / 15;
      return n + (avant ? -T : T);
    };
    const asrT = t => { const s = soleil(jd + t / 24); return angle(-acot(f + tan(Math.abs(lat - s.decl))), t, false); };

    // Première estimation, puis une seconde passe avec la position du soleil à l'heure trouvée.
    let r = { fajr: 5, chourouq: 6, dhohr: 12, asr: 13, maghrib: 18, icha: 18 };
    for (let i = 0; i < 2; i++) {
      r = {
        fajr: angle(M.fajr, r.fajr, true), chourouq: angle(0.833, r.chourouq, true), dhohr: midi(r.dhohr),
        asr: asrT(r.asr), maghrib: angle(0.833, r.maghrib, false), icha: M.ichaMin ? NaN : angle(M.icha, r.icha, false)
      };
      for (const k in r) if (isNaN(r[k])) r[k] = { fajr: 5, chourouq: 6, dhohr: 12, asr: 13, maghrib: 18, icha: 18 }[k];
    }
    r.fajr = angle(M.fajr, r.fajr, true);
    r.icha = M.ichaMin ? r.maghrib + M.ichaMin / 60 : angle(M.icha, r.icha, false);

    // Hautes latitudes : la nuit est partagée selon l'angle (méthode « angle »).
    const nuit = 24 - (r.maghrib - r.chourouq);
    const pf = M.fajr / 60 * nuit;
    if (isNaN(r.fajr) || r.chourouq - r.fajr > pf) r.fajr = r.chourouq - pf;
    if (!M.ichaMin) { const pi = M.icha / 60 * nuit; if (isNaN(r.icha) || r.icha - r.maghrib > pi) r.icha = r.maghrib + pi; }

    const off = tz - lieu.lng / 15;
    for (const k in r) r[k] = r[k] + off;
    return r;
  }

  const hhmm = h => {
    if (!isFinite(h)) return "—";
    let m = Math.round(fix(h, 24) * 60);
    if (m === 1440) m = 0;
    return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  };

  return { METHODES, NOMS, horaires, hhmm, decalage };
});
