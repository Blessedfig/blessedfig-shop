/* Chapter Book Guide, start page: books kids read on their own from about 7 to 12.
   Replaces the shared app's viewStart(): age first (a row of library pocket cards), then the kind of book, then cards
   that say in one line what each book teaches. Loaded after the app script. */
(function () {
  const POCKETS = [
    ['', 'Every age', 'The whole shelf'],
    ['7', '7 and 8', 'First chapter books'],
    ['9', '9 and 10', 'Longer stories'],
    ['11', '11 and 12', 'Ready for more'],
  ];
  const KINDS = [
    ['', 'Every kind'],
    ['novel', 'Novels'],
    ['short', 'Short chapter books and stories'],
    ['graphic', 'Graphic novels'],
    ['verse', 'Poems and stories in verse'],
    ['true', 'True stories'],
  ];
  const KIND_OF = {
    novel: 'novel',
    'chapter book': 'short',
    'short stories': 'short',
    'graphic novel': 'graphic',
    'verse novel': 'verse',
    poetry: 'verse',
    nonfiction: 'true',
  };
  const PAGE = 12;

  // An age card holds the books kids that age usually read, without any whose content we suggest for teenagers. A book
  // suggested for 10 and up stays off the 7 and 8 card, and a book with no age yet stays off all three.
  function fitsAge(s, age) {
    if (!age) return true;
    const youngest = +age,
      limit = youngest < 9 ? '7+' : '10+';
    return (
      !!s.ages &&
      !ageUnset(s) &&
      s.ages[0] <= youngest + 1 &&
      s.ages[1] >= youngest &&
      BANDS.indexOf(shownAge(s)) <= BANDS.indexOf(limit)
    );
  }
  // Reviews written for this guide have ids from 962001, in the order of our list of favorites.
  const isNew = s => s.id >= 962001;
  const fitsKind = (s, k) => !k || KIND_OF[s.form] === k;
  const usualAges = s => `ages ${s.ages[0]} to ${s.ages[1]}`;

  // When our content age is older than the youngest usual readers, say so and say what raises it.
  function olderNote(s) {
    const band = ageBand(s),
      i = BANDS.indexOf(band);
    if (!s.ages || i < 1 || BAND_AGE[band] <= s.ages[0]) return '';
    const caps = BAND_CAPS[BANDS[i - 1]];
    const why = s.entry.content
      .filter(c => c.category in caps && counted(c) > caps[c.category])
      .map(c => `${c.category.toLowerCase()} (${c.score} out of 10)`);
    return `<p class="oldernote"><b>We suggest an older age than usual.</b> Kids often start this book at ${s.ages[0]}, and we suggest ${BAND_AGE[band]} and up.${why.length ? ` What raises it: ${esc(why.join(', '))}.` : ''} That doesn't mean your child shouldn't read it; it means you may want to read it together.</p>`;
  }
  function usualLine(s) {
    if (!s.ages) return '';
    const series = s.series
      ? ` Part of the ${esc(s.series)} books; this review covers <i>${esc(s.title)}</i> only.`
      : '';
    // "sold": the range came from the publisher, or a shop or library that passes it on; the rest are our estimate
    return s.sold
      ? `<p class="usual"><b>Sold for ${usualAges(s)}.</b> That is the publisher's range, or a bookseller's.${series}</p>`
      : `<p class="usual"><b>Usually read at ${usualAges(s)}.</b> That is our estimate, not the publisher's age.${series}</p>`;
  }

  function fcard(s) {
    const b = shownAge(s),
      f = state.profile && s.entry ? fitFor(s.entry, state.profile) : null;
    return `<a class="fbook" href="${link(s)}"><span class="cv"><span class="cloth c${s.id % 5}" aria-hidden="true">${esc(s.title)}</span>${coverImg(s, 'cover', 'medium', true)}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span>
      <span><h3>${esc(s.title)}</h3><p class="by">${esc(s.native || '')}${s.year ? ', ' + esc(s.yearLabel || s.year) : ''}</p>
      ${s.entry && s.entry.life_message ? `<p class="msg">${esc(s.entry.life_message)}</p>` : ''}
      <span class="tags">${b ? `<span class="tag age">Ages ${BAND_AGE[b]} and up</span>` : ageUnset(s) ? '<span class="tag age">Age not established</span>' : ''}${s.form && s.form !== 'novel' ? `<span class="tag">${esc(s.form.replace(/^./, m => m.toUpperCase()))}</span>` : ''}${s.series ? `<span class="tag">${esc(s.series)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }

  window.viewStart = function () {
    if (location.hash === '#about-method' && window.viewAbout) {
      setTimeout(() => document.getElementById('about-method')?.scrollIntoView(), 30);
      return window.viewAbout();
    }
    const p = state.profile,
      age = state.shelfAge || '',
      kind = state.shelfKind || '';
    const all = D.series.filter(s => s.entry);
    const ofAge = all.filter(s => fitsAge(s, age));
    const pool = ofAge
      .filter(s => fitsKind(s, kind))
      .sort(
        (a, b) =>
          isNew(b) - isNew(a) || (isNew(a) ? a.id - b.id : (+b.popularity || 0) - (+a.popularity || 0))
      );
    const show = state.famN || PAGE;
    const kinds = KINDS.map(([k, name]) => [k, name, ofAge.filter(s => fitsKind(s, k)).length]).filter(
      ([k, , n]) => n || k === kind
    );
    const older = all.filter(s => BANDS.indexOf(shownAge(s)) > BANDS.indexOf('10+')).length;
    const unset = all.filter(ageUnset).length;
    const pocket = POCKETS.find(x => x[0] === age) || POCKETS[0];
    return `<div class="fam chapter">
      <section class="fam-hero"><h1>What should my kid read next?</h1>
        <p>Pick an age to see the books kids read on their own from about 7 to 12, what each one teaches, and what is on the page.</p></section>
      <section><p class="fam-ask" id="ask">How old is your reader?</p>
        <div class="pockets" role="group" aria-labelledby="ask">${POCKETS.map(
          ([v, name, line]) =>
            `<button type="button" class="pocket" data-shelf-age="${v}" aria-pressed="${age === v}"><b>${name}</b><span>${line}</span></button>`
        ).join('')}</div>
        <div class="kinds" role="group" aria-label="Kind of book">${kinds
          .map(
            ([v, name, n]) =>
              `<button type="button" class="kind" data-shelf-kind="${v}" aria-pressed="${kind === v}">${name} <span>${n}</span></button>`
          )
          .join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>${age ? `For ages ${pocket[1]}` : 'Every chapter book so far'}</h2>
        <p>${pool.length} ${pool.length === 1 ? 'book' : 'books'}, newest reviews first.${age && older ? ` ${older} books with content we suggest for 13 and up are only under <button type="button" class="inline" data-shelf-age="">Every age</button>.` : ''}${age && unset ? ` So are ${unset} whose age we can't give yet, because our sources leave something out.` : ''}</p>
        <div class="fam-list">${pool.slice(0, show).map(fcard).join('') || '<p>No books of this kind on this shelf yet.</p>'}</div>
        ${pool.length > show ? `<p style="margin-top:16px"><button type="button" class="fam-more" data-shelf-more>Show ${Math.min(PAGE, pool.length - show)} more</button></p>` : ''}</section>
      <details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade books for your faith or values (optional)'}</summary>
        <p>Pick your family's tradition and each book gets a grade from that tradition's own teaching. Leave it blank and every book is simply described.</p>
        <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
      <section class="fam-promise">
        <div><h3>Described, not judged</h3><p>Every book is described the same way for every family. The grade is only there if you ask for one.</p></div>
        <div><h3>Still being filled</h3><p>We started with books we had already reviewed, then added favorites like Harry Potter and Dog Man. More are on the way. <a href="#about">How we choose</a></p></div>
        <div><h3>From a real bookstore</h3><p>Written by The Blessed Fig Tree in Antigo, Wisconsin. Come in and we'll help you pick one.</p></div>
      </section>
      <nav class="morelinks" aria-label="More ways to explore">${EXPLORE.map(([hr, tt]) => `<a href="${hr}">${tt}</a>`).join('')}</nav></div>`;
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-shelf-age],[data-shelf-kind],[data-shelf-more]');
    if (!b) return;
    const { shelfAge, shelfKind } = b.dataset;
    if (shelfAge !== undefined) {
      state.shelfAge = shelfAge;
      state.shelfKind = '';
    } else if (shelfKind !== undefined) state.shelfKind = shelfKind;
    state.famN = 'shelfMore' in b.dataset ? (state.famN || PAGE) + PAGE : PAGE;
    save();
    render();
    const again =
      shelfAge !== undefined
        ? `.pocket[data-shelf-age="${shelfAge}"]`
        : shelfKind !== undefined
          ? `[data-shelf-kind="${shelfKind}"]`
          : '[data-shelf-more]';
    document.querySelector(again)?.focus({ preventScroll: true });
  });

  // What the author said the book was for, and whether the story does it. The author's own reasons may already be in
  // the "Why this book" note (authors.js); then this only adds the second part.
  const DID = {
    yes: 'Does the book do it? Yes.',
    partly: 'Does the book do it? In part.',
    no: 'Does the book do it? Not really.',
    other: 'Does the book do it? It ends up saying something else too.',
  };
  function intentBlock(s) {
    const it = typeof s.intent === 'string' ? { text: s.intent } : s.intent;
    const noted = window.WHY && window.WHY[s.entry?.slug];
    if (!it) return '';
    const said = it.none
      ? 'We looked and found no interview or statement where the author explains what they meant.'
      : it.text || (noted && it.aim) || '';
    if (!said || (it.none && noted)) return '';
    const source = it.url ? ` <a href="${esc(it.url)}" rel="noopener">Source</a>` : '';
    const did = DID[it.did] ? `<p><b>${DID[it.did]}</b> ${esc(it.how)}</p>` : '';
    return `<section class="fnbox intent"><p class="eyebrow">${it.kind === 'origin' ? 'How the book began' : 'What the author meant'}</p><p>${esc(said)}${source}</p>${did}</section>`;
  }

  // On a book's page: who usually reads it and why our age may be older, then who the author was.
  const shared = window.viewSeries;
  window.viewSeries = function (s) {
    let body = shared(s);
    const put = (html, i) => {
      if (html) body = i >= 0 ? body.slice(0, i) + html + body.slice(i) : body + html;
    };
    const glance = body.indexOf('<section class="glance"');
    if (s.entry) put(olderNote(s), body.indexOf('</section>', glance) + '</section>'.length);
    put(usualLine(s), glance);
    if (window.authorBlock) put(window.authorBlock(s), body.indexOf('<section class="verdict'));
    put(intentBlock(s), body.indexOf('<section class="verdict'));
    return body;
  };
  const PLAIN_LABELS = [
    ['Its main function as a vehicle for ideas', 'What it teaches'],
    ['Also carries', 'Other ideas in it'],
  ];
  new MutationObserver(() => {
    document.querySelectorAll('.fnbox .eyebrow, .carry .eyebrow').forEach(el => {
      const m = PLAIN_LABELS.find(([a]) => el.textContent === a);
      if (m) el.textContent = m[1];
    });
  }).observe(document.getElementById('app'), { childList: true, subtree: true });
  if (typeof D !== 'undefined' && D && (location.hash.slice(1) || 'start') === 'start') render();
})();
