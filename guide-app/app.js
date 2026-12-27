/* The worldview guides' shared app. Each guide page sets window.GUIDE (see guide-app/README.md) and loads this file. */
const GUIDE = window.GUIDE,
  WORD = GUIDE.words,
  TEXT = GUIDE.text;

document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('[data-open]');
  if (!a) return;
  e.preventDefault();
  var want = a.getAttribute('data-open');
  var d = [].slice.call(document.querySelectorAll('#app details')).filter(function (x) {
    var t = x.querySelector('summary');
    return t && t.textContent.indexOf(want) >= 0;
  })[0];
  if (d) {
    d.open = true;
    d.scrollIntoView({ block: 'start' });
  }
});
document.addEventListener('click', e => {
  const a = e.target.closest('[data-jump]');
  if (!a) return;
  e.preventDefault();
  document.querySelector(a.dataset.jump)?.scrollIntoView({ block: 'start' });
});
window.mnorm = function (t) {
  return String(t || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
};
(function () {
  window.MSLIM = true;
  window.MRENDER = function () {
    if (!window.MPHASE2) {
      render();
      return;
    }
    var a = document.activeElement;
    if (a && a.closest && a.closest('#app') && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) {
      a.addEventListener(
        'blur',
        function () {
          window.MRENDER();
        },
        { once: true }
      );
      return;
    }
    var y = window.scrollY;
    render();
    window.scrollTo(0, y);
  };
  // Progress for the first load (the .slim. files) and, later, for the full catalog.
  var T = window.GUIDE.loadingSizes,
    got = {};
  var of = window.fetch;
  function upd() {
    var full = !!window.MPHASE2,
      g = 0,
      tot = 0;
    for (var k in T)
      if (/\.slim\./.test(k) !== full) {
        tot += T[k];
        g += got[k] || 0;
      }
    if (!tot) return;
    var p = Math.max(2, Math.min(99, Math.round((g / tot) * 100)));
    var b = document.getElementById('mload-bar'),
      t = document.getElementById('mload-pct');
    if (b) b.style.width = p + '%';
    if (t) t.textContent = p + '%';
  }
  window.fetch = function (u, o) {
    var name = String(u).split('?')[0].split('/').pop(),
      catalog = name === 'data.json' || name === 'realign.json';
    // A guide whose full files are the same as its small ones lists no size for the full ones: reuse the small ones.
    if (catalog && (window.MSLIM || !(name in T))) {
      name = name.replace('.json', '.slim.json');
      u = name;
    } else if (!catalog || !window.MPHASE2 || window.MFULL) return of.apply(this, arguments);
    if (!window.ReadableStream || !window.Response) return of.call(this, u, o);
    return of.call(this, u, o).then(function (r) {
      if (!r.ok || !r.body || !r.body.getReader) return r;
      var rd = r.body.getReader(),
        parts = [];
      got[name] = 0;
      function pump() {
        return rd.read().then(function (x) {
          if (x.done)
            return new Response(new Blob(parts), {
              status: r.status,
              statusText: r.statusText,
              headers: { 'Content-Type': 'application/json' },
            });
          parts.push(x.value);
          got[name] += x.value.length;
          upd();
          return pump();
        });
      }
      return pump();
    });
  };
})();

const $ = (s, el = document) => el.querySelector(s);
// Working notes left in the write-ups, shown to readers in plain words (the data files keep the originals).
const READER_WORDS = [
  [/from general knowledge; to verify/g, 'not yet checked'],
  [/\bto verify(?=[);,])/g, 'not yet checked'],
  [/\bMy own framing\b/g, 'Our reading'],
  [
    /Status: Needs more info on the (creators'|creator's|creators|creator|manga artist)/g,
    'Still to find: more from the $1',
  ],
  [/Status: Enough for this entry/g, 'Enough found for this entry'],
];
const reader = t => READER_WORDS.reduce((x, [re, to]) => x.replace(re, to), t);
const esc = s =>
  reader(String(s ?? '')).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
let D = null;
const state = {
  q: '',
  analyzed: false,
  maxLevel: 'any',
  pub: '',
  sort: 'popularity',
  idea: 'Classical virtue ethics',
  profile: '',
  maxInt: 'any',
  genre: '',
  adult: false,
  age: '',
  topic: '', // "What's in it" on All titles: '' (off), a key of TOPICS, or 'faith:' and a key of FAITHS
  has: '', // '' for titles marked with the topic, 'no' for titles that are not
  amount: '', // how much of it there is: one key of AMOUNT_PICK
  side: '', // which side the story takes: '' (any) or one key of SIDES
  suits: '', // All titles only: a reader's age, one of AGES (the start page keeps its own in `age`)
};
// Saved choices: this guide's own key (or an older key it also reads); failing that, the tradition, age and band
// saved by the guide it inherits from (GUIDE.storage).
try {
  const S = GUIDE.storage,
    own = [S.key, ...(S.also || [])].map(k => localStorage.getItem(k)).find(Boolean);
  if (own) Object.assign(state, JSON.parse(own));
  else if (S.inherit) {
    const _m = JSON.parse(localStorage.getItem(S.inherit) || '{}');
    ['profile', 'age', 'band'].forEach(k => {
      if (_m[k] !== undefined) state[k] = _m[k];
    });
  }
} catch (e) {}
// tp1 marks saved state as past the one-time Techno-Puritan default switch; older saved choices are kept as they are.
if (!state.tp1) {
  state.tp1 = 1;
}
// The guide opens with no tradition picked (neutral start); the shop's own Techno-Puritan lens is one choice among the rest.
// Display names follow Pew's Religious Landscape Study where it has one; political outlooks are grouped as values, not faiths.
const FRAME_RENAME = {
  'Conservative / traditional': 'Traditional values',
  'Secular progressive': 'Progressive values',
};
const LENS_RENAME = {
  'Might makes right': 'Strength rules',
  'Collectivism/authoritarianism': 'Authoritarianism',
  'Moralistic therapeutic deism': 'Feel-good faith',
};
if (!state.tp2) {
  if (state.profile === 'Techno-Puritan' && !state.picked) state.profile = '';
  state.tp2 = 1;
}
if (FRAME_RENAME[state.profile]) state.profile = FRAME_RENAME[state.profile];
if (LENS_RENAME[state.idea]) state.idea = LENS_RENAME[state.idea];
const pName = p => p || 'no tradition yet';
const save = () => {
  try {
    localStorage.setItem(GUIDE.storage.key, JSON.stringify(state));
  } catch (e) {}
};

const GRADES = ['S', 'A', 'B', 'C', 'D', 'F'];
// Cover pictures are shown straight from the source each guide names (AniList's image CDN, Open Library's cover service); nothing is copied into this site.
const coverSrc = (s, size = 'small') => (s.cover ? s.cover.replace('/medium/', '/' + size + '/') : '');
const coverImg = (s, cls = 'cover', size = 'small', eager = false) =>
  s.cover
    ? `<img class="${cls}" src="${esc(coverSrc(s, size))}" alt="Cover of ${esc(s.title)}" ${eager ? '' : 'loading="lazy" '}decoding="async" referrerpolicy="no-referrer" onerror="this.removeAttribute('src');this.alt=''">`
    : `<span class="${cls}"></span>`;
const GRADE_TEXT = {
  S: ['Excellent fit', 'Affirms core values, little to raise'],
  A: ['Strong fit', 'A few small concerns'],
  B: ['Good with talk', 'Some things to discuss'],
  C: ['Mixed', 'Real concerns alongside good themes'],
  D: ['Serious concerns', 'Many would wait or read together'],
  F: ['Conflicts', 'At odds with core teaching throughout'],
};
let CHRISTIAN = [],
  GROUPS = [];
