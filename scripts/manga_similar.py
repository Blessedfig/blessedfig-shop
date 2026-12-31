#!/usr/bin/env python3
"""Pick the "If you liked this one" titles for each manga page.

    python3 scripts/manga_similar.py [check]

Reads manga-guide/data.json and writes scripts/manga/similar.json, by title id:
  like    [[id, why], ...]  up to 12, closest first, none for older readers than this title; the page shows 6
  series  [id, ...]         other entries in the same series
scripts/guide_slim.py copies them into each title's own file, and guide-app/app.js checks the ages again when it draws
them, so an age changed later is respected without a rebuild.

Closeness comes from what the guide already holds: genres, reader tags (rarer ones count more), the words of the
premise and message, the philosophies found, how strong the content is, shared creators and how widely read it is. PICKS in
scripts/manga/similar_picks.json go first; write one there to correct a list by hand: {id: [[id, why], ...]}, and
"not": {id: [ids]} for a pair that should never be suggested ("any" for a title never to suggest), "series": {id: [ids]}
for titles that belong together under different names, "apart": [[id, id], ...] for titles that only sound like one series,
and "pair": {"m" or "f": [ids]} for a love story between two men or two women that has no genres listed. `check` stops on a
pick that isn't in the guide.
"""

import json
import math
import os
import re
import sys
from collections import Counter

