#!/usr/bin/env python3
"""Add per-series lens corrections (scripts/manga/lens_fixes.json) to manga-guide/realign.json as 'lens_fixes'.
The page applies them at load time (applyRealign), after deep entries replace quick reads; data.json is never edited.
Dec 5, 2026: the Naturalism audit (/home/claude/audits/manga_naturalism.md): 56 drops, 7 stance/strength fixes.
Re-run after deep/realign/merge.py, then scripts/manga_slim.py."""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fx = json.load(open(os.path.join(ROOT, 'scripts/manga/lens_fixes.json')))
p = os.path.join(ROOT, 'manga-guide/realign.json')
a = json.load(open(p))
a['lens_fixes'] = {k: {kk: v[kk] for kk in ('lenses_drop', 'lenses_fix') if v.get(kk)} for k, v in fx.items()}
json.dump(a, open(p, 'w'), ensure_ascii=False, separators=(',', ':'))
print('lens_fixes', len(a['lens_fixes']))
