/* Classics guide, family start page (Dec 1, 2026). Christian: "We need a better layout, one that will speak to young mothers."
   Replaces viewStart() from the forked app: age first (picked from a row of book spines), then cards that say in one line
   what each book teaches, with the faith or values picker folded away as an option. Loaded after the app script. */
(function () {
  const SPINES = [
    ['7 to 9', 'Read-alouds', 'Up to 9', 'sp1'],
    ['10 to 12', 'Middle grade', '10 to 12', 'sp2'],
    ['13 to 15', 'Young teens', '13 to 15', 'sp3'],
    ['16 or 17', 'Older teens', '16 and up', 'sp4'],
    ['', 'Every book', 'All ages', 'sp5']];
  const AGE_WORDS = {'7+': 'Ages 7 and up', '10+': 'Ages 10 and up', '13+': 'Ages 13 and up', '16+': 'Ages 16 and up', '18+': 'Adults'};
  const SHELF_NAME = {'7 to 9': 'Classics to read aloud', '10 to 12': 'Classics for ages 10 to 12', '13 to 15': 'Classics for ages 13 to 15', '16 or 17': 'Classics for older teens', '': 'Every classic in the guide'};

  function fcard(s) {
    const b = ageBand(s), f = state.profile && s.entry ? fitFor(s.entry, state.profile) : null;
    const hope = s.hope && HOPE[s.hope] ? (s.hope === 'N' ? 'A tragedy' : 'Hope in ' + (s.hope === 'G' ? HOPE.G[0] : HOPE[s.hope][0].charAt(0).toLowerCase() + HOPE[s.hope][0].slice(1))) : '';
    return `<a class="fbook" href="${link(s)}"><span class="cv"><span class="cloth c${s.id % 5}" aria-hidden="true">${esc(s.title)}</span>${coverImg(s, 'cover', 'medium', true)}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span>
      <span><h3>${esc(s.title)}</h3><p class="by">${esc(s.native || '')}${s.year ? ', ' + esc(s.yearLabel || s.year) : ''}</p>
      ${s.entry && s.entry.life_message ? `<p class="msg">${esc(s.entry.life_message)}</p>` : ''}
      <span class="tags">${b ? `<span class="tag age">${esc(AGE_WORDS[b] || 'Ages ' + b)}</span>` : ''}${hope ? `<span class="tag hope">${esc(hope)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }

  window.viewStart = function () {
    const p = state.profile, age = state.age || '', band = pickedBand();
    const pool = D.series.filter(s => s.entry && !isAdult(s) && (!band || BANDS.indexOf(ageBand(s)) <= BANDS.indexOf(band))).sort(pop);
    const show = state.famN || 12;
    let h = `<div class="fam">
      <section class="fam-hero"><img class="fam-art" src="img/reading-corner-800.webp" srcset="img/reading-corner-800.webp 800w, img/reading-corner.webp 1456w" sizes="(max-width: 1000px) 100vw, 980px" width="1456" height="819" alt="A lamp-lit reading corner on a snowy night: a shelf of clothbound books, an armchair with a knitted blanket and an open book on its arm."><h1>What does this classic teach?</h1>
        <p>Pick who's reading to see the classics that suit their age, and what each one teaches.</p></section>
      <section><p class="fam-ask" id="ask">Who's reading?</p>
        <div class="spines" role="group" aria-labelledby="ask">${SPINES.map(([v, t, a, c]) => `<button type="button" class="spine ${c}" data-fage="${esc(v)}" aria-pressed="${age === v}"><b>${esc(t)}</b><small>${esc(a)}</small></button>`).join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>${esc(SHELF_NAME[age] || SHELF_NAME[''])}</h2>
        <p>${pool.length} ${pool.length === 1 ? 'book' : 'books'}${band ? ' suited to this age' : ''}, most-read first. Tap one for what it teaches and why.</p>
        <div class="fam-list">${pool.slice(0, show).map(fcard).join('')}</div>
        ${pool.length < 6 && band ? `<p class="note" style="margin-top:12px">More read-aloud classics are being added to this shelf now, starting with Winnie-the-Pooh, Peter Rabbit and The Velveteen Rabbit. For a little more story, try the 10 to 12 shelf.</p>` : ''}
        ${pool.length > show ? `<p style="margin-top:16px"><button type="button" class="fam-more" id="fammore">Show ${Math.min(12, pool.length - show)} more</button></p>` : ''}</section>`;
    const hc = {}; pool.forEach(s => { if (s.hope) hc[s.hope] = (hc[s.hope] || 0) + 1; });
    if (Object.keys(hc).length > 1) h += `<section class="fam-shelf"><h2>Where these stories find hope</h2><p>Every book is tagged with what it holds out as the way through hard times.</p>
      <nav class="morelinks hopes" aria-label="Browse by where a story finds hope">${HOPE_ORDER.filter(k => hc[k]).map(k => `<a href="#see-hope-${k}" title="${esc(HOPE[k][1])}">${esc(k === 'N' ? 'Little hope (tragedies)' : HOPE[k][0])} <span>${hc[k]}</span></a>`).join('')}</nav></section>`;
    h += `<section class="fam-why"><h2>Why a guide to what books teach</h2>
      <p>Every story is an argument. It shows you a world and quietly tells you how to live in it: who is good, what is worth wanting, what happens to people who choose wrong. That is what makes a great book powerful.</p>
      <p>Most of that teaching happens under the surface, while we are caught up in the story. This guide names it plainly, the same way for every family, so you can read with open eyes, talk about it together and come back to your own judgment. <a href="#about">Read more about why</a></p></section>`;
    h += `<details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade books for your faith or values (optional)'}</summary>
      <p>Pick your family's tradition and each book gets a grade from that tradition's own teaching. Leave it blank and every book is simply described.</p>
      <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
    <section class="fam-promise">
      <div><h3>Described, not judged</h3><p>Every book is described the same way for every family. The grade is only there if you ask for one.</p></div>
      <div><h3>Most are free to read</h3><p>Older classics are in the public domain. Each page links to a free copy you can read tonight.</p></div>
      <div><h3>From a real bookstore</h3><p>Written by The Blessed Fig Tree in Antigo, Wisconsin. Come in and we'll help you pick one.</p></div>
    </section>
    <nav class="morelinks" aria-label="More ways to explore">${EXPLORE.map(([hr, tt]) => `<a href="${hr}">${tt}</a>`).join('')}</nav></div>`;
    return h;
  };

  document.addEventListener('click', e => {
    const sp = e.target.closest('[data-fage]');
    if (sp) { state.age = sp.dataset.fage; state.ageDone = true; state.famN = 12; save(); render(); const a = document.querySelector(`[data-fage="${CSS.escape(state.age)}"]`); if (a) a.focus({preventScroll: true}); return; }
    if (e.target.closest('#fammore')) { state.famN = (state.famN || 12) + 12; save(); render(); }
  });

  // Dec 1: every book page says plainly how its review was made (IFCN-style transparency of method)
  const _vs = window.viewSeries;
  if (_vs) window.viewSeries = function (s) {
    let body = _vs(s);
    if (window.authorBlock) { const ab = window.authorBlock(s), i = body.indexOf('<section class="fnbox"'); body = ab ? (i >= 0 ? body.slice(0, i) + ab + body.slice(i) : body + ab) : body; }
    return `<p class="howmade"><strong>How this review was made:</strong> written with an AI model (Claude) from its knowledge of the book and of what has been written about it, using the same questions for every book. It has not yet been checked line by line against the text, and no second reader has reviewed it yet. <a href="#about-method">How we review, and our limits</a></p>` + body;
  };
  // Book page: plain names for the jargon labels
  const PLAIN_LABELS = [['Its main function as a vehicle for ideas', 'What it teaches'], ['Also carries', 'Other ideas in it']];
  new MutationObserver(() => {
    document.querySelectorAll('.fnbox .eyebrow, .carry .eyebrow').forEach(el => { const m = PLAIN_LABELS.find(([a]) => el.textContent === a); if (m) el.textContent = m[1]; });
  }).observe(document.getElementById('app'), {childList: true, subtree: true});
  if (typeof D !== 'undefined' && D && (location.hash.slice(1) || 'start') === 'start') render();
})();
// #about-method opens the About page at "How we review, and our limits"
(function () {
  const base = window.viewStart;
  window.viewStart = function () {
    if (location.hash === '#about-method' && window.viewAbout) { setTimeout(() => { const el = document.getElementById('about-method'); if (el) el.scrollIntoView(); }, 30); return window.viewAbout(); }
    return base();
  };
})();