from catalog_build import BANDS, apply_realign, is_adult, shown_age

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'scripts', 'manga', 'similar.json')
PICKS = os.path.join(ROOT, 'scripts', 'manga', 'similar_picks.json')
KEEP = 12
# Reader tags in plain words, for the reason line. A tag left out still counts toward closeness.
SAY = {
    'Acting': 'acting', 'Adoption': 'adoption', 'Agriculture': 'farming', 'Alchemy': 'alchemy',
    'American Football': 'American football', 'Animals': 'animals', 'Archery': 'archery', 'Assassins': 'assassins',
    'Astronomy': 'stargazing', 'Athletics': 'track and field', 'Autobiographical': "the author's own life",
    'Aviation': 'flying', 'Badminton': 'badminton', 'Band': 'bands', 'Baseball': 'baseball',
    'Basketball': 'basketball', 'Battle Royale': 'last-one-standing fights', 'Biographical': 'real lives',
    'Board Game': 'board games', 'Body Horror': 'body horror', 'Body Swapping': 'body swapping', 'Boxing': 'boxing',
    "Boys' Love": "boys' love", 'Bullying': 'bullying', 'Calligraphy': 'calligraphy', 'Card Battle': 'card battles',
    'Cars': 'cars', 'Cheerleading': 'cheerleading', 'Class Struggle': 'rich against poor',
    'Classic Literature': 'classic literature', 'Classical Music': 'classical music',
    'Cohabitation': 'living under one roof', 'Coming of Age': 'growing up', 'Conspiracy': 'conspiracies',
    'Cosmic Horror': 'cosmic horror', 'Crafts': 'handmade crafts', 'Creature Taming': 'taming creatures',
    'Crime': 'crime', 'Criminal Organization': 'organized crime', 'Cult': 'cults', 'Cultivation': 'training to grow stronger',
    'Curses': 'curses', 'Cute Boys Doing Cute Things': 'lighthearted friends', 'Cyberpunk': 'cyberpunk',
    'Cute Girls Doing Cute Things': 'lighthearted friends', 'Cycling': 'cycling', 'Dancing': 'dance',
    'Death Game': 'deadly games', 'Drawing': 'making art', 'E-Sports': 'competitive gaming', 'Economics': 'trade',
    'Educational': 'learning along the way', 'Environmental': 'nature', 'Espionage': 'spies',
    'Exorcism': 'exorcists', 'Fairy Tale': 'fairy tales', 'Fake Relationship': 'a pretend couple',
    'Family Life': 'family life', 'Fashion': 'fashion', 'Filmmaking': 'filmmaking', 'Firefighters': 'firefighters',
    'Fishing': 'fishing', 'Fitness': 'fitness', 'Food': 'food', 'Football': 'soccer', 'Found Family': 'found family',
    'Fugitive': 'life on the run', 'Gambling': 'gambling', 'Gangs': 'gangs', 'Gender Bending': 'gender swaps',
    'Go': 'the game of go', 'Golf': 'golf', 'Gore': 'graphic violence', 'Guns': 'gunfights',
    'Henshin': 'transforming heroes', 'Horticulture': 'gardening', 'Ice Sports': 'ice sports',
    'Interspecies': 'people and other beings', 'Isekai': 'another world', 'Iyashikei': 'a gentle, calming mood',
    'Jazz Music': 'jazz', 'Judo': 'judo', 'Kaiju': 'giant monsters', 'Karuta': 'karuta',
    'Kingdom Management': 'running a kingdom', 'Lost Civilization': 'lost civilizations',
    'Love Triangle': 'a love triangle', 'Mafia': 'the mafia', 'Magic': 'magic', 'Mahjong': 'mahjong',
    'Makeup': 'makeup', 'Male Harem': 'many suitors', 'Female Harem': 'many admirers', 'Marriage': 'marriage',
    'Martial Arts': 'martial arts', 'Matchmaking': 'matchmaking', 'Medicine': 'medicine',
    'Memory Manipulation': 'lost or changed memories', 'Meta': 'jokes about stories', 'Metal Music': 'metal music',
    'Military': 'soldiers', 'Modeling': 'modeling', 'Motorcycles': 'motorcycles', 'Mopeds': 'mopeds',
    'Mountaineering': 'mountain climbing', 'Musical Theater': 'musical theater', 'Mythology': 'mythology',
    'Necromancy': 'raising the dead', 'Noir': 'a noir mood', 'Otaku Culture': 'fan culture', 'Pandemic': 'an outbreak',
    'Parenthood': 'raising a child', 'Parody': 'parody', 'Philosophy': 'big questions', 'Photography': 'photography',
    'Poker': 'poker', 'Police': 'police work', 'Politics': 'politics', 'Pregnancy': 'pregnancy',
    'Prophecy': 'prophecy', 'Rakugo': 'rakugo storytelling', 'Real Robot': 'giant robots',
    'Super Robot': 'giant robots', 'Rehabilitation': 'people healing', 'Reincarnation': 'a second life',
    'Religion': 'religion', 'Rescue': 'rescue', 'Revenge': 'revenge', 'Reverse Isekai': 'visitors from another world',
    'Rock Music': 'rock music', 'Royal Affairs': 'royal courts', 'Satire': 'satire', 'Scuba Diving': 'diving',
    'Shapeshifting': 'shapeshifters', 'Ships': 'life at sea', 'Shogi': 'shogi', 'Slapstick': 'slapstick',
    'Software Development': 'game and software makers', 'Space Opera': 'space adventure', 'Steampunk': 'steampunk',
    'Sumo': 'sumo', 'Super Power': 'super powers', 'Superhero': 'superheroes', 'Surfing': 'surfing',
    'Surreal Comedy': 'absurd comedy', 'Survival': 'survival', 'Swimming': 'swimming', 'Swordplay': 'swordplay',
    'Table Tennis': 'table tennis', 'Tennis': 'tennis', 'Terrorism': 'terrorism', 'Time Loop': 'a time loop',
    'Time Manipulation': 'time travel', 'Tragedy': 'tragedy', 'Trains': 'trains', 'Travel': 'a long journey',
    'Triads': 'gangs', 'Unrequited Love': 'one-sided love', 'Video Games': 'video games',
    'Volleyball': 'volleyball', 'War': 'war', 'Wrestling': 'wrestling', 'Writing': 'writers', 'Yakuza': 'yakuza',
    'Youkai': 'yokai spirits', 'Yuri': "girls' love",
}  # fmt: skip
GENRE = {
    'Romance': 'romance', 'Comedy': 'comedy', 'Drama': 'drama', 'Action': 'action', 'Fantasy': 'fantasy',
    'Slice of Life': 'everyday life', 'Adventure': 'adventure', 'Supernatural': 'the supernatural',
    'Psychological': 'psychological tension', 'Mystery': 'mystery', 'Sci-Fi': 'science fiction', 'Horror': 'horror',
    'Sports': 'sports', 'Thriller': 'suspense', 'Music': 'music', 'Mahou Shoujo': 'magical girls', 'Mecha': 'robots',
}  # fmt: skip
SPORTS = set(
    'American Football|Archery|Badminton|Baseball|Basketball|Boxing|Cycling|Football|Golf|Ice Sports|Judo|Karuta|Go|'
    'Shogi|Mahjong|Sumo|Surfing|Swimming|Table Tennis|Tennis|Volleyball|Wrestling|Mountaineering|Cars'.split('|')
)
VAGUE = {'Athletics', 'Fitness', 'Meta', 'Educational', 'Heterosexual'}  # readers tag these loosely
PAIRS = {"Boys' Love": 'm', 'Yuri': 'f'}  # who falls in love with whom: a reader of one kind is not sent to another
STOP = set(
    """a an the and or but of in on at to for with from by as is are was were be been being it its this that these those he
    she they them their his her him who whom which what when where while after before into out up down over under not no
    than then so if one two three first new own life story series manga volume volumes chapter according wikipedia viz
    anilist mangaupdates description says said about all more most some such only also can will must may has have had do
    does did become becomes finds find gets get comes come takes take makes make way time day days year years old young
    people person each other others both between through because until even just there here now world school girl boy man
    woman girls boys set never every still back without himself herself themselves""".split()
)
SMALL = re.compile(r'\b(assist|translat|letter|edit|touch|design|former|supervis|illustrat)', re.I)


