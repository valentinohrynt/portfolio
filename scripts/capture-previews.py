"""Capture public landing pages locally, without external screenshot services.

Install: python -m pip install playwright
         python -m playwright install chromium
Run:     python scripts/capture-previews.py
Only successful, recognizable public pages replace the illustrations.
"""
from pathlib import Path
from urllib.parse import urlparse
import json
import re
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "previews"
MANIFEST = ROOT / "src" / "components" / "projectPreviews.json"
PROJECTS = {
    "gift": ("https://kudos.my.id", "kudos"),
    "text": ("https://manusiain.web.id", "manusiain"),
    "invite": ("https://invte.web.id", "invte"),
    "ocean": ("https://drift-production.hariyantovalentino.workers.dev/", "drift"),
}
BAD = re.compile(r"access denied|just a moment|checking your browser|site can.t be reached|this domain is for sale|application error|internal server error|service unavailable|bad gateway|memeriksa status layanan|maintenance mode|captcha", re.I)

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for kind, (url, brand) in PROJECTS.items():
            # A clean context prevents private account data from appearing.
            context = browser.new_context(viewport={"width":1440,"height":900},device_scale_factor=1,locale="en-US",reduced_motion="reduce")
            page = context.new_page()
            try:
                response = page.goto(url, wait_until="domcontentloaded", timeout=35000)
                if response is None or response.status >= 400:
                    raise RuntimeError("HTTP error")
                page.locator("body").wait_for(state="visible",timeout=10000)
                try:
                    page.wait_for_function("""() => document.body.innerText.trim().length > 80 && !/memeriksa status layanan|checking your browser|just a moment/i.test(document.body.innerText)""",timeout=20000)
                except PlaywrightTimeout:
                    pass
                try:
                    page.evaluate("() => document.fonts.ready")
                except Exception:
                    pass
                page.wait_for_timeout(1000)
                title = page.title()
                body = page.locator("body").inner_text(timeout=5000)
                host = urlparse(page.url).hostname or ""
                expected = urlparse(url).hostname
                if host != expected and host != "www."+expected:
                    raise RuntimeError("unexpected redirect")
                if BAD.search(title+" "+body[:1000]) or len(body.strip())<60 or brand not in (title+" "+body[:3000]).lower():
                    raise RuntimeError("landing page could not be verified")
                relative = "previews/"+kind+".jpg"
                tmp = OUT / (kind+".tmp.jpg")
                page.screenshot(path=str(tmp),type="jpeg",quality=87,animations="disabled",full_page=False,timeout=15000)
                tmp.replace(ROOT / "public" / relative)
                manifest[kind]=relative
                print(f"Captured {brand}: {relative}")
            except Exception as e:
                print(f"Skipped {brand}: {e}; existing illustration/preview retained")
            finally:
                context.close()
        browser.close()
    MANIFEST.write_text(json.dumps(manifest,indent=2)+"\n",encoding="utf-8")

if __name__ == "__main__":
    main()
