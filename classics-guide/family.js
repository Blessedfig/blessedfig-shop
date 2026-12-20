/* Classics guide, family start page, written for young parents.
   Replaces the shared app's viewStart(): age first (picked from a row of book spines), then cards that say in one line
   what each book teaches, with the faith or values picker folded away as an option. Loaded after the app script. */
(function () {
  // Who each classic is written for, separate from its content scores (see writtenFor in guide-app/app.js).
  // Picked by hand from the book's usual readership; anything not listed is written for older teens and adults.
  const WRITTEN_FOR = {
    '7+': ["A Little Princess", "Alice's Adventures in Wonderland", "Black Beauty", "Charlie and the Chocolate Factory", "Charlotte's Web", "Heidi", "Little House in the Big Woods", "Matilda", "Peter Pan", "The Adventures of Pinocchio", "The Jungle Book", "The Lion, the Witch and the Wardrobe", "The Little Prince", "The Phantom Tollbooth", "The Secret Garden", "The Tale of Peter Rabbit", "The Velveteen Rabbit", "The Wind in the Willows", "The Wonderful Wizard of Oz", "Winnie-the-Pooh"],
    '10+': ["A Christmas Carol", "A Wrinkle in Time", "Anne of Green Gables", "Around the World in Eighty Days", "Bridge to Terabithia", "From the Mixed-Up Files of Mrs. Basil E. Frankweiler", "Hatchet", "Holes", "Island of the Blue Dolphins", "Johnny Tremain", "Journey to the Center of the Earth", "Kidnapped", "Little Women", "Number the Stars", "Old Yeller", "Roll of Thunder, Hear My Cry", "Sounder", "The Adventures of Tom Sawyer", "The Call of the Wild", "The Giver", "The Hobbit", "The Legend of Sleepy Hollow", "The Prince and the Pauper", "The Westing Game", "The Witch of Blackbird Pond", "Treasure Island", "Tuck Everlasting", "Twenty Thousand Leagues Under the Seas", "Watership Down", "Where the Red Fern Grows"],
    '13+': ["A Midsummer Night's Dream", "A Raisin in the Sun", "A Separate Peace", "A Tale of Two Cities", "A Tree Grows in Brooklyn", "All Quiet on the Western Front", "Animal Farm", "Antigone", "Beowulf", "Brave New World", "Catch-22", "Cry, the Beloved Country", "Cyrano de Bergerac", "Death of a Salesman", "Doctor Faustus", "Don Quixote", "Dracula", "East of Eden", "Emma", "Ethan Frome", "Fahrenheit 451", "Fences", "Frankenstein; or, The Modern Prometheus", "Great Expectations", "Gulliver's Travels", "Hamlet", "Heart of Darkness", "Inferno", "Inherit the Wind", "Invisible Man", "Ivanhoe", "Jane Eyre", "Journey to the West", "Julius Caesar", "King Lear", "Le Morte d'Arthur", "Les Misérables", "Lord of the Flies", "Macbeth", "Moby-Dick; or, The Whale", "Much Ado About Nothing", "My Ántonia", "Narrative of the Life of Frederick Douglass, an American Slave", "Night", "Nineteen Eighty-Four", "O Pioneers!", "Oedipus Rex", "Of Mice and Men", "Oliver Twist", "One Day in the Life of Ivan Denisovich", "Othello", "Our Town", "Paradise Lost", "Persuasion", "Pride and Prejudice", "Pygmalion", "Rebecca", "Robinson Crusoe", "Romeo and Juliet", "Sense and Sensibility", "Siddhartha", "Silas Marner", "Sir Gawain and the Green Knight", "Slaughterhouse-Five", "Strange Case of Dr Jekyll and Mr Hyde", "Tartuffe", "The Aeneid", "The Canterbury Tales", "The Catcher in the Rye", "The Chosen", "The Count of Monte Cristo", "The Crucible", "The Diary of a Young Girl", "The Glass Menagerie", "The Good Earth", "The Grapes of Wrath", "The Great Gatsby", "The Hound of the Baskervilles", "The House of the Seven Gables", "The Hunchback of Notre-Dame", "The Iliad", "The Importance of Being Earnest", "The Joy Luck Club", "The Jungle", "The Last of the Mohicans", "The Lord of the Rings", "The Merchant of Venice", "The Metamorphosis", "The Miracle Worker", "The Odyssey", "The Old Man and the Sea", "The Outsiders", "The Pearl", "The Picture of Dorian Gray", "The Pilgrim's Progress", "The Plague", "The Red Badge of Courage", "The Scarlet Letter", "The Screwtape Letters", "The Song of Roland", "The Stranger", "The Tempest", "The Things They Carried", "The Three Musketeers", "The Time Machine", "The Turn of the Screw", "The Virginian", "The War of the Worlds", "Their Eyes Were Watching God", "Things Fall Apart", "To Kill a Mockingbird", "Twelfth Night", "Twelve Angry Men", "Uncle Tom's Cabin", "Walden", "Wuthering Heights"],
  };
  const WF = {};
  Object.entries(WRITTEN_FOR).forEach(([b, ts]) => ts.forEach(t => (WF[t] = b)));
  window.writtenFor = s => (s && s.kind === 'book' ? WF[s.title] || '16+' : null);
  const readerBand = s => {
    const a = ageBand(s),
      w = window.writtenFor(s);
    return a && w && BANDS.indexOf(w) > BANDS.indexOf(a) ? w : a;
  };
  const SPINES = [
    ['7 to 9', 'Read-alouds', 'Up to 9', 'sp1'],
    ['10 to 12', 'Middle grade', '10 to 12', 'sp2'],
    ['13 to 15', 'Young teens', '13 to 15', 'sp3'],
    ['16 or 17', 'Older teens', '16 and up', 'sp4'],
    ['', 'Every book', 'All ages', 'sp5'],
  ];
  const AGE_WORDS = {
    '7+': 'Ages 7 and up',
    '10+': 'Ages 10 and up',
    '13+': 'Ages 13 and up',
    '16+': 'Ages 16 and up',
    '18+': 'Adults',
  };
  const SHELF_NAME = {
    '7 to 9': 'Classics to read aloud',
    '10 to 12': 'Classics for ages 10 to 12',
    '13 to 15': 'Classics for ages 13 to 15',
    '16 or 17': 'Classics for older teens',
    '': 'Every classic in the guide',
  };

  function fcard(s) {
    const b = readerBand(s),
      f = state.profile && s.entry ? fitFor(s.entry, state.profile) : null;
    const hope =
      s.hope && HOPE[s.hope]
        ? s.hope === 'N'
          ? 'A tragedy'
          : 'Hope in ' +
            (s.hope === 'G' ? HOPE.G[0] : HOPE[s.hope][0].charAt(0).toLowerCase() + HOPE[s.hope][0].slice(1))
        : '';
    return `<a class="fbook" href="${link(s)}"><span class="cv"><span class="cloth c${s.id % 5}" aria-hidden="true">${esc(s.title)}</span>${coverImg(s, 'cover', 'medium', true)}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span>
      <span><h3>${esc(s.title)}</h3><p class="by">${esc(s.native || '')}${s.year ? ', ' + esc(s.yearLabel || s.year) : ''}</p>
      ${s.entry && s.entry.life_message ? `<p class="msg">${esc(s.entry.life_message)}</p>` : ''}
      <span class="tags">${b ? `<span class="tag age">${esc(AGE_WORDS[b] || 'Ages ' + b)}</span>` : ''}${hope ? `<span class="tag hope">${esc(hope)}</span>` : ''}${f ? `<span class="tag">${esc(GRADE_TEXT[f.g][0])}</span>` : ''}</span></span></a>`;
  }

  const AGECARDS = [
    ['7 to 9', 'Read-alouds', 'Up to age 9', 'readaloud'],
    ['10 to 12', 'Middle grade', 'Ages 10 to 12', 'middle'],
    ['13 to 15', 'Young teens', 'Ages 13 to 15', 'youngteen'],
    ['16 or 17', 'Older teens', '16 and up', 'olderteen'],
    ['', 'Every book', 'The whole library', 'every'],
  ];
  // two well-known examples per shelf, chosen by hand so each card shows the kind of book you'd get
  const AGE_EG = {
    '7 to 9': ['Winnie-the-Pooh', 'The Wind in the Willows'],
    '10 to 12': ['The Hobbit', 'Hatchet'],
    '13 to 15': ['The Outsiders', 'Animal Farm'],
    '16 or 17': ['Nineteen Eighty-Four', 'The Great Gatsby'],
    '': null,
  };
  function ageSamples(v) {
    if (AGE_EG[v]) return AGE_EG[v].filter(t => D.series.some(s => s.title === t)).join(' and ');
    return 'all ' + D.series.filter(s => s.entry && !isAdult(s)).length + ' classics';
  }

  window.viewStart = function () {
    const p = state.profile,
      age = state.age || '',
      band = pickedBand();
    const pool = D.series
      .filter(s => s.entry && !isAdult(s) && (!band || suitsBand(s, band)))
      .sort(pop);
    const show = state.famN || 12;
    let h = `<div class="fam">
      <section class="fam-hero"><img class="fam-art" src="img/library-800.webp" srcset="img/library-800.webp 800w, img/library-1456.webp 1456w" sizes="(max-width: 1000px) 100vw, 966px" width="1456" height="819" fetchpriority="high" alt="An old country-house library on a winter evening: walnut bookcases of leather-bound books, a rolling ladder, a globe, a fire in a carved stone fireplace, a red leather wingback chair, and a reading table with a green-shaded lamp and an open book. Snow falls past the tall window."><h1>What does this classic teach?</h1>
        <p>Pick who's reading to see the classics that suit their age, and what each one teaches.</p></section>
      <section class="agepick"><h2 class="fam-ask" id="ask">Who's reading?</h2>
        <div class="agecards" role="group" aria-labelledby="ask">${AGECARDS.map(([v, t, a, k]) => {
          const eg = ageSamples(v);
          return `<button type="button" class="agecard" data-fage="${esc(v)}" aria-pressed="${age === v}">
          <img src="img/age-${k}-480.webp" srcset="img/age-${k}-480.webp 480w, img/age-${k}-720.webp 720w" sizes="(max-width: 700px) 70vw, 190px" width="720" height="480" loading="lazy" decoding="async" alt="">
          <span class="ac-body"><b>${esc(t)}</b><small>${esc(a)}</small>${eg ? `<span class="ac-eg">Like ${esc(eg)}</span>` : ''}</span></button>`;
        }).join('')}</div></section>
      <section class="fam-find">${findBox()}</section>
      <section class="fam-shelf"><h2>${esc(SHELF_NAME[age] || SHELF_NAME[''])}</h2>
        <p>${pool.length} ${pool.length === 1 ? 'book' : 'books'}${band ? ' suited to this age' : ''}, most-read first. Tap one for what it teaches and why.</p>
        <div class="fam-list">${pool.slice(0, show).map(fcard).join('')}</div>
        ${pool.length < 6 && band ? `<p class="note" style="margin-top:12px">More read-aloud classics are being added to this shelf now, starting with Winnie-the-Pooh, Peter Rabbit and The Velveteen Rabbit. For a little more story, try the 10 to 12 shelf.</p>` : ''}
        ${pool.length > show ? `<p style="margin-top:16px"><button type="button" class="fam-more" id="fammore">Show ${Math.min(12, pool.length - show)} more</button></p>` : ''}</section>`;
    const hc = {};
    pool.forEach(s => {
      if (s.hope) hc[s.hope] = (hc[s.hope] || 0) + 1;
    });
    if (Object.keys(hc).length > 1)
      h += `<section class="fam-shelf"><h2>Where these stories find hope</h2><p>Every book is tagged with what it holds out as the way through hard times.</p>
      <nav class="morelinks hopes" aria-label="Browse by where a story finds hope">${HOPE_ORDER.filter(
        k => hc[k]
      )
        .map(
          k =>
            `<a href="#see-hope-${k}" title="${esc(HOPE[k][1])}">${esc(k === 'N' ? 'Little hope (tragedies)' : HOPE[k][0])} <span>${hc[k]}</span></a>`
        )
        .join('')}</nav></section>`;
    h += `<section class="fam-why"><h2>Why a guide to what books teach</h2>
      <p>Every story is an argument. It shows you a world and quietly tells you how to live in it: who is good, what is worth wanting, what happens to people who choose wrong. That is what makes a great book powerful.</p>
      <p>Most of that teaching happens under the surface, while we are caught up in the story. This guide names it plainly, the same way for every family, so you can read with open eyes, talk about it together and come back to your own judgment. <a href="#about">Read more about why</a></p></section>`;
    h += `<details class="fam-trad" ${p ? 'open' : ''}><summary>${p ? 'Grading for ' + esc(p === 'Christian (any)' ? 'Christian families' : p) : 'Grade books for your faith or values (optional)'}</summary>
      <p>Pick your family's tradition and each book gets a grade from that tradition's own teaching. Leave it blank and every book is simply described.</p>
      <label for="profile" class="trad">Your tradition${profileSelect('profile', p)}</label></details>
    <section class="fam-close"><img src="img/ladder-640.webp" srcset="img/ladder-640.webp 640w, img/ladder-960.webp 960w" sizes="(max-width: 720px) 100vw, 480px" width="960" height="640" loading="lazy" decoding="async" alt="A quiet corner of the library at night: a rolling ladder against shelves of leather-bound books, a green-shaded lamp on a small round table with a stack of books and reading glasses, and a red leather chair with a cream blanket over its arm.">
      <div><h2>Come find one on our shelves</h2><p>The Blessed Fig Tree keeps classics new and used, from school paperbacks to old clothbound hardcovers. Bring a list from this guide and we'll help you choose.</p><p><a class="go" href="../#visit">Hours and directions</a></p></div></section>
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
    if (sp) {
      state.age = sp.dataset.fage;
      state.ageDone = true;
      state.famN = 12;
      save();
      render();
      const a = document.querySelector(`[data-fage="${CSS.escape(state.age)}"]`);
      if (a) a.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#fammore')) {
      state.famN = (state.famN || 12) + 12;
      save();
      render();
    }
  });

  // Author block near the top of each book page (how reviews are made is told once, on the About page)
  const _vs = window.viewSeries;
  if (_vs)
    window.viewSeries = function (s) {
      let body = _vs(s);
      if (window.authorBlock) {
        const ab = window.authorBlock(s),
          i = body.indexOf('<section class="fnbox"');
        body = ab ? (i >= 0 ? body.slice(0, i) + ab + body.slice(i) : body + ab) : body;
      }
      return body;
    };
  // Book page: plain names for the jargon labels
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
// #about-method opens the About page at "How we review, and our limits"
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
