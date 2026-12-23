"""Build the data for Explore by ideology (books/ideas/): every reviewed title under each tradition and philosophy.

    python3 scripts/ideas_build.py

Writes books/ideas/ideas.json. Titles, covers and dates are not repeated there: the page reads them from
books/catalog.json by id, so run catalog_build.py first (scripts/build.sh catalog runs both).
"""

import json
import re

from catalog_build import GUIDES, ROOT, apply_realign
from ideas.philosophies import GROUPS, RELATED
from map_build import CHRISTIAN, OTHERS, RENAME, is_explicit

OUT = ROOT / 'books' / 'ideas'
OVERALL = 'Christian overall'

# A few write-ups name a philosophy in their own way
SAME = {
    'Duty ethics': 'Duty ethics (deontology)',
    'Liberalism (rights and consent)': 'Liberalism',
}
STANCES = [
    ('affirm', 'for'),
    ('critiq', 'against'),
    ('explor', 'explores'),
    ('contest', 'explores'),
    ('echo', 'explores'),
]


def slug(name):
    return re.sub(
        r'[^a-z0-9]+', '-', name.lower().replace("'", '').replace('í', 'i').replace('á', 'a')
    ).strip('-')


def stance(text):
    """for, explores or against, as stanceKey() in guide-app/app.js reads it; None for a passing mention."""
    text = (text or '').lower()
    return next((side for start, side in STANCES if text.startswith(start)), None)


def ideas_in(entry):
    """Each philosophy the story takes up: {name: [stance, strength, why]}, the strongest when one is listed twice."""
    out = {}
    for x in entry.get('lenses') or []:
        name = RENAME.get(x['lens'], x['lens'])
        name = SAME.get(name, name)
        side, strength = stance(x.get('stance')), round(float(x.get('strength') or 0))
        if side and strength and (name not in out or strength > out[name][1]):
            out[name] = [side, strength, (x.get('ev') or {}).get('why') or '']
    return out


def main():
    traditions = CHRISTIAN + OTHERS
    grades, found = {}, {}
    for _, _, folder, fname in GUIDES:
        data = apply_realign(json.loads((ROOT / folder / fname).read_text(encoding='utf-8')), folder)
        for s in data['series']:
            e, key = s.get('entry'), str(s['id'])
            # A title in two guides has one write-up, so it is listed once
            if not e or is_explicit(s) or key in grades:
                continue
            by_frame = {f['frame']: f.get('grade') for f in e['frames']}
            grades[key] = ''.join(by_frame.get(t) or '-' for t in traditions)
            for name, row in ideas_in(e).items():
                found.setdefault(name, []).append([key, *row] if row[2] else [key, *row[:2]])

    known = {name for _, items in GROUPS for name, _ in items}
    if set(found) - known:
        raise SystemExit(f'Add these to scripts/ideas/philosophies.py: {sorted(set(found) - known)}')

    def tradition(name):
        shown = RENAME.get(name, name)
        related = RELATED.get(shown)
        return {'slug': slug(shown), 'name': shown, **({'related': slug(related)} if related else {})}

    result = {
        'christian': len(
            CHRISTIAN
        ),  # the first this many letters of a title's grades make up "Christian overall"
        'overall': tradition(OVERALL),
        'traditions': [tradition(t) for t in traditions],
        'groups': [
            {
                'name': group,
                'ideas': [
                    {'slug': slug(name), 'name': name, 'about': about, 'rows': found[name]}
                    for name, about in items
                    if name in found
                ],
            }
            for group, items in GROUPS
        ],
        'grades': grades,
    }
    slugs = [t['slug'] for t in result['traditions']] + [
        i['slug'] for g in result['groups'] for i in g['ideas']
    ]
    assert len(slugs) == len(set(slugs)), 'two ideologies share an address'
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'ideas.json').write_text(
        json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'
    )
    print('ideas:', len(grades), 'titles,', len(traditions), 'traditions,', len(found), 'philosophies')


if __name__ == '__main__':
    main()
