#!/usr/bin/env python
"""Generate Jed-compatible `messages.json` language packs from gettext `.po`.

Superset frontend expects language packs at:
  superset/translations/<lang>/LC_MESSAGES/messages.json

Format is a Jed language pack:
  {
    "domain": "superset",
    "locale_data": {
      "superset": {
        "": {"domain": "superset", "lang": "ru", "plural_forms": "..."},
        "Some key": ["Перевод"],
        "Plural key": ["Plural source", "Ед.", "Мн.", ...],
        "context\u0004Key": ["Перевод"]
      }
    }
  }

This script is intentionally dependency-light and uses Babel (already in
requirements) to parse `.po` files.
"""

from __future__ import annotations

import argparse
import ast
import json
import os
import re
from pathlib import Path
from typing import Any, Iterator


def _unescape_po_string(s: str) -> str:
    """Unescape a PO-quoted string fragment (without surrounding quotes)."""
    # PO files use C-like escapes. Using `ast.literal_eval` preserves already
    # decoded Unicode characters and handles standard escapes (\n, \", \\).
    try:
        return ast.literal_eval(f'"{s}"')
    except Exception:
        # As a safe fallback, return the raw fragment.
        return s


def _parse_po_quoted(line: str) -> str:
    line = line.strip()
    if not (line.startswith('"') and line.endswith('"')):
        return ""
    return _unescape_po_string(line[1:-1])


def _iter_po_entries(po_text: str) -> Iterator[dict[str, Any]]:
    """Yield parsed PO entries.

    Minimal parser that supports msgctxt/msgid/msgid_plural/msgstr/msgstr[n]
    with multi-line quoted strings.
    """

    entry: dict[str, Any] = {
        "msgctxt": None,
        "msgid": None,
        "msgid_plural": None,
        "msgstr": None,
        "msgstr_plural": {},
    }
    active: tuple[str, int | None] | None = None  # (field, plural_index)

    def flush() -> dict[str, Any] | None:
        nonlocal entry, active
        if entry.get("msgid") is None:
            return None
        out = entry
        entry = {
            "msgctxt": None,
            "msgid": None,
            "msgid_plural": None,
            "msgstr": None,
            "msgstr_plural": {},
        }
        active = None
        return out

    for raw_line in po_text.splitlines():
        line = raw_line.strip()
        if not line:
            flushed = flush()
            if flushed is not None:
                yield flushed
            continue
        if line.startswith("#"):
            continue

        if line.startswith("msgctxt "):
            entry["msgctxt"] = _parse_po_quoted(line[len("msgctxt ") :])
            active = ("msgctxt", None)
            continue

        if line.startswith("msgid_plural "):
            entry["msgid_plural"] = _parse_po_quoted(
                line[len("msgid_plural ") :]
            )
            active = ("msgid_plural", None)
            continue

        if line.startswith("msgid "):
            entry["msgid"] = _parse_po_quoted(line[len("msgid ") :])
            active = ("msgid", None)
            continue

        if line.startswith("msgstr["):
            # msgstr[0] "..."
            idx_end = line.find("]")
            idx = int(line[len("msgstr[") : idx_end])
            rest = line[idx_end + 1 :].lstrip()
            entry["msgstr_plural"][idx] = _parse_po_quoted(rest)
            active = ("msgstr_plural", idx)
            continue

        if line.startswith("msgstr "):
            entry["msgstr"] = _parse_po_quoted(line[len("msgstr ") :])
            active = ("msgstr", None)
            continue

        # Continued quoted line
        if line.startswith('"') and line.endswith('"') and active is not None:
            frag = _parse_po_quoted(line)
            field, idx = active
            if field == "msgstr_plural" and idx is not None:
                entry["msgstr_plural"][idx] = entry["msgstr_plural"].get(idx, "") + frag
            else:
                entry[field] = (entry.get(field) or "") + frag
            continue

    flushed = flush()
    if flushed is not None:
        yield flushed


