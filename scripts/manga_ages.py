#!/usr/bin/env python3
"""Put the second look at manga ages into manga-guide/realign.json.

The judgments live in scripts/manga/ages.json (Christian approved them on Dec 24, 2026):
  older            {id: [band, why]}  the title is never shown younger than this
  not_established  {id: why}          the evidence is too thin to give an age, so the page says so
realign.json gets them as "ages" and "age_unset", which the page and the Book Guide apply on load. To settle a
title, look it up, then move it to "older" or take it out; scripts/manga/age_lookups.json keeps the pages and the exact
lines behind each title settled that way (first round Dec 25, 2026). Run before guide_slim.py (`scripts/build.sh manga` does).
"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'scripts', 'manga', 'ages.json')
REALIGN = os.path.join(ROOT, 'manga-guide', 'realign.json')


def main():
    src = json.load(open(SRC, encoding='utf-8'))
    a = json.load(open(REALIGN, encoding='utf-8'))
    a['ages'], a['age_unset'] = src['older'], src['not_established']
    json.dump(a, open(REALIGN, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(a['ages']), 'series raised,', len(a['age_unset']), 'with no age established')


if __name__ == '__main__':
    main()
