#!/usr/bin/env python3
"""Build manga-guide/technopuritan.json: an estimated Techno-Puritan grade for every analyzed series.

Christian, Nov 24, 2026: add a "techno puritan" tradition (from Malcolm and Simone Collins, authors of the
Pragmatist's Guide books) and make it the starting choice under the Christian section of "Your tradition".

The guide's own build rewrites data.json, so these grades live in their own file and index.html merges them in.
Re-run after the guide data changes:  python3 scripts/technopuritan.py
Grades are ESTIMATED from each series' existing worldview analysis (the 33 lenses: stance x strength), by the
fixed weights below; the page marks them provisional and explains how they were worked out.
"""

import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
G = os.path.join(HERE, '..', 'manga-guide')
NAME = 'Techno-Puritan'

# weight > 0: the tradition welcomes a story that AFFIRMS this lens; weight < 0: it objects when a story affirms it.
# A story that CRITIQUES the lens counts the other way. Explored / incidental lenses count for nothing.
W = {
    'Transhumanism': (3.0, 'technology that improves human life'),
    'Pragmatism': (2.0, 'practical problem-solving'),
    'Classical virtue ethics': (2.0, 'discipline, virtue and character'),
    'Stoicism': (2.0, 'self-control and endurance'),
    'Confucian ethics': (1.5, 'duty to family and the generations'),
    'Traditionalism': (1.5, 'handing down a lasting culture'),
    'Progressivism': (1.0, 'faith in progress'),
    'Communitarianism': (1.0, 'strong community'),
    'Christian': (1.0, 'Christian moral roots'),
    'Anti-natalism': (-3.0, 'anti-natalism (having children framed as wrong or futile)'),
    'Hedonism': (-3.0, 'pleasure-seeking'),
    'Consumerism': (-2.0, 'consumerism'),
    'Nihilism': (-2.0, 'nihilism'),
    'Expressive individualism': (-1.5, 'self-expression as the goal of life'),
    'Critical theory': (-1.5, 'critical theory'),
    'Postmodernism': (-1.0, 'postmodern relativism'),
    'Moralistic therapeutic deism': (-1.0, 'feel-good, undemanding morality'),
    'Absurdism': (-1.0, 'absurdism'),
    'Collectivism/authoritarianism': (-0.5, 'one imposed culture over many free ones'),
}
CUT = [(3.0, 'S'), (1.5, 'A'), (0.5, 'B'), (-0.5, 'C'), (-2.0, 'D')]  # else F


def sign(stance):
    s = (stance or '').lower()
    if s.startswith('affirm'):
        return 1
    if s.startswith('critiq'):
        return -1
    return 0


def grade(entry):
    parts = []
    for l in entry.get('lenses') or []:
        if l.get('lens') not in W:
            continue
        sg = sign(l.get('stance'))
        if not sg:
            continue
        w, plain = W[l['lens']]
        st = float(l.get('strength') or 5) / 10
        parts.append((sg * w * st, sg, w, plain))
    score = round(sum(p[0] for p in parts), 2)
    g = next((g for cut, g in CUT if score >= cut), 'F')
    pos = sorted([p for p in parts if p[0] > 0], key=lambda p: -p[0])[:3]
    neg = sorted([p for p in parts if p[0] < 0], key=lambda p: p[0])[:3]
    say = lambda p: ('affirms ' if p[1] > 0 else 'critiques ') + p[3]
    aligns = (
        '; '.join(say(p) for p in pos).capitalize() + '.'
        if pos
        else 'Little in its message speaks to discipline, family-building or technology.'
    )
    concerns = (
        '; '.join(say(p) for p in neg).capitalize() + '.'
        if neg
        else 'No clear conflict found in its main ideas.'
    )
    return {'frame': NAME, 'grade': g, 'est': True, 'score': score, 'aligns': aligns, 'concerns': concerns}


