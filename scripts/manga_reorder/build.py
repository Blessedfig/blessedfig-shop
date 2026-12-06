import json
import re

d = json.load(open('/home/claude/blessedfig-shop/manga-guide/data.json'))
r = json.load(open('/home/claude/blessedfig-shop/manga-guide/realign.json'))
PTS = {'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0}
# publisher -> supplier (from claude/manga-suppliers.md). DMP imprints avoided. Digital-only skipped.
SUP = [
    (r'^(viz|viz media|sublime|shonen jump|udon)', 'Simon & Schuster (VIZ)'),
    (r'^(yen press|yen on|ize press|j-novel club)', 'Hachette (Yen Press)'),
    (
        r'^(kodansha|vertical|seven seas|ghost ship|dark horse|tokyopop|square enix|titan|del rey|drawn|oni|boom|idw|dc)',
        'Penguin Random House',
    ),
    (r'^(one peace)', 'IPG'),
    (r'^(june|juné|801 media|digital manga)', 'AVOID (Digital Manga)'),
]


def supplier(pubs):
    for p in pubs or []:
        n = p['name'].strip().lower()
        for pat, s in SUP:
            if re.match(pat, n):
                return s, p['name']
    return None, None


# frames (traditions)
RS = r['series']


def grades(s):
    e = s['entry']
    g = {}
    for f in e.get('frames') or []:
        if f.get('grade') in PTS:
            g[f['frame']] = f['grade']
    x = RS.get(str(s['id'])) or {}
    for f in x.get('frames_add', []):
        if f.get('grade') in PTS:
            g[f['frame']] = f['grade']
    for f in x.get('frames_fix', []) if isinstance(x.get('frames_fix'), list) else []:
        if f.get('grade') in PTS and f.get('frame'):
            g[f['frame']] = f['grade']
    return g


TRAD = list(d['frames']) + list(r['frames'])
# default mix: 2020 US Religion Census, Langlade County congregations (per 100 residents) + the rest spread evenly
known = {'Catholic': 32.8, 'Lutheran': 13.8, 'Non-denominational Evangelical': 2.6}
rest = 100 - sum(known.values())
others = [t for t in TRAD if t not in known]
MIX = {t: known.get(t, rest / len(others)) for t in TRAD}
rows = []
adult = []
pops = sorted(s.get('popularity') or 0 for s in d['series'])


def pct(p):
    import bisect

    return bisect.bisect_left(pops, p) / len(pops)


for s in d['series']:
    if not s.get('entry'):
        continue
    sup, pub = supplier(s.get('publishers'))
    if not sup or sup.startswith('AVOID'):
        continue
    g = grades(s)
    if not g:
        continue
    w = sum(MIX[t] for t in g)
    fit = sum(MIX[t] * PTS[v] for t, v in g.items()) / w
    p = pct(s.get('popularity') or 0)
    score = round(100 * (0.5 * fit / 4 + 0.5 * p), 1)
    tops = [t for t, v in g.items() if v == 'A']
    row = dict(
        title=s['title'],
        year=s.get('year'),
        status=(s.get('status') or '').title(),
        volumes=s.get('volumes'),
        publisher=pub,
        supplier=sup,
        fit=round(fit, 2),
        popularity_pct=round(100 * p),
        score=score,
        a_for=len(tops),
        catholic=g.get('Catholic', ''),
        lutheran=g.get('Lutheran', ''),
        evangelical=g.get('Non-denominational Evangelical', ''),
        secular_h=g.get('Secular humanist', ''),
        nothing=g.get('Nothing in particular', ''),
        id=s['id'],
        g=g,
        adult=bool(s.get('adult')),
    )
    (adult if row['adult'] else rows).append(row)
rows.sort(key=lambda x: -x['score'])
adult.sort(key=lambda x: -x['popularity_pct'])
print(len(rows), 'orderable all-ages series;', len(adult), '18+')
json.dump(
    {'rows': rows, 'adult': adult, 'mix': MIX, 'trad': TRAD}, open('/home/claude/reorder/out.json', 'w')
)
for x in rows[:15]:
    print(x['score'], x['title'], x['supplier'], x['fit'], x['popularity_pct'])
