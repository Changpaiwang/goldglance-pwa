"""Apply the GoldGlance title policy before publishing a video feed."""
import html
import json
import re
import sys
import unicodedata
from pathlib import Path

RULES = Path(__file__).with_name("video-title-rules.txt")
PATTERNS = [
    re.compile(line, re.IGNORECASE)
    for line in RULES.read_text(encoding="utf-8").splitlines()
    if line and not line.startswith("#")
]
ZERO_WIDTH = dict.fromkeys(map(ord, "\u200b\u200c\u200d\u2060\ufeff"))
ENGLISH_FALLBACK_LOCALES = ("ja", "th", "ar", "hi", "id", "tr", "vi")


def use_english_fallback(by_locale):
    for locale in ENGLISH_FALLBACK_LOCALES:
        by_locale[locale] = by_locale["en"]


def allowed(title, channel=""):
    normalized = unicodedata.normalize("NFKC", html.unescape(title)).translate(ZERO_WIDTH)
    return bool(normalized.strip()) and channel.strip().casefold() != "fxempire" and not any(
        pattern.search(normalized) for pattern in PATTERNS
    )


def feed_lists(payload):
    if not isinstance(payload, dict):
        raise ValueError("expected a feed object")
    if not {"videos", "byLocale", "hodaOriginals"} & payload.keys():
        raise ValueError("missing all video lists")
    for key in ("videos", "hodaOriginals"):
        if key in payload:
            yield key, payload[key]
    for locale, rows in payload.get("byLocale", {}).items():
        yield f"byLocale.{locale}", rows


def violations(payload):
    for name, rows in feed_lists(payload):
        if not isinstance(rows, list):
            raise ValueError(f"{name}: expected a list")
        for index, video in enumerate(rows):
            if not allowed(video["title"], video.get("channel", "")):
                yield f"{name}[{index}] {video.get('id', '')}: {video['title']}"
    by_locale = payload.get("byLocale", {})
    english = by_locale.get("en")
    if not english:
        yield "byLocale.en: missing English fallback videos"
    for locale in ENGLISH_FALLBACK_LOCALES:
        rows = by_locale.get(locale)
        if rows == english and english:
            continue
        if not rows or all(row in (english or []) for row in rows):
            yield f"byLocale.{locale}: expected the complete English fallback list in the same order"
            continue
        for row in rows:
            if row not in (english or []):
                yield f"byLocale.{locale} unreviewed language group {row.get('id', '')}: {row['title']}"


def validate(payload):
    problems = list(violations(payload))
    if problems:
        raise ValueError("\n".join(problems))


if __name__ == "__main__":
    for arg in sys.argv[1:]:
        path = Path(arg)
        content = path.read_text(encoding="utf-8").strip()
        if path.suffix == ".js":
            content = content.removeprefix("export default ").removesuffix(";")
        validate(json.loads(content))
        print(f"PASS {path}")
