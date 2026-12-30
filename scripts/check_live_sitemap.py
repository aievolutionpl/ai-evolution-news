#!/usr/bin/env python3
"""Read-only preflight: refuse to drop live URLs on an outdated deployment."""
import argparse
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://aievolutionnews.live"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def urls(content: bytes) -> set[str]:
    root = ET.fromstring(content)
    if root.tag != f"{{{NS['s']}}}urlset":
        raise ValueError("Expected a sitemap urlset")
    values = {loc.text.strip() for loc in root.findall("s:url/s:loc", NS) if loc.text}
    if not values or any(urlsplit(u).scheme != "https" or urlsplit(u).netloc != "aievolutionnews.live" for u in values):
        raise ValueError("Expected non-empty canonical site URLs")
    return values


def reviewed_destinations(text: str) -> dict[str, str]:
    approved = {}
    for line in text.splitlines():
        fields = line.strip().split()
        if len(fields) == 3 and fields[0].startswith("/news/") and fields[1].startswith("/news/") and fields[2] == "301":
            approved[SITE + fields[0]] = SITE + fields[1]
    return approved


def missing_live(live: set[str], candidate: set[str], aliases: dict[str, str]) -> set[str]:
    return {u for u in live - candidate if aliases.get(u) not in candidate}


def self_test():
    a, b, c = [f"{SITE}/news/{n}-story/" for n in (1, 2, 3)]
    assert missing_live({a, b}, {a, b, c}, {}) == set()
    assert missing_live({a, b}, {a, c}, {}) == {b}
    assert missing_live({a, b}, {a, c}, {b: c}) == set()
    assert missing_live({a, b}, {a}, {b: c}) == {b}
    assert reviewed_destinations("/news/2-story/ /news/3-story/ 301") == {b: c}
    print("Deployment sitemap preflight tests: PASS")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--live-sitemap", type=Path, help="saved public XML instead of a network request")
    ap.add_argument("--test", action="store_true", help="run offline regression tests")
    args = ap.parse_args()
    if args.test:
        self_test()
        return 0
    try:
        candidate = urls((ROOT / "sitemap.xml").read_bytes())
        if args.live_sitemap:
            live = urls(args.live_sitemap.read_bytes())
        else:
            with urllib.request.urlopen(SITE + "/sitemap.xml", timeout=15) as resp:
                live = urls(resp.read(4_000_000))
        aliases = reviewed_destinations((ROOT / "_redirects").read_text())
        missing = missing_live(live, candidate, aliases)
    except (OSError, ValueError, ET.ParseError) as exc:
        print(f"Cannot verify production sitemap: {exc}", file=sys.stderr)
        return 2
    print(f"Live: {len(live)} URLs; candidate: {len(candidate)} URLs; missing without reviewed redirect: {len(missing)}")
    if missing:
        for url in sorted(missing):
            print(url)
        print("STOP: reconcile the newer production content before deploying.", file=sys.stderr)
        return 1
    print("Sitemap coverage preflight: PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
