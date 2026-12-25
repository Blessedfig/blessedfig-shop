/* Title search for every guide and the Book Guide (books/). Load it before app.js.
   titleSearch(rows, q, text) returns { hits, close }: the rows that match, best first, and whether they are only the
   closest spellings. text(row) returns [title, everything else to search], such as the author or the original title.
   Number titles can be typed either way ("1984" or "nineteen eighty four"), and a misspelling is forgiven only when
   nothing matches as typed. */
(function () {
  'use strict';
  const ONES = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
  ];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const SMALL = new Set(['a', 'an', 'the', 'of', 'and', 'in', 'to', 'by']);
  const pair = n => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : ''));
  const under1000 = n =>
    n < 100 ? pair(n) : ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + pair(n % 100) : '');
  function numberWords(digits) {
    const n = +digits;
    if (digits.length > 6 || !Number.isInteger(n)) return '';
    if (n > 1099 && n < 2000) return pair(Math.floor(n / 100)) + (n % 100 ? ' ' + pair(n % 100) : ' hundred');
    if (n >= 1000) return under1000(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + under1000(n % 1000) : '');
    return under1000(n);
  }

  const norm = t =>
    String(t || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f'’‘`]/g, '')
      .replace(/(\d),(?=\d{3})/g, '$1')
      .replace(/&/g, ' and ')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  const spellNumbers = t => t.replace(/\b\d+\b/g, d => numberWords(d) || d);

  const INDEX = new WeakMap();
  function indexOf(row, text) {
    let x = INDEX.get(row);
    if (!x) {
      const [title, more] = text(row).map(norm);
      const all = `${title} ${more}`;
      x = {
        title,
        spelled: spellNumbers(title),
        all: `${all} ${spellNumbers(all)}`,
        solid: all.replace(/ /g, ''),
      };
      x.words = [...new Set(x.all.split(' '))].filter(Boolean);
      INDEX.set(row, x);
    }
    return x;
  }

  // How well a row matches as typed: 0 is the exact title, and undefined is no match.
  function rank(x, q, spelled, words) {
    if (x.title === q || x.spelled === spelled) return 0;
    if (x.title.startsWith(q + ' ') || x.spelled.startsWith(spelled + ' ')) return 1;
    if (x.title.startsWith(q)) return 2;
    if (` ${x.title}`.includes(' ' + q)) return 3;
    if (words.every(w => ` ${x.all}`.includes(' ' + w))) return 4;
    if (words.every(w => x.all.includes(w))) return 5;
    return q.length > 4 && x.solid.includes(q.replace(/ /g, '')) ? 6 : undefined;
  }

  // Letters to add, drop, change or swap to turn one word into another, up to max.
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let before = [],
      last = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const now = [i];
      for (let j = 1; j <= b.length; j++) {
        now[j] = Math.min(last[j] + 1, now[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
          now[j] = Math.min(now[j], before[j - 2] + 1);
      }
      if (Math.min(...now) > max) return max + 1;
      before = last;
      last = now;
    }
    return last[b.length];
  }
  // The letters off for the whole search, or undefined when a word is too far from anything in the row.
  function lettersOff(x, words) {
    let total = 0;
    for (const w of words) {
      const max = w.length < 4 ? 0 : w.length < 6 ? 1 : 2;
      let best = max + 1;
      for (const t of x.words) {
        if (t === w || (w.length > 2 && t.startsWith(w))) best = 0;
        else if (max) best = Math.min(best, distance(w, t, max));
        if (!best) break;
      }
      if (best > max) return undefined;
      total += best;
    }
    return total;
  }

  const INSIDE = 5; // from this rank on, the search only turned up in the middle of a word ("hobit" in "Chobits")
  const sorted = (rows, score) =>
    rows
      .map(row => ({ row, n: score(row) }))
      .filter(m => m.n !== undefined)
      .sort((a, b) => a.n - b.n || (+b.row.popularity || 0) - (+a.row.popularity || 0));

  window.titleSearch = function (rows, query, text) {
    const q = norm(query);
    if (!q) return { hits: [], close: false };
    const spelled = spellNumbers(q),
      words = spelled.split(' ');
    const found = sorted(rows, r => rank(indexOf(r, text), q, spelled, words)),
      hits = found.map(m => m.row);
    const main = words.filter(w => !SMALL.has(w));
    if ((found.length && found[0].n !== INSIDE) || !main.some(w => w.length > 3)) return { hits, close: false };
    const near = sorted(rows, r => lettersOff(indexOf(r, text), main)).map(m => m.row);
    return { hits: [...new Set([...near, ...hits])], close: near.length > 0 };
  };
})();
