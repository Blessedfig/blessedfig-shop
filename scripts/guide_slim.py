#!/usr/bin/env python3
"""Small first-load copies of a guide's catalog, plus one write-up file per title.

    python3 scripts/guide_slim.py manga-guide | christmas-guide

data.slim.json and realign.slim.json:

The page draws its first screen from these; the full files load only for the quiz, method and e- pages. Only long
write-up text is left out; every field that grades, sorts or labels a title is kept, and the page's own merging code
runs on the slim copies unchanged.
series/<id>.json: the long write-up text the slim copies leave out, for one title, plus that title's graded
reasons and the evidence for its philosophy tags. Opening a title downloads only its own file (a few KB) instead of the whole catalog.
frames.json: every tradition's grading guide, shared by all titles and the method pages.

The guide's page must set GUIDE.entryFiles. Re-run whenever data.json, realign.json or reasons.json changes
(`scripts/build.sh manga` and `scripts/build.sh christmas` run it)."""

import json
import os
import sys

from manga_evidence import evidence, shown

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GUIDE = sys.argv[1] if len(sys.argv) > 1 else 'manga-guide'
D = os.path.join(ROOT, GUIDE)
FRAME_KEEP = {'frame', 'grade', 'weight', 'est'}
ENTRY_DROP = {'folkways', 'premise', 'to_verify', 'sources', 'winners_losers', 'foundations'}
# Guides that also leave out text only a title's own page shows: whole fields of the title, the notes on its content
# scores, and all of how the message is delivered but its style (which the "push" meter reads).
TRIM = {
    'christmas-guide': {
        'series': ('turns', 'intent', 'picture'),
        'content': ('note', 'why_shown'),
        'delivery': ('style',),
    }
}
CUT = TRIM.get(GUIDE)
HOW = {'carries', 'partly', 'other'}


def manga_intent():
    """What each manga's makers said they meant, by title id. Hand-written: {"text", "src": [links]}, with "how" (one of
    HOW) and "result" when they named an aim the story can be held to, or {"none": true} when a search found nothing."""
    notes = json.load(open(os.path.join(ROOT, 'scripts', 'manga', 'intent.json'), encoding='utf-8'))
    for k, n in notes.items():
        said = n.get('text') and n.get('src') and (n.get('how') in HOW) == bool(n.get('result'))
        if n != {'none': True} and not said:
            raise SystemExit(f'scripts/manga/intent.json: fix {k}')
    return notes


def manga_similar():
    """Which manga to offer at the foot of each page, by title id (scripts/manga_similar.py): the first six, with why."""
    near = json.load(open(os.path.join(ROOT, 'scripts', 'manga', 'similar.json'), encoding='utf-8'))
    return {k: {**n, 'like': n['like'][:6]} for k, n in near.items()}


def slim_entry(e):
    if not isinstance(e, dict):
        return e
    e = {k: v for k, v in e.items() if k not in ENTRY_DROP}
    if isinstance(e.get('frames'), list):
        e['frames'] = [
            {k: v for k, v in f.items() if k in FRAME_KEEP} if isinstance(f, dict) else f for f in e['frames']
        ]
    if CUT and isinstance(e.get('content'), list):
        e['content'] = [{k: v for k, v in c.items() if k not in CUT['content']} for c in e['content']]
    if CUT and isinstance(e.get('delivery'), dict):
        e['delivery'] = {k: v for k, v in e['delivery'].items() if k in CUT['delivery']}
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
    tags = evidence() if GUIDE == 'manga-guide' else {}
    intent = manga_intent() if GUIDE == 'manga-guide' else {}
    similar = manga_similar() if GUIDE == 'manga-guide' else {}
    for s in d['series']:
        k = str(s.get('id') or '')
        e = entries.get(k) or s.get('entry')
        if not k or not isinstance(e, dict):
            continue
        more = {f: e[f] for f in sorted(ENTRY_DROP) if f in e}
        if CUT:  # the page puts these whole fields back in place of the trimmed ones
            more.update({f: e[f] for f in ('content', 'delivery') if f in e})
        own = {f: s[f] for f in CUT['series'] if s.get(f) is not None} if CUT else {}
        if k in intent:
            own['intent'] = intent[k]
        if k in similar:
            own['similar'] = similar[k]
        fr = {}
        for f in e.get('frames') or []:
            x = {key: v for key, v in f.items() if key not in FRAME_KEEP}
            if x:
                fr[f['frame']] = x
        reason = None if e.get('quick') else reasons.get(e.get('slug'))
        why = (a.get('shown_why') or {}).get(k)
        write(
            os.path.join(out, k + '.json'),
            {
                'more': more,
                'frames': fr,
                'reason': reason,
                **({'why': why} if why else {}),
                **({'tags': shown(tags[k])} if k in tags else {}),
                **({'series': own} if own else {}),
            },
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
        for k in CUT['series'] if CUT else ():
            s.pop(k, None)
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
