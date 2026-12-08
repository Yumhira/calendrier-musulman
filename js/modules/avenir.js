// Module « À venir » : les prochains événements de l'année, avec le nombre de jours restants.
APP.module({
  id: "avenir", titre: "tAvenir", icone: "avenir", place: "outil", ordre: 60,
  css: `
.up button{width:100%;display:grid;grid-template-columns:58px minmax(0,1fr) auto;gap:14px;align-items:center;min-height:68px;padding:8px 0;border:0;background:none;text-align:start}
.up button:hover .nm{text-decoration:underline;text-underline-offset:3px}
.up .d{display:grid;place-items:center;aspect-ratio:1;border-radius:var(--r-carreau);background:var(--c);color:var(--sur-email);line-height:1.05;text-align:center}
.up .d.nuit{color:#2A1A00}
.up .d.dd{background:color-mix(in srgb,var(--c) 14%,var(--carreau));box-shadow:inset 0 0 0 2px var(--c);color:var(--encre)}
.up .d b{display:block;font:600 20px var(--f-titre)}
.up .d small{font-size:11px}
.up .nm{font-size:16px;font-weight:500}
.up .nm small{display:block;font-size:13px;color:var(--doux);font-weight:400}
.up .dans{font-size:14px;color:var(--doux);white-space:nowrap}
`,
  html: () => `<h2 class="titre-page" data-t="aVenir"></h2><ol class="lignes up" id="up"></ol><p class="foot" data-t="foot"></p>`,

  init() {
    APP.$("up").addEventListener("click", e => { const b = e.target.closest("button[data-d]"); if (b) APP.choisirJour(APP.parse(b.dataset.d)); });
  },

  rendre() {
    const { $, C, U, F, key, days, fill, etat: E } = APP;
    const L = C.groups(E.T0, 400, E.on).filter(g => !g.x.minor && days(E.T0, g.end) >= 0).slice(0, 16);
    $("up").innerHTML = L.map(g => {
      const n = Math.max(0, days(E.T0, g.start)), sp = days(g.start, g.end), hd = C.hij(g.start);
      return `<li><button data-d="${key(g.start)}" style="--c:var(--${g.x.cat})"><span class="d ${g.x.cat}${g.x.disc ? " dd" : ""}"><span><b class="num">${g.start.getDate()}</b><small>${APP.sansPt(F.Mo.format(g.start))}</small></span></span><span class="nm">${g.x.gt}<small>${APP.hs(hd)}${sp > 0 ? ", " + fill(U.nJours, { n: sp + 1 }) : ""}</small></span><span class="dans">${n === 0 ? U.aujourdhui : n === 1 ? U.demain : fill(U.dansJ, { n })}</span></button></li>`;
    }).join("") || `<li class="foot">${U.aucunAvenir}</li>`;
  }
});
