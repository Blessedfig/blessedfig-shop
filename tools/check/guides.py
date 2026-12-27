"""Behaviour snapshot of the three worldview guides (manga, classics, school).

    python3 -m http.server 8790                       # from the repo root, in another terminal
    BASE=http://localhost:8790 python3 tools/check/guides.py record /tmp/before.json.gz
    # ... make the change ...
    BASE=http://localhost:8790 python3 tools/check/guides.py record /tmp/after.json.gz
    python3 tools/check/guides.py compare /tmp/before.json.gz /tmp/after.json.gz   # SAME, or what changed

Each guide runs the same fixed sequence in a fresh browser (cleared storage, fixed clock and random numbers,
outside requests blocked except the two script libraries, which are served from a local cache): the loading
screen, first load, landing, two searches, the first two results' entry pages, two traditions, an age or grade
filter, worst-first sort, By the numbers, About, Glossary, How we grade, the family quiz, the Explore menu, and a
390x844 phone load. After each step it records the visible text, key element counts, the URL hash,
localStorage, a few computed colours, a layout fingerprint, page errors and console errors.
Optional: GUIDES=manga-guide,school-guide to run fewer guides.
"""

import asyncio
import difflib
import gzip
import hashlib
import json
import os
import sys
import urllib.request

BASE = os.environ.get('BASE', 'http://localhost:8790')
GUIDES = os.environ.get('GUIDES', 'manga-guide,classics-guide,school-guide,picture-guide,chapter-guide,teen-guide').split(',')
CACHE = os.environ.get('GUIDES_CACHE', '/tmp/guides-check-cache')
LIBS = {
    'https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js': 'marked.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.6/purify.min.js': 'purify.min.js',
}
SEARCH = {
    'manga-guide': ['spy family', 'naruto'],
    'classics-guide': ['jane eyre', 'dickens'],
    'school-guide': ['mockingbird', 'poe'],
    'picture-guide': ['gruffalo', 'seuss'],
    'chapter-guide': ['charlotte', 'dahl'],
    'teen-guide': ['divergent', 'meyer'],
}

# Fixed clock and random numbers, and a flag when the full catalog (the second load) has been drawn.
INIT = """(() => {
  const T0 = Date.UTC(2026, 11, 7, 15, 0, 0), RD = Date;
  class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(T0); } static now() { return T0; } }
  window.Date = FD;
  let s = 12345; Math.random = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  window.__renders = 0;
  let f; Object.defineProperty(window, 'MRENDER', { configurable: true, get() { return f; }, set(v) {
    f = function () { const r = v.apply(this, arguments); window.__renders++; if (window.MPHASE2) window.__phase2 = true; return r; }; } });
  window.__cons = [];
})();"""

SNAP = """() => {
  const vis = el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const count = sel => [...document.querySelectorAll(sel)].filter(vis).length;
  const sels = ['a', 'img', 'button', 'input', 'select', 'option', 'details', 'details[open]', 'h1', 'h2', 'h3', 'li',
    '.card', '.hit', '.tl', '.fbook', '.pill', '.grade', 'section', 'nav', 'blockquote', '[aria-current]', 'table', 'tr', 'svg'];
  const counts = {}; sels.forEach(s => counts[s] = count(s));
  const ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = localStorage.getItem(k); }
  const styleOf = sel => { const el = document.querySelector(sel); if (!el) return null; const c = getComputedStyle(el);
    return [c.color, c.backgroundColor, c.fontWeight, c.fontFamily.split(',')[0]].join(' | '); };
  const styles = {}; ['body', 'h1', 'header.mast', 'header.mast nav.tabs .menu-list a', 'header.mast nav.tabs .menu-list a[aria-current]',
    '.bft-family a[aria-current]', '.mshelf', '.sp1', '.sp3', '.cloth.c1', '.cloth.c2', '.verdict', '.card', '.fbook'].forEach(s => styles[s] = styleOf(s));
  const lay = []; const walk = el => { if (lay.length > 6000) return; if (!vis(el)) return; const r = el.getBoundingClientRect();
    lay.push(el.tagName + (el.id ? '#' + el.id : '') + ' ' + [r.x, r.y + scrollY, r.width, r.height].map(Math.round).join(','));
    for (const c of el.children) walk(c); };
  walk(document.body);
  const metas = [...document.head.querySelectorAll('meta,link[rel=canonical],title')].map(m => m.outerHTML);
  const aria = [...document.querySelectorAll('[aria-current]')].map(a => a.tagName + ' ' + (a.getAttribute('href') || '') + ' ' + a.textContent.trim().slice(0, 40));
  const tels = [...document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"]')].filter(vis).map(a => a.getAttribute('href') + ' ' + a.closest('[class]')?.className);
  return { text: document.body.innerText, counts, hash: location.hash, ls, styles, layout: lay, metas, title: document.title, aria, tels,
    menuOpen: !!document.querySelector('#menu[open]'), w: innerWidth };
}"""


def lib_path(url):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, LIBS[url])
    if not os.path.exists(p):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                open(p, 'wb').write(r.read())
        except Exception:
            return None
    return p


