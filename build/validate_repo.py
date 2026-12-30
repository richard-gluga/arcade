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
     - Includes a succinct reverse-chronological changelog whose top entry matches
       manifest.version, and bumps manifest.version whenever shipped game files
       change relative to the baseline branch or directory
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
import configparser
import hashlib
import json
import re
import subprocess
import sys
from datetime import date, datetime, timedelta, timezone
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
SEMVER_RE = re.compile(r"^([0-9]+)\.([0-9]+)\.([0-9]+)(?:-([a-zA-Z0-9.-]+))?$")
HTML_TAG_RE = re.compile(r"</?[a-zA-Z][^>]*>")
ANDROID_PKG_RE = re.compile(r"^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2,}$")
GODOT_CONFIG_VER_RE = re.compile(r'(?m)^config/version="([^"]*)"')


def parse_android_export_preset_text(text: str) -> dict | None:
    """Extract Android package, versionCode, versionName, arm64, and permission flags from export_presets.cfg text."""
    cfg = configparser.ConfigParser(interpolation=None, delimiters=("=",))
    try:
        cfg.read_string(text)
    except configparser.Error:
        return None
    for sec in cfg.sections():
        if sec.endswith(".options"):
            continue
        if cfg.get(sec, "platform", fallback="").strip().strip('"') != "Android":
            continue
        opt = f"{sec}.options"
        if not cfg.has_section(opt):
            return {"missing_options": True}
        raw_pkg = cfg.get(opt, "package/unique_name", fallback="").strip().strip('"')
        raw_vname = cfg.get(opt, "version/name", fallback="").strip().strip('"')
        raw_vcode = cfg.get(opt, "version/code", fallback="").strip()
        vcode: int | None = int(raw_vcode) if raw_vcode.isdigit() else None
        arm64 = cfg.get(opt, "architectures/arm64-v8a", fallback="").strip().lower() == "true"
        internet = cfg.get(opt, "permissions/internet", fallback="").strip().lower() == "true"
        custom_perms = cfg.get(opt, "permissions/custom_permissions", fallback="").lower()
        return {
            "preset_name": cfg.get(sec, "name", fallback="").strip().strip('"'),
            "package": raw_pkg,
            "version_code": vcode,
            "raw_version_code": raw_vcode,
            "version_name": raw_vname,
            "arm64": arm64,
            "internet": internet or ("android.permission.internet" in custom_perms),
        }
    return None


def parse_godot_config_version(game_dir: Path) -> str | None:
    pg = game_dir / "project.godot"
    if not pg.is_file():
        return None
    try:
        m = GODOT_CONFIG_VER_RE.search(pg.read_text(encoding="utf-8"))
        return m.group(1) if m else None
    except UnicodeDecodeError:
        return None


