// Module « Jeûnes » : jours de Ramadan à rattraper, bilan de l'année hégirienne, sauvegarde.
APP.module({
  id: "jeunes", titre: "tJeunes", icone: "jeunes", place: "principal", ordre: 30,
  css: `
.obj p{margin:6px 0 0}
.obj h4{margin:18px 0 0;font-size:17px;font-weight:600}
.obj .q svg{width:20px;height:20px}
.jg{display:grid;gap:8px 56px}
@media(min-width:1100px){.jg{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.dette{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:16px;align-items:center;padding:20px 0;border-bottom:1px solid var(--trait)}
.dette strong{font-size:64px;font-weight:600;line-height:1;color:var(--c-int);min-width:1.2em;text-align:center}
.dette h3{font-size:19px;line-height:1.3}
.dette .nb{display:flex;gap:10px}
.dette p{grid-column:1/-1;margin:0;font-size:15px;color:var(--doux)}
@media(max-width:420px){.dette{grid-template-columns:auto minmax(0,1fr)}.dette .nb{grid-column:1/-1}}
.bil .ligne{min-height:52px}
.bil .ligne b{font-size:20px;font-weight:600;white-space:nowrap}
.bil li.tot .ligne b{color:var(--accent);font-size:26px}
.sauv .acts{margin-top:12px}
.sauv label.btn{cursor:pointer}
.sauv input[type=file]{position:absolute;width:1px;height:1px;opacity:0}
.msg{font-size:15px;color:var(--c-sun);margin:10px 0 0;min-height:1.2em}
`,
  html: () => `
<h2 class="titre-page" data-t="mesJeunes"></h2>
<div class="jg">
 <div>
  <div class="dette">
   <strong class="num" id="dette" aria-live="polite">0</strong>
   <h3 data-t="aRattraper"></h3>
   <div class="nb"><button class="ico" id="dMoins" data-ta="moins">−</button><button class="ico" id="dPlus" data-ta="plus">+</button></div>
   <p data-t="aRattraperAide"></p>
  </div>
  <div class="section obj" id="obj" hidden><h3 data-t="objTitre"></h3>
   <p id="objP"></p><p class="aide" data-t="objAicha"></p>
   <h4 id="objT"></h4><ul class="lignes" id="objL"></ul><p class="aide" data-t="objAide"></p>
  </div>
  <div class="section sauv"><h3 data-t="sauvegarde"></h3><p class="aide" data-t="sauvegardeAide"></p><p class="aide" id="sauvSafari" data-t="sauvSafari" hidden></p>
   <div class="acts"><button class="btn g" id="exp" data-t="exporter"></button><label class="btn g" for="imp"><span data-t="importer"></span><input type="file" id="imp" accept="application/json,.json"></label></div>
   <p class="msg" id="impMsg" aria-live="polite"></p>
  </div>
 </div>
 <div class="section bil"><h3 id="bilT"></h3><ul class="lignes" id="bil"></ul></div>
</div>`,

  init() {
    const { $, LS, fill, etat: E } = APP;
    $("objL").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (b) APP.choisirJour(APP.parse(b.dataset.d)); });
    $("sauvSafari").hidden = !(APP.safari() && !APP.autonome());
    $("dMoins").onclick = () => { if (APP.dette() > 0) { E.dette0--; APP.enregistrerJeunes(); APP.tout(); } };
    $("dPlus").onclick = () => { E.dette0++; APP.enregistrerJeunes(); APP.tout(); };
    $("exp").onclick = async () => {
      const U = APP.U, reglages = { lang: E.lang, src: E.src, adj: E.adj, on: E.on, alm: LS.get("alm", true), zakat: LS.get("zakat", null) };
      const r = await APP.enregistrer("calendrier-musulman-sauvegarde.json", JSON.stringify({ version: 2, jeunes: E.S, dette0: E.dette0, reglages }, null, 1), "application/json");
      $("impMsg").textContent = r === "fichier" ? U.exportOk : r === "copie" ? U.exportCopie : U.exportKo;
    };
    $("imp").onchange = async e => {
      const f = e.target.files[0], U = APP.U; if (!f) return;
      try {
        const o = JSON.parse(await f.text()); if (!o || typeof o.jeunes !== "object") throw 0;
        let n = 0;
        for (const [k, v] of Object.entries(o.jeunes)) if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(k) && APP.ETATS[v]) { E.S[k] = v; n++; }
        if (typeof o.dette0 === "number") E.dette0 = o.dette0;
        APP.enregistrerJeunes();
        const ok = this.reglages(o.reglages);
        $("impMsg").textContent = fill(ok ? APP.U.importOkR : APP.U.importOk, { n }); APP.tout();
      } catch (x) { $("impMsg").textContent = U.importKo; }
      e.target.value = "";
    };
  },

  // Réglages d'une sauvegarde (version 2) : on ne garde que les valeurs connues.
  reglages(R) {
    const { LS, etat: E } = APP;
    if (!R || typeof R !== "object") return false;
    if (CM.LANGUES[R.lang]) { E.lang = R.lang; LS.set("lang", E.lang); }
    if (R.src in CM_AJUSTEMENTS) { E.src = R.src; LS.set("src", E.src); }
    if (Number.isInteger(R.adj) && Math.abs(R.adj) <= 2) { E.adj = R.adj; LS.set("adj", E.adj); }
    if (R.on && typeof R.on === "object") { for (const k of Object.keys(E.on)) if (k in R.on) E.on[k] = R.on[k] ? 1 : 0; LS.set("on", E.on); }
    if (typeof R.alm === "boolean") { LS.set("alm", R.alm); const a = APP.$("alm"); if (a) a.checked = R.alm; }
    if (R.zakat && Number.isInteger(R.zakat.d) && Number.isInteger(R.zakat.m) && R.zakat.d >= 1 && R.zakat.d <= 30 && R.zakat.m >= 1 && R.zakat.m <= 12) LS.set("zakat", { d: R.zakat.d, m: R.zakat.m });
    LS.set("accueil", 1);
    APP.preparer(); APP.textes();
    return true;
  },

  rendre() {
    const { $, C, U, parse, fill, etat: E } = APP;
    $("dette").textContent = APP.dette();
    const ob = APP.objectif();
    $("obj").hidden = !ob;
    if (ob) {
      $("objP").textContent = APP.cap(ob.phrase) + (/[.]$/.test(ob.phrase) ? "" : ".");
      $("objT").textContent = ob.lj ? U.objDates : U.objDates2; $("objT").hidden = !ob.dates.length;
      $("objL").innerHTML = ob.dates.map(d => `<li><button class="ligne" data-d="${APP.key(d)}" aria-haspopup="dialog"><span><b>${APP.cap(APP.F.J.format(d))}</b><small>${APP.hs(C.hij(d))}</small></span><span class="q">${APP.ICONES.droite}</span></button></li>`).join("");
    }
    const hy = C.hij(E.T0).y, b = { lj: 0, bid: 0, chaw: 0, arafa: 0, achoura: 0, dix: 0, ram: 0, tot: 0 };
    for (const [k, v] of Object.entries(E.S)) {
      if (v !== "j") continue; const d = parse(k); if (C.hij(d).y !== hy) continue;
      const ids = new Set(C.evs(d).map(x => x.id));
      if (ids.has("ram")) { b.ram++; continue; }
      b.tot++;
      if (ids.has("lundi") || ids.has("jeudi")) b.lj++;
      if (ids.has("bid")) b.bid++;
      if (ids.has("chaw")) b.chaw++;
      if (ids.has("arafa")) b.arafa++;
      if (ids.has("achoura") || ids.has("tasua")) b.achoura++;
      if (ids.has("dix") || ids.has("arafa")) b.dix++;
    }
    $("bilT").textContent = fill(U.bilan, { y: hy });
    const L = [[U.bRam, b.ram], [U.bLj, b.lj], [U.bBid, b.bid], [U.bChaw, Math.min(b.chaw, 6) + " / 6"], [U.bDix, b.dix + " / 9"], [U.bArafa, b.arafa ? U.oui : U.non], [U.bAchoura, b.achoura + " / 2"]];
    $("bil").innerHTML = L.map(([n, v]) => `<li><div class="ligne"><span>${n}</span><b class="num" dir="ltr">${v}</b></div></li>`).join("") + `<li class="tot"><div class="ligne"><span>${U.bTotal}</span><b class="num">${b.tot}</b></div></li>`;
  }
});
