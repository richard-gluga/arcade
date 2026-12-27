#!/usr/bin/env python3
"""
Open AI Arcade — Public Developer Schema & Manifest Linter.

Helps contributors verify locally before opening a Pull Request that:
  1. JSON Schemas in schemas/*.schema.json are valid Draft 2020-12 schemas
  2. Device profiles in schemas/devices/*.json match device-profile.schema.json
     and link to an existing skills/<name>/SKILL.md
  3. Every game under games/<slug>/manifest.json:
     - Conforms to schemas/game-manifest.schema.json
     - Folder name matches manifest.id
     - Referenced device profiles exist in schemas/devices/
     - Referenced entrypoints, icons, covers, screenshots, and prompt docs exist
     - Bundled font directories (.ttf / .otf) include accompanying license files
     - Accidental compiled artifacts (.apk, .wasm, .pck, keystores) or local
       /home/<user>/ paths are not present in the game tree

Note: Automated off-repo safety and sandbox verification runs separately on all PRs.

Usage:
  python3 ./build/validate_repo.py           # Check all schemas, device profiles, and games
  python3 ./build/validate_repo.py lumina    # Check schemas/devices + specific game slug(s)
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

try:
    from jsonschema import Draft202012Validator
except ImportError:
    print("ERROR: python3 'jsonschema' package is required (pip install jsonschema).", file=sys.stderr)
    sys.exit(2)

ROOT = Path(__file__).resolve().parent.parent
SCHEMAS_DIR = ROOT / "schemas"
DEVICES_DIR = SCHEMAS_DIR / "devices"
GAMES_DIR = ROOT / "games"

COMPILED_ARTIFACT_EXTS = {
    ".apk", ".aab", ".idsig", ".so", ".dll", ".exe", ".dylib",
    ".wasm", ".pck", ".keystore", ".jks", ".p12", ".pfx",
}

TEXT_EXTS = {".gd", ".gdshader", ".tscn", ".cfg", ".html", ".htm", ".js", ".mjs", ".ts", ".tsx", ".css", ".md", ".json"}
PERSONAL_PATH_RE = re.compile(r"/home/[a-zA-Z0-9._-]+/")


def load_json(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def check_font_licenses(game_dir: Path, errors: list[str]) -> None:
    font_dirs: set[Path] = set()
    for p in game_dir.rglob("*"):
        if ".godot" in p.parts:
            continue
        if p.is_file() and p.suffix.lower() in {".ttf", ".otf"}:
            font_dirs.add(p.parent)

    for fdir in sorted(font_dirs):
        has_license = any(
            f.is_file() and any(tok in f.name.lower() for tok in ("license", "ofl", "copying", "notice"))
            for f in fdir.iterdir()
        )
        if not has_license:
            rel = fdir.relative_to(game_dir.parent.parent)
            errors.append(f"{rel}: contains bundled .ttf/.otf font(s) without an accompanying *LICENSE* or *OFL* file")


def check_source_hygiene(game_dir: Path, errors: list[str]) -> None:
    for p in sorted(game_dir.rglob("*")):
        if ".godot" in p.parts or not p.is_file():
            continue
        rel = p.relative_to(game_dir.parent.parent)
        ext = p.suffix.lower()

        if ext in COMPILED_ARTIFACT_EXTS:
            errors.append(f"{rel}: compiled binary or keystore ({ext}) must not be committed to source repo")
            continue

        if ext in TEXT_EXTS:
            try:
                content = p.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                errors.append(f"{rel}: non-UTF-8 text/source file")
                continue

            if PERSONAL_PATH_RE.search(content):
                errors.append(f"{rel}: contains hardcoded local /home/<user>/ filesystem path")


def game_file(game_dir: Path, name: str) -> bool:
    """A manifest can only address regular files inside its own source folder."""
    if not isinstance(name, str) or not name or "\\" in name or ":" in name or "\0" in name:
        return False
    if any(part in ("", ".", "..") for part in name.split("/")):
        return False
    candidate = game_dir / name
    return candidate.is_file() and candidate.resolve() == candidate


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Open AI Arcade schemas, manifests, and asset hygiene.")
    parser.add_argument("games", nargs="*", help="Optional game slug(s) under games/ to validate (default: all).")
    parser.add_argument("--games-dir", type=Path, default=GAMES_DIR)
    args = parser.parse_args()
    games_dir = args.games_dir.absolute()
    if games_dir.is_symlink() or not games_dir.is_dir() or any(not re.fullmatch("[a-z0-9_]+", g) for g in args.games):
        parser.error("Invalid game folder or slug")

    errors: list[str] = []

    game_schema_path = SCHEMAS_DIR / "game-manifest.schema.json"
    device_schema_path = SCHEMAS_DIR / "device-profile.schema.json"
    catalog_schema_path = SCHEMAS_DIR / "catalog.schema.json"

    for sp in (game_schema_path, device_schema_path, catalog_schema_path):
        if not sp.is_file():
            errors.append(f"Missing required schema file: {sp.relative_to(ROOT)}")
            continue
        Draft202012Validator.check_schema(load_json(sp))

    if errors:
        for e in errors:
            print(f"[FAIL] {e}", file=sys.stderr)
        return 1

    game_validator = Draft202012Validator(load_json(game_schema_path))
    device_validator = Draft202012Validator(load_json(device_schema_path))

    known_devices: dict[str, dict] = {}
    for dp in sorted(DEVICES_DIR.glob("*.json")):
        rel = dp.relative_to(ROOT)
        data = load_json(dp)
        for verr in device_validator.iter_errors(data):
            loc = ".".join(str(x) for x in verr.absolute_path) or "<root>"
            errors.append(f"{rel} [{loc}]: {verr.message}")
        dev_id = data.get("id", "")
        if dev_id != dp.stem:
            errors.append(f"{rel}: device id '{dev_id}' must match filename stem '{dp.stem}'")
        skill_rel = data.get("skill", "")
        if skill_rel and not (ROOT / skill_rel / "SKILL.md").is_file():
            errors.append(f"{rel}: linked skill file '{skill_rel}/SKILL.md' does not exist")
        known_devices[dev_id] = data

    if args.games:
        target_dirs = [games_dir / slug for slug in args.games]
    else:
        target_dirs = sorted(p for p in games_dir.iterdir() if p.is_dir() and not p.name.startswith("."))

    validated_games = 0
    for gdir in target_dirs:
        if gdir.is_symlink() or any(p.is_symlink() for p in gdir.rglob("*")):
            errors.append(f"games/{gdir.name}: symbolic links are not supported")
            continue
        if not gdir.is_dir():
            errors.append(f"games/{gdir.name}: game directory not found")
            continue

        manifest_path = gdir / "manifest.json"
        rel_manifest = manifest_path.relative_to(games_dir.parent)
        if not manifest_path.is_file():
            errors.append(f"{rel_manifest}: missing required manifest.json")
            continue

        try:
            manifest = load_json(manifest_path)
        except Exception as exc:
            errors.append(f"{rel_manifest}: invalid JSON ({exc})")
            continue

        for verr in game_validator.iter_errors(manifest):
            loc = ".".join(str(x) for x in verr.absolute_path) or "<root>"
            errors.append(f"{rel_manifest} [{loc}]: {verr.message}")

        if manifest.get("id") != gdir.name:
            errors.append(f"{rel_manifest}: manifest id '{manifest.get('id')}' must match folder 'games/{gdir.name}'")

        seen_profiles: set[str] = set()
        for dev_entry in manifest.get("devices", []):
            prof = dev_entry.get("profile", "")
            if prof in seen_profiles:
                errors.append(f"{rel_manifest}: duplicate device profile '{prof}'")
            seen_profiles.add(prof)
            if prof not in known_devices:
                errors.append(
                    f"{rel_manifest}: unknown device profile '{prof}' (expected one of {sorted(known_devices)})"
                )

        entry_rel = manifest.get("engine", {}).get("entry")
        if entry_rel and not game_file(gdir, entry_rel):
            errors.append(f"{rel_manifest}: engine.entry '{entry_rel}' not found in games/{gdir.name}/")

        media = manifest.get("media", {})
        for field in ("icon", "cover", "trailer"):
            val = media.get(field)
            if val:
                fpath = gdir / val
                if not game_file(gdir, val):
                    errors.append(f"{rel_manifest}: media.{field} '{val}' not found in games/{gdir.name}/")
                elif field == "trailer" and fpath.stat().st_size > 8 * 1024 * 1024:
                    errors.append(
                        f"{rel_manifest}: media.trailer '{val}' exceeds 8 MiB storefront limit "
                        f"({fpath.stat().st_size / (1024 * 1024):.2f} MiB)"
                    )

        for shot in media.get("screenshots", []):
            if not game_file(gdir, shot):
                errors.append(f"{rel_manifest}: media.screenshots entry '{shot}' not found in games/{gdir.name}/")

        prompts_doc = manifest.get("ai_disclosure", {}).get("prompts_doc")
        if prompts_doc and not game_file(gdir, prompts_doc):
            errors.append(f"{rel_manifest}: ai_disclosure.prompts_doc '{prompts_doc}' not found in games/{gdir.name}/")

        cloud = manifest.get("cloud")
        if isinstance(cloud, dict):
            boards = cloud.get("leaderboards") or []
            slots = (cloud.get("saves") or {}).get("slots") or []
            if boards and "progress" not in slots:
                errors.append(
                    f"{rel_manifest}: cloud.saves.slots must include 'progress' when cloud.leaderboards is declared"
                )
            seen_board_ids: set[str] = set()
            seen_board_fields: set[str] = set()
            primary_count = 0
            for b in boards:
                bid = b.get("id", "")
                bfield = b.get("field", "")
                if bid in seen_board_ids:
                    errors.append(f"{rel_manifest}: duplicate cloud.leaderboards id '{bid}'")
                seen_board_ids.add(bid)
                if bfield in seen_board_fields:
                    errors.append(f"{rel_manifest}: duplicate cloud.leaderboards field '{bfield}'")
                seen_board_fields.add(bfield)
                if b.get("primary") is True:
                    primary_count += 1
            if primary_count > 1:
                errors.append(f"{rel_manifest}: cloud.leaderboards may mark at most 1 board 'primary': true")

        check_font_licenses(gdir, errors)
        check_source_hygiene(gdir, errors)
        validated_games += 1

    if errors:
        print(f"\nManifest & asset check FAILED with {len(errors)} error(s):", file=sys.stderr)
        for e in errors:
            print(f"  [FAIL] {e}", file=sys.stderr)
        return 1

    print(
        f"[OK] Checked 3 JSON schemas, {len(known_devices)} device profiles, "
        f"and {validated_games} game manifest(s) + asset hygiene with 0 errors."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
