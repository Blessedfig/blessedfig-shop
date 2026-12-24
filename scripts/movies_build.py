#!/usr/bin/env python3
"""Build the Movies page's data (movies/<genre>.json) from scripts/movies/<genre>.json.

    python3 scripts/movies_build.py

Ranks each genre's chart by tickets sold, joins the marks, and fills the numbers into the findings.
The rules for choosing and marking films are in scripts/movies/README.md.
"""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts' / 'movies'
PRICES = {int(y): p for y, p in json.loads((SRC / 'ticket-prices.json').read_text(encoding='utf-8')).items()}
TOP = 100


def ticket_price(year):
    """The average US ticket price that year; between two known years, a straight line."""
    if year in PRICES:
        return PRICES[year]
    before = max((y for y in PRICES if y < year), default=min(PRICES))
    after = min((y for y in PRICES if y > year), default=before)
    if after <= before:
        return PRICES[before]
    return PRICES[before] + (PRICES[after] - PRICES[before]) * (year - before) / (after - before)


def tickets(row):
    """Millions of tickets sold: the chart's own count where it has one, or gross divided by price."""
    _title, year, gross, *rest = row
    return rest[1] if len(rest) > 1 else gross / ticket_price(year)


def ranked(source):
    marks = {f['title']: f for f in source['films']}
    chart = sorted(source['chart'], key=lambda row: (-tickets(row), -(row[2] or 0)))[:TOP]
    missing = [row[0] for row in chart if row[0] not in marks]
    if missing:
        raise SystemExit(f'{source["slug"]}: no marks for {missing}')
    films = []
    for rank, row in enumerate(chart, 1):
        title, year, gross, *rest = row
        film = marks[title]
        for field, answers in source['answers'].items():
            if film[field] not in answers:
                raise SystemExit(f'{title}: {field} is {film[field]!r}')
        films.append(
            {
                'rank': rank,
                **film,
                'year': year,
                **({'gross': gross} if gross else {}),
                'tickets': round(tickets(row), 1),
                **({'world': rest[0]} if rest and rest[0] else {}),
            }
        )
    return films


def fits(film, test):
    """Whether a film meets a test such as {"end": ["married"], "years": [2000, 9999]}. movies.js has the same rule."""
    return all(
        wanted[0] <= film['year'] <= wanted[1] if field == 'years' else film[field] in wanted
        for field, wanted in test.items()
    )


def counts(films, tests):
    """Every number the findings can use: one per test, plus the ones that name films."""
    numbers = {name: sum(fits(f, test) for f in films) for name, test in tests.items()}
    apart = [f['title'] for f in films if f.get('end') == 'apart']
    split = [f for f in films if f.get('critics', 100) < 50 and f.get('cinemascore', '').startswith('A')]
    lowest = min(split, key=lambda f: f['critics'], default=None)
    return {
        'n': len(films),
        **numbers,
        'titles_apart': ', '.join(apart[:-1]) + ' and ' + apart[-1] if len(apart) > 1 else ''.join(apart),
        'split': len(split),
        'split_low': f'{lowest["title"]}, {lowest["critics"]}%' if lowest else '',
    }


def main():
    for path in sorted(SRC.glob('*.json')):
        if path.name == 'ticket-prices.json':
            continue
        source = json.loads(path.read_text(encoding='utf-8'))
        films = ranked(source)
        numbers = counts(films, source['numbers'])
        page = {key: source[key] for key in ('name', 'eras', 'answers', 'facts', 'measures', 'stories')}
        page['findings'] = [[head, text.format(**numbers)] for head, text in source['findings']]
        page['films'] = films
        out = ROOT / 'movies' / f'{source["slug"]}.json'
        out.write_text(json.dumps(page, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(f'{source["slug"]}: {len(films)} films')
        for head, text in page['findings']:
            print(f'  {head}. {text}')


if __name__ == '__main__':
    main()
