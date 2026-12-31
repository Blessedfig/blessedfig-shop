"""Build the Classics Worldview Guide's data files (classics-guide/*.json) from the hand-written entries.

    python3 scripts/classics_build.py [entries_dir]

Entries live in scripts/classics/entries/*.json (compact format, described in scripts/classics/README.md).
The traditions, philosophies, value scales and tradition guides are copied from the manga guide's data, so both guides
grade by the same yardstick. Book facts (cover, length, free editions, how many readers logged it) come from
Open Library's search API, cached in scripts/classics/olcache.json so a rebuild works offline.
"""

import datetime
import json
import pathlib
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
MG, CG = ROOT / 'manga-guide', ROOT / 'classics-guide'

# Open Library's top cover for a few titles is a study guide or the wrong book; use the right edition's cover.
COVER_FIX = {
    'Night': 'https://covers.openlibrary.org/b/isbn/9780374500016-M.jpg',  # Hill and Wang, Marion Wiesel translation
}


# Default: the Classics guide. Other standalone guides reuse this build with options, e.g. School Reading:
#   python3 scripts/classics_build.py --out school-guide --dirs scripts/classics/newer,scripts/classics/short \
#       --pick scripts/school/classics_grades.json --grades scripts/school/notes_grades.json
def _opt(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


_pos = [
    a
    for i, a in enumerate(sys.argv[1:], 1)
    if not a.startswith('--') and not sys.argv[i - 1].startswith('--')
]
EDIRS = (
    [ROOT / d for d in _opt('--dirs').split(',')]
    if _opt('--dirs')
    else [pathlib.Path(_pos[0]) if _pos else ROOT / 'scripts' / 'classics' / 'entries']
)
PICK = (
    json.load(open(ROOT / _opt('--pick'))) if _opt('--pick') else {}
)  # slug -> grades, chosen from the Classics entries
GRADES = {**PICK, **(json.load(open(ROOT / _opt('--grades'))) if _opt('--grades') else {})}
# A guide that shelves reviews already written for the others (Chapter Books): {slug: {ages, form, series}}. Each slug is
# taken from the first folder in SHELF_DIRS that has it, unless the guide's own entries do. "ages" is who usually reads
# it, [youngest, oldest]; it says nothing about how mature the content is.
SHELF = json.loads((ROOT / _opt('--shelf')).read_text(encoding='utf-8')) if _opt('--shelf') else {}
SHELF_DIRS = ('classics/entries', 'classics/newer', 'christmas/entries')
if _opt('--out'):
    CG = ROOT / _opt('--out')
CG.mkdir(exist_ok=True)
CACHE = ROOT / 'scripts' / 'classics' / 'olcache.json'
OFFLINE = '--offline' in sys.argv
# The youngest readers each title is made for, apart from how mature its content is: {slug: band}. A title with no line
# (poems, speeches) goes by its content alone. The rule is section 4 of scripts/codebook/age-rule.md.
WRITTEN_FOR = json.loads((ROOT / 'scripts' / 'ages' / 'written_for.json').read_text(encoding='utf-8'))
# Pictures for titles Open Library has no cover for (films, carols...): {slug: {url, credit, page}}. Deleting a line
# takes that picture off the site at the next build.
PICTURES = json.loads((ROOT / _opt('--pictures')).read_text(encoding='utf-8')) if _opt('--pictures') else {}
# What the makers said they were after, researched apart from the write-ups: {slug: {text, url}}, or {none: true} where a
# search found no statement. "how" (carries, partly, other) and "result" say whether the story bears out an aim they named.
# A line here replaces the entry's own author_intent. --intent takes several files, separated by commas; a later one wins.
INTENT = {
    slug: line
    for f in (_opt('--intent') or '').split(',')
    if f
    for slug, line in json.loads((ROOT / f).read_text(encoding='utf-8')).items()
}

GROUPS = {
    'CH': [
        'Catholic',
        'Eastern Orthodox',
        'Baptist',
        'Non-denominational Evangelical',
        'Pentecostal / Charismatic',
        'Reformed / Presbyterian',
        'Lutheran',
        'Methodist / Wesleyan',
        'Anglican / Episcopal',
        'Anabaptist (Mennonite, Amish, Brethren)',
        'Latter-day Saint',
        'Seventh-day Adventist',
        "Jehovah's Witness",
        'Christian Science',
        'Historically Black Protestant',
    ],
    'PR': [
        'Mainline progressive Protestant',
        'Reform Jewish',
        'Unitarian Universalist',
        'Secular progressive',
    ],
    'JW': ['Orthodox Jewish', 'Conservative Jewish'],
    'MU': ['Muslim'],
    'DH': ['Hindu', 'Buddhist', 'Sikh', 'Shinto'],
    'SE': ['Secular humanist', 'Atheist', 'Agnostic', 'Nothing in particular'],
}
SOLO = ["Bahá'í", 'Wiccan / Pagan', 'Scientologist', 'Satanist', 'Conservative / traditional']
# what a for/against tag shows readers: why it is there, and the fair case on the other side ({text, src})
EV_FIELDS = ('why', 'basis', 'where', 'quote', 'quote_where', 'src', 'other')
CATS = [
    'Violence',
    'Fear and intensity',
    'Sexuality and romance',
    'Language',
    'Substances',
    'Mental health and self-harm',
    'Imitable behavior',
    'Commercial',
]
UA = 'BlessedFigTree-ClassicsGuide/1.0 (bookstore catalog build)'


def _norm(x):
    import unicodedata

    return ''.join(c for c in unicodedata.normalize('NFKD', str(x).lower()) if c.isalnum() or c == ' ')


NOT_BOOKS = ('film', 'tv', 'episode', 'song', 'stage', 'game')
# who made it, by kind (the Christmas guide's songs, episodes, stage shows and games, Dec 12)
CREATOR_ROLE = {'film': 'Director', 'tv': 'Director', 'episode': 'Director', 'song': 'Songwriter',
                'stage': 'Creator', 'game': 'Developer'}


def same_title(ours, theirs):
    """The same title, give or take a leading article or a subtitle. A translated title needs an olkey."""

    def words(x):
        x = ' '.join(re.sub(r'[^\w ]', ' ', _norm(re.sub(r'[-\u2013\u2014]', ' ', x))).split())
        return re.sub(r'^(the|a|an) ', '', x)

    main = re.split(r'[:;(]', theirs)[0]
    return bool(words(ours)) and words(ours) in (words(theirs), words(main))


def ol_lookup(e, cache):
    """Best Open Library work for the book: the most-logged result with its author and title (olkey pins one).

    A cached {'none': why} means someone looked and found no record, so the page shows no cover and no link.
    """
    k = e['slug']
    if cache.get(k):
        return cache[k]
    if OFFLINE or e.get('kind') in NOT_BOOKS:  # films, songs, shows and games have no Open Library record
        return {}
    title = e.get('ol_title', e['title'].split(';')[0])
    # the first named author only: 'Adam Wallace (illustrated by Andy Elkerton)' -> 'Adam Wallace' (Dec 12)
    author = re.split(r'\s*(?:\(|;|,| and | & | with )', e['author'])[0].strip() or e['author']
    q = {
        'q': e.get('ol_q', f'{title} {author}'),
        'limit': 10,
        'sort': 'readinglog',
        'fields': 'key,title,author_name,cover_i,id_project_gutenberg,id_standard_ebooks,readinglog_count,number_of_pages_median',
    }
    url = 'https://openlibrary.org/search.json?' + urllib.parse.urlencode(q)
    surname = _norm(author.split()[-1])
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            docs = json.load(urllib.request.urlopen(req, timeout=30)).get('docs') or []
            pick = None
            if e.get('olkey'):
                pick = next((d for d in docs if d.get('key') == e['olkey']), None)
            else:  # the author alone is not enough: that once gave Twelfth Night the record for another Shakespeare play
                pick = next(
                    (
                        d
                        for d in docs
                        if surname in _norm(' '.join(d.get('author_name', []))) and same_title(title, d.get('title', ''))
                    ),
                    None,
                )
            if not pick and 'title=' not in url:
                url = 'https://openlibrary.org/search.json?' + urllib.parse.urlencode(
                    {k2: v for k2, v in q.items() if k2 != 'q'} | {'title': title, 'author': author}
                )
                continue
            if not pick:
                print('  Open Library: no match for', k)
                return {}
            cache[k] = pick
            time.sleep(0.6)
            return pick
        except Exception as ex:
            print('  Open Library lookup retry', attempt + 1, k, ex)
            time.sleep(3 * (attempt + 1))
    return {}


def frames_for(e):
    rows = {}
    for g, members in GROUPS.items():
        if g in e.get('G', {}):
            for f in members:
                rows[f] = e['G'][g]
    for f, v in e.get('F', {}).items():
        rows[f] = v
    out = []
    for f, (g, w, a, c) in rows.items():
        if f == 'Techno-Puritan':
            continue
        out.append({'frame': f, 'grade': g, 'weight': w, 'aligns': a, 'concerns': c, 'legacy': False})
    return out


def talking_for(e):
    t = {}
    for k, q in e.get('talk', {}).items():
        for f in GROUPS.get(k, [k]):
            t[f] = q
    return t


# How each content row is shown and what the story does with it (scripts/codebook/age-rule.md), kept beside the
# hand-written entries so they stay as written: {slug: {category: [shown, purpose, why]}}.
SHOWN_FILE = ROOT / 'scripts' / 'classics' / 'shown.json'
SHOWN = json.loads(SHOWN_FILE.read_text(encoding='utf-8')) if SHOWN_FILE.exists() else {}


# Where minds change, and two questions to talk about, kept beside the entries for the same reason:
# {slug: {turns: [{who, from, to, trigger, pace, by, lasts}], ask: [question, question], actions: note}}. No "turns" means the work
# has no story for minds to change in (a speech, a document); an empty list means no one's outlook changes.
# "actions" is only there when what people do, and what comes of it, differs from the message or needs explaining.
TURNS_FILE = ROOT / 'scripts' / 'classics' / 'turns.json'
TURNS = json.loads(TURNS_FILE.read_text(encoding='utf-8')) if TURNS_FILE.exists() else {}


def content_item(slug, c):
    """[category, score, framing, note], plus shown, purpose and their reason when the review has them."""
    item = {'category': c[0], 'score': c[1], 'framing': c[2], 'note': c[3]}
    extra = c[4:7] or (SHOWN.get(slug) or {}).get(c[0]) or []  # inline in newer entries, else from shown.json
    for key, value in zip(('shown', 'purpose', 'why_shown'), extra, strict=False):
        if value and value != 'n/a':
            item[key] = value
    return item


def shelf_fields(row):
    """Who usually reads it, what kind of book it is, and its series, for a guide built with --shelf."""
    if not row:
        return {}
    young = row['ages'][0]
    band = '13+' if young >= 13 else '10+' if young >= 10 else '7+'
    return {
        'written_for': band,
        'ages': row['ages'],
        'sold': row.get('sold', False),
        'form': row['form'],
        'series': row.get('series'),
    }


def main():
    md = json.load(open(MG / 'data.json'))
    mr = json.load(open(MG / 'realign.json'))
    mre = json.load(open(MG / 'reasons.json'))
    mtp = json.load(open(MG / 'technopuritan.json'))
    cache = json.load(open(CACHE)) if CACHE.exists() else {}
    entries = []
    for d in EDIRS:
        for f in sorted(d.glob('*.json')):
            for e in json.load(open(f)):
                e['_kind'] = 'short' if d.name == 'short' else 'book'
                entries.append(e)
    if PICK:
        for f in sorted((ROOT / 'scripts' / 'classics' / 'entries').glob('*.json')):
            for e in json.load(open(f)):
                if e['slug'] in PICK:
                    e['_kind'] = 'book'
                    entries.append(e)
    borrowed = {e['slug'] for e in entries}
    for d in SHELF_DIRS if SHELF else ():
        for f in sorted((ROOT / 'scripts' / d).glob('*.json')):
            for e in json.load(open(f)):
                if e['slug'] in SHELF and e['slug'] not in borrowed:
                    borrowed.add(e['slug'])
                    entries.append({**e, '_kind': 'book', '_from': d})
    assert not SHELF.keys() - borrowed, f'no review for {sorted(SHELF.keys() - borrowed)}'
    ids = [e['id'] for e in entries]
    assert len(ids) == len(set(ids)), 'duplicate ids'
    EVID = {}
    # The Christmas guide's own notes are read last, so they win over a note on a book it shares with the Classics.
    evidence_files = sorted((ROOT / 'scripts' / 'classics' / 'evidence').glob('*.json'))
    # A shelved review keeps the notes written for it, so a book taken from the Classics ignores the Christmas ones.
    classics_slugs = {e['slug'] for e in entries if e.get('_from', '').startswith('classics')}
    if CG.name == 'christmas-guide' or SHELF:
        evidence_files += sorted((ROOT / 'scripts' / 'christmas' / 'evidence').glob('*.json'))
    for ef in evidence_files:
        for slug, rows in json.load(open(ef)).items():
            if slug.startswith('_') or (ef.parent.parent.name == 'christmas' and slug in classics_slugs):
                continue
            for r in rows:  # show readers the Gutenberg book page, not the mirror file the checker downloaded
                r['src'] = [
                    re.sub(
                        r'^https?://(?:aleph|gutenberg)\.pglaf\.org/.*?/(?:pg)?(\d+)(?:-\d+)?\.txt$',
                        r'https://www.gutenberg.org/ebooks/\1',
                        u,
                    )
                    for u in r.get('src', [])
                ]
            EVID.setdefault(slug, {}).update({r['lens']: r for r in rows})
    built = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    series, outlook, tp, prev, talking = [], {}, {}, {}, {}
    for e in entries:
        ol = ol_lookup(e, cache)
        assert len(e['content']) == 8 and all(c[0] in CATS for c in e['content']), e['slug']
        fr = frames_for(e)
        have = {x['frame'] for x in fr}
        missing = [f for g in GROUPS.values() for f in g if f not in have] + [
            f for f in SOLO if f not in have
        ]
        assert not missing, (e['slug'], missing)
        assert 'Techno-Puritan' in e.get('F', {}), (e['slug'], 'Techno-Puritan')
        for x in fr:
            assert x['grade'] in 'SABCDF' and x['weight'] in ('Minor', 'Discuss', 'Significant'), (
                e['slug'],
                x['frame'],
            )
        lenses = [{'lens': l, 'strength': s, 'stance': st, 'label': l} for l, s, st in e['lenses']]
        for r in EVID.get(e['slug'], {}).values():  # tags the evidence pass added
            if r.get('new') and r.get('why') and not any(L['lens'] == r['lens'] for L in lenses):
                ch = r.get('change') or {}
                lenses.append(
                    {
                        'lens': r['lens'],
                        'strength': ch.get('strength', r.get('strength', 5)),
                        'stance': ch.get('stance', r.get('stance', 'Critiqued')),
                        'label': r['lens'],
                        'added': ch.get('note', 'Added after checking the evidence.'),
                        'ev': {k: r[k] for k in EV_FIELDS if r.get(k)},
                    }
                )
        for L in lenses:  # evidence pass: why each for/against tag is there (scripts/classics/evidence/)
            x = EVID.get(e['slug'], {}).get(L['lens'])
            if not x or L.get('added'):
                continue
            ch = x.get('change') or {}
            if ch:
                L['was'] = f'{L["stance"]} {L["strength"]}'
                L['stance'], L['strength'] = ch.get('stance', L['stance']), ch.get('strength', L['strength'])
                L['changed'] = ch.get('note', '')
            L['ev'] = {k: x[k] for k in EV_FIELDS if x.get(k)}
        dom = ', '.join(
            l['lens']
            for l in sorted(
                [x for x in lenses if x['stance'].startswith('Affirm')], key=lambda x: -x['strength']
            )[:2]
        )
        style, preach, opp, ev, pers = e['delivery']
        entry = {
            'anilist_id': e['id'],
            'title': e['title'],
            'label': 'Quick read (from summaries)',
            'confidence': e.get('confidence', 'medium'),
            'sources': e.get('sources', []),
            'premise': e['premise'],
            'life_message': e['life'],
            'overall': e['overall'],
            'content': [content_item(e['slug'], c) for c in e['content']],
            'lenses': lenses,
            'dominant': dom,
            'axes': dict(zip(['economic', 'social', 'cultural', 'community'], e['axes'])),
            'foundations': dict(
                zip(['care', 'loyalty', 'fairness', 'sanctity', 'authority', 'liberty'], e['found'])
            ),
            'frames': fr,
            'delivery': {
                'style': style,
                'preachiness': preach,
                'opposing_views': opp,
                'evidence': ev,
                'personified': [
                    {'character': a, 'ideology': b, 'role': c, 'treatment': d} for a, b, c, d in pers
                ],
            },
            'winners_losers': e['winners'],
            'to_verify': e.get('verify', []),
            'slug': e['slug'],
            'quick': True,
            'markdown_file': None,
            'understated': [],
        }
        pg = e.get('pg') or (int(ol['id_project_gutenberg'][0]) if ol.get('id_project_gutenberg') else None)
        cover = COVER_FIX.get(e['title']) or (
            f'https://covers.openlibrary.org/b/id/{ol["cover_i"]}-M.jpg' if ol.get('cover_i') else None
        )
        picture = PICTURES.get(e['slug'])
        if picture:
            cover = picture['url']
        series.append(
            {
                'id': e['id'],
                'title': e['title'],
                'romaji': e['title'],
                'native': e['author'],
                'orig': e.get('native'),
                'year': e['year'],
                'yearLabel': (f'about {-e["year"]} BC' if e['year'] < 0 else None),
                'status': 'FINISHED',
                'volumes': None,
                'genres': e.get('genres', []),
                'cover': cover,
                'popularity': ol.get('readinglog_count') or 0,
                'adult': False,
                'adult_reason': None,
                'warning': e.get('warning'),
                'publishers': [{'name': p, 'notes': ''} for p in e.get('editions', [])],
                'mdex_rating': None,
                'creators': [
                    {'name': e['author'], 'role': CREATOR_ROLE.get(e.get('kind'), 'Author')}
                ],
                'band_floor': e.get('band_floor'),
                'signals': {},
                'mu_signals': [],
                'themes': [],
                'tier': 'Quick read',
                'pubrating': (
                    {
                        'publisher': e['rating']['body'],
                        **{k: e['rating'][k] for k in ('rating', 'min_age', 'url')},
                    }
                    if e.get('rating')
                    else None
                ),
                'intent': INTENT.get(e['slug']) or e.get('author_intent'),
                # where minds change (Dec 12): who, from, to, trigger, pace, by, lasts
                'turns': e.get('turns', TURNS.get(e['slug'], {}).get('turns')),
                'ask': e.get('ask') or TURNS.get(e['slug'], {}).get('ask'),
                'actions': e.get('actions') or TURNS.get(e['slug'], {}).get('actions'),
                'entry': entry,
                'lang': e.get('lang'),
                # for a poem or speech, Open Library counts the pages of the book it was printed in;
                # an entry's own `pages` wins, and null hides the count
                'pages': e['pages'] if 'pages' in e else None if e['_kind'] == 'short' else ol.get('number_of_pages_median'),
                'ol': ol.get('key'),
                'wiki': next((s for s in e.get('sources', []) if 'wikipedia.org' in s), None),
                'grades': GRADES.get(e['slug']),
                'written_for': WRITTEN_FOR.get(e['slug']),
                # a shelf says who reads the book itself, so its written_for wins
                **shelf_fields(SHELF.get(e['slug'])),
                # what the sources leave out, when that keeps us from giving an age
                **({'age_unset': e['age_unset']} if e.get('age_unset') else {}),
                # an age a person chose over the scores, and why
                **({'age_set': e['age_set']} if e.get('age_set') else {}),
                **({'picture': [picture['credit'], picture['page']]} if picture else {}),
                'kind': e.get('kind') or e['_kind'],
            }
        )
        outlook[str(e['id'])] = {'o': e['outlook'], 'hope': e['hope'], 'hh': 1}
        g, w, a, c = e['F']['Techno-Puritan']
        tp[str(e['id'])] = {'frame': 'Techno-Puritan', 'grade': g, 'aligns': a, 'concerns': c}
        p = []
        if e.get('copyright'):
            p.append({'src': 'shop', 'url': '../#visit', 'note': e.get('copyright_note')})
            pg = None
        if pg:
            p.append({'src': 'gutenberg', 'url': f'https://www.gutenberg.org/ebooks/{pg}'})
        if ol.get('id_standard_ebooks') and not e.get('copyright'):
            p.append(
                {'src': 'standard', 'url': 'https://standardebooks.org/ebooks/' + ol['id_standard_ebooks'][0]}
            )
        if p:
            prev[str(e['id'])] = p
        t = talking_for(e)
        if t:
            talking[e['slug']] = {'talking': t}
    CACHE.parent.mkdir(parents=True, exist_ok=True)
    json.dump(cache, open(CACHE, 'w'), indent=0, ensure_ascii=False)
    keep = ['lenses', 'frames', 'groups', 'dims', 'clusters', 'heritage', 'categories']
    data = {'built': built, **{k: md[k] for k in keep}, 'series': series}
    realign = {
        'built': built,
        'frames': mr['frames'],
        'guides': mr['guides'],
        'lenses': mr['lenses'],
        'lens_rows': mr['lens_rows'],
        'retire_lenses': mr['retire_lenses'],
        'series': {},
        'talking': {},
        'entries': {},
        'reasons': {},
        'outlook': {},
        'adult': {},
        'exclude': [],
        'unadult': [],
    }
    reasons = {'frames': mre['frames'], 'entries': talking}
    tpo = {
        'name': mtp['name'],
        'built': built,
        'guide': mtp['guide'],
        'weights': mtp['weights'],
        'grades': tp,
    }
    out = {
        'data.json': data,
        'data.slim.json': data,
        'realign.json': realign,
        'realign.slim.json': realign,
        'reasons.json': reasons,
        'outlook.json': {
            'built': built,
            'note': 'Outlook per book: h hopeful, m bittersweet, b bleak.',
            'series': outlook,
        },
        'technopuritan.json': tpo,
        'previews.json': prev,
    }
    for name, obj in out.items():
        json.dump(obj, open(CG / name, 'w'), ensure_ascii=False, separators=(',', ':'))
    print(f'classics_build: {len(series)} books -> {CG}')


if __name__ == '__main__':
    main()
