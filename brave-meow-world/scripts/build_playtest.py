#!/usr/bin/env python3
"""Build self-contained brave-meow-world/playtest.html from playtest_src/ + assets/.

Asset priority (highest wins when two folders contain the same stem):
  1. assets/generated/
  2. assets/reused/
  3. assets/inline/

Script injection order:
  1. 02_assets_manifest.js (auto-generated window.BMW_ASSETS + window.MEW_CSS)
  2. 01_rig.js
  3. 03_house_ch.js
  4. 04_factory.js
  5. 05_dark_and_economy.js
  6. 06_core_game.js
"""
import base64
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT, "playtest_src")
OUT_HTML = os.path.join(ROOT, "playtest.html")

ASSET_DIRS = [
    os.path.join(ROOT, "assets", "inline"),
    os.path.join(ROOT, "assets", "reused"),
    os.path.join(ROOT, "assets", "generated"),
]

MIME_MAP = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}

JS_ORDER = [
    "01_rig.js",
    "03_house_ch.js",
    "04_factory.js",
    "05_dark_and_economy.js",
    "06_core_game.js",
]

def read_text(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def load_assets():
    assets = {}
    sources = {}
    for folder in ASSET_DIRS:
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            stem, ext = os.path.splitext(name)
            ext_l = ext.lower()
            if ext_l not in MIME_MAP:
                continue
            full = os.path.join(folder, name)
            if not os.path.isfile(full):
                continue
            with open(full, "rb") as f:
                b64 = base64.b64encode(f.read()).decode("ascii")
            assets[stem] = f"data:{MIME_MAP[ext_l]};base64,{b64}"
            sources[stem] = os.path.basename(folder)
    return assets, sources

def main():
    shell = read_text(os.path.join(SRC_DIR, "00_shell.html"))
    main_css = read_text(os.path.join(SRC_DIR, "styles", "main.css"))
    shadow_css = read_text(os.path.join(SRC_DIR, "styles", "mew_shadow.css"))

    assets, sources = load_assets()
    # Emit manifest + MEW_CSS using json.dumps so escaping is always safe and </script> cannot break HTML
    assets_json = json.dumps(assets, sort_keys=True, separators=(",", ":")).replace("</", "<\\/")
    shadow_css_json = json.dumps(shadow_css).replace("</", "<\\/")

    scripts = [
        f"    <script>\nwindow.BMW_ASSETS = {assets_json};\nconst MEW_CSS = {shadow_css_json};\n    </script>"
    ]

    js_dir = os.path.join(SRC_DIR, "js")
    for name in JS_ORDER:
        path = os.path.join(js_dir, name)
        code = read_text(path)
        if "</script>" in code.lower():
            print(f"ERROR: Found literal </script> inside {path}", file=sys.stderr)
            sys.exit(1)
        scripts.append(f"    <script>\n{code}\n    </script>")

    out = shell.replace("<!-- INLINE_CSS -->", main_css).replace(
        "<!-- INLINE_SCRIPTS -->", "\n".join(scripts)
    )

    for marker in ("<!-- INLINE_CSS -->", "<!-- INLINE_SCRIPTS -->"):
        if marker in out:
            print(f"ERROR: Unresolved placeholder {marker}", file=sys.stderr)
            sys.exit(1)

    with open(OUT_HTML, "w", encoding="utf-8", newline="\n") as f:
        f.write(out)

    counts = {}
    for src in sources.values():
        counts[src] = counts.get(src, 0) + 1
    size_mb = os.path.getsize(OUT_HTML) / (1024 * 1024)
    print(f"Built {OUT_HTML} ({size_mb:.2f} MB, {len(assets)} assets: {counts})")

if __name__ == "__main__":
    main()
