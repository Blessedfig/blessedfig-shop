#!/usr/bin/env python3
"""Check a drawn sprite against The Unwritten's art rules (game bots, Dec 12, 2026).

    python3 tools/check/artcheck.py sheet.png --kind walk      # a townsfolk/animal 4x4 walk sheet on flat magenta
    python3 tools/check/artcheck.py foe.png --kind foe         # a still enemy sprite on transparency or flat magenta

Checks (claude/sprite-art-pipeline.md, claude/ux-pass-nov27.md):
  - background: flat magenta #FF00FF (walk sheets) or transparent
  - grid: 4 rows x 4 columns of equal cells, each with a figure in it (walk sheets)
  - one pixel size: the art is drawn on a single grid; it reports the detected pixel size and any cell off it
  - outline: the edge of every figure is the dark outline colour #1a1410 (within a small tolerance)
  - no anti-aliasing: no half-blended pixels against the background
  - palette: counts distinct colours (default limit 48)
  - feet on one baseline: every cell's lowest figure row is the same
  - left/right rows mirror each other (row 3 is the mirror of row 2, within a tolerance)
Exits 0 when every check passes, 1 otherwise, and prints one line per fault with the measurement, so the fault can be
sent back with the prompt. Scale with nearest-neighbour only.
"""
import argparse
import sys

from PIL import Image

MAGENTA = (255, 0, 255)
OUTLINE = (0x1A, 0x14, 0x10)


def near(a, b, tol):
    return all(abs(x - y) <= tol for x, y in zip(a, b))


def is_bg(p, tol=24):
    return p[3] < 16 or near(p[:3], MAGENTA, tol)


def pixel_size(im):
    """The largest n such that the image is made of n x n flat blocks."""
    w, h = im.size
    px = im.load()
    for n in range(8, 1, -1):
        if w % n or h % n:
            continue
        ok = True
        for y in range(0, h, n):
            for x in range(0, w, n):
                c = px[x, y]
                for dy in range(n):
                    for dx in range(n):
                        if px[x + dx, y + dy] != c:
                            ok = False
                            break
                    if not ok:
                        break
                if not ok:
                    break
            if not ok:
                break
        if ok:
            return n
    return 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('png')
    ap.add_argument('--kind', choices=['walk', 'foe'], default='walk')
    ap.add_argument('--rows', type=int, default=4)
    ap.add_argument('--cols', type=int, default=4)
    ap.add_argument('--max-colours', type=int, default=48)
    ap.add_argument('--mirror-rows', default='2,3', help='0-based rows that should mirror each other (left/right)')
    a = ap.parse_args()

    im = Image.open(a.png).convert('RGBA')
    w, h = im.size
    px = im.load()
    faults = []

    # background
    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    if a.kind == 'walk' and not all(near(c[:3], MAGENTA, 8) and c[3] > 240 for c in corners):
        faults.append(f'background: corners are {[c[:3] for c in corners]}, want flat magenta #FF00FF')

    # one pixel size
    n = pixel_size(im)
    print(f'pixel size: {n} (image {w}x{h}, {w // n}x{h // n} art pixels)')
    if n == 1:
        faults.append('pixel size: the image is not made of flat blocks of one size (blurred, resized, or mixed sizes)')

    # palette and anti-aliasing
    fg = {}
    soft = 0
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            if is_bg(p, 8):
                continue
            if is_bg(p, 90) or 16 <= p[3] < 240:
                soft += 1
            fg[p[:3]] = fg.get(p[:3], 0) + 1
    print(f'colours: {len(fg)} (limit {a.max_colours})')
    if len(fg) > a.max_colours:
        faults.append(f'palette: {len(fg)} colours, limit {a.max_colours}')
    if soft:
        faults.append(f'anti-aliasing: {soft} pixels are blended toward the background or half-transparent')

    # grid, outline, baseline, mirror
    rows, cols = (a.rows, a.cols) if a.kind == 'walk' else (1, 1)
    if w % cols or h % rows:
        faults.append(f'grid: {w}x{h} does not divide into {cols}x{rows} equal cells')
    cw, ch = w // cols, h // rows
    bottoms = {}
    out_bad = out_all = 0
    masks = {}
    for r in range(rows):
        for c in range(cols):
            x0, y0 = c * cw, r * ch
            m = [[not is_bg(px[x0 + x, y0 + y]) for x in range(cw)] for y in range(ch)]
            masks[(r, c)] = m
            ys = [y for y in range(ch) if any(m[y])]
            if not ys:
                faults.append(f'grid: cell row {r} col {c} is empty')
                continue
            bottoms[(r, c)] = ys[-1]
            for y in range(ch):
                for x in range(cw):
                    if not m[y][x]:
                        continue
                    edge = any(
                        not (0 <= y + dy < ch and 0 <= x + dx < cw) or not m[y + dy][x + dx]
                        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
                    )
                    if edge:
                        out_all += 1
                        if not near(px[x0 + x, y0 + y][:3], OUTLINE, 40):
                            out_bad += 1
    if out_all and out_bad / out_all > 0.15:
        faults.append(f'outline: {out_bad}/{out_all} edge pixels ({100 * out_bad // out_all}%) are not the dark outline #1a1410')
    if a.kind == 'walk' and bottoms:
        b = set(bottoms.values())
        if max(b) - min(b) > n:
            faults.append(f'baseline: feet sit on rows {sorted(b)} (cell pixels); want one baseline')
        try:
            r1, r2 = (int(v) for v in a.mirror_rows.split(','))
            diff = tot = 0
            for c in range(cols):
                m1, m2 = masks.get((r1, c)), masks.get((r2, c))
                if not m1 or not m2:
                    continue
                for y in range(ch):
                    for x in range(cw):
                        tot += 1
                        diff += m1[y][x] != m2[y][cw - 1 - x]
            if tot and diff / tot > 0.04:
                faults.append(f'mirror: rows {r1} and {r2} differ by {100 * diff / tot:.1f}% of pixels when flipped')
        except ValueError:
            pass

    for f in faults:
        print('FAIL', f)
    print('PASS' if not faults else f'{len(faults)} fault(s)')
    sys.exit(1 if faults else 0)


if __name__ == '__main__':
    main()
