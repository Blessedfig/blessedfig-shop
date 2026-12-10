#!/usr/bin/env python3
"""Put the manga reviews' "how it's shown" and "purpose" judgments into manga-guide/realign.json.

The judgments live in scripts/manga/shown.json, {id: {category: [shown, purpose, why]}}, beside the reviews rather
than inside them (scripts/codebook/age-rule.md). realign.json gets {id: {category: [shown, purpose]}} under "shown",
which the page and the Book Guide apply on load; the one-line reasons go under "shown_why", which only the
per-series write-up files carry (scripts/manga_slim.py). Run before manga_slim.py (`scripts/build.sh manga` does).
"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'scripts', 'manga', 'shown.json')
REALIGN = os.path.join(ROOT, 'manga-guide', 'realign.json')


def main():
    src = json.load(open(SRC, encoding='utf-8')) if os.path.exists(SRC) else {}
    a = json.load(open(REALIGN, encoding='utf-8'))
    a['shown'] = {k: {cat: row[:2] for cat, row in rows.items()} for k, rows in sorted(src.items())}
    a['shown_why'] = {
        k: {cat: row[2] for cat, row in rows.items() if len(row) > 2 and row[2]}
        for k, rows in sorted(src.items())
    }
    json.dump(a, open(REALIGN, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(src), 'series with shown and purpose')


if __name__ == '__main__':
    main()
