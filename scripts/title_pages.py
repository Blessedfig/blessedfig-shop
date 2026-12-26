#!/usr/bin/env python3
"""Give each well-supported title a web page of its own, so a search for one book can land on its review.

A guide is one page that swaps its content after the # in the address, and search engines ignore that part. This
writes plain pages from the same data:
  classics-guide/<slug>/index.html    one per title that passes ready(), with a link into the full guide
  classics-guide/titles/index.html    the A to Z list that leads to them
  sitemap.xml                         the block between the title-pages comments

Titles that don't pass stay in the guide as before and get no page. A page whose title stops passing is removed.
Idempotent. The classics and topics builds run it; after editing authors.js by hand, run scripts/build.sh titles.
  python3 scripts/title_pages.py --check   # fail if any page is behind the guide's data
"""

import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import bookjar_strip
import catalog_build as catalog
import sitefamily

ROOT = Path(__file__).resolve().parent.parent
FOLDER = 'classics-guide'
SITE = 'https://www.theblessedfigtree.com'
UNREAD = ROOT / 'scripts/classics/author_notes_unread.json'
MARK = '<meta name="generator" content="scripts/title_pages.py">'
START, END = '<!-- title-pages:start -->', '<!-- title-pages:end -->'

SURE_ENOUGH = {'medium', 'medium-high', 'high'}
MIN_SOURCED = 2  # points with a source behind them, so a page says more than another summary would
MIN_WORDS = 150
ALSO_KNOWN = {'nineteen-eighty-four': '1984'}  # what people type when it isn't the title

GRADES = 'SABCDF'
STANCE = {'Affirmed': 'It speaks for this', 'Critiqued': 'It argues against this'}
CARRIED = {'carries': 'Yes.', 'partly': 'In part.', 'other': 'It ends up saying something else.'}
AUTHORS_JS = """
const fs = require('fs'), vm = require('vm');
const w = { addEventListener() {} };
w.window = w;
w.document = { addEventListener() {}, querySelector: () => null, getElementById: () => null };
try { vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8'), w); } catch (e) {}
console.log(JSON.stringify({ why: w.WHY, sources: w.WHY_SOURCES, carried: w.WHY_RESULT || {} }));
"""

esc = html.escape


def load():
    data = json.loads((ROOT / FOLDER / 'data.slim.json').read_text(encoding='utf-8'))
    topics = json.loads((ROOT / FOLDER / 'topics.json').read_text(encoding='utf-8'))
    series = [s for s in catalog.apply_realign(data, FOLDER)['series'] if s.get('entry')]
    for s in series:
        s['topics'] = topics.get(str(s['id'])) or []
        s['age'] = catalog.shown_age(s, 'classics')
    return series


def author_notes():
    """What each author said they meant, from authors.js, which is hand-written script rather than data."""
    run = ['node', '-e', AUTHORS_JS, str(ROOT / FOLDER / 'authors.js')]
    notes = json.loads(subprocess.run(run, capture_output=True, text=True, check=True).stdout)
    if not notes.get('why'):
        raise SystemExit('authors.js gave no notes; has it changed shape?')
    # Notes nobody has reread against their source yet stay in the guide but off these pages. Delete a slug from the
    # file once its note is reread.
    for slug in json.loads(UNREAD.read_text(encoding='utf-8')):
        notes['why'].pop(slug, None)
    return notes


def readings(s):
    """The philosophies in this book that have both a reason and a source, strongest first."""
    found = [
        x for x in s['entry'].get('lenses') or [] if (x.get('ev') or {}).get('why') and x['ev'].get('src')
    ]
    return sorted(found, key=lambda x: -(x.get('strength') or 0))


def own_words(s):
    e = s['entry']
    parts = [e.get('premise'), e.get('life_message'), s.get('actions'), *(s.get('ask') or [])]
    parts += [v for t in s.get('turns') or [] for v in t.values()]
    for x in readings(s):
        parts += [x['ev']['why'], (x['ev'].get('other') or {}).get('text')]
    return sum(len(str(p).split()) for p in parts if p)


def ready(s):
    """Whether a title gets a page: an age we can back up, not 18+, sure enough, sourced, and worth opening."""
    sourced = len(readings(s)) + sum(1 for t in s['topics'] if (t.get('why') or {}).get('src'))
    return (
        s['age'] not in ('', '18+')
        and s['entry'].get('confidence') in SURE_ENOUGH
        and sourced >= MIN_SOURCED
        and own_words(s) >= MIN_WORDS
    )


