#!/usr/bin/env python3
"""Build manga-guide/cast.js: the "Who's who" cast list on every series page.

- Idea pictures: each character the review names under "Ideas given a face" gets one of
  24 idea groups, read by hand (scripts/manga/idea_labels.json, ideology text -> code).
  New ideology text with no label shows its words without a picture; label it and rebuild.
- Full cast and every name a character goes by are looked up live from AniList in the
  reader's browser when a series page opens. Nothing from AniList is stored on the site
  (their terms bar bulk collection). Names only: no character art, no spoiler names.

Run: python3 scripts/manga_cast.py
"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'manga-guide', 'data.json')
LABELS = os.path.join(ROOT, 'scripts', 'manga', 'idea_labels.json')
OUT = os.path.join(ROOT, 'manga-guide', 'cast.js')
PAGE = os.path.join(ROOT, 'manga-guide', 'index.html')

# code: (picture, short name, what the group covers)
FAM = {
    'H': ('🛡️', 'Protecting and caring', 'Protecting the weak, mercy, compassion, giving oneself for others'),
    'B': ('🤝', 'Bonds and loyalty', 'Friendship, family, comrades, belonging'),
    'L': ('❤️', 'Love', 'Romantic love, devotion, and possessive or obsessive love'),
    'O': ('🌅', 'Hope and effort', 'Perseverance, hard work, courage, growing up'),
    'Z': ('🪁', 'Freedom and the true self', 'Choosing your own path, authenticity, independence'),
    'E': ('🟰', 'Equal dignity', 'Worth beyond birth, looks or kind; seeing the outsider as a person'),
    'W': ('🕊️', 'Peace', 'Nonviolence, dialogue, coexistence instead of war'),
    'N': ('🌿', 'Nature and harmony', 'Living alongside nature, spirits or other beings'),
    'F': ('🕯️', 'Faith and the sacred', 'Religion, gods, spirits; sincere faith or faith misused'),
    'K': ('🔍', 'Knowledge and reason', 'Science, logic, truth-seeking; also science without ethics'),
    'A': ('🎨', 'Art, craft and play', 'Creative work, music, cooking, games, enjoying the everyday'),
    'T': ('📜', 'Tradition, honor and duty', 'Duty, rank, bloodline, honor codes, family expectations'),
    'J': ('⚖️', 'Justice and law', 'Law, punishment, atonement, vigilante justice'),
    'C': ('⛓️', 'Control and order', 'State power, rules imposed from above, control of others'),
    'Q': ('🧮', 'The greater good', 'Weighing lives: sacrificing some to save many'),
    'V': ('⚡', 'Revolution and change', 'Overturning the order, remaking the world'),
    'P': ('✊', 'Power and strength', 'Might makes right, domination, strength as worth'),
    'G': ('💰', 'Self-interest and pleasure', 'Money, status, ambition at any cost, indulgence'),
    'D': ('🎭', 'Deceit and using people', 'Manipulation, lies, treating people as tools'),
    'R': ('🗡️', 'Revenge', 'Vengeance and grudges, however justified they feel'),
    'S': ('🏕️', 'Survival', 'Self-preservation first, by any means'),
    'M': ('🐑', 'Fitting in, and prejudice', 'Pressure to conform; judging or excluding those who differ'),
    'X': ('🕳️', 'Despair and nihilism', 'Nothing matters; destruction, a wish to die or to end everything'),
    'Y': ('🌙', 'Escape into fantasy', 'Living in a dream, a game, a story instead of real life'),
}


def main():
    d = json.load(open(DATA))
    labels = json.load(open(LABELS))
    per, missing = {}, []
    for s in d['series']:
        e = s.get('entry') or {}
        pers = ((e.get('delivery') or {}).get('personified')) or []
        if not pers:
            continue
        codes = ''
        for c in pers:
            k = labels.get(c['ideology'].strip())
            if not k:
                missing.append(c['ideology'])
                k = '-'
            codes += k
        per[str(s['id'])] = codes
    fam = {k: list(v) for k, v in FAM.items()}
    js = open(os.path.join(ROOT, 'scripts', 'manga', 'cast_template.js')).read()
    js = js.replace('/*FAM*/{}', json.dumps(fam, ensure_ascii=False)).replace(
        '/*PER*/{}', json.dumps(per, separators=(',', ':'))
    )
    open(OUT, 'w').write(js)
    page = open(PAGE).read()
    if 'src="cast.js"' not in page:
        page = page.replace(
            '<script src="creators.js"></script>',
            '<script src="creators.js"></script>\n<script src="cast.js"></script>',
        )
        open(PAGE, 'w').write(page)
    print(f'{len(per)} series with idea pictures; {len(missing)} ideas without a label')
    for m in missing[:20]:
        print('  unlabelled:', m)


if __name__ == '__main__':
    main()
