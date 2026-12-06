"""Classics Worldview Guide: a fork of the manga guide's app for classic books (Christian, Dec 1, 2026:
"begin an alternative to manga page for the classics. So similar in all respects, but it goes into the ideology of
each classic book").

Copies manga-guide/index.html, deep.js and explained.js into classics-guide/ and swaps the manga wording, fields and
links for books. Re-run after the manga app changes so the classics guide keeps its improvements:
    python3 scripts/classics_fork.py
Data comes from scripts/classics_build.py (classics-guide/*.json); the About page is classics-guide/about.js (hand-written).
Every swap is checked: if the manga app's text changed so that a swap no longer matches, the script stops and names it.
"""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, DST = ROOT / 'manga-guide', ROOT / 'classics-guide'
DST.mkdir(exist_ok=True)


def series_to_books(s):
    """Visible text only: 'series' is a manga word. Identifiers (D.series, 'series' route) are untouched."""
    plural_after = (
        r'(?=\s+(?:are|were|appear|match|take|engage|suited|left|ranked|also|kids|in this|closest|that)\b)'
    )
    before = (
        r'((?:No|no|Only|only|such|Such|graded|analyzed|most-read|Popular|some|Some|Over-limit|length\}|\}) )'
    )
    s = re.sub(before + r'series(?![\w\'"-])', r'\1books', s)
    s = re.sub(before + r'Series(?![\w\'"-])', r'\1Books', s)
    s = re.sub(r'(?<![.\w\'"/-])Series(?![\w\'"-])' + plural_after, 'Books', s)
    s = re.sub(r'(?<![.\w\'"/-])series(?![\w\'"-])' + plural_after, 'books', s)
    s = re.sub(r'(?<![.\w\'"/-])Series(?![\w\'"-])', 'Book', s)
    s = re.sub(r'(?<![.\w\'"/-])series(?![\w\'"-])', 'book', s)
    s = s.replace('book by book', 'book by book')
    return s


def swap(s, old, new, name, count=1):
    n = s.count(old)
    if n < count:
        sys.exit(
            f'classics_fork: swap "{name}" did not match (found {n}). Update the swap for the new manga app.'
        )
    return s.replace(old, new)


def rsub(s, pat, new, name, flags=0):
    s2, n = re.subn(pat, new, s, flags=flags)
    if not n:
        sys.exit(f'classics_fork: swap "{name}" did not match. Update the swap for the new manga app.')
    return s2


DESC = "A neutral guide for families of every background: what each classic book holds up as a good life, graded S to F from your own tradition's view."