def links(urls):
    """Source links, one per address, named by site."""
    out = []
    for u in dict.fromkeys(urls):
        name = re.sub(r'^(www|en)\.', '', u.split('/')[2])
        out.append(f'<a href="{esc(u)}" rel="noopener">{esc(name)}</a>')
    return f' <span class="src">{" ".join(out)}</span>' if out else ''


def watch_for(s):
    """The guide's own warning, or else the three heaviest things in the book."""
    if s.get('warning'):
        return s['warning']
    heavy = sorted(s['entry'].get('content') or [], key=lambda c: -(c.get('score') or 0))
    notes = [
        f'{c["category"]}: {c["note"].rstrip(".")}.'
        for c in heavy
        if (c.get('score') or 0) >= 2 and c.get('note') and c['category'] != 'Commercial'
    ]
    return ' '.join(notes[:3]) or 'Nothing we would warn about.'


def section(title, body):
    return f'<section><h2>{title}</h2>{body}</section>\n' if body else ''


def reading(x):
    ev, other = x['ev'], x['ev'].get('other') or {}
    quote = ''
    if ev.get('quote'):
        quote = f'<blockquote>{esc(ev["quote"])}<cite>{esc(ev.get("quote_where") or "")}</cite></blockquote>'
    side = ''
    if other.get('text'):
        side = f'<p><b>The other side:</b> {esc(other["text"])}{links(other.get("src") or [])}</p>'
    stance = STANCE.get(x.get('stance'), 'It weighs this')
    return (
        f'<h3>{esc(x.get("label") or x["lens"])}</h3><p class="small">{stance}</p>'
        f'<p>{esc(ev["why"])}{links(ev["src"])}</p>{quote}{side}'
    )


def meant(slug, notes):
    if not notes['why'].get(slug):
        return ''
    out = f'<p>{esc(notes["why"][slug])}{links(u for _, u in notes["sources"].get(slug, []))}</p>'
    how = notes['carried'].get(slug)
    if how and how[0] in CARRIED:
        out += f'<p><b>Does the story carry it?</b> {CARRIED[how[0]]} {esc(how[1])}</p>'
    return out


def by_grade(entry):
    rows = {}
    for f in entry.get('frames') or []:
        rows.setdefault((f.get('grade') or ' ')[0], []).append(f['frame'])
    items = ''.join(f'<li><b>{g}</b><span>{esc(", ".join(rows[g]))}</span></li>' for g in GRADES if g in rows)
    return items and (
        '<p>S is the closest match to what a tradition teaches, and F the furthest. A grade is about fit, not about '
        f'how good the book is.</p><ul class="grades">{items}</ul>'
    )


def title_body(s, notes):
    e, slug = s['entry'], s['entry']['slug']
    byline = ', '.join(str(x) for x in (catalog.authors(s), s.get('yearLabel') or s.get('year')) if x)
    turns = ''.join(
        f'<li><b>{esc(t["who"])}</b> goes from {esc(t["from"])} to {esc(t["to"])}. '
        f'What does it: {esc(t["trigger"])}.</li>'
        for t in s.get('turns') or []
    )
    ask = ''.join(f'<li>{esc(q)}</li>' for q in s.get('ask') or [])
    guide = f'/{FOLDER}/#s-{s["id"]}'
    return (
        f'<h1>{esc(s["title"])}</h1>\n<p class="by">{esc(byline)}</p>\n'
        f'<p class="age">Ages {s["age"][:-1]} and up</p>\n'
        f'<p><b>Watch for:</b> {esc(watch_for(s))}</p>\n'
        f'<p><b>What it teaches:</b> {esc(e.get("life_message") or "")}</p>\n'
        f'<p><a class="go" href="{guide}">See it in the full guide, with the reasons for your tradition</a></p>\n'
        + section('The story', e.get('premise') and f'<p>{esc(e["premise"])}</p>')
        + section('Who changes, and what changes them', turns and f'<ul>{turns}</ul>')
        + section(
            'What the story does, not just what it says', s.get('actions') and f'<p>{esc(s["actions"])}</p>'
        )
        + section('What it argues, and the other side', ''.join(map(reading, readings(s))))
        + section('Why the author wrote it', meant(slug, notes))
        + section('Questions to ask at dinner', ask and f'<ul>{ask}</ul>')
        + section('How it fits each tradition', by_grade(e))
        + section(
            'How this page was made',
            '<p>This review was written with Claude, an AI model, from summaries, study guides and the sources linked '
            f'here, not from a full reading of the book. How sure we are: {esc(e["confidence"])}. It is published by '
            'The Blessed Fig Tree, a bookstore in Antigo, Wisconsin. If something is wrong, call us at '
            f'<a href="tel:+17156280468">715-628-0468</a>.</p><p>Sources:{links(e.get("sources") or [])}</p>',
        )
    )


