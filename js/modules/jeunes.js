// Module « Jeûnes » : jours de Ramadan à rattraper, bilan de l'année hégirienne, sauvegarde.
APP.module({
  id: "jeunes", titre: "tJeunes", icone: "jeunes", place: "principal", ordre: 30,
  css: `
.jg{display:grid;gap:24px}
@media(min-width:1100px){.jg{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.dette{--c:var(--violet);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 16px;align-items:center;padding:18px;border-radius:var(--r-carte);background:color-mix(in srgb,var(--violet) 10%,var(--surface))}
@media(max-width:400px){.dette{grid-template-columns:minmax(0,1fr)}}
.dette h3{font-size:17px;color:color-mix(in srgb,var(--violet) 80%,var(--encre))}
.dette p{grid-column:1/-1;margin:0;font-size:14px;color:var(--doux)}
.dette .nb{display:flex;align-items:center;gap:10px}
.dette strong{font:600 44px/1 var(--f-titre);color:var(--violet);min-width:1.4em;text-align:center}
.bil li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;min-height:46px;font-size:15px}
.bil li b{font:600 19px var(--f-titre);white-space:nowrap}
.bil li.tot b{color:var(--lapis);font-size:24px}
.sauv p{margin:0 0 12px;font-size:14px;color:var(--doux)}
.sauv label.btn{cursor:pointer}
.sauv input[type=file]{position:absolute;width:1px;height:1px;opacity:0}
.msg{font-size:14px;color:var(--emeraude);margin:10px 0 0;min-height:1.2em}
`,
  html: () => `
<h2 class="titre-page" data-t="mesJeunes"></h2>
<div class="jg">
 <div>
  <div class="dette">
   <h3 data-t="aRattraper"></h3>
   <div class="nb"><button class="ico" id="dMoins" data-ta="moins">−</button><strong class="num" id="dette" aria-live="polite">0</strong><button class="ico" id="dPlus" data-ta="plus">+</button></div>
   <p data-t="aRattraperAide"></p>
  </div>
  <div class="carte sauv bloc"><h3 data-t="sauvegarde"></h3><p data-t="sauvegardeAide"></p>
   <div class="acts"><button class="btn g s" id="exp" data-t="exporter"></button><label class="btn g s" for="imp"><span data-t="importer"></span><input type="file" id="imp" accept="application/json,.json"></label></div>
   <p class="msg" id="impMsg" aria-live="polite"></p>
  </div>
 </div>
 <div class="carte bil"><h3 id="bilT"></h3><ul class="lignes" id="bil"></ul></div>
</div>`,

  init() {
    const { $, LS, fill, etat: E } = APP;
    $("dMoins").onclick = () => { if (APP.dette() > 0) { E.dette0--; APP.enregistrerJeunes(); APP.tout(); } };
    $("dPlus").onclick = () => { E.dette0++; APP.enregistrerJeunes(); APP.tout(); };
    $("exp").onclick = async () => {
      const U = APP.U, r = await APP.enregistrer("mes-jeunes.json", JSON.stringify({ version: 1, jeunes: E.S, dette0: E.dette0 }, null, 1), "application/json");
      $("impMsg").textContent = r === "fichier" ? U.exportOk : r === "copie" ? U.exportCopie : U.exportKo;
    };
    $("imp").onchange = async e => {
      const f = e.target.files[0], U = APP.U; if (!f) return;
      try {
        const o = JSON.parse(await f.text()); if (!o || typeof o.jeunes !== "object") throw 0;
        let n = 0;
        for (const [k, v] of Object.entries(o.jeunes)) if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(k) && APP.ETATS[v]) { E.S[k] = v; n++; }
        if (typeof o.dette0 === "number") E.dette0 = o.dette0;
        APP.enregistrerJeunes(); $("impMsg").textContent = fill(U.importOk, { n }); APP.tout();
      } catch (x) { $("impMsg").textContent = U.importKo; }
      e.target.value = "";
    };
  },

  rendre() {
    const { $, C, U, parse, fill, etat: E } = APP;
    $("dette").textContent = APP.dette();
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
    $("bil").innerHTML = L.map(([n, v]) => `<li><span>${n}</span><b class="num" dir="ltr">${v}</b></li>`).join("") + `<li class="tot"><span>${U.bTotal}</span><b class="num">${b.tot}</b></li>`;
  }
});
