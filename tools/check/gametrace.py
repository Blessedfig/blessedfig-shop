"""Behaviour trace of The Unwritten: same seed and calls before and after a refactor must give the same trace."""

import asyncio
import hashlib
import json
import os
import sys

from playwright.async_api import async_playwright

INIT = """(() => {
  let s = 12345; Math.random = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const T0 = 1765000000000; Date.now = () => T0; performance.now = () => 1000;
  window.requestAnimationFrame = () => 0;
  try { localStorage.clear(); } catch (e) {}
  const I = window.Image; window.__imgs = []; window.Image = function (...a) { const im = new I(...a); window.__imgs.push(im); return im; }; window.Image.prototype = I.prototype;
})();"""
TRACE = r"""async () => {
  const out = { look: [], rooms: [], bld: [], frames: {} };
  const hash = () => { const c = ctx.canvas, d = ctx.getImageData(0, 0, c.width, c.height).data; let h = 2166136261;
    for (let i = 0; i < d.length; i += 7) { h ^= d[i]; h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const drawFrame = () => { const M = MODES[mode]; for (let i = 0; i < 3; i++) { try { M.update && M.update(); } catch (e) { return 'ERR ' + e.message; } frame++; }
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.imageSmoothingEnabled = false; try { M.draw && M.draw(); } catch (e) { return 'ERR ' + e.message; } return hash(); };
  const dlg = () => DLG ? JSON.stringify(DLG.lines || DLG).slice(0, 400) : null;
  G = newGame(); setMode('walk'); out.frames.walk = drawFrame();
  const G0 = JSON.stringify(G);
  const reset = () => { G = JSON.parse(G0); DLG = null; mode = 'walk'; };
  for (let dy = -24; dy <= 24; dy += 2) for (let dx = -24; dx <= 24; dx += 2) {
    reset(); let r; try { r = lookAt(G.x + dx, G.y + dy); } catch (e) { r = 'ERR ' + e.message; }
    out.look.push([dx, dy, typeof r === 'string' ? r : !!r, dlg(), mode]);
  }
  for (const b of BLD) { let e, h; try { e = roomEligible(b); } catch (x) { e = 'ERR ' + x.message; }
    try { h = roomHook(b); h = h && JSON.stringify(Object.keys(h).sort().map(k => [k, typeof h[k] === 'function' ? 'fn' : h[k]])); } catch (x) { h = 'ERR ' + x.message; }
    out.bld.push([b.id, e, h]); }
  let n = 0;
  for (const b of BLD) { if (n >= 140) break; let e; try { e = roomEligible(b); } catch (x) { continue; } if (!e) continue; n++;
    reset(); let r = {};
    try { enterRoom(b); r.mode = mode; r.inside = JSON.stringify(G.inside); r.dlg = dlg(); DLG = null; r.frame = drawFrame(); } catch (x) { r.err = x.message; }
    out.rooms.push([b.id, r]); }
  reset();
  for (const m of ['title', 'create', 'map', 'almanac']) { try { mode = m; MODES[m].enter && MODES[m].enter(); out.frames[m] = drawFrame(); } catch (x) { out.frames[m] = 'ERR ' + x.message; } }
  out.loopErrs = [...LOOP_ERRS];
  return out; }"""


async def main(dest):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1024, 'height': 768})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script(INIT)
        await pg.goto(
            (os.environ.get('BASE', 'http://localhost:8765')) + '/unwritten/',
            wait_until='networkidle',
        )
        await pg.wait_for_function(
            'typeof loop==="function" && typeof roomEligible==="function" && typeof MODES==="object" && !!MODES.create',
            polling=500,
            timeout=120000,
        )
        await pg.wait_for_timeout(1500)
        await pg.wait_for_function('() => window.__imgs.every(i => i.complete)', timeout=60000)
        await pg.wait_for_timeout(500)
        out = await pg.evaluate(TRACE)
        out['pageErrors'] = errs
        await b.close()
    json.dump(out, open(dest, 'w'), indent=0)
    print(
        'look',
        len(out['look']),
        'bld',
        len(out['bld']),
        'rooms',
        len(out['rooms']),
        'frames',
        out['frames'],
        'errs',
        errs[:3],
        'loopErrs',
        out['loopErrs'][:3],
    )
    print('digest', hashlib.sha1(json.dumps(out, sort_keys=True).encode()).hexdigest())


asyncio.run(main(sys.argv[1]))
