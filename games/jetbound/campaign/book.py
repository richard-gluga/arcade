"""Render the campaign plan and nine briefs into one portable planning document."""

import base64
from html import escape
from pathlib import Path
import re

import markdown

HERE = Path(__file__).resolve().parent
GAME = HERE.parent
OUT = GAME.parents[1] / "build/dist/jetbound-campaign.html"


def asset(path, mime):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def render(text):
    # Keep the edition portable. Links to files live in the source edition.
    plain = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return markdown.markdown(plain, extensions=["tables"])


def section(source, heading):
    return source.split("\n## " + heading + "\n", 1)[1].split("\n## ", 1)[0].strip()


def page_header(label, name):
    return f'<div class="kicker">{escape(label)}</div><h1>{escape(name)}</h1>'


def chapter(n, path):
    raw = path.read_text()
    intro, *blocks = raw.split("\n## ")
    name, pitch = intro[2:].split("\n", 1)
    parts = {}
    for block in blocks:
        key, content = block.split("\n", 1)
        parts[key] = render(content.strip())
    acts = [key for key in parts if key[:2].isdigit()]
    boss, = [key for key in parts if key.startswith("Boss · ")]
    assert len(parts) == 9 and [int(a[:2]) for a in acts] == [n * 2 - 1, n * 2]
    number = f"{n:02}"
    row, col = divmod(n - 2, 3)
    frame = f'<span class="art" style="--x:{col*49.7+0.3}%;--y:{row*49.7+0.3}%"></span>'
    tile = f'''<a class="tile" href="#level-{number}">{frame}
        <span class="tile-label"><i>{number}</i>{escape(name)}</span></a>'''

    def block(title, css="", heading=None):
        return f'<section class="{css}"><h2>{escape(heading or title)}</h2>{parts[title]}</section>'

    page = f'''<article class="sheet brief" id="level-{number}">
        <header><div>{page_header("Level " + number + "   /   Acts " + acts[0][:2] + " + " + acts[1][:2], name)}
        {render(pitch)}</div>{frame}</header>
        <div class="columns">
        <div>{block("Wordless opening", "timeline")}{block("Look and movement")}
             {block("Local enemies")}{block("First playable test", "proof")}</div>
        <div>{block("Signature mechanic")}{block(acts[0], "act", "Act " + acts[0])}
             {block(acts[1], "act", "Act " + acts[1])}{block(boss, "boss")}
             {block("Handoff", "ending", "Homecoming" if n == 10 else "Handoff")}</div>
        </div>
        <footer><a href="#map">↑ All levels</a><a href="#production">Build notes</a>
        <a download="{path.name}" href="{asset(path,"text/markdown")}">Save level brief ↓</a></footer>
        </article>'''
    return tile, page


def main():
    plan = (GAME / "CAMPAIGN.md").read_text()
    tiles, pages = [], []
    for n in range(2, 11):
        path, = HERE.glob(f"{n:02}-*.md")
        tile, page = chapter(n, path)
        tiles.append(tile)
        pages.append(page)
    story = section(plan, "The journey").split("![", 1)[0]
    deck = plan.split("\n\n")[1]
    nav = "".join(f'<a href="#level-{n:02}">{n:02}</a>' for n in range(2, 11))
    data = {
        "logo": asset(GAME / "art/wordmark.svg", "image/svg+xml"),
        "places": asset(HERE / "places.png", "image/png"),
        "nav": nav,
        "title": page_header("Jetbound   /   Campaign guide", plan.splitlines()[0][2:]),
        "pitch": render(story),
        "deck": render(deck),
        "tiles": "".join(tiles),
        "pages": "".join(pages),
        "story": render(section(plan, "Story direction")),
        "start": render(section(plan, "Campaign structure")),
        "routine": render(section(plan, "Build each level")),
        "checks": render(section(plan, "Quality checks")),
        "first": render(section(plan, "Desktop results")),
    }
    template = (HERE / "book.html.in").read_text()
    OUT.parent.mkdir(exist_ok=True, parents=True)
    OUT.write_text(re.sub(r"@@(\w+)@@", lambda m: data[m[1]], template))
    print(OUT)


if __name__ == "__main__":
    main()
