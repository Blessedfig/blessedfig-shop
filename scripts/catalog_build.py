"""Build the shared book catalog for The Book Guide (books/) from every guide's data.

    python3 scripts/catalog_build.py

Each guide stays a standalone site. This script reads their data files and writes:
  books/catalog.json  one compact row per book, for the main search page
  books/catalog.csv   the same rows as a spreadsheet anyone can download
Add a guide by adding it to GUIDES. Re-run after any guide's data changes.
"""

import csv
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'books'

# key, name, folder, data file, how its pages are linked
GUIDES = [
    ('manga', 'Manga Guide', 'manga-guide', 'data.slim.json'),
    ('classics', 'Classics Guide', 'classics-guide', 'data.slim.json'),
    ('school', 'School Reading Guide', 'school-guide', 'data.slim.json'),
    ('christmas', 'Christmas Guide', 'christmas-guide', 'data.slim.json'),
]

# Same age bands as the guides (BAND_CAPS and ageBand in guide-app/app.js)
BANDS = ['7+', '10+', '13+', '16+', '18+']
BAND_CAPS = {
    '7+': {
        'Violence': 3,
        'Fear and intensity': 3,
        'Sexuality and romance': 2,
        'Language': 2,
        'Substances': 2,
        'Mental health and self-harm': 2,
        'Imitable behavior': 3,
    },
    '10+': {
        'Violence': 4,
        'Fear and intensity': 5,
        'Sexuality and romance': 3,
        'Language': 3,
        'Substances': 3,
        'Mental health and self-harm': 4,
        'Imitable behavior': 4,
    },
    '13+': {
        'Violence': 6,
        'Fear and intensity': 6,
        'Sexuality and romance': 5,
        'Language': 5,
        'Substances': 4,
        'Mental health and self-harm': 5,
        'Imitable behavior': 5,
    },
    '16+': {
        'Violence': 8,
        'Fear and intensity': 8,
        'Sexuality and romance': 7,
        'Language': 8,
        'Substances': 7,
        'Mental health and self-harm': 7,
        'Imitable behavior': 7,
    },
}


# The age rule in scripts/codebook/age-rule.md, the same as ageBand() in guide-app/app.js.
SHOWN_LESS = {'brief': 2, 'plain': 1}
PURPOSEFUL = {'condemned', 'consequences'}
PURPOSE_FLOOR = '13+'


def counted(c):
    return max(0, (c.get('score') or 0) - SHOWN_LESS.get(c.get('shown'), 0))


def is_adult(s):
    return s.get('adult') is True or s.get('mdex_rating') == 'pornographic'


def age_band(s):
    e = s.get('entry')
    if not e:
        return ''
    if is_adult(s):
        return '18+'
    if s.get('age_unset'):
        return ''
    if s.get('age_set'):
        return s['age_set'][0]
    # some older reviews name the category "Sexuality and romance (incl. fan service, ...)"
    content = [{**c, 'category': (c.get('category') or '').split(' (')[0]} for c in e.get('content') or []]
    sc = {c['category']: counted(c) for c in content}
    i = BANDS.index(
        next(b for b in BANDS if b == '18+' or all(sc.get(k, 0) <= v for k, v in BAND_CAPS[b].items()))
    )
    if i - 1 >= BANDS.index(PURPOSE_FLOOR):  # the purpose step, for teen bands only
        caps = BAND_CAPS[BANDS[i - 1]]
        over = [c for c in content if c.get('category') in caps and counted(c) > caps[c['category']]]
        if over and all(
            c.get('purpose') in PURPOSEFUL
            and not (c['category'] == 'Sexuality and romance' and (c.get('score') or 0) >= 7)
            for c in over
        ):
            i -= 1
    floors = [(s.get('band_floor') or {}).get('band'), (s.get('age_checked') or [None])[0]]
    return max([BANDS[i], *filter(None, floors)], key=BANDS.index)


# A publisher's minimum age, as one of our bands: its 15+ is our 16+, a PG-13 or TV-14 is our 13+.
PUB_BANDS = [(17.5, '18+'), (15, '16+'), (11, '13+'), (9, '10+'), (0, '7+')]


PUB_MINIMUM = {'classics', 'school', 'christmas'}  # guides with publisherMinimum in their index.html


def shown_age(s, guide):
    """The age readers see: the oldest of the content age, who the title is made for, and the publisher's minimum
    age. The same as shownAge() in guide-app/app.js."""
    b = age_band(s)
    if not b:
        return b
    pub = s.get('pubrating') if guide in PUB_MINIMUM else None
    pub_band = next(p for age, p in PUB_BANDS if pub['min_age'] >= age) if pub else None
    return max((x for x in (b, s.get('written_for'), pub_band) if x), key=BANDS.index)


