"""School Reading Guide: a standalone copy of the Classics guide's app for what schools assign (Dec 3, 2026).

Copies classics-guide/index.html, deep.js, explained.js, authors.js and family.css into school-guide/, swaps the
wording and links, and adds the hand-written files in scripts/school/ (school.js start page by grade, about.js,
school.css look). Re-run after the classics app changes:
    python3 scripts/school_fork.py
Data comes from scripts/classics_build.py run with --out school-guide (see that script's header).
"""

import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, DST, OWN = ROOT / 'classics-guide', ROOT / 'school-guide', ROOT / 'scripts' / 'school'
DST.mkdir(exist_ok=True)


def swap(s, old, new, name):
    if old not in s:
        sys.exit(f'school_fork: swap "{name}" did not match. Update it for the new classics app.')
    return s.replace(old, new)


def words(s):
    """Visible words only: 'classic' -> 'school book'. Leaves 'Classical', URLs, file names and code alone."""
    s = s.replace('Classics Worldview Guide', 'School Reading Guide').replace(
        'Classics guide for families', 'Classics guide for families'
    )
    s = re.sub(r'(?<![\w/.\'"-])Classics(?![\w-])', 'School books', s)
    s = re.sub(r'(?<![\w/.\'"-])classics(?![\w-])', 'school books', s)
    s = re.sub(r'(?<![\w/.\'"-])Classic(?![\w-])', 'School book', s)
    s = re.sub(r'(?<![\w/.\'"-])classic(?![\w-])', 'school book', s)
    return s.replace('a school book', 'a school book').replace('an school', 'a school')


h = (SRC / 'index.html').read_text(encoding='utf-8')
h = h.replace('<script src="creators.js"></script>\n', '')  # manga-only data
h = swap(
    h,
    'https://www.theblessedfigtree.com/classics-guide/"',
    'https://www.theblessedfigtree.com/school-guide/"',
    'canonical',
)
h = swap(
    h,
    'what each classic book holds up as a good life',
    'what each book students read in school holds up as a good life',
    'description',
)
h = re.sub(
    r'<meta property="og:url" content="[^"]*">',
    '<meta property="og:url" content="https://www.theblessedfigtree.com/school-guide/">',
    h,
)
h = re.sub(
    r'<meta property="og:image" content="[^"]*">',
    '<meta property="og:image" content="https://www.theblessedfigtree.com/og.png">',
    h,
)
h = swap(
    h,
    "localStorage.getItem('cwg-state2'); if (_c)",
    "localStorage.getItem('swg-state2') || localStorage.getItem('cwg-state2'); if (_c)",
    'state load',
)
h = swap(h, "localStorage.setItem('cwg-state2',", "localStorage.setItem('swg-state2',", 'state save')
h = swap(h, '<script src="family.js"></script>', '<script src="school.js"></script>', 'start page')
h = swap(h, '<script src="history.js"></script>', '', 'history')
h = swap(
    h,
    '<link rel="stylesheet" href="family.css">',
    '<link rel="stylesheet" href="family.css"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@600;700&display=swap"><link rel="stylesheet" href="school.css">',
    'look',
)
# Mark this site as current in the shared "More from The Blessed Fig Tree" list
h = h.replace(
    'href="https://www.theblessedfigtree.com/classics-guide/" aria-current="page"',
    'href="https://www.theblessedfigtree.com/classics-guide/"',
)
h = words(h)
h = re.sub(
    r'\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2\?family=IM\+Fell[^>]*>\n<link rel="stylesheet" href="library.css">',
    '',
    h,
)
h = re.sub(r'\n<link rel="preload" as="image" href="img/library-800.webp"[^>]*>', '', h)
assert 'library' not in h.split('</head>')[0], 'school guide still links the classics library look'
(DST / 'index.html').write_text(h, encoding='utf-8')

for name in ('deep.js', 'explained.js'):
    (DST / name).write_text(words((SRC / name).read_text(encoding='utf-8')), encoding='utf-8')
for name in ('authors.js', 'family.css', 'numbers.js'):
    shutil.copy(SRC / name, DST / name)
for name in ('school.js', 'about.js', 'school.css'):
    shutil.copy(OWN / name, DST / name)
print('school_fork: school-guide/ written')
