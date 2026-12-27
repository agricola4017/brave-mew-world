#!/usr/bin/env python3
"""One-shot modular extractor for brave-meow-world/playtest.html.

Splits the monolithic playtest.html into:
  playtest_src/00_shell.html
  playtest_src/styles/main.css
  playtest_src/styles/mew_shadow.css
  playtest_src/js/01_rig.js
  playtest_src/js/03_house_ch.js
  playtest_src/js/04_factory.js
  playtest_src/js/05_dark_and_economy.js
  playtest_src/js/06_core_game.js
And extracts all inline PNG/JPEG data URIs into assets/inline/<key>.(png|jpg),
replacing them with BMW_ASSETS['<key>'] lookups.
"""
import base64
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HTML_PATH = os.path.join(ROOT, "playtest.html")
SRC_DIR = os.path.join(ROOT, "playtest_src")
INLINE_DIR = os.path.join(ROOT, "assets", "inline")

os.makedirs(os.path.join(SRC_DIR, "styles"), exist_ok=True)
os.makedirs(os.path.join(SRC_DIR, "js"), exist_ok=True)
os.makedirs(INLINE_DIR, exist_ok=True)

with open(HTML_PATH, "r", encoding="utf-8", newline="") as f:
    raw = f.read()

# Normalize to LF internally for deterministic slicing
raw = raw.replace("\r\n", "\n")
lines = raw.split("\n")

def slice_lines(start_1, end_1):
    return "\n".join(lines[start_1 - 1 : end_1])

# Sanity-check exact structural markers
assert lines[9].strip() == "<style>", f"Expected <style> at line 10, got {lines[9]!r}"
assert lines[1081].strip() == "</style>", f"Expected </style> at line 1082, got {lines[1081]!r}"
assert lines[1106].strip() == "<script>", f"Expected <script> at line 1107, got {lines[1106]!r}"
assert lines[1432].strip() == "</script>", f"Expected </script> at line 1433, got {lines[1432]!r}"
assert lines[1433].strip() == "<script>", f"Expected <script> at line 1434, got {lines[1433]!r}"
assert lines[2499].strip() == "</script>", f"Expected </script> at line 2500, got {lines[2499]!r}"
assert lines[2501].strip() == "<script>", f"Expected <script> at line 2502, got {lines[2501]!r}"
assert lines[2504].strip().startswith("const MEW_CSS = `"), f"Expected MEW_CSS at line 2505, got {lines[2504]!r}"
assert lines[3508].strip() == "</script>", f"Expected </script> at line 3509, got {lines[3508]!r}"
assert lines[3510].strip() == "<script>", f"Expected <script> at line 3511, got {lines[3510]!r}"
assert lines[8211].strip() == "</script>", f"Expected </script> at line 8212, got {lines[8211]!r}"

# Find closing line of MEW_CSS template literal
mew_end = None
for idx in range(2505, 2700):
    if lines[idx].strip() == "`;":
        mew_end = idx + 1  # 1-indexed
        break
assert mew_end is not None, "Could not find end of MEW_CSS"
assert "window.FAC = (() => {" in lines[2629], f"Expected window.FAC at 2630, got {lines[2629]!r}"
assert "window.DARK = (() => {" in lines[3130], f"Expected window.DARK at 3131, got {lines[3130]!r}"

# Semantic naming hints for inline data URIs matched by line number (occurrence index on that line)
LINE_KEYS = {
    (1625, 0): "porch",
    (4067, 0): "furn_box",
    (4070, 0): "furn_tower",
    (4073, 0): "furn_cushion",
    (4076, 0): "furn_autopetter",
    (4086, 0): "furn_server",
    (4090, 0): "dish_salmon",
    (4090, 1): "dish_tamago",
    (4090, 2): "dish_tuna",
    (4091, 0): "dish_salmon",
    (4181, 0): "cat_mochi",
    (4182, 0): "cat_ink",
    (4183, 0): "cat_yuzu",
    (4184, 0): "cat_albus",
    (4185, 0): "cat_biscuit",
    (4186, 0): "cat_nori",
    (4187, 0): "cat_soot",
    (4188, 0): "cat_matcha",
    (4189, 0): "cat_albus",
    (4190, 0): "cat_biscuit",
    (4191, 0): "cat_matcha",
    (4192, 0): "cat_nori",
    (4193, 0): "cat_wizard",
    (4194, 0): "cat_ramsay",
    (4195, 0): "cat_ghost",
    (4196, 0): "cat_disco",
    (4197, 0): "cat_toner",
    (4198, 0): "cat_bloop",
    (4199, 0): "cat_mochi9",
    (4200, 0): "cat_overlord",
    (4208, 0): "mochi_petting",
    (4209, 0): "mochi_zoom",
    (4210, 0): "mochi_box",
    (4211, 0): "mochi_eating",
    (4212, 0): "mochi_angry",
    (4213, 0): "ink_laser",
    (4214, 0): "yuzu_nap",
    (4480, 0): "shift_poster",
    (4482, 0): "shift_siren",
    (4780, 0): "shift_mega_icon",
    (6203, 0): "prop_tempura",
    (6316, 0): "prop_miso_bowl",
    (7607, 0): "prop_tamago_pan",
    (8184, 0): "toy_act_box",
    (8185, 0): "toy_act_server",
    (8186, 0): "toy_act_petter",
    (8187, 0): "toy_act_drone",
}

