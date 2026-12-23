#!/usr/bin/env python3
"""Put the ways to give (the book jar, and support for the shop and site) near the bottom of every page.

The strip itself is bookjar/strip.js; this only places its tag, just above each page's footer or list of sites.
Idempotent: re-run after adding a page or rebuilding one (the foraging pages are generated).
  python3 scripts/bookjar_strip.py           # place it
  python3 scripts/bookjar_strip.py --check   # list pages that are missing it or out of date
"""

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
START, END = '<!-- bft-jar:start -->', '<!-- bft-jar:end -->'
FAMILY = '<!-- bft-family:start -->'

# The book jar's own page, and screens that fill the window or open inside the game.
SKIP = ('bookjar/', 'unwritten/index.html', 'unwritten/arcade/', 'unwritten/cinema/', 'unwritten/law/')
# Pages with neither the shared list of sites nor a plain footer to sit above.
ABOVE = {'goose.html': '<nav class="shopnav"', '404.html': '</main>'}
# Pages where the strip lands inside a column that already has side margins.
FLUSH = ('index.html', 'home-preview.html', '404.html', 'chili/index.html', 'almanac/index.html')
FLUSH += ('books/map/index.html', 'books/ideas/index.html', 'movies/romantic-comedies/index.html')


def tag(name):
    kind = 'flush' if name in FLUSH else ''
    return (
        f'{START}<aside data-bookjar-strip="{kind}" aria-label="Ways to give">'
        '<a href="/bookjar/">Give a kid a book: chip in to the book jar</a> · '
        '<a href="https://www.paypal.me/blessedfigtree">Support the shop and this site on PayPal</a></aside>'
        f'<script src="/bookjar/strip.js" defer></script>{END}'
    )


def spot(name, s):
    """Where the strip goes: above the footer, or above the list of sites when that stands outside the footer."""
    if name in ABOVE:
        return s.rindex(ABOVE[name])
    family, footer = s.find(FAMILY), s.rfind('<footer')
    in_footer = 0 <= footer < family < s.find('</footer>', footer)
    if family >= 0 and not in_footer:
        return family
    if footer < 0:
        raise SystemExit(f'{name}: no footer or list of sites to sit above; add it to ABOVE or SKIP')
    return footer


def main():
    check = '--check' in sys.argv
    names = subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT, text=True).split('\n')
    names = [n for n in names if n and not n.startswith(SKIP)]
    changed = []
    for name in names:
        path = ROOT / name
        old = path.read_text(encoding='utf-8')
        s = re.sub(re.escape(START) + '.*?' + re.escape(END), '', old, flags=re.S)
        i = spot(name, s)
        new = s[:i] + tag(name) + s[i:]
        if new != old:
            changed.append(name)
            if not check:
                path.write_text(new, encoding='utf-8')
    print(
        f'{len(changed)} of {len(names)} pages {"need it" if check else "changed"}', *changed[:20], sep='\n  '
    )
    sys.exit(1 if check and changed else 0)


if __name__ == '__main__':
    main()
