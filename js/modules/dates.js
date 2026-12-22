// Module « Convertir une date » : du grégorien à l'hégirien et inversement, puis ouverture du jour dans le calendrier.
APP.module({
  id: "dates", titre: "tDates", icone: "dates", place: "outil", ordre: 62,
  css: `
.cv{display:grid;gap:36px 56px}
@media(min-width:1100px){.cv{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}
.cv .champs{display:grid;gap:10px;margin-top:12px}
.cv .trois{grid-template-columns:minmax(0,3fr) minmax(0,6fr) minmax(0,4fr)}
.cv label{display:block;font-size:15px;color:var(--doux)}
.cv label .sel,.cv label .in{margin-top:4px;color:var(--encre)}
@media(max-width:379px){.cv .trois{gap:6px}.cv .trois .sel,.cv .trois .in{padding-inline:8px}}
.cv .res{margin:18px 0 0;min-height:64px}
.cv .res b{display:block;font-size:26px;font-weight:600;line-height:1.25}
.cv .res small{display:block;font-size:16px;color:var(--doux);margin-top:4px}
.cv .btn{margin-top:14px}
`,
  html: () => `
<h2 class="titre-page" data-t="tDates"></h2>
<div class="cv">
 <div class="section" style="margin-top:0"><h3 data-t="cvVersH"></h3>
  <div class="champs"><label><span data-t="cvDate"></span><input class="in" type="date" id="cvG" min="1938-01-01" max="2076-12-31"></label></div>
  <p class="res" id="cvGr" aria-live="polite"></p>
  <button class="btn g" id="cvGo" data-t="cvOuvrir"></button>
 </div>
 <div class="section" style="margin-top:0"><h3 data-t="cvVersG"></h3>
  <div class="champs trois">
   <label><span data-t="cvJour"></span><select class="sel" id="cvJ"></select></label>
   <label><span data-t="cvMois"></span><select class="sel" id="cvM"></select></label>
   <label><span data-t="cvAnnee"></span><input class="in" type="number" inputmode="numeric" id="cvA" min="1357" max="1500"></label>
  </div>
  <p class="res" id="cvHr" aria-live="polite"></p>
  <button class="btn g" id="cvHo" data-t="cvOuvrir"></button>
 </div>
</div>
<p class="foot" data-t="cvNote"></p>`,

  init() {
    const { $, etat: E, key } = APP;
    this.g = E.T0; this.h = null;
    $("cvG").addEventListener("input", () => { this.g = this.lire($("cvG").value); this.resultats(); });
    for (const id of ["cvJ", "cvM", "cvA"]) $(id).addEventListener("input", () => { this.h = { d: +$("cvJ").value, m: +$("cvM").value, y: +$("cvA").value }; this.resultats(); });
    $("cvGo").onclick = () => { if (this.g) APP.choisirJour(this.g); };
    $("cvHo").onclick = () => { const d = this.versG(); if (d) APP.choisirJour(d); };
    $("cvJ").innerHTML = Array.from({ length: 30 }, (_, i) => `<option>${i + 1}</option>`).join("");
  },

  // Le calendrier Umm al-Qura n'est connu que sur cette période.
  lire(v) { if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null; const d = APP.parse(v); return d.getFullYear() >= 1938 && d.getFullYear() <= 2076 ? d : null; },
  versG() { const h = this.h; return h && Number.isInteger(h.y) && h.y >= 1357 && h.y <= 1500 ? APP.C.jour(h.y, h.m, h.d) : null; },

  rendre() {
    const { $, C, T, etat: E } = APP;
    if (!this.h) this.h = C.hij(E.T0);
    const ymd = d => APP.CM.ymd(d).replace(/(\d{4})(\d\d)(\d\d)/, "$1-$2-$3");
    if (this.g && document.activeElement !== $("cvG")) $("cvG").value = ymd(this.g);
    $("cvM").innerHTML = T.mois.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("");
    $("cvJ").value = this.h.d; $("cvM").value = this.h.m; if (document.activeElement !== $("cvA")) $("cvA").value = this.h.y;
    this.resultats();
  },

  resultats() {
    const { $, C, U, F, esc, cap, etat: E } = APP;
    const evs = d => C.evs(d).filter(x => !x.minor || x.cat === "heb").map(x => x.t).join(", ");
    const g = this.g, d = this.versG();
    $("cvGr").innerHTML = g ? `<b>${esc(APP.hs(C.hij(g)))}</b><small>${esc([cap(F.L.format(g)), evs(g)].filter(Boolean).join(". "))}</small>` : `<small>${U.cvHors}</small>`;
    const an = this.h.y >= 1357 && this.h.y <= 1500;
    $("cvHr").innerHTML = d ? `<b>${esc(cap(F.L.format(d)))}</b><small>${esc([APP.hs(C.hij(d)), evs(d)].filter(Boolean).join(". "))}</small>` : `<small>${an ? U.cv29 : U.cvHors}</small>`;
    $("cvGo").disabled = !g; $("cvHo").disabled = !d;
  }
});
