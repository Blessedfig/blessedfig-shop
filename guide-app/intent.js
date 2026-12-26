/* What the makers said they meant, and whether the story carries it.
   intentBlock(s) reads s.intent, which each guide builds from its own notes (scripts/christmas/intent.json,
   scripts/manga/intent.json): {text, src} with an optional {how, result}, or {none: true} when a search found no
   statement. Older notes hold {text, url}, [text, url] or plain text. Load it after app.js.
   carriedLine(how, result) is the last line alone, for guides that keep the author's words in authors.js. */
(function () {
  'use strict';
  const HOW = {
    carries: 'Yes.',
    partly: 'In part.',
    other: 'It ends up saying something else.',
  };
  const NONE = 'We looked and found no interview or statement where the makers explain what they meant.';
  const read = it => {
    if (Array.isArray(it)) return { text: it[0], src: [it[1]] };
    if (typeof it === 'string') return { text: it, src: [] };
    return { ...it, src: [].concat(it.src || it.url || []) };
  };
  const link = (u, i, all) =>
    ` <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Source${all.length > 1 ? ` ${i + 1}` : ''}</a>`;

  window.carriedLine = (how, result) =>
    HOW[how] ? `<p class="carried"><b>Does the story carry it?</b> ${HOW[how]} ${esc(result)}</p>` : '';

  window.intentBlock = s => {
    if (!s.intent) return '';
    const it = read(s.intent);
    const said = it.none ? NONE : it.text;
    if (!said) return '';
    return `<section class="fnbox intent"><p class="eyebrow">What the makers said</p><p>${esc(said)}${it.src.map(link).join('')}</p>${carriedLine(it.how, it.result)}</section>`;
  };
})();