def weight(t):
    if t[0] == 'g':
        return 1.0
    return 1.9 if t[1] in SPORTS else 0.5 if t[1] in VAGUE else 1.4


def norm(t):
    return re.sub(r'[^a-z0-9]+', ' ', t.lower().replace('’', "'").replace("'", '')).strip()


def words(s):
    e = s['entry']
    text = f"{e.get('premise') or ''} {e.get('life_message') or ''}".lower()
    return [w for w in re.findall(r"[a-z][a-z]{3,}", text) if w not in STOP]


def makers(s):
    return {norm(c['name']) for c in s.get('creators') or [] if not SMALL.search(c.get('role') or '')}


def unit(v):
    n = math.sqrt(sum(x * x for x in v.values())) or 1
    return {k: x / n for k, x in v.items()}


def dot(a, b):
    if len(b) < len(a):
        a, b = b, a
    return sum(x * b[k] for k, x in a.items() if k in b)


def base(t):
    """The series part of a title: before a colon, dash, "Part 2" or a trailing number."""
    t = re.split(r'\s*[:–—~]|\s-\s|\s\(|\bpart\b|\bvol', t, flags=re.I)[0]
    return re.sub(r'\s+(\d+|ii+|iv|v|act|z|gt|super|r)$', '', norm(t))


def same_series(a, b):
    if a['_base'] == b['_base'] and a['_base'] and (a['_makers'] & b['_makers'] or len(a['_base'].split()) > 1):
        return True
    x, y = sorted((a['_norm'], b['_norm']), key=len)
    return len(x) > 5 and f' {x} ' in f' {y} ' and (len(x.split()) > 1 or bool(a['_makers'] & b['_makers']))


