#!/usr/bin/env python3
"""Build the top 100 movie pages' data (movies/<type>/films.json) from scripts/movies/<type>.json.

    python3 scripts/movies_build.py

Ranks each type's chart by tickets sold, joins the marks, and fills the numbers into the findings.
The rules for choosing and marking films are in scripts/movies/README.md.
"""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts' / 'movies'
PRICES = {int(y): p for y, p in json.loads((SRC / 'ticket-prices.json').read_text(encoding='utf-8')).items()}
TOP = 100
ALLOWED = {
    'end': {'married', 'engaged', 'together', 'apart'},
    'amends': {'owned', 'let off', 'paid', 'none'},
    'changes': {'him', 'her', 'both', 'neither'},
    'richer': {'him', 'her', 'even'},
}


def ticket_price(year):
    """The average US ticket price that year; between two known years, a straight line."""
    if year in PRICES:
        return PRICES[year]
    before = max((y for y in PRICES if y < year), default=min(PRICES))
    after = min((y for y in PRICES if y > year), default=before)
    if after <= before:
        return PRICES[before]
    return PRICES[before] + (PRICES[after] - PRICES[before]) * (year - before) / (after - before)


def ranked(source):
    marks = {f['title']: f for f in source['films']}
    chart = sorted(source['chart'], key=lambda row: -row[2] / ticket_price(row[1]))[:TOP]
    missing = [row[0] for row in chart if row[0] not in marks]
    if missing:
        raise SystemExit(f'{source["slug"]}: no marks for {missing}')
    films = []
    for rank, (title, year, gross, *world) in enumerate(chart, 1):
        film = marks[title]
        for field, values in ALLOWED.items():
            if film[field] not in values:
                raise SystemExit(f'{title}: {field} is {film[field]!r}')
        films.append(
            {
                'rank': rank,
                **film,
                'year': year,
                'gross': gross,
                'tickets': round(gross / ticket_price(year), 1),
                **({'world': world[0]} if world else {}),
            }
        )
    return films


def counts(films):
    """Every number the findings can use."""

    def tally(rows, field, value=True):
        return sum(f[field] == value for f in rows)

    old = [f for f in films if f['year'] < 1970]
    new = [f for f in films if f['year'] >= 2000]
    lied = [f for f in films if f['lie']]
    apart = [f['title'] for f in films if f['end'] == 'apart']
    split = [f for f in films if f.get('critics', 100) < 50 and f.get('cinemascore', '').startswith('A')]
    lowest = min(split, key=lambda f: f['critics'], default=None)
    return {
        'n': len(films),
        'n_old': len(old),
        'n_new': len(new),
        'paired': len(films) - len(apart),
        'apart': len(apart),
        'apart_titles': ', '.join(apart[:-1]) + ' and ' + apart[-1] if len(apart) > 1 else ''.join(apart),
        'lied': len(lied),
        'lied_won': len(lied) - tally(lied, 'end', 'apart'),
        'owned': tally(films, 'amends', 'owned'),
        'letoff': tally(films, 'amends', 'let off'),
        'letoff_old': tally(old, 'amends', 'let off'),
        'letoff_new': tally(new, 'amends', 'let off'),
        **{who: tally(films, 'changes', who) for who in ('him', 'her', 'both')},
        'rich_him': tally(films, 'richer', 'him'),
        'rich_her': tally(films, 'richer', 'her'),
        'married_old': tally(old, 'end', 'married'),
        'married_new': tally(new, 'end', 'married'),
        'sex_old': tally(old, 'sex'),
        'sex_new': tally(new, 'sex'),
        'split': len(split),
        'split_low': f'{lowest["title"]}, {lowest["critics"]}%' if lowest else '',
    }


def main():
    for path in sorted(SRC.glob('*.json')):
        if path.name == 'ticket-prices.json':
            continue
        source = json.loads(path.read_text(encoding='utf-8'))
        films = ranked(source)
        numbers = counts(films)
        findings = [[head, text.format(**numbers)] for head, text in source['findings']]
        out = ROOT / 'movies' / source['slug'] / 'films.json'
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(
            json.dumps({'findings': findings, 'films': films}, ensure_ascii=False, separators=(',', ':')),
            encoding='utf-8',
        )
        print(f'{source["slug"]}: {len(films)} films')
        for head, text in findings:
            print(f'  {head}. {text}')


if __name__ == '__main__':
    main()
