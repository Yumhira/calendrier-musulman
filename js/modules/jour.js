// Module « Accueil » : le jour choisi (date hégirienne, Lune, mois en carreaux, jeûne, événements)
// et, à côté, les tuiles de résumé et les prochains événements.
APP.module({
  id: "jour", titre: "tAccueil", icone: "jour", place: "principal", ordre: 10,
  css: `
.acc{display:grid;gap:24px}
@media(min-width:1100px){.acc{grid-template-columns:minmax(0,1fr) 340px;align-items:start;gap:32px}}
.jdate{margin:6px 0 14px;color:var(--doux);font-size:15px}
.jdate b{color:var(--encre);font-weight:500}
.hero{position:relative;padding:20px 20px 18px;border-radius:var(--r-carte);background:var(--surface);border:1px solid var(--trait)}
.hero h1{font:600 clamp(24px,6.5vw,30px)/1.15 var(--f-titre);padding-inline-end:96px}
.hero h1 .n{display:block;font-size:clamp(84px,24vw,112px);line-height:.92;color:var(--lapis);margin-bottom:6px;letter-spacing:-.02em}
.hero h1 .y{color:var(--doux);font-weight:400}
.hero .ar{display:block;margin-top:8px;font:500 20px var(--f-texte);color:var(--doux);text-align:start}
:root[dir=ltr] .hero .ar{text-align:left}
.hero .lune{position:absolute;top:20px;inset-inline-end:20px;width:clamp(72px,20vw,92px);aspect-ratio:1}
.hero .lune svg{width:100%;height:100%;display:block}
.hero .acts{margin-top:16px}
.bande{margin-top:18px}
.bande .rang{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:3px;height:38px}
.bande button{border:0;border-radius:4px;padding:0;background:var(--carreau);position:relative}
.bande button.ev{background:var(--c)}
.bande button.x{background:repeating-linear-gradient(-45deg,var(--violet) 0 2px,color-mix(in srgb,var(--violet) 22%,var(--fond)) 2px 5px)}
.bande button.cur{outline:2.5px solid var(--encre);outline-offset:2px}
.bande button.td::after{content:"";position:absolute;left:50%;bottom:-9px;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--encre)}
.bande .ax{display:flex;justify-content:space-between;font-size:13px;color:var(--doux);margin-top:12px}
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
.cote{display:grid;gap:12px}
.cote .tuile b{font-size:34px}
.prochains h3{font-size:17px;margin:12px 0 4px;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.prochains h3 button{border:0;background:none;color:var(--lapis);font-size:14px;font-weight:500;padding:8px 0}
.prochains li button{width:100%;display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:50px;padding:6px 0;border:0;background:none;text-align:start;font-size:15px}
.prochains li b{font-weight:500}
.prochains li small{color:var(--doux);font-size:13px;white-space:nowrap}
`,
  html: () => `
<p class="jdate" id="jdate"></p>
<div class="acc">
 <div>
  <div class="hero">
   <h1 id="big"></h1><span class="ar" id="jar"></span>
   <div class="lune" id="lune"></div>
   <div class="acts">
    <button class="btn g s" id="back" hidden data-t="retour"></button>
    <button class="btn g s" id="share">${APP.ICONES.partager}<span data-t="partager"></span></button>
   </div>
   <div class="bande" id="bande"><div class="rang" id="strip"></div><div class="ax"><span id="sa"></span><span id="sb"></span></div></div>
  </div>
  <div class="carte suivi"><h3 data-t="monJeune"></h3><div id="suiviIn"></div></div>
  <div class="evs" id="evs"></div>
 </div>
 <div class="cote">
  <div class="tuiles" id="tuilesJour"></div>
  <div class="carte prochains"><h3><span data-t="prochains"></span><button data-go2="avenir" data-t="toutVoir"></button></h3><ol class="lignes" id="prochains"></ol></div>
 </div>
</div>`,

  init() {
    const { $, parse, key } = APP;
    const allerA = e => { const b = e.target.closest("[data-d]"); if (b) APP.choisirJour(parse(b.dataset.d), true); };
    $("strip").addEventListener("click", allerA);
    $("prochains").addEventListener("click", allerA);
    $("tuilesJour").addEventListener("click", e => { const b = e.target.closest("[data-d],[data-go2]"); if (!b) return; if (b.dataset.go2) APP.va(b.dataset.go2); else APP.choisirJour(parse(b.dataset.d), true); });
    document.querySelector("#v-jour [data-go2=avenir]").onclick = () => APP.va("avenir");
    $("back").onclick = () => APP.choisirJour(new Date(APP.etat.T0), true);
    $("suiviIn").addEventListener("click", e => {
      const b = e.target.closest("button[data-s]"); if (!b) return;
      const E = APP.etat, k = key(E.sel);
      if (E.S[k] === b.dataset.s) delete E.S[k]; else E.S[k] = b.dataset.s;
      APP.enregistrerJeunes(); APP.tout();
    });
    $("share").onclick = async () => {
      const E = APP.etat, U = APP.U, Ev = APP.C.evs(E.sel, E.on).filter(x => !x.minor || x.cat === "heb"), h = APP.C.hij(E.sel);
      const url = APP.base + "#d-" + key(E.sel);
      const texte = (Ev.length ? Ev.map(x => x.t).join(", ") + "\n" : "") + APP.cap(APP.F.L.format(E.sel)) + " (" + APP.hs(h) + ")";
      if (navigator.share && APP.hebergee) { try { await navigator.share({ title: U.titre, text: texte, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(texte + "\n" + url); APP.toast(U.copie); } catch (e) { APP.toast(url); }
    };
  },

  textes() { APP.$("bande").setAttribute("aria-label", APP.U.frise); },

  rendre() {
    const { $, C, T, U, F, esc, key, add, days, fill, etat: E } = APP;
    const h = C.hij(E.sel), aujourd = APP.isT(E.sel);
    $("jdate").innerHTML = `<b>${APP.cap(F.L.format(E.sel))}</b>`;
    $("big").innerHTML = `<span class="n num">${h.d}</span><span style="white-space:nowrap">${T.mois[h.m - 1]}</span> <span class="y num">${h.y}</span>`;
    $("jar").textContent = E.lang === "ar" ? "" : h.d + " " + CM.LANGUES.ar.mois[h.m - 1] + " " + h.y;
    $("lune").innerHTML = APP.lune(h);
    $("back").hidden = aujourd;

    // Le mois lunaire en carreaux
    const d1 = add(E.sel, -(h.d - 1)); let n = 0; while (n < 30) { const x = C.hij(add(d1, n)); if (x.m !== h.m) break; n++; }
    let s = "";
    for (let i = 0; i < n; i++) {
      const dt = add(d1, i), Ev = C.evs(dt, E.on), cat = APP.categorie(Ev);
      const lab = (i + 1) + " " + T.mois[h.m - 1] + ", " + F.L.format(dt) + (Ev.length ? ". " + Ev.map(e => e.t).join(", ") : "");
      s += `<button data-d="${key(dt)}" class="${cat ? (cat === "int" ? "x" : "ev") : ""}${key(dt) === key(E.sel) ? " cur" : ""}${APP.isT(dt) ? " td" : ""}" ${cat && cat !== "int" ? `style="--c:var(--${cat})"` : ""} aria-label="${esc(lab)}"></button>`;
    }
    $("strip").innerHTML = s;
    $("sa").textContent = U.premier + ", " + APP.sansPt(F.D.format(d1));
    $("sb").textContent = fill(U.nieme, { n }) + ", " + APP.sansPt(F.D.format(add(d1, n - 1)));

    // Mon jeûne
    const Ev = C.evs(E.sel, E.on), k = key(E.sel), v = E.S[k], box = $("suiviIn");
    if (days(E.T0, E.sel) > 0) box.innerHTML = `<p>${U.futur}</p>`;
    else if (C.evs(E.sel).some(x => x.cat === "int")) { box.innerHTML = `<p>${U.interditJ}</p>`; if (v) { delete E.S[k]; APP.enregistrerJeunes(); } }
    else {
      const choix = h.m === 9 ? ["j", "m"] : ["j", "r"];
      box.innerHTML = `<div class="choix">${choix.map(c => `<button data-s="${c}" class="${c}" aria-pressed="${v === c}">${v === c ? APP.ICONES.check : ""}${U[APP.ETATS[c]]}</button>`).join("")}</div>`;
    }

    // Événements du jour, avec leur liste « À faire » (« § » = intertitre)
    const liste = L => { let r = "", ouvert = false; for (const f of L) { if (f.startsWith("§ ")) { if (ouvert) r += "</ul>"; r += `<h5>${f.slice(2)}</h5><ul class="faire">`; ouvert = true; } else { if (!ouvert) { r += '<ul class="faire">'; ouvert = true; } r += `<li>${f}</li>`; } } return r + (ouvert ? "</ul>" : ""); };
    $("evs").innerHTML = Ev.length
      ? Ev.map(x => `<article class="ev" style="--c:var(--${x.cat})"><h3>${x.t}${x.disc ? `<em>${U.divergence}</em>` : ""}</h3><p>${x.desc}</p>${x.faire.length ? `<h4>${U.aFaire}</h4>${liste(x.faire)}` : ""}</article>`).join("")
      : `<div class="ev n"><p>${U.aucunJour}${T.notes[h.m] ? " " + T.mois[h.m - 1] + " : " + T.notes[h.m] + "." : ""}</p></div>`;

    // Tuiles : prochain grand événement et jeûnes à rattraper
    const T0 = E.T0, g = C.groups(T0, 420, E.on).find(g => g.x.major && days(T0, g.start) > 0);
    let t = "";
    if (g) { const j = days(T0, g.start); t += `<button class="tuile" style="--c:var(--${g.x.cat})" data-d="${key(g.start)}"><b class="num">${j}<small>${j > 1 ? U.jours : U.jour}</small></b><span>${g.x.gt}<small class="d">${APP.cap(F.J.format(g.start))}</small></span></button>`; }
    const dt = APP.dette();
    t += `<button class="tuile" style="--c:var(--violet)" data-go2="jeunes"><b class="num">${dt}</b><span>${U.aRattraper}</span></button>`;
    $("tuilesJour").innerHTML = t;

    // Prochains événements
    const P = C.groups(T0, 400, E.on).filter(g => !g.x.minor && days(T0, g.end) >= 0).slice(0, 5);
    $("prochains").innerHTML = P.map(g => { const j = Math.max(0, days(T0, g.start)); return `<li><button data-d="${key(g.start)}"><i class="email${g.x.disc ? " d" : ""}" style="--c:var(--${g.x.cat})"></i><b>${g.x.gt}</b><small>${j === 0 ? U.aujourdhui : j === 1 ? U.demain : fill(U.dansJ, { n: j })}</small></button></li>`; }).join("") || `<li class="foot">${U.aucunAvenir}</li>`;
  }
});
