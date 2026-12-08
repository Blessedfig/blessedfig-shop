#!/usr/bin/env python3
"""Write each guide's catalog file sizes into its page, for the loading bar.

The bar counts bytes as they arrive, so the page needs the size of each file it waits for: the .slim. files on the
first visit, then data.json and realign.json when someone opens an entry. Run after any catalog rebuild
(`scripts/build.sh` does it for every guide it builds).

    python3 scripts/loading_sizes.py manga-guide classics-guide school-guide
"""

import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = ('data.slim.json', 'realign.slim.json', 'data.json', 'realign.json')
LINE = re.compile(r'^(\s*loadingSizes: )\{[^\n]*\},$', re.M)


def main(guides):
    for g in guides:
        d = os.path.join(ROOT, g)
        sizes = {f: os.path.getsize(os.path.join(d, f)) for f in FILES if os.path.exists(os.path.join(d, f))}
        page = os.path.join(d, 'index.html')
        html = open(page, encoding='utf-8').read()
        value = '{ ' + json.dumps(sizes)[1:-1] + ' },'
        new, n = LINE.subn(lambda m, v=value: m.group(1) + v, html)
        if n != 1:
            sys.exit(f'{page}: expected one loadingSizes line, found {n}')
        if new != html:
            open(page, 'w', encoding='utf-8').write(new)
        print(g, sizes)


if __name__ == '__main__':
    main(sys.argv[1:] or ['manga-guide', 'classics-guide', 'school-guide'])
