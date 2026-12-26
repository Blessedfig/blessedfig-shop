/* Holy Books and Old Stories: the guide's own start page, story page and "How we rate".
   This guide gives no letter grades, so it replaces the shared app's views and keeps its scoring, ages, topics and
   evidence. Loaded after app.js and before story.js, which adds the plot, the turns and the questions. */
(function () {
  'use strict';
  const FAITHS_NAMED = {
    jewish: 'Jewish',
    christian: 'Christian',
    muslim: 'Muslim',
    hindu: 'Hindu',
    sikh: 'Sikh',
  };
  // Books whose readers are one part of a faith, and writings that people honor or simply tell.
  const HELD = {
    hadith: 'Trusted by Sunni Muslim readers',
    mormon: 'Holy to Latter-day Saint readers',
    pearl: 'Holy to Latter-day Saint readers',
    apocrypha: 'In Catholic and Orthodox Bibles',
    mishnah: 'Honored by Jewish readers',
    gurdas: 'Honored by Sikh readers',
    dasam: 'Honored by Sikh readers',
    poems: 'By Christian poets, not scripture',
    folktales: 'Told for fun and to teach',
    norse: 'From the old Norse world',
    ancient: 'From ancient Babylon and Egypt',
    greek: 'From ancient Greece',
    chinese: 'From old China',
    fasting: 'Told by Hindu families on fasting days',
  };
  // The kinds of story that turn up in more than one tradition, in the order the start page lists them.
  const KINDS = {
    creation: ['How the world began', 'Creation'],
    'first-people': ['The first people', 'First people'],
    flood: ['The great flood', 'Flood'],
    test: ['A test of faith or goodness', 'A test'],
    brothers: ['Brothers at odds', 'Brothers'],
    birth: ['A holy birth', 'Holy birth'],
    love: ['Love and loyalty', 'Love'],
    trickster: ['Winning by wits', 'Wits'],
    journey: ['A long journey', 'Journey'],
    hero: ['An unlikely hero', 'Hero'],
    war: ['War and killing', 'War'],
    judgment: ['Wrongs and judgment', 'Judgment'],
    underworld: ['Facing death', 'Facing death'],
    animals: ['Animals and people', 'Animals'],
    parable: ['Stories told to teach', 'Parable'],
    teaching: ['A teaching', 'Teaching'],
    origins: ['Why things are so', 'Origins'],
    contest: ['Whose god is real?', 'A contest'],
    sacrifice: ['Giving a life', 'Sacrifice'],
    'world-end': ['The end of the world', 'World’s end'],
  };
  const VEDAS = ['Rig Veda', 'Atharva Veda', 'Katha Upanishad', 'Kena Upanishad'];
  const APOCRYPHA = [
    'Tobit',
    'Judith',
    'Daniel (Greek additions)',
    'Wisdom',
    'Sirach',
    'Baruch',
    '1 Maccabees',
    '2 Maccabees',
  ];
  const HADITH = ['Sahih al-Bukhari', 'Sahih Muslim'];
  const GREEK = ['The Iliad', "Plato's Republic"];
  const TOLD = ['Folktales', 'Fairy tales', "Aesop's fables"];
  const NORSE = ['Prose Edda', 'Poetic Edda'];
  const ANCIENT = ['Epic of Gilgamesh', 'Descent of Ishtar', 'Egyptian tales'];
  const POEMS = ['The Divine Comedy', 'Paradise Lost'];
  const CHINESE = [
    'Zhuangzi',
    'Mencius',
    'Analects',
    'Book of Odes',
    'Songs of Chu',
    'Book of Rites',
    'Peach Blossom Spring',
    'Zuo Tradition',
    'Discourses of the States',
    'Gongyang Commentary',
    'Strategies of the Warring States',
    'Records of the Grand Historian',
    'Bai Juyi',
    'Liu Zongyuan',
    'Wang Shizhen',
  ];
  const ONE_BOOK = {
    quran: 'Quran',
    ramayana: 'Ramcharitmanas',
    mahabharata: 'Mahabharata',
    mormon: 'The Book of Mormon',
    pearl: 'Pearl of Great Price',
    mishnah: 'Mishnah',
    granth: 'Guru Granth Sahib',
    gurdas: 'Varan of Bhai Gurdas',
    dasam: 'Dasam Granth',
    fasting: 'Hindu fasting tales',
  };
  const OTHERS = new Set([
    ...Object.values(ONE_BOOK),
    ...VEDAS,
    ...APOCRYPHA,
    ...HADITH,
    ...GREEK,
    ...CHINESE,
    ...POEMS,
    ...TOLD,
    ...NORSE,
    ...ANCIENT,
  ]);
  const only = key => s => s.book === ONE_BOOK[key];
  // Every book or collection, in the order the page lists them. TALES are stories nobody holds holy, or loose
  // collections, so they get no whole-book age.
  const SCRIPTURES = [
    ['bible', 'The Bible', s => !OTHERS.has(s.book)],
    ['apocrypha', 'Tobit, Judith, Maccabees and others', s => APOCRYPHA.includes(s.book)],
    ['mishnah', 'The Mishnah', only('mishnah')],
    ['quran', 'The Quran', only('quran')],
    ['hadith', 'The hadith', s => HADITH.includes(s.book)],
    ['vedas', 'The Vedas and Upanishads', s => VEDAS.includes(s.book)],
    ['ramayana', 'The Ramayana', only('ramayana')],
    ['mahabharata', 'The Mahabharata', only('mahabharata')],
    ['mormon', 'The Book of Mormon', only('mormon')],
    ['pearl', 'The Pearl of Great Price', only('pearl')],
    ['granth', 'The Guru Granth Sahib', only('granth')],
    ['gurdas', 'Ballads of Bhai Gurdas', only('gurdas')],
    ['dasam', 'The Dasam Granth', only('dasam')],
    ['fasting', 'Hindu fasting tales', only('fasting')],
    ['chinese', 'Chinese classics', s => CHINESE.includes(s.book)],
    ['greek', 'The Iliad and Plato', s => GREEK.includes(s.book)],
    ['ancient', 'Gilgamesh and Egyptian tales', s => ANCIENT.includes(s.book)],
    ['norse', 'Norse myths', s => NORSE.includes(s.book)],
    ['poems', 'Dante and Milton', s => POEMS.includes(s.book)],
    ['folktales', 'Fairy tales, folktales and fables', s => TOLD.includes(s.book)],
  ];
  const TALES = new Set(['fasting', 'chinese', 'greek', 'ancient', 'norse', 'poems', 'folktales']);
  const scriptureOf = s => SCRIPTURES.find(([, , has]) => has(s));
  const AGE_LIMITS = [
    ['', 'Any age'],
    ['7+', '7 and up'],
    ['10+', '10 and up'],
    ['13+', '13 and up'],
    ['16+', '16 and up'],
  ];
  const SORTED = [
    ['book', 'The order they’re told'],
    ['young', 'Youngest age first'],
    ['Violence', 'Most violent first'],
    ['Fear and intensity', 'Most frightening first'],
    ['Sexuality and romance', 'Most sexual content first'],
  ];

  const scoreOf = (s, category) => (s.entry.content.find(c => c.category === category) || {}).score || 0;
  const bandIndex = s => BANDS.indexOf(ageBand(s));
  const ages = band => `Ages ${band.replace('+', '')} and up`;
  const heldBy = s =>
    HELD[scriptureOf(s)[0]] || `Holy to ${s.traditions.map(t => FAITHS_NAMED[t]).join(' and ')} readers`;
  const pick = (id, label, pairs, on) =>
    `<label for="${id}">${label}<select id="${id}" data-story-pick="${id}">${pairs
      .map(([v, t]) => `<option value="${esc(v)}"${on === v ? ' selected' : ''}>${esc(t)}</option>`)
      .join('')}</select></label>`;

  function storyRow(s, sort) {
    const measured = SORTED.slice(2).some(([k]) => k === sort) && sort;
    const top = topContent(s.entry)[0];
    return `<li><a class="tale" href="${link(s)}">
      <span class="tale-age a${bandIndex(s)}">${esc(ageBand(s))}</span>
      <span class="tale-body"><b>${esc(s.title)}</b><span class="tale-ref">${esc(s.passage)}</span>
      <span class="tale-msg">${esc(s.entry.life_message)}</span></span>
      ${
        measured
          ? `<span class="tale-score"><b>${scoreOf(s, sort)}</b> / 10</span>`
          : `<span class="tale-top">${top ? `${esc(top.category)} ${top.score}/10` : 'Little mature content'}</span>`
      }</a></li>`;
  }

  // One line for each whole book. It is at least as old as the oldest story rated in it, but a handful of stories says
  // little about a whole scripture.
  const ENOUGH = 25;
  const FIRST = 30; // stories listed before "Show all"
  function wholeBooks(all) {
    return `<section class="whole"><h2>Taken whole</h2>
      <p>A whole book is rated for its strongest story, though most of its stories are milder. We don’t give a whole-book age until we have read at least ${ENOUGH} of its stories. We picked these stories and haven’t read every book through, so don’t use the ages to rank the books.</p>
      <ul>${SCRIPTURES.filter(([key]) => !TALES.has(key))
        .map(([key, name, has]) => {
          const own = all.filter(has);
          if (!own.length) return '';
          const strength = s =>
            bandIndex(s) * 100 + scoreOf(s, 'Violence') + scoreOf(s, 'Sexuality and romance');
          const strongest = [...own].sort((a, b) => strength(b) - strength(a))[0];
          const mild = own.filter(s => bandIndex(s) === 0).length;
          const rated = own.length >= ENOUGH;
          return `<li><button type="button" data-story-book="${key}"><span class="tale-age ${rated ? `a${bandIndex(strongest)}` : 'unset'}">${rated ? ageBand(strongest) : 'Not yet'}</span>
          <span><b>${name}</b><span>${own.length} stories so far. ${mild ? `${mild} ${mild === 1 ? 'suits' : 'suit'} ages 7 and up.` : 'None suits the youngest readers.'}</span></span></button>
          ${rated ? `<p>Because of <a href="${link(strongest)}">${esc(strongest.title)}</a></p>` : ''}</li>`;
        })
        .join('')}</ul>
      <h3>Fairy tales, myths, classics and old poems</h3>
      <ul>${SCRIPTURES.filter(([key]) => TALES.has(key))
        .map(([key, name, has]) => {
          const own = all.filter(has);
          const mild = own.filter(s => bandIndex(s) === 0).length;
          return own.length
            ? `<li><button type="button" data-story-book="${key}"><span><b>${name}</b><span>${own.length} stories so far. ${mild} ${mild === 1 ? 'suits' : 'suit'} ages 7 and up.</span></span></button></li>`
            : '';
        })
        .join('')}</ul></section>`;
  }

  // The same kind of story, side by side, wherever at least two books tell one.
  function sideBySide(all) {
    const rows = Object.entries(KINDS)
      .map(([key, [name]]) => [key, name, all.filter(s => s.kinds.includes(key))])
      .filter(([, , list]) => new Set(list.map(s => scriptureOf(s)[0])).size > 1);
    return `<section class="beside"><h2>One story, many tellings</h2>
      <p>Different peoples told the same kinds of story. Put them next to each other and see what changes.</p>
      ${rows
        .map(
          ([key, name, list], i) =>
            `<details${i ? '' : ' open'}><summary>${name} <small>${list.length} stories</small></summary><div class="tellings">${SCRIPTURES.map(
              ([, book, has]) => {
                const own = list.filter(has);
                return own.length
                  ? `<span class="telling"><small>${book}</small>${own
                      .slice(0, 2)
                      .map(s => `<a href="${link(s)}">${esc(s.title)}</a>`)
                      .join('')}</span>`
                  : '';
              }
            ).join(
              ''
            )}</div><button type="button" data-story-kind="${key}">List all ${list.length}</button></details>`
        )
        .join('')}</section>`;
  }

  window.viewStart = function () {
    const all = D.series.filter(s => s.entry);
    const f = state.stories || {};
    const sort = f.sort || 'book';
    const limit = f.age ? BANDS.indexOf(f.age) : 9;
    const book = SCRIPTURES.find(([k]) => k === f.book);
    const list = all.filter(
      s =>
        (!book || book[2](s)) &&
        (!f.kind || s.kinds.includes(f.kind)) &&
        (!f.faith || s.traditions.includes(f.faith)) &&
        bandIndex(s) <= limit
    );
    if (sort === 'book') {
      const place = new Map(list.map(s => [s, SCRIPTURES.indexOf(scriptureOf(s))]));
      list.sort((a, b) => place.get(a) - place.get(b));
    } else if (sort === 'young') list.sort((a, b) => bandIndex(a) - bandIndex(b));
    else list.sort((a, b) => scoreOf(b, sort) - scoreOf(a, sort));
    const kinds = Object.entries(KINDS).filter(([k]) => all.some(s => s.kinds.includes(k)));
    return `<div class="stories">
      <section class="opening"><h1>What would the Bible be rated?</h1>
        <p>We put the stories in the world’s holy books, old myths and folktales on the same scale we use for novels and films: what each one teaches, how much violence, fear and sex is on the page, and what age it suits. No faith gets a letter grade here.</p>
        ${findBox()}</section>
      ${wholeBooks(all)}
      ${sideBySide(all)}
      <section class="shelf-all" id="every-story"><h2>Every story</h2>
        <div class="picks">
          ${pick('book', 'Book', [['', 'Every book'], ...SCRIPTURES.map(([k, n]) => [k, n])], f.book || '')}
          ${pick('kind', 'Kind of story', [['', 'Every kind'], ...kinds.map(([k, [n]]) => [k, n])], f.kind || '')}
          ${pick('age', 'Suits a reader', AGE_LIMITS, f.age || '')}
          ${pick('sort', 'Show', SORTED, sort)}</div>
        <p class="count" aria-live="polite">${list.length} of ${all.length} stories</p>
        <ul class="tales">${
          list
            .slice(0, f.whole ? list.length : FIRST)
            .map(s => storyRow(s, sort))
            .join('') || '<li class="none">No story fits all of these. Try a wider age or another kind.</li>'
        }</ul>
        ${!f.whole && list.length > FIRST ? `<button type="button" class="more-tales" data-story-whole>Show all ${list.length} stories</button>` : ''}</section>
      <section class="coming"><h2>Still to come</h2>
        <p>More fairy tales, Valmiki’s older Ramayana, Buddhist and Jain stories, more Greek and Norse myths, and creation stories from the Americas, Africa and the Pacific. <a href="#about">How we choose</a></p></section></div>`;
  };
  window.viewBrowse = window.viewIdeas = window.viewPopular = window.viewValues = window.viewStart;

  function choose(change, jump) {
    state.stories = { ...(state.stories || {}), ...change };
    save();
    render();
    if (jump) document.getElementById('every-story').scrollIntoView();
  }
  document.addEventListener('change', e => {
    const id = e.target.dataset && e.target.dataset.storyPick;
    if (!id) return;
    choose({ [id]: e.target.value, whole: '' });
    document.getElementById(id).focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-story-whole]')) {
      choose({ whole: '1' });
      document.querySelectorAll('.tales .tale')[FIRST].focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('[data-story-book],[data-story-kind]');
    if (!b) return;
    const { storyBook = '', storyKind = '' } = b.dataset;
    choose({ book: storyBook, kind: storyKind, age: '', whole: '' }, true);
  });

  function ideas(e) {
    return `<ul class="stands">${[...e.lenses]
      .sort((a, b) => b.strength - a.strength)
      .map(l => {
        const k = dirOf(l.stance);
        return `<li class="k-${k}"><span><b>${{ for: 'Speaks for', against: 'Speaks against', explores: 'Weighs' }[k]}</b> ${esc(PLAIN[l.lens] || l.lens)}</span><span class="bar" role="img" aria-label="Strength ${l.strength} of 10"><i style="width:${l.strength * 10}%"></i></span></li>`;
      })
      .join('')}</ul>`;
  }
  function onThePage(e) {
    return `<table class="measure"><tbody>${e.content
      .map(
        c =>
          `<tr><th scope="row">${esc(c.category)}</th><td>${meter(c.score)}</td><td>${esc(c.note)}${c.shown && c.score ? ` <small>${esc(SHOWN_WORDS[c.shown])}</small>` : ''}</td></tr>`
      )
      .join('')}</tbody></table>`;
  }
  function kin(s) {
    const others = ALL.filter(o => o !== s && o.entry && scriptureOf(o)[0] !== scriptureOf(s)[0]);
    const rows = s.kinds
      .map(k => [KINDS[k][0], others.filter(o => o.kinds.includes(k)).slice(0, 4)])
      .filter(([, list]) => list.length);
    if (!rows.length) return '';
    return `<section class="kin"><h2>Told elsewhere</h2>${rows
      .map(
        ([name, list]) =>
          `<h3>${name}</h3><ul>${list.map(o => `<li><a href="${link(o)}">${esc(o.title)}</a> <span>${esc(scriptureOf(o)[1])}, ages ${ageBand(o)}</span></li>`).join('')}</ul>`
      )
      .join('')}</section>`;
  }

  // What the teller or the book itself says it is for. Only works by known authors, never scripture, say how it came out.
  const RESULT = {
    delivers: 'It does what they said',
    partly: 'It gets partway there',
    against: 'It ends up saying something else',
  };
  const at = x =>
    (x.at && x.at.length ? ` <small class="checked">${esc(x.at.join('; '))}</small>` : '') +
    (x.src ? ` <small class="checked">Checked against ${srcLinks(x.src)}</small>` : '');
  function aims(s) {
    const { aim, bookAim } = s;
    if (!aim && !bookAim) return '';
    return `<section class="verdict readings aims"><p class="eyebrow">What it says it is for</p>
        <dl>${aim ? `<div><dt>${esc(aim.who)}${aim.src ? '' : ', in this story'}</dt><dd>${esc(aim.text)}${at(aim)}</dd></div>` : ''}${aim && aim.result ? `<div><dt>${RESULT[aim.result]}</dt><dd>${esc(aim.result_text)}</dd></div>` : ''}${bookAim ? `<div><dt>The whole book or collection</dt><dd>${esc(bookAim.text)}${at(bookAim)}</dd></div>` : ''}</dl></section>`;
  }

  window.viewSeries = function (s) {
    const e = s.entry;
    const [key, name] = scriptureOf(s);
    return `<article class="story-page"><a class="back" href="#start">← Every story</a>
      <h1>${esc(s.title)}</h1>
      <p class="where"><button type="button" class="inline" data-story-book="${key}">${name}</button> · ${esc(s.passage)} · ${esc(heldBy(s))} · ${esc(s.yearLabel)}</p>
      <section class="glance" aria-label="At a glance"><p class="big-age a${bandIndex(s)}">${ages(ageBand(s))}</p>
        <p>${glanceWarning(s)}</p><p><b>What it teaches:</b> ${esc(e.life_message)}</p></section>
      <section class="fnbox"><p class="eyebrow">Who comes out ahead</p><p>${esc(e.winners_losers)}</p></section>
      <section class="fnbox stand"><p class="eyebrow">What it stands for</p>${ideas(e)}${evBlock(e)}</section>
      ${aims(s)}
      <section class="verdict readings"><p class="eyebrow">How people read it</p>
        <dl>${s.readings.map(r => `<div><dt>${esc(r.who)}</dt><dd>${esc(r.text)}${r.src ? ` <small class="checked">Checked against ${srcLinks(r.src)}</small>` : ''}${r.at ? ` <small class="checked">Checked in ${esc(r.at.join('; '))}</small>` : ''}</dd></div>`).join('')}</dl>
        <p class="note">${s.readings.some(r => r.src || r.at) ? 'The small line under a note shows where we checked its main point. Notes without one come' : 'These notes come'} from general knowledge or are one way to read the story. We are still adding sources.</p></section>
      ${kin(s)}
      <section class="onpage"><h2>What is on the page</h2>${onThePage(e)}
        <p class="note">0 is none and 10 is extreme. The scores measure how much is there, not whether the story approves. <a href="#method">How we rate</a></p></section>
      ${topicBox(s).replace('From summaries and general knowledge, not a line-by-line read. ', '')}
      <p class="note">Read the text: ${e.sources.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(srcName(u))}</a>`).join(', ')}</p></article>`;
  };

  window.viewMethod = function () {
    return `<div class="stack about"><h1>How we rate</h1>
      <p class="lede">Every story, from every faith, goes through the same questions.</p>
      <h2>Mature content, 0 to 10</h2>${MC_LEGEND}
      <h2>Ages</h2><p>The age comes from eight content scores. A story fits an age only if every score is within that age’s limit. An act mentioned in a few words counts 2 less, and one told plainly counts 1 less. One that is dwelt on counts in full. If a story clearly condemns what it shows, or shows its real cost, an older age can drop one step, but never below 13.</p>
      <p>Holy books often tell terrible things in a single sentence. That is why some stories get a younger age than you may expect. Read the notes before you decide.</p>
      <h2>A whole book</h2><p>A whole book gets the age of its strongest story, the way a film is rated for its strongest scene. We wait until at least ${ENOUGH} of its stories are done.</p>
      <h2>No letter grades</h2><p>Our other guides can grade a book for a family’s tradition. Here that would mean grading one faith’s scripture by another’s. We describe what each story stands for and how different people read it, and leave the grade out.</p></div>`;
  };

  // Two shared phrases don't fit here: the plot block's name, and the footer's mention of grades.
  const watch = (id, fix) =>
    new MutationObserver(fix).observe(document.getElementById(id), { childList: true });
  watch('app', () => {
    const plot = document.querySelector('.story .eyebrow');
    if (plot) plot.textContent = 'The story';
  });
  watch('foot', () => {
    const line = [...document.getElementById('foot').childNodes].find(
      n => n.nodeType === 3 && /grades/.test(n.data)
    );
    if (line) line.data = line.data.replace(/; your choice only changes grades and order/, '');
  });
})();
