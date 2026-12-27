"""Who made each review, when, and which outside records it matches. Writes scripts/records/{classics,school,christmas}.json.

Nothing here is served to readers and no guide's data changes. It reads two things:

- the change history of the entry files, for which AI committed each review and each later change to its ratings.
  A commit with no co-author line is written as 'unknown', never guessed;
- the entries and the cached Open Library results, for standard ids. An id is written only on a solid match (see
  `open_library` below), and `null` means nobody has found one yet.

Needs the full history (`git fetch --unshallow`). Safe to re-run: the output only changes when an entry does.
See scripts/records/README.md for the fields.
"""

import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'scripts' / 'records'
ENTRY_DIRS = [
    'scripts/classics/entries',
    'scripts/classics/newer',
    'scripts/classics/short',
    'scripts/christmas/entries',
]
AGE_RULE = 'scripts/codebook/age-rule.md'
# the parts of an entry that rate the work, as against its title, premise or sources
RATINGS = {
    'lenses': 'philosophies',
    'G': 'grades',
    'F': 'grades',
    'content': 'content scores',
    'overall': 'overall score',
    'band_floor': 'age',
    'axes': 'leanings',
    'found': 'moral foundations',
    'outlook': 'outlook',
    'hope': 'outlook',
}
GUIDES = ['classics', 'school', 'christmas']


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def entries_at(rev, paths):
    """Every entry in these files as they stood at a commit, by id."""
    asked = ''.join(f'{rev}:{path}\n' for path in paths).encode()
    out = subprocess.run(
        ['git', 'cat-file', '--batch'], cwd=ROOT, check=True, capture_output=True, input=asked
    ).stdout
    found, at = {}, 0
    while at < len(out):
        line_end = out.index(b'\n', at)
        head = out[at:line_end]
        at = line_end + 1
        if head.endswith(b' missing'):  # that commit added or removed the file
            continue
        size = int(head.split()[-1])
        found.update({e['id']: e for e in json.loads(out[at : at + size])})
        at += size + 1
    return found


def history():
    """Walk the history oldest first: when each review appeared, and each commit that changed its ratings.

    Merges are passed over, since what they bring in is already counted at its own commit.
    """
    commits, made, changed = {}, {}, {}
    for rev in git(
        'log', '--no-merges', '--topo-order', '--reverse', '--format=%H', '--', *ENTRY_DIRS
    ).split():
        names = git(
            'diff-tree',
            '--root',
            '--no-commit-id',
            '--no-renames',
            '--name-only',
            '-r',
            rev,
            '--',
            *ENTRY_DIRS,
        )
        paths = [p for p in names.splitlines() if p.endswith('.json')]
        before, after = entries_at(f'{rev}^', paths), entries_at(rev, paths)
        short = rev[:10]
        used = False
        for key, entry in after.items():
            if key not in made and key not in before:
                made[key] = short
                used = True
            elif key in before:
                parts = sorted(
                    {name for part, name in RATINGS.items() if entry.get(part) != before[key].get(part)}
                )
                if parts:
                    changed.setdefault(key, []).append({'commit': short, 'what': parts})
                    used = True
        if used:
            date, subject, models = (
                git(
                    'show',
                    '-s',
                    '--date=short',
                    '--format=%ad%x1f%s%x1f%(trailers:key=Co-Authored-By,valueonly,separator=%x2C )',
                    rev,
                )
                .strip('\n')
                .split('\x1f')
            )
            rule = git('log', '-1', '--format=%h', '--abbrev=10', rev, '--', AGE_RULE).strip()
            commits[short] = {
                'date': date,
                'committed_by': re.sub(r'\s*<[^>]*>', '', models).strip() or 'unknown',
                'subject': subject,
                'age_rule': rule or None,
            }
    return commits, made, changed


def plain(text):
    text = unicodedata.normalize('NFKD', str(text).lower())
    text = ''.join(c if c.isalnum() else ' ' for c in text if not unicodedata.combining(c))
    return re.sub(r'^(the|a|an) ', '', ' '.join(text.split()))


