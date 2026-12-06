import sys

sys.path.insert(0, '/tmp/classics_score')
from data import E


# ---- source definitions: family, list length n (None = membership only), within-family weight, eligibility
def adult(e):
    return e['track'] in ('P', 'D', 'V')


def kids(e):
    return e['track'] in ('K', 'F')


def novel(e):
    return e['track'] in ('P', 'K')


SRC = {
    # K-12 teaching (T): recency-weighted
    'ncte': ('T', 17, 2.0, lambda e: adult(e) and e['year'] <= 2023),
    'ark': ('T', 15, 1.5, lambda e: adult(e) and e['year'] <= 2009),
    'alscw': ('T', 3, 0.5, lambda e: adult(e) and e['year'] <= 2009),
    'app89': ('T', 10, 1.0, lambda e: adult(e) and e['year'] <= 1988),
    'and64': ('T', 9, 0.5, lambda e: adult(e) and e['year'] <= 1963),
    'ar07': ('T', 43, 0.5, lambda e: adult(e) and e['year'] <= 2007),
    # critics / editorial canon (C)
    'sjc': ('C', None, 1, lambda e: adult(e)),
    'hc': ('C', None, 1, lambda e: e['year'] <= 1916),
    'gbww': ('C', None, 1, lambda e: e['year'] <= 1950),
    'mlb': ('C', 100, 1, lambda e: e['track'] == 'P' and 'en' in e['flags'] and 1900 <= e['year'] <= 1998),
    'time': ('C', None, 1, lambda e: e['track'] == 'P' and 'en' in e['flags'] and 1923 <= e['year'] <= 2005),
    'tgb': ('C', 25, 1, lambda e: adult(e)),
    # college teaching (U)
    'osp16': ('U', 20, 1, lambda e: adult(e)),
    'preply': ('U', 3, 1, lambda e: adult(e)),
    'dq20': ('U', None, 1, lambda e: adult(e)),
    'osp100': ('U', 100, 1, lambda e: adult(e) and e['year'] >= 2000),
    # adult popular polls (P)
    'bbc03': ('P', 100, 1, lambda e: novel(e) and e['year'] <= 2003),
    'gar18': ('P', 100, 1, lambda e: novel(e) and e['year'] <= 2018),
    # children's canon (K)
    'f12': ('K', 100, 1, lambda e: kids(e) and 'pb' not in e['flags'] and e['year'] <= 2012),
    'nypl13': ('K', None, 1, lambda e: kids(e) and 1913 <= e['year'] <= 2013),
    'nea07': ('K', None, 1, lambda e: kids(e) and e['year'] <= 2007),
    'bbc23': ('K', 100, 1, lambda e: kids(e)),
    'newb': ('K', None, 1, lambda e: kids(e) and 'us' in e['flags'] and 1921 <= e['year']),
    # readership (R)
    'nyplco': ('R', 10, 1, lambda e: True),
    'gut': ('R', 40, 1, lambda e: e['year'] <= 1928),
    # challenge / guidance demand (X)
    'c90': ('X', 100, 1, lambda e: e['year'] <= 1999),
    'c00': ('X', 100, 1, lambda e: e['year'] <= 2009),
    'c10': ('X', 100, 1, lambda e: e['year'] <= 2019),
    'alatop': ('X', None, 1, lambda e: True),
    'radcl': ('X', 46, 1, lambda e: e['track'] == 'P' and 1900 <= e['year'] <= 1999),
}
FAMW = {'T': 0.25, 'C': 0.20, 'U': 0.10, 'P': 0.10, 'K': 0.25, 'R': 0.15, 'X': 0.10}
COVER = {'P': 'TCUPRX', 'D': 'TCUPRX', 'V': 'TCUPRX', 'K': 'KPRX', 'F': 'CKPRX'}


def s_val(src, v):
    fam, n, w, el = SRC[src]
    if src == 'sjc':
        return 0.75 if v == 'req' else 0.6
    if src == 'newb':
        return 0.75 if v == 'medal' else 0.6
    if src == 'alatop':
        return 0.5 + 0.5 * min(v, 8) / 8
    if src == 'dq20':
        return v
    if v == 'm':
        return {'gar18': 0.73, 'bbc23': 0.70}.get(src, 0.75)
    return 0.5 + 0.5 * (n - v + 1) / n


def score(e, drop=None):
    num = den = 0.0
    fams = {}
    for f in COVER[e['track']]:
        if f == drop:
            continue
        fn = fd = 0.0
        for src, (fam, n, w, el) in SRC.items():
            if fam != f:
                continue
            hit = src in e['src']
            if not (el(e) or hit):
                continue
            fd += w
            if hit:
                fn += w * s_val(src, e['src'][src])
        if fd == 0:
            continue
        F = fn / fd
        fams[f] = F
        num += FAMW[f] * F
        den += FAMW[f]
    return (num / den if den else 0.0), fams


