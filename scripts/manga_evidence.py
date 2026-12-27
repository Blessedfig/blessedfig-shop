#!/usr/bin/env python3
"""The evidence for each manga's philosophy tags, and the list of what is still missing.

    python3 scripts/manga_evidence.py list 501 550   # titles 501 to 550 by readers: id, sources, tags, what is done
    python3 scripts/manga_evidence.py check          # stop on evidence the page could not show
    python3 scripts/manga_evidence.py count          # how many tags and titles are done in each 500

The evidence is written by hand in scripts/manga/evidence/*.json, any number of files, by title id. Each title has a
list of rows, one for each tag, in the shape scripts/classics/evidence uses:

    lens, stance, strength    the tag, as `list` prints it
    why       what in the story shows it, in one or two sentences
    basis     plot (what happens shows it), argued (the story's own voice makes the case), author (its maker said so)
              or reading (critics read it this way)
    where     the chapter, volume or arc, only as exactly as a source gives it
    src       links to pages that were opened and support it; a row with none is not written
    other     the fair case against our reading: {"text": ..., "src": [links]}
    change    where the source shows the tag is wrong: {"stance": ..., "strength": ..., "note": why}, or
              {"drop": true, "note": why}, which needs no `why` of its own

guide_slim.py puts each title's evidence in its own file, manga-guide/series/<id>.json, so the first load stays small.
manga_lens_fixes.py puts the changes into realign.json, which every page reads.
"""

import collections
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASES = ('plot', 'argued', 'author', 'reading')
STANCES = ('Affirmed', 'Critiqued', 'Explored')
SHOWN = ('why', 'basis', 'where', 'src', 'other')


def load(*path):
    with open(os.path.join(ROOT, *path), encoding='utf-8') as f:
        return json.load(f)


def by_title(pattern):
    """One dictionary from every file that matches; stops when two files write the same title."""
    out = {}
    for path in sorted(glob.glob(os.path.join(ROOT, *pattern.split('/')))):
        with open(path, encoding='utf-8') as f:
            more = json.load(f)
        if both := set(out) & set(more):
            raise SystemExit(
                f'{os.path.basename(path)}: already written in another file: {", ".join(sorted(both))}'
            )
        out |= more
    return out


def evidence():
    """{title id: {lens: row}}"""
    return {
        key: {row['lens']: row for row in rows}
        for key, rows in by_title('scripts/manga/evidence/*.json').items()
    }


def shown(rows):
    """What a title's page needs: {lens: {ev, was, changed}}"""
    out = {}
    for lens, row in rows.items():
        change = row.get('change') or {}
        if change.get('drop'):
            continue
        out[lens] = {'ev': {k: row[k] for k in SHOWN if row.get(k)}}
        if change:
            out[lens] |= {'was': f'{row["stance"]} {row["strength"]}', 'changed': change['note']}
    return out


def fixes(rows):
    """The changes to a title's tags, as realign.json's lens_fixes writes them."""
    changed = {lens: row['change'] for lens, row in rows.items() if row.get('change')}
    drop = [lens for lens, c in changed.items() if c.get('drop')]
    fix = [
        {'lens': lens, **{k: c[k] for k in ('stance', 'strength') if k in c}}
        for lens, c in changed.items()
        if not c.get('drop')
    ]
    return {**({'lenses_drop': drop} if drop else {}), **({'lenses_fix': fix} if fix else {})}


def titles():
    """Every reviewed title, most read first, with its tags as they stood before the evidence was checked."""
    from catalog_build import apply_lens_changes  # imported here: it needs scripts/ on the path

    data, realign = load('manga-guide', 'data.json'), load('manga-guide', 'realign.json')
    realign['lens_fixes'] = load('scripts', 'manga', 'lens_fixes.json')
    reviewed = [s for s in data['series'] if s.get('entry')]
    for s in reviewed:
        s['entry'] = realign['entries'].get(str(s['id']), s['entry'])
        apply_lens_changes(s, realign)
        s['key'] = str(s['id']) if s['id'] else f'e-{s["entry"]["slug"]}'
    return sorted(reviewed, key=lambda s: (-(s.get('popularity') or 0), s['id'] or 0))


def sided(entry):
    """The tags that take a side, strongest first."""
    tags = [
        x
        for x in entry.get('lenses') or []
        if (x.get('stance') or '').lower().startswith(('affirm', 'critiq')) and (x.get('strength') or 0) > 0
    ]
    return sorted(tags, key=lambda x: -x['strength'])


def row_problem(row, lenses):
    change = row.get('change') or {}
    if row.get('lens') not in lenses:
        return 'no such tag on this title'
    if change and not (change.get('note') and row.get('stance') and row.get('strength')):
        return 'a change needs a note, and the row the stance and strength it had'
    if change.get('drop'):
        return None
    if change and change.get('stance') not in STANCES:
        return f'change.stance must be one of {STANCES}'
    if not row.get('why') or row.get('basis') not in BASES:
        return f'needs why, and basis as one of {BASES}'
    if not row.get('src') or not all(u.startswith('http') for u in row['src']):
        return 'needs src links'
    other = row.get('other')
    if other and not (other.get('text') and other.get('src')):
        return 'other needs text and src'
    return None


def check():
    lenses = {s['key']: {x['lens'] for x in s['entry'].get('lenses') or []} for s in titles()}
    problems = []
    for key, rows in by_title('scripts/manga/evidence/*.json').items():
        if key not in lenses:
            problems.append(f'{key}: no reviewed title has this id')
            continue
        names = [row.get('lens') for row in rows]
        problems += [
            f'{key} {name}: written twice' for name, n in collections.Counter(names).items() if n > 1
        ]
        for row in rows:
            if problem := row_problem(row, lenses[key]):
                problems.append(f'{key} {row.get("lens")}: {problem}')
    if problems:
        raise SystemExit('\n'.join(problems))
    print('manga evidence: no problems')


def listing(first, last):
    done, topics = evidence(), by_title('scripts/topics/manga-*.json')
    for rank, s in enumerate(titles()[first - 1 : last], first):
        e = s['entry']
        row = {
            'rank': rank,
            'id': s['key'],
            'title': s['title'],
            'year': s.get('year'),
            'by': [c['name'] for c in s.get('creators') or []][:2],
            'write_up': e.get('markdown_file'),
            'premise': e.get('premise'),
            'message': e.get('life_message'),
            'sources': e.get('sources') or [],
            'tags': [
                [x['lens'], x['stance'], x['strength']]
                for x in sided(e)
                if x['lens'] not in done.get(s['key'], {})
            ],
            'topics_done': s['key'] in topics,
        }
        print(json.dumps(row, ensure_ascii=False))


def count():
    done, topics = evidence(), by_title('scripts/topics/manga-*.json')
    every = titles()
    for start in range(0, 2500, 500):
        part = every[start : start + 500 if start < 2000 else None]
        tags = [(s['key'], x['lens']) for s in part for x in sided(s['entry'])]
        have = sum(lens in done.get(key, {}) for key, lens in tags)
        print(
            f'{start + 1} to {start + len(part)}: evidence for {have} of {len(tags)} tags, '
            f'topics on {sum(s["key"] in topics for s in part)} titles'
        )


if __name__ == '__main__':
    match sys.argv[1:]:
        case ['list', first, last]:
            listing(int(first), int(last))
        case ['check']:
            check()
        case ['count']:
            count()
        case _:
            sys.exit(__doc__)
