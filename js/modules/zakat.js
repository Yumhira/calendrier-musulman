// Module « Zakat » : calcul sur l'argent, l'or et le commerce, et rappel à la date hégirienne choisie.
// Les montants ne sont jamais enregistrés. Seule la date (jour et mois hégiriens) l'est, dans « cm-zakat ».
APP.module({
  id: "zakat", titre: "tZakat", icone: "zakat", place: "outil", ordre: 64,
  css: `
.zk{display:grid;gap:36px 56px}
@media(min-width:1100px){.zk{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.zk h3{font-size:20px}
.zk label{display:block;margin-top:16px;font-size:16px}
.zk label .in,.zk label .sel{margin-top:6px}
.zk .aide{margin-top:8px}
.zk .segz{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px}
.zk .res{margin-top:26px;padding-top:20px;border-top:1px solid var(--trait)}
.zk .res b{display:block;font-size:clamp(28px,8vw,38px);font-weight:600;line-height:1.2;overflow-wrap:anywhere}
.zk .res p{margin:6px 0 0;color:var(--doux);font-size:16px}
.zk ul.pts{margin:10px 0 0;padding-inline-start:22px;font-size:16px;line-height:1.55}
.zk ul.pts li{margin:8px 0}
.zk .deux{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px}
.zk .acts{margin-top:16px}
.zk .proch{margin:16px 0 0;font-size:18px;font-weight:500}
`,
  html: () => `
<h2 class="titre-page" data-t="tZakat"></h2>
<div class="zk">
 <div>
  <h3 data-t="zkCalcul"></h3>
  <p class="aide" data-t="zkPrive"></p>
  <div class="seg segz" id="zkSeuil" role="group" data-ta="zkNissab"><button data-n="or" data-t="zkOr"></button><button data-n="argent" data-t="zkArgent"></button></div>
  <p class="aide" data-t="zkSeuilAide"></p>
  <label><span id="zkPrixT"></span><input class="in" id="zkPrix" type="text" inputmode="decimal" autocomplete="off"></label>
  ${["zkEspeces", "zkMetaux", "zkStock", "zkCreances", "zkDettes"].map(k => `<label><span data-t="${k}"></span><input class="in" id="${k}" type="text" inputmode="decimal" autocomplete="off"></label>`).join("")}
  <div class="res" id="zkRes" aria-live="polite"></div>
 </div>
 <div>
  <h3 data-t="zkDate"></h3>
  <p class="aide" data-t="zkDateAide"></p>
  <div class="deux"><label><span data-t="cvJour"></span><select class="sel" id="zkJ"></select></label><label><span data-t="cvMois"></span><select class="sel" id="zkM"></select></label></div>
  <p class="proch" id="zkProch" aria-live="polite"></p>
  <div class="acts"><button class="btn" id="zkOk" data-t="zkEnregistrer"></button><button class="btn g" id="zkIcs" data-t="zkAgenda"></button><button class="btn g" id="zkNon" data-t="zkRetirer"></button></div>
  <p class="aide" id="zkMsg" aria-live="polite"></p>
  <h3 style="margin-top:36px" data-t="zkRegles"></h3>
  <ul class="pts" id="zkPts"></ul>
 </div>
</div>`,

  init() {
    const { $, LS, etat: E } = APP;
    this.seuil = "or";
    // Prochaine échéance : { date, j (jours restants) }, ou null si aucune date n'est enregistrée.
    APP.zakat = (n = 1) => {
      const z = LS.get("zakat", null);
      if (!z || !(z.d >= 1 && z.d <= 30 && z.m >= 1 && z.m <= 12)) return null;
      const y = APP.C.hij(E.T0).y, L = [];
      // Le 30 d'un mois de 29 jours devient le 29.
      for (let i = 0; L.length < n && i < n + 2; i++) { const d = APP.C.jour(y + i, z.m, z.d) || APP.C.jour(y + i, z.m, 29); if (APP.days(E.T0, d) >= 0) L.push({ date: d, j: APP.days(E.T0, d) }); }
      return n === 1 ? L[0] : L;
    };
    $("zkSeuil").addEventListener("click", e => { const b = e.target.closest("button[data-n]"); if (!b) return; this.seuil = b.dataset.n; $("zkPrix").value = ""; this.calcul(); });
    for (const k of ["zkPrix", "zkEspeces", "zkMetaux", "zkStock", "zkCreances", "zkDettes"]) $(k).addEventListener("input", () => this.calcul());
    $("zkOk").onclick = () => { LS.set("zakat", { d: +$("zkJ").value, m: +$("zkM").value }); APP.proteger(); APP.tout(); $("zkMsg").textContent = APP.U.zkNote; };
    $("zkNon").onclick = () => { LS.set("zakat", null); APP.tout(); $("zkMsg").textContent = ""; };
    $("zkIcs").onclick = async () => {
      const U = APP.U, L = APP.zakat(5); if (!L) return;
      const r = await APP.enregistrer("zakat.ics", APP.CM.agendaPerso({ id: "zakat", titre: U.zkTitreAgenda, desc: U.zkDescAgenda, dates: L.map(x => x.date) }), "text/calendar");
      $("zkMsg").textContent = r === "fichier" ? U.zkIcsOk : U.exportKo;
    };
    $("zkJ").innerHTML = Array.from({ length: 30 }, (_, i) => `<option>${i + 1}</option>`).join("");
  },

  // « 1 250,50 », « 1250.5 » et les chiffres arabes sont acceptés ; vide vaut 0, illisible vaut NaN.
  lire(id) {
    let t = APP.$(id).value.replace(/[٠-٩]/g, c => c.charCodeAt(0) - 0x660).replace(/٫/g, ".").replace(/[\s\u00a0\u202f'’٬]/g, "");
    if (!t) return 0;
    // « 1,200 » et « 1.200 » sont des milliers, sauf pour le prix du gramme.
    if (id !== "zkPrix" && /^[1-9]\d{0,2}([.,])\d{3}(\1\d{3})*$/.test(t)) return +t.replace(/[.,]/g, "");
    const v = t.lastIndexOf(","), p = t.lastIndexOf(".");
    if (v >= 0 && p >= 0) t = v > p ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
    else if (v >= 0) t = t.replace(",", ".");
    return /^\d+(\.\d*)?$|^\.\d+$/.test(t) ? +t : NaN;
  },

  calcul() {
    const { $, U, T, fill } = APP, nb = x => new Intl.NumberFormat(T.locale, { maximumFractionDigits: 2 }).format(x);
    for (const b of $("zkSeuil").children) b.setAttribute("aria-pressed", String(b.dataset.n === this.seuil));
    $("zkPrixT").textContent = this.seuil === "or" ? U.zkPrixOr : U.zkPrixArgent;
    const prix = this.lire("zkPrix"), avoirs = ["zkEspeces", "zkMetaux", "zkStock", "zkCreances"].map(k => this.lire(k)), dettes = this.lire("zkDettes");
    const total = Math.max(0, avoirs.reduce((a, b) => a + b, 0) - dettes), nissab = prix * (this.seuil === "or" ? 85 : 595);
    let h;
    if ([prix, dettes, ...avoirs].some(isNaN)) h = `<p>${U.zkIllisible}</p>`;
    else if (!prix) h = `<p>${U.zkManque}</p>`;
    else {
      const detail = `<p>${fill(U.zkDetail, { t: nb(total), n: nb(nissab) })}</p>`;
      h = total >= nissab ? `<span>${U.zkADonner}</span><b class="num">${nb(Math.round(total * 2.5) / 100)}</b>${detail}<p>${U.zkSiAn}</p>` : `<span>${U.zkSous}</span>${detail}`;
    }
    $("zkRes").innerHTML = h;
  },

  rendre() {
    const { $, C, T, U, F, LS, esc, fill, cap, etat: E } = APP, z = LS.get("zakat", null), p = APP.zakat();
    const a = z && p ? z : C.hij(E.T0);
    $("zkM").innerHTML = T.mois.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("");
    $("zkJ").value = a.d; $("zkM").value = a.m;
    $("zkProch").textContent = p ? fill(p.j === 0 ? U.zkAuj : U.zkProchaine, { d: F.L.format(p.date), n: p.j }) : "";
    $("zkProch").hidden = $("zkIcs").hidden = $("zkNon").hidden = !p;
    $("zkPts").innerHTML = U.zkPoints.map(x => `<li>${esc(x)}</li>`).join("");
    this.calcul();
  }
});
