// Module « Calendrier » : le mois grégorien en mosaïque. Chaque carreau prend l'émail de son
// événement principal ; une bande en bas signale un second événement, un point le jeûne du lundi ou du jeudi.
APP.module({
  id: "mois", titre: "tCalendrier", icone: "mois", place: "principal", ordre: 20,
  css: `
.mh{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:8px 0 14px}
.mh h2{font:600 clamp(28px,4vw,36px)/1.1 var(--f-titre)}
.mh p{margin:4px 0 0;color:var(--doux);font-size:15px}
.nav{margin-inline-start:auto;display:flex;gap:6px}
.nav button{min-width:44px;height:44px;border-radius:var(--r-bouton);border:1px solid var(--trait);background:var(--surface);font-size:15px;font-weight:500;padding:0 12px}
.nav svg{width:18px;height:18px;vertical-align:-4px}
.notes{margin:0 0 14px;color:var(--doux);font-size:14px}
.notes b{color:var(--encre);font-weight:500}
.dows,.mos{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.dow{font-size:12px;color:var(--doux);text-align:center;padding-bottom:6px;white-space:nowrap;overflow:hidden}
.c{--c:var(--carreau);position:relative;aspect-ratio:1;border:0;border-radius:var(--r-carreau);background:var(--carreau);padding:5px;text-align:start;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;color:var(--encre)}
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
.c.sel:not(.t){outline:2px dashed var(--encre);outline-offset:1px}
@media(min-width:640px){
 .dows,.mos{gap:6px}
 .c{aspect-ratio:auto;min-height:88px;padding:8px}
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
.mlist ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));column-gap:28px}
.mlist button{width:100%;display:grid;grid-template-columns:12px 6.8em minmax(0,1fr);gap:10px;align-items:center;min-height:46px;padding:6px 0;border:0;background:none;text-align:start;font-size:15px}
.mlist button:hover b{text-decoration:underline;text-underline-offset:3px}
.mlist span{color:var(--doux);font-size:14px;white-space:nowrap}
.mlist b{font-weight:500}
`,
  html: () => `
<div class="mh"><div><h2 id="mt"></h2><p id="hs"></p></div>
 <div class="nav"><button id="prev" data-ta="moisPrec">${APP.ICONES.gauche}</button><button id="tod" data-t="aujourdhui"></button><button id="nextM" data-ta="moisSuiv">${APP.ICONES.droite}</button></div>
</div>
<p class="notes" id="notes"></p>
<div class="dows" id="dows" aria-hidden="true"></div>
<div class="mos" id="grid"></div>
<div class="leg" id="leg"></div>
<div class="mlist"><h3 data-t="ceMois"></h3><ul class="lignes" id="mlist"></ul></div>`,

  init() {
    const { $, parse, etat: E } = APP;
    $("grid").addEventListener("click", e => { const c = e.target.closest(".c"); if (c) APP.choisirJour(parse(c.dataset.d)); });
    $("mlist").addEventListener("click", e => { const b = e.target.closest("button[data-d]"); if (b) APP.choisirJour(parse(b.dataset.d)); });
    const moisDe = n => { E.view = new Date(E.view.getFullYear(), E.view.getMonth() + n, 1, 12); this.rendre(); };
    $("prev").onclick = () => moisDe(-1);
    $("nextM").onclick = () => moisDe(1);
    $("tod").onclick = () => { E.view = new Date(E.T0.getFullYear(), E.T0.getMonth(), 1, 12); E.sel = new Date(E.T0); APP.tout(); };
    document.addEventListener("keydown", e => {
      if (APP.vue !== "mois" || e.target.closest("input,select,textarea")) return;
      const rtl = APP.T.dir === "rtl";
      if (e.key === "ArrowLeft") $(rtl ? "nextM" : "prev").click();
      if (e.key === "ArrowRight") $(rtl ? "prev" : "nextM").click();
    });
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
      const cls = ["c", dt.getMonth() !== mo ? "o" : "", APP.isT(dt) ? "t" : "", k === key(E.sel) ? "sel" : "",
        cat === "int" ? "x" : prin && prin.disc ? "dd" : cat ? "e " + cat : ""].filter(Boolean).join(" ");
      const lab = F.L.format(dt) + ", " + APP.hs(hd) + (Ev.length ? ". " + Ev.map(x => x.t).join(", ") : "") + (v ? ". " + U[APP.ETATS[v]] : "");
      const texte = prin && cat !== "int" ? prin : lj && !cat ? lj : null;
      h += `<button class="${cls}" ${cat && cat !== "int" ? `style="--c:var(--${cat})"` : ""} data-d="${k}" aria-label="${esc(lab)}">` +
        `<span class="g num">${dt.getDate()}</span>` +
        `<span class="hd num${hd.d === 1 ? " m1" : ""}">${hd.d}</span>` +
        (texte ? `<span class="lab" data-l='${esc(JSON.stringify(T.court[texte.id] || [texte.gt]))}'>${texte.t}</span>` : "") +
        (v ? `<span class="chk${v === "m" ? " m" : ""}">${v === "m" ? "" : APP.ICONES.check}</span>` : "") +
        (lj ? '<span class="lj"></span>' : "") +
        (cat2 && cat !== "int" ? `<span class="band" style="--c2:var(--${cat2})"></span>` : "") +
        `</button>`;
    }
    $("grid").innerHTML = h;
    APP.ajuster($("grid"));

    const G = C.groups(start, nJ, E.on).filter(g => !(g.x.cat === "int" && g.x.minor) && g.end >= first && g.start <= last);
    $("mlist").innerHTML = G.length
      ? G.map(g => `<li><button data-d="${key(g.start < first ? first : g.start)}"><i class="email${g.x.disc ? " d" : ""}" style="--c:var(--${g.x.cat})"></i><span class="num">${APP.plage(g.start, g.end)}</span><b>${g.x.gt}</b></button></li>`).join("")
      : `<li class="foot" style="margin:0">${U.aucunMois}</li>`;
  }
});
