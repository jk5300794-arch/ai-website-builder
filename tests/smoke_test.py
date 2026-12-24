from pathlib import Path
import re
import subprocess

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
for required in ["photoBrightness", "photoContrast", "photoSaturation", "downloadEditedPhoto", "exportCatalog"]:
    assert required in dashboard, f"Dashboard missing {required}"
for required in ["cartSummary", "cartItems", "sendOrder", "clearCart", "data-action", "assistPanel", "data-faq", "products.json"]:
    assert required in store, f"Storefront missing {required}"

assert 'manifest.webmanifest' in dashboard and 'serviceWorker.register' in dashboard, "Dashboard must support offline shell"
assert 'manifest.webmanifest' in store and 'dubai-fashion-basket' in store, "Storefront must include app manifest and persistent basket"
assert (root / "sw.js").exists(), "Service worker must exist"
subprocess.run(["node", "--check", str(root / "sw.js")], check=True)
assert 'connectionStatus' in dashboard and 'navigator.onLine' in dashboard, "Dashboard must show offline status"
assert 'connectionStatus' in store and 'navigator.onLine' in store, "Storefront must show offline status"
assert (root / "icon.svg").exists(), "App icon must exist"
assert (root / "worker/src/index.js").exists(), "Secure publishing Worker must exist"
subprocess.run(["node", "--check", str(root / "worker/src/index.js")], check=True)
assert "publishCatalog" in dashboard and "publishApiUrl" in dashboard, "Dashboard must include automatic publishing controls"
subprocess.run(["node", "--check", str(root / "sw.js")], check=True)
import json
with (root / "manifest.webmanifest").open(encoding="utf-8") as manifest_file:
    manifest = json.load(manifest_file)
assert manifest.get("name") == "Dubai Fashion", "Manifest brand must be Dubai Fashion"
catalog = root / "products.json"
assert catalog.exists(), "products.json must exist"
print("Dubai Fashion smoke tests passed: dashboard, mobile breakpoints, photo tools, catalog, basket controls and customer help.")