h = (SRC / 'index.html').read_text()
h = h.replace(
    '<script src="creators.js"></script>\n', ''
)  # manga-only data; the classics guide has no creators.js
# --- head
h = rsub(
    h,
    r'<meta name="description" content="[^"]*">',
    f'<meta name="description" content="{DESC}">',
    'meta description',
)
h = rsub(
    h,
    r'<meta property="og:description" content="[^"]*">',
    f'<meta property="og:description" content="{DESC}">',
    'og description',
)
h = rsub(
    h,
    r'(<link rel="canonical" href=")https://www\.theblessedfigtree\.com/manga-guide/',
    r'\1https://www.theblessedfigtree.com/classics-guide/',
    'canonical',
)
h = rsub(
    h,
    r'(<meta property="og:url" content=")https://www\.theblessedfigtree\.com/manga-guide/',
    r'\1https://www.theblessedfigtree.com/classics-guide/',
    'og url',
)
h = rsub(
    h,
    r'<title>[^<]*</title>',
    '<title>Classics Worldview Guide for Families | The Blessed Fig Tree, Antigo, WI</title>',
    'title',
)
h = rsub(
    h,
    r'<meta property="og:title" content="[^"]*">',
    '<meta property="og:title" content="Classics Worldview Guide for Families">',
    'og title',
)
# --- storage: own state, but start from the family's manga-guide tradition if they picked one there
h = swap(
    h,
    "try { Object.assign(state, JSON.parse(localStorage.getItem('mwg-state2') || '{}')); } catch (e) {}",
    "try { const _c = localStorage.getItem('cwg-state2'); if (_c) Object.assign(state, JSON.parse(_c)); else { const _m = JSON.parse(localStorage.getItem('mwg-state2') || '{}'); ['profile','age','band'].forEach(k => { if (_m[k] !== undefined) state[k] = _m[k]; }); } } catch (e) {}",
    'state load',
)
h = swap(
    h,
    "localStorage.setItem('mwg-state2', JSON.stringify(state))",
    "localStorage.setItem('cwg-state2', JSON.stringify(state))",
    'state save',
)
# --- brand, nav, loading screen, shelf
h = rsub(
    h,
    r'(<a class="brand" href="#start">.*?</svg>)([^<]*)',
    lambda m: m.group(1) + 'Classics Worldview Guide',
    'brand text',
    flags=re.S,
)
h = swap(
    h,
    '<a href="#start" data-view="start">Find manga</a>',
    '<a href="#start" data-view="start">Find a classic</a>',
    'nav find',
)
h = swap(
    h,
    '<a href="#popular" data-view="popular">Popular manga</a>',
    '<a href="#popular" data-view="popular">Most-read classics</a>',
    'nav popular',
)
h = swap(
    h,
    '<a href="#browse" data-view="browse">All manga, with filters</a>',
    '<a href="#browse" data-view="browse">All classics, with filters</a>',
    'nav browse',
)
h = rsub(h, r'<figure class="mhero mload-hero">.*?</figure>', '', 'load hero')
h = swap(
    h,
    'Find out what a manga teaches, before your kid reads it or after.',
    'Find out what a classic teaches, before your family reads it or after.',
    'lede',
    1,
)
h = rsub(
    h,
    r'Loading more than 3,000 manga and their grades:',
    'Loading the classics and their grades:',
    'load note',
)
h = rsub(
    h,
    r'<aside class="mshelf" aria-label="Find them on the shelf">.*?</aside>',
    '<aside class="mshelf" aria-label="Find them on the shelf"><h2>Find them on the shelf</h2><p>The Blessed Fig Tree, 800 5th Ave, Antigo, keeps classics new and used, from paperbacks for school to old hardcovers. Bring a list from this guide, or ask us about any title. <a href="../#visit">Hours and directions</a> · <a href="../book-guide/">How to date and value an old copy</a></p></aside>',
    'shelf aside',
    flags=re.S,
)
h = h.replace('What is your kid reading, and what does it teach?', 'What does this classic teach?')
# --- data notes
h = swap(
    h,
    "// Cover art is shown straight from AniList's image CDN (the image the AniList API provides for display); nothing is copied into this site.",
    "// Cover pictures are shown straight from Open Library's cover service; nothing is copied into this site.",
    'cover note',
)
h = swap(h, "' (AniList)'", "''", 'band chip source')
h = rsub(
    h,
    r'<p>Some series also get a <strong>minimum band</strong>.*?</p>',
    '<p>Some books also get a <strong>minimum band</strong> when a quick read built from summaries could understate something on the page. Hover the age chip to see why.</p>',
    'band floor text',
    flags=re.S,
)
h = swap(
    h, 'Search any manga to see what it teaches', 'Search any classic to see what it teaches', 'find label'
)
h = swap(
    h,
    'placeholder="Search a manga, e.g. Naruto"',
    'placeholder="Search a classic, e.g. Jane Eyre or Dickens"',
    'find placeholder',
)
h = swap(
    h, '<a href="#browse">browse all manga</a>', '<a href="#browse">browse all classics</a>', 'find empty'
)
h = swap(
    h,
    "['#about','About this guide','What manga is, the culture around it, the main terms, and what this guide is for.']",
    "['#about','About this guide','What makes a classic, how to read an old book, editions and translations, and what this guide is for.']",
    'explore about',
)
h = swap(
    h,
    "['#popular','Popular manga','The series kids talk about most, with their grades.']",
    "['#popular','Most-read classics','The classics families read most, with their grades.']",
    'explore popular',
)
h = swap(
    h,
    "['#browse','All manga','Search, filter by publisher and maturity, sort any way.']",
    "['#browse','All classics','Search, filter by kind of book and maturity, sort any way.']",
    'explore browse',
)
h = swap(
    h,
    "['#ideas','By philosophy','Which manga lean toward Stoicism, nihilism, faith and more.']",
    "['#ideas','By philosophy','Which classics lean toward Stoicism, nihilism, faith and more.']",
    'explore ideas',
)
h = swap(
    h,
    'Answer a few questions (or all of them) and get manga ranked for your family.',
    'Answer a few questions (or all of them) and get classics ranked for your family.',
    'explore quiz',
)
h = rsub(h, r'<figure class="mhero"><img src="\.\./img/manga_hero\.webp"[^>]*></figure>', '', 'start hero')
h = swap(h, '<h1>All manga</h1>', '<h1>All classics</h1>', 'browse h1')
h = rsub(h, r'Every English-licensed manga in the catalog\.', 'Every classic in the catalog.', 'browse lede')
h = swap(h, '<a href="#start">Find manga</a>', '<a href="#start">Find a classic</a>', 'find link', 1)
h = swap(h, '<h1>Popular manga</h1>', '<h1>Most-read classics</h1>', 'popular h1')
h = rsub(
    h,
    r'The most-read manga with an official English edition, ranked by how many readers track them on AniList\.',
    'The classics most read today, ranked by how many readers have logged them on Open Library.',
    'popular lede',
)
h = rsub(
    h,
    r"Popularity is AniList's count of readers tracking each series\.",
    'Popularity is the number of Open Library readers who logged each book as read, reading or want to read.',
    'popular note',
)
h = rsub(
    h,
    r'Pick a philosophy or worldview to see which manga sit closest to it\.',
    'Pick a philosophy or worldview to see which classics sit closest to it.',
    'ideas lede',
)
# --- the "read it" links: whole books free where they are in the public domain
h = rsub(
    h,
    r'const PV_SRC = \{',
    "const PV_SRC = {\n  gutenberg: v => ['Read the whole book free', v.note || 'On Project Gutenberg, the free library of public-domain books'],\n  standard: v => ['Read a carefully edited free edition', 'On Standard Ebooks, free and public domain'],\n  shop: v => ['Still under copyright: ask us for a copy', v.note || 'Not free to read online in the United States. We can find you a new or used copy at The Blessed Fig Tree.'],",
    'preview sources',
)
h = swap(
    h,
    '<span class="eyebrow">Look inside before you buy</span>',
    '<span class="eyebrow">Read it</span>',
    'preview eyebrow',
)
h = swap(
    h,
    "Opens the publisher's own free preview in a new tab. We link to it and never copy pages.",
    'Free texts open in a new tab; they are in the public domain in the United States. A good printed edition with notes is worth having too; ask us.',
    'preview note',
)
# --- facts table
h = rsub(
    h,
    r"const facts = \[\['Japanese title', s\.native\].*?\]\]\.filter\(x=>x\[1\]\);",
    "const facts = [['Author', (s.creators||[]).map(c=>c.name).join(', ')], ['First published', s.yearLabel || s.year], ['Original language', s.lang], ['Original title', s.orig || ''], ['Length', s.pages ? `About ${s.pages} pages in a typical edition` : ''], ['Kind of book', (s.genres||[]).join(', ')], ['Good editions', (s.publishers||[]).map(x=>x.name + (x.notes?` (${x.notes})`:'')).join('; ')]].filter(x=>x[1]);",
    'facts',
    flags=re.S,
)
h = swap(
    h,
    '<p class="covercap">Cover art via AniList</p>',
    '<p class="covercap">Cover via Open Library</p>',
    'cover caption',
)
h = rsub(
    h,
    r'\[s\.id&&`<a href=\"https://anilist\.co/manga/\$\{s\.id\}\">AniList</a>`, s\.mu&&`<a href=\"https://www\.mangaupdates\.com/series/\$\{Number\(s\.mu\)\.toString\(36\)\}\">MangaUpdates</a>`\]',
    '[s.ol&&`<a href="https://openlibrary.org${s.ol}">Open Library</a>`, s.wiki&&`<a href="${s.wiki}">Wikipedia</a>`]',
    'db links',
)
h = swap(
    h,
    'No content tags found in AniList or MangaUpdates.',
    'No outside content tags for this book.',
    'no tags',
)
h = swap(
    h,
    'AniList tags with the share of readers who agreed they apply (50% or more shown), and MangaUpdates categories. Volunteer-tagged and unverified.',
    'Subjects from Open Library. Volunteer-tagged and unverified.',
    'tags note',
)
h = h.replace('No publisher rating on file yet.', '')
# --- method page
h = swap(
    h,
    'English publisher, creators and content tags from AniList, MangaUpdates and MangaDex only.',
    'Author, date and subjects from Open Library only.',
    'label not analyzed',
)
h = swap(
    h,
    'Built from official synopses, publisher ratings, parent guides, reviews and fan-wiki plot facts. No pages read.',
    "Built from the text's well-known plot, standard study guides, encyclopedias, parent guides and reviews. The book was not reread for the entry.",
    'label summaries',
)
h = swap(
    h,
    'Checked against the official English edition and signed off by a reviewer.',
    'Checked against the full text and signed off by a reviewer.',
    'label full',
)
h = rsub(
    h,
    r'<h2>Sources</h2><p>AniList, MangaUpdates, MangaDex,.*?</p>',
    '<h2>Sources</h2><p>The books themselves (most are free to read on Project Gutenberg), Open Library, Wikipedia, encyclopedias, study guides, parent guides and reviews.</p>',
    'sources',
    flags=re.S,
)
h = rsub(
    h,
    r'Data: AniList, MangaUpdates, MangaDex, Wikipedia\.',
    'Data: Open Library, Project Gutenberg, Wikipedia.',
    'footer data',
)
# --- hide manga-only controls that have no meaning for books
h = h.replace('MangaDex content rating', 'Content rating')
h = h.replace(
    '${s.year?` <span class="count">${esc(s.year)}</s',
    '${s.year?` <span class="count">${esc(s.yearLabel || s.year)}</s',
)
h = swap(
    h,
    "const subline = s => [s.native, s.year, pubs(s).join(', ')]",
    'const subline = s => [s.native, s.yearLabel || s.year]',
    'subline',
)
h = h.replace('Every analyzed series', 'Every analyzed book').replace(
    'Each analyzed series', 'Each analyzed book'
)
h = series_to_books(h)
h = h.replace('Search a classic, e.g. Jane Eyre or Dickens', 'Search a classic, e.g. Jane Eyre or Dickens')
# remaining 'manga' words in visible text
for a, b in [
    ('each manga', 'each classic'),
    ('Each manga', 'Each classic'),
    (' a manga', ' a classic'),
    ('any manga', 'any classic'),
    ('the manga', 'the classic'),
    ('which manga', 'which classics'),
]:
    h = h.replace(a, b)
