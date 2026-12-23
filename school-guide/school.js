/* School Reading Guide, start page: a guide to what schools assign (the classics teachers still teach, the newer
   books on today's syllabi, and the short works in the textbooks).
   Replaces the shared app's viewStart(): grade first (picked from a row of notebook tabs), then the whole books
   and the short works for that grade. */
(function () {
  const TABS = [
    ['', 'Every grade'],
    ['5', 'Grades 4–5'],
    ['6', 'Grade 6'],
    ['7', 'Grade 7'],
    ['8', 'Grade 8'],
    ['9', 'Grade 9'],
    ['10', 'Grade 10'],
    ['11', 'Grade 11'],
    ['12', 'Grade 12'],
  ];
  const AGE_WORDS = {
    '7+': 'Ages 7 and up',
    '10+': 'Ages 10 and up',
    '13+': 'Ages 13 and up',
    '16+': 'Ages 16 and up',
    '18+': 'Adults',
  };
  const KIND = s => (s.genres || [])[0] || '';
  const inGrade = (s, g) => {
    if (!g) return true;
    const r = s.grades;
    if (!r) return false;
    const n = +g;
    return g === '5' ? r[0] <= 5 : r[0] <= n && n <= r[1];
  };
  // The youngest readers a whole book is written for, from the first grade that teaches it: Walden has little mature
  // content but is not for a seven-year-old (see writtenFor in guide-app/app.js). Poems and speeches suit any age.
  const gradeBand = first => (first >= 8 ? '13+' : first >= 5 ? '10+' : '7+');
  window.writtenFor = s => (s && s.grades && s.kind === 'book' ? gradeBand(s.grades[0]) : null);
  const readerBand = s => {
    const a = ageBand(s),
      w = window.writtenFor(s);
    return a && w && BANDS.indexOf(w) > BANDS.indexOf(a) ? w : a;
  };
  // When our content age is older than the students who usually get the book, say so and say what raises it.
  function olderNote(s) {
    const band = ageBand(s);
    if (!band || !s.grades) return '';
    const oldest = s.grades[0] + 6; // students turn this age during the first grade that teaches it
    if (BAND_AGE[band] <= oldest) return '';
    const caps = BAND_CAPS[BANDS[BANDS.indexOf(band) - 1]];
    const why = s.entry.content
      .filter(c => c.category in caps && counted(c) > caps[c.category])
      .map(c => `${c.category.toLowerCase()} (${c.score} out of 10)`);
    return `<p class="oldernote"><b>Our content age is older than the usual grade.</b> We suggest ages ${esc(band)}, and students often first meet it at ${oldest - 1} or ${oldest}.${why.length ? ` What raises it: ${esc(why.join(', '))}.` : ''} That doesn't mean your child shouldn't read it; it means you may want to read it with them, or ask the teacher how it's handled.</p>`;
  }
  const gradeWords = r => (!r ? '' : r[0] === r[1] ? 'Grade ' + r[0] : 'Grades ' + r[0] + '–' + r[1]);

  function fcard(s) {
    const b = readerBand(s),
      f = state.profile && s.entry ? fitFor(s.entry, state.profile) : null;
    return `<a class="fbook" href="${link(s)}"><span class="cv"><span class="cloth c${s.id % 5}" aria-hidden="true">${esc(s.title)}</span>${coverImg(s, 'cover', 'medium', true)}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span>
      <span><h3>${esc(s.title)}</h3><p class="by">${esc(s.native || '')}${s.year ? ', ' + esc(s.yearLabel || s.year) : ''}</p>
      ${s.entry && s.entry.life_message ? `<p class="msg">${esc(s.entry.life_message)}</p>` : ''}
      <span class="tags">${s.grades ? `<span class="tag gtag">${esc(gradeWords(s.grades))}</span>` : ''}${s.kind === 'short' ? `<span class="tag">${esc(KIND(s))}</span>` : ''}${b ? `<span class="tag age">${esc(AGE_WORDS[b] || 'Ages ' + b)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }
  const byGradeThenPop = (a, b) =>
    (a.grades || [99])[0] - (b.grades || [99])[0] || (+b.popularity || 0) - (+a.popularity || 0);

  window.viewStart = function () {
    const p = state.profile,
      g = state.grade || '';
    const pool = D.series.filter(s => s.entry && inGrade(s, g));
    const books = pool
      .filter(s => s.kind !== 'short')
      .sort(g ? (a, b) => (+b.popularity || 0) - (+a.popularity || 0) : byGradeThenPop);
    const shorts = pool.filter(s => s.kind === 'short').sort(byGradeThenPop);
    const nb = state.famN || 12,
      ns = state.shortN || 12;
    const label = (TABS.find(t => t[0] === g) || TABS[0])[1];
    let h = `<div class="fam school">
      <section class="fam-hero"><h1>What will my kid read in school?</h1>
        <p>Pick a grade to see the whole books and the short stories, poems and speeches students usually meet that year, and what each one teaches.</p></section>
      <section><p class="fam-ask" id="ask">Which grade?</p>
        <div class="tabs-row" role="group" aria-labelledby="ask">${TABS.map(([v, t], i) => `<button type="button" class="ntab t${i}" data-grade="${esc(v)}" aria-pressed="${g === v}">${esc(t)}</button>`).join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>Whole books${g ? ' in ' + esc(label.replace('Grades', 'grades').replace('Grade', 'grade')) : ''}</h2>
        <p>${books.length} ${books.length === 1 ? 'book' : 'books'}${g ? ' often taught in this grade' : ', from the youngest grade up'}. Most students read three or four whole books a year in English class, so these are the ones most likely to come home.</p>
        <div class="fam-list">${books.slice(0, nb).map(fcard).join('')}</div>
        ${books.length > nb ? `<p style="margin-top:16px"><button type="button" class="fam-more" data-more="famN">Show ${Math.min(12, books.length - nb)} more</button></p>` : ''}</section>
      <section class="fam-shelf"><h2>Short works${g ? ' in ' + esc(label.replace('Grades', 'grades').replace('Grade', 'grade')) : ''}</h2>
        <p>${shorts.length ? `${shorts.length} stories, poems, speeches and founding documents from the school textbooks.` : 'No short works listed for this grade yet.'}</p>
        <div class="fam-list">${shorts.slice(0, ns).map(fcard).join('')}</div>
        ${shorts.length > ns ? `<p style="margin-top:16px"><button type="button" class="fam-more" data-more="shortN">Show ${Math.min(12, shorts.length - ns)} more</button></p>` : ''}</section>`;
    h += `<details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade books for your faith or values (optional)'}</summary>
      <p>Pick your family's tradition and each book gets a grade from that tradition's own teaching. Leave it blank and every book is simply described.</p>
      <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
    <section class="fam-promise">
      <div><h3>Chosen from what schools use</h3><p>Teacher surveys, school reading records and the major English textbooks, not one person's taste. <a href="#about">How we chose</a></p></div>
      <div><h3>Grades are typical, not fixed</h3><p>Every school decides for itself. Ask your child's teacher what's on this year's list.</p></div>
      <div><h3>From a real bookstore</h3><p>Written by The Blessed Fig Tree in Antigo, Wisconsin. Come in and we'll find you a copy.</p></div>
    </section>
    <nav class="morelinks" aria-label="More ways to explore">${EXPLORE.map(([hr, tt]) => `<a href="${hr}">${tt}</a>`).join('')}</nav></div>`;
    return h;
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-grade]');
    if (t) {
      state.grade = t.dataset.grade;
      state.famN = 12;
      state.shortN = 12;
      save();
      render();
      const a = document.querySelector(`[data-grade="${CSS.escape(state.grade)}"]`);
      if (a) a.focus({ preventScroll: true });
      return;
    }
    const m = e.target.closest('[data-more]');
    if (m) {
      state[m.dataset.more] = (state[m.dataset.more] || 12) + 12;
      save();
      render();
    }
  });

  const _vs = window.viewSeries;
  if (_vs)
    window.viewSeries = function (s) {
      let body = _vs(s);
      if (window.authorBlock) {
        const ab = window.authorBlock(s),
          i = body.indexOf('<section class="verdict');
        body = ab ? (i >= 0 ? body.slice(0, i) + ab + body.slice(i) : body + ab) : body;
      }
      if (s.entry)
        body = body.replace('<section class="agebox"', () => olderNote(s) + '<section class="agebox"');
      if (s.grades)
        body =
          `<p class="gradeline">Usually taught in ${esc(gradeWords(s.grades).toLowerCase())}${s.kind === 'short' ? ' · ' + esc(KIND(s).toLowerCase()) : ''}. Schools decide for themselves.</p>` +
          body;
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
(function () {
  const base = window.viewStart;
  window.viewStart = function () {
    if (location.hash === '#about-method' && window.viewAbout) {
      setTimeout(() => {
        const el = document.getElementById('about-method');
        if (el) el.scrollIntoView();
      }, 30);
      return window.viewAbout();
    }
    return base();
  };
})();