GUIDE = {
    'beliefs': "A Judeo-Christian faith set out by Malcolm and Simone Collins, authors of the Pragmatist's Guide books. God is real: the physical being humanity is in the process of becoming, who has revealed himself as far as each age could understand. The faith calls itself secular because it makes no supernatural claims, not because it lacks a God. The Bible is read literally, in its original languages, as describing real events. Jesus is the Messiah but not literally God's son. Good is whatever expands what humanity can become, and each generation has a duty to improve on the last.",
    'values': 'Having children and raising them well; hard work, grit and "cunning" over raw talent; self-control built through deliberate self-denial, including a kept Sabbath; steadiness instead of giving in to bad moods; thrift and a plain life over luxury and display; embracing technology, including reproductive technology and AI; faith shown by what a person does; many distinct family and religious cultures living side by side.',
    'forbids': 'Idolatry above all, which they call worse than murder. They mean two things by it: shortcuts to God, such as images, mysticism and spiritualism, and worship of the self through status and show. Their own summary also names celebrity worship, nationalism and ideology. Other sins they list include pride, showing off status, busywork, inaction, entitlement, dwelling on sadness or the past, and risking life for thrills. They also oppose self-indulgent hedonism and turning away from technology. Small sins are expected in any life, but calling them good is a fault. They are sharply critical of what they call a "cultural supervirus" in mainstream elite culture, which they link to parts of the social justice movement and academia, and blame for falling birth rates.',
    'family': 'Large families and many children are central; parents are expected to raise children deliberately inside a chosen family culture (a "House"), with traditions and a family name of its own. They support embryo screening and other reproductive technology. Birth rates matter a great deal to them, but their tracts never call childlessness the worst sin.',
    'stories': 'This is how the guide applies their teaching. Does the story reward discipline, sacrifice and building something for the next generation? Do technology and science improve human life? Are pleasure-seeking and despair shown as empty? Does it treat fame, status, mysticism or a cause as if it were holy? They count entertainment itself as a small sin, one to be expected in an ordinary life, and are not especially troubled by intense content.',
    'range': 'A new, small movement centered on the Collins family and their followers (Based Camp podcast, technopuritan.com). The Collinses say they did not found it any more than Luther founded Protestantism. No church or leader sets its beliefs; each family records its own, and children are meant to improve on them. New tracts are still coming out, and their views have changed since the earlier books. Widely debated, especially its pronatalism, embryo selection and parenting views.',
    'sources': "technopuritan.com: the Techno-Puritan tracts (mainly 1, 4, 5, 6, 8, 12, 15, 23, 28, 30, 31 and 32), the statement of beliefs, and Questions and answers; Malcolm and Simone Collins, The Pragmatist's Guide to Crafting Religion, to Life, to Governance, to Relationships and to Sexuality; the Based Camp podcast. Where these differ, the tracts come first, as the Collinses ask",
    'topics': {
        'Alcohol': 'Drinking is a sin, and one Malcolm Collins says he commits. Their rule is to admit a sin and never glorify it, so a story that celebrates drinking is more of a concern than one that shows it.',
        'Tobacco and drugs': "Addiction is treated as a threat to self-control and to the values a family sets; warning children away from drugs is described as a parent's job. Using drugs to feel closer to God counts as idolatry.",
        'Magic, occult and spirits': 'Fantasy magic is not a concern in itself. Mysticism, astrology and spiritualism shown as true or good are a serious one, because they count as idolatry, and the Collinses have criticized stories that make a witch the wise guide.',
        'Other religions and gods shown': 'Different peoples are believed to have been given different covenants by the same God, and many religious cultures should live side by side. Respectful portrayals are not a concern, but mysticism, or images used in worship, counts as idolatry in any faith.',
        'Violence, war and revenge': "Judged by what the story rewards. They argue that Christianity was never a religion of peace, and they reject pacifism as a rule for everyone. Hardship and sacrifice for one's people are respected, cruelty for its own sake is not.",
        'Sexuality, nudity and modesty': "Frank and analytical about sex (The Pragmatist's Guide to Sexuality). Adultery is wrong. The concern is less what is shown than sex treated as pure pleasure-seeking, cut off from commitment and family.",
        'Same-sex relationships and gender identity': 'Attraction is not a sin, but acting on it is (Tract 32, December 2026). They say people should look to their own sins first, and should not use a strict belief to shut others out. Their earlier books were more accepting. They are critical of the trans movement, and warn parents against demonizing trans people.',
        'Gender roles and family': 'Family is central: committed couples running their household as a team (their "NeoCorp" family model), many children, and a deliberately chosen family culture. They praise a wife for her strength and ability over her charm.',
        'Language and blasphemy': 'Swearing is not a focus of the tradition.',
        'Authority, parents and rebellion': 'No church or leader speaks for God. Parents pass down a deliberate culture, and children have a duty to improve on it instead of believing exactly what their parents did. Rebellion that throws away family or discipline is a concern.',
        'Death, afterlife and suicide': 'The soul is not a ghost, and resurrection is expected as something a future technology does. Meaning comes from what you leave to descendants and the future. Giving in to despair is a sin, so stories that treat life as pointless run against it.',
        'Lying and deception': 'They value honest reasoning and changing your mind on evidence. They also admire cunning, and favor the Santa story because it teaches children that everyone in authority can tell them something untrue. A clever trick in a story is not a fault in itself.',
    },
    'media': 'Judges a story mainly by its message about family, discipline, progress and what it holds sacred, and less by intensity.',
    'status': 'estimated',
    'note': 'This description was checked against their tracts, books and website on December 27, 2026. The grades were written in November and December 2026 from an earlier description that left out idolatry and their belief in God, and still need rechecking against this one.',
}

d = json.load(open(os.path.join(G, 'data.json')))
out = {
    'name': NAME,
    'built': d.get('built'),
    'guide': GUIDE,
    'weights': {k: v[0] for k, v in W.items()},
    'grades': {},
}
for s in d['series']:
    e = s.get('entry')
    if not e:
        continue
    key = str(s['id']) if s.get('id') else 'e-' + e['slug']
    out['grades'][key] = grade(e)
# Written, series-by-series grades (Nov 24, 2026 onward) replace the estimates; kept in their own file.
WP = os.path.join(G, 'technopuritan_written.json')
written = json.load(open(WP)) if os.path.exists(WP) else {}
nw = 0
for key, w in written.items():
    if key in out['grades'] and w.get('grade') in ('S', 'A', 'B', 'C', 'D', 'F'):
        out['grades'][key] = {
            'frame': NAME,
            'grade': w['grade'],
            'aligns': w.get('aligns', ''),
            'concerns': w.get('concerns', ''),
        }
        nw += 1
print(nw, 'written grades applied')
json.dump(out, open(os.path.join(G, 'technopuritan.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter

print(
    len(out['grades']), 'series graded', sorted(Counter(g['grade'] for g in out['grades'].values()).items())
)
