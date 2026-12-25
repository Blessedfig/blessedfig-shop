// Explore by ideology: every reviewed title under one tradition or philosophy, across the guides.
// ideas.json (scripts/ideas_build.py) says where each title stands; ../catalog.json has its name, cover and date.
(function () {
  'use strict';
  const GRADES = ['F', 'D', 'C', 'B', 'A', 'S'];
  const BANDS = ['7+', '10+', '13+', '16+', '18+'];
  const PAGE = 40;
  const SIDES = { for: 'Upholds it', explores: 'Explores it', against: 'Argues against it' };
  const SIDE_ORDER = Object.keys(SIDES);
  const FITS = { high: 'Fits well (S or A)', middle: 'In between (B or C)', low: 'Fits poorly (D or F)' };
  const FILTERS = ['sort', 'show', 'in', 'age', 'find'];
  const START_TITLE = 'Explore by ideology';

  const $ = id => document.getElementById(id);
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const plain = s =>
    s
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '');
  const count = (n, one, many) => `${n.toLocaleString()} ${n === 1 ? one : many}`;

  let data;
  let guides; // the catalog's guides, by key
  let titles; // every reviewed title, by id
  const ideologies = new Map(); // by slug
  let rows = []; // the chosen ideology's titles
  let shown = PAGE;

  // Builds an element; text always goes in as text, never as HTML.
  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }
  const option = (value, text) => el('option', { value }, text);

  // Sorting. Each compares two rows; ties fall to the closest match, then the most read, then the title.
  const byTitle = (a, b) => a.t.title.localeCompare(b.t.title);
  const byRead = (a, b) => b.t.read - a.t.read;
  const byClose = (a, b) => b.close - a.close;
  // Titles with no date go last, whichever way the years run.
  const byYear = way => (a, b) =>
    (a.t.when === null) - (b.t.when === null) || way * ((a.t.when || 0) - (b.t.when || 0));
  const SORTS = {
    close: { fit: 'Best fit first', idea: 'Upholds it most', by: byClose },
    far: { fit: 'Worst fit first', idea: 'Argues against it most', by: (a, b) => a.close - b.close },
    large: { idea: 'Biggest part of the story', by: (a, b) => b.strength - a.strength },
    read: { fit: 'Most read in its guide', idea: 'Most read in its guide', by: byRead },
    young: { fit: 'Youngest age first', idea: 'Youngest age first', by: (a, b) => a.t.age - b.t.age },
    new: { fit: 'Newest first', idea: 'Newest first', by: byYear(-1) },
    old: { fit: 'Oldest first', idea: 'Oldest first', by: byYear(1) },
    title: { fit: 'Title A to Z', idea: 'Title A to Z', by: byTitle },
  };

  // "1843" and "about 700 BC" as numbers; null when there is no date.
  function yearOf(text) {
    const n = parseInt((text.match(/\d+/) || [])[0], 10);
    if (Number.isNaN(n)) return null;
    return /BC/.test(text) ? -n : n;
  }

  // The catalog cuts a long line at 220 letters; end it on a whole word instead.
  const whole = text => (text.length < 220 ? text : text.replace(/[\s,;:]*\S*$/, '…'));

  // A family's grade for a title, 0 (F) to 5 (S), or null if it has none.
  function gradeFor(ideology, letters) {
    const values = [...letters.slice(ideology.from, ideology.to)]
      .map(g => GRADES.indexOf(g))
      .filter(v => v >= 0);
    return values.length ? mean(values) : null;
  }

  function rowsFor(ideology) {
    if (ideology.kind === 'idea') {
      return ideology.rows.map(([id, side, strength, why]) => ({
        t: titles.get(id),
        side,
        strength,
        why,
        group: side,
        // Upheld titles come first, strongest at the top; opposed ones last, strongest at the bottom
        close: side === 'for' ? 20 + strength : side === 'explores' ? 10 + strength / 11 : -strength,
      }));
    }
    return [...titles.values()].flatMap(t => {
      const score = gradeFor(ideology, t.grades);
      if (score === null) return [];
      const letter = GRADES[Math.round(score)];
      return {
        t,
        letter,
        close: score,
        group: 'SA'.includes(letter) ? 'high' : 'BC'.includes(letter) ? 'middle' : 'low',
      };
    });
  }

  function verdict(row) {
    if (row.letter)
      return el('div', { className: 'verdict' }, el('b', {}, row.letter), el('span', {}, 'grade'));
    return el(
      'div',
      { className: 'verdict side' },
      el('b', {}, SIDES[row.side]),
      el('span', {}, `${row.strength} of 10`)
    );
  }

  function item(row) {
    const { t } = row;
    const blank = el('span', { className: 'cover' });
    let cover = blank;
    // Covers of adult manga stay off the page; the title and its age label don't
    if (t.cover && !(t.guide === 'manga' && t.band === '18+')) {
      cover = el('img', { className: 'cover', src: t.cover, alt: '', loading: 'lazy' });
      cover.addEventListener('error', () => cover.replaceWith(blank));
    }
    // The guide the reader picked opens first
    const picked = $('in').value;
    const [first, ...others] = [...t.places].sort((a, b) => (b.guide === picked) - (a.guide === picked));
    const where = el(
      'span',
      { className: 'by' },
      'In the ',
      el('a', { href: first.url }, guides[first.guide].name)
    );
    others.forEach(p => where.append(' and the ', el('a', { href: p.url }, guides[p.guide].name)));
    const text = row.why || whole(t.teaches);
    return el(
      'li',
      {},
      verdict(row),
      cover,
      el(
        'div',
        {},
        el('h2', {}, el('a', { href: first.url }, t.title)),
        el(
          'span',
          { className: 'by' },
          [t.author, t.year, t.band ? 'Ages ' + t.band : 'Age not established'].filter(Boolean).join(' · ')
        ),
        ...(text ? [el('p', {}, text)] : []),
        where
      )
    );
  }

  function list() {
    const { show, in: guide, age, sort, find } = Object.fromEntries(FILTERS.map(id => [id, $(id).value]));
    const words = plain(find).split(/\s+/).filter(Boolean);
    const found = rows
      .filter(
        r =>
          (!show || r.group === show) &&
          (!guide || r.t.places.some(p => p.guide === guide)) &&
          (!age || r.t.age <= BANDS.indexOf(age)) &&
          words.every(w => r.t.words.includes(w))
      )
      .sort((a, b) => SORTS[sort].by(a, b) || byClose(a, b) || byRead(a, b) || byTitle(a, b));
    $('titles').replaceChildren(...found.slice(0, shown).map(item));
    $('more').hidden = found.length <= shown;
    $('status').textContent = found.length
      ? found.length === rows.length
        ? count(found.length, 'title', 'titles')
        : `${found.length.toLocaleString()} of ${count(rows.length, 'title', 'titles')}`
      : 'No titles match. Clear a filter to see more.';
  }

  // Fills a select with choices and how many titles each holds, leaving out empty ones.
  function fillCounts(select, all, names, holds) {
    const choices = Object.entries(names)
      .map(([key, name]) => [key, name, rows.filter(r => holds(r, key)).length])
      .filter(([, , n]) => n);
    select.replaceChildren(
      option('', `${all} (${rows.length.toLocaleString()})`),
      ...choices.map(([key, name, n]) => option(key, `${name} (${n.toLocaleString()})`))
    );
  }

  const link = ideology => el('a', { href: '?of=' + ideology.slug }, ideology.name);

  function directory() {
    const group = (name, items, line) =>
      el(
        'section',
        { className: 'group' },
        el('h2', {}, name),
        el('ul', {}, ...items.map(i => el('li', {}, link(i), ...line(i))))
      );
    const graded = i => {
      const n = rowsFor(i).filter(r => r.group === 'high').length;
      return [el('p', { className: 'count' }, `${count(n, 'title fits', 'titles fit')} well`)];
    };
    const taken = i => {
      const n = side => i.rows.filter(r => r[1] === side).length;
      return [
        el('p', {}, i.about),
        el(
          'p',
          { className: 'count' },
          `${n('for')} uphold it, ${n('explores')} explore it, ${n('against')} argue against it`
        ),
      ];
    };
    const families = [...ideologies.values()].filter(i => i.kind === 'family');
    $('directory').replaceChildren(
      group(
        'Christian traditions',
        families.filter(i => i.christian),
        graded
      ),
      group(
        'Other traditions and outlooks',
        families.filter(i => !i.christian),
        graded
      ),
      ...data.groups.map(g => group(`Philosophies: ${g.name.toLowerCase()}`, g.ideas, taken))
    );
  }

  // Shows what the address asks for: ?of=stoicism&sort=new&in=classics
  function open() {
    const asked = new URLSearchParams(location.search);
    const ideology = ideologies.get(asked.get('of'));
    shown = PAGE;
    $('of').value = ideology ? ideology.slug : '';
    $('filters').classList.toggle('start', !ideology);
    $('directory').hidden = Boolean(ideology);
    $('related').hidden = true;
    document.title = `${ideology ? ideology.name + ': every title' : START_TITLE} · The Blessed Fig Tree`;
    $('heading').textContent = ideology ? ideology.name : START_TITLE;
    if (!ideology) {
      rows = [];
      $('about').textContent =
        "Pick a faith, a tradition or a philosophy to see every title we've reviewed under it, from all our guides at once.";
      $('status').textContent = count(titles.size, 'reviewed title', 'reviewed titles');
      $('titles').replaceChildren();
      $('more').hidden = true;
      if (!$('directory').childElementCount) directory();
      return;
    }

    const family = ideology.kind === 'family';
    rows = rowsFor(ideology);
    $('about').textContent = family
      ? "Every title we've reviewed, graded by how well it fits a family of this outlook. S fits best and F fits least."
      : `${ideology.about}. These are the titles that take it up, and the side each one takes.`;
    const other = ideologies.get(ideology.related);
    const lead = family
      ? 'To see which stories take up these ideas, open '
      : 'To see how titles are graded for a family, open ';
    $('related').replaceChildren(
      ...(other ? [lead, link(other), '. '] : []),
      el('a', { href: location.pathname }, 'See all ideologies')
    );
    $('related').hidden = false;
    $('sort').replaceChildren(
      ...Object.entries(SORTS)
        .filter(([, s]) => s[family ? 'fit' : 'idea'])
        .map(([key, s]) => option(key, s[family ? 'fit' : 'idea']))
    );
    $('show-label').textContent = family ? 'How well it fits' : 'Which side it takes';
    fillCounts(
      $('show'),
      family ? 'Every grade' : 'Every side',
      family ? FITS : SIDES,
      (r, key) => r.group === key
    );
    const names = Object.fromEntries(Object.entries(guides).map(([key, g]) => [key, g.name]));
    fillCounts($('in'), 'Every guide', names, (r, key) => r.t.places.some(p => p.guide === key));
    FILTERS.forEach(id => {
      $(id).value = asked.get(id) || (id === 'sort' ? 'close' : '');
      if ($(id).selectedIndex === -1) $(id).selectedIndex = 0; // an address with a choice this ideology lacks
    });
    list();
  }

  function address() {
    const now = new URLSearchParams();
    if ($('of').value) now.set('of', $('of').value);
    FILTERS.forEach(id => {
      const v = $(id).value;
      if ($('of').value && v && !(id === 'sort' && v === 'close')) now.set(id, v);
    });
    return now.size ? '?' + now : location.pathname;
  }

  function go(url) {
    history.pushState(null, '', url);
    open();
  }

  function start([ideas, catalog]) {
    data = ideas;
    guides = catalog.guides;
    titles = new Map();
    catalog.rows.forEach(values => {
      const row = Object.fromEntries(catalog.cols.map((c, i) => [c, values[i]]));
      const grades = ideas.grades[row.id];
      if (grades === undefined) return; // not reviewed, or kept to its own guide
      if (!titles.has(row.id)) {
        titles.set(row.id, {
          ...row,
          grades,
          places: [],
          when: yearOf(row.year),
          age: BANDS.indexOf(row.band || '18+'), // no age established: left out of the younger filters
          words: plain(row.title + ' ' + row.author),
        });
      }
      titles.get(row.id).places.push({ guide: row.guide, url: row.url });
    });
    // Each guide counts readers in its own way, so a title's place among its guide's titles is what compares fairly.
    Object.keys(guides).forEach(key => {
      const own = [...titles.values()]
        .filter(t => t.guide === key)
        .sort((a, b) => a.popularity - b.popularity);
      own.forEach((t, i) => (t.read = t.popularity ? i / own.length : 0));
    });

    const families = [
      { ...ideas.overall, christian: true, from: 0, to: ideas.christian },
      ...ideas.traditions.map((t, i) => ({ ...t, christian: i < ideas.christian, from: i, to: i + 1 })),
    ];
    const philosophies = ideas.groups.flatMap(g => g.ideas);
    families.forEach(i => ideologies.set(i.slug, Object.assign(i, { kind: 'family' })));
    philosophies.forEach(i => ideologies.set(i.slug, Object.assign(i, { kind: 'idea' })));
    // The way back, when only one family leads to a philosophy
    philosophies.forEach(i => {
      const from = families.filter(f => f.related === i.slug);
      if (from.length === 1) i.related = from[0].slug;
    });

    const group = (label, items) => el('optgroup', { label }, ...items.map(i => option(i.slug, i.name)));
    $('of').append(
      group(
        'Christian traditions',
        families.filter(i => i.christian)
      ),
      group(
        'Other traditions and outlooks',
        families.filter(i => !i.christian)
      ),
      ...ideas.groups.map(g => group(`Philosophies: ${g.name.toLowerCase()}`, g.ideas))
    );

    const change = () => {
      shown = PAGE;
      history.replaceState(null, '', address());
      list();
    };
    // A new ideology keeps the reader's other choices, except the side or grade, which means something else there
    $('of').addEventListener('change', () => {
      $('show').value = '';
      go(address());
    });
    FILTERS.forEach(id => $(id).addEventListener(id === 'find' ? 'input' : 'change', change));
    $('filters').addEventListener('submit', event => event.preventDefault());
    $('more').addEventListener('click', () => {
      const next = shown;
      shown += PAGE;
      list();
      $('titles').children[next].querySelector('a').focus({ preventScroll: true });
    });
    document.addEventListener('click', event => {
      const a = event.target.closest('#directory a, #related a');
      if (!a || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(a.href);
      window.scrollTo(0, 0);
      $('heading').focus({ preventScroll: true });
    });
    window.addEventListener('popstate', open);
    open();
  }

  const load = file => fetch(file).then(r => (r.ok ? r.json() : Promise.reject(new Error(r.status))));
  Promise.all([load('ideas.json'), load('../catalog.json')])
    .then(start)
    .catch(error => {
      console.error(error);
      $('status').textContent = 'The titles could not load. Reload the page to try again.';
    });
})();