def load():
    d = apply_realign(json.load(open(os.path.join(ROOT, 'manga-guide', 'data.json'), encoding='utf-8')), 'manga-guide')
    out = [s for s in d['series'] if s.get('entry') and s.get('id') is not None]
    n = len(out)
    df, tf = Counter(), Counter()
    for s in out:
        themes = s.get('themes') or []
        mixed = 'Heterosexual' in themes  # a side couple, not what the love story is about
        s['_pair'] = set() if mixed else {PAIRS[t] for t in themes if t in PAIRS}
        s['_tags'] = [('g', g) for g in s.get('genres') or []]
        s['_tags'] += [('t', t) for t in themes if not (mixed and t in PAIRS)]
        s['_words'] = Counter(words(s))
        df.update(s['_tags'])
        tf.update(s['_words'].keys())
        s['_makers'], s['_norm'], s['_base'] = makers(s), norm(s['title']), base(s['title'])
    for s in out:
        s['_tv'] = unit({t: math.log(n / df[t]) * weight(t) for t in s['_tags']})
        s['_wv'] = unit({w: (1 + math.log(c)) * math.log(n / tf[w]) for w, c in s['_words'].items() if tf[w] > 1})
        s['_lv'] = unit(
            {
                l['lens']: (l.get('strength') or 0) * (-1 if 'riti' in str(l.get('stance')) else 1)
                for l in s['entry'].get('lenses') or []
            }
        )
        s['_c'] = {c['category'].split(' (')[0]: c.get('score') or 0 for c in s['entry'].get('content') or []}
        s['_rare'] = {t: math.log(n / df[t]) for t in s['_tags']}
        s['_age'] = shown_age(s, 'manga')
        s['_adult'] = is_adult(s)
    return out


def suits(a, b):
    """Is b fine to show on a's page: never for older readers, never explicit unless a is, never without an age."""
    if not b['_age'] or 'Hentai' in (b.get('genres') or []) or b.get('mdex_rating') == 'pornographic':
        return False
    limit = a['_age'] or '13+'  # no age settled for a: stay on the careful side
    pub = lambda s: (s.get('pubrating') or {}).get('min_age') or 0
    if pub(b) > max(pub(a), {'7+': 7, '10+': 10, '13+': 13, '16+': 16, '18+': 18}[limit]):
        return False
    return BANDS.index(b['_age']) <= BANDS.index(limit) and (a['_adult'] or not b['_adult'])


def why(a, b):
    """What the two share, in plain words, rarest first."""
    if a['_makers'] & b['_makers']:
        wrote = [{norm(c['name']) for c in s['creators'] if re.search('story|creator', c.get('role') or '', re.I)} for s in (a, b)]
        lead = 'By the same author' if wrote[0] & wrote[1] else 'Drawn by the same artist'
        if not wrote[0] & wrote[1] and not any('art' in (c.get('role') or '').lower() for c in a['creators'] if norm(c['name']) in b['_makers']):
            lead = 'Made by some of the same people'
    else:
        lead = ''
    both = sorted(set(a['_tags']) & set(b['_tags']), key=lambda t: -a['_rare'][t] * weight(t))
    said = []
    for kind in 't', 'g':
        for k, t in both:
            w = (SAY if kind == 't' else GENRE).get(t) if k == kind else None
            if w and w not in said:
                said.append(w)
    said = said[:3]
    if any(w.endswith(' horror') for w in said) and 'horror' in said:
        said.remove('horror')
    if len(said) > 1 and 'sports' in said and not any(k == 't' and t == 'Athletics' for k, t in both):
        said.remove('sports')  # the sport itself is named
    said = said[: 2 if lead else 3]
    if not said:
        return lead and lead + '.'
    joined = said[0] if len(said) == 1 else ', '.join(said[:-1]) + ' and ' + said[-1]
    return f'{lead}. Both have {joined}.' if lead else f'Both have {joined}.'


def closeness(a, b):
    content = sum(abs(a['_c'].get(k, 0) - b['_c'].get(k, 0)) for k in set(a['_c']) | set(b['_c'])) / 90
    fame = min(1, math.log10(1 + (b.get('popularity') or 0)) / 5)
    years = min(1, abs((a.get('year') or 2005) - (b.get('year') or 2005)) / 30)
    return (
        dot(a['_tv'], b['_tv'])
        + (0.6 if len(a['_tags']) > 4 else 1.4) * dot(a['_wv'], b['_wv'])  # few tags: lean on the story itself
        + 0.2 * dot(a['_lv'], b['_lv'])
        + (0.2 if a['_makers'] & b['_makers'] else 0)
        + 0.5 * fame
        - (0.35 if a['_pair'] != b['_pair'] else 0)
        - 0.5 * content
        - 0.1 * years
    )


