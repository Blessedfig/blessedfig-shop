"""Compare two game traces. Outdoor 'walk' frames load map tiles asynchronously, so their pixel hash is advisory only."""

import json
import sys

a, b = (json.load(open(f)) for f in sys.argv[1:3])


def strip(t):
    t = json.loads(json.dumps(t))
    t['frames'].pop('walk', None)
    for r in t['rooms']:
        if r[1].get('mode') == 'walk':
            r[1].pop('frame', None)
    return t


A, B = strip(a), strip(b)
bad = 0
for k in A:
    if A[k] != B[k]:
        bad += 1
        if isinstance(A[k], list):
            d = [(x, y) for x, y in zip(A[k], B[k]) if x != y]
            print('DIFF', k, len(d), d[:2])
        else:
            print('DIFF', k, A[k], B[k])
print('SAME' if not bad else f'{bad} sections differ')
