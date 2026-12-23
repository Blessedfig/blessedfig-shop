// The top 100 movie pages: draws one type's films.json (made by scripts/movies_build.py) on its page.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);

  const ERAS = [
    ['Before 1970', 0, 1969],
    ['1970s and 80s', 1970, 1989],
    ['1990s', 1990, 1999],
    ['2000 on', 2000, 9999],
  ];
  const MEASURES = [
    ['The couple ends up married', f => f.end === 'married'],
    ['They sleep together before marriage', f => f.sex],
    ['One of them hides something big', f => f.lie],
    ['Someone is unfaithful', f => f.cheat],
    ['A wrong is let off', f => f.amends === 'let off'],
  ];
  const SORTS = [
    ['Most tickets sold', (a, b) => a.rank - b.rank],
    ['Critics liked it most', (a, b) => (b.critics ?? -1) - (a.critics ?? -1)],
    ['Critics liked it least', (a, b) => (a.critics ?? 101) - (b.critics ?? 101)],
    ['Opening crowd liked it most', (a, b) => crowdRank(a) - crowdRank(b)],
    ['Newest', (a, b) => b.year - a.year],
    ['Oldest', (a, b) => a.year - b.year],
  ];
  const STORIES = [
    ['Anything', () => true],
    ['One of them lies and still gets the love', f => f.lie && f.end !== 'apart'],
    ['A wrong is owned up to', f => f.amends === 'owned'],
    ['A wrong is let off', f => f.amends === 'let off'],
    ['A wrong costs them the love', f => f.amends === 'paid'],
    ['Someone is unfaithful', f => f.cheat],
    ['One of them is already taken', f => f.taken],
    ['They wait for marriage, or the film never says', f => !f.sex],
    ['He changes most', f => f.changes === 'him'],
    ['She changes most', f => f.changes === 'her'],
    ['One is much richer', f => f.richer !== 'even'],
    ['They end up apart', f => f.end === 'apart'],
  ];
  const GRADES = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C'];
  const ENDS = { married: 'Married', engaged: 'Engaged', together: 'Together', apart: 'Apart' };
  const AMENDS = {
    owned: 'Owned up to, or paid for',
    'let off': 'Let off',
    paid: 'Costs them the love',
    none: 'None to speak of',
  };
  const CHANGES = { him: 'He does', her: 'She does', both: 'Both', neither: 'Neither' };

  let films = [];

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
    const groups = ERAS.map(era => films.filter(film => inEra(film, era)));
    $('eras').replaceChildren(
      ...MEASURES.map(([name, test]) => {
        const box = make('div', undefined, 'measure');
        const list = make('dl');
        groups.forEach((group, i) => {
          const hits = group.filter(test).length;
          const share = group.length ? Math.round((100 * hits) / group.length) : 0;
          const row = make('dd');
          const track = make('span', undefined, 'track');
          const bar = make('i');
          bar.style.width = share + '%';
          track.append(bar);
          row.title = `${hits} of ${group.length} films`;
          row.append(track, make('output', share + '%'));
          list.append(make('dt', ERAS[i][0]), row);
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
      ['US and Canada', `$${money(film.gross)} million`],
      ['Worldwide', film.world && `$${money(film.world)} million`],
      ['Critics', film.critics !== undefined && `${film.critics}%`],
      ['Opening crowd', film.cinemascore && film.cinemascore.replace('-', ' minus').replace('+', ' plus')],
      ['Who came', film.crowd],
      ['Oscars won', film.oscars],
      ['Ending', ENDS[film.end]],
      ['Their worst wrong', AMENDS[film.amends]],
      ['Who changes', CHANGES[film.changes]],
      ['Love over', film.over],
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
    const era = ERAS[$('era').value - 1];
    const hook = $('hook').selectedIndex > 0 && $('hook').selectedOptions[0].text;
    const story = STORIES[$('story').value][1];
    const words = $('find').value.trim().toLowerCase();
    const shown = films
      .filter(f => (!era || inEra(f, era)) && (!hook || f.hooks.includes(hook)) && story(f))
      .filter(f => f.title.toLowerCase().includes(words))
      .sort(SORTS[$('sort').value][1]);
    $('films').replaceChildren(...shown.map(card));
    $('status').textContent = shown.length
      ? `${shown.length} of ${films.length} films`
      : 'No film fits all of that. Try fewer filters.';
  }

  function start(data) {
    films = data.films;
    const hooks = [...new Set(films.flatMap(f => f.hooks))].sort();
    options(
      'sort',
      SORTS.map(s => s[0])
    );
    options('era', ['Any time', ...ERAS.map(e => e[0])]);
    options('hook', ['Anything', ...hooks]);
    options(
      'story',
      STORIES.map(s => s[0])
    );
    $('findings').replaceChildren(
      ...data.findings.map(([head, text]) => {
        const box = make('div');
        box.append(make('h2', head), make('p', text));
        return box;
      })
    );
    drawEras();
    draw();
    $('filters').addEventListener('input', draw);
    $('filters').addEventListener('submit', event => event.preventDefault());
  }

  fetch('films.json')
    .then(response => (response.ok ? response.json() : Promise.reject(response.status)))
    .then(start)
    .catch(() => {
      $('status').textContent = "The films didn't load. Try refreshing the page.";
    });
})();
