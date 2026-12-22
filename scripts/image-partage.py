#!/usr/bin/env python3
"""
Génère icones/partage.png (1200 × 630), l'image affichée quand on partage le lien du site.
Nécessite Playwright et un serveur local : python3 -m http.server 8765, puis python3 scripts/image-partage.py
"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SORTIE = Path(__file__).resolve().parent.parent / "icones" / "partage.png"
HTML = """
<style>
body{margin:0;background:var(--nuit);color:var(--sur-nuit);width:1200px;height:630px;position:relative;overflow:hidden}
.lune{position:absolute;right:84px;top:84px;width:360px}
.t{position:absolute;left:84px;top:150px;width:640px}
h1{font-size:84px;line-height:1.05;font-weight:600;letter-spacing:-.02em;margin:0}
p{font-size:32px;line-height:1.4;color:var(--sur-nuit-doux);margin:28px 0 0}
.g{position:absolute;left:84px;right:84px;bottom:70px;display:grid;grid-template-columns:repeat(30,1fr);gap:8px;align-items:end;height:48px}
.g i{height:28px;border-radius:3px;background:color-mix(in srgb,var(--sur-nuit) 28%,transparent)}
.g i.j{height:48px;background:var(--lune)}.g i.s{height:38px;background:#4FD1AE}
</style>
<div class="t"><h1>Calendrier musulman</h1><p>Ramadan, fêtes, jeûnes et adhkar</p></div>
<div class="lune">LUNE</div>
<div class="g">TRAITS</div>
"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        await pg.goto("http://localhost:8765/")
        traits = "".join(f'<i class="{"j" if i == 12 else "s" if i in (13, 14) else ""}"></i>' for i in range(30))
        await pg.evaluate("h => { document.body.innerHTML = h.replace('LUNE', APP.lune({ d: 13 })) }", HTML.replace("TRAITS", traits))
        await pg.evaluate("document.fonts.ready")
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(SORTIE))
        await b.close()

asyncio.run(main())