h = re.sub(r'(?<![|/-])\bmanga\b(?![-_./ ]?(?:plus|up|million)\b)(?![-_./])', 'classics', h)
h = h.replace('Manga Worldview Guide', 'Classics Worldview Guide')
# --- look: old-book serif type instead of the manga ink display face
h = h.replace(
    '</head>',
    '<style>/* classics: book-guide look */:root{--f-manga:"Young Serif","Fraunces",Georgia,serif}.brand,h1{text-transform:none!important;letter-spacing:0!important}h1{text-shadow:none!important}</style>\n</head>',
    1,
)
# --- Dec 1: family look for young parents (family.css / family.js are hand-written and live only in classics-guide/)
h = h.replace(
    '</head>',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Figtree:wght@400;500;700&display=swap">\n<link rel="stylesheet" href="family.css">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap">\n<link rel="stylesheet" href="library.css">\n</head>',
    1,
)
h = swap(
    h,
    '<script src="explained.js"></script>',
    '<script src="explained.js"></script>\n<script src="authors.js"></script>\n<script src="family.js"></script>\n<script src="history.js"></script>',
    'family.js',
)
h = h.replace(
    'placeholder="Search a classic, e.g. Jane Eyre or Dickens"',
    'placeholder="Search a title or author, e.g. Little Women"',
)
h = h.replace(
    'class="eyebrow">Search any classic to see what it teaches</label>',
    'class="fam-ask">Looking for a particular book?</label>',
)
h = h.replace(
    '<meta property="og:image" content="https://www.theblessedfigtree.com/og.png">',
    '<meta property="og:image" content="https://www.theblessedfigtree.com/classics-guide/img/og.jpg">',
)
(DST / 'index.html').write_text(h)

for f in ['deep.js', 'explained.js']:
    t = (SRC / f).read_text()
    t = t.replace('Every analyzed series', 'Every analyzed book').replace(
        'Each analyzed series', 'Each analyzed book'
    )
    t = series_to_books(t)
    t = t.replace('<a href="#start">Find manga</a>', '<a href="#start">Find a classic</a>')
    for a, b in [
        ('each manga', 'each classic'),
        ('Each manga', 'Each classic'),
        (' a manga', ' a classic'),
        ('any manga', 'any classic'),
        ('the manga', 'the classic'),
    ]:
        t = t.replace(a, b)
    t = re.sub(r'\bmanga\b(?![-_./])', 'classics', t)
    (DST / f).write_text(t)

left = [m.group(0) for m in re.finditer(r'.{30}(?:AniList|MangaUpdates|MangaDex|anilist).{30}', h)]
print('classics_fork: wrote', DST, '| leftover manga-database mentions:', len(left))
for l in left[:12]:
    print('   ', l)
