// Book jar graphic: a hand-drawn jar that holds one little book for every $10 (o.unit) still in the jar.
// jarSVG({inn, out, books, goal, unit, theme, bare}) (bare: no title/footer, for pages that already have them) -> SVG string. Pure, no DOM; works in the app, the website and Node.
// Council (Dec 11 2026, ChatGPT/Gemini/Claude): fixed unit with a key, loose leaning pile (never a grid), no gauges,
// amount left shown once (jar tag), "given so far / next goal" as a caption, arrow to the books that went home.
(function(root){
  const BASE = {line:'#2A1D14', title:'#1F3D2B', accent:'#B5542C', gold:'#D9A441', soft:'#2F5A40', glass:'rgba(232,241,236,.9)', tag:'#F6EBD2', bg:'#F6EBD2', home:'#62206A'};
  const CHALK = {line:'#F4F1E8', title:'#F4F1E8', accent:'#F8C3BC', gold:'#F6D77A', soft:'#CDEBC0', glass:'rgba(255,255,255,.07)', tag:'rgba(0,0,0,.18)', bg:'none', home:'#E2CCF6'};
  const BASE_SPINES = ['#B5542C','#D9A441','#2F5A40','#62206A','#8C3B24','#C98B2B','#3E6E8E','#7A4A20'];
  const CHALK_SPINES = ['#F4A7A0','#F6D77A','#A8DDB5','#C9B6F2','#9FCDEB','#F7C59F','#EDEDE6','#E8A3C8'];
  const money = n => '$' + (Math.round((+n || 0) * 100) / 100).toLocaleString('en-US', {minimumFractionDigits: (n % 1 ? 2 : 0), maximumFractionDigits: 2});
  const nextGoal = n => { const steps = [50, 100, 250, 500, 1000, 2500, 5000]; return steps.find(s => s > n) || Math.ceil(n / 5000 + 1) * 5000; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const f = n => Math.round(n * 10) / 10;
  // seeded random: book k always gets the same size, tilt and color, so the pile never reshuffles as money comes in
  const rnd = seed => { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; };
  // a wobbly hand-drawn rectangle centered on 0,0
  function wobRect(w, h, r){
    const j = () => (r() - .5) * 1.6, x0 = -w/2, y0 = -h, x1 = w/2, y1 = 0;
    return `M${f(x0+2+j())} ${f(y0+j())} Q${f(0+j())} ${f(y0-.8+j())} ${f(x1-2+j())} ${f(y0+j())} Q${f(x1+j())} ${f(y0+2)} ${f(x1+j())} ${f(y0+4+j())} Q${f(x1+.8+j())} ${f(-h/2)} ${f(x1+j())} ${f(y1-2+j())} Q${f(x1-1)} ${f(y1+j())} ${f(x1-3+j())} ${f(y1+j())} Q${f(0+j())} ${f(y1+.8+j())} ${f(x0+3+j())} ${f(y1+j())} Q${f(x0+j())} ${f(y1-1)} ${f(x0+j())} ${f(y1-3+j())} Q${f(x0-.8+j())} ${f(-h/2)} ${f(x0+j())} ${f(y0+3+j())} Q${f(x0+j())} ${f(y0+1)} ${f(x0+2+j())} ${f(y0+j())}Z`;
  }
  function book(cx, by, w, h, rot, col, C, r, flat){
    // spine bands: one or two chalk stripes instead of fake titles
    const bands = flat
      ? `<path d="M${f(-w/2+6)} ${f(-h/2)} L${f(w/2-6)} ${f(-h/2+.6)}" stroke="${C.line}" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>`
      : `<path d="M${f(-w/2+3)} ${f(-h+7)} L${f(w/2-3)} ${f(-h+7.5)}" stroke="${C.line}" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>` + (r() < .55 ? `<path d="M${f(-w/2+3)} ${f(-9)} L${f(w/2-3)} ${f(-8.6)}" stroke="${C.line}" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>` : '');
    return `<g transform="translate(${f(cx)} ${f(by)}) rotate(${f(rot)})"><path d="${wobRect(w, h, r)}" fill="${col}" fill-opacity=".92" stroke="${C.line}" stroke-width="2.2" stroke-linejoin="round"/>${bands}</g>`;
  }
  // lay out up to `cap` books as a loose pile on the jar floor (heightmap, left to right, rows that never line up)
  function pile(n, box, SP, C){
    const r = rnd(1162), cols = new Array(Math.ceil(box.w)).fill(box.floor); let out = '', x = 0, placed = 0;
    for (let k = 0; k < n; k++){
      const flat = k % 7 === 5;
      const w = flat ? 32 + r() * 12 : 15 + r() * 7, h = flat ? 10 + r() * 2 : 30 + r() * 12;
      const tilt = flat ? (r() - .5) * 8 : (r() - .5) * 18, col = SP[Math.floor(r() * SP.length)];
      // drop it where the pile is lowest (like pouring), with a little jitter so nothing lines up
      let best = null;
      for (let cx = 0; cx + w <= box.w; cx += 3){
        const a0 = Math.floor(cx), b0 = Math.min(cols.length - 1, Math.ceil(cx + w));
        let bs = box.floor; for (let c = a0; c <= b0; c++) bs = Math.min(bs, cols[c]);
        const score = bs + r() * 6 - Math.abs(cx + w/2 - box.w/2) * .09;
        if (!best || score > best.score) best = {score, x: cx, base: bs};
      }
      x = best.x; const a = Math.floor(x), b = Math.min(cols.length - 1, Math.ceil(x + w)), base = best.base;
      const top = base - h * Math.cos(tilt * Math.PI / 180);
      if (top < box.ceil) break;
      out += book(box.x + x + w/2, base + 1.5, w, h, tilt, col, C, r, flat);
      for (let c = a; c <= b; c++) cols[c] = top + 1;
      placed++;
    }
    return {svg: out, placed};
  }
  function jarSVG(o){
    o = o || {};
    const chalk = o.theme === 'chalk', C = chalk ? CHALK : BASE, SP = chalk ? CHALK_SPINES : BASE_SPINES;
    const HAND = chalk ? "'Schoolbell', 'Comic Sans MS', cursive" : "Georgia, 'Times New Roman', serif", NOTE = chalk ? "'Patrick Hand', 'Comic Sans MS', cursive" : "Verdana, sans-serif";
    const inn = +o.inn || 0, out = +o.out || 0, left = Math.max(0, inn - out), books = +o.books || 0, unit = +o.unit || 5, CAP = 50;
    const goal = o.goal || nextGoal(inn);
    const W = 600, H = 700;
    const jx = 150, jw = 250, jtop = 205, jbot = 560, cx = jx + jw/2;
    const jarPath = `M${jx+40} ${jtop} C${jx+8} ${jtop+6} ${jx-2} ${jtop+30} ${jx+1} ${jtop+78} L${jx-1} ${jbot-34} C${jx} ${jbot-6} ${jx+14} ${jbot+1} ${jx+38} ${jbot} L${jx+jw-36} ${jbot+1} C${jx+jw-10} ${jbot} ${jx+jw+1} ${jbot-8} ${jx+jw} ${jbot-36} L${jx+jw+1} ${jtop+76} C${jx+jw+2} ${jtop+28} ${jx+jw-8} ${jtop+5} ${jx+jw-40} ${jtop} Z`;
    const nIn = Math.floor(left / unit), nShow = Math.min(nIn, CAP), extra = nIn - nShow;
    const P = pile(nShow, {x: jx + 12, w: jw - 24, floor: jbot - 6, ceil: jtop + 138}, SP, C);
    const wobLine = (x1, y1, x2, y2, col, sw, extra) => `<path d="M${x1} ${y1} Q${f((x1+x2)/2 + 1.5)} ${f((y1+y2)/2 - 1.5)} ${x2} ${y2}" stroke="${col}" stroke-width="${sw}" fill="none" stroke-linecap="round" ${extra || ''}/>`;
    // books that went home: a little leaning stack + a chalk arrow from the jar
    let home = '';
    const hr = rnd(77), shown = Math.min(books, 7), sx = 505, sy = 548;
    for (let k = 0; k < shown; k++) home += book(sx + (hr() - .5) * 8, sy - k * 15, 62 + hr() * 12, 13, (hr() - .5) * 7, SP[(k * 3 + 2) % SP.length], C, hr, true);
    const homeTop = sy - shown * 15 - 6;
    const homeLabel = books
      ? `<text x="${sx}" y="${homeTop - 14}" text-anchor="middle" font-family="${HAND}" font-size="34" fill="${C.home}">${books}</text><text x="${sx}" y="${sy + 30}" text-anchor="middle" font-family="${NOTE}" font-size="18" fill="${C.line}">${books === 1 ? 'book' : 'books'} went home</text><text x="${sx}" y="${sy + 50}" text-anchor="middle" font-family="${NOTE}" font-size="18" fill="${C.line}">with a kid</text>`
      : `<text x="${sx}" y="${sy - 8}" text-anchor="middle" font-family="${NOTE}" font-size="18" fill="${C.line}">the first book</text><text x="${sx}" y="${sy + 14}" text-anchor="middle" font-family="${NOTE}" font-size="18" fill="${C.line}">goes home soon!</text>`;
    const arrowY = books ? homeTop - 60 : sy - 60;
    const arrow = `<path d="M${jx+jw+12} ${arrowY + 40} C${jx+jw+40} ${arrowY - 6} ${sx - 26} ${arrowY - 14} ${sx - 6} ${arrowY + 14}" stroke="${C.accent}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 0"/><path d="M${sx - 16} ${arrowY + 8} L${sx - 5} ${arrowY + 16} L${sx - 2} ${arrowY + 2}" stroke="${C.accent}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    // past a full jar the jar stays full (never empties as money grows) and a chalk note counts the rest
    const badges = extra ? `<text x="${jx - 8}" y="${jtop + 190}" text-anchor="end" font-family="${HAND}" font-size="26" fill="${C.gold}">+${extra}</text><text x="${jx - 8}" y="${jtop + 212}" text-anchor="end" font-family="${NOTE}" font-size="16" fill="${C.line}">more</text><text x="${jx - 8}" y="${jtop + 230}" text-anchor="end" font-family="${NOTE}" font-size="16" fill="${C.line}">${extra === 1 ? 'book' : 'books'}</text>` : '';
    const nums = (x, big, small, col) => `<text x="${x}" y="${H - 22}" text-anchor="middle" font-family="${HAND}" font-size="34" fill="${col}">${esc(big)}</text><text x="${x}" y="${H + 4}" text-anchor="middle" font-family="${NOTE}" font-size="17" fill="${C.line}">${esc(small)}</text>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${o.bare ? 60 : 0} ${W} ${H + (o.bare ? -10 : 50)}" role="img"${chalk ? ' style="filter:url(#chalky)"' : ''} aria-label="Book jar: ${money(left)} in the jar now (one little book for every ${money(unit)}), ${money(inn)} given so far, ${money(out)} spent on books, ${books} books went home with a kid">
${chalk ? '<defs><filter id="chalky"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter></defs>' : `<rect width="${W}" height="${H + 50}" rx="28" fill="${C.bg}"/>`}
${o.bare ? '' : `<text x="${W/2}" y="62" text-anchor="middle" font-family="${HAND}" font-size="46" fill="${C.title}">The Book Jar</text>`}
<text x="${W/2}" y="100" text-anchor="middle" font-family="${NOTE}" font-size="21" fill="${C.line}"><tspan fill="${C.gold}">${esc(money(inn))}</tspan> given so far · next goal <tspan fill="${C.accent}">${esc(money(goal))}</tspan></text>
${wobLine(W/2 - 150, 116, W/2 + 150, 114, C.line, 2, 'opacity=".35"')}
${wobLine(W/2 - 150, 116, f(W/2 - 150 + 300 * Math.min(1, inn / goal)), 115, C.gold, 5)}
<!-- lid -->
<path d="M${jx+28} ${jtop-46} Q${cx} ${jtop-50} ${jx+jw-28} ${jtop-45} Q${jx+jw-22} ${jtop-30} ${jx+jw-27} ${jtop-16} Q${cx} ${jtop-13} ${jx+29} ${jtop-17} Q${jx+23} ${jtop-31} ${jx+28} ${jtop-46}Z" fill="${C.gold}" stroke="${C.line}" stroke-width="3.5" stroke-linejoin="round"/>
${wobLine(jx+44, jtop-38, jx+jw-50, jtop-37, C.line, 2, 'opacity=".45"')}
${wobLine(jx+44, jtop-26, jx+jw-60, jtop-25, C.line, 2, 'opacity=".3"')}
<path d="M${jx+38} ${jtop-16} L${jx+38} ${jtop+1} M${jx+jw-38} ${jtop-16} L${jx+jw-38} ${jtop+1}" stroke="${C.line}" stroke-width="3.5" stroke-linecap="round"/>
<!-- jar -->
<path d="${jarPath}" fill="${C.glass}" stroke="${C.line}" stroke-width="4.5" stroke-linejoin="round"/>
<clipPath id="jc"><path d="${jarPath}"/></clipPath>
<g clip-path="url(#jc)">${P.svg}</g>
<path d="M${jx+22} ${jtop+70} Q${jx+16} ${jtop+100} ${jx+18} ${jtop+140}" stroke="${C.line}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>
<path d="M${jx+24} ${jtop+158} Q${jx+22} ${jtop+168} ${jx+23} ${jtop+176}" stroke="${C.line}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>
<!-- tag tied to the neck: the one place the amount left is shown -->
<path d="M${jx+jw-46} ${jtop+4} Q${jx+jw-20} ${jtop+40} ${jx+jw-38} ${jtop+62}" stroke="${C.line}" stroke-width="2" fill="none" opacity=".8"/>
<g transform="rotate(-4 ${cx+40} ${jtop+92})"><path d="M${cx-30} ${jtop+62} L${cx+104} ${jtop+60} L${cx+110} ${jtop+92} L${cx+104} ${jtop+124} L${cx-30} ${jtop+126} Q${cx-34} ${jtop+94} ${cx-30} ${jtop+62}Z" fill="${C.tag}" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="${cx+94}" cy="${jtop+92}" r="4" fill="none" stroke="${C.line}" stroke-width="2"/>
<text x="${cx+36}" y="${jtop+96}" text-anchor="middle" font-family="${HAND}" font-size="32" fill="${C.soft}">${esc(money(left))}</text>
<text x="${cx+36}" y="${jtop+117}" text-anchor="middle" font-family="${NOTE}" font-size="15" fill="${C.line}">in the jar now</text></g>
<!-- key -->
<g transform="translate(${cx - 52} ${jbot + 34})">${book(0, 4, 15, 26, -6, SP[2], C, rnd(5), false)}<text x="16" y="-2" font-family="${NOTE}" font-size="19" fill="${C.line}">= ${esc(money(unit))} in the jar</text></g>
${arrow}
${home}
${homeLabel}
${badges}
${wobLine(50, H - 74, W - 50, H - 76, C.line, 2, 'opacity=".5"')}
${nums(150, money(inn), 'given', C.gold)}
${nums(300, money(out), 'spent on books', C.accent)}
${nums(450, String(books), books === 1 ? 'book given' : 'books given', C.home)}
${o.bare ? '' : `<text x="${W/2}" y="${H + 38}" text-anchor="middle" font-family="${NOTE}" font-size="14" fill="${C.line}" opacity=".75">The Blessed Fig Tree · Antigo · a small business, not a charity</text>`}
</svg>`;
  }
  const api = {jarSVG, nextGoal};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SSJarGraphic = api;
})(typeof window !== 'undefined' ? window : this);
