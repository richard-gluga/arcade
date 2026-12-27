#!/usr/bin/env python3
"""
Compile validated device profiles and game manifests into site/catalog.json,
then verify the output against schemas/catalog.schema.json.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

from jsonschema import Draft202012Validator
from referencing import Registry, Resource

ROOT = Path(__file__).resolve().parent.parent
SCHEMAS_DIR = ROOT / "schemas"
DEVICES_DIR = SCHEMAS_DIR / "devices"
GAMES_DIR = ROOT / "games"
DIST_DIR = ROOT / "build" / "dist"


def load_json(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def git_head_sha() -> str:
    try:
        out = subprocess.check_output(
            ["git", "-C", str(ROOT), "rev-parse", "HEAD"],
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        if len(out) >= 7:
            return out
    except Exception:
        pass
    return "0000000"


def sha256_of(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def resolve_created_at(slug: str, manifest: dict) -> str:
    explicit = manifest.get("created_at")
    if isinstance(explicit, str) and explicit.strip():
        return explicit.strip()
    try:
        lines = subprocess.check_output(
            ["git", "-C", str(ROOT), "log", "--reverse", "--format=%aI", "--", f"games/{slug}"],
            stderr=subprocess.DEVNULL,
            text=True,
        ).splitlines()
        if lines:
            dt = datetime.fromisoformat(lines[0].strip()).astimezone(timezone.utc)
            return dt.strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        pass
    return "1970-01-01T00:00:00Z"


def main() -> int:
    parser = argparse.ArgumentParser(description="Build storefront catalog.json from schemas and game manifests.")
    parser.add_argument(
        "--output",
        default=str(ROOT / "build" / "dist" / "catalog.json"),
        help="Output path for compiled catalog.json (default: build/dist/catalog.json).",
    )
    parser.add_argument(
        "--repo-url",
        default="https://opensloparcade.com/source",
        help="Repository URL for source and feature requests. The project link redirects to GitHub.",
    )
    parser.add_argument(
        "--release-base-url",
        default="",
        help="Optional base URL for release binary downloads (e.g. https://github.com/<org>/<repo>/releases/latest/download).",
    )
    args = parser.parse_args()

    devices = [load_json(dp) for dp in sorted(DEVICES_DIR.glob("*.json"))]
    games_entries = []

    repo_url = args.repo_url.rstrip("/")
    release_base = args.release_base_url.rstrip("/") or f"{repo_url}/releases/latest/download"

    for gdir in sorted(p for p in GAMES_DIR.iterdir() if p.is_dir() and not p.name.startswith(".")):
        manifest_path = gdir / "manifest.json"
        if not manifest_path.is_file():
            continue
        manifest = load_json(manifest_path)
        slug = manifest["id"]

        downloads = []
        for candidate in (
            DIST_DIR / f"{slug}-rg477v-release.apk",
            DIST_DIR / f"{slug}-rg477v-debug.apk",
        ):
            if candidate.is_file():
                downloads.append(
                    {
                        "platform": "android",
                        "device_profile": "rg477v",
                        "url": f"{release_base}/{candidate.name}",
                        "sha256": sha256_of(candidate),
                        "size_bytes": candidate.stat().st_size,
                    }
                )
                break

        issue_title = quote(f"[game:{slug}] Feature idea: ")
        entry = {
            "manifest": manifest,
            "source_path": f"games/{slug}",
            "discussions_term": f"game:{slug}",
            "feature_issue_url": f"{repo_url}/issues/new?labels=feature-idea&title={issue_title}",
            "downloads": downloads,
        }
        if "web" in manifest.get("platforms", []):
            entry["web_play_url"] = f"/play/{slug}/index.html"
        games_entries.append(entry)

    # Order games newest-first (oldest at the bottom) by initial creation timestamp
    games_entries.sort(
        key=lambda e: (resolve_created_at(e["manifest"]["id"], e["manifest"]), e["manifest"]["id"]),
        reverse=True,
    )

    catalog = {
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "commit_sha": git_head_sha(),
        "repo_url": repo_url,
        "devices": devices,
        "games": games_entries,
    }

    # Validate against catalog.schema.json with modern referencing.Registry
    catalog_schema = load_json(SCHEMAS_DIR / "catalog.schema.json")
    device_schema = load_json(SCHEMAS_DIR / "device-profile.schema.json")
    game_schema = load_json(SCHEMAS_DIR / "game-manifest.schema.json")
    registry = Registry().with_resources(
        [
            (catalog_schema["$id"], Resource.from_contents(catalog_schema)),
            (device_schema["$id"], Resource.from_contents(device_schema)),
            (game_schema["$id"], Resource.from_contents(game_schema)),
            ("device-profile.schema.json", Resource.from_contents(device_schema)),
            ("game-manifest.schema.json", Resource.from_contents(game_schema)),
        ]
    )
    validator = Draft202012Validator(catalog_schema, registry=registry)
    errs = list(validator.iter_errors(catalog))
    if errs:
        for e in errs:
            loc = ".".join(str(x) for x in e.absolute_path) or "<root>"
            print(f"[FAIL] catalog.json [{loc}]: {e.message}", file=sys.stderr)
        return 1

    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(catalog, indent=2) + "\n", encoding="utf-8")
    print(f"[OK] Built validated catalog -> {out_path} ({len(devices)} device profiles, {len(games_entries)} games).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
