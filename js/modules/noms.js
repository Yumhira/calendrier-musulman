// Module « 99 noms » : les noms d'Allah (liste de Tirmidhi), un nom par jour, recherche.
APP.module({
  id: "noms", titre: "tNoms", icone: "noms", place: "principal", ordre: 40,
  css: `
.nj{position:relative;margin:0 -16px 8px;padding:24px 20px 22px;background:var(--nuit);color:var(--sur-nuit);overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"q n" "a a" "t t" "s s";gap:0 16px;align-items:end}
@media(min-width:600px){.nj{margin:0 0 8px;border-radius:24px;padding:28px;grid-template-areas:"q n" "t a" "s a"}}
.nj p{margin:0}
.nj .q{grid-area:q;font-size:15px;color:var(--sur-nuit-doux);align-self:start}
.nj .n{grid-area:n;font-size:15px;color:var(--sur-nuit-doux);align-self:start}
.nj .a{grid-area:a;font-size:clamp(44px,11vw,64px);line-height:1.35;margin-top:6px;color:var(--lune);text-align:start}
.nj .t{grid-area:t;font-size:22px;font-weight:500;margin-top:2px}
.nj .s{grid-area:s;font-size:17px;color:var(--sur-nuit-doux);margin-top:4px;align-self:start}
.nj.entree .a{animation:apparait .6s var(--sortie) both}
.nomsTexte{max-width:70ch}
.nomsTexte p{margin:14px 0 0}
.nomsTexte .aide{margin-top:6px}
.chn{display:block;margin:22px 0 4px}
.chn input{width:100%;max-width:520px;min-height:48px;padding:0 16px;border:1px solid var(--trait);border-radius:var(--r);background:var(--fond);color:var(--encre);font:inherit;font-size:17px}
.chn input:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
ol.noms{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:0 40px}
@media(min-width:760px){ol.noms{grid-template-columns:repeat(2,minmax(0,1fr))}}
ol.noms li{display:grid;grid-template-columns:2.2em minmax(0,1fr) auto;gap:0 12px;align-items:center;padding:14px 0;border-bottom:1px solid var(--trait)}
ol.noms .n{color:var(--doux);font-size:15px}
ol.noms b{display:block;font-weight:500;font-size:18px}
ol.noms small{display:block;color:var(--doux);font-size:15px;line-height:1.4;margin-top:2px}
ol.noms .a{font-size:26px;line-height:1.4;color:var(--accent);text-align:end;max-width:7em}
ol.noms li.long .a{grid-column:2/-1;max-width:none;text-align:start;margin-top:4px}
ol.noms li.jour .n{color:var(--accent);font-weight:600}
:root[lang=ar] ol.noms li{grid-template-columns:2.2em minmax(0,1fr)}
:root[lang=ar] ol.noms .a{text-align:start;font-size:28px}
:root[lang=ar] ol.noms .tx,:root[lang=ar] .nj .t,:root[lang=ar] .nj .s{display:none}
.vide{color:var(--doux);margin:16px 0 0}
`,
  html: () => `
<h2 class="titre-page" data-t="nomsTitre"></h2>
<div class="nj" id="nj" aria-live="polite">
 <p class="q" data-t="nomDuJour"></p>
 <p class="n num" id="njN"></p>
 <p class="a ar" lang="ar" dir="rtl" id="njA"></p>
 <p class="t" id="njT"></p>
 <p class="s" id="njS"></p>
</div>
<div class="nomsTexte"><p data-t="nomsIntro"></p><p class="aide" data-t="nomsListe"></p></div>
<div class="chn"><input type="search" id="chn" autocomplete="off" data-tp="chercherNom" data-ta="chercherNom"></div>
<ol class="noms" id="listeNoms"></ol>
<p class="vide" id="nomsVide" data-t="aucunNom" hidden></p>`,

  init() {
    const { $ } = APP;
    // Recherche sans accents ni voyelles arabes : « rahman » trouve « Ar-Rahmân », « رحمن » trouve « الرَّحْمَنُ ».
    this.plat = t => t.normalize("NFD").toLowerCase().replace(/[̀-ًͯ-ْٰ'’\-\s]/g, "").replace(/[أإآ]/g, "ا");
    $("chn").addEventListener("input", () => this.filtrer());
  },

  // Un nom par jour, le même pour tout le monde ce jour-là.
  duJour() { const t = APP.etat.T0; return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) % 99; },

  rendre() {
    const { $, U, esc, fill } = APP, en = APP.etat.lang === "en", N = CM_NOMS, j = this.duJour();
    const [a, t, fr, eng] = N[j];
    $("njN").textContent = fill(U.nomN, { n: j + 1 });
    $("njA").textContent = a; $("njT").textContent = t; $("njS").textContent = en ? eng : fr;
    if (j !== this.dernier) { APP.rejouer($("nj"), "entree"); this.dernier = j; }
    $("listeNoms").innerHTML = N.map(([a, t, fr, eng], i) =>
      `<li class="${i === j ? "jour" : ""}${a.includes(" ") ? " long" : ""}" data-q="${esc(this.plat(a + t + fr + eng))}"><span class="n num">${i + 1}</span><span class="tx"><b>${esc(t)}</b><small>${esc(en ? eng : fr)}</small></span><span class="a ar" lang="ar" dir="rtl">${a}</span></li>`).join("");
    this.filtrer();
  },

  filtrer() {
    const { $ } = APP, q = this.plat($("chn").value);
    let n = 0;
    for (const li of $("listeNoms").children) { const ok = !q || li.dataset.q.includes(q); li.hidden = !ok; if (ok) n++; }
    $("nomsVide").hidden = n > 0;
  }
});
