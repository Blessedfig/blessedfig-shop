#!/usr/bin/env python3
"""Write each guide's topics.json, the "What's in it" list: the topics a title touches, how much, and which side it takes.

    python3 scripts/topics_build.py        # `scripts/build.sh topics` runs it

The notes are written by hand in scripts/topics/: books.json (classics and school) and christmas.json by entry slug,
chapter.json (the Chapter Book Guide's own reviews) the same way, and manga-*.json, any number of files, by title id.
Each guide reads only the files GUIDES gives it.
Each title has a list of topics, and every topic is written the same way:

    topic    one key of TOPICS
    amount   1 a moment, 2 a thread that runs through it, 3 the heart of the story
    side     "for" or "against" when the story clearly holds it up or speaks against it; left out when it takes no
             clear side
    note     one line on what happens. Name what a character is only where the work or its maker does. Give an exact
             amount (one scene, one page) only where a source states it.
    src      a link, where there is one, or a list of links when it takes more than one page
    why      what the judgment rests on: {"text": the scene, "src": [links]}
    other    the fair case on the other side, in the words its own side would accept, in the same shape. Write both or
             neither. When nobody serious disputes it, say so; do not invent a dispute.
    faiths   for the faith topic only: any of FAITHS, or an empty list for faith in God with no one religion

Nothing here changes a grade or an age. The labels readers see are in guide-app/app.js (TOPICS, FAITHS).
"""

import json
import os

from manga_evidence import by_title, load

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = ('adoption', 'children', 'divorce', 'lgbtq', 'faith', 'parent', 'war', 'drink', 'racism')
FAITHS = {'christian', 'jewish', 'muslim', 'hindu', 'buddhist', 'sikh', 'other'}
# each guide, and the files in scripts/topics/ that hold its notes; A Christmas Carol is in two guides
GUIDES = {
    'classics-guide': ('books',),
    'school-guide': ('books',),
    'christmas-guide': ('books', 'christmas'),
    'picture-guide': ('books', 'christmas', 'picture'),
    'chapter-guide': ('books', 'christmas', 'chapter'),
    'teen-guide': ('books', 'christmas', 'teen'),
    'manga-guide': ('manga-*',),
}


def check(slug, topics):
    """Stop on a note that the page could not show."""
    names = [t['topic'] for t in topics]
    ok = len(set(names)) == len(names) and all(
        t['topic'] in TOPICS
        and t['amount'] in (1, 2, 3)
        and t.get('side') in (None, 'for', 'against')
        and t['note']
        and (t['topic'] == 'faith') == ('faiths' in t)
        and set(t.get('faiths', [])) <= FAITHS
        and ('why' in t) == ('other' in t)
        and all(t[k]['text'] and t[k]['src'] for k in ('why', 'other') if k in t)
        for t in topics
    )
    if not ok:
        raise SystemExit(f'scripts/topics: fix {slug}')


def page_id(series):
    """How a page looks its title up in topics.json: the id, or the slug for the few titles without one."""
    return str(series['id']) if series['id'] else f'e-{series["entry"]["slug"]}'


def note_key(series, guide):
    """Manga notes are written by id, since most manga have no slug."""
    return page_id(series) if guide == 'manga-guide' else series['entry']['slug']


def main():
    files = {
        name: by_title(f'scripts/topics/{name}.json')
        for name in {n for names in GUIDES.values() for n in names}
    }
    for written in files.values():
        for key, topics in written.items():
            check(key, topics)
    unused = {(name, key) for name, written in files.items() for key in written}
    if both := set(files['books']) & set(files['christmas']):
        raise SystemExit(f'Written twice: {", ".join(sorted(both))}')
    for guide, names in GUIDES.items():
        notes = {key: topics for name in names for key, topics in files[name].items()}
        keys = {page_id(s): note_key(s, guide) for s in load(guide, 'data.json')['series'] if s.get('entry')}
        # the largest topics first
        marked = {
            i: sorted(notes[key], key=lambda t: -t['amount']) for i, key in keys.items() if key in notes
        }
        unused -= {(name, key) for name in names for key in keys.values()}
        with open(os.path.join(ROOT, guide, 'topics.json'), 'w', encoding='utf-8') as f:
            json.dump(marked, f, ensure_ascii=False, separators=(',', ':'))
            f.write('\n')
        print(f'{guide}: {len(marked)} of {len(keys)} titles')
    if unused:
        raise SystemExit(f'No title matches: {", ".join(f"{name}: {key}" for name, key in sorted(unused))}')


if __name__ == '__main__':
    main()