const GROUP_PLAN = [
  [
    'Christian',
    [
      'Christian (any)',
      'Catholic',
      'Eastern Orthodox',
      'Lutheran',
      'Reformed / Presbyterian',
      'Methodist / Wesleyan',
      'Anglican / Episcopal',
      'Baptist',
      'Non-denominational Evangelical',
      'Pentecostal / Charismatic',
      'Historically Black Protestant',
      'Anabaptist (Mennonite, Amish, Brethren)',
      'Seventh-day Adventist',
      'Mainline progressive Protestant',
    ],
  ],
  ['Other Christian traditions', ['Latter-day Saint', "Jehovah's Witness", 'Christian Science']],
  ['Jewish', ['Orthodox Jewish', 'Conservative Jewish', 'Reform Jewish']],
  ['Muslim', ['Muslim']],
  ['Hindu, Buddhist, Sikh and Shinto', ['Hindu', 'Buddhist', 'Sikh', 'Shinto']],
  ['Other religions', ["Bahá'í", 'Unitarian Universalist', 'Wiccan / Pagan', 'Satanist', 'Scientologist']],
  ['Not religious', ['Atheist', 'Agnostic', 'Nothing in particular']],
  ['Values, not a religion', ['Secular humanist', 'Traditional values', 'Progressive values']],
  ["The Blessed Fig Tree's own lens", ['Techno-Puritan']],
];
function setGroups(g) {
  const have = new Set(g.flatMap(x => x[1])),
    synth = new Set(['Christian (any)', 'Techno-Puritan']),
    placed = new Set();
  GROUPS = GROUP_PLAN.map(([n, items]) => [n, items.filter(x => synth.has(x) || have.has(x))]).filter(
    x => x[1].length
  );
  GROUPS.forEach(x => x[1].forEach(v => placed.add(v)));
  const rest = [...have].filter(x => !placed.has(x));
  if (rest.length) {
    const o = GROUPS.find(x => x[0] === 'Other religions');
    if (o) o[1].push(...rest);
    else GROUPS.push(['Other', rest]);
  }
  // "Christian (any)" is the middle grade across every Christian church, as Pew counts them (including Latter-day Saints and Jehovah's Witnesses)
  CHRISTIAN = GROUPS.filter(x => x[0] === 'Christian' || x[0] === 'Other Christian traditions')
    .flatMap(x => x[1])
    .filter(x => !synth.has(x));
}
const LABEL = v => (v === 'Techno-Puritan' ? "Techno-Puritan (the shop's own lens)" : v);
function renameData(d) {
  const fr = n => FRAME_RENAME[n] || n,
    lr = n => LENS_RENAME[n] || n;
  d.frames = (d.frames || []).map(fr);
  d.groups = (d.groups || []).map(([n, items]) => [n, items.map(fr)]);
  d.lenses = (d.lenses || []).map(lr);
  d.series.forEach(s => {
    const e = s.entry;
    if (!e) return;
    (e.frames || []).forEach(f => (f.frame = fr(f.frame)));
    (e.lenses || []).forEach(l => {
      const o = l.lens;
      l.lens = lr(o);
      if (!l.label || l.label === o) l.label = l.lens;
    });
    if (typeof e.dominant === 'string')
      for (const [a, b] of Object.entries(LENS_RENAME)) e.dominant = e.dominant.split(a).join(b);
  });
  return d;
}
// New lenses and traditions (realign.json) are layered over data.json at load time; data.json itself is untouched.
let RALIGN = fetch('realign.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : null))
  .catch(() => null);
// How each content row is shown and what the story does with it, kept apart from the reviews (age-rule codebook).
function addShown(e, rows, why) {
  (e.content || []).forEach(c => {
    const x = rows && rows[c.category];
    if (x) [c.shown, c.purpose] = x;
    if (why && why[c.category]) c.why_shown = why[c.category];
  });
}
function applyRealign(d, a) {
  if (!a || !a.series) return d;
  const retire = new Set(a.retire_lenses || []);
  d.frames = [...new Set([...(d.frames || []), ...(a.frames || [])])];
  d.groups = [
    ...(d.groups || []),
    ['New', (a.frames || []).filter(f => !(d.groups || []).some(g => g[1].includes(f)))],
  ];
  d.lenses = [...new Set([...(d.lenses || []).filter(l => !retire.has(l)), ...(a.lenses || [])])];
  const EX = new Set((a.exclude || []).map(String));
  d.series = d.series.filter(s => !EX.has(String(s.id)));
  const E = a.entries || {},
    AD = a.adult || {},
    OL = a.outlook || {},
    SH = a.shown || {}; // {id: {category: [shown, purpose]}}, from scripts/manga_shown.py
  const UN = new Set(a.unadult || []);
  d.series.forEach(s => {
    const k = String(s.id);
    if (UN.has(k)) {
      s.adult = false;
      s.adult_reason = null;
    }
    if (E[k]) s.entry = E[k];
    if (SH[k] && s.entry) addShown(s.entry, SH[k], (a.shown_why || {})[k]);
    if (AD[k]) {
      s.adult = true;
      s.adult_reason = AD[k];
      if (!s.warning) s.warning = AD[k].replace(/ \(see entry\)$/, '') + '.';
    }
    if (OL[k]) s._ol = OL[k];
    if (a.ages && a.ages[k]) s.age_checked = a.ages[k]; // [band, why]: never shown younger (scripts/manga_ages.py)
    if (a.age_unset && a.age_unset[k]) s.age_unset = a.age_unset[k]; // why no age can be given yet
  });
  d.series.forEach(s => {
    const e = s.entry,
      x = e && a.series[s.id ? String(s.id) : 'e-' + e.slug];
    if (!x) return;
    const drop = new Set(x.lenses_drop || []);
    e.lenses = (e.lenses || []).filter(l => !drop.has(l.lens));
    (x.lenses_add || []).forEach(l => {
      if (!e.lenses.some(m => m.lens === l.lens)) e.lenses.push(l);
    });
    e.frames = e.frames || [];
    (x.frames_add || []).forEach(f => {
      if (!e.frames.some(g => g.frame === f.frame)) e.frames.push(f);
    });
    delete e._mf;
  });
  // Per-title lens corrections (realign.json lens_fixes, made by scripts/manga_lens_fixes.py), applied after deep entries are in place.
  const LF = a.lens_fixes || {};
  d.series.forEach(s => {
    const e = s.entry;
    if (!e) return;
    const x = LF[String(s.id)] || LF['e-' + e.slug];
    if (!x) return;
    const drop = new Set(x.lenses_drop || []);
    e.lenses = (e.lenses || []).filter(l => !drop.has(l.lens));
    (x.lenses_fix || []).forEach(f => {
      const m = e.lenses.find(l => l.lens === f.lens);
      if (m) Object.assign(m, f);
    });
  });
  return d;
}
function realignReasons(d) {
  return RALIGN.then(a => {
    if (!a) return d;
    Object.assign((d.frames = d.frames || {}), a.guides || {});
    Object.assign((d.entries = d.entries || {}), a.reasons || {});
    Object.entries(a.talking || {}).forEach(([slug, t]) => {
      const x = d.entries && d.entries[slug];
      if (x) x.talking = Object.assign(x.talking || {}, t);
    });
    return d;
  });
}
function renameReasons(d) {
  for (const [a, b] of Object.entries(FRAME_RENAME)) {
    if (d.frames && d.frames[a]) {
      d.frames[b] = d.frames[a];
      delete d.frames[a];
    }
    Object.values(d.entries || {}).forEach(x => {
      const t = x && x.talking;
      if (t && t[a] != null) {
        t[b] = t[a];
        delete t[a];
      }
    });
  }
  return d;
}
const PILLS = [
  'Christian (any)',
  'Catholic',
  'Baptist',
  'Non-denominational Evangelical',
  'Pentecostal / Charismatic',
  'Eastern Orthodox',
  'Orthodox Jewish',
  'Muslim',
  'Traditional values',
  'Progressive values',
  'Techno-Puritan',
];

function provisional(f, overall) {
  if (f.est) return { g: f.grade, prov: true };
  if (f.grade) return { g: f.grade, prov: false };
  const g =
    f.weight === 'Minor' ? 'A' : f.weight === 'Discuss' ? 'B' : f.weight === 'Significant' ? 'C' : null;
  return { g, prov: true };
}
function fitFor(e, p) {
  const names = p === 'Christian (any)' ? CHRISTIAN : [p];
  const fs = e.frames.filter(f => names.includes(f.frame));
  if (!fs.length) return null;
  const gs = fs.map(f => ({ ...provisional(f, e.overall), f })).filter(x => x.g);
  if (!gs.length) return null;
  const idx = gs.map(x => GRADES.indexOf(x.g)).sort((a, b) => a - b);
  const mid = idx[Math.floor((idx.length - 1) / 2)];
  const lo = GRADES[idx[0]],
    hi = GRADES[idx[idx.length - 1]];
  return {
    g: GRADES[mid],
    prov: gs.some(x => x.prov),
    range: lo !== hi ? `${lo} to ${hi}` : null,
    f: gs.find(x => GRADES.indexOf(x.g) === mid).f,
    n: gs.length,
    all: gs,
  };
}
const gradeTile = (g, prov, cls = '') =>
  g
    ? `<span class="grade ${cls} g-${g} ${prov ? 'prov' : ''}" role="img" aria-label="Grade ${g}: ${esc(GRADE_TEXT[g][0])}${prov ? ', provisional' : ''}" title="${esc(GRADE_TEXT[g][0])}${prov ? ' (provisional)' : ''}">${g}</span>`
    : `<span class="grade ${cls}" title="Not graded yet">–</span>`;
function meter(v, withText = true) {
  if (v == null) return '<span class="intensity">Not rated yet</span>';
  const n = Math.round(v),
    cls = n >= 7 ? 'hi' : n >= 4 ? 'mid' : 'lo';
  return `<span class="intensity"><span class="meter ${cls}" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>${withText ? v + ' / 10' : ''}</span>`;
}
const HOPE = {
  G: [
    'God or something beyond us',
    'The story finds hope in God, the gods, providence or a sacred order beyond the characters.',
  ],
  R: [
    'Forgiveness and redemption',
    'Hope comes from mercy, second chances and people who change for the better.',
  ],
  F: [
    'Family, friends and community',
    'Hope comes from the people who stand with you: family, friends, a team or a found family.',
  ],
  L: ['Love between two people', 'Hope comes from a love that grows between two people.'],
  E: [
    'Effort and growing stronger',
    'Hope comes from hard work, practice and growing in skill or character.',
  ],
  S: ['Being true to yourself', 'Hope comes from choosing your own path and living honestly as who you are.'],
  P: ['Protecting others', 'Hope comes from courage and sacrifice on behalf of others, especially the weak.'],
  K: ['Knowledge and discovery', 'Hope comes from curiosity, learning, science or finding out the truth.'],
  J: ['Small everyday joys', 'Hope comes from ordinary life: food, work, quiet days and simple kindness.'],
  N: [
    'Finds little hope',
    'A tragedy or a warning: the story shows what goes wrong and offers little way out.',
  ],
};
const HOPE_ORDER = ['G', 'R', 'F', 'L', 'E', 'S', 'P', 'K', 'J', 'N'];
const hopeName = k =>
  k === 'N'
    ? 'Finds little hope'
    : 'Finds hope in ' + HOPE[k][0].charAt(0).toLowerCase() + HOPE[k][0].slice(1);
const outlookChip = s =>
  s.hope && HOPE[s.hope]
    ? `<span class="ol ol-${s.hope === 'N' ? 'b' : 'h'}" title="${esc(HOPE[s.hope][1])}${s.hopeEst ? ' (estimated from the analysis)' : ''}">${esc(hopeName(s.hope))}</span>`
    : '';
const PLAIN = {
  'Hindu ideas': 'Hindu ideas',
  'Buddhist ideas': 'Buddhist ideas',
  'Taoist ideas': 'Taoist ideas',
  'Bushido / honor code': 'honor and loyalty (bushido)',
  'Patriotism / nationalism': 'love of country',
  'Pacifism / nonviolence': 'nonviolence',
  'Duty ethics (deontology)': 'duty and keeping your word',
  Liberalism: 'equal rights and consent',
  Anarchism: 'life without rulers',
  'Classical virtue ethics': 'virtue and character',
  Communitarianism: 'community and belonging',
  'Expressive individualism': 'being true to yourself',
  Pragmatism: 'practical problem-solving',
  Hedonism: 'pleasure-seeking',
  'Strength rules': '"the strong deserve to win"',
  Existentialism: 'making your own meaning',
  Absurdism: 'finding meaning in absurdity',
  Nihilism: 'nihilism (nothing matters)',
  'Anti-natalism': 'anti-natalism',
  Authoritarianism: 'authoritarian control',
  Consumerism: 'consumerism',
  'Critical theory': 'critique of power',
  Feminism: 'feminism',
  Postmodernism: 'postmodernism',
  Environmentalism: 'care for nature',
  Libertarianism: 'personal freedom',
  Traditionalism: 'tradition',
  Progressivism: 'progressive change',
  'Confucian ethics': 'duty and respect for elders',
  Stoicism: 'Stoic self-control',
  Utilitarianism: 'the greater good',
  'Secular humanism': 'secular humanism',
  Naturalism: 'naturalism',
  Transhumanism: 'transhumanism',
  'Feel-good faith': '"be nice, God wants you happy"',
  'Pagan/occult': 'pagan or occult ideas',
  'Pantheist/New Age': 'New Age spirituality',
  'Dharmic (Hindu/Buddhist)': 'Hindu or Buddhist ideas',
  Marxism: 'Marxism',
  Christian: 'Christian ideas',
  Jewish: 'Jewish ideas',
  Islamic: 'Islamic ideas',
};
const plain = l => PLAIN[l.lens] || (l.label || l.lens || '').toLowerCase();
function ideasLine(e) {
  const ls = (e && e.lenses) || [],
    by = k => ls.filter(l => stanceKey(l.stance) === k).sort((a, b) => (b.strength || 0) - (a.strength || 0));
  const aff = by('Affirmed').slice(0, 2),
    crit = by('Critiqued').slice(0, 1);
  const part = (w, xs) =>
    xs.length
      ? `<b>${w}</b> ${xs.map(l => `<span title="${esc(l.label || l.lens)}">${esc(plain(l))}</span>`).join(', ')}`
      : '';
  const h = [part('Champions', aff), part('Pushes back on', crit)].filter(Boolean).join(' · ');
  return h ? `<div class="ideas">${h}</div>` : '';
}
const STYLE_W = { Subtle: 1, 'Woven in': 2, Explicit: 3, 'Heavy-handed': 4 };
const VERB = { for: 'Argues for', against: 'Argues against', explores: 'Explores' };
const dirOf = st => {
  const k = stanceKey(st);
  return k === 'Affirmed' ? 'for' : k === 'Critiqued' ? 'against' : 'explores';
};
// Main function: the idea the story is most built around (strength), preferring one it takes a side on when close. Push: how central (strength) plus how openly it argues (delivery style).
function mainFn(e) {
  if (!e || e._mf !== undefined) return e ? e._mf : null;
  const ls = (e.lenses || []).filter(l => stanceKey(l.stance) !== 'Incidental' && (l.strength || 0) > 0);
  if (!ls.length) return (e._mf = null);
  const sc = l => (l.strength || 0) + (dirOf(l.stance) === 'explores' ? 0 : 0.5);
  const m = [...ls].sort((a, b) => sc(b) - sc(a))[0],
    st = e.delivery && e.delivery.style;
  const push = Math.max(1, Math.min(10, Math.round((m.strength || 0) * 0.6 + (STYLE_W[st] || 2))));
  return (e._mf = { lens: m.lens, label: m.label || m.lens, k: dirOf(m.stance), push, style: st || '' });
}
const PLAIN_CAP = l => {
  const s = PLAIN[l] || l;
  return s[0] === '"' ? '"' + s[1].toUpperCase() + s.slice(2) : s[0].toUpperCase() + s.slice(1);
};
const pushLabel = v => (v <= 4 ? 'Light' : v <= 6 ? 'Moderate' : 'Strong');
const pushBar = m =>
  `<span class="push" title="How hard the story pushes its main idea: how central it is (0 to 10) plus how openly it argues it (${esc(m.style || 'delivery not recorded')}). Force, not approval."><span class="pb"><span style="width:${m.push * 10}%"></span></span>${pushLabel(m.push)} push · ${m.push}/10</span>`;
const mfLine = (s, size = 'sm') => {
  const m = mainFn(s.entry);
  return m
    ? `<div class="mf ${size} k-${m.k}"><span class="verb">${VERB[m.k]}</span><span class="idea" title="${esc(m.label)}">${esc(PLAIN_CAP(m.lens))}</span></div>`
    : '';
};
const coverGrade = (s, tile, cls = 'cover', size = 'small') =>
  s.cover ? `<span class="cvg">${coverImg(s, cls, size)}${tile}</span>` : tile;
const MF_OPTS = () => {
  const c = {};
  D.series.forEach(s => {
    const m = mainFn(s.entry);
    if (m && m.k !== 'explores') {
      const k = m.k + ':' + m.lens;
      c[k] = (c[k] || 0) + 1;
    }
  });
  return Object.entries(c).sort((a, b) => b[1] - a[1]);
};
const mfSelect = id =>
  `<label for="${id}">Main idea<select id="${id}"><option value="">Any main idea</option>${MF_OPTS()
    .map(([k, n]) => {
      const [d, l] = k.split(':');
      return `<option value="${esc(k)}" ${state.mf === k ? 'selected' : ''}>${d === 'for' ? 'For' : 'Against'}: ${esc(PLAIN[l] || l)} (${n})</option>`;
    })
    .join('')}</select></label>`;
const mfOk = s => {
  if (!state.mf) return true;
  const m = mainFn(s.entry);
  return !!m && m.k + ':' + m.lens === state.mf;
};
const philo = s =>
  s.entry && s.entry.life_message ? `<p class="philo">${esc(s.entry.life_message)}</p>` : '';
const outlookOk = s => !state.hope || (state.hope === 'y' ? s.hope && s.hope !== 'N' : s.hope === state.hope);
const outlookSelect = id =>
  `<label for="${id}">Finds hope in<select id="${id}">${[['', 'Any'], ['y', 'Any source of hope'], ...HOPE_ORDER.map(k => [k, k === 'N' ? 'Little hope (tragedies)' : HOPE[k][0]])].map(([v, l]) => `<option value="${v}" ${(state.hope || '') === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
const stanceKey = s => {
  s = (s || '').toLowerCase();
  return s.startsWith('affirm')
    ? 'Affirmed'
    : s.startsWith('critiq')
      ? 'Critiqued'
      : /^(explor|contest|echo)/.test(s)
        ? 'Explored'
        : 'Incidental';
};
function closeness(l) {
  if (l.closeness) return l.closeness;
  const k = stanceKey(l.stance),
    s = l.strength || 0;
  if (k === 'Affirmed') return s >= 7 ? 'S' : s >= 5 ? 'A' : s >= 3 ? 'B' : 'C';
  if (k === 'Explored') return s >= 6 ? 'B' : 'C';
  if (k === 'Critiqued') return s >= 6 ? 'F' : 'D';
  return 'C';
}
const confChip = s =>
  s.entry
    ? `<span class="chip sum" title="Built from summaries, databases and reviews. No pages read yet.">${esc(s.entry.label)} · ${esc(s.entry.confidence)} confidence</span>`
    : `<span class="chip db">Not analyzed yet</span>`;
const pubs = s =>
  (s.publishers || [])
    .map(p => p.name)
    .filter(
      n => !/manga ?plus|k manga|inkr|renta|mangaplaza|coolmic|webtoon|manga up|manga million/i.test(n)
    );
const link = s => (s.id ? `#s-${s.id}` : `#e-${s.entry.slug}`);
const subline = s =>
  [s.native, s.yearLabel || s.year, GUIDE.publishersInSubline ? pubs(s).join(', ') : '']
    .filter(Boolean)
    .map(esc)
    .join(' · ');

const MC_ANCHORS = [
  ['0', 'None'],
  ['1 to 3', 'Mild: cartoon fights, a kiss, a few rude words, brief peril'],
  [
    '4 to 6',
    'Moderate: blood and injury, frightening scenes, innuendo or fan service, some swearing, drinking',
  ],
  [
    '7 to 8',
    'Strong: graphic violence, nudity or sexual situations, frequent strong language, self-harm shown',
  ],
  ['9 to 10', 'Extreme: gore and torture, explicit sex or sexual violence, drug use shown in detail'],
];
const MC_LEGEND = `<p>This number answers one question: <strong>how much mature content is on the page?</strong> It is scored separately for violence, fear and intensity, sexuality and romance, language, substances, mental health and self-harm, imitable behavior, and commercialism. The headline number on each ${WORD.item} is the <strong>highest</strong> of those categories, so a 9 can come from violence alone.</p>
  <p>It does not say whether the story is good or bad, or whether it approves of what it shows. A war story can score 9 for violence while condemning war. The S to F grade covers how the message fits your tradition.</p>
  <ol class="mcscale">${MC_ANCHORS.map(([n, t], i) => {
    const [lvl, ex] = t.includes(': ') ? t.split(/: (.*)/s) : [t, ''];
    return `<li class="lv${i}"><span class="mcn">${n.replace(' to ', '–')}</span><span class="mct"><b>${lvl}</b>${ex ? `<span>${ex[0].toUpperCase() + ex.slice(1)}</span>` : ''}</span></li>`;
  }).join('')}</ol>`;
const topCats = s => {
  const c = (s.entry?.content || [])
    .filter(x => (x.score || 0) >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  return c.length
    ? `<div class="note" style="font-size:.75rem;margin-top:2px">${c.map(x => esc(x.category.split(' and ')[0]) + ' ' + x.score).join(' · ')}</div>`
    : '';
};
const mcTitle = s =>
  s.entry
    ? 'Mature content, 0 none to 10 extreme. The highest category: ' +
      (s.entry.content || []).map(x => x.category + ' ' + x.score).join(', ')
    : 'Not rated yet';
const mcLv = v => (v <= 0 ? 0 : v <= 3 ? 1 : v <= 6 ? 2 : v <= 8 ? 3 : 4);
const mcChip = s =>
  s.entry
    ? `<span class="chip mc mcl${mcLv(+s.entry.overall || 0)}" title="${esc(mcTitle(s))}">Mature content ${esc(s.entry.overall)}/10</span>`
    : '';
function row(s, tile, body = '', chips = '') {
  let mat = isAdult(s)
    ? '<span class="chip" style="color:var(--gF);border-color:currentColor">18+</span>'
    : bandChip(s) + pubChip(s);
  mat += mcChip(s);
  if (s.entry && (s.entry.understated || []).length)
    mat +=
      '<span class="chip" title="' +
      esc(s.entry.understated.join('; ')) +
      '">Intensity may be understated</span>';
  if (s.warning)
    mat =
      '<span class="chip" style="color:var(--gF);border-color:currentColor;font-weight:700" title="' +
      esc(s.warning) +
      '">Content warning</span>' +
      mat;
  const m = mainFn(s.entry);
  return `<a class="row" href="${link(s)}">${coverGrade(s, tile)}<div style="min-width:0"><div class="t">${esc(s.title)}</div>${m ? `<div style="display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center">${mfLine(s)}${pushBar(m)}</div>` : ''}${philo(s)}${body}<div class="sub">${subline(s)}</div><div class="chips">${outlookChip(s)}${topicChip(s)}${chips}${mat}${confChip(s)}</div></div></a>`;
}
function profileSelect(id, p) {
  return `<select id="${id}" aria-label="Your tradition"><option value="" ${p ? '' : 'selected'}>Choose your tradition to see grades</option>${GROUPS.map(([g, items]) => `<optgroup label="${esc(g)}">${items.map(v => `<option value="${esc(v)}" ${v === p ? 'selected' : ''}>${esc(LABEL(v))}</option>`).join('')}</optgroup>`).join('')}</select>`;
}

const inGenre = s => !state.genre || (s.genres || []).includes(state.genre);
function genreBar(pool) {
  const c = {};
  pool.forEach(s => (s.genres || []).forEach(g => (c[g] = (c[g] || 0) + 1)));
  const gs = Object.keys(c).sort((a, b) => c[b] - c[a]);
  return `<div class="genres" role="tablist" aria-label="Genre">${[['', 'All genres', pool.length], ...gs.map(g => [g, g, c[g]])].map(([v, l, n]) => `<button type="button" role="tab" data-genre="${esc(v)}" aria-selected="${state.genre === v}">${esc(l)}<span class="count">${n}</span></button>`).join('')}</div>`;
}
// ---- What's in it: the topics a title touches, how much of it there is, and whether the story takes a side. ----
// Every topic is written and shown the same way, and none is part of a grade or an age. topics.json holds the notes
// (scripts/topics_build.py); a guide without that file shows none of this.
const TOPICS = {
  adoption: ['Adoption and orphans', 'Family'],
  children: ['Having children', 'Family'],
  divorce: ['Divorce and separation', 'Family'],
  parent: ['Losing a parent', 'Family'],
  lgbtq: ['LGBTQ', 'Life and society'],
  racism: ['Racism and prejudice', 'Life and society'],
  drink: ['Drinking and drugs', 'Life and society'],
  war: ['War', 'Life and society'],
  faith: ['Any faith', 'Faith'],
};
const FAITHS = {
  christian: 'Christian',
  jewish: 'Jewish',
  muslim: 'Muslim',
  hindu: 'Hindu',
  buddhist: 'Buddhist',
  sikh: 'Sikh',
  other: 'Other and ancient faiths',
};
const AMOUNT = { 1: 'A moment', 2: 'A thread', 3: 'The heart of it' };
const AMOUNT_PICK = {
  '': ['Any amount', [1, 2, 3]],
  1: ['Only a moment', [1]],
  2: ['A thread or more', [2, 3]],
  3: ['The heart of it', [3]],
};
const SIDES = { for: 'speaks for it', against: 'speaks against it', none: 'takes no clear side' };
const TOPIC_LIMITS = 'A topic that is not listed is one we have not marked, not proof that it is absent.';
const hasTopics = () => D.series.some(s => s.topics);
const topicName = t =>
  t.topic === 'faith'
    ? ['Faith', t.faiths.map(f => FAITHS[f]).join(', ')].filter(Boolean).join(': ')
    : TOPICS[t.topic][0];
// Grieving a parent has no side to take, so none is shown for it.
const topicSide = t => (t.topic === 'parent' ? '' : SIDES[t.side || 'none']);
const topicIn = (s, pick) => {
  const [topic, faith] = pick.split(':');
  return (s.topics || []).find(t => t.topic === topic && (!faith || t.faiths.includes(faith)));
};
function topicOk(s) {
  if (!state.topic || !hasTopics()) return true;
  const t = topicIn(s, state.topic);
  if (state.has === 'no') return !t;
  return (
    !!t &&
    (AMOUNT_PICK[state.amount] || AMOUNT_PICK[''])[1].includes(t.amount) &&
    (!state.side || state.side === (t.side || 'none'))
  );
}
const optionList = (pairs, on) =>
  pairs
    .map(([v, l]) => `<option value="${esc(v)}" ${on === v ? 'selected' : ''}>${esc(l)}</option>`)
    .join('');
function topicSelects() {
  if (!hasTopics()) return '';
  const counted = ([v, l]) => [v, `${l} (${D.series.filter(s => topicIn(s, v)).length})`];
  const groups = {};
  Object.entries(TOPICS).forEach(([k, [name, group]]) =>
    (groups[group] = groups[group] || []).push([k, name])
  );
  groups.Faith.push(...Object.entries(FAITHS).map(([k, name]) => ['faith:' + k, name]));
  const off = state.topic && state.has !== 'no' ? '' : 'disabled';
  return `<label for="topic">What's in it<select id="topic">${optionList([['', 'Any topic']], state.topic)}${Object.entries(
    groups
  )
    .map(
      ([g, items]) => `<optgroup label="${esc(g)}">${optionList(items.map(counted), state.topic)}</optgroup>`
    )
    .join('')}</select></label>
      <label for="has">Show titles<select id="has" ${state.topic ? '' : 'disabled'}>${optionList(
        [
          ['', 'Marked with it'],
          ['no', 'Not marked with it'],
        ],
        state.has
      )}</select></label>
      <label for="amount">How much<select id="amount" ${off}>${optionList(
        Object.entries(AMOUNT_PICK)
          .sort(([a], [b]) => a - b)
          .map(([k, x]) => [k, x[0]]),
        state.amount
      )}</select></label>
      <label for="side">Which side<select id="side" ${off}>${optionList([['', 'Any side'], ...Object.entries(SIDES).map(([k, l]) => [k, 'The story ' + l])], state.side)}</select></label>`;
}
const topicLine = t => [AMOUNT[t.amount], topicSide(t)].filter(Boolean).join(', ');
function topicChip(s) {
  const t = state.topic && topicIn(s, state.topic);
  return t ? `<span class="chip">${esc(`${topicName(t)} · ${topicLine(t)}`)}</span>` : '';
}
// What a judgment rests on, and the fair case on the other side: both or neither, and each with its sources.
function topicWhy(t) {
  if (!t.why || !t.other) return '';
  const part = (name, x) =>
    `<li><b>${name}</b><p>${esc(x.text)}</p><p class="whysrc">Sources: ${x.src.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(srcName(u))}</a>`).join(', ')}</p></li>`;
  return `<details class="evwhy"><summary>Why we say so, and the other side</summary><ul>${part('What it rests on', t.why)}${part('The other side', t.other)}</ul></details>`;
}
function topicBox(s) {
  if (!s.topics) return '';
  return `<section class="agebox" aria-label="What's in it"><p class="eyebrow">What's in it</p>
      <ul class="topics">${s.topics
        .map(
          t =>
            `<li><b>${esc(topicName(t))}</b> <span class="note">${esc(topicLine(t))}</span><br>${esc(t.note)}.${[].concat(t.src || []).map((u, i, all) => ` <a href="${esc(u)}" rel="noopener">Source${all.length > 1 ? ` ${i + 1}` : ''}</a>`).join('')}${topicWhy(t)}</li>`
        )
        .join('')}</ul>
      <p class="note">From summaries and general knowledge, not a line-by-line read. ${TOPIC_LIMITS}</p></section>`;
}
let ALL = [];
const isAdult = s => s.adult === true || s.mdex_rating === 'pornographic';
// Only straight pornography is hidden; every other adult title shows in the 18+ band.
const isHidden = s => s.mdex_rating === 'pornographic' || (s.genres || []).includes('Hentai');
const adultToggle = () =>
  `<label class="check" for="adult"><input id="adult" type="checkbox" ${state.adult ? 'checked' : ''}> Show explicit titles (${ALL.filter(isHidden).length} titles)</label>`;
const SORTS = [
  ['grade', 'Best grade for your tradition'],
  ['gradeWorst', 'Worst grade for your tradition (F to S)'],
  ['push', 'Strongest push first'],
  ['popularity', 'Most read'],
  ['title', 'Title A to Z'],
  ['ageband', 'Youngest age band first'],
  ['level', 'Least mature content'],
  ['levelDesc', 'Most mature content'],
  ['newest', 'Newest first'],
  ['oldest', 'Oldest first'],
  ['depth', 'In-depth entries first'],
];
function sortSeries(list, key, p) {
  const pop = (a, b) => (+b.popularity || 0) - (+a.popularity || 0);
  const gi = s => {
    const f = s.entry && fitFor(s.entry, p);
    return f ? GRADES.indexOf(f.g) : 99;
  };
  const lv = s => (s.entry ? s.entry.overall : null);
  const yr = s => +s.year || 0;
  const cmp =
    {
      grade: (a, b) => gi(a) - gi(b) || pop(a, b),
      gradeWorst: (a, b) => (gi(b) === 99 ? -1 : gi(b)) - (gi(a) === 99 ? -1 : gi(a)) || pop(a, b),
      popularity: pop,
      push: (a, b) => (mainFn(b.entry)?.push ?? -1) - (mainFn(a.entry)?.push ?? -1) || pop(a, b),
      title: (a, b) => (a.title || a.romaji || '').localeCompare(b.title || b.romaji || ''),
      ageband: (a, b) =>
        (BANDS.indexOf(shownAge(a) ?? 'z') + 1 || 9) - (BANDS.indexOf(shownAge(b) ?? 'z') + 1 || 9) ||
        (lv(a) ?? 99) - (lv(b) ?? 99) ||
        pop(a, b),
      level: (a, b) => (lv(a) ?? 99) - (lv(b) ?? 99) || pop(a, b),
      levelDesc: (a, b) => (lv(b) ?? -1) - (lv(a) ?? -1) || pop(a, b),
      newest: (a, b) => yr(b) - yr(a) || pop(a, b),
      oldest: (a, b) => (yr(a) || 9999) - (yr(b) || 9999) || pop(a, b),
      depth: (a, b) =>
        (b.entry && !b.entry.quick ? 2 : b.entry ? 1 : 0) -
          (a.entry && !a.entry.quick ? 2 : a.entry ? 1 : 0) || pop(a, b),
    }[key] || pop;
  return [...list].sort(cmp);
}
const sortSelect = (id, key, skip = []) =>
  `<label for="${id}">Sort by<select id="${id}">${SORTS.filter(([k]) => !skip.includes(k))
    .map(([k, l]) => `<option value="${k}" ${key === k ? 'selected' : ''}>${l}</option>`)
    .join('')}</select></label>`;
// ---- Suggested age bands, derived from mature content scores ----
const BANDS = ['7+', '10+', '13+', '16+', '18+'];
const BAND_CAPS = {
  // highest score allowed in each category for the band
  '7+': {
    Violence: 3,
    'Fear and intensity': 3,
    'Sexuality and romance': 2,
    Language: 2,
    Substances: 2,
    'Mental health and self-harm': 2,
    'Imitable behavior': 3,
  },
  '10+': {
    Violence: 4,
    'Fear and intensity': 5,
    'Sexuality and romance': 3,
    Language: 3,
    Substances: 3,
    'Mental health and self-harm': 4,
    'Imitable behavior': 4,
  },
  '13+': {
    Violence: 6,
    'Fear and intensity': 6,
    'Sexuality and romance': 5,
    Language: 5,
    Substances: 4,
    'Mental health and self-harm': 5,
    'Imitable behavior': 5,
  },
  '16+': {
    Violence: 8,
    'Fear and intensity': 8,
    'Sexuality and romance': 7,
    Language: 8,
    Substances: 7,
    'Mental health and self-harm': 7,
    'Imitable behavior': 7,
  },
};
// The age rule (scripts/codebook/age-rule.md). A score counts in full unless the review says how it is shown: a
// brief mention counts 2 less, a plain account 1 less. Then a band of 16+ or 18+ drops one step when everything
// keeping the title out of the younger band is condemned by the story or shown with its consequences (never for
// strong sexual content). Reviews written before the codebook have no shown or purpose, so for them this is the old rule.
const SHOWN_LESS = { brief: 2, plain: 1 };
const SHOWN_WORDS = { brief: 'mentioned briefly', plain: 'told plainly', dwelt: 'dwelt on or drawn' },
  PURPOSE_WORDS = {
    condemned: 'the story condemns it',
    consequences: 'shown with its consequences',
    neutral: 'no stance',
    thrill: 'played for thrills',
  };
const shownLine = c =>
  SHOWN_WORDS[c.shown] || PURPOSE_WORDS[c.purpose]
    ? `<div class="note" style="font-size:.84rem">${[SHOWN_WORDS[c.shown], PURPOSE_WORDS[c.purpose]]
        .filter(Boolean)
        .map(esc)
        .join('; ')
        .replace(/^./, m => m.toUpperCase())}${c.why_shown ? ': ' + esc(c.why_shown) : ''}</div>`
    : '';
// One label for what the story does with it: the purpose, where the review records one, else the older framing.
const framed = c => (c.score && PURPOSE_WORDS[c.purpose] ? PURPOSE_WORDS[c.purpose].replace(/^./, m => m.toUpperCase()) : c.framing);
const PURPOSEFUL = { condemned: 1, consequences: 1 },
  PURPOSE_FLOOR = '13+'; // the purpose step lowers teen bands only; for young children, what is there counts
const counted = c => Math.max(0, (c.score || 0) - (SHOWN_LESS[c.shown] || 0));
const bandOf = sc =>
  BANDS.find(b => b === '18+' || Object.entries(BAND_CAPS[b]).every(([k, v]) => (sc[k] || 0) <= v));
function ageBand(s) {
  if (!s.entry) return null;
  if (isAdult(s)) return '18+';
  if (s.age_unset) return null;
  // Some older reviews name the category "Sexuality and romance (incl. fan service, ...)".
  const content = (s.entry.content || []).map(c => ({ ...c, category: c.category.split(' (')[0] })),
    sc = {};
  content.forEach(c => (sc[c.category] = counted(c)));
  let i = BANDS.indexOf(bandOf(sc));
  s._purposeDown = false;
  if (i - 1 >= BANDS.indexOf(PURPOSE_FLOOR)) {
    const caps = BAND_CAPS[BANDS[i - 1]];
    const over = content.filter(c => c.category in caps && counted(c) > caps[c.category]);
    if (
      over.length &&
      over.every(
        c => PURPOSEFUL[c.purpose] && !(c.category === 'Sexuality and romance' && (c.score || 0) >= 7)
      )
    ) {
      i--;
      s._purposeDown = true;
    }
  }
  const b = BANDS[i],
    f = s.band_floor && s.band_floor.band; // minimum from strong reader tags (gore, psychosexual, horror...)
  s._floorUp = !!(f && BANDS.indexOf(f) > i);
  const age = s._floorUp ? f : b,
    k = s.age_checked && s.age_checked[0];
  s._checkedUp = !!(k && BANDS.indexOf(k) > BANDS.indexOf(age));
  return s._checkedUp ? k : age;
}
const floorRaised = s => !!(ageBand(s) && s._floorUp);
const AGES = [
  ['6 or under', '7+'],
  ['7 to 9', '7+'],
  ['10 to 12', '10+'],
  ['13 to 15', '13+'],
  ['16 or 17', '16+'],
  ['18 or older', '18+'],
];
// Too little is known to give an age (scripts/manga_ages.py): the page says so and the younger filters leave it out.
const ageUnset = s => !!(s.entry && s.age_unset && !isAdult(s));
const ageNote = s =>
  ageUnset(s)
    ? `<p><strong>We can't give this one an age yet.</strong> ${esc(s.age_unset)} Please look into it before handing it to a younger reader.</p>`
    : ageBand(s) && s._checkedUp
      ? `<p><strong>Raised to ${esc(ageBand(s))} after a second look.</strong> ${esc(s.age_checked[1])}</p>`
      : '';
// The age readers see: the oldest of three. The content age (ageBand), who the title is written for (a gentle book
// for adults is not a read-aloud; scripts/ages/written_for.json) and, where the guide sets publisherMinimum, the
// publisher's own minimum age (manga waits on Christian: it would raise about 300 series). The same rule
// is shown_age() in scripts/catalog_build.py, so the Book Guide lists the age a title's own page shows.
const writtenFor = s => s.written_for || null;
const PUB_BANDS = [[17.5, '18+'], [15, '16+'], [11, '13+'], [9, '10+'], [0, '7+']]; // a publisher's 15+ is our 16+
const pubBand = s => (GUIDE.publisherMinimum && s.pubrating ? PUB_BANDS.find(([age]) => s.pubrating.min_age >= age)[1] : null);
function shownAge(s) {
  const b = ageBand(s);
  return b && [b, writtenFor(s), pubBand(s)].reduce((a, x) => (x && BANDS.indexOf(x) > BANDS.indexOf(a) ? x : a));
}
const bandChip = s => {
  const b = ageBand(s),
    age = shownAge(s);
  if (ageUnset(s)) return `<span class="chip" style="font-weight:700" title="${esc(s.age_unset)}">Age not established</span>`;
  if (!b) return '';
  if (age !== b) {
    const why =
      writtenFor(s) === age
        ? `The youngest readers this ${WORD.item} is made for.`
        : 'The publisher rates it for older readers than our content scores suggest, so we show the older age.';
    return `<span class="chip" style="font-weight:700" title="${esc(why)} Its content alone would suit ages ${esc(b)}.">Ages ${age}</span><span class="chip" title="Suggested from the mature content scores, not a publisher rating">Content alone: ${b}</span>`;
  }
  if (s._checkedUp) return `<span class="chip" style="font-weight:700" title="${esc('Raised after a second look at this review. ' + s.age_checked[1])}">Ages ${b}</span>`;
  return `<span class="chip" style="font-weight:700" title="${floorRaised(s) ? esc('No younger than ' + s.band_floor.band + ' because readers tag it ' + s.band_floor.why.join(', ') + TEXT.bandSource) : (s._purposeDown ? 'One step younger than the scores alone, because the story condemns this content or shows its cost. ' : '') + 'Suggested from the mature content scores, not a publisher rating'}">Ages ${b}</span>`;
};
const BAND_AGE = { '7+': 7, '10+': 10, '13+': 13, '16+': 16, '18+': 18 };
const suitsBand = (s, band) =>
  (!ageUnset(s) || band === '18+') &&
  BANDS.indexOf(shownAge(s)) <= BANDS.indexOf(band) &&
  (!s.pubrating || s.pubrating.min_age <= BAND_AGE[band]);
const pubOlder = s => {
  const b = ageBand(s),
    r = s.pubrating;
  return b && r && r.min_age > BAND_AGE[b];
};
const pubChip = s => {
  const r = s.pubrating;
  if (!r) return '';
  return `<span class="chip" title="The publisher's own age rating for the English edition"${pubOlder(s) ? ' style="color:var(--gF);border-color:currentColor"' : ''}>${esc(r.publisher)}: ${esc(r.rating)}</span>`;
};
const pubLine = s => {
  const r = s.pubrating;
  if (!r) return '<span class="note">' + TEXT.noPubRating + '</span>';
  const name = `${esc(r.publisher)} ${esc(r.rating)}`,
    // Some ratings come from the review itself and have no publisher page to link to yet.
    from = r.url ? `<a href="${esc(r.url)}" rel="noopener">${name}</a>` : `${name}, as given in this review`;
  return `<span class="note">Publisher rating: ${from}.${pubOlder(s) ? ' <strong>The publisher rates it for older readers than our band suggests.</strong>' + (GUIDE.publisherMinimum ? ' We show the older age.' : ' Go with the older age until we check.') : ''}</span>`;
};
const BAND_LEGEND = `<p>Each graded ${WORD.item} gets a <strong>suggested age band</strong>: 7+, 10+, 13+, 16+ or 18+. It comes from the mature content scores. A ${WORD.item} fits a band only if <em>every</em> category is at or under that band's limit:</p>
  <div class="scroll"><table><thead><tr><th>Category</th>${BANDS.slice(0, 4)
    .map(b => `<th class="num">${b}</th>`)
    .join('')}</tr></thead><tbody>${Object.keys(BAND_CAPS['7+'])
    .map(
      k =>
        `<tr><td>${k}</td>${BANDS.slice(0, 4)
          .map(b => `<td class="num">≤ ${BAND_CAPS[b][k]}</td>`)
          .join('')}</tr>`
    )
    .join('')}</tbody></table></div>
  <p>Two things the review records change how a score counts. <strong>How it is shown:</strong> a brief mention counts 2 less and a plain, unlingering account 1 less; anything dwelt on, or drawn on the page, counts in full. <strong>What the story does with it:</strong> when everything that keeps a 16+ or 18+ ${WORD.item} out of the next younger band is condemned by the story or shown with its real cost, the band drops one step. That step never reaches below 13+, where what is on the page matters more than the message, and it never applies to strong sexual content, and the scores and warnings themselves never change. Reviews written before December 2026 don't record these yet, so their scores count in full.</p>
  <p><strong>Drinking:</strong> adults having a drink without getting drunk (a toast, wine at dinner, a pipe) is part of everyday life, so it scores 1 or 2 and fits 7+. It is still listed in the review. Drunkenness at length, a child drinking or smoking, drugs and drunk driving score higher.</p>
  ${TEXT.bandFloor}
  <p>Anything above the 16+ limits, and any title marked adult, is 18+. This is our suggestion, not the publisher's rating, and it does not judge the message: a 13+ ${WORD.item} can still grade D for your tradition. When a ${WORD.item} is flagged "may be understated", treat the band as a minimum.</p>
  <p>Where we have it, the <strong>publisher's own rating</strong> is shown beside our band (for example VIZ "T+ (Older Teen)" or Seven Seas "Teen 13+"). It is read from the publisher's site for VIZ Media, Yen Press and Seven Seas. Kodansha and smaller publishers are not covered yet. When the publisher rates a ${WORD.item} for older readers than our band, the chip is shown in red and ${GUIDE.publisherMinimum ? "the age we show is the publisher's." : 'we suggest going with the older age. The guided results on the opening page leave such ' + WORD.items + ' out of the younger age groups.'}</p>
  ${GUIDE.publisherMinimum ? `<p>The age also takes in <strong>who a ${WORD.item} is made for</strong>. A gentle novel for adults may have nothing mature in it and still not suit a seven-year-old. We show the oldest of the three: the content age, the readers it is made for, and the publisher's age.</p>` : ''}`;
// ---- Simple start: one question at a time, then a short list. Detail opens on tap. ----
const TRAD_GROUPS = [
  ['Christian', 'Christian', 'Any church or denomination'],
  ['Other faiths', 'Another faith', 'Jewish, Muslim, Hindu, Buddhist and more'],
  [
    'Non-theistic and philosophical',
    'Not religious, or a philosophy',
    'Secular, traditional values and others',
  ],
];
const pickedBand = () => (state.age ? (AGES.find(a => a[0] === state.age) || [])[1] : null);
function startList() {
  const p = state.profile,
    band = pickedBand();
  const pool = D.series.filter(
    s =>
      s.entry &&
      (!band || suitsBand(s, band))
  );
  const list = pool
    .filter(inGenre)
    .filter(outlookOk)
    .map(s => ({ s, fit: fitFor(s.entry, p) }))
    .filter(x => x.fit);
  const order = sortSeries(
    list.map(x => x.s),
    state.startSort || 'popularity',
    p
  );
  const pos = new Map(order.map((x, i) => [x, i]));
  list.sort((a, b) => GRADES.indexOf(a.fit.g) - GRADES.indexOf(b.fit.g) || pos.get(a.s) - pos.get(b.s));
  return { pool, list };
}
function card(s, fit) {
  const b = shownAge(s),
    older = pubOlder(s);
  const sub = [GRADE_TEXT[fit.g][0], (s.genres || []).slice(0, 2).join(', '), b ? `Ages ${b}` : ageUnset(s) && 'Age not established']
    .filter(Boolean)
    .map(esc)
    .join(' · ');
  return `<a class="card" href="${link(s)}">${coverImg(s)}
    <span class="cbody"><span class="t">${esc(s.title)}</span>${mfLine(s)}${s.entry.life_message ? `<span class="msg">${esc(s.entry.life_message)}</span>` : ''}<span class="sub">${outlookChip(s)}<span>${sub}</span></span>${older ? `<span class="flag">${esc(s.pubrating.publisher)} rates it ${esc(s.pubrating.rating)}</span>` : ''}</span>
    ${gradeTile(fit.g, fit.prov, 'lg')}</a>`;
}
const findBox = () =>
  `<div class="find"><label for="find" class="${GUIDE.findLabelClass}">${TEXT.findLabel}</label><input id="find" type="search" autocomplete="off" placeholder="${TEXT.findPlaceholder}" value="${esc(state.find || '')}"><div id="findres" class="findres"></div></div>`;
function findResults(q) {
  q = (q || '').trim().toLowerCase();
  if (q.length < 2) return '';
  const hits = ALL.filter(s => !isHidden(s) || state.adult)
    .filter(s => {
      const w = mnorm(q).split(' ').filter(Boolean),
        t = mnorm([s.title, s.romaji, s.native].join(' '));
      return (w.length && w.every(x => t.includes(x))) || (s.native || '').includes(q);
    })
    .sort((a, b) => (+b.popularity || 0) - (+a.popularity || 0))
    .slice(0, 6);
  if (!hits.length)
    return (
      '<p class="note">No match yet. Try another spelling, or <a href="#browse">browse all ' +
      WORD.kinds +
      '</a>.</p>'
    );
  return hits
    .map(s => {
      const f = s.entry && fitFor(s.entry, state.profile);
      return `<a class="hit" href="${link(s)}">${coverImg(s, 'cover sm')}${f ? gradeTile(f.g, f.prov, 'sm') : state.profile ? gradeTile(null, false, 'sm') : ''}<span>${esc(s.title)}${s.year ? ` <span class="count">${esc(s.yearLabel || s.year)}</span>` : ''}${!state.profile && s.entry && mainFn(s.entry) ? (m => `<span class="hitmf"><b>${VERB[m.k].replace('Argues ', '')}</b> ${esc(PLAIN[m.lens] || m.lens)}</span>`)(mainFn(s.entry)) : ''}</span></a>`;
    })
    .join('');
}
const EXPLORE = [
  ['#about', 'About this guide', TEXT.aboutBlurb],
  [
    '#hopeful',
    'Where stories find hope',
    `Family, love, effort, faith, forgiveness and more: browse by where each ${WORD.item} finds hope.`,
  ],
  ['#popular', TEXT.popularName, TEXT.popularBlurb],
  ['#browse', `All ${WORD.kinds}`, TEXT.browseBlurb],
  [
    '#see-in',
    "What's in it",
    `Find ${WORD.items} by topic, such as adoption, faith or war, by how much is there and which side the story takes.`,
  ],
  ['#ideas', 'By philosophy', `Which ${WORD.kinds} lean toward Stoicism, nihilism, faith and more.`],
  [
    '#deep',
    'Family match quiz',
    `Answer a few questions (or all of them) and get ${WORD.kinds} ranked for your family.`,
  ],
  ['#explained', 'Glossary', 'Every tradition, philosophy and culture in plain words.'],
  [
    '#numbers',
    'By the numbers',
    `Grade spreads, the lowest-rated ${WORD.kinds} for your tradition, the most divisive ${WORD.items} and how traditions compare.`,
  ],
  ['#method', 'How we grade', 'What the grades, age bands and labels mean.'],
];
const explore = () => EXPLORE.filter(([h]) => h !== '#see-in' || hasTopics());
const exploreCards = () =>
  `<section class="stack" style="gap:10px"><h2>More ways to explore</h2><div class="explore">${explore()
    .map(([h, t, d]) => `<a href="${h}"><strong>${t}</strong><span>${d}</span></a>`)
    .join('')}</div></section>`;
function shelf() {
  const band = pickedBand() || '10+',
    p = state.profile;
  const pick = D.series
    .filter(
      s =>
        s.entry &&
        s.cover &&
        !isAdult(s) &&
        suitsBand(s, band)
    )
    .sort((a, b) => (+b.popularity || 0) - (+a.popularity || 0))
    .slice(0, 14);
  if (!pick.length) return '';
  return `<section class="shelfwrap"><div class="shelfhead"><h2>On the shelf right now</h2><a class="back" href="#popular">See all</a></div>
    <div class="shelf">${pick
      .map(s => {
        const f = state.picked ? fitFor(s.entry, p) : null;
        return `<a href="${link(s)}"><span class="bk">${coverImg(s, '', 'medium')}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span><span class="tt">${esc(s.title)}</span></a>`;
      })
      .join('')}</div>
    <p class="note">Popular ${WORD.items} suited to ages ${esc(band)}${pickedBand() ? '' : ' and up'}. Tap a cover for what it teaches and why.</p></section>`;
}
// ---- Start page: content first. Search, two small selectors, then shelves of covers grouped by what each story argues. ----
function tile(s) {
  const f = s.entry && fitFor(s.entry, state.profile),
    m = mainFn(s.entry);
  return `<a class="tl" href="${link(s)}"><span class="bk">${coverImg(s, '', 'medium')}${f ? gradeTile(f.g, f.prov, 'sm') : ''}</span><span class="tt">${esc(s.title)}</span>${m ? `<span class="tm k-${m.k}"><b>${VERB[m.k].replace('Argues ', '')}</b> ${esc(PLAIN[m.lens] || m.lens)}</span><span class="tp"><span class="pb"><span style="width:${m.push * 10}%"></span></span>${pushLabel(m.push)} push</span>` : ''}</a>`;
}
function startPool() {
  const band = pickedBand();
  return D.series.filter(
    s =>
      s.entry &&
      s.cover &&
      (!band || suitsBand(s, band))
  );
}
const pop = (a, b) => (+b.popularity || 0) - (+a.popularity || 0);
let SHOWN = new Set();
function shelfRow(title, sub, list, more) {
  list = list.filter(s => !SHOWN.has(s)).slice(0, 16);
  if (list.length < 4) return '';
  list.forEach(s => SHOWN.add(s));
  return `<section class="shelfwrap"><div class="shelfhead"><div><h2>${title}</h2>${sub ? `<p class="note">${sub}</p>` : ''}</div>${more ? `<a class="back" href="${more}">See all</a>` : ''}</div><div class="shelf">${list.map(tile).join('')}</div></section>`;
}
function viewStart() {
  const p = state.profile,
    pool = startPool();
  SHOWN = new Set();
  const ages = [['', 'Every age'], ...AGES.map(([a]) => [a, a])];
  let h = `<div class="stack" style="gap:32px"><section class="hero slim"><div class="hero-grid"><div class="intro"><h1>${TEXT.headline}</h1>
    <p class="lede">${TEXT.lede}</p><p class="whatis">Every ${WORD.item} is described the same way for everyone: what it holds up as good, what it pushes against, and what's on the page. Pick your family's tradition if you'd like a grade. <a href="#about">About this guide</a></p></div>
    ${GUIDE.startHero}</div>
    <div class="finder">${findBox()}<div class="sel"><label for="profile" class="trad">Your tradition (optional)${profileSelect('profile', p)}</label>
    <label for="agesel">Reader's age<select id="agesel">${ages.map(([v, l]) => `<option value="${esc(v)}" ${(state.age || '') === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div></div></section>`;
  const byPop = [...pool].sort(pop);
  h += shelfRow(
    'Popular right now',
    'The most-read ' + WORD.items + ', with your grade on each cover.',
    byPop,
    '#popular'
  );
  const hc = {};
  pool.forEach(s => {
    if (s.hope) hc[s.hope] = (hc[s.hope] || 0) + 1;
  });
  h += `<section class="shelfwrap"><div class="shelfhead"><div><h2>Where these stories find hope</h2><p class="note">Every analyzed ${WORD.item} is tagged with what it holds out as the way through.</p></div></div><nav class="morelinks hopes" aria-label="Browse by where a story finds hope">${HOPE_ORDER.filter(
    k => hc[k]
  )
    .map(
      k =>
        `<a href="#see-hope-${k}" title="${esc(HOPE[k][1])}">${esc(k === 'N' ? 'Little hope (tragedies)' : HOPE[k][0])} <span>${hc[k]}</span></a>`
    )
    .join('')}</nav></section>`;
  const fit = byPop
    .map(s => ({ s, f: fitFor(s.entry, p) }))
    .filter(x => x.f && (x.f.g === 'S' || x.f.g === 'A'))
    .map(x => x.s);
  h += shelfRow(
    `Strong fits for ${esc(p === 'Christian (any)' ? 'Christian families' : p)}`,
    "Graded S or A by your tradition's own teaching.",
    fit,
    null
  );
  const groups = {};
  byPop.forEach(s => {
    const m = mainFn(s.entry);
    if (m && m.k !== 'explores') (groups[m.k + ':' + m.lens] = groups[m.k + ':' + m.lens] || []).push(s);
  });
  Object.entries(groups)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 6)
    .forEach(([k, list]) => {
      const [d, l] = k.split(':');
      h += shelfRow(
        `${d === 'for' ? 'Argues for' : 'Argues against'} ${esc(PLAIN[l] || l)}`,
        '',
        list,
        '#see-mf-' + encodeURIComponent(k)
      );
    });
  h += `<nav class="morelinks" aria-label="More ways to explore">${explore()
    .map(([hr, tt]) => `<a href="${hr}">${tt}</a>`)
    .join('')}</nav>`;
  return h + `</div>`;
}
function genreSelect(pool) {
  const c = {};
  pool.forEach(s => (s.genres || []).forEach(g => (c[g] = (c[g] || 0) + 1)));
  return `<select id="genre"><option value="">All genres</option>${Object.keys(c)
    .sort((a, b) => c[b] - c[a])
    .map(g => `<option value="${esc(g)}" ${state.genre === g ? 'selected' : ''}>${esc(g)} (${c[g]})</option>`)
    .join('')}</select>`;
}

let MOREFX = null;
const moreFilters = (active, body) => {
  const n = active.filter(Boolean).length,
    open = MOREFX ?? n > 0;
  return `<details class="morefilters" ${open ? 'open' : ''}><summary>More filters${n ? ` <span class="fxn">${n} on</span>` : ''}</summary><div class="ctl-more">${body}</div></details>`;
};
function viewBrowse() {
  const allPubs = [...new Set(D.series.flatMap(pubs))].sort(),
    suits = AGES.find(a => a[0] === state.suits);
  let list = D.series.filter(s => {
    if (!inGenre(s)) return false;
    if (state.analyzed && !s.entry) return false;
    if (state.maxLevel !== 'any' && !(s.entry && s.entry.overall <= +state.maxLevel)) return false;
    if (state.hope && !outlookOk(s)) return false;
    if (state.mf && !mfOk(s)) return false;
    if (state.pub && !pubs(s).includes(state.pub)) return false;
    if (!topicOk(s)) return false;
    if (suits && !(s.entry && suitsBand(s, suits[1]))) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      if (
        ![s.title, s.romaji, s.native, ...(s.creators || []).map(c => c.name)].some(x =>
          (x || '').toLowerCase().includes(q)
        )
      )
        return false;
    }
    return true;
  });
  const p = state.profile;
  list = sortSeries(list, state.sort, p);
  return `<div class="stack"><div class="stack" style="gap:8px"><h1>All ${WORD.kinds}</h1>
    <p class="lede">${TEXT.browseLede} Each analyzed ${WORD.item} opens with what it argues about life. Grades are shown for <strong>${esc(pName(p))}</strong>; change that on <a href="#start">${TEXT.findNav}</a>.</p></div>
    <div class="controls" role="search">
      <div class="ctl-main"><label for="q" class="grow">Search title or creator<input id="q" type="search" value="${esc(state.q)}" placeholder="e.g. Frieren, Oda"></label>
      ${sortSelect('sort', state.sort)}</div>
      ${moreFilters(
        [
          state.mf,
          state.hope,
          hasTopics() && state.topic,
          suits,
          state.maxLevel !== 'any',
          state.pub,
          state.analyzed,
          state.adult,
        ],
        `${mfSelect('mf2')}${outlookSelect('olk2')}
      ${topicSelects()}
      <label for="suits">Suits a reader aged<select id="suits">${optionList([['', 'Any age'], ...AGES.map(([a]) => [a, a])], state.suits || '')}</select></label>
      <label for="lvl">Mature content at most<select id="lvl">${['any', 4, 6, 8].map(v => `<option value="${v}" ${String(state.maxLevel) === String(v) ? 'selected' : ''}>${v === 'any' ? 'Any' : v + ' / 10'}</option>`).join('')}</select></label>
      <label for="pub">English publisher<select id="pub"><option value="">All</option>${allPubs.map(x => `<option ${state.pub === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
      <label class="check" for="an"><input id="an" type="checkbox" ${state.analyzed ? 'checked' : ''}> Analyzed only</label>${adultToggle()}`
      )}</div>
    ${genreBar(D.series)}
    <p class="count">${list.length} of ${D.series.length} ${WORD.items} · ${D.series.filter(s => s.entry).length} analyzed so far${state.topic && hasTopics() ? `. ${TOPIC_LIMITS}` : ''}</p>
    <div class="list">${
      list
        .map(s => {
          const fit = s.entry && fitFor(s.entry, p);
          return row(s, fit ? gradeTile(fit.g, fit.prov, 'lg') : gradeTile(null, false, 'lg'));
        })
        .join('') || '<p class="empty">No ' + WORD.items + ' match. Clear the search, or change a filter.</p>'
    }</div></div>`;
}

// ---- Folkways and cultural values (optional layer) ----
const QUIZ = [
  ['If someone insults my family in public, it should be answered, not ignored.', 0, 1],
  ['Children should be taught to settle fights through teachers or rules, not on their own.', 0, -1],
  ['A good community has clear rules that everyone is expected to follow.', 1, -1],
  ['People should be left alone to live as they choose as long as they harm no one.', 1, 1],
  ['I would bend a rule to help a family member before I would for a stranger.', 2, 1],
  ['Elders and leaders deserve respect because of their position, not only because they earned it.', 3, 1],
  ['Decisions in a group work best when everyone has an equal say.', 3, -1],
  ["Our family's traditions and faith should guide how my children live.", 4, -1],
  ['Hard work and financial security matter more than self-expression.', 5, -1],
  ['Being free to be yourself, and tolerant of others who differ, matters most.', 5, 1],
];
const AGREE = ['Strongly disagree', 'Disagree', 'Not sure', 'Agree', 'Strongly agree'];
let VALS = null,
  VALS_SAVED = false,
  QANS = {},
  HER = new Set();
try {
  const v = JSON.parse(localStorage.getItem('mwg-values') || 'null');
  if (v && v.pos) {
    VALS = v;
    VALS_SAVED = true;
  }
} catch (e) {}
const dist = (a, b) => Math.sqrt(a.reduce((t, x, i) => t + (x - b[i]) ** 2, 0));
const nearest = (pos, n = 3) =>
  (D.clusters || [])
    .map(c => ({ c, d: dist(pos, c.pos) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n);
function quizScore() {
  const sums = Array(6).fill(0),
    cnt = Array(6).fill(0);
  QUIZ.forEach(([, dim, dir], i) => {
    const a = QANS[i];
    if (a == null) return;
    const v = a * 2.5;
    sums[dim] += dir > 0 ? v : 10 - v;
    cnt[dim]++;
  });
  return sums.map((t, i) => (cnt[i] ? Math.round((t / cnt[i]) * 10) / 10 : 5));
}
const dimBar = (name, v) => {
  const [l, r] = name.split(' vs ');
  return `<tr><td>${esc(name)}</td><td class="num" style="min-width:150px"><div style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--muted)"><span>${esc(l)}</span><span>${esc(r)}</span></div><div style="position:relative;height:8px;border-radius:4px;background:var(--line,#ddd)"><span style="position:absolute;top:-3px;left:calc(${v * 10}% - 7px);width:14px;height:14px;border-radius:50%;background:var(--ink)"></span></div></td><td class="num">${v}</td></tr>`;
};
function viewValues() {
  const cl = D.clusters || [];
  const groups = [...new Set(cl.map(c => c.group))];
  const res = VALS
    ? VALS.suggest
      ? VALS.suggest.map(n => ({ c: cl.find(x => x.name === n) })).filter(x => x.c)
      : nearest(VALS.pos)
    : [];
  const fw = D.series.filter(s => s.entry?.folkways);
  const close = VALS
    ? fw
        .map(s => {
          const f = s.entry.folkways.dims;
          const pos = D.dims.map(d => f[d]?.pos ?? 5);
          return { s, d: dist(VALS.pos, pos) };
        })
        .sort((a, b) => a.d - b.d)
    : [];
  return `<div class="stack" style="max-width:80ch"><div class="stack" style="gap:8px"><h1>Family match quiz: quick version</h1>
  <p class="note"><a href="#deep">Back to the full Family match quiz</a></p>
  <p class="lede">An optional layer about everyday values: honor, order, family loyalty, rank, tradition and self-expression. It compares a series' values with yours, separate from religion. The quiz uses values only. You can also start from a region or a cultural heritage your family identifies with; that only suggests a starting point and never describes your family. No cluster is better than another.</p></div>
  <section class="panel"><h2>Take the 2-minute quiz</h2><p class="note">Ten statements. Answer as your household lives, not as you think you should. Nothing is stored unless you choose to save.</p>
  <ol class="stack" style="gap:14px;padding-left:1.2em">${QUIZ.map(([q], i) => `<li><p style="margin:0 0 6px">${esc(q)}</p><div style="display:flex;flex-wrap:wrap;gap:6px">${AGREE.map((a, j) => `<label class="chip" style="cursor:pointer"><input type="radio" name="q${i}" value="${j}" data-q="${i}" ${QANS[i] === j ? 'checked' : ''}> ${a}</label>`).join('')}</div></li>`).join('')}</ol>
  <p><button id="quizgo" class="pill">See my closest clusters</button></p></section>
  <section class="panel"><h2>Or pick a region or culture you know</h2><label for="clpick" class="eyebrow">Cluster</label>
  <select id="clpick"><option value="">Choose…</option>${groups
    .map(
      g =>
        `<optgroup label="${esc(g)}">${cl
          .filter(c => c.group === g)
          .map(c => `<option ${VALS?.label === c.name ? 'selected' : ''}>${esc(c.name)}</option>`)
          .join('')}</optgroup>`
    )
    .join('')}</select>
</section>
  ${
    (D.heritage || []).length
      ? `<section class="panel"><h2>Or start from a cultural heritage</h2><p>Which cultural heritage does your family identify with? (optional, choose any)</p>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${D.heritage.map((h, i) => `<label class="chip" style="cursor:pointer"><input type="checkbox" data-h="${i}" ${HER.has(i) ? 'checked' : ''}> ${esc(h.name)}</label>`).join('')}</div>
  <p class="note">Mixed or multiple heritages: choose several and we average them. American with no particular heritage: pick a region above instead.</p>
  <p class="note">This is a common starting point for families with this heritage, not a description of yours. Adjust it, or take the quiz.</p></section>`
      : ''
  }
  <p class="note">Or <a href="#start">skip this</a>. The rest of the guide works without it.</p>
  ${
    VALS
      ? `<section class="panel" id="valres"><h2>Your values profile${VALS.label ? `: ${esc(VALS.label)}` : ''}</h2><div class="scroll"><table><tbody>${D.dims.map((d, i) => dimBar(d, VALS.pos[i])).join('')}</tbody></table></div>
    ${VALS.heritage ? '<p class="note">This is a common starting point for families with this heritage, not a description of yours. Adjust it, or take the quiz.</p>' : ''}<h3>${VALS.suggest ? 'Suggested starting clusters' : 'Closest clusters'}</h3><ul>${res.map(({ c, d }) => `<li><strong>${esc(c.name)}</strong> <span class="note">(${esc(c.group)})</span>${d != null && d > 3.5 ? ' <span class="chip" title="Your answers sit some way from every cluster">weak match</span>' : ''}: ${esc(c.values)}</li>`).join('')}</ul>
    <p class="note">A suggestion only. Cluster positions are drafts from ${[...new Set(res.map(r => r.c.source))].map(esc).join('; ')}, still being checked.</p>
    <p>${VALS_SAVED ? '<button id="valclear" class="pill">Forget my answers on this device</button>' : '<button id="valsave" class="pill">Save on this device</button>'}</p></section>
    <section class="panel"><h2>${WORD.Items} closest to your values</h2>${
      close.length
        ? `<div class="list">${close
            .slice(0, 30)
            .map(({ s, d }) =>
              row(
                s,
                `<span class="grade lg" title="Distance">${(10 - Math.min(10, d / Math.sqrt(6))).toFixed(1)}</span>`,
                ''
              )
            )
            .join(
              ''
            )}</div><p class="note">The number is closeness from 0 to 10. It describes, it does not recommend.</p>`
        : '<p class="note">' +
          WORD.Items +
          ' are still being placed on these values. Check back as entries are added.</p>'
    }</section>`
      : ''
  }
  <details class="panel"><summary><strong>All clusters and their positions</strong></summary><p class="note">Each bar shows where a group sits between two opposite values. The dot near the left word means that group leans strongly toward it; near the middle means balanced. These positions are our estimates from each book's description of the group, not scores printed in the books, and have not yet been checked line by line. Read them as rough leanings: a one-point difference means nothing.</p>
  <div class="clgrid">${cl
    .map(
      c =>
        `<div class="clc"><h3>${esc(c.name)} <span class="note">${esc(c.group)}</span></h3><p>${esc(c.values)}</p>${D.dims
          .map((d, i) => {
            const [l, r] = d.split(' vs ');
            const v = c.pos[i];
            return `<div class="db" title="${esc(d)}: ${v} of 10"><span${v <= 4 ? ' class="on"' : ''}>${esc(l)}</span><span class="tr"><i style="left:${v * 10}%"></i></span><span${v >= 6 ? ' class="on"' : ''}>${esc(r)}</span></div>`;
          })
          .join('')}<div class="note" style="font-size:.8rem">${esc(c.source)}</div></div>`
    )
    .join('')}</div>
  <p class="note"> Sources: Fischer, Albion's Seed (1989); Woodard, American Nations (2011); the Inglehart-Welzel cultural map (World Values Survey).</p></details></div>`;
}
function folkwaysPanel(e) {
  const f = e.folkways;
  if (!f) return '';
  return `<section class="panel"><h2>Folkways and cultural values</h2><p class="note">Where the story's everyday values sit, 0 to 10 between the two words. A description, not a judgment.</p>
  <div class="scroll"><table><tbody>${D.dims
    .filter(d => f.dims[d])
    .map(d =>
      dimBar(d, f.dims[d].pos).replace(
        '</tr>',
        `</tr><tr><td colspan="3" class="note" style="font-size:.84rem">${esc(f.dims[d].evidence)}</td></tr>`
      )
    )
    .join('')}</tbody></table></div>
  ${
    f.closest.length
      ? `<p><strong>Closest clusters:</strong> ${f.closest
          .map(n => {
            const c = (D.clusters || []).find(x => x.name === n);
            const pos = D.dims.map(d => f.dims[d]?.pos ?? 5);
            const d = c ? dist(pos, c.pos) : 0;
            return (
              esc(n) +
              (d > 3.5
                ? ' <span class="chip" title="The story sits some way from this cluster">weak match</span>'
                : '')
            );
          })
          .join(', ')}. <a href="#values">Compare with your family</a></p>`
      : ''
  }
  ${f.japan ? `<p class="note"><strong>Japanese source culture:</strong> ${esc(f.japan)}</p>` : ''}</section>`;
}

function viewPopular() {
  const p = state.profile,
    n = +(state.popN || 50);
  const ranked = [...D.series]
    .sort((a, b) => (+b.popularity || 0) - (+a.popularity || 0))
    .filter(inGenre)
    .slice(0, n)
    .filter(outlookOk)
    .filter(mfOk);
  const rank = new Map(ranked.map((x, i) => [x, i + 1]));
  const top = sortSeries(ranked, state.popSort || 'popularity', p);
  return `<div class="stack"><div class="stack" style="gap:8px"><h1>${TEXT.popularName}</h1>
    <p class="lede">${TEXT.popularLede} Each shows its grade for your tradition, so you can see where the ${WORD.items} kids are talking about stand.</p></div>
    <div class="controls"><div class="ctl-main"><label for="profile3" class="grow">Grades for${profileSelect('profile3', p)}</label>
      <label for="popn">Show<select id="popn">${[25, 50, 100, 250].map(v => `<option value="${v}" ${n === v ? 'selected' : ''}>Top ${v}</option>`).join('')}</select></label>${sortSelect('psort', state.popSort || 'popularity')}</div>
      ${moreFilters([state.mf, state.hope, state.adult], `${mfSelect('mf3')}${outlookSelect('olk3')}${adultToggle()}`)}</div>
    ${genreBar(D.series)}
    <ol class="list" style="list-style:none;padding:0">${top
      .map((s, i) => {
        const fit = s.entry && fitFor(s.entry, p);
        const deep = s.entry && !s.entry.quick;
        return `<li class="prow"><span class="count rank">#${rank.get(s)}</span><div style="flex:1;min-width:0">${row(s, fit ? gradeTile(fit.g, fit.prov, 'lg') : gradeTile(null, false, 'lg'), '', deep ? '<span class="chip" style="border-color:var(--ink);font-weight:700">In-depth entry</span>' : '')}</div></li>`;
      })
      .join('')}</ol>
    <p class="note">${TEXT.popularNote} "In-depth entry" marks ${WORD.items} with a full analysis; the rest are quick reads or waiting for analysis.</p></div>`;
}
function viewIdeas() {
  const names = [
    ...new Set([...D.lenses, ...D.series.flatMap(s => (s.entry?.lenses || []).map(l => l.lens))]),
  ]
    .filter(Boolean)
    .sort();
  const all = [],
    p = state.profile;
  D.series.forEach(s =>
    (s.entry?.lenses || [])
      .filter(l => l.lens === state.idea)
      .forEach(l => all.push({ s, l, c: closeness(l), d: dirOf(l.stance) }))
  );
  const key = IDEA_SORTS.some(([k]) => k === state.ideaSort) ? state.ideaSort : 'close';
  const byGrade = key === 'grade' || key === 'gradeWorst';
  const dir = IDEA_DIRS.some(([k]) => k === state.ideaDir) ? state.ideaDir : '';
  const rows = sortIdeaRows(dir ? all.filter(r => r.d === dir) : all, key, p);
  const cnt = k => all.filter(r => r.d === k).length;
  const mine = byGrade
    ? s => {
        const f = s.entry && fitFor(s.entry, p);
        return `<span class="chip" style="font-weight:700" title="${f ? esc(GRADE_TEXT[f.g][0]) : 'Not graded yet'} for ${esc(pName(p))}">Your grade (${esc(pName(p))}): ${f ? f.g : '–'}</span>`;
      }
    : () => '';
  return `<div class="stack"><div class="stack" style="gap:8px"><h1>By philosophy</h1>
    <p class="lede">Pick a philosophy or worldview to see which ${WORD.kinds} sit closest to it. S means the story strongly affirms it, C means it explores the idea without settling, and D or F means it critiques it.</p></div>
    <div class="controls"><div class="ctl-main ideas-ctl"><label for="idea" class="grow">Philosophy or worldview<select id="idea">${(() => {
      const LG = window.LENS_GROUPS || [],
        seen = new Set(),
        opt = l => {
          seen.add(l);
          return `<option ${state.idea === l ? 'selected' : ''}>${esc(l)}</option>`;
        };
      const gs = LG.map(([g, ls]) => {
        const xs = ls.map(x => x[0]).filter(l => names.includes(l));
        return xs.length ? `<optgroup label="${esc(g)}">${xs.map(opt).join('')}</optgroup>` : '';
      }).join('');
      const rest = names.filter(l => !seen.has(l));
      return gs + (rest.length ? `<optgroup label="Other">${rest.map(opt).join('')}</optgroup>` : '');
    })()}</select></label>
      <label for="isort">Sort by<select id="isort">${IDEA_SORTS.map(([k, l]) => `<option value="${k}" ${key === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label for="idir">Stance<select id="idir">${IDEA_DIRS.map(([k, l]) => `<option value="${k}" ${dir === k ? 'selected' : ''}>${l} (${k ? cnt(k) : all.length})</option>`).join('')}</select></label>
      ${byGrade ? `<label for="profile4">Grades for${profileSelect('profile4', p)}</label>` : ''}</div></div>
    <p class="note" aria-live="polite" style="margin:0">${rows.length} of ${all.length} ${WORD.items}${dir ? ' · ' + esc(IDEA_DIRS.find(([k]) => k === dir)[1].toLowerCase()) + ' only' : ''}</p>
    <div class="list">${rows.map(({ s, l, c }) => row(s, gradeTile(c, false, 'lg'), `<div class="sub" style="margin-top:4px">${esc(l.label)}: strength ${l.strength} / 10, ${esc(l.stance.toLowerCase())}</div>`, mine(s))).join('') || `<p class="empty">${all.length ? 'No ' + WORD.items + ' take this stance on it yet.' : 'No analyzed ' + WORD.items + ' engage this one yet.'}</p>`}</div>
    <p class="note">Only analyzed ${WORD.items} appear. The list of philosophies will keep growing.</p></div>`;
}
// Sorting for the By philosophy list. Rows are {s: title, l: its lens entry for the chosen philosophy, c: closeness grade, d: for/explores/against}.
const IDEA_SORTS = [
  ['close', 'Closest match (S to F)'],
  ['far', 'Least match (F to S)'],
  ['strength', 'Strongest on this idea'],
  ['stance', 'Stance: affirms first'],
  ['push', 'Strongest push first'],
  ['grade', 'Your grade, best first'],
  ['gradeWorst', 'Your grade, worst first'],
  ['level', 'Least mature content'],
  ['popularity', 'Most read'],
  ['title', 'Title A to Z'],
  ['newest', 'Newest first'],
];
const IDEA_DIRS = [
  ['', 'All stances'],
  ['for', 'Affirms'],
  ['explores', 'Explores'],
  ['against', 'Argues against'],
];
function sortIdeaRows(rows, key, p) {
  const ci = r => GRADES.indexOf(r.c),
    st = r => r.l.strength || 0;
  const close = (a, b) => ci(a) - ci(b) || st(b) - st(a);
  const base = [...rows].sort(close); // the original order, and the tie-break for everything else
  if (key === 'close') return base;
  if (key === 'far') {
    // The strongest critique comes first, and the strongest support last
    const push = r => (r.d === 'against' ? -st(r) : st(r));
    return base.sort((a, b) => ci(b) - ci(a) || push(a) - push(b));
  }
  if (key === 'strength') return base.sort((a, b) => st(b) - st(a));
  if (key === 'stance') {
    const o = { for: 0, explores: 1, against: 2 };
    return base.sort((a, b) => o[a.d] - o[b.d] || st(b) - st(a));
  }
  const pos = new Map(
    sortSeries(
      base.map(r => r.s),
      key,
      p
    ).map((s, i) => [s, i])
  );
  return base.sort((a, b) => pos.get(a.s) - pos.get(b.s));
}

let R = null,
  RLOAD = null,
  WHY = null,
  CUR = null;
// Guides with GUIDE.entryFiles keep each series' graded reasons in series/<id>.json (see loadOne) and every
// tradition's grading guide in frames.json, so the reasons never need the whole catalog.
const ONE_R = {};
const loadReasons = () =>
  RLOAD ||
  (RLOAD = (
    GUIDE.entryFiles
      ? fetch('frames.json', { cache: 'no-cache' })
          .then(r => r.json())
          .then(frames => ({ frames, entries: ONE_R }))
      : fetch('reasons.json', { cache: 'no-cache' })
          .then(r => r.json())
          .then(realignReasons)
  )
    .then(renameReasons)
    .then(d =>
      TLOAD.then(t => {
        if (t) d.frames[t.name] = t.guide;
        return d;
      })
    )
    .then(d => {
      R = d;
      return d;
    })
    .catch(() => {
      RLOAD = null;
      return null;
    }));
// One series' long write-up (series/<id>.json, made by scripts/guide_slim.py): the fields the slim catalog leaves
// out, merged into the entry already on the page, and that series' graded reasons.
const ONE = new Map(),
  ONE_DONE = new Set(),
  ONE_FAIL = new Set();
function mergeOne(s, x) {
  const e = s.entry;
  if (!e) return;
  Object.assign(e, x.more || {});
  Object.assign(s, x.series || {});
  const fx = {};
  Object.entries(x.frames || {}).forEach(([n, v]) => (fx[FRAME_RENAME[n] || n] = v));
  (e.frames || []).forEach(f => {
    const v = fx[f.frame];
    if (v) for (const k in v) if (!(k in f)) f[k] = v[k];
  });
  if (x.why) addShown(e, null, x.why);
  // The evidence for its philosophy tags (scripts/manga_evidence.py)
  for (const [n, v] of Object.entries(x.tags || {})) {
    const tag = (e.lenses || []).find(l => l.lens === (LENS_RENAME[n] || n));
    if (tag) Object.assign(tag, v);
  }
  if (x.reason && e.slug) ONE_R[e.slug] = renameReasons({ entries: { [e.slug]: x.reason } }).entries[e.slug];
}
function loadOne(id) {
  id = String(id);
  if (!ONE.has(id))
    ONE.set(
      id,
      Promise.all([
        fetch(`series/${encodeURIComponent(id)}.json`, { cache: 'no-cache' }).then(r =>
          r.ok ? r.json() : Promise.reject(new Error(r.status))
        ),
        loadReasons(),
      ])
        .then(([x]) => {
          const s = ALL.find(v => String(v.id) === id);
          if (s) mergeOne(s, x);
          ONE_DONE.add(id);
          ONE_FAIL.delete(id);
          return true;
        })
        .catch(() => {
          ONE.delete(id);
          ONE_FAIL.add(id);
          return false;
        })
    );
  return ONE.get(id);
}
const TOPIC_WORDS = [
  [
    'Same-sex relationships and gender identity',
    /same-sex|\bgay\b|lesbian|boys' love|girls' love|\bBL\b|\byuri\b|transgender|gender identity|cross-?dress|LGBT|shounen ai|shoujo ai|(between|among) (two )?(men|boys|males|women|girls)\b/i,
  ],
  [
    'Sexuality, nudity and modesty',
    /sex|nud|fan ?service|modest|lust|chastit|purity|ecchi|suggestive|underwear|harem|kiss|romance|erotic|titillat|revealing art|drawn to one lead/i,
  ],
  [
    'Violence, war and revenge',
    /violen|kill|murder|\bwar\b|revenge|vengean|fight|battle|gore|blood|tortur|bully/i,
  ],
  [
    'Magic, occult and spirits',
    /magic|occult|demon|devil|spirit|curse|sorcer|witch|ghost|yokai|summon|necromanc|spell|supernatural/i,
  ],
  [
    'Other religions and gods shown',
    /\bgods?\b|godd?ess|deit|shrine|religio|idol|\bkami\b|\bcult\b|pantheon|reincarnat/i,
  ],
  [
    'Death, afterlife and suicide',
    /\bdeath|\bdie[sd]?\b|dying|afterlife|suicid|self-harm|resurrect|grief|mourn/i,
  ],
  ['Lying and deception', /\blie\b|\blies\b|lying|decei|decept|manipulat|trick|fraud|scheme|secret identit/i],
  ['Authority, parents and rebellion', /authorit|rebel|obedien|disobe|elders|govern|\blaw\b|teacher|defian/i],
  [
    'Gender roles and family',
    /family|marriage|marri|wife|husband|mother|father|parent|gender role|complementar|household/i,
  ],
  ['Alcohol', /alcohol|drink|drunk|\bsake\b|beer|wine/i],
  ['Tobacco and drugs', /drug|smok|tobacco|cigarette|narcotic/i],
  ['Language and blasphemy', /profan|swear|blasphem|crude|vulgar|language/i],
];
const CAT_TOPIC = {
  Violence: ['Violence, war and revenge', 4],
  'Sexuality and romance': ['Sexuality, nudity and modesty', 4],
  Language: ['Language and blasphemy', 4],
  Substances: ['Alcohol', 3],
  'Mental health and self-harm': ['Death, afterlife and suicide', 5],
};
function topicsFor(e, f, talk) {
  const text = [f.aligns, f.concerns, talk].join(' '),
    hits = new Map();
  TOPIC_WORDS.forEach(([t, re], i) => {
    const m = text.match(new RegExp(re.source, 'gi'));
    if (m) hits.set(t, m.length * 10 - i);
  });
  (e.content || []).forEach(c => {
    const x = CAT_TOPIC[c.category];
    if (x && (c.score || 0) >= x[1]) hits.set(x[0], (hits.get(x[0]) || 0) + c.score);
  });
  return [...hits.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(x => x[0]);
}
const CONCERN_TEXT = {
  Minor: 'little to raise about what is shown',
  Discuss: 'what is shown is worth talking through',
  Significant: 'many families in this tradition would hold off or read together',
};
// Traditions given one answer for a title: the same grade, depiction concern and reasons, word for word. They were
// written together, not one by one, so the page says so and lists the answer once.
const sameAnswer = (a, b) =>
  ['grade', 'weight', 'aligns', 'concerns'].every(k => (a[k] || '') === (b[k] || ''));
// Only for guides that set `GUIDE.sharedAnswers`: elsewhere each tradition was graded by itself.
const sharers = (e, f) =>
  GUIDE.sharedAnswers && (f.aligns || f.concerns) ? e.frames.filter(x => sameAnswer(x, f)) : [f];
const andList = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const mostChurches = fs => fs.filter(f => CHRISTIAN.includes(f.frame)).length > CHRISTIAN.length / 2;
// Every answer once: the churches' shared one first, then the churches that differ, then everyone else
function answerRows(e) {
  const rows = [];
  e.frames.forEach(f => {
    if (!rows.some(r => r.includes(f))) rows.push(sharers(e, f));
  });
  const rank = r => (mostChurches(r) ? 0 : r.some(f => CHRISTIAN.includes(f.frame)) ? 1 : 2);
  return rows
    .map((r, i) => [r, i])
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(x => x[0]);
}
function sharedNote(e, f) {
  const r = sharers(e, f);
  if (r.length < 2) return '';
  const who = mostChurches(r)
    ? `most Christian churches (${r.length} of ${CHRISTIAN.length})`
    : andList(r.map(x => esc(x.frame)));
  return `<p class="note shared">This is one answer written for ${who} together. We have not graded ${esc(f.frame)} on its own for this ${WORD.item}.</p>`;
}
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
function whyTradition(s, name, open) {
  const e = s.entry,
    f = e.frames.find(x => x.frame === name);
  const g = f ? provisional(f) : { g: null },
    G = R && R.frames[name],
    deep = !e.quick && R && R.entries[e.slug];
  const talk = deep && deep.talking[name];
  if (!f || !g.g)
    return `<details class="why-t" ${open ? 'open' : ''}><summary>${gradeTile(null, false, 'sm')} <b>${esc(name)}</b> <span class="note">not graded yet for this ${WORD.item}</span></summary></details>`;
  const topics = G ? topicsFor(e, f, talk) : [];
  return `<details class="why-t" ${open ? 'open' : ''}><summary>${gradeTile(g.g, g.prov, 'sm')} <b>${esc(name)}</b> <span class="note">${esc(GRADE_TEXT[g.g][0])}${f.weight ? ` · depiction concern: ${esc(f.weight.toLowerCase())}` : ''}</span></summary>
  ${sharedNote(e, f)}<ol class="steps">
    <li><b>What the story does.</b> These are the story facts this grade weighed, written for this ${WORD.item}.
      <div class="why"><span><b>What fits:</b> ${esc(f.aligns || 'Not recorded.')}</span><span><b>What may concern:</b> ${esc(f.concerns || 'Not recorded.')}</span></div></li>
    <li><b>The teaching applied.</b> ${talk ? `Teaching cited for this ${WORD.item}, from the tradition's own sources: <span class="cite">${esc(talk)}</span>` : `<span class="note">For this quick read, the grader did not write down which teaching each point rests on. Below are the positions from this tradition's guide on the topics this ${WORD.item} raises, matched by topic.</span>`}
      ${topics.length ? `${talk ? '<p class="note">Related positions from the tradition\'s guide:</p>' : ''}<div class="scroll"><table><tbody>${topics.map(t => `<tr><th scope="row">${esc(t)}</th><td>${esc(G.topics[t] || '')}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${G && G.media ? `<p class="note"><b>On art and stories:</b> ${esc(G.media)}</p>` : ''}</li>
    <li><b>Why ${g.prov ? 'a provisional' : 'this'} grade: ${g.g}.</b> ${g.prov ? (f.est ? `This grade is estimated from the guide's analysis of the story's main ideas, not written ${WORD.item} by ${WORD.item}. ${esc(f.aligns)} ${esc(f.concerns)}` : `No direct grade was written for this tradition yet, so the grade is worked out from the depiction concern (Minor = A, Discuss = B, Significant = C).`) : `The grade is about the message only. It asks whether the story endorses what it shows or only depicts it, whether evil is framed as evil, whether actions have consequences, whether repentance, redemption or justice is possible, and how sacred things are treated. ${g.g} means "${esc(GRADE_TEXT[g.g][0].toLowerCase())}": ${esc(GRADE_TEXT[g.g][1].toLowerCase())}.`} Intensity alone never lowers a grade.</li>
    ${f.weight ? `<li><b>Depiction concern: ${esc(f.weight)}.</b> This is the tradition's view of how explicit the ${WORD.item} is, apart from its message: ${esc(CONCERN_TEXT[f.weight] || '')}. It rests on the mature-content evidence below.</li>` : ''}
  </ol>
  ${f.legacy ? '<p class="note">This is an older combined grade, written before the tradition was split into branches. It will be re-graded.</p>' : ''}
  ${G ? `<p class="note">Standard used: the ${esc(name)} guide, drawn from ${esc((G.sources || "the tradition's own texts").replace(/\.$/, ''))}.${G.status === 'draft' ? ' This guide is still a draft written from general knowledge and is being checked against those sources.' : G.status === 'estimated' ? ' ' + G.note : ''} <a href="#method-${encodeURIComponent(name)}">Read the full guide</a>.</p>` : ''}
  </details>`;
}
function whyBody(s) {
  if (!R) return '<p class="empty">Loading the reasoning…</p>';
  const e = s.entry,
    p = WHY && WHY.base === state.profile ? WHY.v : state.profile;
  const names = p === 'Christian (any)' ? CHRISTIAN : [p];
  const fit = fitFor(e, p),
    mid = fit && fit.f.frame;
  const deep = !e.quick && R.entries[e.slug];
  const ev = [...(e.content || [])]
    .filter(c => (c.score || 0) >= 1)
    .sort((a, b) => (b.score || 0) - (a.score || 0));
  const srcs = e.quick ? e.sources || [] : (deep && deep.sources) || [];
  const open = deep && deep.checklist ? deep.checklist.filter(c => !c.done) : (e.to_verify || []).map(t => ({ text: t }));
  const opts = ['Christian (any)', ...GROUPS.flatMap(x => x[1]).filter(x => x !== 'Christian (any)')];
  return `<label class="eyebrow" for="whyfor">Show the reasoning for</label><select id="whyfor">${opts.map(o => `<option ${o === p ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
  ${names.length > 1 ? `<p class="note">"Any Christian church" shows the middle grade of ${names.length} traditions. ${mid ? `The middle one here is ${esc(mid)}, opened first.` : ''} Tap any tradition to see its steps.</p>` : ''}
  ${deep && deep.weigh ? `<p><b>What every tradition weighed for this ${WORD.item}:</b> ${esc(deep.weigh)}</p>` : ''}
  <div class="stack" style="gap:8px">${(mid ? [mid, ...names.filter(n => n !== mid)] : names).map((n, i) => whyTradition(s, n, i === 0)).join('')}</div>
  <h3>Mature-content evidence</h3><p class="note">The basis for every depiction concern. Scores run 0 (none) to 10 (extreme) and measure how much is on the page, not whether the story approves.</p>
  <div class="scroll"><table class="evtab"><tbody>${ev
    .map(
      c =>
        `<tr><td>${esc(c.category)}<div class="note" style="font-size:.84rem">${esc(
          [c.purpose ? '' : c.framing, c.frequency && c.frequency.toLowerCase()]
            .filter(Boolean)
            .join(', ')
            .replace(/^./, m => m.toUpperCase())
        )}</div></td><td class="num">${meter(c.score)}</td><td>${esc(c.note || '')}${shownLine(c)}</td></tr>`
    )
    .join('')}</tbody></table></div>
  ${!e.quick ? '<p class="note">Chapter-by-chapter evidence for each score is in the full essay below, under "Content scores".</p>' : ''}
  <h3>Sources and confidence</h3>
  <p>${esc(e.label)}, <strong>${esc(e.confidence)} confidence</strong>. No pages have been read yet, so every grade can change after a full read. Facts that move a score need two independent sources.</p>
  ${
    srcs.length
      ? `<p class="note">Pages used: ${srcs
          .slice(0, 12)
          .map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(host(u))}</a>`)
          .join(
            ', '
          )}${srcs.length > 12 ? `, and ${srcs.length - 12} more listed in the full essay` : ''}.</p>`
      : ''
  }
  ${open.length ? `<details><summary>Still to check in a full read (${open.length})</summary><ul>${open.map(c => `<li>${esc(c.text)}</li>`).join('')}</ul></details>` : ''}`;
}
const sect = (title, hint, body, open = false) =>
  `<details class="panel sect" ${open ? 'open' : ''}><summary><span class="st">${title}</span>${hint ? `<span class="sh">${hint}</span>` : ''}</summary><div class="stack">${body}</div></details>`;
// Official free previews only: links out to the publisher's own reader or app. No interior pages are hosted here.
let PV = {};
const PV_SRC = GUIDE.previewSources;
function previewBlock(s) {
  const list = (PV[String(s.id)] || []).filter(v => PV_SRC[v.src]);
  if (!list.length) return '';
  return `<section class="preview"><span class="eyebrow">${TEXT.previewEyebrow}</span>${list
    .map(v => {
      const [t, d] = PV_SRC[v.src](v);
      return `<a class="pvlink" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer"><span class="pvicon" aria-hidden="true">📖</span><span class="cbody"><strong>${esc(t)}</strong><span>${esc(d)}</span></span><span class="pvgo" aria-hidden="true">↗</span></a>`;
    })
    .join('')}
    <p class="note">${TEXT.previewNote}</p></section>`;
}
const BASIS = {
  plot: ['Shown in the story', 'What happens in the story shows it.'],
  argued: ['Argued in the story', 'The narrator, or a character the story sides with, makes the case.'],
  author: ['The author said so', 'The author stated it outside the story.'],
  reading: ['A common reading', 'Critics and teachers read it this way; the story itself leaves it open.'],
};
const srcName = u => {
  try {
    return new URL(u).hostname.replace(/^www\./, '');
  } catch (_) {
    return 'source';
  }
};
// Links named by their site, numbered when a site comes up twice
const srcLinks = urls => {
  const seen = {};
  return [...new Set(urls)]
    .map(u => {
      const n = srcName(u);
      seen[n] = (seen[n] || 0) + 1;
      return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}${seen[n] > 1 ? ` (${seen[n]})` : ''}</a>`;
    })
    .join(', ');
};
// The fair case against a tag, where one is written
const otherSide = v =>
  v.other
    ? `<p><b>The other side:</b> ${esc(v.other.text)}</p><p class="whysrc">Sources: ${srcLinks(v.other.src)}</p>`
    : '';
function evBlock(e) {
  const xs = (e.lenses || [])
    .filter(l => l.ev && l.ev.why)
    .sort((a, b) => (b.strength || 0) - (a.strength || 0));
  if (!xs.length) return '';
  return `<details class="evwhy"><summary>Why we say so: the evidence for ${xs.length} ${xs.length === 1 ? 'tag' : 'tags'}</summary><ul>${xs
    .map(l => {
      const v = l.ev,
        b = BASIS[v.basis] || ['', ''],
        k = dirOf(l.stance);
      return `<li><div class="whyhead"><span class="tagk k-${k}">${k === 'for' ? 'For' : k === 'against' ? 'Against' : 'Explores'}: ${esc(PLAIN[l.lens] || l.lens)}</span>${b[0] ? `<span class="basis" title="${esc(b[1])}">${esc(b[0])}</span>` : ''}</div>
    <p>${esc(v.why)}</p>${v.quote ? `<blockquote>“${esc(v.quote)}”${v.quote_where ? ` <cite>${esc(v.quote_where)}</cite>` : ''}</blockquote>` : ''}
    <p class="whysrc">${v.where ? `Where: ${esc(v.where)}. ` : ''}${
      (v.src || []).length
        ? `Sources: ${srcLinks(v.src)}`
        : ''
    }${l.changed ? `. Corrected after checking (was ${esc(l.was)}): ${esc(l.changed)}` : ''}</p>${otherSide(v)}</li>`;
    })
    .join('')}</ul>
    <p class="whysrc">${esc(GUIDE.evidenceNote || 'Quotes come from public-domain texts and are checked word for word. For books still in copyright we point to the chapter instead.')}</p></details>`;
}
const lensArg = l => {
  const v = l.ev,
    k = stanceKey(l.stance);
  if (v && v.why) {
    const b = BASIS[v.basis] || ['', ''];
    return `<div class="lensarg"><p><b>${k === 'Affirmed' ? 'The case for' : k === 'Critiqued' ? 'The case against' : 'How it explores'}:</b> ${esc(v.why)}</p>${v.quote ? `<blockquote>“${esc(v.quote)}”${v.quote_where ? ` <cite>${esc(v.quote_where)}</cite>` : ''}</blockquote>` : ''}<p class="whysrc">${b[0] ? `<span class="basis" title="${esc(b[1])}">${esc(b[0])}</span> ` : ''}${v.where ? 'Where: ' + esc(v.where) : ''}${l.changed ? `. Corrected after checking (was ${esc(l.was)}): ${esc(l.changed)}` : ''}${l.added ? `. Added after checking: ${esc(l.added)}` : ''}</p></div>`;
  }
  if (k === 'Explored')
    return `<div class="lensarg quiet"><p>Raised in the story without a clear verdict either way.</p></div>`;
  return `<div class="lensarg quiet"><p>${(l.strength || 0) < 5 ? 'A smaller thread (strength under 5); its' : 'Its'} argument hasn't been checked against a source yet.</p></div>`;
};
// Re-reviewed entries (realign.json) carry scores without a written note, so the score alone decides what is listed.
const topContent = e =>
  [...(e.content || [])]
    .filter(c => (c.score || 0) >= 3 && !(c.note && /^none\.?$/i.test(c.note)))
    .sort((a, b) => (b.score || 0) - (a.score || 0));
const contentSay = c =>
  c.note || [c.frequency, c.framing].filter(Boolean).join('; ').replace(/^./, m => m.toUpperCase());
const contentLine = c =>
  `<b>${esc(c.category)} ${esc(+c.score)}/10${contentSay(c) ? ':' : ''}</b> ${esc(contentSay(c))}`;
// The two or three things a parent most needs to know, shown next to the age rather than inside "What is on the page".
function contentNotes(e) {
  // The reassuring line only shows when nothing scores 3 or more and the overall score is low too.
  const top = topContent(e).slice(0, 3);
  if (!top.length)
    return (+e.overall || 0) < 3
      ? '<p class="cnotes-none">Little mature content on the page.</p>'
      : '<p class="note" style="margin:0"><a href="#" data-open="What is on the page">Every content score</a></p>';
  return `<ul class="cnotes">${top.map(c => `<li>${contentLine(c)}</li>`).join('')}</ul>
    <p class="note" style="margin:0"><a href="#" data-open="What is on the page">Every content score</a></p>`;
}
// The first thing on a title's page: the age and any publisher rating beside the cover, then the main content warning
// and one sentence on what the title teaches. The full versions of all three stay further down the page.
const glanceAge = s => (s.entry ? `<p class="chips glance-age">${bandChip(s)}${pubChip(s)}</p>` : '');
const GLANCE_NOTE = 120;
// A long note stops at the last full point that fits; the whole of it is under "Age and content".
function shortNote(text) {
  if (text.length <= GLANCE_NOTE) return text;
  const start = text.slice(0, GLANCE_NOTE),
    points = [...start.matchAll(/[.;](?=\s)/g)].map(m => m.index).filter(i => i > 50),
    end = points.length ? points.at(-1) : start.lastIndexOf(' ');
  return start.slice(0, end).replace(/[\s,;:.(]+$/, '') + '…';
}
function glanceWarning(s) {
  const e = s.entry;
  if (s.warning) return `<b class="warn">Content warning:</b> ${esc(s.warning)}`;
  const [top, ...rest] = topContent(e);
  if (!top)
    return (+e.overall || 0) < 3 ? 'Little mature content on the page.' : `Mature content ${esc(e.overall)}/10.`;
  const also = rest.filter(c => c.score >= 6).slice(0, 2);
  return `<b>${esc(top.category)} ${esc(+top.score)}/10${contentSay(top) ? ':' : ''}</b> ${esc(shortNote(contentSay(top)))}${
    also.length ? ` <b>Also:</b> ${also.map(c => `${esc(c.category.toLowerCase())} ${esc(+c.score)}/10`).join(', ')}.` : ''
  }`;
}
function glance(s) {
  const e = s.entry;
  if (!e) return '';
  return `<section class="glance" aria-label="At a glance">
      ${ageNote(s)}
      ${pubOlder(s) ? `<p><b>${esc(s.pubrating.publisher)} rates it for older readers.</b> ${GUIDE.publisherMinimum ? 'We show the older age.' : 'Go with the older age.'}</p>` : ''}
      <p>${glanceWarning(s)}${(e.understated || []).length ? ' Intensity may be understated.' : ''} <a href="#" data-jump=".agebox">More on content</a></p>
      ${e.life_message ? `<p><b>What it teaches:</b> ${esc(e.life_message)}</p>` : ''}</section>`;
}
function viewSeries(s) {
  const e = s.entry,
    p = state.profile;
  const facts = GUIDE.facts(s).filter(x => x[1]);
  let h = `<div class="stack" style="gap:16px;max-width:820px"><a class="back" href="#start">← Back to my list</a>
    <div class="shead">${
      s.cover
        ? `<div><span class="cvg">${coverImg(s, 'cover lg', 'medium', true)}${(() => {
            const f = e && fitFor(e, p);
            return f ? gradeTile(f.g, f.prov, 'lg') : '';
          })()}</span><p class="covercap">${TEXT.coverCredit}</p></div>`
        : ''
    }<div class="stack" style="gap:6px;min-width:0"><h1>${esc(s.title)}</h1><div class="sub" style="color:var(--muted)">${subline(s)}</div>${glanceAge(s)}</div></div>`;
  h += glance(s);
  if (e) {
    const m = mainFn(e),
      d = e.delivery || {},
      OVW = { Fair: 'a fair', Mixed: 'a mixed', Strawman: 'only a strawman', 'None shown': 'no' };
    const others = (e.lenses || [])
      .filter(l => m && l.lens !== m.lens && dirOf(l.stance) !== 'explores')
      .sort((a, b) => (b.strength || 0) - (a.strength || 0))
      .slice(0, 3);
    const per = (d.personified || []).slice(0, 5);
    if (m || e.life_message)
      h += `<section class="fnbox"><span class="eyebrow">Its main function as a vehicle for ideas</span>
      ${m ? mfLine(s, 'lg') + pushBar(m) + `<p class="how">${d.style ? `How it pushes: <b>${esc(d.style)}</b>. ` : ''}${d.opposing_views && OVW[d.opposing_views] ? `Opposing views get ${OVW[d.opposing_views]} hearing.` : ''}</p>` : ''}
      ${e.life_message ? `<p class="message">${esc(e.life_message)}</p>` : ''}
      ${
        others.length
          ? `<div class="carry"><span class="eyebrow">Also carries</span>${others
              .map(l => {
                const k = dirOf(l.stance);
                return `<span class="tagk k-${k}" title="${esc(l.label || l.lens)}">${k === 'for' ? 'For' : 'Against'}: ${esc(PLAIN[l.lens] || l.lens)}</span>`;
              })
              .join('')}</div>`
          : ''
      }
      ${evBlock(e)}
      ${per.length ? `<div class="scroll"><table><thead><tr><th>Who carries each idea</th><th>Idea</th><th>Role</th></tr></thead><tbody>${per.map(x => `<tr><td><b>${esc(x.character)}</b></td><td>${esc(x.ideology)}</td><td>${esc(x.role)}${x.treatment ? `, drawn ${esc(String(x.treatment).toLowerCase())}` : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${s.hope ? `<div class="olrow" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.9rem;color:var(--muted)">${outlookChip(s)}<span>${esc(HOPE[s.hope][1])}${s.hopeEst ? ' Estimated from the analysis; not yet checked by hand.' : ''}</span></div>` : ''}</section>`;
  }
  if (s.warning)
    h += `<section class="note" role="note" style="border:2px solid var(--gF);border-radius:10px;padding:10px 14px;margin:10px 0"><span class="eyebrow" style="color:var(--gF)">Content warning</span><p style="margin:4px 0 0">${esc(s.warning)}</p><p class="note" style="margin:4px 0 0;font-size:.85rem">Based on published summaries and reviews; not yet checked against the ${WORD.item} itself.</p></section>`;
  if (e) {
    const fit = fitFor(e, p);
    h += `<section class="verdict${p ? '' : ' nop'}">${fit ? gradeTile(fit.g, fit.prov, 'lg') : p ? gradeTile(null, false, 'lg') : ''}<div class="stack" style="gap:6px;min-width:0">
      <label class="eyebrow" for="profile2">${p ? 'Grade for' : 'Grade for your family (optional)'}</label>${profileSelect('profile2', p)}
      <p>${fit ? `<b>${GRADE_TEXT[fit.g][0]}.</b> ${esc(GRADE_TEXT[fit.g][1])}.${fit.range ? ` Christian traditions range ${fit.range}.` : ''}${fit.prov ? ' Provisional grade.' : ''}` : p ? 'This tradition has not been graded for this ' + WORD.item + ' yet.' : 'You do not need to pick a tradition. Everything above describes this ' + WORD.item + ' the same way for every reader. Pick one only if you want a grade from your family\u2019s point of view, or <a href="#" data-open="How every tradition grades it">see how all ' + e.frames.length + ' traditions grade it</a>.'}</p></div>
      ${fit ? `<div class="why vwhy"><span><b>What fits your tradition:</b> ${esc(fit.f.aligns)}</span><span><b>What may concern:</b> ${esc(fit.f.concerns)}</span></div>${sharedNote(e, fit.f)}` : ''}</section>
      <section class="agebox" aria-label="Age and content"><p class="chips"><span class="eyebrow" style="align-self:center;margin-right:4px">Age and content</span>${bandChip(s)}${pubChip(s)}${mcChip(s)}${confChip(s)}</p>
      ${ageNote(s)}${contentNotes(e)}<p>${pubLine(s)}</p></section>`;
  }
  h += topicBox(s);
  h += previewBlock(s);
  if (e) {
    const top = [...(e.content || [])].sort((a, b) => (b.score || 0) - (a.score || 0))[0];
    h += `<p class="eyebrow" style="margin-top:8px">Go deeper</p><div class="stack" style="gap:10px">`;
    h += `<details class="panel sect" id="whysect"><summary><span class="st">How we reached this grade</span><span class="sh">Step by step: story facts, the teaching applied, evidence and sources</span></summary><div class="stack" id="why">${whyBody(s)}</div></details>`;
    h += sect(
      'Philosophies it leans toward',
      esc(e.dominant || ''),
      `<div class="bars">${[...e.lenses]
        .sort(
          (a, b) => GRADES.indexOf(closeness(a)) - GRADES.indexOf(closeness(b)) || b.strength - a.strength
        )
        .map(
          l =>
            `${gradeTile(closeness(l), false, 'sm')}<span>${esc(l.label)}<div class="note" style="font-size:.8rem">${esc(stanceKey(l.stance))}</div></span><span class="b"><span style="width:${(l.strength || 0) * 10}%"></span></span><span class="v">${l.strength}</span>${lensArg(l)}`
        )
        .join('')}</div>
      <p class="note">S means the story strongly affirms the idea, C means it explores it, D or F means it critiques it.</p>`
    );
    if (e.delivery) {
      const d = e.delivery,
        ST = {
          Subtle: 'readers have to infer the message',
          Moderate: 'the message is plain but not pressed',
          Preachy: 'the message is spelled out more than once',
          'Woven in': 'the message is carried by plot and character choices',
          Explicit: 'characters state the message outright at key moments',
          'Heavy-handed': 'repeated speeches or narration tell the reader what to think',
        },
        OV = {
          Fair: 'gives opposing views a fair hearing',
          Mixed: 'gives opposing views a mixed hearing',
          Strawman: 'voices opposing views mainly through hateful or foolish characters',
          'None shown': 'does not set up an opposing worldview',
          None: 'does not set up an opposing worldview',
          Some: 'gives opposing views some hearing',
        };
      h += sect(
        'How the message is delivered',
        `${esc(d.style)}, preachiness ${esc(d.preachiness)} / 10${d.opposing_views ? `, opposing views: ${esc(d.opposing_views.toLowerCase())}` : ''}`,
        `<p><b>${esc(d.style)}:</b> ${esc(ST[d.style] || '')}. The story ${esc(OV[d.opposing_views] || 'has not been checked for how it treats opposing views')}.</p>
        ${d.note ? `<p>${esc(d.note)}</p>` : ''}
        ${(d.personified || []).length ? `<h3>Ideas given a face</h3><div class="scroll"><table><thead><tr><th>Character</th><th>Stands for</th><th>Role</th><th>Drawn</th></tr></thead><tbody>${d.personified.map(x => `<tr><td>${esc(x.character)}</td><td>${esc(x.ideology)}</td><td>${esc(x.role)}</td><td>${esc(x.treatment)}</td></tr>`).join('')}</tbody></table></div>` : ''}
        ${d.evidence ? `<p class="note">Evidence: ${esc(d.evidence)}</p>` : ''}
        <p class="note">"Strawman" means the other side's view is shown only through hateful or foolish characters and never in its best form. We use "Heavy-handed" or "Strawman" only when a review or summary supports it. Anything marked "not yet checked" comes from general knowledge and is our default until someone reads the ${WORD.item}.</p>`
      );
    }
    h += sect(
      'What is on the page',
      `${esc(e.overall)} / 10${top && top.score ? `, highest: ${esc(top.category.toLowerCase())}` : ''}`,
      `<p class="note">How much of each kind of mature content the ${WORD.item} shows, from 0 (none) to 10 (extreme). It measures how much is on the page, not whether the story approves of it.</p>
      <div class="scroll"><table><tbody>${e.content.map(c => `<tr><td>${esc(c.category)}<div class="note" style="font-size:.84rem">${esc(framed(c))}</div></td><td class="num">${meter(c.score)}</td></tr>`).join('')}</tbody></table></div>
      <p class="note">${e.quick ? 'Quick read built from Wikipedia and database tags.' : 'Built from summaries, databases and reviews.'} No pages have been read yet, so scores may change. Confidence: <strong>${esc(e.confidence)}</strong>.${(e.understated || []).length ? ` <strong>Intensity may be understated:</strong> ${e.understated.map(esc).join('; ')}. Treat these scores as a minimum.` : ''}</p>`
    );
    const gs = e.frames
      .map(f => provisional(f).g)
      .filter(Boolean)
      .sort((a, b) => GRADES.indexOf(a) - GRADES.indexOf(b));
    const rows = answerRows(e),
      churches = rows.find(mostChurches),
      together = rows.some(r => r.length > 1);
    h += sect(
      'How every tradition grades it',
      gs.length
        ? `${e.frames.length} traditions, ${gs[0] === gs[gs.length - 1] ? `all ${gs[0]}` : `${gs[0]} to ${gs[gs.length - 1]}`}`
        : '',
      `${together ? `<p class="note">Traditions listed together were given one answer, written once for all of them. That does not mean each was graded on its own and came out the same.</p>` : ''}
      <div class="scroll"><table class="tradtab"><thead><tr><th>Tradition</th><th>Grade</th><th>Depiction concern</th><th>What fits</th><th>What may concern</th></tr></thead><tbody>
      ${rows
        .map(r => {
          const f = r[0],
            g = provisional(f),
            names = r.map(x => esc(x.frame));
          const who = mostChurches(r)
            ? `<b>Most Christian churches</b><div class="note who">${r.length} share this answer: ${andList(names)}</div>`
            : r.length > 1
              ? `${andList(names)}<div class="note who">${r.length} share this answer</div>`
              : `${names[0]}${churches && CHRISTIAN.includes(f.frame) ? `<div class="note who">${g.g === churches[0].grade ? 'Same grade, its own reasons' : 'Differs from most churches'}</div>` : ''}`;
          return `<tr><td>${who}${f.legacy ? '<div class="note" style="font-size:.8rem">Older combined grade</div>' : ''}</td><td>${gradeTile(g.g, g.prov, 'sm')}</td><td data-l="Depiction concern">${esc(f.weight || '')}</td><td data-l="What fits">${esc(f.aligns)}</td><td data-l="What may concern">${esc(f.concerns)}</td></tr>`;
        })
        .join('')}</tbody></table></div>
      <p class="note">Traditions not listed here have not been graded for this ${WORD.item} yet.</p>`
    );
    h += sect(
      'Political and moral leanings',
      '',
      `<div class="grid2">
      <div class="stack">${[
        ['economic', 'Economic', 'Collective', 'Free market'],
        ['social', 'Social', 'Authority', 'Liberty'],
        ['cultural', 'Cultural', 'Traditional', 'Progressive'],
        ['community', 'Community', 'Individual first', 'Community first'],
      ]
        .map(([k, n, a, b]) =>
          e.axes[k] == null
            ? ''
            : `<div class="axis"><span>${n} <span class="count">${e.axes[k]}</span></span><span class="track" role="img" aria-label="${n}: ${e.axes[k]} of 10, ${a} to ${b}"><span class="dot" style="left:${e.axes[k] * 10}%"></span></span><span class="ends"><span>${a}</span><span>takes no side</span><span>${b}</span></span></div>`
        )
        .join('')}</div>
      <div class="stack"><h3>Moral foundations</h3><div class="bars" style="grid-template-columns:minmax(0,7rem) minmax(0,1fr) 2rem">${Object.entries(
        e.foundations || {}
      )
        .map(
          ([k, v]) =>
            `<span>${k[0].toUpperCase() + k.slice(1)}</span><span class="b"><span style="width:${v * 10}%"></span></span><span class="v">${v}</span>`
        )
        .join('')}</div></div></div>`
    );
    if (e.folkways)
      h += sect(
        'Everyday values and culture',
        e.folkways.closest?.length ? 'Closest: ' + e.folkways.closest.map(esc).join(', ') : '',
        folkwaysPanel(e)
      );
    if (e.quick) {
      h += sect(
        'Story, winners and losers',
        'Quick read',
        `${e.premise ? `<p>${esc(e.premise)}</p>` : ''}${e.winners_losers ? `<h3>Winners, losers and sympathy</h3><p>${esc(e.winners_losers)}</p>` : ''}
        <h3>Content notes</h3><ul>${e.content
          .filter(c => c.note)
          .map(c => `<li><b>${esc(c.category)}:</b> ${esc(c.note)}</li>`)
          .join('')}</ul>
        ${(e.to_verify || []).length ? `<h3>To check in a full read</h3><ul>${e.to_verify.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <p class="note">Sources: ${(e.sources || []).map(u => `<a href="${esc(u)}">${esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>`).join(', ')}.</p>`
      );
    } else {
      h += `<details class="panel sect full" id="fullentry"><summary><span class="st">The full essay</span><span class="sh">Philosophy, winners and losers, creators, how readers took it, sources</span></summary><div class="md" id="md"><p class="empty">Loading the entry…</p></div></details>`;
    }
  } else {
    h += `<div class="banner">This ${WORD.item} hasn't been analyzed yet, so it has no grades. Below are database facts and content tags other sites have attached. They are signals, not ratings.</div><div class="stack" style="gap:10px">`;
  }
  const sig = Object.entries(s.signals || {});
  h += sect(
    `${WORD.Item} facts and database tags`,
    '',
    `<div class="scroll"><table><tbody>${facts.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">${GUIDE.sourceLinks(s).filter(Boolean).join(' · ')}</p>
    <h3>Content tags from other databases</h3>
    ${
      sig.length || s.mu_signals?.length
        ? `<div class="scroll"><table><tbody>${sig.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.map(t => esc(t.tag) + (t.rank ? ` <span class="count">${t.rank}%</span>` : '')).join(', ')}</td></tr>`).join('')}
    ${s.mu_signals?.length ? `<tr><td>MangaUpdates categories</td><td>${s.mu_signals.map(esc).join(', ')}</td></tr>` : ''}</tbody></table></div>
    <p class="note">${TEXT.tagsNote}</p>`
        : '<p class="note">' + TEXT.noTags + '</p>'
    }`,
    !e
  );
  return (
    h +
    `<p class="note storeline">Want this ${WORD.item}? Ask for it at The Blessed Fig Tree, 800 5th Ave, Antigo. If it isn't on the shelf, we can special-order it; special orders are paid up front. Call or text <a href="tel:+17156280468">715-628-0468</a> or email <a href="mailto:owner@theblessedfigtree.com">owner@theblessedfigtree.com</a>.</p></div></div>`
  );
}

const tslug = n =>
  n
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
function guidesBody() {
  if (!R) return '<p class="empty">Loading the guides…</p>';
  return GROUPS.map(
    ([gname, items]) =>
      `<h3>${esc(gname)}</h3>` +
      items
        .filter(n => R.frames[n])
        .map(n => {
          const G = R.frames[n];
          return `<details class="why-t" id="tr-${tslug(n)}"><summary><b>${esc(n)}</b></summary><div class="stack" style="gap:8px">
    ${[
      ['Core beliefs', G.beliefs],
      ['What it values', G.values],
      ['What it forbids or discourages', G.forbids],
      ['Family, sex and identity', G.family],
      ['Stories, fiction and art', G.stories],
      ['Range within the tradition', G.range],
    ]
      .filter(x => x[1])
      .map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`)
      .join('')}
    <div class="scroll"><table><thead><tr><th>Topic</th><th>Usual position</th></tr></thead><tbody>${Object.entries(
      G.topics
    )
      .map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`)
      .join('')}</tbody></table></div>
    ${G.media ? `<p><b>Teaching on art, media and depiction:</b> ${esc(G.media)}</p>` : ''}
    <p class="note">Own sources: ${esc(G.sources)}.${G.status === 'draft' ? ' Status: draft from general knowledge, being checked against these sources.' : G.status === 'estimated' ? ' ' + esc(G.note) : ''}</p></div></details>`;
        })
        .join('')
  ).join('');
}
function viewMethod() {
  return `<div class="stack md" style="max-width:72ch"><h1 style="display:block">How we grade</h1>
  <p class="lede">This guide describes what each ${WORD.kind} holds up as true, good and worth living for. Every description is written once, in neutral words, and is the same for every reader. Your tradition only changes the grade and the order. For a plain description of every tradition, philosophy and culture, see <a href="#explained">Glossary</a>.</p>
  <h2>Main function and push</h2><p>Every analyzed ${WORD.item} opens with its <strong>main function</strong>: the one idea it is most built around, and whether it <strong>argues for</strong> it, <strong>argues against</strong> it, or only <strong>explores</strong> it. It is the strongest of the philosophies we check, preferring one the story takes a side on when two are close.</p>
  <p><strong>Push</strong> (1 to 10) is how hard the story presses that idea. It adds how central the idea is (its strength, 0 to 10, weighted 0.6) to how openly the story argues it (subtle 1, woven into the plot 2, explicit 3, heavy-handed 4). Light is 1 to 4, Moderate 5 to 6, Strong 7 to 10. Push measures force, not approval: a story can push hard for an idea your tradition rejects, or argue against one it holds. The ${WORD.item} page also shows the other ideas it carries and which characters carry each one.</p>
  <h2>What each story argues</h2><p>Every analyzed ${WORD.item} opens with one plain sentence on what it argues about life: what it holds up as good and worth living for. It is drawn from the story itself (who is rewarded, who changes, how it ends), not from how dark it looks. Many violent or sad ${WORD.items} argue for mercy, sacrifice or hope. Below the sentence are the ideas the story <strong>champions</strong> and the one it most <strong>pushes back on</strong>, in plain words; the full list is under "Philosophies it leans toward".</p>
  <h2>Where it finds hope</h2><p>Each ${WORD.item} is also tagged with <strong>where it finds hope</strong>: the one thing the story holds out as the way through. This says what kind of hope it offers, not whether that hope fits your family or how good the story is.</p>
  <div class="olkey">${HOPE_ORDER.map(k => `<div><span class="ol ol-${k === 'N' ? 'b' : 'h'}">${esc(HOPE[k][0])}</span><span>${esc(HOPE[k][1])}</span></div>`).join('')}</div>
  <p>The 300 most-read ${WORD.items} were tagged by hand. The rest are estimated from each series' existing analysis (its core message, genres and the philosophies it affirms) and are marked as estimated on the ${WORD.item} page until checked. A story with little hope can still be worth reading as a warning. Maturity and age are rated separately and shown as small badges.</p>
  ${
    hasTopics()
      ? `<h2>What's in it</h2><p>A ${WORD.item} page can list topics some readers look for or would rather avoid: ${Object.values(
          TOPICS
        )
          .map(([n]) => n)
          .join(
            '; '
          )}. Every topic is treated the same way, and two things are kept apart. <strong>How much</strong> is a moment, a thread that runs through the story, or the heart of it. <strong>Which side</strong> is whether the story, by what happens and what it rewards, speaks for it, speaks against it, or takes no clear side. The note says what happens, and it names what a character is only where the story or its maker does. Where a topic opens to <strong>Why we say so, and the other side</strong>, it gives the scene and the sources our reading rests on, and the fair case against that reading. We are adding this title by title. None of this changes a grade or an age. ${TOPIC_LIMITS}</p>`
      : ''
  }
  <h2>The S to F grade</h2><p>Each analyzed ${WORD.item} is read from inside each tradition using that tradition's own teaching, such as the Catechism for Catholics, the Baptist Faith and Message for many Baptists, or the Five Precepts for Buddhists.</p>
  <ul>${GRADES.map(g => `<li><strong>${g}: ${GRADE_TEXT[g][0]}.</strong> ${GRADE_TEXT[g][1]}.</li>`).join('')}</ul>
  <p>The grade is about the message: how well what the ${WORD.item} holds up as good fits the tradition's teaching, including its own teaching on art and stories. It is not lowered just because a ${WORD.item} is intense. What is shown on the page is rated separately as a <strong>depiction concern</strong> for each tradition: Minor (little to raise), Discuss (worth talking through) or Significant (many families would hold off or read together).</p><p>A grade with a dashed border is provisional. It is worked out from the depiction concern until the entry is graded directly. A row marked "Older combined grade" was written before the tradition was split into branches and will be re-graded.</p>
  <h2>How a grade is reached, step by step</h2><ol>
  <li><strong>Gather the story facts.</strong> From official synopses, publisher ratings, parent guides, reviews and database tags, we note what the ${WORD.item} shows and how it frames it: who wins, who is shown sympathetically, what is rewarded and what has consequences.</li>
  <li><strong>Read them through each tradition's guide.</strong> Each of the ${GROUPS.flatMap(g => g[1]).filter(x => x !== 'Christian (any)').length} traditions has a written guide: its core beliefs, what it values and forbids, its position on twelve common topics (violence, sexuality, magic and spirits, other religions, authority, death and more), and its own teaching on art and stories. The guides are listed below.</li>
  <li><strong>Grade the message.</strong> For each tradition we ask: does the ${WORD.item} endorse what it shows or only depict it? Is evil framed as evil? Are there consequences? Is repentance, redemption or justice possible? How are sacred things treated? The answer becomes the S to F grade, with one line on what fits and one on what may concern.</li>
  <li><strong>Rate the depiction concern separately.</strong> Using the mature-content scores and the tradition's teaching on depiction, we record whether what is shown is a Minor, Discuss or Significant concern for that tradition.</li>
  <li><strong>Record sources and confidence.</strong> Every entry lists the pages used, a confidence level, and what still needs checking against the printed pages.</li></ol>
  <h2>Why these traditions, and how they are grouped</h2>
  <p>The traditions are grouped the way the Pew Research Center's Religious Landscape Study groups American religion. Latter-day Saints, Jehovah's Witnesses and Christian Science are listed as other Christian traditions, as Pew does; each describes itself in its own guide. The Christian list is more detailed than the others because most families near our shop in Antigo are Christian, and the differences between churches matter to them. Traditional values and progressive values are outlooks, not religions: a family of any faith can hold either, so they are listed separately.</p>
  <p>Every grade is our reading of the story through that tradition's published teaching. No church, faith or organization has reviewed or endorsed it. Corrections from clergy and members are welcome at the shop. Techno-Puritan is the lens of the shop's owner; it is offered as one choice and is never the default.</p>
  <p>Atheists, agnostics and people with no particular religion are listed separately under Not religious, following Pew's three groups of the religiously unaffiliated. Historically Black Protestant churches have their own guide. Not yet included: Hmong traditional religion and the traditions of Wisconsin's Native nations, which we are still researching.</p>
  <p>Every graded ${WORD.item} has a <strong>How we reached this grade</strong> section that walks through these steps for each tradition. Deep entries also name the specific teaching cited, such as a Catechism paragraph or a verse. Quick reads show the matching positions from the tradition's guide instead, and say so.</p>
  <h2>Mature content (0 to 10)</h2>${MC_LEGEND}
  <h2>Suggested age bands</h2>${BAND_LEGEND}
  <h2>Philosophies</h2><p>Each ${WORD.item} is checked against more than thirty worldviews and philosophies, from Christian and Buddhist to Stoicism, Utilitarianism, Pragmatism and Nihilism. Closeness runs from S (strongly affirmed) to F (strongly critiqued).</p>
  <h2>What each label means</h2><ul><li><strong>Not analyzed yet.</strong> ${TEXT.labelNotAnalyzed}</li>
  <li><strong>From summaries.</strong> ${TEXT.labelSummaries} Every fact that moves a score needs two independent sources.</li>
  <li><strong>Full read.</strong> ${TEXT.labelFull}</li></ul>
  <h2>Sources</h2><p>${TEXT.sources}</p>
  <h2>Each tradition's standard</h2><p>These guides are the yardstick for every grade. Each is written in the tradition's own terms and lists the sources it draws on. All are still drafts written from general knowledge and are being checked against those sources.</p>
  <div id="guides" class="stack" style="gap:8px">${guidesBody()}</div>
  <p class="note">Catalog built ${esc(D.built)}. ${D.series.length} ${WORD.items} in this preview.</p></div>`;
}

async function loadMd(slug) {
  const el = $('#md');
  if (!el) return;
  try {
    const t = await (await fetch(`entries/${slug}.md`)).text();
    el.innerHTML = DOMPurify.sanitize(marked.parse(reader(t)));
    el.querySelectorAll('a').forEach(a => {
      a.target = '_blank';
      a.rel = 'noopener';
    });
  } catch (err) {
    el.innerHTML = '<p class="empty">The full entry could not load. Reload the page to try again.</p>';
  }
}
function render() {
  if (!D) {
    if (location.hash === '#about' && window.viewAbout) $('#app').innerHTML = viewAbout();
    return;
  }
  if (!window.MFULL && NEEDS_FULL.test(location.hash)) {
    $('#app').innerHTML = fullLoading();
    return;
  }
  const one = GUIDE.entryFiles && /^#s-(.+)$/.exec(location.hash);
  if (one) {
    const id = decodeURIComponent(one[1]);
    if (!ONE_DONE.has(id) && ALL.some(v => String(v.id) === id && v.entry)) {
      $('#app').innerHTML = fullLoading(id);
      if (!ONE_FAIL.has(id))
        loadOne(id).then(() => {
          if (location.hash === one[0]) render();
        });
      return;
    }
  }
  D.series = state.adult ? ALL : ALL.filter(x => !isHidden(x));
  const h = location.hash.slice(1) || 'start';
  let html,
    view = h,
    md = null;
  if (h.startsWith('s-') || h.startsWith('e-')) {
    const s = h.startsWith('s-')
      ? ALL.find(x => String(x.id) === h.slice(2))
      : ALL.find(x => x.entry?.slug === h.slice(2));
    html = s
      ? viewSeries(s)
      : '<p class="empty">' + WORD.Item + ' not found. <a href="#browse">See all ' + WORD.kinds + '</a>.</p>';
    view = 'series';
    md = s?.entry?.slug;
    CUR = s;
  } else if (h.startsWith('see-hope')) {
    Object.assign(state, {
      hope: h.slice(9) || 'y',
      mf: '',
      topic: '',
      suits: '',
      analyzed: true,
      sort: 'popularity',
      genre: '',
    });
    save();
    location.replace('#browse');
    return;
  } else if (h === 'see-in') {
    // starts from every title, so a filter left on from last time doesn't hide some
    Object.assign(state, {
      mf: '',
      hope: '',
      genre: '',
      q: '',
      pub: '',
      maxLevel: 'any',
      analyzed: false,
    });
    MOREFX = true;
    save();
    location.replace('#browse');
    return;
  } else if (h.startsWith('see-mf-')) {
    Object.assign(state, {
      mf: decodeURIComponent(h.slice(7)),
      hope: '',
      analyzed: true,
      topic: '',
      suits: '',
      sort: 'push',
      genre: '',
    });
    save();
    location.replace('#browse');
    return;
  } else if (h === 'hopeful') {
    location.replace('#start');
    setTimeout(() => document.querySelector('.hopes')?.scrollIntoView({ block: 'center' }), 50);
    return;
  } else if (h === 'browse') html = viewBrowse();
  else if (h === 'ideas' || h === 'lenses') {
    html = viewIdeas();
    view = 'ideas';
  } else if (h === 'method' || h.startsWith('method-')) {
    html = viewMethod();
    view = 'method';
  } else if ((h === 'explained' || h.startsWith('explained-')) && window.viewExplained) {
    html = viewExplained();
    view = 'explained';
  } else if (h === 'about' && window.viewAbout) {
    html = viewAbout();
    view = 'about';
  } else if (h === 'values') html = viewValues();
  else if (h === 'deep' && window.viewDeep) html = viewDeep();
  else if (h === 'numbers' && window.viewNumbers) {
    html = viewNumbers();
    view = 'numbers';
  } else if (h === 'popular') html = viewPopular();
  else {
    html = viewStart();
    view = 'start';
  }
  $('#app').innerHTML = html;
  document.querySelectorAll('nav.tabs a').forEach(a => {
    if (a.dataset.view === view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const menu = $('#menu');
  if (menu) {
    menu.open = false;
    const sm = menu.querySelector('summary');
    if (
      ['popular', 'browse', 'ideas', 'values', 'deep', 'explained', 'method', 'about', 'numbers'].includes(
        view
      ) &&
      !h.startsWith('s-') &&
      !h.startsWith('e-')
    )
      sm.setAttribute('aria-current', 'page');
    else sm.removeAttribute('aria-current');
  }
  if (md) loadMd(md);
  if (view === 'series' || view === 'method') {
    const had = !!R,
      cur = view === 'series' && CUR?.entry ? CUR : null;
    loadReasons().then(d => {
      if (!d || location.hash.slice(1) !== h) return;
      if (!had) {
        const w = $('#why'),
          gd = $('#guides');
        if (w && cur) {
          w.innerHTML = whyBody(cur);
          bindWhy(cur);
        }
        if (gd) gd.innerHTML = guidesBody();
      }
      if (h.startsWith('method-')) {
        const el = document.getElementById('tr-' + tslug(decodeURIComponent(h.slice(7))));
        if (el) {
          el.open = true;
          el.scrollIntoView();
        }
      }
    });
    if (cur) bindWhy(cur);
  }
  bind();
  if (view === 'deep' && window.bindDeep) bindDeep();
  if (view === 'numbers' && window.bindNumbers) bindNumbers();
  if (view === 'explained' && window.bindExplained) bindExplained(h);
}
function bindWhy(s) {
  const el = document.getElementById('whyfor');
  if (!el) return;
  el.addEventListener('change', e => {
    WHY = { base: state.profile, v: e.target.value };
    const w = $('#why');
    w.innerHTML = whyBody(s);
    bindWhy(s);
  });
}
function bind() {
  const on = (id, ev, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  };
  const set =
    (k, rerender = true) =>
    e => {
      state[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      save();
      if (rerender) render();
    };
  on('q', 'input', e => {
    state.q = e.target.value;
    save();
    const pos = e.target.selectionStart;
    render();
    const q = $('#q');
    q.focus();
    q.setSelectionRange(pos, pos);
  });
  [
    'lvl:maxLevel',
    'pub:pub',
    'sort:sort',
    'an:analyzed',
    'adult:adult',
    'idea:idea',
    'profile:profile',
    'profile2:profile',
    'profile3:profile',
    'popn:popN',
    'psort:popSort',
    'ssort:startSort',
    'maxint:maxInt',
    'olk1:hope',
    'olk2:hope',
    'olk3:hope',
    'mf2:mf',
    'mf3:mf',
    'agesel:age',
    'topic:topic',
    'has:has',
    'amount:amount',
    'side:side',
    'suits:suits',
  ].forEach(x => {
    const [id, k] = x.split(':');
    on(id, 'change', set(k));
  });
  ['isort:ideaSort', 'idir:ideaDir', 'profile4:profile'].forEach(x => {
    const [id, k] = x.split(':');
    on(id, 'change', e => {
      state[k] = e.target.value;
      save();
      render();
      document.getElementById(id)?.focus();
    });
  });
  document.querySelectorAll('.genres button[data-genre]').forEach(b =>
    b.addEventListener('click', () => {
      state.genre = b.dataset.genre;
      save();
      render();
    })
  );
  document.querySelectorAll('input[data-q]').forEach(r =>
    r.addEventListener('change', () => {
      QANS[r.dataset.q] = +r.value;
    })
  );
  on('quizgo', 'click', () => {
    if (Object.keys(QANS).length < 6) {
      const b = $('#quizgo');
      b.textContent = 'Answer at least 6 statements first';
      return;
    }
    VALS = { pos: quizScore(), label: '' };
    HER = new Set();
    VALS_SAVED = false;
    render();
    $('#valres')?.scrollIntoView({ behavior: 'smooth' });
  });
  on('clpick', 'change', e => {
    const c = (D.clusters || []).find(x => x.name === e.target.value);
    if (c) {
      VALS = { pos: c.pos.slice(), label: c.name };
      VALS_SAVED = false;
      render();
      $('#valres')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.querySelectorAll('input[data-h]').forEach(c =>
    c.addEventListener('change', () => {
      const i = +c.dataset.h;
      c.checked ? HER.add(i) : HER.delete(i);
      const names = [...new Set([...HER].flatMap(j => D.heritage[j].clusters))];
      const cs = (D.clusters || []).filter(x => names.includes(x.name));
      if (!cs.length) {
        VALS = null;
        render();
        return;
      }
      VALS = {
        pos: D.dims.map((_, k) => Math.round((cs.reduce((t, x) => t + x.pos[k], 0) / cs.length) * 10) / 10),
        label: 'starting point from heritage',
        heritage: true,
        suggest: names,
      };
      VALS_SAVED = false;
      render();
      $('#valres')?.scrollIntoView({ behavior: 'smooth' });
    })
  );
  on('valsave', 'click', () => {
    try {
      localStorage.setItem('mwg-values', JSON.stringify(VALS));
      VALS_SAVED = true;
    } catch (e) {}
    render();
  });
  on('valclear', 'click', () => {
    try {
      localStorage.removeItem('mwg-values');
    } catch (e) {}
    VALS = null;
    VALS_SAVED = false;
    QANS = {};
    HER = new Set();
    render();
  });
  document.querySelectorAll('.pill[data-age]').forEach(x =>
    x.addEventListener('click', () => {
      state.age = x.dataset.age;
      state.ageDone = true;
      state.showN = 12;
      save();
      render();
    })
  );
  document.querySelectorAll('.pill[data-p]').forEach(b =>
    b.addEventListener('click', () => {
      state.profile = b.dataset.p;
      state.picked = true;
      state.showN = 12;
      save();
      render();
    })
  );
  document.querySelectorAll('.gbtn[data-tg]').forEach(b =>
    b.addEventListener('click', () => {
      state.tgroup = b.dataset.tg;
      save();
      render();
    })
  );
  on('skipage', 'click', () => {
    state.age = '';
    state.ageDone = true;
    save();
    render();
  });
  on('backage', 'click', () => {
    state.ageDone = false;
    save();
    render();
  });
  on('redo', 'click', () => {
    state.ageDone = false;
    state.picked = false;
    save();
    render();
  });
  on('more', 'click', () => {
    state.showN = (state.showN || 12) + 12;
    save();
    const y = scrollY;
    render();
    scrollTo(0, y);
  });
  on('genre', 'change', e => {
    state.genre = e.target.value;
    state.showN = 12;
    save();
    render();
  });
  on('find', 'input', e => {
    state.find = e.target.value;
    const r = $('#findres');
    if (r) r.innerHTML = findResults(e.target.value);
  });
  {
    const r = $('#findres');
    if (r && state.find) r.innerHTML = findResults(state.find);
  }
  document.querySelectorAll('details.morefilters').forEach(d =>
    d.addEventListener('toggle', () => {
      MOREFX = d.open;
    })
  );
}
window.addEventListener('hashchange', () => {
  WHY = null;
  render();
  window.scrollTo(0, 0);
});
document.addEventListener('click', e => {
  const m = $('#menu');
  if (m && m.open && !m.contains(e.target)) m.open = false;
});
fetch('previews.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : {}))
  .then(p => {
    PV = p || {};
    if (D && /^#[se]-/.test(location.hash)) {
      const y = scrollY;
      render();
      scrollTo(0, y);
    }
  })
  .catch(() => {});
const OLOAD = fetch('outlook.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : {}))
  .catch(() => ({}));
const TOPICLOAD = fetch('topics.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : {}))
  .catch(() => ({}));
const TLOAD = fetch('technopuritan.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : null))
  .catch(() => null);
function LOADCAT() {
  return fetch('data.json', { cache: 'no-cache' })
    .then(r => r.json())
    .then(d => RALIGN.then(a => applyRealign(d, a)))
    .then(renameData)
    .then(d =>
      TOPICLOAD.then(c => {
        d.series.forEach(s => (s.topics = c[s.id ? String(s.id) : `e-${s.entry && s.entry.slug}`]));
        return d;
      })
    )
    .then(d =>
      OLOAD.then(o => {
        const O = (o && o.series) || {};
        d.series.forEach(s => {
          const e = s.entry;
          if (!e) return;
          const x = s._ol || O[s.id ? String(s.id) : 'e-' + e.slug];
          if (!x) return;
          s.outlook = x.o;
          s.hope = x.hope;
          s.hopeEst = !x.hh;
          if (!e.life_message && x.msg) e.life_message = x.msg;
        });
        return d;
      })
    )
    .then(d =>
      TLOAD.then(t => {
        if (t)
          d.series.forEach(s => {
            const e = s.entry;
            if (!e) return;
            const x = t.grades[s.id ? String(s.id) : 'e-' + e.slug];
            if (x && !e.frames.some(f => f.frame === t.name)) e.frames.unshift(x);
          });
        return d;
      })
    )
    .then(d => {
      D = d;
      ALL = d.series;
      if (window.MPHASE2) window.MFULL = true;
      setGroups(d.groups);
      if (state.profile && !GROUPS.flatMap(g => g[1]).includes(state.profile)) state.profile = '';
      $('#foot').innerHTML =
        `<a href="../">The Blessed Fig Tree</a> · <a href="https://the-blessed-fig-tree-llc-shop.fourthwall.com" target="_blank" rel="noopener">Shop shirts, stickers and puzzles</a> · Preview build ${esc(d.built)}. Neutral descriptions for every family; your choice only changes grades and order. Data: ${TEXT.dataCredit}.`;
      MRENDER();
    })
    .catch(() => {
      if (window.MPHASE2) {
        window.MFULLFAIL = true;
        if (NEEDS_FULL.test(location.hash)) render();
        return;
      }
      $('#app').innerHTML = '<p class="empty">The catalog could not load. Reload the page to try again.</p>';
    });
}
// The first screen draws from the small .slim. files. The full catalog (write-ups, every tradition's reasons,
// the quiz's moral-foundation and folkway scores) is fetched only when a page needs it: an entry, a method page,
// the family quiz or the numbers page (which quotes each tradition's concerns). Most visits never open one, so
// most never download it. A tap on a link to one starts it.
// A guide with GUIDE.entryFiles opens an entry from its own small file instead (loadOne), so only e- pages, the
// method pages and the quiz still want the full catalog there.
const NEEDS_FULL = GUIDE.entryFiles ? /^#(e-|method)/ : /^#(s-|e-|method)/,
  WANTS_FULL = GUIDE.entryFiles
    ? /^#(e-|method|deep|values|numbers)/
    : /^#(s-|e-|method|deep|values|numbers)/;
function fullLoading(one) {
  if (one ? ONE_FAIL.has(one) : window.MFULLFAIL)
    return '<p class="empty">This page could not load. Check your connection and reload the page to try again.</p>';
  if (one)
    return `<div class="mload" role="status"><h1>Opening the full write-up</h1><p class="note">Loading the reasons and grades for this ${WORD.item}.</p></div>`;
  return `<div class="mload" role="status"><h1>Opening the full write-up</h1><div class="bar" aria-hidden="true"><i id="mload-bar"></i></div><p class="note">Loading the reasons and grades for every ${WORD.item}: <span id="mload-pct">0%</span>. This happens once per visit. After that, every ${WORD.item} opens right away.</p></div>`;
}
LOADCAT().then(() => {
  if (!window.MSLIM) return;
  const go = () => {
    if (!window.MSLIM) return;
    window.MSLIM = false;
    window.MPHASE2 = true;
    RALIGN = fetch('realign.json', { cache: 'no-cache' })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null);
    RLOAD = null;
    R = null;
    return LOADCAT();
  };
  if (WANTS_FULL.test(location.hash)) return go();
  const h = () => {
    if (WANTS_FULL.test(location.hash)) {
      window.removeEventListener('hashchange', h);
      document.removeEventListener('pointerdown', tap, true);
      go();
    }
  };
  const tap = e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    const one = GUIDE.entryFiles && a && /^#s-(.+)$/.exec(a.getAttribute('href'));
    if (one) loadOne(decodeURIComponent(one[1])); // start the download on touch, before the page changes
    if (a && WANTS_FULL.test(a.getAttribute('href'))) {
      window.removeEventListener('hashchange', h);
      document.removeEventListener('pointerdown', tap, true);
      go();
    }
  };
  window.addEventListener('hashchange', h);
  document.addEventListener('pointerdown', tap, true);
});