SHOW = 6  # how many the page shows (guide-app/app.js); past this, only titles with more in common


def thin(reason):
    """Only one broad kind in common ("Both have romance."), too little to call two titles alike."""
    return reason in {f'Both have {g}.' for g in GENRE.values()}


def main():
    check = len(sys.argv) > 1 and sys.argv[1] == 'check'
    S = load()
    by = {str(s['id']): s for s in S}
    picks = json.load(open(PICKS, encoding='utf-8')) if os.path.exists(PICKS) else {}
    never = {(k, str(x)) for k, v in picks.pop('not', {}).items() for x in v}
    together = picks.pop('series', {})
    apart = {frozenset(map(str, x)) for x in picks.pop('apart', [])}  # titles that only sound like one series
    for kind, ids in picks.pop('pair', {}).items():  # no genres listed, but the summary says who falls in love
        for x in ids:
            by[str(x)]['_pair'] = {kind}
    for k, v in picks.items():
        bad = [i for i in [k] + [str(p[0]) for p in v] if i not in by]
        if bad:
            raise SystemExit(f'scripts/manga/similar_picks.json: not in the guide: {k} {bad}')
    if check:
        print('picks ok:', len(picks))
        return
    fame = lambda s: s.get('popularity') or 0
    pairs = {frozenset((k, str(x))) for k, v in together.items() for x in v}
    kins = {
        i: [b for b in S if b is not a and frozenset((i, str(b['id']))) not in apart and (same_series(a, b) or frozenset((i, str(b['id']))) in pairs)]
        for i, a in by.items()
    }
    # A spin-off means little to someone who hasn't read the main story, so only the best known of a series is offered.
    main_one = {i for i, a in by.items() if all(fame(a) >= fame(b) for b in kins[i])}
    out = {}
    for i, a in by.items():
        kin = kins[i]
        skip = {id(b) for b in kin}
        like, seen, author = [], {a['_base']}, 0
        for p, reason in picks.get(i, []):
            if not suits(a, by[str(p)]):
                print('pick left out, for older readers:', a['title'], '->', by[str(p)]['title'])
                continue
            like.append([by[str(p)]['id'], reason])
            seen.add(by[str(p)]['_base'])
        ranked = sorted(((closeness(a, b), b) for b in S if b is not a and id(b) not in skip and str(b['id']) in main_one and suits(a, b) and (a['_tags'] or not a['_pair'] or a['_pair'] == b['_pair'])), key=lambda x: -x[0])
        for score, b in ranked:
            if len(like) >= KEEP:
                break
            if b['_base'] in seen or (i, str(b['id'])) in never or (str(b['id']), i) in never or ('any', str(b['id'])) in never:
                continue
            mine = bool(a['_makers'] & b['_makers'])
            if mine and author >= 2:
                continue
            reason = why(a, b)
            bare = not a['_tags'] and len(like) < SHOW  # no genres listed: go by the story's own words, give no reason
            if (not reason and not bare) or (reason and thin(reason) and len(like) >= SHOW):
                continue
            author += mine
            seen.add(b['_base'])
            like.append([b['id'], '' if not reason or thin(reason) else reason])
        kin = [b for b in kin if suits(a, b) or b['_age'] == a['_age']]
        kin.sort(key=lambda b: (b.get('year') or 9999, b['title']))
        out[i] = {'like': like, **({'series': [b['id'] for b in kin[:8]]} if kin else {})}
    json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(out), 'titles,', sum('series' in v for v in out.values()), 'with others in the same series')


if __name__ == '__main__':
    main()
