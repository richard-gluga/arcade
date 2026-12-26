"""Build the illustrated companion to LEVEL_DESIGN.md from real gameplay captures."""
import argparse
import base64
import html
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import markdown

GAME = Path(__file__).resolve().parents[1]
DIST = GAME.parents[1] / "build/dist"
FRAMES = DIST / "jetbound-preview/guide"
# Captions explain the decision visible at each shot in tests/routes.gd or tests/review.gd.
SHOTS = {
    "arch-1-1": ("Arch", "The turf follows the wheel path. The waterfall stays outside the arch."),
    "low": ("Coast", "Follow the paired arrows at the lip. The short hop keeps Pip below the boardwalk."),
    "middle": ("Middle", "The thin decks leave the lower landing visible. A higher line offers a shortcut."),
    "top": ("High", "The wave crate comes before the boost. Leave enough room to take the next jump."),
    "stop": ("Gate", "The striped gate stops Pip safely and the hint explains how to move again."),
    "rolling": ("Roll", "The lamps turn cyan as the ball passes under the bar."),
    "buckling": ("Pier", "Cracks and chevrons mark a brief landing. The next arc points across the water."),
    "express": ("Sunset", "The lightning box and boost still stand out against the sunlit horizon."),
}


def capture():
    FRAMES.mkdir(parents=True, exist_ok=True)
    for script, size, shots in [
        ("review", "1280x960", ["arch-1-1"]),
        ("routes", "1280x960", SHOTS.keys() - {"arch-1-1", "express"}),
        ("routes", "1920x1080", ["express"]),
    ]:
        with tempfile.TemporaryDirectory() as folder:
            subprocess.run(
                [str(GAME / "run.sh"), "--resolution", size, "--script", f"tests/{script}.gd"],
                env={**os.environ, "CAPTURE_DIR": folder},
                check=True,
            )
            for name in shots:
                shutil.copyfile(Path(folder) / f"{name}.png", FRAMES / f"{name}.png")


def embed(path, mime="image/png"):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def link(match):
    path, sep, fragment = match[1].partition("#")
    if not path or "://" in path:
        return match[0]
    file = (GAME / path).resolve()
    if file.parent == FRAMES:
        if file.stem not in SHOTS:
            raise ValueError(f"Unknown reference frame {file.name}")
        return f'href="#frames" data-shot="{file.stem}"'
    # Project links open separately so reading the source preserves an unfinished brief.
    return f'href="{os.path.relpath(file, DIST)}{sep}{fragment}" target="_blank" rel="noopener"'


def build():
    source = (GAME / "LEVEL_DESIGN.md").read_text()
    # Remove the self-link in the web edition. Other project links remain local.
    source = re.sub(r"^\[Open the illustrated guide.*$", "", source, flags=re.M)
    md = markdown.Markdown(extensions=["tables", "fenced_code", "toc"])
    body = md.convert(source)
    _, body = body.split("</h1>", 1)
    intro, sections = body.split("<h2 ", 1)
    nav = "\n".join(
        f'<a href="#{item["id"]}">{html.escape(item["name"])}</a>'
        for item in md.toc_tokens[0]["children"]
    )
    shots, tabs = [], []
    for i, (key, (label, caption)) in enumerate(SHOTS.items()):
        image = embed(FRAMES / f"{key}.png")
        shots.append(
            f'<img id="{key}" src="{image}" alt="{html.escape(caption)}"'
            + (" hidden" if i else "") + ">"
        )
        tabs.append(f'<button data-shot="{key}" aria-pressed="{str(i == 0).lower()}">{label}</button>')
    sections = re.sub(r'href="([^"]+)"', link, sections)
    sections = re.sub(
        r'<li>\[ \] (.*?)</li>', r'<li class="test"><label><input type="checkbox"> \1</label></li>',
        sections
    )
    template = Path(__file__).with_suffix(".html").read_text()
    values = dict(
        logo=embed(GAME / "art/wordmark.svg", "image/svg+xml"),
        intro=intro, sections="<h2 " + sections,
        tabs="".join(tabs), shots="".join(shots), nav=nav
    )
    path = DIST / "jetbound-level-guide.html"
    path.write_text(re.sub(r"@@(\w+)@@", lambda match: values[match[1]], template))
    print(path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="Recapture all reference frames with Godot")
    args = parser.parse_args()
    if args.refresh or any(not (FRAMES / f"{key}.png").exists() for key in SHOTS):
        capture()
    build()
