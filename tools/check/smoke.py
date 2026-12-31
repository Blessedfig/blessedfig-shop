"""Smoke test: load every page, record errors and a fingerprint of what rendered."""

import asyncio
import json
import os
import sys

from playwright.async_api import async_playwright

BASE = os.environ.get('BASE', 'http://localhost:8765')
PAGES = [
    '/',
    '/manga-guide/',
    '/classics-guide/',
    '/classics-guide/titles/',
    '/classics-guide/the-giver/',
    '/school-guide/',
    '/picture-guide/',
    '/chapter-guide/',
    '/teen-guide/',
    '/books/',
    '/books/map/',
    '/books/ideas/',
    '/book-guide/',
    '/foraging/',
    '/almanac/',
    '/chili/',
    '/goose.html',
    '/unwritten/guide/',
    '/404.html',
]
GAME_PROBE = """() => { const out={};
  for (const f of ['say','wrap','pubText','saveGame','loadGame','setMode','roomProp','lookAt','drawProp','enterRoom','drawBuilding','startBattle'])
    out[f]=typeof window[f];
  out.mode = typeof MODE!=='undefined' ? (MODE && MODE.name || String(Object.keys(MODES||{}).length)) : null;
  out.modes = typeof MODES!=='undefined' ? Object.keys(MODES).sort() : [];
  out.foes = typeof FOES!=='undefined' ? Object.keys(FOES).length : null;
  out.rooms = typeof ROOMS!=='undefined' ? Object.keys(ROOMS).length : null;
  return out; }"""


async def main(out):
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for path in PAGES + ['/unwritten/']:
            pg = await b.new_page(viewport={'width': 1280, 'height': 900})
            errs = []
            cons = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            pg.on('console', lambda m: cons.append(m.text[:160]) if m.type == 'error' else None)
            await pg.goto(BASE + path, wait_until='load')
            await pg.wait_for_timeout(5000 if 'unwritten/' == path[-10:] else 2500)
            fp = await pg.evaluate(
                '()=>({h:document.body.innerText.length,links:document.links.length,imgs:document.images.length,title:document.title})'
            )
            r = {'errors': errs, 'console': [c for c in cons if 'favicon' not in c], 'fp': fp}
            if path == '/unwritten/':
                r['game'] = await pg.evaluate(GAME_PROBE)
            res[path] = r
            await pg.close()
        await b.close()
    json.dump(res, open(out, 'w'), indent=1)
    for k, v in res.items():
        print(
            f'{k:22} err={len(v["errors"])} con={len(v["console"])} text={v["fp"]["h"]} links={v["fp"]["links"]}'
        )


asyncio.run(main(sys.argv[1]))