def check_android_obtainium_preset(
    game_dir: Path,
    manifest: dict,
    rel_manifest: Path,
    seen_android_packages: dict[str, str],
    errors: list[str],
    require_strict_version: bool = False,
) -> dict | None:
    if "android" not in manifest.get("platforms", []):
        return None
    ep_path = game_dir / "export_presets.cfg"
    rel_ep = ep_path.relative_to(game_dir.parent.parent)
    if not ep_path.is_file():
        errors.append(f"{rel_manifest}: Android target requires {rel_ep} for reproducible APK & Obtainium metadata")
        return None
    try:
        ep_text = ep_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        errors.append(f"{rel_ep}: non-UTF-8 export_presets.cfg")
        return None

    info = parse_android_export_preset_text(ep_text)
    if not info or info.get("missing_options"):
        errors.append(f"{rel_ep}: missing [preset.N] / [preset.N.options] section for platform=\"Android\"")
        return None

    if not info["arm64"]:
        errors.append(f"{rel_ep}: Android export preset must enable architectures/arm64-v8a=true")

    pkg = info["package"]
    gid = manifest.get("id", game_dir.name)
    if not ANDROID_PKG_RE.fullmatch(pkg) or pkg.startswith(("org.godotengine.", "com.example.")):
        errors.append(
            f"{rel_ep}: package/unique_name '{pkg}' must be a valid reverse-domain Android application ID "
            "(e.g. 'com.opensloparcade.<slug>')"
        )
    elif pkg in seen_android_packages and seen_android_packages[pkg] != gid:
        errors.append(
            f"{rel_ep}: duplicate Android package/unique_name '{pkg}' already used by '{seen_android_packages[pkg]}' "
            "(Obtainium and Android require globally unique package IDs)"
        )
    else:
        seen_android_packages[pkg] = gid

    allow_net = bool(manifest.get("permissions", {}).get("network", False))
    if not allow_net and info["internet"]:
        errors.append(f"{rel_ep}: permissions/internet must remain disabled when manifest permissions.network is false")

    mver = manifest.get("version", "")
    vname = info["version_name"]
    vcode = info["version_code"]
    has_semver_vname = bool(vname and parse_semver(vname) is not None)
    if require_strict_version or has_semver_vname:
        if vcode is None or vcode < 1:
            errors.append(f"{rel_ep}: version/code must be an integer >= 1 for Android & Obtainium update tracking")
        if vname != mver:
            errors.append(
                f"{rel_ep}: Android version/name ('{vname}') must match manifest.version ('{mver}') "
                "so Obtainium does not enter an update loop"
            )
        gd_ver = parse_godot_config_version(game_dir)
        if gd_ver is not None and gd_ver != mver:
            errors.append(
                f"games/{gid}/project.godot: config/version ('{gd_ver}') must match manifest.version ('{mver}')"
            )
    return info


def _verify_android_preset_bump(
    cur_preset: dict | None,
    base_ep_text: str | None,
    manifest: dict,
    rel_manifest: Path,
    errors: list[str],
) -> None:
    if "android" not in manifest.get("platforms", []) or cur_preset is None:
        return
    mver = manifest.get("version", "")
    if cur_preset.get("version_name") != mver:
        errors.append(
            f"{rel_manifest}: updated Android game must align export_presets.cfg version/name "
            f"('{cur_preset.get('version_name')}') with manifest.version ('{mver}')"
        )
    cur_code = cur_preset.get("version_code")
    if cur_code is None or cur_code < 1:
        errors.append(f"{rel_manifest}: updated Android game must set integer version/code >= 1 in export_presets.cfg")
        return
    if not base_ep_text:
        return
    base_preset = parse_android_export_preset_text(base_ep_text)
    if not base_preset or base_preset.get("missing_options"):
        return
    base_pkg = base_preset.get("package", "")
    cur_pkg = cur_preset.get("package", "")
    if base_pkg and cur_pkg and base_pkg != cur_pkg:
        errors.append(
            f"{rel_manifest}: Android package/unique_name changed from '{base_pkg}' to '{cur_pkg}'; "
            "preserve the existing application ID so Obtainium and Android upgrades keep player saves"
        )
    base_code = base_preset.get("version_code") or 1
    if cur_code <= base_code:
        errors.append(
            f"{rel_manifest}: Android export_presets.cfg version/code ({cur_code}) must be incremented above "
            f"baseline ({base_code}) when updating a game"
        )


def parse_semver(ver: str) -> tuple[int, int, int, tuple[int, tuple[tuple[int, int | str], ...]]] | None:
    """Parse SemVer 2.0 into a tuple supporting exact precedence comparisons."""
    if not isinstance(ver, str):
        return None
    m = SEMVER_RE.fullmatch(ver.strip())
    if not m:
        return None
    major, minor, patch = int(m.group(1)), int(m.group(2)), int(m.group(3))
    pre = m.group(4)
    if pre is None:
        return (major, minor, patch, (1, ()))
    tokens: list[tuple[int, int | str]] = []
    for part in pre.split("."):
        if part.isdigit():
            tokens.append((0, int(part)))
        else:
            tokens.append((1, part))
    return (major, minor, patch, (0, tuple(tokens)))


