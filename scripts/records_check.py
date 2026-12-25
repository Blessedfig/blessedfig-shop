"""Check the files people and tables depend on: human_marks/marks.json, labels/crosswalk.json and records/*.json.

Prints every fault and exits 1 on any. It changes nothing.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RENAMED = {  # the names guide-app/app.js shows for three older labels
    'Might makes right': 'Strength rules',
    'Collectivism/authoritarianism': 'Authoritarianism',
    'Moralistic therapeutic deism': 'Feel-good faith',
}
STANCES = {'Affirmed', 'Critiqued', 'Explored', 'Not there'}
MARKS = {'For', 'Against', 'Explores', 'Not there'}
KNOWS = {'whole work', 'part of it', 'memory'}
FIELDS = {'guide', 'id', 'field', 'value', 'who', 'date', 'knows_it_from', 'blind'}


def load(path):
    return json.loads((ROOT / path).read_text())


def philosophies():
    base, added = load('manga-guide/data.json')['lenses'], load('manga-guide/realign.json')
    return {RENAMED.get(x, x) for x in base + added['lenses'] if x not in added['retire_lenses']}


def crosswalk_faults(table, labels):
    listed = {g['label'] for i in table['ideas'] for g in i['guides']}
    for label in sorted(listed ^ (labels - set(table['guides_only']))):
        yield f'crosswalk: {label!r} is unknown, missing, or on both lists'
    for idea in table['ideas']:
        for g in idea['guides']:
            if g['match'] not in ('same', 'close', 'part') or (g['match'] != 'same' and not g.get('note')):
                yield f'crosswalk: {idea["key"]} to {g["label"]} needs a match of same, close or part, and a note unless same'


def mark_faults(marks, guides, labels, ideas):
    for n, m in enumerate(marks):
        where = f'human mark {n + 1}'
        if missing := FIELDS - set(m):
            yield f'{where}: missing {", ".join(sorted(missing))}'
            continue
        guide = guides.get(m['guide'])
        if not guide or str(m['id']) not in guide['ids']:
            yield f'{where}: no title {m["id"]} in {m["guide"]!r}'
            continue
        label, value = m.get('label'), m['value']
        good = {
            'philosophy': label in labels and value in STANCES,
            'idea': label in ideas and value in MARKS,
            'grade': label in guide['frames'] and value in set('SABCDF'),
            'age': type(value) is int and 0 <= value <= 18,
        }.get(m['field'], False)
        if not good:
            yield f'{where}: {m["field"]} {label!r} can not be {value!r}'
        if not re.fullmatch(r'reader-\d+', m['who']):
            yield f'{where}: who must be a code such as reader-1, never a name'
        if (
            not re.fullmatch(r'\d{4}-\d\d-\d\d', m['date'])
            or m['knows_it_from'] not in KNOWS
            or type(m['blind']) is not bool
        ):
            yield f'{where}: check date, knows_it_from and blind'


def record_faults(name, record, guide):
    if set(record['titles']) != guide['ids']:
        yield f'records/{name}: titles differ from the guide; run scripts/build.sh records'
    for key, row in record['titles'].items():
        for commit in [row['made'], *(c['commit'] for c in row['ratings_changed'])]:
            if commit != 'unknown' and commit not in record['commits']:
                yield f'records/{name}: {key} points to a missing commit {commit}'


def main():
    guides = {}
    added = set(load('manga-guide/realign.json')['frames'])
    for name in ('manga', 'classics', 'school', 'christmas'):
        data = load(f'{name}-guide/data.json')
        guides[name] = {'ids': {str(s['id']) for s in data['series']}, 'frames': set(data['frames']) | added}
    labels, table = philosophies(), load('scripts/labels/crosswalk.json')
    marks = load('scripts/human_marks/marks.json')
    faults = [
        *crosswalk_faults(table, labels),
        *mark_faults(marks, guides, labels, {i['key'] for i in table['ideas']}),
    ]
    for name in ('classics', 'school', 'christmas'):
        faults += record_faults(name, load(f'scripts/records/{name}.json'), guides[name])
    print('\n'.join(faults) or f'Records, label table and {len(marks)} human marks: no faults')
    sys.exit(bool(faults))


if __name__ == '__main__':
    main()
