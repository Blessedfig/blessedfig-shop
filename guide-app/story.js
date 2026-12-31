/* Story blocks for a title's page: "What happens in it", "Where minds change",
   "Actions over words" and "Talk about it".
   turnsBlock(s) is shared by every guide that records turns. A guide that sets GUIDE.storyBlocks gets all four
   blocks placed on its title pages. Load it after app.js and before the guide's own scripts. */
(function () {
  'use strict';
  // Where minds change: each turn in the story, what turns it, how fast, and whether the change holds
  // (section 7 of scripts/codebook/age-rule.md)
  const BY = {
    'own choice': 'by their own choice',
    'another person': 'through another person',
    'fear or loss': 'through fear or loss',
    supernatural: 'through the supernatural',
    'God or faith': 'through faith',
    circumstance: 'by circumstance',
  };
  const PACE = {
    sudden: 'all at once',
    gradual: 'over time',
    forced: 'under pressure more than conviction',
  };
  const LASTS = {
    shown: 'The story shows it holding',
    implied: 'The story implies it holds',
    unclear: 'It is not clear whether it holds',
    reverts: 'It does not hold',
  };
  // What set the change off, how fast it came and by whom: each only where our sources say.
  const turnCause = t => {
    const how = [PACE[t.pace] || t.pace, BY[t.by] || t.by].filter(Boolean).join(', ');
    if (!t.trigger) return how ? `<span class="tb">How it comes: ${esc(how)}.</span>` : '';
    return `<span class="tb">What turns it: ${esc(t.trigger.replace(/[.\s]+$/, ''))}${how ? ` (${esc(how)})` : ''}.</span>`;
  };
  const turnItem = t =>
    `<li><strong>${esc(t.who)}</strong><span class="tb">Before: ${esc(t.from)}.</span><span class="tb">After: ${esc(t.to)}.</span>${turnCause(t)}${LASTS[t.lasts] ? `<span class="tb tl">${esc(LASTS[t.lasts])}.</span>` : ''}</li>`;

  // No list at all means the question doesn't apply (a speech, a document); an empty list means no one changes.
  window.turnsBlock = (s, note = '') => {
    if (!Array.isArray(s.turns)) return '';
    const kind = (s.genres || [])[0] === 'Poem' ? 'poem' : 'story';
    return `<section class="fnbox turns"><p class="eyebrow">Where minds change${note}</p>${
      s.turns.length
        ? `<ul>${s.turns.map(turnItem).join('')}</ul>`
        : `<p>No one's outlook really changes in this ${kind}.</p>`
    }</section>`;
  };

  // The first sentence or two of a summary: enough to say what it is about, short enough to stop before the ending.
  const OPENING = 100;
  const NOT_AN_END = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|vs)|\b[A-Z])\.$/;
  function opening(text) {
    const ends = /[.!?]['’”"]?(?=\s+['‘“"]?[A-Z0-9])/g;
    let m;
    while ((m = ends.exec(text))) {
      const cut = m.index + m[0].length;
      if (cut >= OPENING && !NOT_AN_END.test(text.slice(0, cut))) return text.slice(0, cut);
    }
    return text;
  }

  function storyBlock(s) {
    const text = s.entry.premise;
    if (!text) return '';
    const start = opening(text),
      rest = text.slice(start.length).trim();
    return `<section class="fnbox story"><p class="eyebrow">What happens in it</p><p>${esc(start)}</p>${
      rest
        ? `<details><summary>Read the rest (gives away the ending)</summary><p>${esc(rest)}</p></details>`
        : ''
    }</section>`;
  }

  // Section 6 of the codebook: only written where what people do, and what comes of it, differs from the message
  // or needs explaining beside it.
  const actionsBlock = s =>
    s.actions
      ? `<section class="fnbox actions"><p class="eyebrow">Actions over words (gives away the story)</p><p>${esc(s.actions)}</p></section>`
      : '';

  const askBlock = s =>
    (s.ask || []).length
      ? `<section class="fnbox ask"><p class="eyebrow">Talk about it</p><p>Two questions for the dinner table or the car. You don't need to have read it.</p><ul>${s.ask
          .map(q => `<li>${esc(q)}</li>`)
          .join('')}</ul></section>`
      : '';

  if (!GUIDE.storyBlocks) return;
  const insertBefore = (html, marker, block) => {
    const i = html.indexOf(marker);
    return i < 0 ? html + block : html.slice(0, i) + block + html.slice(i);
  };
  const base = window.viewSeries;
  window.viewSeries = function (s) {
    const body = base(s);
    if (!s.entry) return body;
    const withStory = insertBefore(body, '<section class="fnbox"', storyBlock(s));
    return insertBefore(
      withStory,
      '<section class="verdict',
      window.turnsBlock(s, (s.turns || []).length ? ' (gives away the story)' : '') +
        actionsBlock(s) +
        askBlock(s)
    );
  };
})();
