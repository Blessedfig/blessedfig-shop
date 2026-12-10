#!/usr/bin/env python3
"""Merge review batches of shown / purpose / why into scripts/manga/shown.json.

A batch input is a list of {"slug": <series id>, "content": [...]}; its result is
{slug: {"rows": [[shown, purpose, why], ...]}} in the same row order.
    python3 scripts/manga/merge_shown.py BATCH_DIR OUT_DIR
"""

import glob
import json
import os
import pathlib
import sys

SHOWN_FILE = pathlib.Path(__file__).resolve().parent / 'shown.json'


def main(batch_dir, out_dir):
    shown = json.loads(SHOWN_FILE.read_text(encoding='utf-8')) if SHOWN_FILE.exists() else {}
    added = 0
    for f in sorted(glob.glob(f'{out_dir}/*.json')):
        batch = {
            b['slug']: b
            for b in json.load(open(os.path.join(batch_dir, os.path.basename(f)), encoding='utf-8'))
        }
        for slug, r in json.load(open(f, encoding='utf-8')).items():
            cats = [c['category'] for c in batch[slug]['content']]
            assert len(r['rows']) == len(cats), slug
            shown[slug] = {cat: row for cat, row in zip(cats, r['rows'], strict=True)}
            added += 1
    SHOWN_FILE.write_text(
        json.dumps(dict(sorted(shown.items())), ensure_ascii=False, indent=1) + '\n', encoding='utf-8'
    )
    print(added, 'series merged;', len(shown), 'in', SHOWN_FILE.name)


if __name__ == '__main__':
    main(*sys.argv[1:3])
