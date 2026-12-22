// Module « Accueil » : le ciel du jour (Lune, date hégirienne, mois lunaire gradué),
// le prochain grand rendez-vous, puis le mois. Un clic sur un jour ou un événement ouvre la fiche du jour.
APP.module({
  id: "jour", titre: "tAccueil", icone: "jour", place: "principal", ordre: 10,
  css: `
/* Ciel : le seul aplat fort de l'application */
.ciel{position:relative;margin:4px -16px 0;padding:22px 20px 18px;background:var(--nuit);color:var(--sur-nuit);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 16px;overflow:hidden}
@media(min-width:600px){.ciel{margin:4px 0 0;border-radius:24px;padding:28px 28px 22px}}
.ciel .gd{margin:0;font-size:15px;color:var(--sur-nuit-doux)}
.ciel .hj{margin:6px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px}
.ciel .n{font-size:clamp(76px,22vw,112px);font-weight:600;line-height:.9;letter-spacing:-.03em}
.ciel .mo{font-size:clamp(21px,5.5vw,28px);font-weight:500;line-height:1.2}
.ciel .mo .y{color:var(--sur-nuit-doux)}
.ciel .ar{margin:6px 0 0;font-size:18px;color:var(--sur-nuit-doux);text-align:start}
:root[dir=ltr] .ciel .ar{text-align:left}
.ciel .auj{margin:14px 0 0;font-size:17px}
.ciel .auj b{font-weight:600;color:var(--lune)}
.ciel .dem,.ciel .ramp{margin:8px 0 0;font-size:16px;color:var(--sur-nuit-doux)}
.ciel .dem b,.ciel .ramp b{color:var(--sur-nuit);font-weight:500}
.ciel .gestes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
@media(max-width:599px){.ciel{padding-block:16px 14px}.ciel .n{font-size:clamp(68px,19vw,84px)}.ciel .gestes,.ciel .gestes .choix{gap:8px}.ciel .gestes button{padding-inline:15px;font-size:15px}.ciel .grad{margin-top:16px}}
.ciel .choix button{background:none;border-color:color-mix(in srgb,var(--sur-nuit) 40%,transparent);color:var(--sur-nuit)}
.ciel .choix button[aria-pressed=true]{background:var(--lune);border-color:var(--lune);color:var(--nuit)}
.ciel .ouvrir{background:var(--sur-nuit);color:var(--nuit)}
.ciel .lune{width:clamp(84px,24vw,140px);aspect-ratio:1;grid-column:2;align-self:start}
.ciel .infos{grid-column:1/-1}
.ciel .lune svg{width:100%;height:100%;display:block}
.grad{grid-column:1/-1;margin-top:22px}
.grad .rang{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:3px;align-items:end;height:34px}
.grad button{border:0;padding:0;height:18px;border-radius:2px;background:color-mix(in srgb,var(--sur-nuit) 28%,transparent)}
.grad button.k{background:var(--c);height:26px}
.grad button.x{background:repeating-linear-gradient(-45deg,var(--sur-nuit-doux) 0 2px,transparent 2px 4px);height:26px}
.grad button.f{background:var(--sur-nuit);height:26px}
.grad button.td{height:34px;background:var(--lune)}
.grad .ax{display:flex;justify-content:space-between;font-size:13px;color:var(--sur-nuit-doux);margin-top:8px}
.grad{--c-ram:#8E9CFF;--c-fete:#FF7D99;--c-sun:#4FD1AE;--c-nuit:#F2C14E;--c-int:#C29BF0;--c-heb:#9EA3BE}
/* Prochain rendez-vous */
.bientot{margin-top:8px}
.bientot .ligne b{font-size:19px;font-weight:600}
.bientot .ligne b i{font-style:normal;color:var(--c)}
.bientot .q svg{width:20px;height:20px}
.conf{color:var(--doux)}
/* Mois et colonne */
.acc{margin-top:28px;display:grid;gap:36px}
@media(min-width:1100px){.acc{grid-template-columns:minmax(0,1fr) 300px;align-items:start}}
.mh{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.mh h2{font-size:clamp(24px,3.6vw,30px)}
.mh p{margin:2px 0 0;color:var(--doux);font-size:15px}
.nav{margin-inline-start:auto;display:flex;gap:8px}
.nav button{min-width:48px;height:48px;border-radius:24px;border:0;background:var(--voile);font-size:16px;font-weight:500;padding:0 14px}
.nav svg{width:20px;height:20px;vertical-align:-4px}
.notes{margin:0 0 12px;color:var(--doux);font-size:15px}
.notes b{color:var(--encre);font-weight:500}
.dows,.mos{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.dow{font-size:13px;color:var(--doux);text-align:center;padding-bottom:8px;white-space:nowrap;overflow:hidden}
.c{position:relative;height:84px;border:0;border-top:1px solid var(--trait);background:none;padding:8px 2px 0;text-align:center;color:var(--encre);display:flex;flex-direction:column;align-items:center;gap:1px}
.c:hover{background:var(--voile)}
.c .g{font-size:18px;font-weight:500;line-height:1;width:34px;height:34px;display:grid;place-items:center;border-radius:17px;position:relative}
.c .hd{font-size:12px;color:var(--doux);line-height:1;white-space:nowrap}
.c .hd.m1{color:var(--encre);font-weight:600}
.c .hd .mn{display:none}
.c.t .g{background:var(--encre);color:var(--fond);font-weight:600}
.c.o .g,.c.o .hd{opacity:.35}
.c .ok{position:absolute;top:5px;inset-inline-start:calc(50% + 9px);width:16px;height:16px;border-radius:8px;background:var(--c-sun);color:#fff;display:grid;place-items:center;box-shadow:0 0 0 2px var(--fond)}
.c .ok svg{width:10px;height:10px}
.c .ok.m{background:var(--c-int)}
.c .lj{position:absolute;bottom:6px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:3px;background:var(--c-heb)}
.c .b{position:absolute;left:0;right:0;bottom:5px;height:16px;background:var(--c)}
.c .b.s{margin-inline-start:4px;border-start-start-radius:4px;border-end-start-radius:4px}
.c .b.e{margin-inline-end:4px;border-start-end-radius:4px;border-end-end-radius:4px}
.c .b.x{background:repeating-linear-gradient(-45deg,var(--c-int) 0 2px,transparent 2px 5px)}
.c .b2{position:absolute;left:4px;right:4px;bottom:23px;height:3px;border-radius:2px;background:var(--c2)}
/* Nom de l'événement sur la barre, aussi sur téléphone (en petit) */
.c .lab{position:absolute;z-index:2;bottom:5px;inset-inline-start:4px;width:calc(var(--run) * 100% - 8px);height:16px;line-height:16px;padding:0 4px;font-size:12px;font-weight:500;color:var(--sur-ev);white-space:nowrap;overflow:hidden;text-align:start;pointer-events:none}
.c .lab.nuit{color:#2A1A00}
.c .lab.lbj{display:none}
@media(max-width:639px){.c .lab.w{visibility:hidden}}
.c.o .b,.c.o .b2,.c.o .lj{opacity:.35}
@media(min-width:640px){
 .c{height:104px;padding-top:10px;align-items:flex-start;padding-inline:8px;text-align:start}
 .c .g{width:36px;height:36px;font-size:19px}
 .c .hd{position:absolute;top:14px;inset-inline-end:10px;font-size:13px}
 .c .ok{top:6px;inset-inline-start:36px}
 .c .lj{left:auto;inset-inline-start:12px;bottom:40px;margin:0}
 .c .b{height:26px;bottom:8px}
 .c .b2{bottom:38px;height:5px}
 .c .lab{bottom:8px;height:26px;line-height:26px;padding:0 8px;font-size:13px}
 .c .lab.w{white-space:normal;line-height:1.1;display:flex;align-items:center}
 .c .lab.lbj{display:block;color:var(--doux);bottom:34px;height:20px;line-height:20px;inset-inline-start:22px;padding:0;font-size:12px;width:calc(100% - 26px)}
}
/* Téléphone : le nom du mois et les flèches sur la même ligne */
@media(max-width:599px){.acc{margin-top:18px}.mh{gap:8px;flex-wrap:nowrap;align-items:flex-start}.mh>div:first-child{flex:1 1 0}.nav{gap:6px}.nav button{padding:0}.nav #tod span{display:none}}
@media(max-width:379px){.mh h2{font-size:20px}}
@media(min-width:600px){.nav #tod svg{display:none}}
.nav #tod.ici{opacity:.4}
.leg{display:flex;flex-wrap:wrap;gap:10px 20px;margin-top:16px;font-size:14px;color:var(--doux)}
.leg span{display:inline-flex;align-items:center;gap:8px}
.leg .pt{width:7px;height:7px;border-radius:4px;background:var(--c-heb)}
.cote h3{font-size:20px;margin-bottom:4px}
.cote .section:first-child{margin-top:0}
.cote .ligne .t{display:flex;align-items:center;gap:12px}
.cote .ligne .t>span{min-width:0}
/* Fiche du jour */
.fiche{border:0;padding:0;background:var(--fond);color:var(--encre);width:100%;max-width:620px;max-height:min(90vh,920px);border-radius:24px;box-shadow:0 24px 64px rgba(16,18,37,.4);overflow:hidden}
.fiche[open]{display:flex;flex-direction:column}
.fiche::backdrop{background:rgba(16,18,37,.55)}
@media(max-width:639px){.fiche{margin:auto 0 0;max-width:none;max-height:94vh;border-radius:24px 24px 0 0}}
.fiche .fh{background:var(--nuit);color:var(--sur-nuit);padding:14px 16px 20px}
.fiche .barre{display:flex;align-items:center;gap:8px}
.fiche .barre .ico{background:color-mix(in srgb,var(--sur-nuit) 14%,transparent);color:var(--sur-nuit)}
.fiche .barre .x{margin-inline-start:auto}
.fiche .tete{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:center;margin-top:14px}
.fiche .tete .gd{font-size:15px;color:var(--sur-nuit-doux)}
.fiche .tete .hj{font-size:24px;font-weight:600;line-height:1.2}
.fiche .tete .hj .n{font-size:56px;display:block;line-height:1}
.fiche .tete .ar{font-size:16px;color:var(--sur-nuit-doux);text-align:start}
:root[dir=ltr] .fiche .tete .ar{text-align:left}
.fiche .tete .lune{width:76px;aspect-ratio:1;grid-row:1/span 3;grid-column:2}
.fiche .tete .lune svg{width:100%;height:100%;display:block}
.fiche .fb{overflow-y:auto;padding:4px 20px calc(28px + var(--sb));overscroll-behavior:contain}
.fiche .suivi p{margin:0;color:var(--doux);font-size:16px}
.fiche .acts{margin-top:28px}
.ev{--c:var(--c-ram);margin-top:30px}
.ev h3{font-size:22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.ev h3::before{content:"";width:6px;align-self:stretch;min-height:22px;border-radius:3px;background:var(--c)}
.ev h3 em{font-style:normal;font-size:13px;font-weight:500;color:var(--doux);border:1px solid var(--trait);border-radius:12px;padding:1px 10px}
.ev>p{margin:8px 0 0;font-size:17px;line-height:1.6;color:var(--doux)}
.ev h4{margin:18px 0 4px;font-size:17px;font-weight:600}
.ev h5{margin:16px 0 2px;font-size:15px;font-weight:600;color:var(--doux)}
.faire{margin:0;padding-inline-start:22px;font-size:17px;line-height:1.55}
.faire li{margin:6px 0;padding-inline-start:4px}
.faire li::marker{color:var(--c)}
.ev.n>p{margin:0}
/* Mouvement */
.ciel.entree .lune{animation:lever 1s var(--sortie) both}
@keyframes lever{from{opacity:0;transform:translateY(18px) rotate(-12deg)}}
.ciel.entree .hj,.ciel.entree .gd{animation:apparait .5s var(--sortie) both}
.ciel.entree .hj{animation-delay:.06s}
.ciel.entree .grad button{transform-origin:bottom;animation:pousse .5s var(--sortie) both;animation-delay:calc(.25s + var(--i) * 16ms)}
@keyframes pousse{from{transform:scaleY(0)}}
.c{transition:background-color .15s}
.mos.suiv,.mos.prec{animation:glisse .26s var(--sortie)}
.mos.suiv{--sx:1}.mos.prec{--sx:-1}
:root[dir=rtl] .mos.suiv{--sx:-1}:root[dir=rtl] .mos.prec{--sx:1}
@keyframes glisse{from{opacity:0;transform:translateX(calc(var(--sx) * 28px))}}
.mos.suiv .b,.mos.prec .b{transform-origin:left;animation:etire .4s .08s var(--sortie) both}
:root[dir=rtl] .mos.suiv .b,:root[dir=rtl] .mos.prec .b{transform-origin:right}
@keyframes etire{from{transform:scaleX(0)}}
.fiche[open]{animation:fiche-in .3s var(--sortie)}
.fiche[open]::backdrop{animation:voile .3s ease-out}
@keyframes fiche-in{from{opacity:0;transform:translateY(24px) scale(.98)}}
@media(max-width:639px){.fiche[open]{animation-name:fiche-bas}@keyframes fiche-bas{from{transform:translateY(100%)}}}
@keyframes voile{from{opacity:0}}
.fiche .suiv,.fiche .prec{animation:glisse .24s var(--sortie)}
.fiche .suiv{--sx:1}.fiche .prec{--sx:-1}
:root[dir=rtl] .fiche .suiv{--sx:-1}:root[dir=rtl] .fiche .prec{--sx:1}
.ev .conf{margin:8px 0 0;font-size:15px}
/* Premier lancement */
.bv .fb{padding:8px 20px calc(24px + var(--sb))}
.bv .fh h2{font-size:26px;margin-top:14px}
.bv .fh p{margin:8px 0 0;color:var(--sur-nuit-doux);font-size:16px;line-height:1.5}
.bv .fh .marque-bv svg{width:40px;height:40px;display:block}
.bv .pas{display:flex;align-items:center;gap:12px;margin-top:22px}
.bv .pas .n{color:var(--doux);font-size:14px;margin-inline-end:auto}
.bv .choix{margin-top:18px}
.bv .lignes button[aria-pressed=true] b{color:var(--accent)}
.bv .lignes .q svg{width:20px;height:20px}
`,
  html: () => `
<section class="ciel" id="ciel" aria-labelledby="cN">
 <div>
  <p class="gd" id="cGd"></p>
  <p class="hj"><span class="n num" id="cN"></span><span class="mo" id="cMo"></span></p>
  <p class="ar" id="cAr"></p>
 </div>
 <div class="lune" id="lune"></div>
 <div class="infos">
  <p class="auj" id="cAuj"></p>
  <p class="auj" id="cSoir" hidden></p>
  <p class="dem" id="cDem" hidden></p>
  <p class="ramp" id="cRam" hidden></p>
  <div class="gestes"><div id="cNoter" role="group"></div><button class="btn ouvrir" id="ajd" data-t="voirJour"></button></div>
 </div>
 <div class="grad" id="bande"><div class="rang" id="strip"></div><div class="ax"><span id="sa"></span><span id="sb"></span></div></div>
</section>
<ul class="lignes bientot" id="bientot"></ul>
<div class="acc">
 <div>
  <div class="mh"><div><h2 id="mt" aria-live="polite"></h2><p id="hs"></p></div>
   <div class="nav"><button id="prev" data-ta="moisPrec">${APP.ICONES.gauche}</button><button id="tod" data-ta="aujourdhui">${APP.ICONES.cible}<span data-t="aujourdhui"></span></button><button id="nextM" data-ta="moisSuiv">${APP.ICONES.droite}</button></div>
  </div>
  <p class="notes" id="notes"></p>
  <div class="dows" id="dows" aria-hidden="true"></div>
  <div class="mos" id="grid"></div>
  <div class="leg" id="leg"></div>
  <button class="btn g" id="allerDate" style="margin-top:18px">${APP.ICONES.dates}<span data-t="allerDate"></span></button>
 </div>
 <aside class="cote">
  <div class="section"><h3 data-t="ceMois"></h3><ul class="lignes" id="mlist"></ul></div>
  <div class="section"><h3 data-t="prochains"></h3><ul class="lignes" id="prochains"></ul>
   <button class="btn g" id="toutVoir" data-t="toutVoir" style="margin-top:12px"></button></div>
 </aside>
</div>
<dialog class="fiche" id="fiche" aria-labelledby="ficheT">
 <div class="fh">
  <div class="barre">
   <button class="ico" id="jPrec" data-ta="jourPrec">${APP.ICONES.gauche}</button>
   <button class="ico" id="jSuiv" data-ta="jourSuiv">${APP.ICONES.droite}</button>
   <button class="ico x" id="ficheX" data-ta="fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  </div>
  <div class="tete" id="tete"></div>
 </div>
 <div class="fb">
  <div class="section suivi"><h3 data-t="monJeune"></h3><div id="suiviIn"></div></div>
  <div id="evs"></div>
  <div class="acts"><button class="btn g" id="share">${APP.ICONES.partager}<span data-t="partager"></span></button></div>
 </div>
</dialog>
<dialog class="fiche bv" id="bienvenue" aria-labelledby="bvT">
 <div class="fh"><div class="marque-bv">${APP.ICONES.hilal}</div><h2 id="bvT"></h2><p id="bvA"></p></div>
 <div class="fb"><div id="bvIn"></div>
  <div class="pas"><span class="n" id="bvN"></span><button class="btn g" id="bvPasser" data-t="passer"></button><button class="btn" id="bvSuiv"></button></div></div>
</dialog>`,

  init() {
    const { $, parse, key, add, etat: E } = APP;
    const fiche = $("fiche");
    APP.ouvrirJour = (d, sens) => {
      E.sel = d;
      if (d.getMonth() !== E.view.getMonth() || d.getFullYear() !== E.view.getFullYear()) E.view = new Date(d.getFullYear(), d.getMonth(), 1, 12);
      APP.tout(); this.fiche();
      if (sens && fiche.open) for (const id of ["tete", "evs", "suiviIn"]) APP.rejouer($(id), sens > 0 ? "suiv" : "prec");
      if (!fiche.open) { try { fiche.showModal(); } catch (e) { fiche.setAttribute("open", ""); } }
      fiche.querySelector(".fb").scrollTop = 0;
      try { history.replaceState(null, "", "#d-" + key(d)); } catch (e) {}
    };
    const fermer = () => { if (fiche.open) fiche.close(); };
    fiche.addEventListener("close", () => { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} });
    fiche.addEventListener("click", e => { if (e.target === fiche) fermer(); });
    $("ficheX").onclick = fermer;
    $("jPrec").onclick = () => APP.ouvrirJour(add(E.sel, -1), -1);
    $("jSuiv").onclick = () => APP.ouvrirJour(add(E.sel, 1), 1);

    const ouvrirDe = e => { const b = e.target.closest("[data-d]"); if (b) APP.ouvrirJour(parse(b.dataset.d)); };
    for (const id of ["grid", "mlist", "prochains", "strip"]) $(id).addEventListener("click", ouvrirDe);
    $("bientot").addEventListener("click", e => { const b = e.target.closest("[data-d],[data-go2]"); if (!b) return; if (b.dataset.go2) APP.va(b.dataset.go2); else APP.ouvrirJour(parse(b.dataset.d)); });
    $("ajd").onclick = () => APP.ouvrirJour(new Date(E.T0));
    $("allerDate").onclick = () => APP.va("dates");
    $("toutVoir").onclick = () => APP.va("avenir");

    const moisDe = n => { E.view = new Date(E.view.getFullYear(), E.view.getMonth() + n, 1, 12); this.mois(); APP.rejouer($("grid"), n > 0 ? "suiv" : "prec"); };
    $("prev").onclick = () => moisDe(-1);
    $("nextM").onclick = () => moisDe(1);
    $("tod").onclick = () => { const avant = E.view; E.view = new Date(E.T0.getFullYear(), E.T0.getMonth(), 1, 12); this.mois(); if (avant - E.view) APP.rejouer($("grid"), avant < E.view ? "suiv" : "prec"); };
    document.addEventListener("keydown", e => {
      if (APP.vue !== "jour" || e.target.closest("input,select,textarea")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const avant = (e.key === "ArrowLeft") !== (APP.T.dir === "rtl");
      $(fiche.open ? (avant ? "jPrec" : "jSuiv") : (avant ? "prev" : "nextM")).click();
    });

    $("suiviIn").addEventListener("click", e => { const b = e.target.closest("button[data-s]"); if (b) APP.noter(E.sel, b.dataset.s); });
    $("cNoter").addEventListener("click", e => { const b = e.target.closest("button[data-s]"); if (b) APP.noter(E.T0, b.dataset.s); });
    APP.glisser($("grid"), n => moisDe(n));
    APP.glisser(fiche, n => APP.ouvrirJour(add(E.sel, n), n));
    this.bienvenue();
    $("share").onclick = async () => {
      const U = APP.U, Ev = APP.C.evs(E.sel, E.on).filter(x => !x.minor || x.cat === "heb"), h = APP.C.hij(E.sel);
      const url = APP.base + "#d-" + key(E.sel);
      const texte = (Ev.length ? Ev.map(x => x.t).join(", ") + "\n" : "") + APP.cap(APP.F.L.format(E.sel)) + " (" + APP.hs(h) + ")";
      if (navigator.share && APP.hebergee) { try { await navigator.share({ title: U.titre, text: texte, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(texte + "\n" + url); APP.toast(U.copie); } catch (e) { APP.toast(url); }
    };

    // Ouverture de l'appli : la Lune se lève, la graduation du mois pousse. Une seule fois.
    $("ciel").classList.add("entree");
    setTimeout(() => $("ciel").classList.remove("entree"), 1600);
    new ResizeObserver(() => APP.ajuster($("grid"))).observe($("grid"));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => APP.ajuster($("grid")));
  },

  // Premier lancement : langue, annonce suivie, agenda. Montré une fois, aux nouveaux venus.
  bienvenue() {
    const { $, LS, etat: E } = APP, dlg = $("bienvenue");
    let pas = 1;
    const fin = () => { LS.set("accueil", 1); if (dlg.open) dlg.close(); };
    const montrer = () => {
      const U = APP.U, T = APP.T;
      $("bvT").textContent = U["bvT" + pas]; $("bvA").textContent = U["bvA" + pas];
      $("bvN").textContent = APP.fill(U.etape, { n: pas });
      $("bvSuiv").textContent = pas < 3 ? U.suivant : U.commencer;
      $("bvPasser").hidden = pas === 3;
      const ok = APP.ICONES.check.replace('viewBox', 'width="18" height="18" viewBox');
      if (pas === 1) $("bvIn").innerHTML = `<div class="choix">${Object.entries(CM.LANGUES).map(([k, L]) => `<button data-lang="${k}" lang="${k}" aria-pressed="${E.lang === k}">${E.lang === k ? ok : ""}${L.nom}</button>`).join("")}</div>`;
      if (pas === 2) $("bvIn").innerHTML = `<ul class="lignes">${Object.keys(CM_AJUSTEMENTS).map(k => `<li><button class="ligne" data-src="${k}" aria-pressed="${E.src === k}"><span><b>${APP.esc(T.sources[k])}</b></span><span class="q">${E.src === k ? ok : ""}</span></button></li>`).join("")}</ul>`;
      if (pas === 3) $("bvIn").innerHTML = `<div class="choix"><button id="bvAgenda">${U.bvAgenda}</button></div>`;
    };
    APP.bienvenue = () => { pas = 1; APP.textes(); montrer(); try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); } };
    dlg.addEventListener("close", () => LS.set("accueil", 1));
    $("bvPasser").onclick = fin;
    $("bvSuiv").onclick = () => { if (pas < 3) { pas++; montrer(); } else fin(); };
    $("bvIn").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.lang) { E.lang = b.dataset.lang; LS.set("lang", E.lang); APP.preparer(); APP.textes(); APP.tout(); montrer(); }
      else if (b.dataset.src) { E.src = b.dataset.src; LS.set("src", E.src); APP.preparer(); APP.textes(); APP.tout(); montrer(); }
      else if (b.id === "bvAgenda") { fin(); APP.va("plus"); setTimeout(() => $("agendaBloc").scrollIntoView({ block: "start" }), 50); }
    });
    // Nouveau venu : rien d'enregistré sur cet appareil.
    APP.nouveau = !LS.get("accueil", 0) && LS.get("lang", null) === null && LS.get("src", null) === null && !Object.keys(E.S).length;
  },

  textes() {
    const { $, U } = APP;
    $("dows").innerHTML = U.dows.map(x => `<div class="dow">${x}</div>`).join("");
    $("leg").innerHTML = [["ram", U.legRam], ["fete", U.legFete], ["sun", U.legSun], ["int", U.legInt, "h"], ["nuit", U.legNuit]]
      .map(([k, n, c]) => `<span><i class="trait ${c || ""}" style="--c:var(--c-${k})"></i>${n}</span>`).join("") +
      `<span><i class="pt"></i>${U.legLj}</span>`;
    $("bande").setAttribute("aria-label", U.frise);
  },

  rendre() {
    this.ciel(); this.mois();
    if (APP.$("fiche").open) this.fiche();
  },

  // Le ciel du jour, le mois lunaire gradué et le prochain rendez-vous
  ciel() {
    const { $, C, T, U, F, esc, key, add, days, fill, etat: E } = APP, T0 = E.T0, h = C.hij(T0);
    $("cGd").textContent = APP.cap(F.L.format(T0));
    $("cN").textContent = h.d;
    $("cMo").innerHTML = `<span style="white-space:nowrap">${T.mois[h.m - 1]}</span> <span class="y num">${h.y}</span>`;
    $("cAr").textContent = E.lang === "ar" ? "" : h.d + " " + CM.LANGUES.ar.mois[h.m - 1] + " " + h.y;
    $("cAr").hidden = E.lang === "ar";
    // En Ramadan, la grande date dit déjà « Ramadan » : on n'affiche que le reste.
    const Ev = C.evs(T0, E.on).filter(x => !x.soir && !(h.m === 9 && x.cat === "ram"));
    $("cAuj").innerHTML = Ev.length ? `${U.aujourdhui} : <b>${Ev.map(x => x.t).join(", ")}</b>` : "";
    $("cAuj").hidden = !Ev.length;
    // Nuit impaire : elle commence ce soir. Entre minuit et 5 h, c'est encore celle de la veille au soir.
    const nuit = new Date().getHours() < 5;
    const So = C.evs(nuit ? add(T0, -1) : T0, E.on).find(x => x.soir);
    $("cSoir").innerHTML = So ? fill(nuit ? U.cetteNuit : U.ceSoir, { e: `<b>${fill(T.ev.nuit[2], { n: So.n })}</b>` }) : "";
    $("cSoir").hidden = !So;
    $("lune").innerHTML = APP.lune(h);
    // Rappel du lendemain (jeûne, fête, nuit du doute), sauf la suite du Ramadan
    const Dm = C.evs(add(T0, 1), E.on).filter(x => x.id !== "jum" && !(h.m === 9 && x.cat === "ram") && (x.jeune || !x.minor || x.rappel));
    $("cDem").innerHTML = Dm.length ? fill(U.demainJ, { e: `<b>${Dm.map(x => x.t).join(", ")}</b>` }) : "";
    $("cDem").hidden = !Dm.length;
    // Noter le jeûne du jour en un geste
    const peut = APP.peutNoter(T0);
    $("cNoter").innerHTML = peut ? APP.boutonsJeune(T0, true) : "";
    $("cNoter").hidden = !peut;
    $("cNoter").setAttribute("aria-label", U.noterAria);

    const d1 = add(T0, -(h.d - 1)); let n = 0; while (n < 30) { const x = C.hij(add(d1, n)); if (x.m !== h.m) break; n++; }
    // Mode Ramadan : où en sont les dix dernières nuits, et les jeûnes notés
    let r = "";
    if (h.m === 9) {
      const dix = h.d < 20 ? fill(U.ramDix, { n: 20 - h.d }) : h.d === 20 ? U.ramDix1 : n - h.d > 0 ? fill(U.ramDixR, { n: n - h.d }) : "";
      let j = 0; for (let i = 0; i < h.d; i++) if (E.S[key(add(d1, i))] === "j") j++;
      r = (dix ? dix + "<br>" : "") + fill(U.ramNotes, { j: `<b>${j}</b>`, d: h.d });
    }
    // Chawwal : où en sont les six jours (à partir du 2, le 1er étant l'Aïd)
    if (h.m === 10 && h.d >= 2 && E.on.sun) {
      let j = 0; for (let i = 1; i < h.d; i++) if (E.S[key(add(d1, i))] === "j") j++;
      const reste = n - h.d + (E.S[key(T0)] === "j" ? 0 : 1);
      r = j >= 6 ? U.chawFait : reste > 0 ? fill(U.chawNotes, { j: `<b>${j}</b>`, r: reste }) : "";
    }
    $("cRam").innerHTML = r; $("cRam").hidden = !r;
    let s = "";
    for (let i = 0; i < n; i++) {
      const dt = add(d1, i), E2 = C.evs(dt, E.on), cat = APP.categorie(E2);
      const lab = (i + 1) + " " + T.mois[h.m - 1] + ", " + F.L.format(dt) + (E2.length ? ". " + E2.map(e => e.t).join(", ") : "");
      const fait = h.m === 9 && E.S[key(dt)] === "j";
      s += `<button data-d="${key(dt)}" class="${APP.isT(dt) ? "td" : fait ? "f" : cat ? (cat === "int" ? "x" : "k") : ""}" style="--i:${i}${cat && cat !== "int" ? `;--c:var(--c-${cat})` : ""}" aria-label="${esc(lab + (E.S[key(dt)] ? ". " + U[APP.ETATS[E.S[key(dt)]]] : ""))}"></button>`;
    }
    $("strip").innerHTML = s;
    $("sa").textContent = U.premier + ", " + APP.sansPt(F.D.format(d1));
    $("sb").textContent = fill(U.nieme, { n }) + ", " + APP.sansPt(F.D.format(add(d1, n - 1)));

    // Prochain grand rendez-vous, et jours à rattraper s'il y en a
    const g = C.groups(T0, 420, E.on).find(g => g.x.major && days(T0, g.start) > 0 && !(h.m === 9 && g.x.id === "dixn"));
    let b = "";
    if (g) { const j = days(T0, g.start); b += `<li><button class="ligne" data-d="${key(g.start)}"><span><b style="--c:var(--c-${g.x.cat})">${fill(j === 1 ? U.bientot1 : U.bientot, { e: `<i>${g.x.gt}</i>`, n: j })}</b><small>${APP.cap(F.J.format(g.start))}${g.x.aConfirmer ? `<span class="conf">, ${U.aConfirmer}</span>` : ""}</small></span></button></li>`; }
    const dt = APP.dette(), ob = APP.objectif();
    if (dt > 0) b += `<li><button class="ligne" data-go2="jeunes"><span><b>${fill(U.detteN, { n: dt })}</b>${ob ? `<small>${ob.phrase}</small>` : ""}</span><span class="q">${APP.ICONES.droite}</span></button></li>`;
    // Date de zakat personnelle : rappelée un mois avant
    const zk = APP.zakat && APP.zakat();
    if (zk && zk.j <= 30) b += `<li><button class="ligne" data-go2="zakat"><span><b>${zk.j ? fill(U.zkAccueil, { n: zk.j }) : U.zkAccueil0}</b><small>${APP.cap(F.J.format(zk.date))}</small></span><span class="q">${APP.ICONES.droite}</span></button></li>`;
    $("bientot").innerHTML = b;
    $("bientot").hidden = !b;

    const P = C.groups(T0, 400, E.on).filter(g => (!g.x.minor || g.x.rappel) && days(T0, g.end) >= 0).slice(0, 5);
    $("prochains").innerHTML = P.map(g => { const j = Math.max(0, days(T0, g.start)); return `<li><button class="ligne" data-d="${key(g.start)}"><span class="t"><i class="trait" style="--c:var(--c-${g.x.cat})"></i><span><b>${g.x.gt}</b><small>${APP.cap(F.J.format(g.start))}${g.x.aConfirmer && j > 0 ? `, ${U.aConfirmer}` : ""}</small></span></span><span class="q">${j === 0 ? U.aujourdhui : j === 1 ? U.demain : fill(U.dansJ, { n: j })}</span></button></li>`; }).join("") || `<li class="foot">${U.aucunAvenir}</li>`;
  },

  // Le mois : sous chaque jour, un trait de la couleur de son événement principal. Les jours d'un même
  // événement forment une bande continue ; sur grand écran, le nom s'écrit dans la bande.
  mois() {
    const { $, C, T, U, F, esc, key, add, days, etat: E } = APP;
    const y = E.view.getFullYear(), mo = E.view.getMonth();
    $("mt").textContent = APP.cap(F.M.format(E.view));
    // « Aujourd'hui » est pâli quand le mois affiché est déjà le mois en cours.
    $("tod").classList.toggle("ici", y === E.T0.getFullYear() && mo === E.T0.getMonth());
    const first = new Date(y, mo, 1, 12), last = new Date(y, mo + 1, 0, 12), a = C.hij(first), b = C.hij(last);
    $("hs").textContent = a.m === b.m ? T.mois[a.m - 1] + " " + a.y : T.mois[a.m - 1] + (a.y !== b.y ? " " + a.y : "") + " " + U.et + " " + T.mois[b.m - 1] + " " + b.y;
    const ms = [...new Set([a.m, b.m])].filter(m => T.notes[m]);
    $("notes").innerHTML = ms.map(m => `<b>${T.mois[m - 1]}</b> : ${T.notes[m]}.`).join(" ");
    $("notes").hidden = !ms.length;
    const start = add(first, -((first.getDay() + 6) % 7)), nJ = Math.ceil((days(start, last) + 1) / 7) * 7;
    const J = [];
    for (let i = 0; i < nJ; i++) {
      const dt = add(start, i), Ev = C.evs(dt, E.on);
      const cats = APP.PRIO.filter(c => Ev.some(e => e.cat === c)), cat = cats[0];
      J.push({ dt, Ev, cat, prin: cat && Ev.find(e => e.cat === cat), cat2: cats.find(c => c !== cat && c !== "int"), lj: Ev.find(x => x.id === "lundi" || x.id === "jeudi") });
    }
    const gk = j => j && j.prin ? j.prin.g : null;
    let h = "";
    for (let i = 0; i < nJ; i++) {
      const j = J[i], dt = j.dt, col = i % 7, hd = C.hij(dt), k = key(dt), v = E.S[k];
      const g = gk(j), debut = g && (col === 0 || gk(J[i - 1]) !== g), fin = g && (col === 6 || gk(J[i + 1]) !== g);
      let run = 1; if (debut) while (col + run < 7 && gk(J[i + run]) === g) run++;
      const cls = ["c", dt.getMonth() !== mo ? "o" : "", APP.isT(dt) ? "t" : ""].filter(Boolean).join(" ");
      const lab = F.L.format(dt) + ", " + APP.hs(hd) + (j.Ev.length ? ". " + j.Ev.map(x => x.t).join(", ") : "") + (v ? ". " + U[APP.ETATS[v]] : "");
      const bcls = j.cat === "int" ? "x" : "";
      h += `<button class="${cls}" data-d="${k}" aria-label="${esc(lab)}" aria-haspopup="dialog"${APP.isT(dt) ? ' aria-current="date"' : ""} style="--run:${run}${j.cat ? `;--c:var(--c-${j.cat})` : ""}">` +
        `<span class="g num">${dt.getDate()}</span>${v ? `<span class="ok${v === "m" ? " m" : ""}${APP.vientDe === k + v ? " pop" : ""}">${v === "m" ? "" : APP.ICONES.check}</span>` : ""}` +
        `<span class="hd num${hd.d === 1 ? " m1" : ""}">${hd.d === 1 ? `<span class="mn">${T.mois[hd.m - 1].split(" ")[0]} </span>` : ""}${hd.d}</span>` +
        (j.cat ? `<span class="b ${bcls}${debut ? " s" : ""}${fin ? " e" : ""}"></span>` : "") +
        (j.cat2 ? `<span class="b2" style="--c2:var(--c-${j.cat2})"></span>` : "") +
        (j.lj && !j.cat ? '<span class="lj"></span>' : "") +
        (debut && j.cat !== "int" ? `<span class="lab ${j.cat}" data-l='${esc(JSON.stringify(T.court[j.prin.id] || [j.prin.gt]))}'>${j.prin.t}</span>` : "") +
        (j.lj && !j.cat ? `<span class="lab lbj" data-l='${esc(JSON.stringify(T.court[j.lj.id] || [j.lj.gt]))}'>${j.lj.t}</span>` : "") +
        `</button>`;
    }
    $("grid").innerHTML = h;
    APP.ajuster($("grid"));
    const G = C.groups(start, nJ, E.on).filter(g => !(g.x.cat === "int" && g.x.minor) && g.end >= first && g.start <= last);
    $("mlist").innerHTML = G.length
      ? G.map(g => `<li><button class="ligne" data-d="${key(g.start < first ? first : g.start)}" aria-haspopup="dialog"><span class="t"><i class="trait" style="--c:var(--c-${g.x.cat})"></i><span><b>${g.x.gt}</b><small class="num">${APP.plage(g.start, g.end)}</small></span></span></button></li>`).join("")
      : `<li class="foot" style="margin:0">${U.aucunMois}</li>`;
  },

  // Contenu de la fiche du jour choisi
  fiche() {
    const { $, C, T, U, F, key, days, etat: E } = APP;
    const h = C.hij(E.sel);
    $("tete").innerHTML = `<span class="gd" id="ficheT">${APP.cap(F.L.format(E.sel))}</span>` +
      `<span class="hj"><span class="n num">${h.d}</span><span style="white-space:nowrap">${T.mois[h.m - 1]}</span> <span class="num">${h.y}</span></span>` +
      (E.lang === "ar" ? "" : `<span class="ar">${h.d} ${CM.LANGUES.ar.mois[h.m - 1]} ${h.y}</span>`) + `<span class="lune">${APP.lune(h)}</span>`;
    const Ev = C.evs(E.sel, E.on), k = key(E.sel), v = E.S[k], box = $("suiviIn");
    if (days(E.T0, E.sel) > 0) box.innerHTML = `<p>${U.futur}</p>`;
    else if (C.evs(E.sel).some(x => x.cat === "int")) { box.innerHTML = `<p>${U.interditJ}</p>`; if (v) { delete E.S[k]; APP.enregistrerJeunes(); } }
    else box.innerHTML = APP.boutonsJeune(E.sel);
    const debutMois = APP.add(E.sel, -(h.d - 1)), aVenir = days(E.T0, debutMois) > 0;
    const liste = L => { let r = "", ouvert = false; for (const f of L) { if (f.startsWith("§ ")) { if (ouvert) r += "</ul>"; r += `<h5>${f.slice(2)}</h5><ul class="faire">`; ouvert = true; } else { if (!ouvert) { r += '<ul class="faire">'; ouvert = true; } r += `<li>${f}</li>`; } } return r + (ouvert ? "</ul>" : ""); };
    $("evs").innerHTML = Ev.length
      ? Ev.map(x => `<article class="ev" style="--c:var(--c-${x.cat})"><h3>${x.t}${x.aConfirmer && aVenir ? `<em>${U.aConfirmer}</em>` : ""}</h3><p>${x.desc}</p>${x.aConfirmer && aVenir ? `<p class="conf">${U.aConfirmerLong}</p>` : ""}${x.faire.length ? `<h4>${U.aFaire}</h4>${liste(x.faire)}` : ""}</article>`).join("")
      : `<div class="ev n"><p>${U.aucunJour}${T.notes[h.m] ? " " + T.mois[h.m - 1] + " : " + T.notes[h.m] + "." : ""}</p></div>`;
  }
});
