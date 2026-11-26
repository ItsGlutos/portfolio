"""Sonda visual do deploy publicado no GitHub Pages.

Abre a URL real em Edge headless, coleta erros de console/rede, confere que o
CSS e as fontes carregaram e salva uma captura. Uso:

    python tools/probe_pages_live.py https://itsglutos.github.io/portfolio/
"""

from __future__ import annotations

import sys
import time
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.edge.options import Options

URL = sys.argv[1] if len(sys.argv) > 1 else "https://itsglutos.github.io/portfolio/"
OUT = Path("docs/react/preview-pages-live-1440.png")


def main() -> int:
    opts = Options()
    opts.add_argument("--headless=new")
    opts.add_argument("--window-size=1440,900")
    opts.add_argument("--hide-scrollbars")
    opts.set_capability("goog:loggingPrefs", {"browser": "ALL"})

    driver = webdriver.Edge(options=opts)
    try:
        driver.set_window_size(1440, 900)
        driver.get(URL)
        time.sleep(4)

        info = driver.execute_script(
            """
            const links = [...document.styleSheets].filter(s => s.href);
            const broken = [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src);
            return {
              title: document.title,
              cssSheets: links.map(s => s.href),
              cssRules: links.reduce((n, s) => { try { return n + s.cssRules.length; } catch { return n; } }, 0),
              bodyBg: getComputedStyle(document.body).backgroundColor,
              skyPresent: !!document.querySelector('canvas#sky'),
              skySize: (() => { const c = document.querySelector('canvas#sky'); return c ? [c.width, c.height] : null; })(),
              fontLoaded: document.fonts.check('16px "Space Grotesk"'),
              brokenImages: broken,
              scrollHeight: document.documentElement.scrollHeight,
              overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
            };
            """
        )
        for k, v in info.items():
            print(f"{k}: {v}")

        logs = driver.get_log("browser")
        severe = [l for l in logs if l["level"] in ("SEVERE", "ERROR")]
        print(f"console_severe: {len(severe)}")
        for entry in severe[:10]:
            print("  ", entry["level"], entry["message"][:220])

        OUT.parent.mkdir(parents=True, exist_ok=True)
        driver.save_screenshot(str(OUT))
        print(f"screenshot: {OUT}")

        ok = (
            bool(info["cssSheets"])
            and info["cssRules"] > 300
            and info["bodyBg"] == "rgb(9, 21, 34)"
            and info["skyPresent"]
            and info["fontLoaded"]
            and not info["brokenImages"]
            and not info["overflowX"]
            and len(severe) == 0
        )
        print("RESULTADO:", "OK" if ok else "FALHOU")
        return 0 if ok else 1
    finally:
        driver.quit()


if __name__ == "__main__":
    raise SystemExit(main())
