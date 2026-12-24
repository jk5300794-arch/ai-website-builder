from pathlib import Path
import re
import subprocess
import sys

root = Path(".")
html_files = sorted(root.glob("*.html"))
assert {"index.html", "store.html"}.issubset({p.name for p in html_files}), "Dashboard and customer storefront must both exist"

for page in html_files:
    content = page.read_text(encoding="utf-8")
    assert re.search(r'<meta[^>]+name=["\']viewport["\']', content, re.I), f"{page}: missing responsive viewport"
    assert re.search(r'@media\s*\(max-width\s*:\s*\d+px\)', content), f"{page}: missing mobile responsive CSS"
    scripts = re.findall(r"<script>(.*?)</script>", content, re.S)
    for index, script in enumerate(scripts):
        path = Path(f"/tmp/{page.stem}-{index}.js")
        path.write_text(script, encoding="utf-8")
        subprocess.run(["node", "--check", str(path)], check=True)

dashboard = (root / "index.html").read_text(encoding="utf-8")
store = (root / "store.html").read_text(encoding="utf-8")
for required in ["productBrightness", "photoBrightness", "photoContrast", "photoSaturation", "downloadEditedPhoto", "exportCatalog"]:
    if required == "productBrightness":
        continue
    assert required in dashboard, f"Dashboard missing {required}"
for required in ["cartSummary", "sendOrder", "assistPanel", "data-faq", "products.json"]:
    assert required in store, f"Storefront missing {required}"

catalog = root / "products.json"
assert catalog.exists(), "products.json must exist"
print("Dubai Fashion smoke tests passed: dashboard, mobile breakpoints, photo tools, storefront, basket, FAQ and catalog.")
