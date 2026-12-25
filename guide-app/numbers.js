// "By the numbers": comparisons across the whole guide. Shared by every guide.
// Uses the page's own globals: D, state, save, render, esc, fitFor, provisional, GRADES, GROUPS, LABEL, gradeTile, ageBand, BANDS, HOPE, hopeName.
(function () {
  const PTS = { S: 5, A: 4, B: 3, C: 2, D: 1, F: 0 };
  const toG = v => GRADES[5 - Math.round(v)] || '–';
  const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
  const link = s =>
    `<a href="#${s.entry?.slug ? 'e-' + esc(s.entry.slug) : 's-' + esc(s.id)}">${esc(s.title || s.romaji)}</a>`;
  const by = s => (s.native && s.native !== 'None' ? ` <span class="nb-by">${esc(s.native)}</span>` : '');
  const bar = (v, max, cls = '') =>
    `<span class="nb-bar ${cls}"><i style="width:${max ? Math.max(2, Math.round((100 * v) / max)) : 0}%"></i></span>`;
  const gcls = g => ({ S: 'good', A: 'good', B: 'mid', C: 'mid', D: 'bad', F: 'bad' })[g] || '';
  const traditions = () => GROUPS.flatMap(([, items]) => items);
  // A short concern is shown whole, so that "We have not confirmed this" is never cut off; a long one by its first sentence.
  const mainConcern = t => (String(t).length <= 320 ? String(t) : String(t).split(/(?<=\.)\s/)[0]);
  // Every tradition's own grade for one title (direct frames only, no averaging across a family of traditions)
  function frameGrades(e) {
    const out = {};
    (e.frames || []).forEach(f => {
      const r = provisional(f, e.overall);
      if (r && r.g) out[f.frame] = r.g;
    });
    return out;
  }
  let CACHE = null;
  function base() {
    // Rebuilt when the full catalog replaces the first-load copy (a new ALL), not only when the count changes.
    if (CACHE && CACHE.all === ALL && CACHE.n === D.series.length) return CACHE;
    const list = D.series.filter(s => s.entry && (s.entry.frames || []).length);
    list.forEach(s => {
      s._fg = frameGrades(s.entry);
    });
    CACHE = { all: ALL, n: D.series.length, list };
    return CACHE;
  }
  const NUMSORT = [
    ['worst', 'Worst first (F to S)'],
    ['best', 'Best first (S to F)'],
  ].map(([k, l]) => [k, l]);
  window.viewNumbers = function () {
    const p = state.profile,
      { list } = base();
    const n = +(state.numN || 25),
      dir = state.numDir || 'worst';
    const graded = p ? list.map(s => ({ s, f: fitFor(s.entry, p) })).filter(x => x.f) : [];
    const counts = Object.fromEntries(GRADES.map(g => [g, 0]));
    graded.forEach(x => counts[x.f.g]++);
    const cmax = Math.max(1, ...Object.values(counts));
    const pop = (a, b) => (+b.s.popularity || 0) - (+a.s.popularity || 0);
    const ranked = [...graded].sort(
      (a, b) => (dir === 'worst' ? PTS[a.f.g] - PTS[b.f.g] : PTS[b.f.g] - PTS[a.f.g]) || pop(a, b)
    );
    const sec = [];
    sec.push(`<div class="stack" style="gap:8px"><h1>By the numbers</h1>
      <p class="lede">Every analysed title in this guide, counted and compared. Pick a tradition to see its grade spread and the titles it rates lowest, then see how the traditions compare with each other.</p></div>
      <div class="controls"><div class="ctl-main"><label for="profile5" class="grow">Tradition${profileSelect('profile5', p)}</label>
      <label for="numdir">Order<select id="numdir">${NUMSORT.map(([k, l]) => `<option value="${k}" ${dir === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label for="numn">Show<select id="numn">${[10, 25, 50, 100].map(v => `<option value="${v}" ${n === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div></div>
      <p class="note">${list.length} analysed titles. Grades marked provisional are counted too. Nothing here is a verdict on a book; it is a way to see patterns across the shelf.</p>`);
    if (p) {
      sec.push(`<section class="nb"><h2>Grade spread for ${esc(LABEL(p))}</h2>
        <p class="note">${graded.length} titles graded for this tradition. Average: <strong>${graded.length ? toG(avg(graded.map(x => PTS[x.f.g]))) : '–'}</strong>.</p>
        <table class="nb-t">${GRADES.map(g => `<tr><th>${gradeTile(g, false)}</th><td class="nb-w">${bar(counts[g], cmax, gcls(g))}</td><td class="nb-n">${counts[g]} <span class="nb-p">${pct(counts[g], graded.length)}%</span></td></tr>`).join('')}</table></section>`);
      sec.push(`<section class="nb"><h2>${dir === 'worst' ? 'Lowest' : 'Highest'} rated for ${esc(LABEL(p))}</h2>
        <p class="note">Ties are broken by how widely read the title is, so the books people are most likely to meet come first.</p>
        <ol class="nb-list">${ranked
          .slice(0, n)
          .map(
            x =>
              `<li>${gradeTile(x.f.g, x.f.prov)}<span>${link(x.s)}${by(x.s)}${x.f.f?.concerns && dir === 'worst' ? `<span class="nb-why">${esc(mainConcern(x.f.f.concerns))}</span>` : ''}</span></li>`
          )
          .join('')}</ol></section>`);
    } else
      sec.push(
        `<p class="empty">Choose a tradition above to see its grade spread and its lowest-rated titles.</p>`
      );

    // Traditions compared
    const rows = traditions()
      .map(t => {
        const gs = list
          .map(s => fitFor(s.entry, t))
          .filter(Boolean)
          .map(f => PTS[f.g]);
        return {
          t,
          n: gs.length,
          a: avg(gs),
          hi: gs.filter(v => v >= 4).length,
          lo: gs.filter(v => v <= 1).length,
        };
      })
      .filter(r => r.n >= 5)
      .sort((a, b) => a.a - b.a);
    sec.push(`<section class="nb"><h2>How each tradition grades this shelf</h2>
      <p class="note">Average grade across every title, lowest first. "S or A" and "D or F" are shares of the titles that tradition graded.</p>
      <div class="nb-scroll"><table class="nb-t nb-wide"><thead><tr><th>Tradition</th><th>Average</th><th class="nb-w"></th><th>S or A</th><th>D or F</th><th>Graded</th></tr></thead><tbody>
      ${rows.map(r => `<tr${r.t === p ? ' class="nb-me"' : ''}><td>${esc(LABEL(r.t))}</td><td>${gradeTile(toG(r.a), false)}</td><td class="nb-w">${bar(r.a, 5, gcls(toG(r.a)))}</td><td>${pct(r.hi, r.n)}%</td><td>${pct(r.lo, r.n)}%</td><td>${r.n}</td></tr>`).join('')}</tbody></table></div></section>`);

    // Divisive and common ground
    const spread = list
      .map(s => {
        const v = Object.entries(s._fg).map(([t, g]) => [t, PTS[g]]);
        if (v.length < 4) return null;
        const xs = v.map(x => x[1]),
          m = avg(xs),
          sd = Math.sqrt(avg(xs.map(x => (x - m) ** 2)));
        const lo = v.reduce((a, b) => (b[1] < a[1] ? b : a)),
          hi = v.reduce((a, b) => (b[1] > a[1] ? b : a));
        return { s, m, sd, lo, hi, n: v.length };
      })
      .filter(Boolean);
    const div = [...spread].sort((a, b) => b.sd - a.sd || b.m - a.m).slice(0, 15);
    const agree = [...spread]
      .filter(x => x.hi[1] - x.lo[1] <= 1)
      .sort((a, b) => b.m - a.m || (+b.s.popularity || 0) - (+a.s.popularity || 0))
      .slice(0, 15);
    const pair = x =>
      `<span class="nb-pair">${gradeTile(GRADES[5 - x.hi[1]], false)} ${esc(LABEL(x.hi[0]))} <span aria-hidden="true">vs</span> ${gradeTile(GRADES[5 - x.lo[1]], false)} ${esc(LABEL(x.lo[0]))}</span>`;
    sec.push(`<section class="nb"><h2>Most divisive titles</h2>
      <p class="note">The titles where the traditions disagree most (largest spread of grades). Each shows the tradition that rates it highest and the one that rates it lowest.</p>
      <ol class="nb-list">${div.map(x => `<li><span>${link(x.s)}${by(x.s)}${pair(x)}</span></li>`).join('')}</ol></section>`);
    sec.push(`<section class="nb"><h2>Common ground</h2>
      <p class="note">Titles every tradition grades within one step of each other, best average first.</p>
      <ol class="nb-list">${agree.length ? agree.map(x => `<li>${gradeTile(toG(x.m), false)}<span>${link(x.s)}${by(x.s)} <span class="nb-by">${x.n} traditions agree</span></span></li>`).join('') : '<li>No title has every tradition within one step yet.</li>'}</ol></section>`);

    if (p) {
      // Nearest and farthest traditions to yours
      const mine = new Map(
        list
          .map(s => [s, fitFor(s.entry, p)])
          .filter(x => x[1])
          .map(([s, f]) => [s, PTS[f.g]])
      );
      const near = traditions()
        .filter(t => t !== p)
        .map(t => {
          const d = [];
          mine.forEach((v, s) => {
            const f = fitFor(s.entry, t);
            if (f) d.push(Math.abs(v - PTS[f.g]));
          });
          return { t, n: d.length, d: avg(d), same: d.filter(x => x === 0).length };
        })
        .filter(x => x.n >= 10)
        .sort((a, b) => a.d - b.d);
      const li = x =>
        `<li><span>${esc(LABEL(x.t))} <span class="nb-by">same grade on ${pct(x.same, x.n)}% of ${x.n} titles, about ${x.d.toFixed(1)} steps apart on average</span></span></li>`;
      if (near.length)
        sec.push(`<section class="nb"><h2>Traditions closest to and farthest from ${esc(LABEL(p))}</h2>
        <p class="note">Compares grades title by title. A step is one grade (A to B).</p>
        <div class="nb-two"><div><h3>Closest</h3><ol class="nb-list">${near.slice(0, 6).map(li).join('')}</ol></div><div><h3>Farthest</h3><ol class="nb-list">${near.slice(-6).reverse().map(li).join('')}</ol></div></div></section>`);

      // Maturity vs grade
      const bands = BANDS.map(b => {
        const g = graded.filter(x => shownAge(x.s) === b).map(x => PTS[x.f.g]);
        return { b, n: g.length, a: avg(g) };
      }).filter(x => x.n);
      if (bands.length)
        sec.push(`<section class="nb"><h2>Mature content and grade</h2>
        <p class="note">Average grade for ${esc(LABEL(p))} at each suggested age band. Shows whether this tradition's concerns track mature content or something else.</p>
        <table class="nb-t">${bands.map(x => `<tr><th>${esc(x.b)}</th><td>${gradeTile(toG(x.a), false)}</td><td class="nb-w">${bar(x.a, 5, gcls(toG(x.a)))}</td><td class="nb-n">${x.n} titles</td></tr>`).join('')}</table></section>`);
    }

    // Philosophies
    const lens = {};
    list.forEach(s =>
      (s.entry.lenses || []).forEach(l => {
        if (!l || l.stance !== 'Affirmed' || (+l.strength || 0) < 5) return;
        const k = l.lens;
        (lens[k] = lens[k] || { n: 0, g: [] }).n++;
        if (p) {
          const f = fitFor(s.entry, p);
          if (f) lens[k].g.push(PTS[f.g]);
        }
      })
    );
    const lrows = Object.entries(lens)
        .sort((a, b) => b[1].n - a[1].n)
        .slice(0, 15),
      lmax = Math.max(1, ...lrows.map(x => x[1].n));
    if (lrows.length)
      sec.push(`<section class="nb"><h2>Philosophies the shelf affirms</h2>
      <p class="note">How many titles clearly affirm each philosophy or worldview (strength 5 of 10 or more)${p ? `, and how ${esc(LABEL(p))} grades those titles on average` : ''}.</p>
      <table class="nb-t nb-wide">${lrows.map(([k, v]) => `<tr><th class="nb-l"><a href="#ideas" data-idea="${esc(k)}">${esc(k)}</a></th><td class="nb-w">${bar(v.n, lmax)}</td><td class="nb-n">${v.n} <span class="nb-p">${pct(v.n, list.length)}%</span></td>${p ? `<td>${v.g.length ? gradeTile(toG(avg(v.g)), false) : ''}</td>` : ''}</tr>`).join('')}</table></section>`);

    // Hope
    const hope = {};
    list.forEach(s => {
      if (!s.hope || !HOPE[s.hope]) return;
      (hope[s.hope] = hope[s.hope] || { n: 0, g: [] }).n++;
      if (p) {
        const f = fitFor(s.entry, p);
        if (f) hope[s.hope].g.push(PTS[f.g]);
      }
    });
    const hrows = Object.entries(hope).sort((a, b) => b[1].n - a[1].n),
      hmax = Math.max(1, ...hrows.map(x => x[1].n));
    if (hrows.length)
      sec.push(`<section class="nb"><h2>Where the stories find hope</h2>
      <p class="note">What each title's hope rests on${p ? `, with ${esc(LABEL(p))}'s average grade for that group` : ''}.</p>
      <table class="nb-t nb-wide">${hrows.map(([k, v]) => `<tr><th class="nb-l"><a href="#see-hope-${esc(k)}">${esc(hopeName(k))}</a></th><td class="nb-w">${bar(v.n, hmax)}</td><td class="nb-n">${v.n} <span class="nb-p">${pct(v.n, list.length)}%</span></td>${p ? `<td>${v.g.length ? gradeTile(toG(avg(v.g)), false) : ''}</td>` : ''}</tr>`).join('')}</table></section>`);

    // Era
    const yrs = list.map(s => +s.year).filter(Boolean);
    if (p && yrs.length) {
      const span = Math.max(...yrs) - Math.min(...yrs),
        step = span > 300 ? 100 : span > 60 ? 25 : 5;
      const era = {};
      graded.forEach(x => {
        const y = +x.s.year;
        if (!y) return;
        const k = Math.floor(y / step) * step;
        (era[k] = era[k] || []).push(PTS[x.f.g]);
      });
      const erows = Object.entries(era).sort((a, b) => a[0] - b[0]),
        lbl = k => (step === 100 ? (k < 0 ? `${-k} BC` : `${k}s`) : `${k} to ${+k + step - 1}`);
      if (erows.length > 1)
        sec.push(`<section class="nb"><h2>Grade by era</h2>
        <p class="note">Average grade for ${esc(LABEL(p))} by when the title first came out.</p>
        <table class="nb-t">${erows.map(([k, g]) => `<tr><th>${lbl(+k)}</th><td>${gradeTile(toG(avg(g)), false)}</td><td class="nb-w">${bar(avg(g), 5, gcls(toG(avg(g))))}</td><td class="nb-n">${g.length} titles</td></tr>`).join('')}</table></section>`);
    }
    sec.push(
      `<p class="note">Want the raw data? The <a href="/books/">Book Guide</a> has the whole catalog to download as a spreadsheet. <a href="/books/map/">Where the stories stand</a> puts every guide on a scatter plot.</p>`
    );
    return `<div class="stack numbers">${sec.join('')}</div>`;
  };
  window.bindNumbers = function () {
    const on = (id, k) => {
      const el = document.getElementById(id);
      if (el)
        el.addEventListener('change', e => {
          state[k] = e.target.value;
          save();
          render();
          document.getElementById(id)?.focus();
        });
    };
    on('profile5', 'profile');
    on('numdir', 'numDir');
    on('numn', 'numN');
    document.querySelectorAll('.numbers a[data-idea]').forEach(a =>
      a.addEventListener('click', () => {
        state.idea = a.dataset.idea;
        save();
      })
    );
  };
  const css = `.numbers .nb{display:flex;flex-direction:column;gap:10px;padding-top:8px;border-top:1px solid var(--rule)}
.numbers h2{margin:0}.numbers h3{margin:0 0 6px;font-size:1rem}
.nb-t{border-collapse:collapse;width:100%;max-width:640px}.nb-t.nb-wide{max-width:none}.nb-t th,.nb-t td{padding:4px 8px 4px 0;text-align:left;vertical-align:middle;font-weight:400}
.nb-t thead th{font-weight:700;font-size:.85rem;color:var(--muted)}.nb-t tr.nb-me td{font-weight:700}
.nb-w{width:45%}.nb-n{white-space:nowrap}.nb-p{color:var(--muted);font-size:.85rem}.nb-l{min-width:10em}
.nb-bar{display:block;height:12px;border-radius:6px;background:var(--tone);overflow:hidden}.nb-bar i{display:block;height:100%;background:var(--accent);border-radius:6px}
.nb-bar.mid i{background:var(--warm)}.nb-bar.bad i{background:var(--fig)}
.nb-list{margin:0;padding-left:1.6em;display:flex;flex-direction:column;gap:8px}.nb-list li>span{display:inline-flex;flex-direction:column;gap:2px;vertical-align:middle;margin-left:6px}
.nb-list li>.grade:first-child{vertical-align:middle}.nb-by{color:var(--muted);font-size:.88rem}.nb-why{color:var(--muted);font-size:.88rem;max-width:60ch}
.nb-pair{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:.88rem;color:var(--muted)}.nb-pair .grade{transform:scale(.8)}
.nb-t thead th{white-space:nowrap}@media (max-width:640px){.nb-wide .nb-w{display:none}.nb-w{width:35%}}
.nb-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}.nb-scroll{overflow-x:auto}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