def apply_realign(data, folder):
    """The same corrections the guide page applies on load (applyRealign in guide-app/app.js): dropped titles,
    replacement write-ups and adult flags. Without them this list would disagree with the guide on ages."""
    path = ROOT / folder / 'realign.slim.json'
    if not path.exists():
        return data
    a = json.loads(path.read_text(encoding='utf-8'))
    if not a.get('series'):
        return data
    drop = {str(x) for x in a.get('exclude') or []}
    data['series'] = [s for s in data['series'] if str(s.get('id')) not in drop]
    entries, adult, unadult = a.get('entries') or {}, a.get('adult') or {}, set(a.get('unadult') or [])
    shown = a.get('shown') or {}
    for s in data['series']:
        k = str(s.get('id'))
        if k in unadult:
            s['adult'], s['adult_reason'] = False, None
        if k in entries:
            s['entry'] = entries[k]
        if k in shown and s.get('entry'):
            for c in s['entry'].get('content') or []:
                if c.get('category') in shown[k]:
                    c['shown'], c['purpose'] = shown[k][c['category']][:2]
        if k in adult:
            s['adult'], s['adult_reason'] = True, adult[k]
        s['age_checked'], s['age_unset'] = (a.get('ages') or {}).get(k), (a.get('age_unset') or {}).get(k)
    for s in data['series']:
        apply_lens_changes(s, a)
    return data


def apply_lens_changes(s, a):
    """Philosophies and traditions added, dropped or corrected for one title since its write-up."""
    e = s.get('entry')
    if not e:
        return
    keys = (str(s.get('id')), f'e-{e.get("slug")}')

    def changes(table):
        return next((table[k] for k in keys if k in table), {})

    change, fix = changes(a['series']), changes(a.get('lens_fixes') or {})
    dropped = set(change.get('lenses_drop') or [])
    lenses = [x for x in e.get('lenses') or [] if x['lens'] not in dropped]
    have = {x['lens'] for x in lenses}
    lenses += [x for x in change.get('lenses_add') or [] if x['lens'] not in have]
    dropped = set(fix.get('lenses_drop') or [])
    fixes = {x['lens']: x for x in fix.get('lenses_fix') or []}
    e['lenses'] = [{**x, **fixes.get(x['lens'], {})} for x in lenses if x['lens'] not in dropped]
    have = {x['frame'] for x in e.get('frames') or []}
    e['frames'] = (e.get('frames') or []) + [
        x for x in change.get('frames_add') or [] if x['frame'] not in have
    ]


def authors(s):
    makers = [c for c in s.get('creators') or [] if c.get('name')]
    main = [
        c
        for c in makers
        if any(w in (c.get('role') or 'Author') for w in ('Story', 'Art', 'Author', 'Original'))
        and not any(w in (c.get('role') or '').lower() for w in ('touch-up', 'letter', 'storyboard'))
    ]  # the writers and artists, not the translation's letterers
    names = [c['name'] for c in (main or makers[:1])]
    return ', '.join(dict.fromkeys(names))[:120]


def main():
    OUT.mkdir(exist_ok=True)
    rows, counts = [], {}
    for key, name, folder, fname in GUIDES:
        data = json.loads((ROOT / folder / fname).read_text(encoding='utf-8'))
        if isinstance(data, dict) and 'series' in data:
            data = apply_realign(data, folder)
        series = data.get('series', data)
        n = 0
        for s in series:
            e = s.get('entry') or {}
            if is_adult(s) and not e:
                continue  # unreviewed adult titles stay inside their own guide
            rows.append(
                {
                    'guide': key,
                    'id': str(s.get('id')),
                    'title': s.get('title') or '',
                    'author': authors(s),
                    'year': str(s.get('yearLabel') or s.get('year') or ''),
                    'band': shown_age(s, key),
                    'teaches': (e.get('life_message') or '')[:220],
                    'reviewed': 'yes' if e else 'no',
                    'cover': s.get('cover') or '',
                    'popularity': int(float(s.get('popularity') or 0)),
                    'url': f'/{folder}/#s-{s.get("id")}',
                }
            )
            n += 1
        counts[key] = {
            'name': name,
            'url': f'/{folder}/',
            'books': n,
            'reviewed': sum(1 for s in series if s.get('entry')),
        }
    cols = [
        'guide',
        'id',
        'title',
        'author',
        'year',
        'band',
        'teaches',
        'reviewed',
        'cover',
        'popularity',
        'url',
    ]
    compact = {'cols': cols, 'guides': counts, 'rows': [[r[c] for c in cols] for r in rows]}
    (OUT / 'catalog.json').write_text(
        json.dumps(compact, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'
    )
    with open(OUT / 'catalog.csv', 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)
    print('catalog:', len(rows), 'books', {k: v['books'] for k, v in counts.items()})


if __name__ == '__main__':
    main()
