import csv
import json

o = json.load(open('/home/claude/reorder/out.json'))
rows = o['rows']
adult = o['adult']
MIX = o['mix']


def start(x):
    v = x['volumes']
    st = x['status']
    if st == 'Finished' and v and v <= 12:
        return f'Full set ({v} vols)'
    if v:
        return f'Vols 1-3, reorder as they sell ({v} total)'
    return 'Vols 1-3, reorder as they sell'


H = [
    'Rank',
    'Series',
    'Year',
    'Status',
    'Volumes',
    'Start with',
    'Publisher',
    'Order from',
    'Score',
    'Family fit (0-4)',
    'Popularity (percentile)',
    'Graded A by # traditions',
    'Catholic',
    'Lutheran',
    'Evangelical (non-denom.)',
    'Secular humanist',
    'Nothing in particular',
    'We carry it?',
]
with open('/home/claude/reorder/order_list.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(H)
    for i, x in enumerate(rows[:200], 1):
        w.writerow(
            [
                i,
                x['title'],
                x['year'],
                x['status'],
                x['volumes'] or '',
                start(x),
                x['publisher'],
                x['supplier'],
                x['score'],
                x['fit'],
                x['popularity_pct'],
                x['a_for'],
                x['catholic'],
                x['lutheran'],
                x['evangelical'],
                x['secular_h'],
                x['nothing'],
                '',
            ]
        )
# by tradition: top 6 graded A, ranked by popularity
with open('/home/claude/reorder/by_tradition.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(
        ['Tradition', 'Pick', 'Series', 'Grade', 'Popularity (percentile)', 'Start with', 'Order from']
    )
    for t in o['trad']:
        c = [x for x in rows if x['g'].get(t) == 'A']
        c.sort(key=lambda x: -x['popularity_pct'])
        if len(c) < 6:
            c += sorted([x for x in rows if x['g'].get(t) == 'B'], key=lambda x: -x['popularity_pct'])[
                : 6 - len(c)
            ]
        for i, x in enumerate(c[:6], 1):
            w.writerow([t, i, x['title'], x['g'][t], x['popularity_pct'], start(x), x['supplier']])
with open('/home/claude/reorder/adult.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(
        [
            'Series',
            'Year',
            'Status',
            'Volumes',
            'Publisher',
            'Order from',
            'Popularity (percentile)',
            'Shelf rule',
        ]
    )
    for x in adult:
        w.writerow(
            [
                x['title'],
                x['year'],
                x['status'],
                x['volumes'] or '',
                x['publisher'],
                x['supplier'],
                x['popularity_pct'],
                '18+ shelf: shrink-wrapped, out of reach, ID check',
            ]
        )
with open('/home/claude/reorder/mix.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['Tradition', 'Weight (per 100 customers)', 'Where the number comes from'])
    for t, v in sorted(MIX.items(), key=lambda kv: -kv[1]):
        src = (
            '2020 U.S. Religion Census, Langlade County congregations'
            if t in ('Catholic', 'Lutheran', 'Non-denominational Evangelical')
            else 'Unknown; the remaining 50.8 spread evenly so every family is served'
        )
        w.writerow([t, round(v, 1), src])
print('ok')
