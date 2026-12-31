/* The guides for young readers (Picture Books, Chapter Books, Teen Books): the start page and the notes on a book's page.
   Replaces the shared app's viewStart(): age first (a row of library pocket cards), then the kind of book, then cards
   that say in one line what each book teaches. Loaded after the app script. Each page says what differs in GUIDE.shelf:
     title, lede     the heading, and the line under it
     name            what the whole shelf is called, e.g. "Every chapter book so far"
     ages            the age cards: [name, line, youngest, oldest, the oldest content age allowed on that card]
     kinds           {kind: [name, the book forms it holds]}, in order
     firstId         ids of reviews written for this guide start here, in the order of our list of favorites
     filling         the note on what is still being added */
(function () {
  const SHELF = GUIDE.shelf;
  const EVERY = ['Every age', 'The whole shelf'];
  const KINDS = [['', 'Every kind'], ...Object.entries(SHELF.kinds).map(([k, [name]]) => [k, name])];
  const PAGE = 12;

  // An age card (its place in SHELF.ages) holds the books readers that age usually read, without any whose content we
  // suggest for older ones. A book with no age yet stays off all of them.
  function fitsAge(s, card) {
    if (card === '') return true;
    const [, , youngest, oldest, limit] = SHELF.ages[card];
    return (
      !!s.ages &&
      !ageUnset(s) &&
      s.ages[0] <= oldest &&
      s.ages[1] >= youngest &&
      BANDS.indexOf(shownAge(s)) <= BANDS.indexOf(limit)
    );
  }
  const topLimit = BANDS.indexOf(SHELF.ages.at(-1)[4]);
  const isNew = s => s.id >= SHELF.firstId;
  const fitsKind = (s, k) => !k || SHELF.kinds[k][1].includes(s.form);
  const usualAges = s => agesText(s).replace('Ages', 'ages');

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
      <span class="tags">${b ? `<span class="tag age">${madeForYounger(s) ? agesText(s) : `Ages ${BAND_AGE[b]} and up`}</span>` : ageUnset(s) ? '<span class="tag age">Age not established</span>' : ''}${s.form && s.form !== 'novel' ? `<span class="tag">${esc(s.form.replace(/^./, m => m.toUpperCase()))}</span>` : ''}${s.series ? `<span class="tag">${esc(s.series)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }

  window.viewStart = function () {
    if (location.hash === '#about-method' && window.viewAbout) {
      setTimeout(() => document.getElementById('about-method')?.scrollIntoView(), 30);
      return window.viewAbout();
    }
    const p = state.profile,
      age = SHELF.ages[state.shelfAge] ? state.shelfAge : '',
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
    const older = all.filter(s => BANDS.indexOf(shownAge(s)) > topLimit).length;
    const unset = all.filter(ageUnset).length;
    const cards = [['', ...EVERY], ...SHELF.ages.map(([name, line], i) => [String(i), name, line])];
    return `<div class="fam">
      <section class="fam-hero"><h1>${SHELF.title}</h1>
        <p>${SHELF.lede}</p></section>
      <section><p class="fam-ask" id="ask">How old is your reader?</p>
        <div class="pockets" role="group" aria-labelledby="ask">${cards
          .map(
            ([v, name, line]) =>
              `<button type="button" class="pocket" data-shelf-age="${v}" aria-pressed="${age === v}"><b>${name}</b><span>${line}</span></button>`
          )
          .join('')}</div>
        <div class="kinds" role="group" aria-label="Kind of book">${kinds
          .map(
            ([v, name, n]) =>
              `<button type="button" class="kind" data-shelf-kind="${v}" aria-pressed="${kind === v}">${name} <span>${n}</span></button>`
          )
          .join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>${age ? `For ages ${SHELF.ages[age][0]}` : SHELF.name}</h2>
        <p>${pool.length} ${pool.length === 1 ? 'book' : 'books'}, newest reviews first.${age && older ? ` ${older} ${older === 1 ? 'book' : 'books'} with content we suggest for ${BAND_AGE[BANDS[topLimit + 1]]} and up ${older === 1 ? 'is' : 'are'} only under <button type="button" class="inline" data-shelf-age="">Every age</button>.` : ''}${age && unset ? ` ${unset} ${unset === 1 ? 'has' : 'have'} no age yet because our sources leave something out, so ${unset === 1 ? 'it is' : 'they are'} under Every age.` : ''}</p>
        <div class="fam-list">${pool.slice(0, show).map(fcard).join('') || '<p>No books of this kind on this shelf yet.</p>'}</div>
        ${pool.length > show ? `<p style="margin-top:16px"><button type="button" class="fam-more" data-shelf-more>Show ${Math.min(PAGE, pool.length - show)} more</button></p>` : ''}</section>
      <details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade books for your faith or values (optional)'}</summary>
        <p>Pick your family's tradition and each book gets a grade from that tradition's own teaching. Leave it blank and every book is simply described.</p>
        <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
      <section class="fam-promise">
        <div><h3>Described, not judged</h3><p>Every book is described the same way for every family. The grade is only there if you ask for one.</p></div>
        <div><h3>Still being filled</h3><p>${SHELF.filling} <a href="#about">How we choose</a></p></div>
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
    put(window.intentBlock(s), body.indexOf('<section class="verdict'));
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