def is_shipped_game_relpath(rel_in_game: str) -> bool:
    """Return True if a path inside games/<slug>/ affects the playable build or store media."""
    parts = [p for p in rel_in_game.replace("\\", "/").split("/") if p]
    if not parts or any(p.startswith(".") for p in parts):
        return False
    top = parts[0]
    if top in {"tests", "tools"}:
        return False
    if len(parts) == 1 and (top == "manifest.json" or top.lower().endswith(".md")):
        return False
    return True


def check_changelog(manifest: dict, rel_manifest: Path, errors: list[str]) -> None:
    changelog = manifest.get("changelog")
    if not isinstance(changelog, list) or not changelog:
        return

    cur_ver = manifest.get("version", "")
    top_ver = changelog[0].get("version", "") if isinstance(changelog[0], dict) else ""
    if top_ver != cur_ver:
        errors.append(
            f"{rel_manifest}: changelog[0].version ('{top_ver}') must match manifest.version ('{cur_ver}') "
            "— bump version and prepend a succinct changelog entry on every game update"
        )

    max_allowed_date = (datetime.now(timezone.utc) + timedelta(hours=14)).date()
    created_floor: date | None = None
    raw_created = manifest.get("created_at")
    if isinstance(raw_created, str) and len(raw_created) >= 10:
        try:
            created_floor = datetime.strptime(raw_created[:10], "%Y-%m-%d").date() - timedelta(days=1)
        except ValueError:
            created_floor = None

    seen_versions: set[str] = set()
    prev_sv = None
    prev_date: date | None = None

    for idx, entry in enumerate(changelog):
        if not isinstance(entry, dict):
            continue
        ever = entry.get("version", "")
        edate_raw = entry.get("date", "")
        echanges = entry.get("changes", [])

        if ever in seen_versions:
            errors.append(f"{rel_manifest}: duplicate changelog version '{ever}'")
        seen_versions.add(ever)

        sv = parse_semver(ever)
        if sv is None:
            errors.append(f"{rel_manifest}: changelog[{idx}].version '{ever}' is not valid SemVer")
        else:
            if prev_sv is not None and not (sv < prev_sv):
                errors.append(
                    f"{rel_manifest}: changelog versions must be strictly descending "
                    f"(entry {idx} '{ever}' is not older than '{changelog[idx - 1].get('version')}')"
                )
            prev_sv = sv

        try:
            parsed_date = datetime.strptime(edate_raw, "%Y-%m-%d").date()
            if parsed_date > max_allowed_date:
                errors.append(f"{rel_manifest}: changelog[{idx}].date '{edate_raw}' cannot be in the future")
            if created_floor is not None and parsed_date < created_floor:
                errors.append(
                    f"{rel_manifest}: changelog[{idx}].date '{edate_raw}' precedes game created_at '{raw_created[:10]}'"
                )
            if prev_date is not None and parsed_date > prev_date:
                errors.append(
                    f"{rel_manifest}: changelog dates must be reverse-chronological "
                    f"(entry {idx} '{edate_raw}' is newer than '{changelog[idx - 1].get('date')}')"
                )
            prev_date = parsed_date
        except (TypeError, ValueError):
            errors.append(f"{rel_manifest}: changelog[{idx}].date '{edate_raw}' is not a valid YYYY-MM-DD calendar date")

        if isinstance(echanges, list):
            for c_idx, bullet in enumerate(echanges):
                if isinstance(bullet, str) and HTML_TAG_RE.search(bullet):
                    errors.append(f"{rel_manifest}: changelog[{idx}].changes[{c_idx}] must be plain text without HTML tags")


def _file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(262144), b""):
            h.update(chunk)
    return h.hexdigest()


