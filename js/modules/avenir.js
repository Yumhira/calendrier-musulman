// Module « À venir » : les prochains événements de l'année, avec le nombre de jours restants.
APP.module({
  id: "avenir", titre: "tAvenir", icone: "avenir", place: "outil", ordre: 60,
  css: `
.up .ligne{grid-template-columns:64px minmax(0,1fr) auto;min-height:72px}
.up .d{text-align:center;line-height:1.1;border-inline-start:5px solid var(--c);padding-inline-start:8px}
.up .d.dd{border-inline-start-style:dashed}
.up .d b{display:block;font-size:24px;font-weight:600}
.up .d small{font-size:13px;color:var(--doux)}
`,
  html: () => `<h2 class="titre-page" data-t="aVenir"></h2><ol class="lignes up" id="up"></ol><p class="foot" data-t="foot"></p>`,

  init() {
    APP.$("up").addEventListener("click", e => { const b = e.target.closest("button[data-d]"); if (b) APP.choisirJour(APP.parse(b.dataset.d)); });
  },

  rendre() {
    const { $, C, U, F, key, days, fill, etat: E } = APP;
    const L = C.groups(E.T0, 400, E.on).filter(g => (!g.x.minor || g.x.rappel) && days(E.T0, g.end) >= 0).slice(0, 16);
    $("up").innerHTML = L.map(g => {
      const n = Math.max(0, days(E.T0, g.start)), sp = days(g.start, g.end), hd = C.hij(g.start);
      return `<li><button class="ligne" data-d="${key(g.start)}" style="--c:var(--c-${g.x.cat})"><span class="d${g.x.disc ? " dd" : ""}"><b class="num">${g.start.getDate()}</b><small>${APP.sansPt(F.Mo.format(g.start))}</small></span><span><b>${g.x.gt}</b><small>${APP.hs(hd)}${sp > 0 ? ", " + fill(U.nJours, { n: sp + 1 }) : ""}${g.x.aConfirmer && n > 0 ? ", " + U.aConfirmer : ""}</small></span><span class="q">${n === 0 ? U.aujourdhui : n === 1 ? U.demain : fill(U.dansJ, { n })}</span></button></li>`;
    }).join("") || `<li class="foot">${U.aucunAvenir}</li>`;
  }
});