def shorten(text, limit=155):
    return text if len(text) <= limit else text[:limit].rsplit(' ', 1)[0].rstrip(',;:.') + '...'


def page(path, title, desc, body, data):
    url = f'{SITE}/{FOLDER}/{path}/'
    name = f'{FOLDER}/{path}/index.html'
    ld = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    text = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
{MARK}
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="The Blessed Fig Tree">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English&family=Source+Serif+4:wght@400;700&display=swap">
<link rel="stylesheet" href="/{FOLDER}/title-page.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<header><nav aria-label="Classics guide"><a href="/{FOLDER}/"><b>Classics guide</b></a> <a href="/{FOLDER}/titles/">All titles</a> <a href="/">The store</a></nav></header>
<main>
{body}</main>
<footer>{sitefamily.family_html('classics')}</footer>
</body>
</html>
"""
    at = bookjar_strip.spot(name, text)
    out = ROOT / name
    out.parent.mkdir(exist_ok=True)
    out.write_text(text[:at] + bookjar_strip.tag(name) + text[at:], encoding='utf-8')
    return url


def sort_key(s):
    return re.sub(r'^(the|a|an) ', '', s['title'].lower())


def write_sitemap(urls):
    path = ROOT / 'sitemap.xml'
    text = re.sub(rf'  {START}.*?{END}\n', '', path.read_text(encoding='utf-8'), flags=re.S)
    block = ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls)
    path.write_text(text.replace('</urlset>', f'  {START}\n{block}  {END}\n</urlset>'), encoding='utf-8')


def snapshot():
    files = [ROOT / 'sitemap.xml', *(ROOT / FOLDER).glob('*/index.html')]
    return {f: f.read_text(encoding='utf-8') for f in files}


def main():
    before = snapshot()
    everything = load()
    chosen = sorted(filter(ready, everything), key=sort_key)
    notes = author_notes()
    for old in (ROOT / FOLDER).glob('*/index.html'):
        if MARK in old.read_text(encoding='utf-8'):
            shutil.rmtree(old.parent)
    urls, items = [], ''
    for s in chosen:
        slug, author = s['entry']['slug'], catalog.authors(s)
        name = s['title'].split(';')[0]
        known = f' ({ALSO_KNOWN[slug]})' if slug in ALSO_KNOWN else ''
        title = f'{name}{known} by {author}: age, message and what to watch for'
        about = {'@type': 'Book', 'name': s['title'], 'author': {'@type': 'Person', 'name': author}}
        if known:
            about['alternateName'] = ALSO_KNOWN[slug]
        data = {'@context': 'https://schema.org', '@type': 'WebPage', 'name': title, 'about': about}
        data['publisher'] = {'@type': 'BookStore', 'name': 'The Blessed Fig Tree', 'url': SITE + '/'}
        desc = shorten(f'Ages {s["age"][:-1]} and up. {s["entry"]["life_message"]}')
        urls.append(page(slug, title, desc, title_body(s, notes), data))
        items += (
            f'<li><a href="/{FOLDER}/{slug}/"><b>{esc(s["title"])}</b>'
            f'<span>{esc(author)}. Ages {s["age"][:-1]} and up.</span></a></li>\n'
        )
    title = 'Classic books A to Z: what each one teaches, and for what age'
    desc = f'{len(chosen)} classic books, each with a suggested age, what to watch for, what it teaches and questions to ask.'
    body = (
        f'<h1>Classic books, A to Z</h1>\n<p>{esc(desc)} The <a href="/{FOLDER}/">full guide</a> has '
        f'{len(everything)}, with search, filters and grades for each tradition.</p>\n<ul class="list">\n{items}</ul>\n'
    )
    data = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': title}
    urls.insert(0, page('titles', title, desc, body, data))
    write_sitemap(urls)
    print(f'title pages: {len(chosen)} of {len(everything)} classics')
    if '--check' in sys.argv and snapshot() != before:
        raise SystemExit('Some pages were behind the guide. They are rebuilt now; commit them.')


if __name__ == '__main__':
    main()
