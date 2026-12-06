"""Adds the "Why we say so" evidence box to each guide's book page. Safe to re-run.

Usage: python3 scripts/evidence_install.py manga-guide classics-guide
(school-guide is forked from classics-guide by scripts/school_fork.py, so it picks this up.)
"""

import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = r"""const BASIS = {plot: ['Shown in the story', 'What happens in the book shows it.'], argued: ['Argued in the book', 'The narrator, or a character the book sides with, makes the case.'], author: ['The author said so', 'The author stated it outside the story.'], reading: ['A common reading', 'Critics and teachers read it this way; the book itself leaves it open.']};
const srcName = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (_) { return 'source'; } };
function evBlock(e) {
  const xs = (e.lenses || []).filter(l => l.ev && l.ev.why).sort((a, b) => (b.strength || 0) - (a.strength || 0));
  if (!xs.length) return '';
  return `<details class="evwhy"><summary>Why we say so: the evidence for ${xs.length} ${xs.length === 1 ? 'tag' : 'tags'}</summary><ul>${xs.map(l => { const v = l.ev, b = BASIS[v.basis] || ['', ''], k = dirOf(l.stance);
    return `<li><div class="whyhead"><span class="tagk k-${k}">${k === 'for' ? 'For' : k === 'against' ? 'Against' : 'Explores'}: ${esc(PLAIN[l.lens] || l.lens)}</span>${b[0] ? `<span class="basis" title="${esc(b[1])}">${esc(b[0])}</span>` : ''}</div>
    <p>${esc(v.why)}</p>${v.quote ? `<blockquote>“${esc(v.quote)}”${v.quote_where ? ` <cite>${esc(v.quote_where)}</cite>` : ''}</blockquote>` : ''}
    <p class="whysrc">Where: ${esc(v.where || '')}${(v.src || []).length ? `. Sources: ${(() => { const seen = {}; return v.src.map(u => { const n = srcName(u); seen[n] = (seen[n] || 0) + 1; return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}${seen[n] > 1 ? ' (' + seen[n] + ')' : ''}</a>`; }).join(', '); })()}` : ''}${l.changed ? `. Corrected after checking (was ${esc(l.was)}): ${esc(l.changed)}` : ''}</p></li>`; }).join('')}</ul>
    <p class="whysrc">Quotes come from public-domain texts and are checked word for word. For books still in copyright we point to the chapter instead.</p></details>`;
}
"""
CSS = """.evwhy{margin-top:10px;border-top:1px solid var(--rule);padding-top:8px}.evwhy summary{cursor:pointer;font-weight:700}
.evwhy ul{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:14px}.evwhy li p{margin:4px 0}
.whyhead{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.basis{font-size:.82rem;border:1px solid var(--rule);border-radius:999px;padding:1px 8px;color:var(--muted)}
.evwhy blockquote{margin:4px 0;padding-left:10px;border-left:3px solid var(--rule);font-style:italic}.evwhy cite{font-style:normal;color:var(--muted);font-size:.85rem}
.whysrc{font-size:.85rem;color:var(--muted)}
"""
ANCHOR = 'function viewSeries(s) {'
CARRY = ").join('')}</div>` : ''}\n      ${per.length ?"
for name in sys.argv[1:]:
    f = ROOT / name / 'index.html'
    h = f.read_text()
    if 'function evBlock' not in h:
        assert ANCHOR in h and CARRY in h, name
        h = h.replace(ANCHOR, JS + ANCHOR, 1)
        h = h.replace(CARRY, ").join('')}</div>` : ''}\n      ${evBlock(e)}\n      ${per.length ?", 1)
        h = h.replace('</style>', CSS + '</style>', 1)
        f.write_text(h)
    print('ok', name)

# Dec 4 (Christian: "Explanations in these would help. We need arguments."): each row of "Philosophies it leans toward"
# carries its argument: what happens in the book, how we know, where to look, a checked quote.
ROWS_OLD = '<span class="v">${l.strength}</span>`).join(\'\')}</div>'
ROWS_NEW = '<span class="v">${l.strength}</span>${lensArg(l)}`).join(\'\')}</div>'
ARG_JS = r"""const lensArg = l => { const v = l.ev, k = stanceKey(l.stance);
  if (v && v.why) { const b = BASIS[v.basis] || ['', ''];
    return `<div class="lensarg"><p><b>${k === 'Affirmed' ? 'The case for' : k === 'Critiqued' ? 'The case against' : 'How it explores'}:</b> ${esc(v.why)}</p>${v.quote ? `<blockquote>“${esc(v.quote)}”${v.quote_where ? ` <cite>${esc(v.quote_where)}</cite>` : ''}</blockquote>` : ''}<p class="whysrc">${b[0] ? `<span class="basis" title="${esc(b[1])}">${esc(b[0])}</span> ` : ''}${v.where ? 'Where: ' + esc(v.where) : ''}${l.changed ? `. Corrected after checking (was ${esc(l.was)}): ${esc(l.changed)}` : ''}${l.added ? `. Added after checking: ${esc(l.added)}` : ''}</p></div>`; }
  if (k === 'Explored') return `<div class="lensarg quiet"><p>Raised in the story without a clear verdict either way.</p></div>`;
  return `<div class="lensarg quiet"><p>A smaller thread (strength under 5); its argument hasn't been checked against the text yet.</p></div>`; };
"""
ARG_CSS = """.bars .lensarg{grid-column:1/-1;margin:-2px 0 10px;padding:0 0 10px 2px;border-bottom:1px solid var(--rule);font-size:.95rem;line-height:1.5}
.bars .lensarg p{margin:2px 0}.bars .lensarg.quiet p{color:var(--muted);font-size:.9rem}
.bars .lensarg blockquote{margin:4px 0;padding-left:10px;border-left:3px solid var(--rule);font-style:italic}
.bars .lensarg .basis{font-size:.82rem;border:1px solid var(--rule);border-radius:999px;padding:1px 8px;color:var(--muted)}
"""
for name in sys.argv[1:]:
    f = ROOT / name / 'index.html'
    h = f.read_text()
    if 'const lensArg' not in h:
        assert ROWS_OLD in h, name + ' rows'
        h = h.replace(ROWS_OLD, ROWS_NEW, 1)
        h = h.replace(ANCHOR, ARG_JS + ANCHOR, 1)
        h = h.replace('</style>', ARG_CSS + '</style>', 1)
        f.write_text(h)
    print('args ok', name)
