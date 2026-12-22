// Module « Plus » : les outils (modules placés en « outil ») et les réglages.
// Un nouveau module « outil » apparaît tout seul ici dans la liste des outils.
APP.module({
  id: "plus", titre: "tPlus", icone: "plus", place: "principal", ordre: 90,
  css: `
.pg{display:grid;gap:0 56px}
@media(min-width:1100px){.pg{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}}
.grp{padding:22px 0;border-bottom:1px solid var(--trait)}
.grp:last-child{border-bottom:0}
.grp h3{font-size:19px;margin-bottom:12px}
.grp p{margin:10px 0 0;font-size:15px;color:var(--doux)}
.sel,.in{width:100%;min-height:50px;border:2px solid var(--trait);border-radius:var(--r);background:var(--fond);padding:8px 14px;font-size:17px}
.outils .ligne .t{display:flex;align-items:center;gap:14px}
.outils .ligne svg{width:24px;height:24px}
.sw{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:14px;align-items:center;min-height:52px;cursor:pointer;font-size:17px}
.sw.nb{grid-template-columns:minmax(0,1fr) auto}
.sw input{appearance:none;-webkit-appearance:none;width:52px;height:32px;border-radius:16px;background:var(--trait);position:relative;margin:0;cursor:pointer;transition:background .2s}
.sw input::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:inset-inline-start .2s}
.sw input:checked{background:var(--encre)}
.sw input:checked::after{inset-inline-start:23px}
.seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:4px;border-radius:26px;background:var(--voile);gap:4px}
.seg button{min-height:46px;border:0;border-radius:23px;background:none;font-size:15px;font-weight:500;color:var(--doux);padding:0 4px}
.seg button[aria-pressed=true]{background:var(--fond);color:var(--encre);box-shadow:0 1px 2px rgba(0,0,0,.12)}
.abo{display:grid;gap:8px;margin-top:12px}
.abo .btn{min-height:48px}
.url{display:flex;gap:8px;margin-top:8px}
.url input{flex:1;font-size:14px;direction:ltr}
#v-plus a:not(.btn){color:var(--accent)}
.lien{display:inline-flex;align-items:center;min-height:44px;font-weight:500}
.auteur{color:var(--encre)!important;font-weight:500}
`,
  html: () => `
<h2 class="titre-page" data-t="tPlus"></h2>
<div class="outils"><ul class="lignes" id="outils"></ul></div>
<div class="pg section">
 <div>
  <div class="grp"><h3><label for="lang" data-t="langue"></label></h3><select class="sel" id="lang"></select></div>
  <div class="grp"><h3><label for="src" data-t="annonces"></label></h3><select class="sel" id="src"></select><p data-t="annoncesAide"></p><p id="srcInfo"></p>
   <a class="lien" href="https://github.com/Yumhira/calendrier-musulman/issues/new?template=annonce.yml" target="_blank" rel="noopener" data-t="signaler"></a></div>
  <div class="grp"><h3 data-t="decalage"></h3><div class="seg" id="adj" role="group"><button data-a="-1" data-t="avant"></button><button data-a="0" data-t="calcul"></button><button data-a="1" data-t="apres"></button></div><p data-t="decalageAide"></p></div>
  <div class="grp"><h3 data-t="afficher"></h3><div id="cats"></div></div>
 </div>
 <div>
  <div id="agendaBloc">
   <div class="grp"><h3 data-t="agenda"></h3><p style="margin-top:0" data-t="agendaAide"></p>
    <label class="sw nb"><span data-t="rappel"></span><input type="checkbox" id="alm"></label>
    <div class="abo"><a class="btn" id="aboGoogle" href="#" target="_blank" rel="noopener"><span data-t="abonnerGoogle"></span></a></div>
    <p data-t="aboAide"></p><p style="margin-top:14px" data-t="ouCopie"></p>
    <div class="url"><input class="in" id="abo" readonly aria-label="URL"><button class="btn g" id="aboCp" data-t="copier"></button></div>
   </div>
  </div>
  <div>
   <div class="grp"><h3 data-t="apropos"></h3><p class="auteur" style="margin-top:0" data-t="auteur"></p>
    <p><span data-t="aproposT"></span> <a href="https://github.com/Yumhira/calendrier-musulman" dir="ltr">github.com/Yumhira/calendrier-musulman</a></p></div>
  </div>
 </div>
</div>`,

  init() {
    const { $, LS, etat: E } = APP;
    const changer = () => { APP.preparer(); this.etat(); APP.tout(); };
    $("outils").addEventListener("click", e => { const b = e.target.closest("[data-go2]"); if (b) APP.va(b.dataset.go2); });
    $("lang").onchange = e => { E.lang = e.target.value; LS.set("lang", E.lang); APP.preparer(); APP.textes(); this.etat(); APP.tout(); };
    $("src").onchange = e => { E.src = e.target.value; LS.set("src", E.src); changer(); };
    $("adj").addEventListener("click", e => { const b = e.target.closest("button[data-a]"); if (!b) return; E.adj = +b.dataset.a; LS.set("adj", E.adj); changer(); });
    $("cats").addEventListener("change", e => { const k = e.target.dataset.k; if (!k) return; E.on[k] = e.target.checked ? 1 : 0; LS.set("on", E.on); APP.tout(); });
    $("alm").checked = LS.get("alm", true);
    $("alm").onchange = e => { LS.set("alm", e.target.checked); this.abonnement(); };
    $("aboCp").onclick = async () => {
      const U = APP.U;
      try { await navigator.clipboard.writeText($("abo").value); $("aboCp").textContent = U.copiee; } catch (e) { $("abo").select(); $("aboCp").textContent = U.selection; }
      setTimeout(() => { $("aboCp").textContent = U.copier; }, 2000);
    };
  },

  textes() {
    const { $, U, T, esc, etat: E } = APP;
    $("lang").innerHTML = Object.entries(CM.LANGUES).map(([k, L]) => `<option value="${k}">${L.nom}</option>`).join(""); $("lang").value = E.lang;
    $("src").innerHTML = Object.keys(CM_AJUSTEMENTS).map(k => `<option value="${k}">${esc(T.sources[k])}</option>`).join(""); $("src").value = E.src;
    $("cats").innerHTML = CM.CATS.map(k => `<label class="sw"><i class="trait ${k === "int" ? "h" : ""}" style="--c:var(--c-${k})"></i><span>${T.cats[k]}</span><input type="checkbox" data-k="${k}"${E.on[k] ? " checked" : ""}></label>`).join("");
    const O = APP.modules.filter(m => m.place === "outil");
    $("outils").innerHTML = O.map(m => `<li><button class="ligne" data-go2="${m.id}"><span class="t">${APP.ICONES[m.icone] || ""}<b>${U[m.titre]}</b></span><span class="q">${APP.ICONES.droite}</span></button></li>`).join("");
    this.etat();
  },

  etat() {
    const { $, U, T, F, fill, parse, etat: E } = APP;
    for (const b of $("adj").children) b.setAttribute("aria-pressed", String(+b.dataset.a === E.adj));
    const A = CM_AJUSTEMENTS[E.src] || [];
    $("srcInfo").textContent = E.src === "calcul" ? "" : A.length
      ? fill(U.nbAnnonces, { n: A.length, m: (() => { const x = A[A.length - 1], [yy, mm] = x.mois.split("-").map(Number); return T.mois[mm - 1] + " " + yy + ", " + F.L.format(parse(x.debut)); })() })
      : U.aucuneAnnonce;
    this.abonnement();
  },

  // Lien d'abonnement : Google Agenda passe par sa propre page d'ajout (depuis un ordinateur) ;
  // les autres agendas utilisent l'adresse copiée.
  abonnement() {
    const { $, etat: E } = APP;
    const url = APP.base + "ics/" + E.src + (E.lang === "fr" ? "" : "-" + E.lang) + ($("alm").checked ? "-rappels" : "") + ".ics", webcal = url.replace(/^https?:/, "webcal:");
    $("abo").value = url;
    $("aboGoogle").href = "https://calendar.google.com/calendar/r?cid=" + encodeURIComponent(webcal);
  },

  ouvrir() { this.etat(); }
});
