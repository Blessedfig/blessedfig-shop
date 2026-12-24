"""Build the data for the worldview map (books/map/): where every reviewed title sits, guide by guide.

    python3 scripts/map_build.py

Writes books/map/map.json, one compact row per title: its leanings, its grade from each tradition and the
philosophies it upholds. Uses the guides and corrections of catalog_build.py. Re-run after any guide's data changes.
"""

import json

from catalog_build import GUIDES, ROOT, apply_realign, authors, shown_age

OUT = ROOT / 'books' / 'map'

# The hand-written entries hold the corrected leanings, so they win over a guide's built copy.
ENTRY_DIRS = ['classics/entries', 'classics/newer', 'classics/short', 'christmas/entries']

CHRISTIAN = [
    'Catholic',
    'Eastern Orthodox',
    'Lutheran',
    'Reformed / Presbyterian',
    'Methodist / Wesleyan',
    'Anglican / Episcopal',
    'Baptist',
    'Non-denominational Evangelical',
    'Pentecostal / Charismatic',
    'Historically Black Protestant',
    'Anabaptist (Mennonite, Amish, Brethren)',
    'Mainline progressive Protestant',
    'Latter-day Saint',
    'Seventh-day Adventist',
    'Christian Science',
]
OTHERS = [
    "Jehovah's Witness",
    'Orthodox Jewish',
    'Conservative Jewish',
    'Reform Jewish',
    'Muslim',
    'Hindu',
    'Buddhist',
    'Sikh',
    "Bahá'í",
    'Shinto',
    'Wiccan / Pagan',
    'Scientologist',
    'Conservative / traditional',
    'Secular progressive',
    'Secular humanist',
    'Atheist',
    'Agnostic',
    'Nothing in particular',
    'Unitarian Universalist',
    'Satanist',
]
# The names readers see, as in FRAME_RENAME and LENS_RENAME in guide-app/app.js
RENAME = {
    'Conservative / traditional': 'Traditional values',
    'Secular progressive': 'Progressive values',
    'Might makes right': 'Strength rules',
    'Collectivism/authoritarianism': 'Authoritarianism',
    'Moralistic therapeutic deism': 'Feel-good faith',
}
UPHELD_STRENGTH = 4  # out of 10; a weaker philosophy is only a passing note


def is_explicit(s):
    """Titles the guides hide unless a reader asks (isHidden in guide-app/app.js)."""
    return s.get('mdex_rating') == 'pornographic' or 'Hentai' in (s.get('genres') or [])


def source_leanings():
    out = {}
    for d in ENTRY_DIRS:
        for path in (ROOT / 'scripts' / d).glob('*.json'):
            for e in json.loads(path.read_text(encoding='utf-8')):
                _, _, cultural, community = e['axes']
                out[str(e['id'])] = (cultural, community)
    return out


def upheld(entry):
    return [
        RENAME.get(x['lens'], x['lens'])
        for x in entry.get('lenses') or []
        if str(x.get('stance')).startswith('Affirmed') and float(x.get('strength') or 0) >= UPHELD_STRENGTH
    ]


def main():
    traditions = CHRISTIAN + OTHERS
    leanings = source_leanings()
    philosophies, guides, hidden = [], [], 0
    for key, name, folder, fname in GUIDES:
        data = apply_realign(json.loads((ROOT / folder / fname).read_text(encoding='utf-8')), folder)
        rows = []
        for s in data['series']:
            e = s.get('entry')
            if not e:
                continue
            if is_explicit(s):
                hidden += 1
                continue
            axes = e['axes']
            cultural, community = leanings.get(str(s['id']), (axes['cultural'], axes['community']))
            grades = {f['frame']: f.get('grade') for f in e['frames']}
            names = upheld(e)
            philosophies += [n for n in names if n not in philosophies]
            rows.append(
                [
                    str(s['id']),
                    s['title'],
                    authors(s),
                    shown_age(s, key),
                    round(cultural),
                    round(community),
                    ''.join(grades.get(t) or '-' for t in traditions),
                    [philosophies.index(n) for n in names],
                ]
            )
        guides.append({'key': key, 'name': name, 'url': f'/{folder}/', 'rows': rows})
    result = {
        'cols': ['id', 'title', 'author', 'band', 'cultural', 'community', 'grades', 'upholds'],
        'traditions': [RENAME.get(t, t) for t in traditions],
        'christian': len(CHRISTIAN),  # the first this many traditions make up "Christian overall"
        'philosophies': philosophies,
        'hidden': hidden,
        'guides': guides,
    }
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'map.json').write_text(
        json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'
    )
    print('map:', {g['key']: len(g['rows']) for g in guides}, 'hidden', hidden)


if __name__ == '__main__':
    main()