class Run:
    def __init__(self, page, guide):
        self.page, self.guide = page, guide
        self.inflight = set()
        self.errors, self.console = [], []
        self.steps = []
        page.on('pageerror', lambda e: self.errors.append(str(e)[:300]))
        page.on(
            'console',
            lambda m: (
                self.console.append(m.text[:300])
                if m.type == 'error' and 'net::ERR_FAILED' not in m.text and 'favicon' not in m.text
                else None
            ),
        )
        page.on('request', lambda r: self.inflight.add(r))
        page.on('requestfinished', lambda r: self.inflight.discard(r))
        page.on('requestfailed', lambda r: self.inflight.discard(r))

    async def settle(self, quiet=500, limit=60000):
        t = 0
        calm = 0
        while t < limit:
            await asyncio.sleep(0.1)
            t += 100
            calm = calm + 100 if not self.inflight else 0
            if calm >= quiet:
                break
        await self.page.evaluate(
            '() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))'
        )
        await asyncio.sleep(0.2)

    async def snap(self, name):
        await self.settle()
        s = await self.page.evaluate(SNAP)
        s['errors'], s['console'] = self.errors[:], self.console[:]
        self.errors.clear()
        self.console.clear()
        self.steps.append([name, s])

    async def go(self, hash_):
        await self.page.evaluate('h => { location.hash = h; }', hash_)
        await self.settle()

    async def exists(self, sel):
        return await self.page.evaluate(
            's => { const e = document.querySelector(s); return !!(e && (e.offsetWidth || e.offsetHeight)); }',
            sel,
        )


async def route_outside(context, base):
    async def handler(route):
        url = route.request.url
        try:
            if url.startswith(base):
                await route.continue_()
            elif url in LIBS and lib_path(url):
                await route.fulfill(path=lib_path(url), content_type='application/javascript')
            else:
                await route.abort()
        except Exception:
            pass

    await context.route('**/*', handler)


async def first_load(browser, guide, viewport, mobile=False, with_loading=True):
    ctx = await browser.new_context(
        viewport=viewport, is_mobile=mobile, has_touch=mobile, device_scale_factor=1, locale='en-US'
    )
    await ctx.add_init_script(INIT)
    await route_outside(ctx, BASE)
    page = await ctx.new_page()
    run = Run(page, guide)
    gate = asyncio.Event()
    realign_done = asyncio.Event()

    async def hold(route):
        await gate.wait()
        try:
            await route.continue_()
        except Exception:
            pass

    await page.route('**/data.slim.json', hold)
    page.on('requestfinished', lambda r: realign_done.set() if r.url.endswith('/realign.slim.json') else None)
    await page.goto(f'{BASE}/{guide}/', wait_until='domcontentloaded')
    if with_loading:
        # the loading screen, with only the realign file in: its progress shows the share of bytes loaded
        await asyncio.wait_for(realign_done.wait(), 60)
        last = None
        for _ in range(50):
            await asyncio.sleep(0.15)
            cur = await page.evaluate('() => document.getElementById("mload-pct")?.textContent')
            if cur == last:
                break
            last = cur
        s = await page.evaluate(SNAP)
        s['layout'] = []  # the progress bar width is the pct; the rest is covered by later steps
        s['errors'], s['console'] = run.errors[:], run.console[:]
        run.steps.append(['loading', s])
    gate.set()
    # the first screen is drawn from the small files; the full catalog waits until a page needs it
    await page.wait_for_function(
        '() => window.__renders > 0 && !document.querySelector("#app .mload")', timeout=180000
    )
    await run.settle(800)
    return ctx, page, run


