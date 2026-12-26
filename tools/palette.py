"""usage: ./rk palette     engine/palette.json -> refs/palette.png (swatch card with hex + role). Keep palette.json in sync with kit colours."""
import json
from playwright.sync_api import sync_playwright
from _common import ROOT

P = json.loads((ROOT / "engine" / "palette.json").read_text(encoding="utf-8"))
rows = "".join(f"<h2>{k}</h2><div class=r>" + "".join(f"<div class=s><i style='background:{h}'></i><b>{h}</b><span>{r}</span></div>" for h, r in v) + "</div>" for k, v in P.items())
html = f"""<style>body{{margin:0;padding:40px;background:#15101c;color:#fff;font:600 22px system-ui;width:1520px}}h2{{margin:28px 0 12px;font-size:30px}}
.r{{display:flex;gap:14px;flex-wrap:wrap}}.s{{width:138px}}i{{display:block;height:110px;border-radius:14px;border:3px solid #ffffff22}}b{{display:block;margin-top:8px}}span{{opacity:.7;font-size:18px}}</style>{rows}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1600, "height": 400}); pg.set_content(html)
    pg.screenshot(path=str(ROOT / "refs" / "palette.png"), full_page=True); b.close()
print("refs/palette.png")
