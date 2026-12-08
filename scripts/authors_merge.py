"""Merge author notes from scripts/classics/authors_new/*.json into authors.js, which the Classics and School
Reading guides each serve (classics-guide/authors.js is the master; school-guide/authors.js is written as a copy
of it). Adds only authors and books not already there. Re-runnable.
    python3 scripts/authors_merge.py"""

import glob
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
p = ROOT / 'classics-guide' / 'authors.js'
s = p.read_text(encoding='utf-8')
A, W = {}, {}
for f in sorted(glob.glob(str(ROOT / 'scripts/classics/authors_new/*.json'))):
    d = json.load(open(f))
    for k, v in d.get('AUTHORS', {}).items():
        A.setdefault(k, v)
    for k, v in d.get('WHY', {}).items():
        W.setdefault(k, v)
iA, iW = s.index('window.AUTHORS = {'), s.index('window.WHY = {')
endA, endW = s.index('\n};', iA), s.index('\n};', iW)
keys = lambda t: {
    json.loads(m) if m.startswith('"') else m.strip("'").replace("\\'", "'")
    for m in re.findall(r'^\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')\s*:', t, re.M)
}
exA, exW = keys(s[iA:endA]), keys(s[iW:endW])
js = lambda x: json.dumps(x, ensure_ascii=False)
newA = [f'  {js(k)}: {js(v)}' for k, v in A.items() if k not in exA]
newW = [f'  {js(k)}: {js(v)}' for k, v in W.items() if k not in exW]
if newW:
    s = s[:endW] + ',\n' + ',\n'.join(newW) + s[endW:]
if newA:
    s = s[:endA] + ',\n' + ',\n'.join(newA) + s[endA:]
p.write_text(s, encoding='utf-8')
(ROOT / 'school-guide' / 'authors.js').write_text(s, encoding='utf-8')
print('authors_merge: added', len(newA), 'authors,', len(newW), 'book notes')