def surname(name):
    words = [
        w
        for w in plain(re.split(r'\s*(?:\(|;|,| and | & | with )', name)[0]).split()
        if w not in ('jr', 'sr')
    ]
    return words[-1] if words else ''


def open_library(entry, cache, checked):
    """The Open Library record, only when it is surely this work.

    Solid means the same title and the same first author. The build's own search is looser (it can settle for another
    book by the same author), so records under a translated or longer title count only if listed in checked.json.
    """
    hit = cache.get(entry['slug']) or {}
    if not hit.get('key') or not hit.get('title'):
        return None
    if checked.get(entry['slug']) == hit['key']:
        return hit
    who = surname(entry['author'])
    first = (hit.get('author_name') or [''])[0]
    return (
        hit if plain(hit['title']) == plain(entry['title']) and who and who in plain(first).split() else None
    )


def wikipedia(entry):
    """The work's own Wikipedia page: its name, without a closing '(novel)', must be the title."""
    for url in entry.get('sources', []):
        page = re.fullmatch(r'https?://en\.wikipedia\.org/wiki/([^#?]+)', url)
        if page:
            name = re.sub(r'_\([^)]*\)$', '', unquote(page[1])).replace('_', ' ')
            if plain(name) == plain(entry['title']):
                return url
    return None


def ids(entry, cache, checked):
    record = open_library(entry, cache, checked)
    listed = (record or {}).get('id_project_gutenberg', [])
    if entry.get(
        'pg'
    ):  # the entry's own number counts only when Open Library lists the same one for the work
        gutenberg = int(entry['pg']) if str(entry['pg']) in listed else None
    else:  # with several numbers there is no telling which translation or edition is meant
        gutenberg = int(listed[0]) if len(listed) == 1 else None
    standard = (record or {}).get('id_standard_ebooks') or []
    return {
        'open_library': record['key'].rsplit('/', 1)[-1] if record else None,
        'gutenberg': gutenberg,
        'standard_ebooks': standard[0] if len(standard) == 1 else None,
        'wikipedia': wikipedia(entry),
        'isbn': [],
        'imdb': None,
        'isrc': None,
    }


def main():
    if git('rev-parse', '--is-shallow-repository').strip() == 'true':
        sys.exit('This copy has only part of the history. Run: git fetch --unshallow')
    commits, made, changed = history()
    cache = json.loads((ROOT / 'scripts/classics/olcache.json').read_text())
    checked = json.loads((OUT / 'checked.json').read_text())['open_library']
    current = {}
    for folder in ENTRY_DIRS:
        for path in sorted((ROOT / folder).glob('*.json')):
            current.update({e['id']: e for e in json.loads(path.read_text())})
    kinds = {}  # a page two kinds of work both cite (the song and the picture book) can't belong to both
    for entry in current.values():
        kinds.setdefault(wikipedia(entry), set()).add(entry.get('kind') or 'book')
    for guide in GUIDES:
        rows = {}
        for title in json.loads((ROOT / f'{guide}-guide/data.json').read_text())['series']:
            key = title['id']
            entry = current[key]
            found = ids(entry, cache, checked)
            if len(kinds[found['wikipedia']]) > 1:
                found['wikipedia'] = None
            rows[key] = {
                'slug': entry['slug'],
                'title': title['title'],
                'kind': title['kind'],
                'made': made.get(key, 'unknown'),
                'ratings_changed': changed.get(key, []),
                'ids': found,
            }
        used = {r['made'] for r in rows.values()} | {
            c['commit'] for r in rows.values() for c in r['ratings_changed']
        }
        out = {'commits': {k: v for k, v in commits.items() if k in used}, 'titles': rows}
        (OUT / f'{guide}.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
        have = {
            k: sum(bool(r['ids'][k]) for r in rows.values())
            for k in ('open_library', 'gutenberg', 'standard_ebooks', 'wikipedia')
        }
        unknown = sum(r['made'] == 'unknown' for r in rows.values())
        print(f'{guide}: {len(rows)} titles, {unknown} with no known start, ids {have}')


if __name__ == '__main__':
    main()
