// The Movies page: draws the picked genre's file (made by scripts/movies_build.py). The address says which: #romantic-comedies.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);

  const GENRES = [
    'romantic-comedies',
    'family-and-animation',
    'comedy',
    'drama',
    'romance',
    'action-and-adventure',
    'science-fiction-and-fantasy',
    'horror',
    'thriller-and-crime',
    'westerns-and-war',
  ];
  const SORTS = [
    ['Most tickets sold', (a, b) => a.rank - b.rank],
    ['Critics liked it most', (a, b) => (b.critics ?? -1) - (a.critics ?? -1)],
    ['Critics liked it least', (a, b) => (a.critics ?? 101) - (b.critics ?? 101)],
    ['Opening crowd liked it most', (a, b) => crowdRank(a) - crowdRank(b)],
    ['Newest', (a, b) => b.year - a.year],
    ['Oldest', (a, b) => a.year - b.year],
  ];
  const GRADES = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C'];

  let genre; // one genre's file: its films, and the eras, measures and filters that fit it
  let films = [];

  // Whether a film meets a test such as {"end": ["married"]}. scripts/movies_build.py has the same rule.
  function fits(film, test) {
    return Object.entries(test).every(([field, wanted]) => wanted.includes(film[field]));
  }

  function crowdRank(film) {
    return film.cinemascore ? GRADES.indexOf(film.cinemascore) : GRADES.length;
  }

  function make(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function options(id, names) {
    $(id).replaceChildren(...names.map((name, i) => new Option(name, i)));
  }

  function inEra(film, [, from, to]) {
    return film.year >= from && film.year <= to;
  }

  function drawEras() {
    const groups = genre.eras.map(era => films.filter(film => inEra(film, era)));
    $('eras').replaceChildren(
      ...genre.measures.map(([name, test]) => {
        const box = make('div', undefined, 'measure');
        const list = make('dl');
        groups.forEach((group, i) => {
          const hits = group.filter(film => fits(film, test)).length;
          const share = group.length ? Math.round((100 * hits) / group.length) : 0;
          const row = make('dd');
          const track = make('span', undefined, 'track');
          const bar = make('i');
          bar.style.width = share + '%';
          track.append(bar);
          row.title = `${hits} of ${group.length} films`;
          row.append(track, make('output', share + '%'));
          list.append(make('dt', genre.eras[i][0]), row);
        });
        box.append(make('h3', name), list);
        return box;
      })
    );
  }

  function facts(film) {
    const money = n => (n >= 100 ? Math.round(n) : Number(n.toFixed(1)));
    const rows = [
      ['Tickets', `${film.tickets} million`],
      ['US and Canada', film.gross && `$${money(film.gross)} million`],
      ['Worldwide', film.world && `$${money(film.world)} million`],
      ['Critics', film.critics !== undefined && `${film.critics}%`],
      ['Opening crowd', film.cinemascore && film.cinemascore.replace('-', ' minus').replace('+', ' plus')],
      ['Who came', film.crowd],
      ['Oscars won', film.oscars],
      ...genre.facts.map(([label, field]) => [label, genre.answers[field]?.[film[field]] ?? film[field]]),
      ['Draw', film.hooks.join(', ')],
    ];
    const list = make('dl', undefined, 'facts');
    for (const [label, value] of rows) if (value) list.append(make('dt', label), make('dd', value));
    return list;
  }

  function labelled(label, text) {
    const p = make('p');
    p.append(make('strong', label + ' '), text);
    return p;
  }

  function card(film) {
    const li = make('li');
    const body = make('div');
    const title = make('h3', film.title + ' ');
    title.append(make('span', String(film.year)));
    const source = make('p');
    const link = make('a', 'Plot and scores: Wikipedia');
    link.href = film.source;
    source.append(link);
    body.append(
      title,
      make('p', film.about),
      labelled('What it rewards:', film.rewards),
      labelled('Who pays:', film.pays),
      source
    );
    const rank = make('div', String(film.rank), 'rank');
    rank.title = 'Rank by tickets sold';
    li.append(rank, body, facts(film));
    return li;
  }

  function draw() {
    const era = genre.eras[$('era').value - 1];
    const hook = $('hook').selectedIndex > 0 && $('hook').selectedOptions[0].text;
    const story = genre.stories[$('story').value - 1]?.[1] ?? {};
    const words = $('find').value.trim().toLowerCase();
    const shown = films
      .filter(f => (!era || inEra(f, era)) && (!hook || f.hooks.includes(hook)) && fits(f, story))
      .filter(f => f.title.toLowerCase().includes(words))
      .sort(SORTS[$('sort').value][1]);
    $('films').replaceChildren(...shown.map(card));
    $('status').textContent = shown.length
      ? `${shown.length} of ${films.length} films`
      : 'No film fits all of that. Try fewer filters.';
  }

  function start(data) {
    genre = data;
    films = data.films;
    options('era', ['Any time', ...data.eras.map(e => e[0])]);
    options('hook', ['Anything', ...[...new Set(films.flatMap(f => f.hooks))].sort()]);
    options('story', ['Anything', ...data.stories.map(s => s[0])]);
    $('find').value = '';
    $('findings').replaceChildren(
      ...data.findings.map(([head, text]) => {
        const box = make('div');
        box.append(make('h2', head), make('p', text));
        return box;
      })
    );
    drawEras();
    draw();
  }

  function pick() {
    const asked = location.hash.slice(1);
    const slug = GENRES.includes(asked) ? asked : GENRES[0];
    for (const link of document.querySelectorAll('#genres a')) {
      if (link.hash === '#' + slug) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const part of document.querySelectorAll('[data-genre]')) part.hidden = part.dataset.genre !== slug;
    fetch(slug + '.json')
      .then(response => (response.ok ? response.json() : Promise.reject(response.status)))
      .then(data => {
        const now = document.querySelector('#genres a[aria-current]').hash.slice(1);
        if (now === slug) start(data); // a slow file must not replace a genre picked after it
      })
      .catch(() => {
        $('status').textContent = "The films didn't load. Try refreshing the page.";
      });
  }

  options(
    'sort',
    SORTS.map(s => s[0])
  );
  $('filters').addEventListener('input', () => genre && draw());
  $('filters').addEventListener('submit', event => event.preventDefault());
  addEventListener('hashchange', pick);
  pick();
})();