for e in E:
    e['S'], e['F'] = score(e)
    e['nonx'] = sum(1 for s in e['src'] if SRC[s][0] != 'X')
    e['fams_hit'] = ''.join(f for f, v in e['F'].items() if v > 0)
    e['tier'] = 'Q' if e['nonx'] >= 2 else ('S' if e['nonx'] == 1 else 'U')


def rank_all(drop=None):
    for e in E:
        e['_S'] = score(e, drop)[0] if drop else e['S']
    mx = {}
    pool = lambda e: 'K' if e['track'] in ('K', 'F') else 'A'
    for e in E:
        if e['tier'] == 'Q':
            mx[pool(e)] = max(mx.get(pool(e), 0), e['_S'])
    for e in E:
        e['_N'] = e['_S'] / mx[pool(e)] if mx.get(pool(e)) else 0
    order = sorted([e for e in E if e['tier'] != 'U'], key=lambda e: (e['tier'] != 'Q', -e['_N']))
    return {e['title']: i + 1 for i, e in enumerate(order)}, order


base, order = rank_all()
for e in E:
    e['N'] = e['_N']
ranges = {t: [r] for t, r in base.items()}
for f in 'TCUPKRX':
    rk, _ = rank_all(drop=f)
    for t, r in rk.items():
        ranges[t].append(r)
for e in E:
    e['_S'] = e['S']

# no-X sensitivity
rkX, _ = rank_all(drop='X')

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'table'
    stat = {'C': 'Covered', 'IP': 'In progress', 'M': '**Missing**'}
    shelf = {'P': 'Prose', 'D': 'Drama', 'V': 'Verse', 'K': "Children's"}
    if mode == 'table':

        def era(y):
            return (
                'Ancient–medieval'
                if y < 1500
                else '1500–1799'
                if y < 1800
                else '1800–1899'
                if y < 1900
                else '1900–1975'
                if y <= 1975
                else '1976–2001'
            )

        shrank = {}
        cnt = {}
        for e in order:
            k = e['track'] + ('pb' if 'pb' in e['flags'] else '')
            cnt[k] = cnt.get(k, 0) + 1
            shrank[e['title']] = cnt[k]
        print('| # | Title (year) | Shelf | Era | Shelf rank | Score | Evidence | Range | Status |')
        print('|---|---|---|---|---|---|---|---|---|')
        for i, e in enumerate(order):
            r = ranges[e['title']]
            yr = f'{-e["year"]} BC' if e['year'] < 0 else str(e['year'])
            sh = {'P': 'Prose', 'D': 'Drama', 'V': 'Verse', 'K': "Children's", 'F': 'Folk & fairy tales'}[
                e['track']
            ]
            if 'pb' in e['flags']:
                sh = 'Picture book'
            if 'en' not in e['flags']:
                sh += ', tr.'
            if 'faith' in e['flags']:
                sh += ', faith'
            title = e['title'] + f' ({yr})' + ('' if e['tier'] == 'Q' else ' †')
            print(
                f'| {i + 1} | {title} | {sh} | {era(e["year"])} | {shrank[e["title"]]} | {e["N"]:.2f} | {e["fams_hit"]} | {min(r)}–{max(r)} | {stat[e["status"]]} |'
            )
    elif mode == 'stats':
        from collections import Counter

        top = order[:250]
        print('ranked total', len(order), 'qualified', sum(1 for e in E if e['tier'] == 'Q'))
        print('top250 status', Counter(e['status'] for e in top))
        print('top250 tier', Counter(e['tier'] for e in top))
        print('top250 track', Counter(e['track'] for e in top))
        print('all status', Counter(e['status'] for e in E))
        print('unscored user titles:')
        for e in E:
            if e['status'] in ('C', 'IP') and e not in top:
                print('  ', e['status'], e['title'], e['tier'])
        print('qualified status', Counter(e['status'] for e in E if e['tier'] == 'Q'))
        print(
            'missing in top 100:', [(base[e['title']], e['title']) for e in order[:100] if e['status'] == 'M']
        )
        # X sensitivity
        top250 = set(e['title'] for e in top)
        noX = set(t for t, r in rkX.items() if r <= 250)
        q = [e for e in order if e['tier'] == 'Q']
        sh = [abs(base[e['title']] - rkX[e['title']]) for e in q]
        print('X-drop mean abs shift', sum(sh) / len(sh), 'max', max(sh))
        print(
            'X-drop top movers',
            sorted(((rkX[e['title']] - base[e['title']]), e['title']) for e in q)[:8],
            sorted(((rkX[e['title']] - base[e['title']]), e['title']) for e in q)[-8:],
        )
        print('noX top 30', [t for t, r in sorted(rkX.items(), key=lambda x: x[1])[:30]])
        big = sorted(
            (
                (max(ranges[e['title']]) - min(ranges[e['title']]), e['title'])
                for e in order
                if e['tier'] == 'Q'
            ),
            reverse=True,
        )[:15]
        print('most fragile', big)

        import statistics as st

        for t in 'PDVKF':
            q = [base[e['title']] for e in order if e['track'] == t and e['tier'] == 'Q']
            print(t, len(q), 'median rank', st.median(q))
