"""Merge the four school-age band lists into one ranked list and mark which titles the guides already cover.

Reads research_notes/Top 500 school age books/{k2,g3_5,g6_8,g9_12}.md (board books stay separate, for First Books).
Writes scripts/top500/top500.csv and scripts/top500/top500.json.

Global order: each title's place within its band (rank / band size), so every band gets an equal share near the top.
A title found in two bands keeps its best place and lists both bands.
"""

import csv
import glob
import json
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
NOTES = pathlib.Path('/home/claude/research_notes/Top 500 school age books')
OUT = ROOT / 'scripts' / 'top500'
OUT.mkdir(exist_ok=True)
BANDS = [
    ('k2', 'K–2', ['Ranked list']),
    ('g3_5', '3–5', ['Ranked list']),
    ('g6_8', '6–8', ['Ranked list']),
    ('g9_12', '9–12', ['Ranked list', 'Runners-up']),
]


def norm(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    t = re.sub(r'\(.*?\)', '', t)
    t = re.sub(r'[*_]', '', t)
    t = re.sub(r'^(the|a|an) ', '', t.strip())
    t = re.sub(r'[^a-z0-9 ]+', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def tables(path, heads):
    lines = path.read_text().splitlines()
    rows, on, header = [], False, None
    for ln in lines:
        if ln.startswith('## '):
            on = any(ln[3:].startswith(h) for h in heads)
            header = None
            continue
        if not on or not ln.startswith('|'):
            continue
        cells = [c.strip() for c in ln.strip().strip('|').split('|')]
        if header is None:
            header = [c.lower() for c in cells]
            continue
        if set(ln) <= set('|-: '):
            continue
        rows.append(dict(zip(header, cells)))
    return rows


def col(r, *names):
    for k, v in r.items():
        if any(k.startswith(n) for n in names):
            return v
    return ''


have = {}
for f in glob.glob(str(ROOT / 'scripts/classics/entries/*.json')) + glob.glob(
    str(ROOT / 'scripts/classics/newer/*.json')
):
    for e in json.load(open(f)):
        have[norm(e['title'])] = 'classics' if '/entries/' in f else 'school'
for s in json.load(open(ROOT / 'manga-guide/data.slim.json'))['series']:
    if s.get('entry'):
        for t in (s.get('title'), s.get('romaji')):
            if t:
                have.setdefault(norm(t), 'manga')
# Titles the guides list under another name
ALIAS = {
    norm("Harry Potter and the Philosopher's Stone"): norm("Harry Potter and the Sorcerer's Stone"),
    '1984': norm('Nineteen Eighty-Four'),
    'demon slayer': norm('Demon Slayer: Kimetsu no Yaiba'),
    norm('Dr. Jekyll and Mr. Hyde'): norm('Strange Case of Dr Jekyll and Mr Hyde'),
}


def covered(k):
    if k in have:
        return have[k]
    for h, g in have.items():
        if g == 'manga' and k != h:
            continue  # 'frankenstein' vs 'frankenstein or the modern prometheus'; 'one piece vol 1' vs 'one piece'
        a, b = (k, h) if len(k) <= len(h) else (h, k)
        if len(a) >= 6 and b.startswith(a + ' '):
            return g
    return ''


merged = {}
for key, label, heads in BANDS:
    rows = [r for r in tables(NOTES / f'{key}.md', heads) if col(r, 'rank').isdigit()]
    n = len(rows)
    for r in rows:
        title = re.sub(r'[*_]', '', col(r, 'title')).strip()
        k = ALIAS.get(norm(title), norm(title))
        pos = int(col(r, 'rank')) / n
        x = merged.setdefault(
            k,
            {
                'title': title,
                'author': col(r, 'author'),
                'year': col(r, 'first pub'),
                'bands': [],
                'band_ranks': [],
                'pos': pos,
                'series': col(r, 'series'),
                'challenge': col(r, 'challenge'),
            },
        )
        x['bands'].append(label)
        x['band_ranks'].append(f'{label} #{col(r, "rank")}')
        if pos < x['pos']:
            x['pos'] = pos
            x['grade'] = col(r, 'grade', 'typical grade', 'grade band')
        x.setdefault('grade', col(r, 'grade', 'typical grade', 'grade band'))

ranked = sorted(merged.items(), key=lambda kv: kv[1]['pos'])[:500]
out = []
for i, (k, x) in enumerate(ranked, 1):
    cov = covered(k)
    if cov == 'manga' and 'vol' not in x['title'].lower():
        cov = ''  # only real manga volumes, not same-named books
    out.append(
        {
            'rank': i,
            'title': x['title'],
            'author': x['author'],
            'year': x['year'],
            'grade': x['grade'],
            'bands': ' / '.join(x['band_ranks']),
            'series': x['series'] if x['series'] not in ('—', '-', '') else '',
            'in_guide': cov,
            'challenge': x['challenge'] if x['challenge'] not in ('—', '-') else '',
        }
    )
json.dump(out, open(OUT / 'top500.json', 'w'), ensure_ascii=False, indent=1)
with open(OUT / 'top500.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(out[0]))
    w.writeheader()
    w.writerows(out)
cov = sum(1 for r in out if r['in_guide'])
print(
    f'{len(merged)} distinct titles; top {len(out)} written; {cov} already in a guide, {len(out) - cov} missing'
)
for b in ('K–2', '3–5', '6–8', '9–12'):
    rs = [r for r in out if r['bands'].startswith(b)]
    print(b, len(rs), 'missing', sum(1 for r in rs if not r['in_guide']))
