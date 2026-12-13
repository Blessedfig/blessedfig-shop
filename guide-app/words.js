// ---- Hard words: a plain-language dictionary, and tap or hover definitions wherever a hard word appears. ----
// Loaded after explained.js, so it uses the main script's globals (esc, tslug, LENS_RENAME).
// Every definition is short, neutral and in everyday words: what the idea or word means, never whether it is right.
//
// window.term(name, shown)  a word the reader can tap (or hover) for its meaning; plain text if we have no definition
// window.defineIn(text)     escapes text and makes the first use of each hard word in it tappable
// window.wordDef(name)      {t, d, k} for a word or philosophy: its name, definition, and kind ('p' philosophy, 'w' word)
// window.WORD_LIST          the hard words (not philosophies), A to Z, for the glossary
(function () {
  // Philosophies, in the names the guide shows. [name, plain meaning, other names it goes by]
  const PHIL = [
    [
      'Christian',
      'The belief that God made the world good, people went wrong through sin, and Jesus Christ brings forgiveness and new life.',
    ],
    [
      'Jewish',
      'Belief in one God who made a lasting promise (a covenant) with the Jewish people, lived out through His law, memory and family tradition.',
    ],
    [
      'Islamic',
      'Belief in one God (Allah) and living by His will, as taught in the Qur’an, through prayer and a close community.',
    ],
    [
      'Hindu ideas',
      'Ideas from India: each person has a duty to live out (dharma), what you do comes back to you (karma), the soul is born again and again, and the goal is to be set free from that cycle.',
      ['Hindu'],
    ],
    [
      'Buddhist ideas',
      'The Buddha’s teaching that suffering comes from wanting and holding on, that nothing lasts forever, and that a path of kindness, meditation and wisdom leads to peace.',
      ['Buddhist (Dharmic)', 'Dharmic (Buddhist)'],
    ],
    [
      'Dharmic (Hindu/Buddhist)',
      'Hindu or Buddhist ideas: living out your duty, what you do coming back to you (karma), being born again, and finding freedom from that cycle.',
      ['Dharmic'],
    ],
    [
      'Taoist ideas',
      'A Chinese teaching about going with the natural flow of things instead of forcing them, and keeping life in balance.',
      ['Taoist cosmology', 'Taoism', 'Daoism'],
    ],
    [
      'Confucian ethics',
      'A Chinese teaching that a good life comes from honoring parents and elders, being loyal and polite, and always working to be a better person.',
      ['Confucianism'],
    ],
    [
      'Pantheist/New Age',
      'The belief that God and the universe are the same thing, that everything is connected energy, and that the mind can shape what happens.',
      ['Pantheism', 'New Age'],
    ],
    [
      'Pagan/occult',
      'A world of spirits, nature gods, curses and magic, where rituals and deals with spirits are treated as real.',
    ],
    [
      'Feel-good faith',
      'A common modern belief that God mostly wants people to be nice and happy, and stays in the background until needed. Researchers call it “moralistic therapeutic deism.”',
      ['Moralistic therapeutic deism'],
    ],
    [
      'Secular humanism',
      'Living a good life by reason, science and kindness, without religion. People make their own meaning and their own rules.',
      ['Secular humanist'],
    ],
    [
      'Naturalism',
      'The view that nature is all there is. Everything, even our thoughts and our sense of right and wrong, has a natural cause.',
    ],
    [
      'Existentialism',
      'The idea that life doesn’t come with a built-in purpose, so each person has to make their own meaning through the choices they make, and own those choices.',
      ['Existentialist'],
    ],
    [
      'Absurdism',
      'The idea that the world never answers our big “why” questions, and the best response is to keep living fully anyway, even cheerfully.',
      ['the absurd'],
    ],
    [
      'Nihilism',
      'The belief that nothing really matters: there is no true meaning and no real right or wrong.',
      ['Nihilist'],
    ],
    [
      'Anti-natalism',
      'The belief that having children is wrong, because every life will include suffering.',
      ['Antinatalism'],
    ],
    [
      'Transhumanism',
      'The hope that technology can carry people past human limits like sickness, old age and death.',
    ],
    [
      'Classical virtue ethics',
      'An old idea from the Greeks: you become a good person by building good habits, like courage, honesty, fairness and self-control, until they are part of who you are.',
      ['Virtue ethics'],
    ],
    [
      'Stoicism',
      'Worry only about what you can control, accept the rest calmly, and keep your feelings from running you.',
      ['Stoic'],
    ],
    [
      'Duty ethics (deontology)',
      'Some things are right or wrong no matter how they turn out. You keep your word and tell the truth even when breaking the rule would pay off.',
      ['Deontology', 'Duty ethics'],
    ],
    [
      'Bushido / honor code',
      'The Japanese samurai code: loyalty, courage, self-control, good manners, and keeping your honor even if it costs your life.',
      ['Bushido'],
    ],
    [
      'Pacifism / nonviolence',
      'The belief that violence and war are wrong, and that conflicts should be settled peacefully, even when it costs you.',
      ['Pacifism', 'Pacifist'],
    ],
    ['Utilitarianism', 'Do whatever brings the most good to the most people.', ['Utilitarian']],
    ['Pragmatism', 'Judge an idea by whether it works in real life.'],
    [
      'Expressive individualism',
      'The belief that your true self is found in your own feelings and wants, and a good life means living that out, whatever others expect.',
    ],
    ['Hedonism', 'The belief that pleasure and enjoyment are the most important things in life.'],
    [
      'Consumerism',
      'The belief that buying and owning things, and the status they bring, will make you happy.',
    ],
    [
      'Strength rules',
      'The belief that the strong have the right to win and to rule, and the weak have no claim on them. Also called “might makes right.”',
      ['Might makes right'],
    ],
    [
      'Traditionalism',
      'The belief that the customs, faith and ways of life handed down to us hold hard-won wisdom and should be kept.',
    ],
    [
      'Progressivism',
      'The belief that society should keep changing toward more equality and fewer old restrictions.',
    ],
    [
      'Communitarianism',
      'The belief that people do best in close communities where everyone freely looks out for each other.',
    ],
    [
      'Authoritarianism',
      'The belief that people should obey a ruler or government over their own conscience, with order kept from the top down.',
      ['Collectivism/authoritarianism', 'Authoritarian'],
    ],
    [
      'Liberalism',
      'Here it means the older, broad idea (not a political party): everyone has equal rights, government needs the consent of the people, and people who disagree should put up with each other.',
    ],
    [
      'Libertarianism',
      'As much personal freedom as possible, with as little control as possible from government or anyone else.',
      ['Libertarian'],
    ],
    [
      'Anarchism',
      'The belief that no government or ruler should have power over people by force, and that communities should run on free agreement instead.',
      ['Anarchist'],
    ],
    [
      'Patriotism / nationalism',
      'Love of and loyalty to your country. Nationalism goes a step further: your nation should rule itself and come first in your loyalty.',
      ['Nationalism', 'Patriotism'],
    ],
    [
      'Critical theory',
      'A way of looking at society as shaped by power: some groups hold others down, often through hidden rules and habits, and that should be brought to light.',
    ],
    [
      'Marxism',
      'Karl Marx’s idea that history is a struggle between owners and workers, with owners taking advantage of workers.',
      ['Marxist'],
    ],
    [
      'Feminism',
      'Pushing back on limits and harms placed on women and girls. Feminists disagree a lot among themselves about what that means.',
    ],
    [
      'Postmodernism',
      'Doubt that any one big story explains everything. Truth and identity are seen as things people and cultures build.',
      ['Postmodern'],
    ],
    ['Environmentalism', 'The belief that nature matters for its own sake and needs protecting.'],
  ];

  // Other hard words used across the guides. [word, plain meaning, other forms, show it inline (default true)]
  const HARD = [
    // How the guide talks about stories
    [
      'Worldview',
      'The big-picture beliefs a person uses to make sense of life: what is real, what is good, and what matters most.',
      ['Worldviews'],
    ],
    [
      'Philosophy',
      'A set of ideas about how the world works and how to live. In this guide, each philosophy is a way of seeing life that a story can agree with, question or argue against.',
      ['Philosophies'],
      false,
    ],
    [
      'Affirms',
      'Agrees with an idea and shows it working out well. Graded S or A when the story is close to it.',
      ['Affirmed', 'Affirm'],
      false,
    ],
    [
      'Critiques',
      'Questions an idea or shows where it goes wrong. Graded D or F.',
      ['Critiqued', 'Critique'],
      false,
    ],
    [
      'Explores',
      'Looks at an idea from different sides without settling on an answer. Graded C.',
      ['Explored'],
      false,
    ],
    ['Stance', 'Where a story stands on an idea: for it, against it, or just exploring it.', [], false],
    [
      'Strength',
      'How much the story is built around an idea, from 0 (it barely comes up) to 10 (it is the heart of the story).',
      [],
      false,
    ],
    [
      'Provisional',
      'A first-pass grade that may change once someone checks it more closely.',
      ['Provisional grade'],
    ],
    [
      'Strawman',
      'Showing the other side only through foolish or hateful characters, never at its best.',
      ['Straw man'],
    ],
    [
      'Heavy-handed',
      'The story keeps stopping to tell the reader what to think, through speeches or narration.',
    ],
    ['Preachiness', 'How hard a story pushes its message on the reader, from 0 to 10.', ['Preachy']],
    [
      'Moral foundations',
      'Six gut-level instincts about right and wrong (care, fairness, loyalty, authority, sanctity and liberty) that people weigh differently. From psychologist Jonathan Haidt.',
      ['Moral Foundations Theory'],
    ],
    ['Sanctity', 'Treating some things as holy or pure, and being repelled by what spoils them.'],
    ['Hierarchy', 'A ranking of people from top to bottom, like a chain of command.'],
    ['Folkways', 'The customs and habits of a group of people, passed down over generations.', ['Folkway']],
    [
      'World Values Survey',
      'A long-running survey that asks people in nearly 100 countries what they believe and value.',
    ],
    [
      'Pew',
      'The Pew Research Center, a nonpartisan research group. This guide names traditions the way its big religion survey does.',
      ['Pew Research Center'],
      false,
    ],
    // Faith words
    ['Secular', 'Not religious; about everyday life rather than faith.'],
    ['Non-theistic', 'Without belief in a god.'],
    ['Deism', 'Belief in a God who made the world but mostly stays out of it.'],
    ['Polytheism', 'Belief in many gods.'],
    ['Covenant', 'A serious, lasting promise, especially between God and people.', ['Covenants']],
    [
      'Sacrament',
      'A holy rite, like baptism or communion, that many Christians believe passes on God’s grace.',
      ['Sacraments'],
    ],
    ['Liturgy', 'A set order of worship, with the same prayers and parts each service.', ['Liturgies']],
    ['Catechism', 'A book that lays out a church’s teaching, often as questions and answers.'],
    [
      'Theosis',
      'The Orthodox Christian belief that a person can grow, over a lifetime, into closer and closer union with God.',
    ],
    [
      'Trinity',
      'The Christian belief that one God is three persons: the Father, the Son and the Holy Spirit.',
    ],
    [
      'Church Fathers',
      'Early Christian teachers and writers, mostly from the first 800 years of the Church.',
    ],
    ['Patriarch', 'A senior bishop who leads a whole branch of the Orthodox Church.', ['Patriarchs'], false],
    [
      'Evangelical',
      'Christians who stress a personal faith in Jesus, being “born again,” the Bible’s authority and sharing the faith.',
      ['Evangelicals'],
      false,
    ],
    [
      'Denomination',
      'A named branch of Christianity, such as Lutheran, Methodist or Baptist.',
      ['Denominations'],
    ],
    ['Congregation', 'The people who belong to one local church.', ['Congregations'], false],
    ['Born again', 'A Christian phrase for a new start with God through a personal faith in Jesus.'],
    [
      'Speaking in tongues',
      'Praying aloud in a language the speaker does not know, which Pentecostal Christians see as a gift of the Holy Spirit.',
      ['tongues'],
    ],
    ['Radical Reformation', 'The 1500s movement that started the Mennonite, Amish and related churches.'],
    ['Spiritism', 'Trying to contact the spirits of the dead.'],
    ['Torah', 'The first five books of the Hebrew Bible, and, more broadly, all Jewish teaching and law.'],
    ['Halakha', 'Jewish law: the rules for daily life, from the Sabbath to food.'],
    ['Kosher', 'Food allowed under Jewish law.'],
    ['Haredi', 'The most strictly traditional Orthodox Jewish communities.'],
    ['Tikkun olam', 'Hebrew for “repairing the world”: doing good and working for justice.'],
    [
      'Qur’an',
      'The holy book of Islam, which Muslims believe is God’s own word.',
      ["Qur'an", 'Quran', 'Koran'],
    ],
    ['Sunnah', 'The example of the Prophet Muhammad’s words and actions, which Muslims follow.'],
    [
      'Sunni and Shia',
      'The two largest branches of Islam. They split early over who should lead after Muhammad.',
      ['Sunni', 'Shia'],
    ],
    ['Dharma', 'Duty and right order: how a person ought to live, given their place in life.'],
    ['Karma', 'The idea that what you do, good or bad, comes back to you, in this life or the next.'],
    ['Samsara', 'The cycle of being born, dying and being born again.'],
    ['Reincarnation', 'Being born again into a new body after death.', ['Reincarnated', 'Rebirth']],
    ['Moksha', 'In Hindu belief, being set free from the cycle of rebirth.'],
    ['Nirvana', 'In Buddhist belief, the peace that comes when wanting ends and rebirth stops.'],
    ['Dukkha', 'The Buddhist word for the suffering, or never-quite-satisfied feeling, in ordinary life.'],
    ['Bhakti', 'Loving devotion to God, in Hindu practice.'],
    ['Avatar', 'In Hindu belief, a god appearing on earth in a body.', ['Avatars']],
    [
      'Eightfold Path',
      'The Buddha’s eight-part guide to living: right views, words, actions, work, effort and focus.',
    ],
    [
      'Five Precepts',
      'The five basic Buddhist rules: no killing, stealing, sexual wrongdoing, lying or getting intoxicated.',
    ],
    ['Theravada', 'The older school of Buddhism, followed mostly in Sri Lanka and Southeast Asia.'],
    [
      'Mahayana',
      'The large school of Buddhism followed in China, Japan and Korea, including Zen and Pure Land.',
    ],
    ['Vajrayana', 'The school of Buddhism followed in Tibet, known for ritual and chanting.'],
    [
      'Pure Land',
      'A Buddhist school that trusts in Amida Buddha to bring believers to a land of peace after death.',
    ],
    ['Zen', 'A Japanese school of Buddhism built around meditation and simple, direct experience.'],
    ['Obon', 'A Japanese summer festival when families welcome back the spirits of their ancestors.'],
    ['Dao', 'Chinese for “the Way”: the natural order behind all things.', ['Tao']],
    ['Wu wei', 'Chinese for “not forcing”: acting in step with the natural flow of things.'],
    ['Yin and yang', 'Opposite forces, like dark and light or rest and action, that balance each other.'],
    ['Qi', 'In Chinese thought, the life energy that flows through all things.'],
    ['Kami', 'In Shinto, the spirits of nature, places, ancestors and great people.'],
    ['Shinto', 'Japan’s native religion of honoring spirits (kami) at shrines and festivals.', [], false],
    ['Occult', 'Hidden or secret practices meant to reach spirits or work magic.', [], false],
    ['Thetan', 'In Scientology, a person’s true spiritual self.'],
    ['Auditing', 'In Scientology, one-on-one counseling meant to free a person from past pain.'],
    // Everyday words that are still hard
    ['Coercive', 'Using force or threats to make people do things.', ['Coercion']],
    ['Rectitude', 'Being upright and honest in how you act.'],
    ['Chastity', 'Sexual self-control: no sex outside marriage, and faithfulness within it.'],
    ['Partisan', 'Taking one political party’s side.'],
    ['Bodily autonomy', 'A person’s right to decide what happens to their own body.'],
    ['Interdependent', 'Depending on each other.'],
    // Book words
    ['Shōnen', 'Manga made mainly for teen boys, often action and adventure.', ['Shonen']],
    ['Shōjo', 'Manga made mainly for teen girls, often about friendship and romance.', ['Shojo']],
    ['Seinen', 'Manga made for adult men.'],
    ['Josei', 'Manga made for adult women.'],
    ['Isekai', 'A story where the hero is carried off to, or reborn in, another world.'],
    [
      'Light novel',
      'A short Japanese novel with manga-style pictures, for teens and young adults.',
      ['Light novels'],
    ],
    ['Omnibus', 'One book that collects several volumes together.', ['Omnibus edition']],
  ];

  const norm = s =>
    String(s || '')
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s+/g, ' ')
      .trim();
  const MAP = new Map(),
    AUTO = []; // [form, entry] for words shown inline in running text
  const add = (k, rows) =>
    rows.forEach(([t, d, also = [], auto = true]) => {
      const e = { t, d, k };
      [t, ...also].forEach(f => {
        if (!MAP.has(norm(f))) MAP.set(norm(f), e);
        if (auto) AUTO.push([f, e]);
      });
    });
  add('p', PHIL);
  add('w', HARD);
  // Philosophies that are everyday words stay plain in running text (they are still tappable on the breakdown).
  const PLAIN_IN_TEXT = new Set([
    'christian',
    'jewish',
    'islamic',
    'feminism',
    'consumerism',
    'environmentalism',
    'liberalism',
    'patriotism',
    'nationalism',
    'hindu',
    'buddhist ideas',
    'hindu ideas',
  ]);

  window.wordDef = function (name) {
    const n = norm(name);
    if (!n) return null;
    const r = typeof LENS_RENAME === 'undefined' ? {} : LENS_RENAME;
    for (const [a, b] of Object.entries(r)) if (norm(a) === n) return MAP.get(norm(b)) || null;
    return MAP.get(n) || MAP.get(n.replace(/\s*\(.*\)$/, '')) || null;
  };

  const anchor = e => `#explained-${e.k === 'p' ? 'l' : 'w'}-${tslug(e.t)}`;
  window.term = function (name, shown) {
    const e = wordDef(name),
      txt = esc(shown == null ? name : shown);
    return e
      ? `<span class="term" role="button" tabindex="0" aria-haspopup="dialog" data-term="${esc(e.t)}">${txt}</span>`
      : txt;
  };

  // The first use of each hard word in a piece of plain text becomes tappable.
  const RX = (() => {
    const forms = AUTO.map(([f]) => f)
      .filter(f => !PLAIN_IN_TEXT.has(norm(f)))
      .sort((a, b) => b.length - a.length)
      .map(f =>
        f
          .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          .replace(/['’]/g, "['’]")
          .replace(/\s*\/\s*/g, '\\s*/\\s*')
          .replace(/ /g, '\\s+')
      );
    return new RegExp(`(^|[^\\p{L}\\p{N}])(${forms.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  })();
  window.defineIn = function (text, seen = new Set()) {
    text = String(text == null ? '' : text);
    let out = '',
      at = 0;
    for (const m of text.matchAll(RX)) {
      const e = wordDef(m[2]),
        start = m.index + m[1].length;
      if (!e || seen.has(e.t)) continue;
      seen.add(e.t);
      out += esc(text.slice(at, start)) + term(e.t, m[2]);
      at = start + m[2].length;
    }
    return out + esc(text.slice(at));
  };

  window.WORD_LIST = HARD.map(([t, d]) => ({ t, d, k: 'w' })).sort((a, b) =>
    a.t.localeCompare(b.t, 'en', { sensitivity: 'base' })
  );
  window.PHIL_PLAIN = Object.fromEntries(PHIL.map(([t, d]) => [t, d]));

  // ---- The pop-up: tap or click to open (and to pin), hover on a mouse, Escape or a tap elsewhere to close. ----
  const css = `
.term{border-bottom:1.5px dotted currentColor;cursor:help;text-decoration:none;border-radius:2px}
.term:hover,.term:focus-visible,.term[aria-expanded="true"]{color:var(--accent);outline:none;background:color-mix(in srgb,var(--accent) 10%,transparent)}
.term-pop{position:fixed;z-index:1000;max-width:min(340px,calc(100vw - 24px));background:var(--panel);color:var(--ink);border:1px solid var(--rule);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:10px 14px;font:400 .92rem/1.45 var(--f-body);text-align:left;white-space:normal}
.term-pop[hidden]{display:none}
.term-pop b{display:block;font-family:var(--f-display);font-size:1rem;margin-bottom:2px}
.term-pop p{margin:0}
.term-pop a{display:inline-block;margin-top:6px;font:600 .82rem var(--f-body);color:var(--accent)}
.xp .xc.flash,.xp .xw.flash{box-shadow:0 0 0 3px var(--accent)}
.xp .plain{background:color-mix(in srgb,var(--accent) 7%,transparent);border-radius:6px;padding:6px 8px}
.xp .xws{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px 18px;margin:0}
.xp .xw{scroll-margin-top:90px;border-radius:8px;padding:6px 8px}
.xp .xw dt{font-weight:800;font-family:var(--f-display)}
.xp .xw dd{margin:2px 0 0}
.xp .az{display:flex;flex-wrap:wrap;gap:4px}
.xp .az a{font:700 .82rem var(--f-body);min-width:28px;text-align:center;padding:4px 6px;border:1px solid var(--rule);border-radius:6px;color:var(--ink);text-decoration:none}
.xp .az a:hover{border-color:var(--accent);color:var(--accent)}
.lensdef{margin:0;font-size:.95rem}
`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  let pop = null,
    cur = null,
    pinned = false,
    hideT = 0;
  const ensure = () => {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.className = 'term-pop';
    pop.id = 'term-pop';
    pop.setAttribute('role', 'dialog');
    pop.hidden = true;
    pop.addEventListener('mouseenter', () => clearTimeout(hideT));
    pop.addEventListener('mouseleave', () => !pinned && hideSoon());
    pop.addEventListener('click', ev => {
      if (ev.target.closest('a')) close();
    });
    document.body.appendChild(pop);
    return pop;
  };
  function open(el, pin) {
    const e = wordDef(el.dataset.term);
    if (!e) return;
    clearTimeout(hideT);
    if (cur && cur !== el) cur.setAttribute('aria-expanded', 'false');
    cur = el;
    pinned = pin;
    const p = ensure();
    p.setAttribute('aria-label', e.t);
    p.innerHTML = `<b>${esc(e.t)}</b><p>${esc(e.d)}</p><a href="${anchor(e)}">${e.k === 'p' ? 'More about it in the glossary' : 'See every hard word'} →</a>`;
    p.hidden = false;
    el.setAttribute('aria-expanded', 'true');
    el.setAttribute('aria-controls', 'term-pop');
    const r = el.getBoundingClientRect(),
      w = p.offsetWidth,
      h = p.offsetHeight,
      vw = document.documentElement.clientWidth,
      vh = window.innerHeight;
    const left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, vw - w - 12));
    const top = r.bottom + 8 + h > vh - 8 && r.top - 8 - h > 8 ? r.top - 8 - h : r.bottom + 8;
    p.style.left = left + 'px';
    p.style.top = top + 'px';
  }
  function close() {
    clearTimeout(hideT);
    if (pop) pop.hidden = true;
    if (cur) cur.setAttribute('aria-expanded', 'false');
    cur = null;
    pinned = false;
  }
  const hideSoon = () => {
    clearTimeout(hideT);
    hideT = setTimeout(close, 200);
  };
  const hover = matchMedia('(hover: hover) and (pointer: fine)');

  // Capture phase, so a word inside a link (a list row) opens its meaning instead of following the link.
  document.addEventListener(
    'click',
    ev => {
      const el = ev.target.closest && ev.target.closest('.term');
      if (el) {
        ev.preventDefault();
        ev.stopPropagation();
        if (cur === el && pinned) close();
        else open(el, true);
      } else if (pop && !pop.hidden && !ev.target.closest('.term-pop')) close();
    },
    true
  );
  document.addEventListener('keydown', ev => {
    const el = ev.target.closest && ev.target.closest('.term');
    if (el && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      if (cur === el && pinned) close();
      else open(el, true);
    } else if (ev.key === 'Escape' && cur) {
      const back = cur;
      close();
      back.focus();
    }
  });
  document.addEventListener('mouseover', ev => {
    if (!hover.matches) return;
    const el = ev.target.closest && ev.target.closest('.term');
    if (el && !pinned) open(el, false);
  });
  document.addEventListener('mouseout', ev => {
    if (!hover.matches || pinned) return;
    const el = ev.target.closest && ev.target.closest('.term');
    if (el && !el.contains(ev.relatedTarget)) hideSoon();
  });
  window.addEventListener('hashchange', close);
  window.addEventListener('scroll', () => cur && !pinned && close(), { passive: true });
  window.addEventListener('resize', close);
})();