def _verify_bump_against_manifest(
    manifest: dict,
    base_manifest: dict,
    changed_shipped: list[str],
    rel_manifest: Path,
    errors: list[str],
) -> None:
    if not changed_shipped:
        return
    cur_ver = manifest.get("version", "")
    base_ver = base_manifest.get("version", "")
    cur_sv = parse_semver(cur_ver)
    base_sv = parse_semver(base_ver)
    sample = ", ".join(changed_shipped[:3]) + ("..." if len(changed_shipped) > 3 else "")
    if cur_sv is None or base_sv is None or not (cur_sv > base_sv):
        errors.append(
            f"{rel_manifest}: shipped game files changed ({sample}) without bumping manifest.version "
            f"above '{base_ver}' (current: '{cur_ver}') and prepending a changelog entry"
        )
        return

    base_changelog = base_manifest.get("changelog")
    cur_changelog = manifest.get("changelog")
    if isinstance(base_changelog, list) and base_changelog and isinstance(cur_changelog, list):
        base_versions = {e.get("version") for e in base_changelog if isinstance(e, dict)}
        cur_versions = {e.get("version") for e in cur_changelog if isinstance(e, dict)}
        missing_prior = sorted(v for v in base_versions if isinstance(v, str) and v not in cur_versions)
        if missing_prior:
            errors.append(
                f"{rel_manifest}: changelog removed prior published version(s) {missing_prior}; "
                "prepend new releases while preserving previous history"
            )


def check_directory_version_bump(
    game_dir: Path,
    base_game_dir: Path,
    manifest: dict,
    rel_manifest: Path,
    errors: list[str],
    cur_android_preset: dict | None = None,
) -> bool:
    base_manifest_path = base_game_dir / "manifest.json"
    if not base_game_dir.is_dir() or not base_manifest_path.is_file():
        return True  # Brand-new game
    try:
        base_manifest = load_json(base_manifest_path)
    except Exception:
        return False

    cur_files = {
        p.relative_to(game_dir).as_posix(): p
        for p in game_dir.rglob("*")
        if ".godot" not in p.parts and p.is_file() and is_shipped_game_relpath(p.relative_to(game_dir).as_posix())
    }
    base_files = {
        p.relative_to(base_game_dir).as_posix(): p
        for p in base_game_dir.rglob("*")
        if ".godot" not in p.parts and p.is_file() and is_shipped_game_relpath(p.relative_to(base_game_dir).as_posix())
    }
    changed: list[str] = []
    for rel_p in sorted(set(cur_files) | set(base_files)):
        cp = cur_files.get(rel_p)
        bp = base_files.get(rel_p)
        if cp is None or bp is None or cp.stat().st_size != bp.stat().st_size or _file_sha256(cp) != _file_sha256(bp):
            changed.append(rel_p)

    _verify_bump_against_manifest(manifest, base_manifest, changed, rel_manifest, errors)
    if changed:
        base_ep = base_game_dir / "export_presets.cfg"
        base_ep_text = base_ep.read_text(encoding="utf-8") if base_ep.is_file() else None
        _verify_android_preset_bump(cur_android_preset, base_ep_text, manifest, rel_manifest, errors)
    return bool(changed)


def resolve_default_git_base(repo_dir: Path) -> str | None:
    if not (repo_dir / ".git").exists():
        return None
    for candidate in ("origin/main", "main"):
        proc = subprocess.run(
            ["git", "-C", str(repo_dir), "merge-base", "HEAD", candidate],
            capture_output=True,
            text=True,
        )
        if proc.returncode == 0 and proc.stdout.strip():
            return proc.stdout.strip()
    proc = subprocess.run(
        ["git", "-C", str(repo_dir), "rev-parse", "--verify", "HEAD"],
        capture_output=True,
        text=True,
    )
    return proc.stdout.strip() if proc.returncode == 0 and proc.stdout.strip() else None