def _get_header_value_from_entry(entry: dict[str, Any], key: str) -> str | None:
    # Header is stored in msgstr for msgid == ""
    if entry.get("msgid") != "":
        return None
    raw = entry.get("msgstr") or ""
    for header_line in raw.split("\n"):
        if not header_line.strip():
            continue
        if ":" not in header_line:
            continue
        k, v = header_line.split(":", 1)
        if k.strip().lower() == key.strip().lower():
            return v.strip()
    return None


def _normalize_lang(lang: str | None) -> str:
    return (lang or "en").strip() or "en"


def _parse_nplurals(plural_forms: str) -> int:
    match = re.search(r"nplurals\s*=\s*(\d+)", plural_forms or "")
    if not match:
        return 2
    try:
        value = int(match.group(1))
        return value if value > 0 else 2
    except Exception:
        return 2


def po_to_jed_language_pack(
    po_path: Path,
    domain: str = "superset",
    *,
    identity: bool = False,
) -> dict[str, Any]:
    po_text = po_path.read_text(encoding="utf-8")
    entries = list(_iter_po_entries(po_text))

    header_entry = next((e for e in entries if e.get("msgid") == ""), None) or {}
    lang = _normalize_lang(_get_header_value_from_entry(header_entry, "Language"))
    plural_forms = (
        _get_header_value_from_entry(header_entry, "Plural-Forms")
        or _get_header_value_from_entry(header_entry, "plural-forms")
        or ""
    ).strip()
    nplurals = _parse_nplurals(plural_forms)

    domain_data: dict[str, Any] = {
        "": {
            "domain": domain,
            "lang": lang,
            "plural_forms": plural_forms,
        }
    }

    for entry in entries:
        msgid = entry.get("msgid")
        if msgid is None:
            continue
        # Skip header
        if msgid == "":
            continue

        msgctxt = entry.get("msgctxt")
        msgid_plural = entry.get("msgid_plural")

        key = f"{msgctxt}\u0004{msgid}" if msgctxt else msgid

        if msgid_plural:
            if identity:
                translations = [msgid if i == 0 else msgid_plural for i in range(nplurals)]
                domain_data[key] = [msgid_plural, *translations]
            else:
                plural_map: dict[int, str] = entry.get("msgstr_plural") or {}
                max_index = max(plural_map.keys(), default=-1)
                translations = [plural_map.get(i, "") for i in range(max_index + 1)]
                domain_data[key] = [msgid_plural, *translations]
        else:
            domain_data[key] = [msgid if identity else (entry.get("msgstr") or "")]

    return {
        "domain": domain,
        "locale_data": {
            domain: domain_data,
        },
    }


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate Jed `messages.json` packs from gettext `.po` files."
    )
    parser.add_argument(
        "--translations-dir",
        default="superset/translations",
        help="Path to `superset/translations`.",
    )
    parser.add_argument(
        "--domain",
        default="superset",
        help="Jed/gettext domain name.",
    )
    parser.add_argument(
        "--locale",
        action="append",
        default=[],
        help="Limit generation to specific locale(s) (e.g. --locale ru --locale kk).",
    )
    parser.add_argument(
        "--identity-locale",
        action="append",
        default=[],
        help=(
            "Generate pack(s) with identity translations (msgstr := msgid) for the given locale(s). "
            "Useful as a fallback when real translations are unavailable."
        ),
    )

    args = parser.parse_args()
    translations_dir = Path(args.translations_dir).resolve()

    if not translations_dir.exists():
        raise SystemExit(f"Translations dir not found: {translations_dir}")

    locales = args.locale
    identity_locales = set(args.identity_locale or [])

    generated = 0
    for locale_dir in sorted(translations_dir.iterdir()):
        if not locale_dir.is_dir():
            continue
        locale = locale_dir.name
        if locales and locale not in locales:
            continue

        po_path = locale_dir / "LC_MESSAGES" / "messages.po"
        if not po_path.exists():
            continue

        out_path = locale_dir / "LC_MESSAGES" / "messages.json"
        pack = po_to_jed_language_pack(
            po_path,
            domain=args.domain,
            identity=locale in identity_locales,
        )

        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(
            json.dumps(pack, ensure_ascii=False, indent=2, sort_keys=False) + "\n",
            encoding="utf-8",
        )
        generated += 1

    print(f"Generated {generated} messages.json pack(s) in {translations_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
