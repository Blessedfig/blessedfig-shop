#!/usr/bin/env python3
"""Put the plain-word warnings (scripts/manga/plain_notes.json) into the manga guide's write-ups.

The quick reviews' notes were written in database shorthand ("MU Harem genre, Big Breasts"). plain_notes.json holds the
sentence a parent reads instead: {title id: {"content": {category: [old, new]}, "concerns": {tradition: [old, new]}}}.
plain_text.json does the same for the rest of a review (plot summary, message, values, the list to check):
{title id: [[path in the entry, old, new]]}, where a path names a row by its category or tradition.

This one step edits the text of data.json and realign.json in place, so visitors don't download both wordings. Text is
replaced only while it still reads exactly as the old one, so re-running changes nothing, and text that has since been
rewritten elsewhere is left alone and counted. To correct a wording later, add the better one after it: the last
wording in the row is the one shown, and any earlier one is replaced by it. Run before guide_slim.py (`scripts/build.sh manga` does).

    python3 scripts/manga_plain_notes.py           # apply
    python3 scripts/manga_plain_notes.py check     # report only"""

import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'scripts', 'manga', 'plain_notes.json')
MORE = os.path.join(ROOT, 'scripts', 'manga', 'plain_text.json')
GUIDE = os.path.join(ROOT, 'manga-guide')
# Where each kind of note sits in a title's entry: the list, the field that names the row, the field with the text.
PLACES = {'content': ('content', 'category', 'note'), 'concerns': ('frames', 'frame', 'concerns')}


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def rewrite(entry, notes, count):
    """Swap one title's old notes for the new ones."""
    for kind, rows in notes.items():
        where, name, text = PLACES[kind]
        found = {row.get(name): row for row in entry.get(where) or []}
        for key, (*earlier, new) in rows.items():
            now = found.get(key, {}).get(text)
            if now in earlier:
                found[key][text] = new
                count['replaced'] += 1
            else:
                count['already plain' if now == new else 'changed since, left alone'] += 1


def step(node, key):
    """One step down a path: a row by its category or tradition, or a plain key."""
    if isinstance(node, list) and isinstance(key, str):
        return next((row for row in node if key in (row.get('category'), row.get('frame'))), {})
    return node[key] if isinstance(node, list) else (node or {}).get(key)


def rewrite_text(entry, rows, count):
    """Swap the other parts of one title's review."""
    for path, *earlier, new in rows:
        node = entry
        for key in path[:-1]:
            node = step(node, key)
        last = path[-1]
        if isinstance(node, list):  # the list to check: found by its text, since items may move
            now = next((t for t in (*earlier, new) if t in node), None)
            last = node.index(now) if now in earlier else None
        else:
            now = (node or {}).get(last)
        if now in earlier:
            node[last] = new
            count['replaced'] += 1
        else:
            count['already plain' if now == new else 'changed since, left alone'] += 1


def main():
    plain = load(SRC)
    data, realign = load(os.path.join(GUIDE, 'data.json')), load(os.path.join(GUIDE, 'realign.json'))
    # The page shows realign.json's entry where there is one, and data.json's otherwise.
    entries = {str(s['id']): s.get('entry') for s in data['series']} | realign['entries']
    count = {'replaced': 0, 'already plain': 0, 'changed since, left alone': 0}
    for title, notes in plain.items():
        rewrite(entries.get(title) or {}, notes, count)
    for title, rows in load(MORE).items():
        rewrite_text(entries.get(title) or {}, rows, count)
    print('plain notes:', ', '.join(f'{n} {what}' for what, n in count.items()))
    if sys.argv[1:] == ['check']:
        return
    for name, obj in (('data.json', data), ('realign.json', realign)):
        with open(os.path.join(GUIDE, name), 'w', encoding='utf-8') as f:
            json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main()