def check_git_version_bump(
    repo_dir: Path,
    base_ref: str,
    slug: str,
    manifest: dict,
    rel_manifest: Path,
    errors: list[str],
    cur_android_preset: dict | None = None,
) -> bool:
    cat = subprocess.run(
        ["git", "-C", str(repo_dir), "cat-file", "-e", f"{base_ref}:games/{slug}/manifest.json"],
        capture_output=True,
    )
    if cat.returncode != 0:
        return True  # Brand-new game not present in baseline ref
    try:
        raw_base = subprocess.check_output(
            ["git", "-C", str(repo_dir), "show", f"{base_ref}:games/{slug}/manifest.json"],
            stderr=subprocess.DEVNULL,
            text=True,
        )
        base_manifest = json.loads(raw_base)
    except Exception:
        return False

    diff_out = subprocess.check_output(
        ["git", "-C", str(repo_dir), "diff", "--name-only", base_ref, "--", f"games/{slug}"],
        stderr=subprocess.DEVNULL,
        text=True,
    ).splitlines()
    untracked_out = subprocess.check_output(
        ["git", "-C", str(repo_dir), "ls-files", "--others", "--exclude-standard", "--", f"games/{slug}"],
        stderr=subprocess.DEVNULL,
        text=True,
    ).splitlines()

    prefix = f"games/{slug}/"
    changed = sorted(
        {
            line[len(prefix):]
            for line in [*diff_out, *untracked_out]
            if line.startswith(prefix) and is_shipped_game_relpath(line[len(prefix):])
        }
    )
    _verify_bump_against_manifest(manifest, base_manifest, changed, rel_manifest, errors)
    if changed:
        base_ep_text: str | None = None
        ep_proc = subprocess.run(
            ["git", "-C", str(repo_dir), "show", f"{base_ref}:games/{slug}/export_presets.cfg"],
            capture_output=True,
            text=True,
        )
        if ep_proc.returncode == 0:
            base_ep_text = ep_proc.stdout
        _verify_android_preset_bump(cur_android_preset, base_ep_text, manifest, rel_manifest, errors)
    return bool(changed)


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
    parser.add_argument(
        "--base-games-dir",
        type=Path,
        default=None,
        help="Optional baseline games/ directory (e.g. trusted/games in CI) to enforce SemVer bumps on game updates.",
    )
    parser.add_argument(
        "--base-ref",
        default=None,
        help="Optional Git ref (defaults to merge-base with origin/main) to enforce SemVer bumps on local game updates.",
    )
    parser.add_argument(
        "--no-git-base",
        action="store_true",
        help="Skip automatic Git baseline version-bump comparison.",
    )
    args = parser.parse_args()
    games_dir = args.games_dir.absolute()
    if games_dir.is_symlink() or not games_dir.is_dir() or any(not re.fullmatch("[a-z0-9_]+", g) for g in args.games):
        parser.error("Invalid game folder or slug")
    base_games_dir: Path | None = None
    if args.base_games_dir is not None:
        base_games_dir = args.base_games_dir.absolute()
        if base_games_dir.is_symlink() or not base_games_dir.is_dir():
            parser.error("Invalid --base-games-dir")
    git_base_ref: str | None = None
    if base_games_dir is None and not args.no_git_base:
        if args.base_ref:
            git_base_ref = args.base_ref
        elif games_dir == GAMES_DIR.resolve():
            git_base_ref = resolve_default_git_base(ROOT)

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
    seen_android_packages: dict[str, str] = {}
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

        check_changelog(manifest, rel_manifest, errors)
        android_preset = check_android_obtainium_preset(
            gdir, manifest, rel_manifest, seen_android_packages, errors, require_strict_version=False
        )
        is_new_or_changed = False
        if base_games_dir is not None:
            is_new_or_changed = check_directory_version_bump(
                gdir, base_games_dir / gdir.name, manifest, rel_manifest, errors, android_preset
            )
        elif git_base_ref is not None:
            is_new_or_changed = check_git_version_bump(
                ROOT, git_base_ref, gdir.name, manifest, rel_manifest, errors, android_preset
            )
        if is_new_or_changed and android_preset is not None:
            # Ensure brand-new or updated Android games also satisfy strict Godot/preset alignment
            gd_ver = parse_godot_config_version(gdir)
            if gd_ver is not None and gd_ver != manifest.get("version", ""):
                errors.append(
                    f"games/{gdir.name}/project.godot: config/version ('{gd_ver}') must match "
                    f"manifest.version ('{manifest.get('version', '')}')"
                )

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
