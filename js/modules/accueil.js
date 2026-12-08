// Module « Accueil » : le calendrier est la page d'accueil.
// En haut, le jour d'aujourd'hui et les tuiles de résumé ; puis le mois en mosaïque.
// Un clic sur un carreau, un événement de la liste ou une tuile ouvre la fiche du jour (fenêtre).
APP.module({
  id: "jour", titre: "tAccueil", icone: "mois", place: "principal", ordre: 10,
  css: `
/* Téléphone : aujourd'hui, tuiles, mois, puis prochains. Grand écran : le mois à gauche, le reste à droite. */
.acc{display:flex;flex-direction:column;gap:16px}
.cote{display:contents}
#ajd{order:1}#tuilesJour{order:2}.moisZone{order:3;margin-top:8px}.prochains{order:4}
@media(min-width:1100px){
 .acc{display:grid;grid-template-columns:minmax(0,1fr) 320px;align-items:start;gap:32px}
 .cote{display:grid;gap:12px;align-content:start;grid-column:2;grid-row:1;position:sticky;top:76px}
 .moisZone{grid-column:1;grid-row:1;margin-top:0}
}
/* Aujourd'hui */
.ajd{position:relative;width:100%;display:block;text-align:start;padding:18px 18px 16px;border-radius:var(--r-carte);background:var(--surface);border:1px solid var(--trait)}
.ajd .gd{display:block;font-size:14px;color:var(--doux);margin-bottom:6px}
.ajd .n{display:block;font:600 clamp(64px,18vw,84px)/.92 var(--f-titre);color:var(--lapis)}
.ajd .mo{display:block;font:600 22px/1.2 var(--f-titre);margin-top:6px;padding-inline-end:80px}
.ajd .mo span{color:var(--doux);font-weight:500}
.ajd .ar{display:block;margin-top:4px;font-size:17px;color:var(--doux);text-align:start}
:root[dir=ltr] .ajd .ar{text-align:left}
.ajd .lune{position:absolute;top:18px;inset-inline-end:18px;width:68px;aspect-ratio:1}
.ajd .lune svg,.fiche .lune svg{width:100%;height:100%;display:block}
.ajd .voir{display:inline-block;margin-top:12px;font-size:14px;font-weight:500;color:var(--lapis)}
.prochains h3{font-size:17px;margin-bottom:4px;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.prochains h3 button{border:0;background:none;color:var(--lapis);font-size:14px;font-weight:500;padding:8px 0}
.prochains li button{width:100%;display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:48px;padding:6px 0;border:0;background:none;text-align:start;font-size:15px}
.prochains li b{font-weight:500}
.prochains li small{color:var(--doux);font-size:13px;white-space:nowrap}
/* Mois en mosaïque */
.mh{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:0 0 14px}
.mh h2{font:600 clamp(26px,4vw,34px)/1.1 var(--f-titre)}
.mh p{margin:4px 0 0;color:var(--doux);font-size:15px}
.nav{margin-inline-start:auto;display:flex;gap:6px}
.nav button{min-width:44px;height:44px;border-radius:var(--r-bouton);border:1px solid var(--trait);background:var(--surface);font-size:15px;font-weight:500;padding:0 12px}
.nav svg{width:18px;height:18px;vertical-align:-4px}
.notes{margin:0 0 14px;color:var(--doux);font-size:14px}
.notes b{color:var(--encre);font-weight:500}
.dows,.mos{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.dow{font-size:12px;color:var(--doux);text-align:center;padding-bottom:6px;white-space:nowrap;overflow:hidden}
.c{position:relative;aspect-ratio:1;border:0;border-radius:var(--r-carreau);background:var(--carreau);padding:5px;text-align:start;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;color:var(--encre)}
.c:hover{filter:brightness(.97)}
.c.e{background:var(--c);color:var(--sur-email)}
.c.e.nuit{color:#2A1A00}
.c.x{background:repeating-linear-gradient(-45deg,color-mix(in srgb,var(--violet) 55%,var(--carreau)) 0 3px,var(--carreau) 3px 7px)}
.c.dd{background:color-mix(in srgb,var(--c) 14%,var(--carreau));box-shadow:inset 0 0 0 2px var(--c);color:var(--encre)}
.c .g{font:600 16px/1 var(--f-titre)}
.c .hd{position:absolute;top:5px;inset-inline-end:5px;font-size:11px;line-height:1;opacity:.75}
.c .hd.m1{opacity:1;font-weight:600}
.c .lab{display:none;font-size:12px;font-weight:500;line-height:1.2;white-space:nowrap;overflow:hidden}
.c .lab.w{white-space:normal}
.c .lj{position:absolute;bottom:5px;inset-inline-end:5px;width:7px;height:7px;border-radius:50%;background:var(--gris);box-shadow:0 0 0 1.5px var(--fond)}
.c .band{position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--c2)}
.c .chk{position:absolute;bottom:5px;inset-inline-start:5px;width:15px;height:15px;border-radius:50%;background:var(--encre);color:var(--fond);display:grid;place-items:center}
.c .chk svg{width:9px;height:9px}
.c .chk.m{background:transparent;box-shadow:inset 0 0 0 2px var(--violet)}
.c.o{opacity:.38}
.c.t{outline:2.5px solid var(--encre);outline-offset:1px}
@media(min-width:640px){
 .dows,.mos{gap:6px}
 .c{aspect-ratio:auto;min-height:86px;padding:8px}
 .c .g{font-size:20px}
 .c .hd{top:9px;inset-inline-end:8px;font-size:12px}
 .c .lab{display:block}
 .c .chk{bottom:auto;top:32px;inset-inline-start:8px}
 .c .lj{bottom:8px;inset-inline-end:8px}
}
.leg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:16px;font-size:13px;color:var(--doux)}
.leg span{display:inline-flex;align-items:center;gap:7px}
.leg .pt{width:8px;height:8px;border-radius:50%;background:var(--gris)}
.mlist{margin-top:24px}
.mlist h3{font-size:17px;margin-bottom:4px}
.mlist ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));column-gap:28px}
.mlist button{width:100%;display:grid;grid-template-columns:12px minmax(6.8em,max-content) minmax(0,1fr);gap:10px;align-items:center;min-height:46px;padding:6px 0;border:0;background:none;text-align:start;font-size:15px}
.mlist button:hover b{text-decoration:underline;text-underline-offset:3px}
.mlist span{color:var(--doux);font-size:14px;white-space:nowrap}
.mlist b{font-weight:500}
/* Fiche du jour */
.fiche{border:0;padding:0;background:var(--fond);color:var(--encre);width:100%;max-width:600px;max-height:min(88vh,900px);border-radius:var(--r-carte);box-shadow:0 24px 64px rgba(11,19,32,.35);overflow:hidden}
.fiche[open]{display:flex;flex-direction:column}
.fiche::backdrop{background:rgba(11,19,32,.5)}
@media(max-width:639px){.fiche{margin:auto 0 0;max-width:none;max-height:92vh;border-radius:20px 20px 0 0}}
.fiche .fh{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--trait);background:var(--surface)}
.fiche .fh p{margin:0;margin-inline:4px auto;font-size:15px;font-weight:500;line-height:1.25}
@media(max-width:360px){.fiche .fh p{font-size:14px}}
.fiche .fb{overflow-y:auto;padding:18px 16px calc(24px + var(--sb));overscroll-behavior:contain}
.fiche .tete{position:relative;padding-inline-end:84px;min-height:72px}
.fiche .tete .n{display:block;font:600 64px/.92 var(--f-titre);color:var(--lapis)}
.fiche .tete .mo{display:block;font:600 21px/1.2 var(--f-titre);margin-top:4px}
.fiche .tete .mo span{color:var(--doux);font-weight:500}
.fiche .tete .ar{display:block;margin-top:4px;font-size:16px;color:var(--doux);text-align:start}
:root[dir=ltr] .fiche .tete .ar{text-align:left}
.fiche .tete .lune{position:absolute;top:0;inset-inline-end:0;width:68px;aspect-ratio:1}
.fiche .acts{margin-top:14px}
.suivi{margin-top:16px}
.suivi p{margin:0;color:var(--doux);font-size:15px}
.evs{margin-top:16px;display:grid;gap:12px}
.ev{--c:var(--lapis);padding:16px 18px;border-radius:var(--r-carte);background:var(--surface);border:1px solid var(--trait);border-inline-start:6px solid var(--c)}
.ev h3{font-size:18px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:color-mix(in srgb,var(--c) 80%,var(--encre))}
.ev h3 em{font-style:normal;font-size:12px;font-weight:500;color:var(--doux);border:1px solid var(--trait);border-radius:6px;padding:0 6px}
.ev p{margin:6px 0 0;font-size:15px;line-height:1.6;color:var(--doux)}
.ev h4{margin:14px 0 2px;font-size:14px;font-weight:600;color:color-mix(in srgb,var(--c) 80%,var(--encre))}
.ev h5{margin:12px 0 2px;font-size:13px;font-weight:600;color:var(--doux)}
.faire{margin:0;padding-inline-start:20px;font-size:15px;line-height:1.55}
.faire li{margin:4px 0}
.faire li::marker{color:var(--c)}
.ev.n{border-inline-start:1px solid var(--trait)}
.ev.n p{margin:0}
`,
  html: () => `
<div class="acc">
 <div class="cote">
  <button class="ajd" id="ajd"></button>
  <div class="tuiles" id="tuilesJour"></div>
  <div class="carte prochains"><h3><span data-t="prochains"></span><button id="toutVoir" data-t="toutVoir"></button></h3><ol class="lignes" id="prochains"></ol></div>
 </div>
 <div class="moisZone">
  <div class="mh"><div><h2 id="mt"></h2><p id="hs"></p></div>
   <div class="nav"><button id="prev" data-ta="moisPrec">${APP.ICONES.gauche}</button><button id="tod" data-t="aujourdhui"></button><button id="nextM" data-ta="moisSuiv">${APP.ICONES.droite}</button></div>
  </div>
  <p class="notes" id="notes"></p>
  <div class="dows" id="dows" aria-hidden="true"></div>
  <div class="mos" id="grid"></div>
  <div class="leg" id="leg"></div>
  <div class="mlist"><h3 data-t="ceMois"></h3><ul class="lignes" id="mlist"></ul></div>
 </div>
</div>
<dialog class="fiche" id="fiche" aria-labelledby="ficheT">
 <div class="fh">
  <button class="ico" id="jPrec" data-ta="jourPrec">${APP.ICONES.gauche}</button>
  <button class="ico" id="jSuiv" data-ta="jourSuiv">${APP.ICONES.droite}</button>
  <p id="ficheT"></p>
  <button class="ico" id="ficheX" data-ta="fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
 </div>
 <div class="fb">
  <div class="tete" id="tete"></div>
  <div class="acts"><button class="btn g s" id="share">${APP.ICONES.partager}<span data-t="partager"></span></button></div>
  <div class="carte suivi"><h3 data-t="monJeune"></h3><div id="suiviIn"></div></div>
  <div class="evs" id="evs"></div>
 </div>
</dialog>`,

  init() {
    const { $, parse, key, add, etat: E } = APP;
    const fiche = $("fiche");
    // Ouvrir la fiche d'un jour
    APP.ouvrirJour = d => {
      E.sel = d;
      if (d.getMonth() !== E.view.getMonth() || d.getFullYear() !== E.view.getFullYear()) E.view = new Date(d.getFullYear(), d.getMonth(), 1, 12);
      APP.tout(); this.fiche();
      if (!fiche.open) { try { fiche.showModal(); } catch (e) { fiche.setAttribute("open", ""); } }
      fiche.querySelector(".fb").scrollTop = 0;
      try { history.replaceState(null, "", "#d-" + key(d)); } catch (e) {}
    };
    const fermer = () => { if (fiche.open) fiche.close(); };
    fiche.addEventListener("close", () => { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} });
    fiche.addEventListener("click", e => { if (e.target === fiche) fermer(); });
    $("ficheX").onclick = fermer;
    $("jPrec").onclick = () => APP.ouvrirJour(add(E.sel, APP.T.dir === "rtl" ? 1 : -1));
    $("jSuiv").onclick = () => APP.ouvrirJour(add(E.sel, APP.T.dir === "rtl" ? -1 : 1));

    const ouvrirDe = e => { const b = e.target.closest("[data-d]"); if (b) APP.ouvrirJour(parse(b.dataset.d)); };
    $("grid").addEventListener("click", ouvrirDe);
    $("mlist").addEventListener("click", ouvrirDe);
    $("prochains").addEventListener("click", ouvrirDe);
    $("ajd").onclick = () => APP.ouvrirJour(new Date(E.T0));
    $("tuilesJour").addEventListener("click", e => { const b = e.target.closest("[data-d],[data-go2]"); if (!b) return; if (b.dataset.go2) APP.va(b.dataset.go2); else APP.ouvrirJour(parse(b.dataset.d)); });
    $("toutVoir").onclick = () => APP.va("avenir");

    const moisDe = n => { E.view = new Date(E.view.getFullYear(), E.view.getMonth() + n, 1, 12); this.mois(); };
    $("prev").onclick = () => moisDe(-1);
    $("nextM").onclick = () => moisDe(1);
    $("tod").onclick = () => { E.view = new Date(E.T0.getFullYear(), E.T0.getMonth(), 1, 12); this.mois(); };
    document.addEventListener("keydown", e => {
      if (APP.vue !== "jour" || e.target.closest("input,select,textarea")) return;
      const rtl = APP.T.dir === "rtl", ouverte = fiche.open;
      if (e.key === "ArrowLeft") $(ouverte ? (rtl ? "jSuiv" : "jPrec") : (rtl ? "nextM" : "prev")).click();
      if (e.key === "ArrowRight") $(ouverte ? (rtl ? "jPrec" : "jSuiv") : (rtl ? "prev" : "nextM")).click();
    });

    // Mon jeûne (dans la fiche)
    $("suiviIn").addEventListener("click", e => {
      const b = e.target.closest("button[data-s]"); if (!b) return;
      const k = key(E.sel);
      if (E.S[k] === b.dataset.s) delete E.S[k]; else E.S[k] = b.dataset.s;
      APP.enregistrerJeunes(); APP.tout(); this.fiche();
    });
    $("share").onclick = async () => {
      const U = APP.U, Ev = APP.C.evs(E.sel, E.on).filter(x => !x.minor || x.cat === "heb"), h = APP.C.hij(E.sel);
      const url = APP.base + "#d-" + key(E.sel);
      const texte = (Ev.length ? Ev.map(x => x.t).join(", ") + "\n" : "") + APP.cap(APP.F.L.format(E.sel)) + " (" + APP.hs(h) + ")";
      if (navigator.share && APP.hebergee) { try { await navigator.share({ title: U.titre, text: texte, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(texte + "\n" + url); APP.toast(U.copie); } catch (e) { APP.toast(url); }
    };

    new ResizeObserver(() => APP.ajuster($("grid"))).observe($("grid"));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => APP.ajuster($("grid")));
  },

  textes() {
    const { $, U } = APP;
    $("dows").innerHTML = U.dows.map(x => `<div class="dow">${x}</div>`).join("");
    $("leg").innerHTML = [["ram", U.legRam], ["fete", U.legFete], ["sun", U.legSun], ["int", U.legInt, "h"], ["nuit", U.legNuit]]
      .map(([k, n, c]) => `<span><i class="email ${c || ""}" style="--c:var(--${k})"></i>${n}</span>`).join("") +
      `<span><i class="pt"></i>${U.legLj}</span>`;
  },

  rendre() {
    this.aujourdhui(); this.mois();
    if (APP.$("fiche").open) this.fiche();
  },

  // Carte « aujourd'hui », tuiles et prochains événements
  aujourdhui() {
    const { $, C, T, U, F, key, days, fill, etat: E } = APP, T0 = E.T0, h = C.hij(T0);
    $("ajd").innerHTML = `<span class="gd">${APP.cap(F.L.format(T0))}</span><span class="n num">${h.d}</span><span class="mo"><span style="white-space:nowrap">${T.mois[h.m - 1]}</span> <span class="num">${h.y}</span></span>` +
      (E.lang === "ar" ? "" : `<span class="ar">${h.d} ${CM.LANGUES.ar.mois[h.m - 1]} ${h.y}</span>`) +
      `<span class="lune">${APP.lune(h)}</span><span class="voir">${U.voirJour}</span>`;
    const g = C.groups(T0, 420, E.on).find(g => g.x.major && days(T0, g.start) > 0);
    let t = "";
    if (g) { const j = days(T0, g.start); t += `<button class="tuile" style="--c:var(--${g.x.cat})" data-d="${key(g.start)}"><b class="num">${j}<small>${j > 1 ? U.jours : U.jour}</small></b><span>${g.x.gt}<small class="d">${APP.cap(F.J.format(g.start))}</small></span></button>`; }
    t += `<button class="tuile" style="--c:var(--violet)" data-go2="jeunes"><b class="num">${APP.dette()}</b><span>${U.aRattraper}</span></button>`;
    $("tuilesJour").innerHTML = t;
    const P = C.groups(T0, 400, E.on).filter(g => !g.x.minor && days(T0, g.end) >= 0).slice(0, 5);
    $("prochains").innerHTML = P.map(g => { const j = Math.max(0, days(T0, g.start)); return `<li><button data-d="${key(g.start)}"><i class="email${g.x.disc ? " d" : ""}" style="--c:var(--${g.x.cat})"></i><b>${g.x.gt}</b><small>${j === 0 ? U.aujourdhui : j === 1 ? U.demain : fill(U.dansJ, { n: j })}</small></button></li>`; }).join("") || `<li class="foot">${U.aucunAvenir}</li>`;
  },

  // Le mois en mosaïque : carreau = émail de l'événement principal, bande = second événement,
  // point gris = jeûne du lundi ou du jeudi, pastille = jeûne noté.
  mois() {
    const { $, C, T, U, F, esc, key, add, days, etat: E } = APP;
    const y = E.view.getFullYear(), mo = E.view.getMonth();
    $("mt").textContent = APP.cap(F.M.format(E.view));
    const first = new Date(y, mo, 1, 12), last = new Date(y, mo + 1, 0, 12), a = C.hij(first), b = C.hij(last);
    $("hs").textContent = a.m === b.m ? T.mois[a.m - 1] + " " + a.y : T.mois[a.m - 1] + (a.y !== b.y ? " " + a.y : "") + " " + U.et + " " + T.mois[b.m - 1] + " " + b.y;
    const ms = [...new Set([a.m, b.m])].filter(m => T.notes[m]);
    $("notes").innerHTML = ms.map(m => `<b>${T.mois[m - 1]}</b> : ${T.notes[m]}.`).join(" ");
    $("notes").hidden = !ms.length;
    const start = add(first, -((first.getDay() + 6) % 7)), nJ = Math.ceil((days(start, last) + 1) / 7) * 7;
    let h = "";
    for (let i = 0; i < nJ; i++) {
      const dt = add(start, i), hd = C.hij(dt), Ev = C.evs(dt, E.on), k = key(dt), v = E.S[k];
      const cats = APP.PRIO.filter(c => Ev.some(e => e.cat === c)), cat = cats[0];
      const prin = cat && Ev.find(e => e.cat === cat), cat2 = cats.find(c => c !== cat && c !== "int");
      const lj = Ev.find(x => x.id === "lundi" || x.id === "jeudi");
      const cls = ["c", dt.getMonth() !== mo ? "o" : "", APP.isT(dt) ? "t" : "",
        cat === "int" ? "x" : prin && prin.disc ? "dd" : cat ? "e " + cat : ""].filter(Boolean).join(" ");
      const lab = F.L.format(dt) + ", " + APP.hs(hd) + (Ev.length ? ". " + Ev.map(x => x.t).join(", ") : "") + (v ? ". " + U[APP.ETATS[v]] : "");
      const texte = prin && cat !== "int" ? prin : lj && !cat ? lj : null;
      h += `<button class="${cls}" ${cat && cat !== "int" ? `style="--c:var(--${cat})"` : ""} data-d="${k}" aria-label="${esc(lab)}" aria-haspopup="dialog">` +
        `<span class="g num">${dt.getDate()}</span><span class="hd num${hd.d === 1 ? " m1" : ""}">${hd.d}</span>` +
        (texte ? `<span class="lab" data-l='${esc(JSON.stringify(T.court[texte.id] || [texte.gt]))}'>${texte.t}</span>` : "") +
        (v ? `<span class="chk${v === "m" ? " m" : ""}">${v === "m" ? "" : APP.ICONES.check}</span>` : "") +
        (lj ? '<span class="lj"></span>' : "") +
        (cat2 && cat !== "int" ? `<span class="band" style="--c2:var(--${cat2})"></span>` : "") + `</button>`;
    }
    $("grid").innerHTML = h;
    APP.ajuster($("grid"));
    const G = C.groups(start, nJ, E.on).filter(g => !(g.x.cat === "int" && g.x.minor) && g.end >= first && g.start <= last);
    $("mlist").innerHTML = G.length
      ? G.map(g => `<li><button data-d="${key(g.start < first ? first : g.start)}" aria-haspopup="dialog"><i class="email${g.x.disc ? " d" : ""}" style="--c:var(--${g.x.cat})"></i><span class="num">${APP.plage(g.start, g.end)}</span><b>${g.x.gt}</b></button></li>`).join("")
      : `<li class="foot" style="margin:0">${U.aucunMois}</li>`;
  },

  // Contenu de la fiche du jour choisi
  fiche() {
    const { $, C, T, U, F, key, days, etat: E } = APP;
    const h = C.hij(E.sel);
    $("ficheT").textContent = APP.cap(F.L.format(E.sel));
    $("tete").innerHTML = `<span class="n num">${h.d}</span><span class="mo"><span style="white-space:nowrap">${T.mois[h.m - 1]}</span> <span class="num">${h.y}</span></span>` +
      (E.lang === "ar" ? "" : `<span class="ar">${h.d} ${CM.LANGUES.ar.mois[h.m - 1]} ${h.y}</span>`) + `<span class="lune">${APP.lune(h)}</span>`;
    const Ev = C.evs(E.sel, E.on), k = key(E.sel), v = E.S[k], box = $("suiviIn");
    if (days(E.T0, E.sel) > 0) box.innerHTML = `<p>${U.futur}</p>`;
    else if (C.evs(E.sel).some(x => x.cat === "int")) { box.innerHTML = `<p>${U.interditJ}</p>`; if (v) { delete E.S[k]; APP.enregistrerJeunes(); } }
    else {
      const choix = h.m === 9 ? ["j", "m"] : ["j", "r"];
      box.innerHTML = `<div class="choix">${choix.map(c => `<button data-s="${c}" class="${c}" aria-pressed="${v === c}">${v === c ? APP.ICONES.check : ""}${U[APP.ETATS[c]]}</button>`).join("")}</div>`;
    }
    // Événements et liste « À faire » (« § » = intertitre)
    const liste = L => { let r = "", ouvert = false; for (const f of L) { if (f.startsWith("§ ")) { if (ouvert) r += "</ul>"; r += `<h5>${f.slice(2)}</h5><ul class="faire">`; ouvert = true; } else { if (!ouvert) { r += '<ul class="faire">'; ouvert = true; } r += `<li>${f}</li>`; } } return r + (ouvert ? "</ul>" : ""); };
    $("evs").innerHTML = Ev.length
      ? Ev.map(x => `<article class="ev" style="--c:var(--${x.cat})"><h3>${x.t}${x.disc ? `<em>${U.divergence}</em>` : ""}</h3><p>${x.desc}</p>${x.faire.length ? `<h4>${U.aFaire}</h4>${liste(x.faire)}` : ""}</article>`).join("")
      : `<div class="ev n"><p>${U.aucunJour}${T.notes[h.m] ? " " + T.mois[h.m - 1] + " : " + T.notes[h.m] + "." : ""}</p></div>`;
  }
});
