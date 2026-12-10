#!/usr/bin/env python3
"""Merge review batches of shown / purpose / why into scripts/classics/shown.json.

Each batch file is {slug: {"rows": [[shown, purpose, why], ...]}} in the same row order as the entry's content.
    python3 scripts/classics/merge_shown.py OUT_DIR
"""

import glob
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SHOWN_FILE = ROOT / 'scripts' / 'classics' / 'shown.json'


def entries():
    for d in ('entries', 'newer', 'short'):
        for f in sorted(glob.glob(str(ROOT / 'scripts' / 'classics' / d / '*.json'))):
            yield from json.load(open(f, encoding='utf-8'))


def main(out_dir):
    shown = json.loads(SHOWN_FILE.read_text(encoding='utf-8')) if SHOWN_FILE.exists() else {}
    by_slug = {e['slug']: e for e in entries()}
    added = 0
    for f in sorted(glob.glob(f'{out_dir}/*.json')):
        for slug, r in json.load(open(f, encoding='utf-8')).items():
            e = by_slug[slug]
            cats = [c[0] for c in e['content']]
            assert len(r['rows']) == len(cats), slug
            shown[slug] = {cat: row for cat, row in zip(cats, r['rows'], strict=True)}
            added += 1
    text = json.dumps(dict(sorted(shown.items())), ensure_ascii=False, indent=1) + '\n'
    SHOWN_FILE.write_text(text, encoding='utf-8')
    print(added, 'books merged;', len(shown), 'in', SHOWN_FILE.name)


if __name__ == '__main__':
    main(sys.argv[1])
