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
A, L, W, S = {}, {}, {}, {}
for f in sorted(glob.glob(str(ROOT / 'scripts/classics/authors_new/*.json'))):
    d = json.load(open(f))
    for k, v in d.get('AUTHORS', {}).items():
        A.setdefault(k, v)
    for k, v in d.get('LIFE_SOURCES', {}).items():
        L.setdefault(k, v)
    for k, v in d.get('WHY', {}).items():
        W.setdefault(k, v)
    for k, v in d.get('WHY_SOURCES', {}).items():
        S.setdefault(k, v)
iA, iL = s.index('window.AUTHORS = {'), s.index('window.LIFE_SOURCES = {')
iW, iS = s.index('window.WHY = {'), s.index('window.WHY_SOURCES = {')
endA, endL, endW, endS = (s.index('\n};', i) for i in (iA, iL, iW, iS))
keys = lambda t: {
    json.loads(m) if m.startswith('"') else m.strip("'").replace("\\'", "'")
    for m in re.findall(r'^\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')\s*:', t, re.M)
}
exA, exL, exW, exS = keys(s[iA:endA]), keys(s[iL:endL]), keys(s[iW:endW]), keys(s[iS:endS])
js = lambda x: json.dumps(x, ensure_ascii=False)
newA = [f'  {js(k)}: {js(v)}' for k, v in A.items() if k not in exA]
newL = [f'  {js(k)}: {js(v)}' for k, v in L.items() if k not in exL]
newW = [f'  {js(k)}: {js(v)}' for k, v in W.items() if k not in exW]
newS = [f'  {js(k)}: {js(v)}' for k, v in S.items() if k not in exS]
if newS:
    s = s[:endS] + ',\n' + ',\n'.join(newS) + s[endS:]
if newW:
    s = s[:endW] + ',\n' + ',\n'.join(newW) + s[endW:]
if newL:
    s = s[:endL] + ',\n' + ',\n'.join(newL) + s[endL:]
if newA:
    s = s[:endA] + ',\n' + ',\n'.join(newA) + s[endA:]
p.write_text(s, encoding='utf-8')
(ROOT / 'school-guide' / 'authors.js').write_text(s, encoding='utf-8')
print('authors_merge: added', len(newA), 'authors,', len(newW), 'book notes')
