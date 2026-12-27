// The worldview map: one scatter plot per guide, drawn from map.json (scripts/map_build.py).
(function () {
  'use strict';
  const GRADES = ['F', 'D', 'C', 'B', 'A', 'S'];
  const BANDS = ['7+', '10+', '13+', '16+', '18+'];
  const LEANINGS = {
    cultural: { low: 'Traditional', high: 'Progressive' },
    community: { low: 'Individual first', high: 'Community first' },
  };
  const NO_SIDE = 5;
  const OVERALL = 'Christian overall';
  const PAD = { top: 14, right: 12, bottom: 44, left: 30 };
  const PAGE = 50;
  const REACH = 24; // how near a pointer must be to a dot, in pixels
  const $ = id => document.getElementById(id);
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const share = (list, test) => Math.round((100 * list.filter(test).length) / list.length) + '%';

  let data, titles, colors;
  let shown = PAGE;
  const panels = [];

  // Builds an element; text always goes in as text, never as HTML.
  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  // The same small nudge every time for the same title, from -1 to 1.
  function nudge(id, salt) {
    let h = salt;
    for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h >>> 15;
    return ((h >>> 0) % 2001) / 1000 - 1;
  }

  const letter = score => GRADES[Math.round(score)];
  const byline = t => [t.author, t.band ? 'Ages ' + t.band : 'Age not established'].filter(Boolean).join(' · ');

  // A title's score for the chosen tradition, 0 (F) to 5 (S), or null if it has no grade.
  function score(t) {
    const pick = $('tradition').value;
    const letters = pick === OVERALL ? t.grades.slice(0, data.christian) : t.grades[data.traditions.indexOf(pick)];
    const values = [...letters].map(g => GRADES.indexOf(g)).filter(v => v >= 0);
    return values.length ? mean(values) : null;
  }

  function current() {
    const top = BANDS.indexOf($('age').value);
    const leaning = $('leaning').value;
    const philosophy = $('philosophy').value;
    const whole = $('tradition').value !== OVERALL; // single grades are whole letters, so they need a wider nudge
    titles.forEach(t => {
      t.y = score(t);
      t.x = t[leaning];
      t.on = t.y !== null && BANDS.indexOf(t.band || '18+') <= top;
      t.lit = philosophy === '' || t.upholds.includes(+philosophy);
      t.dx = t.x + 0.4 * nudge(t.id, 7);
      t.dy = t.y + (whole ? 0.36 : 0.14) * nudge(t.id, 99);
    });
    return titles.filter(t => t.on);
  }

  function draw(panel) {
    const { canvas, list } = panel;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const g = canvas.getContext('2d');
    g.scale(ratio, ratio);
    const px = v => PAD.left + (v / 10) * (w - PAD.left - PAD.right);
    const py = v => PAD.top + ((5.4 - v) / 5.8) * (h - PAD.top - PAD.bottom);
    const line = (x1, y1, x2, y2, color, width) => {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    };
    const dot = (x, y, r, color) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, r, 0, 2 * Math.PI);
      g.fill();
    };

    g.font = '500 14px Karla, sans-serif';
    g.textBaseline = 'middle';
    GRADES.forEach((name, i) => {
      line(PAD.left, py(i), w - PAD.right, py(i), colors.grid, 1);
      g.fillStyle = colors.muted;
      g.textAlign = 'center';
      g.fillText(name, PAD.left / 2, py(i));
    });
    const base = h - PAD.bottom;
    line(px(NO_SIDE), PAD.top, px(NO_SIDE), base, colors.line, 1);
    const { low, high } = LEANINGS[$('leaning').value];
    [['left', PAD.left, low], ['center', px(NO_SIDE), 'No side'], ['right', w - PAD.right, high]].forEach(
      ([align, x, text]) => {
        g.textAlign = align;
        g.fillText(text, x, h - PAD.bottom / 2);
      }
    );

    const crowded = list.length > 1000;
    const size = crowded ? 2.5 : 4;
    list.forEach(t => {
      t.px = px(t.dx);
      t.py = py(t.dy);
    });
    g.globalAlpha = 0.5;
    list.filter(t => !t.lit).forEach(t => dot(t.px, t.py, size, colors.quiet));
    g.globalAlpha = crowded ? 0.4 : 0.6;
    const lit = list.filter(t => t.lit);
    lit.forEach(t => dot(t.px, t.py, size, colors.dot));
    g.globalAlpha = 1;

    if (lit.length) {
      // The average, as a plus sign
      const x = px(mean(lit.map(t => t.x)));
      const y = py(mean(lit.map(t => t.y)));
      [[colors.paper, 8, 13], [colors.ink, 3, 11]].forEach(([color, width, arm]) => {
        line(x - arm, y, x + arm, y, color, width);
        line(x, y - arm, x, y + arm, color, width);
      });
    }
    const t = panel.chosen;
    if (t && t.on) {
      dot(t.px, t.py, 9, colors.paper);
      dot(t.px, t.py, 7, colors.ink);
    }
  }

  function describe(panel) {
    const t = panel.chosen;
    if (!t || !t.on) {
      panel.picked.replaceChildren('Tap or point at a dot to see its title.');
      return;
    }
    const { low, high } = LEANINGS[$('leaning').value];
    const side = t.x === NO_SIDE ? 'takes no side' : 'leans ' + (t.x < NO_SIDE ? low : high).toLowerCase();
    panel.picked.replaceChildren(
      el('a', { href: t.url }, t.title),
      el('span', { className: 'by' }, byline(t)),
      `${letter(t.y)} for ${$('tradition').value}, ${side} (${t.x} of 10)`
    );
  }

  function choose(panel, t) {
    if (panel.chosen === t) return;
    panel.chosen = t;
    draw(panel);
    describe(panel);
  }

  function nearest(panel, event) {
    const box = panel.canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let best = null;
    let reach = REACH;
    panel.list.forEach(t => {
      const d = Math.hypot(t.px - x, t.py - y) + (t.lit ? 0 : REACH / 2); // picked-out titles win a close call
      if (d < reach) [best, reach] = [t, d];
    });
    return best;
  }

  function makePanel(guide) {
    const canvas = el('canvas', {});
    canvas.setAttribute('role', 'img');
    const summary = el('p', {});
    const picked = el('p', { className: 'picked' });
    const panel = { guide, canvas, summary, picked, list: [], chosen: null };
    const point = event => {
      const t = nearest(panel, event);
      if (t) choose(panel, t);
    };
    canvas.addEventListener('pointermove', event => event.pointerType === 'mouse' && point(event));
    canvas.addEventListener('click', point);
    $('maps').append(
      el('figure', { className: 'map' }, el('figcaption', {}, el('h2', {}, guide.name), summary), canvas, picked)
    );
    return panel;
  }

  function compare() {
    const { low, high } = LEANINGS[$('leaning').value];
    $('low-head').textContent = low;
    $('high-head').textContent = high;
    $('compare-note').textContent = `Grades are for ${$('tradition').value}.`;
    $('compare-rows').replaceChildren(
      ...panels
        .filter(p => p.list.length)
        .map(({ guide, list }) => {
          const middle = mean(list.map(t => t.x));
          const spread = Math.sqrt(mean(list.map(t => (t.x - middle) ** 2)));
          const cells = [
            list.length.toLocaleString(),
            letter(mean(list.map(t => t.y))),
            share(list, t => Math.round(t.y) >= 4),
            share(list, t => Math.round(t.y) <= 1),
            share(list, t => t.x < NO_SIDE),
            share(list, t => t.x === NO_SIDE),
            share(list, t => t.x > NO_SIDE),
            spread.toFixed(1),
          ];
          return el('tr', {}, el('th', { scope: 'row' }, guide.name), ...cells.map(c => el('td', {}, c)));
        })
    );
  }

  function uphold() {
    const active = panels.filter(p => p.list.length);
    const portion = (p, i) => p.list.filter(t => t.upholds.includes(i)).length / p.list.length;
    const rows = data.philosophies
      .map((name, i) => ({ name, i, parts: active.map(p => portion(p, i)) }))
      .sort((a, b) => Math.max(...b.parts) - Math.max(...a.parts))
      .slice(0, 12);
    $('uphold-head').replaceChildren(
      ...['Philosophy', ...active.map(p => p.guide.name)].map(n => el('th', { scope: 'col' }, n))
    );
    $('uphold-rows').replaceChildren(
      ...rows.map(({ name, i, parts }) => {
        const button = el('button', { type: 'button' }, name);
        button.addEventListener('click', () => {
          $('philosophy').value = String(i);
          update();
          $('filters').scrollIntoView();
          $('philosophy').focus({ preventScroll: true });
        });
        return el('tr', {}, el('td', {}, button), ...parts.map(v => el('td', {}, Math.round(100 * v) + '%')));
      })
    );
  }

  function listTitles() {
    const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    const words = plain($('find').value).split(/\s+/).filter(Boolean);
    const found = panels
      .flatMap(p => p.list)
      .filter(t => t.lit && words.every(w => plain(t.title + ' ' + t.author).includes(w)))
      .sort((a, b) => b.y - a.y || a.title.localeCompare(b.title));
    $('list-status').textContent = `${found.length.toLocaleString()} ${found.length === 1 ? 'title' : 'titles'}, best fit first`;
    $('list-rows').replaceChildren(
      ...found.slice(0, shown).map(t =>
        el(
          'tr',
          {},
          el('td', {}, el('a', { href: t.url }, t.title), el('span', { className: 'by' }, byline(t))),
          el('td', {}, t.guide),
          el('td', {}, letter(t.y)),
          el('td', {}, String(t.x))
        )
      )
    );
    $('more').hidden = found.length <= shown;
  }

  function update() {
    const list = current();
    const picking = $('philosophy').value !== '';
    panels.forEach(panel => {
      panel.list = list.filter(t => t.guide === panel.guide.name);
      const n = panel.list.length;
      const lit = panel.list.filter(t => t.lit);
      const average = lit.length ? ` Average grade ${letter(mean(lit.map(t => t.y)))}, at the plus sign.` : '';
      panel.summary.textContent =
        (picking ? `${lit.length.toLocaleString()} of ${n.toLocaleString()} titles.` : `${n.toLocaleString()} titles.`) + average;
      panel.canvas.setAttribute('aria-label', `Scatter plot of the ${panel.guide.name}. The same numbers are in the tables below.`);
      draw(panel);
      describe(panel);
    });
    $('status').textContent = `${list.length.toLocaleString()} titles, S fits best and F fits least.`;
    shown = PAGE;
    compare();
    uphold();
    listTitles();
  }

  function start(d) {
    data = d;
    colors = Object.fromEntries(['grid', 'line', 'muted', 'dot', 'quiet', 'paper', 'ink'].map(n => [n, css('--' + n)]));
    titles = d.guides.flatMap(g =>
      g.rows.map(row => ({
        ...Object.fromEntries(d.cols.map((c, i) => [c, row[i]])),
        guide: g.name,
        url: `${g.url}#s-${row[0]}`,
      }))
    );
    const option = name => el('option', { value: name }, name);
    const group = (label, names) => el('optgroup', { label }, ...names.map(option));
    $('tradition').append(
      option(OVERALL),
      group('Christian traditions', d.traditions.slice(0, d.christian)),
      group('Other traditions and outlooks', d.traditions.slice(d.christian))
    );
    $('philosophy').append(
      ...d.philosophies
        .map((name, i) => el('option', { value: String(i) }, name))
        .sort((a, b) => a.text.localeCompare(b.text))
    );
    panels.push(...d.guides.map(makePanel));
    ['compare', 'uphold', 'list'].forEach(id => ($(id).hidden = false));
    update();
    ['tradition', 'leaning', 'philosophy', 'age'].forEach(id => $(id).addEventListener('change', update));
    $('filters').addEventListener('submit', event => event.preventDefault());
    $('find').addEventListener('input', () => {
      shown = PAGE;
      listTitles();
    });
    $('more').addEventListener('click', () => {
      shown += PAGE;
      listTitles();
    });
    window.addEventListener('resize', () => panels.forEach(draw));
    if (document.fonts) document.fonts.ready.then(() => panels.forEach(draw));
  }

  fetch('map.json')
    .then(r => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
    .then(start)
    .catch(() => {
      $('status').textContent = 'The maps could not load. Reload the page to try again.';
    });
})();
