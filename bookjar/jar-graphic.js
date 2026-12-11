// Book jar graphic: a glass jar that fills with little book spines as money comes in.
// jarSVG({inn, out, books, goal}) -> SVG string. Pure, no DOM, works in the app, the website and Node.
// Books in the jar = money LEFT / goal (spending empties it); the mustard bar beside it = money given toward the goal (goal grows in steps: 50, 100, 250, 500...). Spent books stack beside the jar.
(function(root){
  const BASE = {pine:'#1F3D2B', pine2:'#2F5A40', mustard:'#D9A441', brandy:'#B5542C', cream:'#F6EBD2', ink:'#2A1D14', glass:'#E8F1EC', plum:'#62206A'};
  const BASE_SPINES = ['#B5542C','#D9A441','#2F5A40','#62206A','#8C3B24','#C98B2B','#3E6E8E','#7A4A20'];
  const money = n => '$' + (Math.round((+n || 0) * 100) / 100).toLocaleString('en-US', {minimumFractionDigits: (n % 1 ? 2 : 0), maximumFractionDigits: 2});
  const nextGoal = n => { const steps = [50, 100, 250, 500, 1000, 2500, 5000]; return steps.find(s => s > n) || Math.ceil(n / 5000 + 1) * 5000; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const CHALK = {pine:'#F4F1E8', pine2:'#CDEBC0', mustard:'#F6D77A', brandy:'#F4A7A0', cream:'#2E4A3B', ink:'#F4F1E8', glass:'rgba(255,255,255,.08)', plum:'#D9B8F0'};
  const CHALK_SPINES = ['#F4A7A0','#F6D77A','#A8DDB5','#C9B6F2','#9FCDEB','#F7C59F','#F2F2F2','#E8A3C8'];
  function jarSVG(o){
    o = o || {};
    const chalk = o.theme === 'chalk';
    const C = chalk ? CHALK : BASE, SPINES = chalk ? CHALK_SPINES : BASE_SPINES;
    const SERIF = chalk ? "'Schoolbell', 'Comic Sans MS', cursive" : "Georgia, 'Times New Roman', serif", SANS = chalk ? "'Patrick Hand', 'Comic Sans MS', cursive" : "Verdana, sans-serif"; const inn = +o.inn || 0, out = +o.out || 0, left = Math.max(0, inn - out), books = +o.books || 0;
    const goal = o.goal || nextGoal(inn), pct = Math.max(0, Math.min(1, inn / goal)), lpct = Math.max(0, Math.min(1, left / goal));
    const W = 600, H = 600;
    // jar body: x 170..430, y 150..520
    const jx = 170, jw = 260, jtop = 170, jbot = 520, ih = jbot - jtop - 20;
    const fillH = Math.round(ih * lpct), fillTop = jbot - 12 - fillH, barTop = jbot - 12 - Math.round(ih * pct);
    // spines inside the jar, rows of books up to the fill line
    let spines = '';
    const rowH = 34; let y = jbot - 12, i = 0;
    while (y - rowH >= fillTop - 1 && y > jtop + 20){
      let x = jx + 16;
      while (x < jx + jw - 26){ const w = 14 + ((i * 7) % 11), hh = rowH - 4 - ((i * 5) % 9); if (x + w > jx + jw - 16) break;
        spines += `<rect x="${x}" y="${y - hh}" width="${w}" height="${hh}" rx="2" fill="${SPINES[i % SPINES.length]}" stroke="${C.ink}" stroke-width="2"/><rect x="${x+3}" y="${y - hh + 6}" width="${w-6}" height="3" fill="${C.cream}" opacity=".7"/>`;
        x += w + 3; i++; }
      y -= rowH;
    }
    // partial row: coins if not a full row
    // books given: a little stack beside the jar with a count tag
    let given = '';
    const shown = Math.min(books, 8);
    for (let k = 0; k < shown; k++){ const by = 515 - k * 14; given += `<rect x="${470 + (k%2)*4}" y="${by - 12}" width="78" height="12" rx="2" fill="${SPINES[(k+3) % SPINES.length]}" stroke="${C.ink}" stroke-width="2"/>`; }
    const lbl = (x, y, big, small, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="30" fill="${col}">${esc(big)}</text><text x="${x}" y="${y + 22}" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${C.ink}">${esc(small)}</text>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + 130}" role="img"${chalk ? ' style="filter:url(#chalky)"' : ''} aria-label="Book jar: ${money(inn)} given, ${money(out)} spent, ${money(left)} left, ${books} books given">
${o.bare ? '' : ''}${chalk ? '' : `<rect width="${W}" height="${H + 130}" rx="28" fill="${C.cream}"/>`}
${chalk ? '' : `<rect x="10" y="10" width="${W-20}" height="${H + 110}" rx="22" fill="none" stroke="${C.pine}" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>`}
<text x="${W/2}" y="70" text-anchor="middle" font-family="${SERIF}" font-size="40" font-weight="700" fill="${C.pine}">The Book Jar</text>
<text x="${W/2}" y="100" text-anchor="middle" font-family="${SANS}" font-size="16" fill="${C.brandy}">give a kid a book</text>
<!-- lid -->
<rect x="${jx + 20}" y="${jtop - 34}" width="${jw - 40}" height="30" rx="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="4"/>
<rect x="${jx + 30}" y="${jtop - 26}" width="${jw - 60}" height="6" rx="3" fill="#F2C96B"/>
<rect x="${jx + 34}" y="${jtop - 6}" width="${jw - 68}" height="14" fill="${C.glass}" stroke="${C.ink}" stroke-width="4"/>
<!-- jar -->
<path d="M${jx+34} ${jtop+6} Q${jx} ${jtop+20} ${jx} ${jtop+70} L${jx} ${jbot-24} Q${jx} ${jbot} ${jx+26} ${jbot} L${jx+jw-26} ${jbot} Q${jx+jw} ${jbot} ${jx+jw} ${jbot-24} L${jx+jw} ${jtop+70} Q${jx+jw} ${jtop+20} ${jx+jw-34} ${jtop+6} Z" fill="${C.glass}" stroke="${C.ink}" stroke-width="5"/>
${chalk ? '<filter id="chalky"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>' : ''}<clipPath id="jc"><path d="M${jx+34} ${jtop+6} Q${jx} ${jtop+20} ${jx} ${jtop+70} L${jx} ${jbot-24} Q${jx} ${jbot} ${jx+26} ${jbot} L${jx+jw-26} ${jbot} Q${jx+jw} ${jbot} ${jx+jw} ${jbot-24} L${jx+jw} ${jtop+70} Q${jx+jw} ${jtop+20} ${jx+jw-34} ${jtop+6} Z"/></clipPath>
<g clip-path="url(#jc)">${spines}
${lpct > 0 && !spines ? `<ellipse cx="${W/2}" cy="${jbot-16}" rx="70" ry="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/><ellipse cx="${W/2-30}" cy="${jbot-24}" rx="22" ry="7" fill="#F2C96B" stroke="${C.ink}" stroke-width="2"/><ellipse cx="${W/2+28}" cy="${jbot-22}" rx="22" ry="7" fill="#F2C96B" stroke="${C.ink}" stroke-width="2"/>` : ''}
<rect x="${jx}" y="${fillTop}" width="${jw}" height="3" fill="${C.brandy}" opacity=".0"/></g>
<path d="M${jx+22} ${jtop+80} L${jx+22} ${jbot-40}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>
<!-- label on the jar -->
<rect x="${jx+50}" y="${jtop+90}" width="${jw-100}" height="64" rx="10" fill="${chalk ? 'rgba(0,0,0,.15)' : C.cream}" stroke="${C.pine}" stroke-width="3"/>
<text x="${W/2}" y="${jtop+122}" text-anchor="middle" font-family="${SERIF}" font-size="28" font-weight="700" fill="${C.pine}">${esc(money(left))}</text>
<text x="${W/2}" y="${jtop+143}" text-anchor="middle" font-family="${SANS}" font-size="13" fill="${C.ink}">in the jar now</text>
<!-- goal marker -->
<line x1="${jx - 26}" y1="${jtop + 30}" x2="${jx - 6}" y2="${jtop + 30}" stroke="${C.brandy}" stroke-width="4"/>
<text x="${jx - 30}" y="${jtop + 26}" text-anchor="end" font-family="${SANS}" font-size="13" fill="${C.brandy}">next goal</text>
<text x="${jx - 30}" y="${jtop + 44}" text-anchor="end" font-family="${SERIF}" font-size="18" font-weight="700" fill="${C.brandy}">${esc(money(goal))}</text>
<line x1="${jx - 16}" y1="${jtop + 30}" x2="${jx - 16}" y2="${jbot - 12}" stroke="${C.brandy}" stroke-width="2" stroke-dasharray="4 5"/>
<rect x="${jx - 22}" y="${barTop}" width="12" height="${jbot - 12 - barTop}" rx="4" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>
<!-- books given -->
${given}
<text x="509" y="${515 - shown*14 - 14}" text-anchor="middle" font-family="${SERIF}" font-size="26" font-weight="700" fill="${C.plum}">${books}</text>
<text x="509" y="540" text-anchor="middle" font-family="${SANS}" font-size="13" fill="${C.ink}">books went</text>
<text x="509" y="556" text-anchor="middle" font-family="${SANS}" font-size="13" fill="${C.ink}">home</text>
<!-- numbers -->
<line x1="40" y1="${H+2}" x2="${W-40}" y2="${H+2}" stroke="${C.pine}" stroke-width="2"/>
${lbl(120, H + 50, money(inn), 'given', C.pine)}
${lbl(300, H + 50, money(out), 'spent on books', C.brandy)}
${lbl(480, H + 50, money(left), 'left', C.pine2)}
<text x="${W/2}" y="${H + 112}" text-anchor="middle" font-family="${SANS}" font-size="12" fill="${C.ink}" opacity=".75">The Blessed Fig Tree · 800 5th Ave, Antigo · a small business, not a charity</text>
</svg>`;
  }
  const api = {jarSVG, nextGoal};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SSJarGraphic = api;
})(typeof window !== 'undefined' ? window : this);
