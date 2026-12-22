#!/usr/bin/env python3
"""
Audit de l'interface : python3 scripts/audit.py [url]
Parcourt plusieurs largeurs d'écran, les deux thèmes, toutes les vues et
13 mois, et signale :
  - les textes coupés (contenu plus large que sa boîte),
  - le débordement horizontal de la page,
  - les cibles tactiles trop petites,
  - les erreurs JavaScript.
Nécessite Playwright (pip install -r scripts/audit-requirements.txt && playwright install chromium).
"""
import asyncio, json, sys
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
LARGEURS = [320, 375, 390, 768, 1024, 1366]
LANGUES = {"fr": (LARGEURS, 12), "en": ([320, 390, 1366], 6), "ar": ([320, 390, 1366], 6)}

JS = r"""
() => {
  const out = [];
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const nom = el => (el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : el.tagName.toLowerCase());
  // textes coupés : seulement les éléments qui contiennent du texte directement
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || el.closest('[hidden],.sheet:not(.on),svg')) continue;
    const st = getComputedStyle(el);
    const direct = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const coupe = st.textOverflow === 'ellipsis' || ['hidden', 'clip'].includes(st.overflowX);
    if (!direct && !(coupe && el.textContent.trim())) continue;
    if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'auto') {
      out.push({type: 'coupé', el: nom(el), texte: el.textContent.trim().slice(0, 40), voulu: el.scrollWidth, dispo: el.clientWidth});
    }
  }
  for (const el of document.querySelectorAll('main *, .top *, dialog[open] *')) {
    if (!vis(el) || el.closest('.sheet,[hidden],svg')) continue;
    const r = el.getBoundingClientRect();
    if (r.right > innerWidth + 1 || r.left < -1) { out.push({type: 'sort de l\'écran', el: nom(el), texte: el.textContent.trim().slice(0, 30)}); }
  }
  if (document.documentElement.scrollWidth > innerWidth + 1)
    out.push({type: 'débordement page', voulu: document.documentElement.scrollWidth, dispo: innerWidth});
  for (const el of document.querySelectorAll('button, a, input, select, label.sw')) {
    if (!vis(el) || el.closest('.sheet:not(.on),[hidden],label.sw') || el.matches('p a, input[type=file]')) continue;
    const r = el.getBoundingClientRect();
    if (el.matches('#strip button')) continue; // frise : petites cibles assumées, doublées par la grille
    if (r.height < 32 || r.width < 32) out.push({type: 'cible petite', el: nom(el), w: Math.round(r.width), h: Math.round(r.height)});
  }
  return out;
}
"""

async def main():
    problemes = {}
    erreurs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for lang, (largeurs, nmois) in LANGUES.items():
          for theme in (["light", "dark"] if lang == "fr" else ["light"]):
            for w in largeurs:
                mobile = w < 768
                ctx = await b.new_context(viewport={"width": w, "height": 900}, color_scheme=theme,
                                          locale="fr-FR", timezone_id="Europe/Paris",
                                          is_mobile=mobile, has_touch=mobile)
                pg = await ctx.new_page()
                pg.on("pageerror", lambda e: erreurs.append(str(e)))
                pg.on("console", lambda m: m.type == "error" and erreurs.append(m.text))
                await pg.goto(URL)
                await pg.evaluate(f"localStorage.setItem('cm-inst-ignore', Date.now()); localStorage.setItem('cm-lang', '\"{lang}\"'); localStorage.setItem('cm-jeunes', JSON.stringify({{'2026-12-7':'j','2026-12-3':'r'}}))")
                await pg.reload()
                await pg.wait_for_timeout(600)

                async def releve(lieu):
                    for x in await pg.evaluate(JS):
                        k = json.dumps({k: v for k, v in x.items() if k not in ("voulu", "dispo", "w", "h")}, ensure_ascii=False)
                        problemes.setdefault(k, set()).add(f"{lang} {theme} {w}px {lieu}")

                # premier lancement : les trois étapes
                await pg.evaluate("APP.bienvenue()")
                for etape in (1, 2, 3):
                    await pg.wait_for_timeout(150)
                    await releve(f"bienvenue {etape}")
                    if etape < 3: await pg.click("#bvSuiv")
                await pg.evaluate("document.getElementById('bienvenue').close()")
                # fiche du jour (fenêtre) sur un jour à événements, puis fermée
                await pg.evaluate("APP.choisirJour(new Date(2027, 2, 9, 12))")
                await pg.wait_for_timeout(250)
                await releve("fiche")
                await pg.evaluate("document.getElementById('fiche').close()")
                for v in ["jour", "jeunes", "dhikr", "noms", "avenir", "dates", "zakat", "plus"]:
                    await pg.evaluate(f"APP.va('{v}')")
                    await pg.wait_for_timeout(150)
                    await releve(v)
                    if v == "zakat":
                        await pg.evaluate("for (const [k, x] of [['zkPrix', '110'], ['zkEspeces', '125 000,50']]) { const e = document.getElementById(k); e.value = x; e.dispatchEvent(new Event('input')); } document.getElementById('zkOk').click()")
                        await pg.wait_for_timeout(80)
                        await releve(v + " calculée")
                    if v == "dhikr":
                        await pg.click("#dhSeg button[data-p=s]")
                        await pg.wait_for_timeout(80)
                        await releve(v + " soir")
                        await pg.click("#dhSeg button[data-p=p]")
                        await pg.wait_for_timeout(80)
                        await releve(v + " après la prière")
                        # Le compteur passe à la phrase suivante au 33e appui
                        for _ in range(33):
                            await pg.click("#dhL button.cpt[data-id=tasbih]")
                        await pg.wait_for_timeout(80)
                        await releve(v + " après la prière, phrase 2")
                        await pg.click("#dhSeg button[data-p=n]")
                        await pg.wait_for_timeout(80)
                        await releve(v + " coucher")
                    if v == "jour":
                        for i in range(nmois):
                            await pg.click("#nextM")
                            await pg.wait_for_timeout(60)
                            await releve(v + f" +{i+1} mois")
                        await pg.click("#tod")
                await ctx.close()
        await b.close()
    print(f"{len(problemes)} problème(s) distinct(s), {len(set(erreurs))} erreur(s) JS")
    for k, ou in sorted(problemes.items()):
        ou = sorted(ou)
        print("-", k, "→", len(ou), "cas, ex.", ", ".join(ou[:3]))
    for e in sorted(set(erreurs)):
        print("! JS", e)
    sys.exit(1 if problemes or erreurs else 0)

asyncio.run(main())
