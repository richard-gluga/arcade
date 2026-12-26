# Third-Party Notices & Asset Provenance

Every game hosted in this repository is built from inspectable source code with **zero ads, zero in-app purchases, zero telemetry SDKs, and zero ripped commercial IP**.

## 1. Bundled Open-Source Fonts

The games under `games/` bundle open-licensed fonts alongside their full license texts:

| Font Family | License | Bundled License Path(s) |
| :--- | :--- | :--- |
| **Noto Sans Display** (`NotoSansDisplay-Bold.ttf`, `NotoSansDisplay-BlackItalic.ttf`) | SIL Open Font License 1.1 (`OFL-1.1`) | `games/jetbound/art/OFL.txt`, `games/solstice_gp/art/OFL.txt`, `games/zest_racers/art/OFL.txt` |
| **Rajdhani** (`Rajdhani-Bold.ttf`) | SIL Open Font License 1.1 (`OFL-1.1`) | `games/cold_trace/art/fonts/Rajdhani-OFL.txt`, `games/lumina/art/fonts/Rajdhani-OFL.txt`, `games/starbreaker/art/fonts/Rajdhani-OFL.txt` |
| **DejaVu Sans** (`DejaVuSans.ttf`) | Bitstream Vera / DejaVu License | `games/cold_trace/art/fonts/DejaVu-LICENSE.txt`, `games/lumina/art/fonts/DejaVu-LICENSE.txt`, `games/starbreaker/art/fonts/DejaVu-LICENSE.txt` |

## 2. Game Code, Artwork, Shaders & Audio

- **Game Scripts & Shaders:** Original GDScript, GLSL/Godot shaders, and HTML5/JS source licensed under the repository [LICENSE](LICENSE) unless a game's `manifest.json` specifies another OSI-approved open-source license.
- **Visual & Audio Assets:** First-party procedural geometry, original SVG vector illustrations, synthesized/AI-generated audio (`art/`, `audio/`, `sound/`), and AI-generated background paintings documented in each game's `README.md` or `ARTWORK.md` / `ART.md`.
- **Engine:** Games targeting Godot 4.8+ run on [Godot Engine](https://godotengine.org/license/) (MIT License).

## 3. Contributor Asset Policy

Pull requests adding or updating games **must**:
1. Include license files for any open-source fonts or CC0/CC-BY/OFL assets bundled inside `games/<slug>/`.
2. Never include trademarked franchise names, ripped commercial sprites/models/music, pre-compiled opaque binaries (`.apk`, `.so`, `.dll`, `.wasm`), or third-party ad/analytics SDKs.