DATA_URI_RE = re.compile(r"data:image/(png|jpeg);base64,([A-Za-z0-9+/=]+)")
hash_to_key = {}
extracted_count = 0

def extract_uris_in_block(block_text, start_line_1, mode="js"):
    """Replace inline data:image/(png|jpeg);base64,... URIs with BMW_ASSETS['key'].

    Handles both single-quoted JS literals ('data:image/...') and double-quoted HTML
    attributes inside JS template literals (src="data:image/...").
    """
    global extracted_count
    out_lines = []
    for offset, line in enumerate(block_text.split("\n")):
        lineno = start_line_1 + offset
        occ = 0
        def repl(m):
            nonlocal occ
            global extracted_count
            fmt, b64 = m.group(1), m.group(2)
            ext = "jpg" if fmt == "jpeg" else "png"
            data = base64.b64decode(b64)
            digest = hashlib.sha256(data).hexdigest()
            desired = LINE_KEYS.get((lineno, occ))
            occ += 1
            if digest in hash_to_key:
                key = hash_to_key[digest]
            else:
                key = desired or f"inline_{lineno}_{occ}"
                out_path = os.path.join(INLINE_DIR, f"{key}.{ext}")
                with open(out_path, "wb") as img_f:
                    img_f.write(data)
                hash_to_key[digest] = key
                extracted_count += 1
            return f"__BMW_ASSET__{key}__"

        new_line = DATA_URI_RE.sub(repl, line)
        # Convert placeholders based on surrounding JS syntax
        if "__BMW_ASSET__" in new_line:
            # Single-quoted JS string: '__BMW_ASSET__key__' -> BMW_ASSETS['key']
            new_line = re.sub(r"'__BMW_ASSET__([a-zA-Z0-9_]+)__'", r"BMW_ASSETS['\1']", new_line)
            # Inside template literal attribute: src="__BMW_ASSET__key__" -> src="${BMW_ASSETS['key']}"
            new_line = re.sub(r"__BMW_ASSET__([a-zA-Z0-9_]+)__", r"${BMW_ASSETS['\1']}", new_line)
        out_lines.append(new_line)
    return "\n".join(out_lines)

# Build modular outputs
shell_head = slice_lines(1, 9)
main_css = slice_lines(11, 1081)
shell_body = slice_lines(1083, 1106)
shell_tail = slice_lines(8213, len(lines))

shell_html = (
    shell_head
    + "\n    <style>\n<!-- INLINE_CSS -->\n    </style>\n"
    + shell_body
    + "\n<!-- INLINE_SCRIPTS -->\n"
    + shell_tail
)

mew_shadow_css = slice_lines(2506, mew_end - 1)
rig_js = extract_uris_in_block(slice_lines(1108, 1432), 1108)
ch_js = extract_uris_in_block(slice_lines(1435, 2499), 1435)
fac_js = extract_uris_in_block(slice_lines(2627, 3127), 2627)
dark_js = extract_uris_in_block(slice_lines(3128, 3508), 3128)
core_js = extract_uris_in_block(slice_lines(3512, 8211), 3512)

files = {
    os.path.join(SRC_DIR, "00_shell.html"): shell_html,
    os.path.join(SRC_DIR, "styles", "main.css"): main_css + "\n",
    os.path.join(SRC_DIR, "styles", "mew_shadow.css"): mew_shadow_css + "\n",
    os.path.join(SRC_DIR, "js", "01_rig.js"): rig_js + "\n",
    os.path.join(SRC_DIR, "js", "03_house_ch.js"): ch_js + "\n",
    os.path.join(SRC_DIR, "js", "04_factory.js"): fac_js + "\n",
    os.path.join(SRC_DIR, "js", "05_dark_and_economy.js"): dark_js + "\n",
    os.path.join(SRC_DIR, "js", "06_core_game.js"): core_js + "\n",
}

for path, content in files.items():
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    print(f"Wrote {os.path.relpath(path, ROOT)} ({len(content):,} chars)")

print(f"Extracted {extracted_count} unique inline image assets into {os.path.relpath(INLINE_DIR, ROOT)}")
