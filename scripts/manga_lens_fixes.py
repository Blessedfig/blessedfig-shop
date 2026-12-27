#!/usr/bin/env python3
"""Add per-series lens corrections (scripts/manga/lens_fixes.json) to manga-guide/realign.json as 'lens_fixes'.
The changes that checking the evidence brought (scripts/manga/evidence/) are added to them. The page applies them at load time (applyRealign), after deep entries replace quick reads; data.json is never edited.
Dec 5, 2026: the Naturalism audit (/home/claude/audits/manga_naturalism.md): 56 drops, 7 stance/strength fixes.
Re-run after deep/realign/merge.py, then scripts/guide_slim.py."""

import json
import os

from manga_evidence import evidence, fixes

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fx = json.load(open(os.path.join(ROOT, 'scripts/manga/lens_fixes.json')))
p = os.path.join(ROOT, 'manga-guide/realign.json')
a = json.load(open(p))
a['lens_fixes'] = {k: {kk: v[kk] for kk in ('lenses_drop', 'lenses_fix') if v.get(kk)} for k, v in fx.items()}
for k, rows in evidence().items():
    if more := fixes(rows):
        have = a['lens_fixes'].setdefault(k, {})
        for kk, v in more.items():
            have[kk] = have.get(kk, []) + v
json.dump(a, open(p, 'w'), ensure_ascii=False, separators=(',', ':'))
print('lens_fixes', len(a['lens_fixes']))
