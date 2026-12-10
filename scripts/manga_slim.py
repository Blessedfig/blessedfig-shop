#!/usr/bin/env python3
"""Small first-load copies of the manga guide catalog, plus one write-up file per series.

data.slim.json and realign.slim.json:

The page draws its first screen from these; the full files load only for the quiz, method and e- pages. Only long write-up text is left out; every field that grades, sorts or labels
a series is kept, and the page's own merging code runs on the slim copies unchanged.
series/<id>.json: the long write-up text the slim copies leave out, for one series, plus that series' graded
reasons. Opening a series downloads only its own file (a few KB) instead of the whole catalog.
frames.json: every tradition's grading guide, shared by all series and the method pages.

Re-run whenever data.json, realign.json or reasons.json changes (`scripts/build.sh manga` runs it)."""

import json
import os

D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'manga-guide')
FRAME_KEEP = {'frame', 'grade', 'weight', 'est'}
ENTRY_DROP = {'folkways', 'premise', 'to_verify', 'sources', 'winners_losers', 'foundations'}


def slim_entry(e):
    if not isinstance(e, dict):
        return e
    e = {k: v for k, v in e.items() if k not in ENTRY_DROP}
    if isinstance(e.get('frames'), list):
        e['frames'] = [
            {k: v for k, v in f.items() if k in FRAME_KEEP} if isinstance(f, dict) else f for f in e['frames']
        ]
    return e


def write(path, obj):
    text = json.dumps(obj, separators=(',', ':'), ensure_ascii=False)
    if not os.path.exists(path) or open(path, encoding='utf-8').read() != text:
        open(path, 'w', encoding='utf-8').write(text)


def write_entry_files():
    """What the page's loadOne() merges into a slim entry, and frames.json for loadReasons().
    Mirrors realignReasons() in guide-app/app.js: realign guides and reasons replace reasons.json's, by key."""
    d = json.load(open(os.path.join(D, 'data.json')))
    a = json.load(open(os.path.join(D, 'realign.json')))
    r = json.load(open(os.path.join(D, 'reasons.json')))
    frames = {**r.get('frames', {}), **(a.get('guides') or {})}
    reasons = {**r.get('entries', {}), **(a.get('reasons') or {})}
    for slug, t in (a.get('talking') or {}).items():
        if slug in reasons:
            reasons[slug] = {**reasons[slug], 'talking': {**(reasons[slug].get('talking') or {}), **t}}
    write(os.path.join(D, 'frames.json'), frames)
    out = os.path.join(D, 'series')
    os.makedirs(out, exist_ok=True)
    entries, keep = a.get('entries') or {}, set()
    for s in d['series']:
        k = str(s.get('id') or '')
        e = entries.get(k) or s.get('entry')
        if not k or not isinstance(e, dict):
            continue
        more = {f: e[f] for f in ENTRY_DROP if f in e}
        fr = {}
        for f in e.get('frames') or []:
            x = {key: v for key, v in f.items() if key not in FRAME_KEEP}
            if x:
                fr[f['frame']] = x
        reason = None if e.get('quick') else reasons.get(e.get('slug'))
        why = (a.get('shown_why') or {}).get(k)
        write(
            os.path.join(out, k + '.json'),
            {'more': more, 'frames': fr, 'reason': reason, **({'why': why} if why else {})},
        )
        keep.add(k + '.json')
    for name in os.listdir(out):
        if name not in keep:
            os.remove(os.path.join(out, name))
    print(len(keep), 'series files written')


def main():
    write_entry_files()
    d = json.load(open(os.path.join(D, 'data.json')))
    for s in d['series']:
        if s.get('entry'):
            s['entry'] = slim_entry(s['entry'])
    a = json.load(open(os.path.join(D, 'realign.json')))
    a['entries'] = {k: slim_entry(v) for k, v in (a.get('entries') or {}).items()}
    # Only entry and method pages read these: from series/<id>.json, or after the full file arrives.
    for k in ('reasons', 'talking', 'guides', 'shown_why'):
        a.pop(k, None)
    for name, obj in (('data.slim.json', d), ('realign.slim.json', a)):
        write(os.path.join(D, name), obj)
    print('slim copies written')


if __name__ == '__main__':
    main()
