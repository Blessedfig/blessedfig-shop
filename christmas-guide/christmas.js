/* Christmas Guide, start page: pick what you're looking for (picture books, books to read together, stories and
   legends, films and TV specials) and an age, then browse that shelf. Replaces the shared app's viewStart(), and
   adds the film rating and the makers' own words to each title's page. */
(function () {
  const KINDS = [
    ['', 'Everything'],
    ['picture', 'Picture books'],
    ['read', 'Books to read together'],
    ['story', 'Stories, poems and legends'],
    ['screen', 'Films and TV'],
    ['song', 'Songs and carols'],
    ['stage', 'On stage'],
    ['game', 'Games'],
  ];
  const AGES = [
    ['', 'Any age'],
    ['7+', 'Little ones'],
    ['10+', 'Ages 10 and up'],
    ['13+', 'Teens'],
    ['16+', 'Older teens'],
    ['18+', 'Adults'],
  ];
  const AGE_WORDS = {
    '7+': 'Ages 7 and up',
    '10+': 'Ages 10 and up',
    '13+': 'Ages 13 and up',
    '16+': 'Ages 16 and up',
    '18+': 'Adults',
  };
  const BANDS_UP = ['7+', '10+', '13+', '16+', '18+'];
  const cap = t => (t ? t.charAt(0).toUpperCase() + t.slice(1) : '');
  const SHELF = {
    film: 'screen',
    tv: 'screen',
    episode: 'screen',
    story: 'story',
    song: 'song',
    stage: 'stage',
    game: 'game',
  };
  const shelfOf = s =>
    SHELF[s.kind] || ((s.genres || []).some(g => /picture book/i.test(g)) ? 'picture' : 'read');
  const KIND_WORD = {
    picture: 'Picture book',
    read: 'Book',
    story: 'Story',
    screen: 'Film',
    song: 'Song',
    stage: 'Stage show',
    game: 'Game',
  };
  const kindWord = s =>
    s.kind === 'tv'
      ? 'TV special'
      : s.kind === 'episode'
        ? 'TV episode'
        : s.kind === 'song' && (s.genres || []).some(g => /carol|hymn/i.test(g))
          ? 'Carol'
          : KIND_WORD[shelfOf(s)];
  // An age choice shows the titles suggested for that age or younger, so "Teens" includes the little ones' books.
  const fitsAge = (s, a) => !a || BANDS_UP.indexOf(ageBand(s)) <= BANDS_UP.indexOf(a);

  function fcard(s) {
    const b = ageBand(s),
      f = state.profile && s.entry ? fitFor(s.entry, state.profile) : null,
      r = s.pubrating;
    return `<a class="fbook" href="${link(s)}"><span class="cv"><span class="cloth c${s.id % 5}" aria-hidden="true">${esc(s.title)}</span>${coverImg(s, 'cover', 'medium', true)}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span>
      <span><h3>${esc(s.title)}</h3><p class="by">${esc(kindWord(s))} · ${esc(s.native || '')}${s.year ? ', ' + esc(s.yearLabel || s.year) : ''}</p>
      ${s.entry && s.entry.life_message ? `<p class="msg">${esc(s.entry.life_message)}</p>` : ''}
      <span class="tags">${b ? `<span class="tag age">${esc(AGE_WORDS[b] || 'Ages ' + b)}</span>` : ''}${r ? `<span class="tag">${esc(r.rating)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }
  const byAgeThenYear = (a, b) =>
    BANDS_UP.indexOf(ageBand(a)) - BANDS_UP.indexOf(ageBand(b)) || (+a.year || 0) - (+b.year || 0);

  window.viewStart = function () {
    const p = state.profile,
      k = state.xkind || '',
      a = state.xage || '';
    const pool = D.series
      .filter(s => s.entry && (!k || shelfOf(s) === k) && fitsAge(s, a))
      .sort(byAgeThenYear);
    const n = state.famN || 12;
    let h = `<div class="fam xmas">
      <section class="fam-hero xspecial">
        <div class="xart"><img src="img/goose-christmas.webp" width="192" height="128" alt="Goose Goose in a red Santa suit, unrolling a long Christmas list in the snow outside The Blessed Fig Tree, with a stack of wrapped books and a film reel"><span class="snow" aria-hidden="true"></span></div>
        <div class="xtitle"><p class="xpresents">The Blessed Fig Tree presents</p>
          <h1>Goose Goose's Christmas List</h1>
          <p>${D.series.filter(s => s.entry).length} books, films, TV, songs, stage shows and more, checked twice. Each one is described the same way for every family: what it holds up as good, and what's on the page or screen.</p>
          <p class="xwho"><a href="../goose.html">Who is Goose Goose?</a></p></div></section>
      <section><p class="fam-ask" id="ask-kind">What are you looking for?</p>
        <div class="doors" role="group" aria-labelledby="ask-kind">${KINDS.filter(
          ([v]) => !v || D.series.some(x => x.entry && shelfOf(x) === v)
        )
          .map(
            ([v, t]) =>
              `<button type="button" class="door" data-xkind="${esc(v)}" aria-pressed="${k === v}">${esc(t)}</button>`
          )
          .join('')}</div>
        <p class="fam-ask" id="ask-age">For whom?</p>
        <div class="ages" role="group" aria-labelledby="ask-age">${AGES.map(([v, t]) => `<button type="button" class="agebtn" data-xage="${esc(v)}" aria-pressed="${a === v}">${esc(t)}</button>`).join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>${esc((KINDS.find(x => x[0] === k) || KINDS[0])[1])}${a ? ', ' + esc((AGES.find(x => x[0] === a) || AGES[0])[1].toLowerCase()) : ''}</h2>
        <p>${pool.length} ${pool.length === 1 ? 'title' : 'titles'}, youngest suggested age first.${a ? ' Each age includes the titles suggested for younger children.' : ''}</p>
        <div class="fam-list">${pool.slice(0, n).map(fcard).join('')}</div>
        ${pool.length > n ? `<p style="margin-top:16px"><button type="button" class="fam-more" data-more="famN">Show ${Math.min(12, pool.length - n)} more</button></p>` : ''}</section>`;
    h += `<details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade titles for your faith or values (optional)'}</summary>
      <p>Pick your family's tradition and each title gets a grade from that tradition's own teaching. Leave it blank and every title is simply described.</p>
      <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
    <section class="fam-promise">
      <div><h3>Every family keeps Christmas differently</h3><p>Some keep it as a holy day, some as a family holiday, some not at all. The guide describes each title the same way for all of them. <a href="#about">How faiths keep Christmas</a></p></div>
      <div><h3>The age is about content</h3><p>It comes from what's on the page or screen, not reading level. Films also show their official rating.</p></div>
      <div><h3>From a real bookstore</h3><p>Written by The Blessed Fig Tree in Antigo, Wisconsin. Come in and we'll find you a copy.</p></div>
    </section>
    <nav class="morelinks" aria-label="More ways to explore">${EXPLORE.map(([hr, tt]) => `<a href="${hr}">${tt}</a>`).join('')}</nav></div>`;
    return h;
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-xkind],[data-xage]');
    if (t) {
      if ('xkind' in t.dataset) state.xkind = t.dataset.xkind;
      if ('xage' in t.dataset) state.xage = t.dataset.xage;
      state.famN = 12;
      save();
      render();
      const sel =
        'xkind' in t.dataset
          ? `[data-xkind="${CSS.escape(state.xkind)}"]`
          : `[data-xage="${CSS.escape(state.xage)}"]`;
      const el = document.querySelector(sel);
      if (el) el.focus({ preventScroll: true });
      return;
    }
    const m = e.target.closest('[data-more]');
    if (m) {
      state[m.dataset.more] = (state[m.dataset.more] || 12) + 12;
      save();
      render();
    }
  });

  // Each title's page: what kind it is and its official rating up top, and the makers' own reasons when known.
  const _vs = window.viewSeries;
  if (_vs)
    window.viewSeries = function (s) {
      let body = _vs(s);
      const r = s.pubrating;
      const line = `<p class="gradeline">${esc(kindWord(s))}${r ? ` · Rated ${esc(r.rating)} (${esc(r.publisher)})` : ''}</p>`;
      const it = Array.isArray(s.intent) ? { text: s.intent[0], url: s.intent[1] } : s.intent;
      const intent = it
        ? `<section class="fnbox intent"><p class="eyebrow">In the makers' own words</p><p>${esc(typeof it === 'string' ? it : it.text || '')}${it && it.url ? ` <a href="${esc(it.url)}" rel="noopener">Source</a>` : ''}</p></section>`
        : '';
      // Where minds change: each turn in the story, what turns it, how fast, and whether the change holds (Dec 12)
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
        shown: 'the story shows it holding',
        implied: 'the story implies it holds',
        unclear: 'the story never shows it in action',
        reverts: 'it does not hold',
      };
      const turns =
        Array.isArray(s.turns) && s.turns.length
          ? `<section class="fnbox turns"><p class="eyebrow">Where minds change</p><ul>${s.turns
              .map(
                t =>
                  `<li><strong>${esc(t.who)}</strong><span class="tb">Before: ${esc(t.from)}.</span><span class="tb">After: ${esc(t.to)}.</span><span class="tb">What turns it: ${esc(t.trigger.replace(/[.\s]+$/, ''))} (${esc(PACE[t.pace] || t.pace)}${t.by ? `, ${esc(BY[t.by] || t.by)}` : ''}).</span><span class="tb tl">${esc(cap(LASTS[t.lasts] || ''))}.</span></li>`
              )
              .join('')}</ul></section>`
          : Array.isArray(s.turns) && s.entry && !/^(song|stage|game)$/.test(s.kind)
            ? '<section class="fnbox turns"><p class="eyebrow">Where minds change</p><p>No one\'s outlook really changes in this story.</p></section>'
            : '';
      const i = body.indexOf('<section class="fnbox"');
      const add = intent + turns;
      if (add) body = i >= 0 ? body.slice(0, i) + add + body.slice(i) : body + add;
      const h = body.indexOf('</h1>'),
        sub = h >= 0 ? body.indexOf('</div>', h) : -1; // just under the title and its byline
      return sub >= 0 ? body.slice(0, sub + 6) + line + body.slice(sub + 6) : line + body;
    };
  if (typeof D !== 'undefined' && D && (location.hash.slice(1) || 'start') === 'start') render();
})();