async def sequence(browser, guide):
    ctx, page, run = await first_load(browser, guide, {'width': 1280, 'height': 900})
    await run.snap('first load')
    await run.go('#start')
    await run.snap('landing')
    hits = []
    for i, q in enumerate(SEARCH[guide]):
        await run.go('#start')
        box = '#find' if await run.exists('#find') else None
        if not box:
            await run.go('#browse')
            box = '#q'
        await page.fill(box, q)
        await run.snap(f'search {i + 1}: {q}')
        found = await page.evaluate(
            "() => [...document.querySelectorAll('#findres a, #app a.card')].slice(0, 2).map(a => a.getAttribute('href'))"
        )
        hits = (hits + [h for h in found if h not in hits])[:2]
    await page.fill(box, '')
    for i, h in enumerate(hits):
        await run.go('#start')
        await run.go(h)
        await run.snap(f'entry {i + 1}: {h}')
    # two traditions, picked on the first entry page's grade picker, then seen on the landing page
    if hits:
        await run.go(hits[0])
        opts = await page.evaluate(
            "() => [...document.querySelectorAll('#profile2 option')].map(o => o.value).filter(Boolean)"
        )
        for v in [opts[1], opts[4]] if len(opts) > 4 else opts[:2]:
            await page.select_option('#profile2', v)
            await run.settle()
            await run.snap(f'tradition: {v}')
    await run.go('#start')
    await run.snap('landing with tradition')
    # age or grade filter on the landing page
    if await run.exists('#agesel'):
        await page.select_option('#agesel', index=2)
    elif await run.exists('[data-fage]'):
        await page.locator('[data-fage]').nth(1).click()
    elif await run.exists('[data-grade]'):
        await page.locator('[data-grade]').nth(3).click()
    elif await run.exists('.pill[data-age]'):
        await page.locator('.pill[data-age]').nth(1).click()
    await run.snap('age filter')
    await run.go('#browse')
    if await run.exists('#sort'):
        await page.select_option('#sort', 'gradeWorst')
    await run.snap('worst first')
    for h in ['#numbers', '#popular', '#ideas', '#about', '#explained', '#method']:
        await run.go(h)
        await run.snap(h)
    await run.go('#deep')
    await run.snap('#deep')
    for k in range(4):
        await page.evaluate("""() => { const seen = new Set();
          document.querySelectorAll('#app input[data-dq]').forEach(r => { if (seen.has(r.name)) return; seen.add(r.name); if (!r.offsetWidth) return; r.click(); }); }""")
        nxt = (
            '#dqnext'
            if await run.exists('#dqnext')
            else ('[data-dqgo]' if await run.exists('[data-dqgo]') else None)
        )
        if nxt:
            await page.locator(nxt).first.click()
        await run.snap(f'quiz step {k + 1}')
    await run.go('#start')
    await page.locator('#menu summary').click()
    await run.snap('explore menu open')
    steps = run.steps
    await ctx.close()
    ctx, page, run = await first_load(
        browser, guide, {'width': 390, 'height': 844}, mobile=True, with_loading=False
    )
    await run.snap('phone first load')
    steps += run.steps
    await ctx.close()
    return steps


async def record(out):
    from playwright.async_api import async_playwright

    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for g in GUIDES:
            res[g] = await sequence(b, g)
            print(g, len(res[g]), 'steps', sum(len(s[1]['errors']) for s in res[g]), 'errors')
        await b.close()
    with gzip.open(out, 'wt', encoding='utf-8') as f:
        json.dump(res, f)


def compare(a, b, maxlines=40):
    A = json.load(gzip.open(a, 'rt', encoding='utf-8'))
    B = json.load(gzip.open(b, 'rt', encoding='utf-8'))
    out = []
    for g in sorted(set(A) | set(B)):
        if g not in A or g not in B:
            out.append(f'{g}: only in {"B" if g not in A else "A"}')
            continue
        sa, sb = dict((n, s) for n, s in A[g]), dict((n, s) for n, s in B[g])
        if [n for n, _ in A[g]] != [n for n, _ in B[g]]:
            out.append(f'{g}: step lists differ:\n  A {[n for n, _ in A[g]]}\n  B {[n for n, _ in B[g]]}')
        for n in [n for n, _ in A[g] if n in sb]:
            x, y = sa[n], sb[n]
            for k in sorted(set(x) | set(y)):
                vx, vy = x.get(k), y.get(k)
                if vx == vy:
                    continue
                head = f'{g} | {n} | {k}'
                if k == 'text':
                    d = list(difflib.unified_diff(vx.split('\n'), vy.split('\n'), lineterm='', n=0))[2:]
                    out.append(head + '\n' + '\n'.join('    ' + l[:300] for l in d[:maxlines]))
                elif k == 'layout':
                    hx = hashlib.md5('\n'.join(vx).encode()).hexdigest()
                    hy = hashlib.md5('\n'.join(vy).encode()).hexdigest()
                    if hx == hy:
                        continue
                    diffs = [(i, p, q) for i, (p, q) in enumerate(zip(vx, vy, strict=False)) if p != q]
                    out.append(
                        f'{head}: {len(vx)} vs {len(vy)} boxes, {len(diffs)} differ'
                        + ''.join(f'\n    [{i}] {p}  ->  {q}' for i, p, q in diffs[:6])
                    )
                elif isinstance(vx, dict) and isinstance(vy, dict):
                    for kk in sorted(set(vx) | set(vy)):
                        if vx.get(kk) != vy.get(kk):
                            out.append(f'{head}.{kk}: {str(vx.get(kk))[:300]!r} -> {str(vy.get(kk))[:300]!r}')
                elif isinstance(vx, list) and isinstance(vy, list):
                    rm = [v for v in vx if v not in vy]
                    ad = [v for v in vy if v not in vx]
                    out.append(
                        head
                        + ''.join(f'\n    - {str(v)[:300]}' for v in rm[:maxlines])
                        + ''.join(f'\n    + {str(v)[:300]}' for v in ad[:maxlines])
                        + ('' if rm or ad else '\n    (same items, different order)')
                    )
                else:
                    out.append(f'{head}: {str(vx)[:300]!r} -> {str(vy)[:300]!r}')
    print('\n'.join(out) if out else 'SAME')
    return not out


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'record':
        asyncio.run(record(sys.argv[2]))
    elif len(sys.argv) == 4 and sys.argv[1] == 'compare':
        sys.exit(0 if compare(sys.argv[2], sys.argv[3]) else 1)
    else:
        print(__doc__)
        sys.exit(2)
