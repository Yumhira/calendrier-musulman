// Module « Dhikr » : adhkar du matin et du soir (js/dhikr.js), avec un compteur par dhikr.
// Les comptes sont gardés pour la journée (localStorage « cm-dhikr ») et repartent de zéro le lendemain.
APP.module({
  id: "dhikr", titre: "tDhikr", icone: "dhikr", place: "principal", ordre: 35,
  css: `
.dhh{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;margin-top:4px}
.dhseg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:4px;border-radius:26px;background:var(--voile);gap:4px;width:min(100%,320px)}
.dhseg button{min-height:46px;border:0;border-radius:23px;background:none;font-size:16px;font-weight:500;color:var(--doux)}
.dhseg button[aria-pressed=true]{background:var(--fond);color:var(--encre);box-shadow:0 1px 2px rgba(0,0,0,.12)}
.dhp{margin:0;font-size:16px;color:var(--doux)}
.dhp b{color:var(--encre);font-weight:600}
.dhIntro{max-width:70ch;margin:14px 0 0}
ol.dh{list-style:none;margin:10px 0 0;padding:0}
ol.dh>li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 18px;align-items:start;padding:22px 0;border-bottom:1px solid var(--trait)}
ol.dh .txt{min-width:0}
ol.dh .ara{margin:0;font-size:24px;line-height:2;white-space:pre-line;text-align:start}
ol.dh .tr{margin:6px 0 0;font-size:16px;line-height:1.55;font-style:italic;color:var(--encre);white-space:pre-line}
ol.dh .sens{margin:8px 0 0;font-size:16px;line-height:1.55;color:var(--doux)}
ol.dh .fadl{margin:8px 0 0;font-size:15px;color:var(--doux);line-height:1.5}
ol.dh .src{display:block;margin-top:4px;font-size:14px;color:var(--doux)}
ol.dh .fois{display:block;margin-top:6px;font-size:14px;font-weight:500;color:var(--accent)}
ol.dh li.fait .ara,ol.dh li.fait .tr,ol.dh li.fait .sens{opacity:.55}
:root[lang=ar] ol.dh .sens,:root[lang=ar] ol.dh .tr{display:none}
.cpt{--p:0;position:relative;width:72px;height:72px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;font-size:17px;font-weight:600;color:var(--encre);
 background:conic-gradient(var(--c-sun) calc(var(--p) * 1%),var(--trait) 0);flex:none;touch-action:manipulation}
.cpt::before{content:"";position:absolute;inset:4px;border-radius:50%;background:var(--fond)}
.cpt span{position:relative;line-height:1.1;text-align:center}
.cpt small{display:block;font-size:12px;font-weight:500;color:var(--doux)}
.cpt.ok{background:var(--c-sun);color:var(--sur-ev)}
.cpt.ok::before{background:var(--c-sun)}
.cpt.ok svg{position:relative;width:28px;height:28px}
.cpt:active{transform:scale(.94)}
.cpt{transition:transform .12s}
.cpt.pop{animation:dhpop .35s var(--sortie)}
@keyframes dhpop{40%{transform:scale(1.12)}}
@media(min-width:760px){ol.dh .ara{font-size:26px}.cpt{width:80px;height:80px}}
.dhfin{margin:18px 0 0}
`,
  html: () => `
<h2 class="titre-page" data-t="dhikrTitre"></h2>
<div class="dhh">
 <div class="dhseg" id="dhSeg" role="group"><button data-p="m" data-t="dhMatin"></button><button data-p="s" data-t="dhSoir"></button></div>
 <p class="dhp" id="dhP" aria-live="polite"></p>
</div>
<p class="aide dhIntro" data-t="dhIntro"></p>
<ol class="dh" id="dhL"></ol>
<div class="dhfin"><button class="btn g" id="dhR" data-t="dhRecommencer"></button></div>
<p class="foot" data-t="dhNote"></p>`,

  // Comptes du jour : { j: "AAAA-M-J", m: {id: n}, s: {id: n} }
  comptes() {
    const { LS, key, etat: E } = APP, j = key(E.T0);
    let c = LS.get("dhikr", null);
    if (!c || c.j !== j || typeof c.m !== "object" || typeof c.s !== "object") c = { j, m: {}, s: {} };
    return c;
  },

  init() {
    const { $, LS } = APP;
    this.p = new Date().getHours() < 14 ? "m" : "s";
    $("dhSeg").addEventListener("click", e => { const b = e.target.closest("button[data-p]"); if (!b) return; this.p = b.dataset.p; this.rendre(); });
    $("dhL").addEventListener("click", e => {
      const b = e.target.closest("button.cpt"); if (!b) return;
      const d = CM_DHIKR.find(x => x.id === b.dataset.id), c = this.comptes(), P = c[this.p];
      const v = P[d.id] || 0; if (v >= d.n) return;
      P[d.id] = v + 1; LS.set("dhikr", c);
      try { navigator.vibrate && navigator.vibrate(P[d.id] === d.n ? 30 : 8); } catch (x) {}
      this.vientDe = P[d.id] === d.n ? d.id : null;
      this.rendre(); this.vientDe = null;
      // Le focus reste sur le compteur après le nouveau rendu (clavier, lecteur d'écran).
      const nb = $("dhL").querySelector(`button.cpt[data-id="${d.id}"]`); if (nb) nb.focus();
    });
    $("dhR").onclick = () => { const c = this.comptes(); c[this.p] = {}; LS.set("dhikr", c); this.rendre(); };
  },

  rendre() {
    const { $, U, esc, fill, ICONES, etat: E } = APP, p = this.p, c = this.comptes()[p];
    const lang = E.lang, txt = v => (v && typeof v === "object" ? v[p] : v);
    for (const b of $("dhSeg").children) b.setAttribute("aria-pressed", String(b.dataset.p === p));
    const L = CM_DHIKR.filter(d => d.quand.includes(p));
    let faits = 0;
    $("dhL").innerHTML = L.map(d => {
      const v = Math.min(c[d.id] || 0, d.n), ok = v >= d.n; if (ok) faits++;
      const fois = d.n === 1 ? U.dhFois1 : fill(d.n > 10 ? U.dhFoisN : U.dhFois, { n: d.n });
      const sens = lang === "ar" ? "" : `<p class="tr" lang="ar-Latn">${esc(txt(d.tr)).replace(/-/g, "\u2011")}</p><p class="sens">${esc(txt(d[lang] || d.fr))}</p>`;
      const aria = fill(U.dhCompteur, { c: v, n: d.n });
      return `<li class="${ok ? "fait" : ""}"><div class="txt"><p class="ara ar" lang="ar" dir="rtl">${esc(txt(d.ar))}</p>${sens}` +
        `<p class="fadl">${esc(d.fadl[lang] || d.fadl.fr)}<span class="src">${esc(d.src[lang] || d.src.fr)}</span><span class="fois">${esc(fois)}</span></p></div>` +
        `<button class="cpt${ok ? " ok" : ""}${this.vientDe === d.id ? " pop" : ""}" data-id="${d.id}" style="--p:${Math.round(v / d.n * 100)}" aria-label="${esc(aria)}">` +
        (ok ? ICONES.check : `<span class="num">${v}<small>/ ${d.n}</small></span>`) + `</button></li>`;
    }).join("");
    $("dhP").innerHTML = faits === L.length ? U.dhFini : fill(U.dhFaits, { f: `<b class="num">${faits}</b>`, t: L.length });
  },

  ouvrir() { this.rendre(); }
});
