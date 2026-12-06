"""Adds the worst-first sort and the "By the numbers" page to each guide. Safe to re-run.

Usage: python3 scripts/numbers_install.py manga-guide classics-guide school-guide
"""

import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BLURB = {
    'manga-guide': 'Grade spreads, the lowest-rated manga for your tradition, the most divisive series and how traditions compare.',
    'classics-guide': 'Grade spreads, the lowest-rated classics for your tradition, the most divisive books and how traditions compare.',
    'school-guide': 'Grade spreads, the lowest-rated school books for your tradition, the most divisive books and how traditions compare.',
}


def patch(h, old, new, mark):
    if mark in h:
        return h
    if old not in h:
        raise SystemExit(f'pattern not found: {old[:60]}')
    return h.replace(old, new, 1)


for name in sys.argv[1:]:
    d = ROOT / name
    f = d / 'index.html'
    h = f.read_text()
    h = patch(
        h,
        "['grade','Best grade for your tradition'],",
        "['grade','Best grade for your tradition'],['gradeWorst','Worst grade for your tradition (F to S)'],",
        "gradeWorst','Worst",
    )
    h = patch(
        h,
        '    grade: (a,b)=>gi(a)-gi(b) || pop(a,b),\n',
        '    grade: (a,b)=>gi(a)-gi(b) || pop(a,b),\n'
        '    gradeWorst: (a,b)=>(gi(b)===99?-1:gi(b))-(gi(a)===99?-1:gi(a)) || pop(a,b),\n',
        'gradeWorst: (a,b)',
    )
    h = patch(
        h,
        "['#method','How we grade',",
        f"['#numbers','By the numbers','{BLURB[name]}'],['#method','How we grade',",
        "['#numbers',",
    )
    h = patch(
        h,
        "else if (h === 'deep' && window.viewDeep) html = viewDeep();",
        "else if (h === 'deep' && window.viewDeep) html = viewDeep();\n"
        "  else if (h === 'numbers' && window.viewNumbers) { html = viewNumbers(); view = 'numbers'; }",
        "h === 'numbers'",
    )
    h = patch(
        h,
        "['popular','browse','ideas','values','deep','explained','method','about'].includes(view)",
        "['popular','browse','ideas','values','deep','explained','method','about','numbers'].includes(view)",
        "'about','numbers']",
    )
    h = patch(
        h,
        "  if (view === 'deep' && window.bindDeep) bindDeep();\n",
        "  if (view === 'deep' && window.bindDeep) bindDeep();\n"
        "  if (view === 'numbers' && window.bindNumbers) bindNumbers();\n",
        'bindNumbers()',
    )
    h = patch(
        h,
        '<script src="explained.js"></script>',
        '<script src="explained.js"></script>\n<script src="numbers.js"></script>',
        'src="numbers.js"',
    )
    f.write_text(h)
    shutil.copy(ROOT / 'scripts' / 'numbers.js', d / 'numbers.js')
    print('patched', name)
