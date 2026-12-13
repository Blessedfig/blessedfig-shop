'use strict';
// =====================================================================
//  DRAFT r6-story-light · "Who stands behind the counter" · Story Weaver Light (game bots, round 6, Stories, Dec 13, 2026)
//  Drift stage 2, the uncanny. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE.
//  The servant's name (THE STOCK CLERK), the clerks and their names are working titles; the clerks are invented people.
//
//  WHAT IT IS: a servant of Daimon has put one stock figure behind every counter in town: the same red-haired woman in the
//  same yellow jacket, with a blank name badge, breathing in step with every copy of herself. (In the public game this is a
//  bug, tfsFolkPick hashing only the role word; here it is the story.) Fiction flattens people into types so they can be read
//  fast; this is that, done to a town. The clerks say the stock lines ("Can I help you find anything?" "We've always been
//  here.") and on Fifth Avenue a copy of her stands outside each drowned counter, no coat, in the snow.
//  THE UNDO: bring the counter one true, sourced particular about ITS OWN address, read at its source in town:
//    · Harper's Mercantile, 824 Fifth: the library's microfilm of the Daily Journal (Woolworth's five-and-ten opened at 824 on
//      Friday, Sept. 15, 1916; its closing was announced Dec. 23, 1992; the high school's DECA Co-op Shop opened there in 1993).
//    · Simply Vintage And Primitive, 807 Fifth: the museum volunteer's 1922 History, its business directory (the Palace Garage
//      at 807).
//    · Chase Bank, 700 Fifth, the tellers: the library's Sanborn map case (1889: the post office in a two-story frame building
//      on this corner) or the Antigo Republican on microfilm (1897: an office card, "Cleary Building, Opposite P.O.").
//  You only hold a particular once you have read it (no guessing: the "true" menu is empty until you go). A TRUE fact about
//  ANOTHER address slides off ("every old building has a story like that"): true is not enough, it has to be true HERE. A
//  MADE-UP detail that sounds right (a tunnel, a ghost, a gangster) is the type's favourite food: she loves it, and one more
//  copy of her stands on the sidewalk. The right fact: the clerk stops mid-smile, comes back to their own look (the game's
//  own townsfolk sheets, consistently: elder, townsman, colour variants), says one line about the work, and
//  the badge has a name on it. The tellers at Chase come back all three at once; one of them is the woman the type was made
//  from, getting her own jacket back.
//  THE SERVANT (THE STORY only, after all three counters): the type slides off the last clerk like a coat and stands up by
//  itself: a giant made of the same tiny clerk, hundreds of her, packed into the shape of one. Rule (new, fair, readable): it
//  wears one stock face at a time, shown over its head, and puts on the next after every move it makes, always in the same
//  order. Each face has one true answer: "CAN I HELP YOU?" takes a QUESTION, "WE'VE ALWAYS BEEN HERE" takes LISTEN (and under
//  it you hear the dates you brought), "HELLO, MY NAME IS ___" takes NAME IT. STRIKE only feeds a type (it drinks FORCE). A
//  fresh LV1 hero who reads the face wins; a STRIKE-only player cannot. Losing costs nothing. In EXPLORE TOWN the same scene
//  plays without the fight.
//  INTEGRATED, NOT DESTROYED: a type is how strangers get read at all, a first sketch. It takes off its badge, and for the
//  first time stands on the customer side of a counter, in line, waiting its turn (it stays there, at the counter where you
//  met it). THE DOOR BACK TO ANTIGO (the open thread): the blank badge turns up on the Fig Tree's own doorstep. Front:
//  HELLO, MY NAME IS ____. Back, typed: CALLBACK: BOOKSELLER. ANY TYPE WILL DO. Somebody is casting the bookstore next.
//
//  HOW TO REACH IT: /unwritten/?draft=r6-story-light, NEW GAME (EXPLORE TOWN or THE STORY). On Fifth Avenue the same clerk
//  stands outside Harper's Mercantile (824, west of the Fig Tree on its own side), Simply Vintage And Primitive (807, across
//  the street, near the Fig Tree) and Chase Bank (700, the Superior Street corner, a block east across Clermont). Go in and talk to the clerk
//  or a teller. The sources: the Antigo Public Library (617 Clermont), talk to the LIBRARIAN > "The old papers and maps";
//  the museum (404 Superior St), the VOLUNTEER > "Look something up" > "Fifth Avenue businesses, 1922". Back at the counter:
//  "Tell them something true about this place", pick the source, pick the particular.
//
//  RULES KEPT: draft state is one key in the save, G['draft:r6-story-light'] (the public game ignores it). Without the flag
//  this file never loads. No real clock. No business is a villain (the shops are drowned, the clerks invented, no owner
//  named, nothing said about any business today); 802/808 (locked), 816 and 836 (earlier drafts) are not used. No new image
//  files: the badge and face labels are code; the foe still is built in code from Christian's townswoman sheet (the stock
//  clerk's own frame, its own pixels, one art pixel = one still pixel, outlined #1a1410). No quotes after 1930. Nothing
//  romantic. Facts: claude/fifth-avenue-addresses.md (ADJ Sept. 14 and 16, 1916; ADJ Dec. 23, 1992; ADJ Dec. 8, 1993;
//  AR Jan. 14, 1897, p. 8; Sanborn 1889/1904/1909/1919; the 1922 county history's directory).
// =====================================================================
const DRAFT_R6SL = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof ROOM_HOOK === 'undefined') return null;
  const GK = 'draft:r6-story-light';
  const K = '#1a1410';
  const FOE = 'r6l_stock';
  const findB = (name, addr) => BLD.find(b => b && b.name === name && b.addr === addr);
  // ---------- the three counters ----------
  // STAND-IN (Christian rewrites): every name and line of the clerks
  const COUNTERS = [
    {
      id: 'c824',
      b: findB("Harper's Mercantile", '824 5TH AVE'),
      folk: 'clerk',
      place: "Harper's Mercantile, 824 Fifth",
      right: ['wool16', 'wool92'],
      // the restored look: one of Christian's sheets, a colour variant
      looks: [['townsman', 2]],
      names: ['Theo'],
    },
    {
      id: 'c807',
      b: findB('Simply Vintage And Primitive', '807 5TH AVE'),
      folk: 'clerk',
      place: 'Simply Vintage And Primitive, 807 Fifth',
      right: ['garage'],
      looks: [['elder_m', 0]],
      names: ['Walt'],
    },
    {
      id: 'c700',
      b: findB('Chase Bank', '700 5TH AVE'),
      folk: 'teller',
      place: 'Chase Bank, 700 Fifth',
      right: ['po1889', 'po1897'],
      looks: [
        ['townsman', 0],
        ['elder_w', 0],
        ['townwoman', -1], // -1: the stock sheet in a different colour than the stock (she is the one it was copied from)
      ],
      names: ['Ray', 'Bev', 'Dana'],
    },
  ].filter(c => c.b);
  if (COUNTERS.length < 3) return null;
  const byB = new Map(COUNTERS.map(c => [c.b, c]));
  // ---------- the particulars, and where each is read ----------
  // Sources: claude/fifth-avenue-addresses.md. t: the note's title (no address in it: you have to remember where it was).
  const FACTS = {
    wool16: {
      src: 'djm',
      addr: '824',
      t: 'A five-and-ten opens, 1916',
      s: 'F. W. Woolworth Co. opened its five-and-ten-cent store at 824 Fifth Avenue on Friday, Sept. 15, 1916. (Antigo Daily Journal, Sept. 14 and 16, 1916)',
    },
    wool92: {
      src: 'djm',
      addr: '824',
      t: 'The five-and-ten closes, 1992',
      s: 'The Woolworth store at 824 Fifth announced its closing on Dec. 23, 1992, after 76 years. A year later the high school’s DECA Co-op Shop opened in the old store. (Antigo Daily Journal, Dec. 23, 1992; Dec. 8, 1993)',
    },
    po1897: {
      src: 'arm',
      addr: '700',
      t: '“Opposite P.O.”, 1897',
      s: 'An 1897 office card: “Cleary Building, Opposite P.O.” The Cleary building was the corner at 701; across Fifth, at 700, was the post office. (Antigo Republican, Jan. 14, 1897, p. 8)',
    },
    po1889: {
      src: 'map',
      addr: '700',
      t: 'A post office on a corner, 1889',
      s: 'The 1889 Sanborn map: at the northwest corner of Fifth and Superior, 700 Fifth, a two-story frame building, the POST OFFICE. By 1904 a bank stood on that corner, and in 1919 still a bank.',
    },
    po1909: {
      src: 'map',
      addr: '819',
      t: 'A post office mid-block, 1909',
      s: 'The 1909 Sanborn map: the POST OFFICE in a two-story brick building at 819 Fifth, mid-block on the south side.',
    },
    barber: {
      src: 'map',
      addr: '830',
      t: 'A barber, on every map',
      s: 'The Sanborn maps: a barber at 830 Fifth in 1889, 1904, 1909 and 1919. Thirty years, one trade.',
    },
    garage: {
      src: 'hist',
      addr: '807',
      t: 'A garage, 1922',
      s: 'The 1922 History’s directory of businesses: the Palace Garage at 807 Fifth Avenue. (On the 1909 map, 807 held billiards.)',
    },
    shoes: {
      src: 'hist',
      addr: '811',
      t: 'A shoe store, 1922',
      s: 'The 1922 History’s directory: Nolte’s Shoe Store at 811 Fifth Avenue.',
    },
    hardware: {
      src: 'hist',
      addr: '813',
      t: 'A hardware store since 1900',
      s: 'The 1922 History’s directory: Antigo Hardware at 813–815 Fifth Avenue, there since Sept. 1, 1900.',
    },
  };
  const SRC = {
    djm: 'The Daily Journal, on microfilm',
    arm: 'The Antigo Republican, on microfilm',
    map: 'The Sanborn maps',
    hist: 'The 1922 History',
  };

  // ---------- saved state: one key in the save ----------
  const blank = () => ({ facts: {}, done: {}, fed: 0, met: 0, won: 0, lost: 0, solved: 0, where: '', badge: 0, wrong: 0, hinted: 0 });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return s;
  }
  const save = () => typeof saveGame === 'function' && saveGame();
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const done = c => !!S().done[c.id];
  const doneN = () => COUNTERS.filter(done).length;
  const solved = () => !!S().solved;
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const F = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };

  // ---------- the look: one stock figure behind every counter, and the clerks' own looks back ----------
  const tfsBy = id => (typeof TFS !== 'undefined' ? TFS.find(d => d.id === id) : null);
  let STOCK = null; // the public game's 'clerk' pick: the type, everywhere
  const stock = () => STOCK || (STOCK = (typeof tfsFolkPick === 'function' && window.__r6lOrigPick && window.__r6lOrigPick('clerk')) || null);
  // each clerk's own id: r6l_<counter>_<n>
  const own = {};
  function ownPick(who) {
    if (own[who]) return own[who];
    const m = /^r6l_(c\d+)_(\d+)$/.exec(who);
    if (!m) return null;
    const c = COUNTERS.find(q => q.id === m[1]);
    if (!c) return null;
    const [id, v0] = c.looks[+m[2] % c.looks.length];
    const d = tfsBy(id);
    if (!d) return null;
    if (v0 < 0) {
      const dd = ownJacket(d);
      return dd ? (own[who] = { d: dd, v: 0 }) : null;
    }
    return (own[who] = { d, v: v0 });
  }
  // Dana: the woman the type was copied from, in her own jacket. The game's colour variants leave yellows alone (they turn
  // only clothes outside the skin/hair/leather band), so her yellow jacket is turned to blue here, the same way: hue only,
  // on the saturated yellow band of the jacket, skin, hair, satchel, outline and jeans untouched. The file is not changed.
  const jacketMemo = new Map();
  function ownJacket(d) {
    if (jacketMemo.has(d)) return jacketMemo.get(d);
    const r = ownJacket0(d);
    if (r) jacketMemo.set(d, r);
    return r;
  }
  function ownJacket0(d) {
    if (!d || !d.im || !d.im.width) return null;
    const c = document.createElement('canvas');
    c.width = d.im.width;
    c.height = d.im.height;
    const g = c.getContext('2d');
    g.drawImage(d.im, 0, 0);
    const D = g.getImageData(0, 0, c.width, c.height),
      p = D.data;
    const hue2 = (a, b, t) => {
      t = (t + 1) % 1;
      return t < 1 / 6 ? a + (b - a) * 6 * t : t < 1 / 2 ? b : t < 2 / 3 ? a + (b - a) * (2 / 3 - t) * 6 : a;
    };
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue;
      const r = p[i] / 255,
        gg = p[i + 1] / 255,
        b = p[i + 2] / 255,
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b),
        l = (mx + mn) / 2,
        dd = mx - mn;
      if (dd < 0.05) continue;
      const s = l > 0.5 ? dd / (2 - mx - mn) : dd / (mx + mn);
      let h = mx === r ? ((gg - b) / dd + (gg < b ? 6 : 0)) / 6 : mx === gg ? ((b - r) / dd + 2) / 6 : ((r - gg) / dd + 4) / 6;
      if (!((h >= 0.1 && h <= 0.19 && s > 0.5 && l > 0.3) || (h >= 0.088 && h < 0.1 && s > 0.75 && l > 0.3 && l < 0.6))) continue;
      const L2 = l * 0.85,
        S2 = s * 0.8,
        q = L2 < 0.5 ? L2 * (1 + S2) : L2 + S2 - L2 * S2,
        pp = 2 * L2 - q;
      p[i] = Math.round(hue2(pp, q, 0.6 + 1 / 3) * 255);
      p[i + 1] = Math.round(hue2(pp, q, 0.6) * 255);
      p[i + 2] = Math.round(hue2(pp, q, 0.6 - 1 / 3) * 255);
    }
    g.putImageData(D, 0, 0);
    return Object.assign({}, d, { im: c, var: {} });
  }
  const isOwn = who => /^r6l_c\d+_\d+$/.test(who);
  const counterOf = who => COUNTERS.find(c => who.startsWith('r6l_' + c.id + '_'));
  if (typeof tfsFolkPick === 'function') {
    window.__r6lOrigPick = window.tfsFolkPick;
    extend('tfsFolkPick', function (next, who) {
      if (who === 'r6l_type') return next('clerk');
      // after the solve: every other clerk and teller in town gets a look of their own (picked by where they stand)
      if ((who === 'clerk' || who === 'teller') && solved() && CUR_KEY) return freedPick(CUR_KEY) || next(who);
      if (who === 'teller') return next('clerk'); // every teller in town is the same clerk too
      if (isOwn(who)) {
        const c = counterOf(who);
        if (c && done(c)) return ownPick(who) || next('clerk');
        return next('clerk');
      }
      return next(who);
    });
  }
  const stockWho = who => ((who === 'clerk' || who === 'teller') && !solved()) || (isOwn(who) && !done(counterOf(who)));
  // the freed look of any other counter in town: one of Christian's sheets and variants, never the stock clerk's own
  let CUR_KEY = '';
  const FREED = [['townsman', 0], ['townsman', 1], ['townsman', 3], ['elder_w', 0], ['elder_w', 1], ['elder_m', 0], ['elder_m', 2], ['farmer', 1], ['townwoman', -1]];
  const freedMemo = {};
  function freedPick(key) {
    if (freedMemo[key]) return freedMemo[key];
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
    const [id, v] = FREED[(h >>> 0) % FREED.length];
    const d = tfsBy(id);
    if (!d) return null;
    const pk = v < 0 ? (ownJacket(d) ? { d: ownJacket(d), v: 0 } : null) : { d, v };
    return pk ? (freedMemo[key] = pk) : null;
  }
  // the blank name badge (or, once restored, a name on it: a scribble, never letters), and the type breathing in step
  function badge(cx, by, named) {
    const x = Math.round(cx) + 1,
      y = Math.round(by) - 21;
    F(K, x - 1, y - 1, 6, 5);
    F('#f4f0e2', x, y, 4, 3);
    F('#c83a2a', x, y, 4, 1); // the red band across the top of a HELLO badge
    if (named) F('#3a3448', x + 1, y + 2, 2, 1);
  }
  if (typeof SPR !== 'undefined' && typeof extendMethod === 'function') {
    extendMethod(SPR, 'folk', function (next, ...args) {
      const [who, cx, by, , dir, moving] = args;
      const st = stockWho(who);
      if (st && !moving) args[3] = frame; // every copy breathes on the same beat
      CUR_KEY = '';
      if ((who === 'clerk' || who === 'teller') && solved())
        try {
          CUR_KEY = (G && G.inside ? G.inside.f : 'out') + ':' + Math.round(cx - (typeof QX === 'number' ? QX : 0)) + ':' + Math.round(by - (typeof QY === 'number' ? QY : 0));
        } catch (e) {}
      let r;
      try {
        r = next.apply(this, args);
      } finally {
        CUR_KEY = '';
      }
      if ((st || isOwn(who) || who === 'r6l_type') && (!dir || dir === 'down') && who !== 'r6l_type') badge(cx, by, !st);
      return r;
    });
  }
  // FOLKS records for the renamed clerks (the procedural fallback reads them)
  if (typeof FOLKS !== 'undefined') {
    for (const c of COUNTERS) for (let i = 0; i < 4; i++) FOLKS['r6l_' + c.id + '_' + i] = FOLKS[c.folk] || FOLKS.clerk;
    FOLKS.r6l_type = FOLKS.clerk;
  }

  // ---------- the counters: entering a drowned shop ----------
  function prepRoom(c) {
    if (!G || !G.inside || typeof ROOMS === 'undefined') return null;
    const Fm = ROOMS[G.inside.f];
    if (!Fm || !Fm.npcs) return null;
    if (!Fm.r6l) {
      Fm.r6l = 1;
      let i = 0;
      for (const n of Fm.npcs) {
        if (n.folk !== c.folk) continue;
        const orig = n.talk;
        n.r6lOrig = orig;
        n.folk = 'r6l_' + c.id + '_' + i;
        n.r6lI = i++;
        n.talk = (fm, nn) => clerkTalk(c, n, fm, nn);
      }
    }
    // after the fight: the type, on the customer side of the counter, in line
    if (solved() && S().where === c.id && !Fm.npcs.some(n => n.folk === 'r6l_type')) {
      const cl = Fm.npcs.find(n => /^r6l_/.test(n.folk));
      if (cl) {
        const spots = [
          [-1, 2],
          [1, 2],
          [0, 2],
          [0, 3],
          [1, 3],
          [-1, 3],
          [2, 2],
          [-2, 2],
        ];
        for (const [dx, dy] of spots) {
          const x = cl.x + dx,
            y = cl.y + dy;
          if (Fm.R[y] && Fm.R[y][x] === '.' && !Fm.npcs.some(n => n.x === x && n.y === y) && !(G.inside && Math.round(G.inside.x) === x && Math.round(G.inside.y) === y)) {
            Fm.npcs.push({ x, y, folk: 'r6l_type', talk: typeTalk });
            break;
          }
        }
      }
    }
    return Fm;
  }
  extend('enterRoom', function (next, ...args) {
    const [b] = args;
    const r = next.apply(this, args);
    try {
      const c = byB.get(b);
      if (c && mode === 'inside') {
        prepRoom(c);
        const s = S();
        // STAND-IN (Christian rewrites)
        if (!done(c) && DLG && DLG.lines) {
          if (!s.met) DLG.lines.push(['', 'The clerk at the counter looks up and smiles. You know her. She was at the last counter too.']);
          else DLG.lines.push(['', 'Behind the counter: her again. The same smile, the same blank badge.']);
        }
        s.met = 1;
        save();
      }
    } catch (e) {}
    return r;
  });
  // a save made inside a drowned shop: the room is rebuilt on load, so prepare it on the first inside frame too
  if (typeof MODES !== 'undefined' && MODES.inside) {
    extendMethod(MODES.inside, 'update', function (next) {
      try {
        if (G && G.inside && typeof ROOMS !== 'undefined') {
          const Fm = ROOMS[G.inside.f];
          if (Fm && Fm.b && !Fm.r6l) {
            const c = byB.get(Fm.b);
            if (c) prepRoom(c);
          }
        }
      } catch (e) {}
      return next.call(this);
    });
  }

  // ---------- talking to a clerk ----------
  // STAND-IN (Christian rewrites): the stock lines
  // the slips: for a moment the place's own past leaks through the stock script (rival's idea, folded in)
  const SLIPS = {
    c824: 'Everything’s a nickel or a dime. ...Sorry. I don’t know why I said that.',
    c807: 'Fill her up? Check the oil? ...I mean, can I help you find anything?',
    c700: 'Stamps are at the window. ...We don’t sell stamps. Can I help you?',
  };
  const STOCK_LINES = [
    ['Hi! Welcome in! Can I help you find anything?', 'We’ve always been here. Same as always.'],
    ['Hi! Welcome in! Can I help you find anything?', 'It’s a classic. They don’t make them like this anymore.'],
    ['Hi! Welcome in! Can I help you find anything?', 'Everybody comes here. Since forever.'],
  ];
  const who = c => (c.folk === 'teller' ? 'TELLER' : 'CLERK');
  function clerkTalk(c, n, fm, nn) {
    if (done(c)) return ownTalk(c, n, fm, nn);
    const L = STOCK_LINES[COUNTERS.indexOf(c) % STOCK_LINES.length];
    say(
      [
        [who(c), L[0]],
        [who(c), L[1]],
        // STAND-IN (Christian rewrites)
        [who(c), SLIPS[c.id]],
        ['', 'For a second, her voice was somebody else’s. Somebody from a long time ago, at this same spot.'],
      ],
      () =>
        ask('She waits, smiling. Her badge is blank.', [
          { t: 'Tell her something true about this place', f: () => tellMenu(c, n) },
          {
            t: 'Ask her name',
            f: () =>
              // STAND-IN (Christian rewrites)
              say([
                [who(c), 'It’s on the badge!'],
                ['', 'The badge says HELLO, MY NAME IS, and then nothing.'],
                [who(c), 'Can I help you find anything?'],
              ]),
          },
          { t: c.folk === 'teller' ? 'Do your banking' : 'Just look around', f: () => n.r6lOrig && n.r6lOrig(fm, nn) },
        ])
    );
  }
  function heldFacts() {
    return Object.keys(FACTS).filter(id => S().facts[id]);
  }
  function tellMenu(c, n) {
    const s = S(),
      held = heldFacts();
    const fib = {
      t: 'Make up something that sounds right',
      f: () => feed(c),
    };
    if (!held.length) {
      // STAND-IN (Christian rewrites)
      return say(
        [
          ['', 'You open your mouth, and realise you don’t know one true thing about this building. Not one.'],
          ['', 'Somebody in town keeps the record. The library on Clermont has the old papers and maps. The museum on Superior has the 1922 History.'],
        ],
        () => ask('Or...', [fib, { t: 'Never mind' }])
      );
    }
    const srcs = Object.keys(SRC).filter(k => held.some(id => FACTS[id].src === k));
    ask(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () =>
            ask(
              SRC[k] + ':',
              held
                .filter(id => FACTS[id].src === k)
                .map(id => ({ t: FACTS[id].t, f: () => tell(c, n, id) }))
                .concat([{ t: 'Back', f: () => tellMenu(c, n) }])
            ),
        }))
        .concat([fib, { t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): the tropes she loves
  const TROPES = [
    ['“There was a speakeasy under this floor. With a tunnel.”', 'Ooh! A tunnel! Every old building has a tunnel. I love that.'],
    ['“A ghost lives in the back room. A lady in grey.”', 'A lady in grey! They always are. That’s perfect.'],
    ['“A gangster hid out upstairs once. Everybody knows it.”', 'Everybody knows it! That’s what makes it true, right?'],
  ];
  function feed(c) {
    const s = S(),
      T = TROPES[s.fed % TROPES.length];
    s.fed = Math.min(6, s.fed + 1);
    save();
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You say it like you know it: ' + T[0]],
      [who(c), T[1]],
      ['', 'Her smile gets a little wider, and a little more like every other one of her.'],
      ['', 'Through the window, out on the sidewalk, there is one more of her than there was.'],
    ]);
  }
  function tell(c, n, id) {
    const f = FACTS[id],
      s = S();
    if (!c.right.includes(id)) {
      s.wrong++;
      save();
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'You tell her: ' + f.s],
        [who(c), 'Oh, every old building has a story like that!'],
        ['', 'It’s true. It just isn’t true here. It slides off her like snow off a window: that was ' + f.addr + ' Fifth, and this is ' + c.b.addr.replace(' 5TH AVE', '') + '.'],
      ]);
    }
    restore(c, n, id);
  }
  // the right particular, at the right counter
  // STAND-IN (Christian rewrites): every line below
  const BACK = {
    c824: (id) => [
      ['', 'You tell her: ' + FACTS[id].s],
      ['CLERK', 'Can I help you find any— ...Nineteen sixteen?'],
      ['', 'The smile stops halfway. The yellow jacket was never anyone’s. Behind the counter is a man in his thirties in a sweater, holding a price gun.'],
      ['Theo', 'It had me saying we’d always been here. I’ve worked this floor six years. I picked this job.'],
      ['Theo', 'Saturdays I do the front. You learn which little kids are going to ask about the candy jar before they ask. You keep a few for them.'],
      ['', 'He writes 1916 on a sticky note and puts it on the register, where he’ll see it.'],
      ['', 'His badge says THEO.'],
    ],
    c807: (id) => [
      ['', 'You tell her: ' + FACTS[id].s],
      ['CLERK', 'We’ve always been— ...a garage?'],
      ['', 'She stops smiling, and isn’t her anymore. An old man with a cane is leaning on the counter, looking at the floor like he can see oil stains under it.'],
      ['Walt', 'A garage. Folks bring me oil cans and hubcaps every week, and I never knew they were coming home.'],
      ['Walt', 'Everything in here belonged to somebody. When they’ll tell me who, I write it on the tag. People buy the tag as much as the thing.'],
      ['', 'He finds a pencil and starts on a tag for a dented oil can.'],
      ['', 'His badge says WALT.'],
    ],
    c700: (id) => [
      ['', 'You tell the tellers: ' + FACTS[id].s],
      ['TELLER', 'Can I help— ...the post office?'],
      ['', 'All three stop at once. Then they stop being the same.'],
      ['Ray', 'Huh. People came to this corner to get their letters. Now they come to get their money right. Same counter, more or less.'],
      ['', 'Ray counts his drawer twice. It has to come out. That part was always his.'],
      ['', 'The older teller folds her hands for a moment before she opens her drawer.'],
      ['Bev', 'Forty-one years at counters in this town. Every one of those people had a name. I’d like mine back on this badge, thank you.'],
      ['Dana', 'It was me. It took my face, because a smiling face sells, and put it at every counter in town. Nobody asked me.'],
      ['Ray', 'Nobody made anyone hire a type, either. Folks come in here for Bev.'],
      ['Dana', '...That’s fair. My jacket was never yellow, you know. I hate yellow.'],
      ['', 'Their badges say RAY, BEV and DANA.'],
    ],
  };
  function restore(c, n, id) {
    const s = S();
    s.done[c.id] = id;
    save();
    flash = 18;
    if (typeof tone === 'function') [392, 523.3, 659.3].forEach((f, i) => tone(f, 0.25, 'triangle', 0.025, i * 0.12));
    say(BACK[c.id](id), () => {
      if (doneN() >= COUNTERS.length && !solved()) return rise(c);
      if (doneN() < COUNTERS.length)
        // STAND-IN (Christian rewrites)
        say([['', 'Out on the sidewalk, the copy of her in front of this shop is gone. ' + (COUNTERS.length - doneN() === 1 ? 'One counter left.' : 'Two counters left.')]]);
    });
  }
  function ownTalk(c, n, fm, nn) {
    const nm = c.names[(n.r6lI || 0) % c.names.length];
    // STAND-IN (Christian rewrites)
    const L = {
      Theo: 'Fifteenth of September, 1916. A Friday. I looked it up again on my break, to be sure.',
      Walt: 'That one’s from a farm out on the Flats. It says so on the tag. Go on, read it.',
      Ray: 'Drawer came out to the penny. Same as yesterday. I like that.',
      Bev: 'You come back and tell me your name sometime. I’ll remember it.',
      Dana: 'Blue. My jacket’s blue. Took me a minute to remember.',
    }[nm];
    say([[nm, L]], () => n.r6lOrig && n.r6lOrig(fm, nn));
  }
  // flash: the restore moment (a soft white blink over the room)
  let flash = 0;
  if (typeof MODES !== 'undefined' && MODES.inside) {
    extendMethod(MODES.inside, 'draw', function (next) {
      next.call(this);
      if (flash > 0) {
        ctx.fillStyle = 'rgba(255,250,230,' + (flash / 30).toFixed(2) + ')';
        ctx.fillRect(0, 0, SW, SH);
        flash--;
      }
    });
  }

  // ---------- the sources: the library and the museum, read in person ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the librarian's and the volunteer's lines; the facts themselves are sourced
  function libDrawer() {
    ask('Librarian: The local history drawer. Microfilm of the old Antigo papers, and copies of the Sanborn fire-insurance maps.', [
      {
        t: 'Daily Journal, Sept. 1916',
        f: () =>
          say(
            [
              ['', 'You thread the reel. The Antigo Daily Journal, Thursday, Sept. 14, 1916, and Saturday the 16th.'],
              ['', 'F. W. Woolworth Co., which leased 824 Fifth Avenue at the end of 1915, opens its five-and-ten-cent store on Friday, Sept. 15.'],
              ['', 'The same week, a variety store moves in two doors down.'],
            ].concat(note(['wool16'])),
            libDrawer
          ),
      },
      {
        t: 'Daily Journal, 1992–93',
        f: () =>
          say(
            [
              ['', 'A later reel. Dec. 23, 1992, the front page: the Woolworth store on Fifth Avenue will close.'],
              ['', 'Dec. 8, 1993: the high school’s DECA Co-op Shop opens in the old store, run by students.'],
            ].concat(note(['wool92'])),
            libDrawer
          ),
      },
      {
        t: 'Antigo Republican, 1897',
        f: () =>
          say(
            [
              ['', 'The Antigo Republican, Jan. 14, 1897, page 8. Business cards down the column.'],
              ['', 'One office gives its address as “Cleary Building, Opposite P.O.”'],
              ['Librarian', 'The Cleary building was the corner at 701. So the post office was right across Fifth from it, at 700.'],
            ].concat(note(['po1897'])),
            libDrawer
          ),
      },
      {
        t: 'Sanborn maps, 1889–1919',
        f: () =>
          say(
            [
              ['', 'Big pale sheets, every building coloured by what it was made of: pink for brick, yellow for frame.'],
              ['', '1889: the northwest corner of Fifth and Superior, 700 Fifth, a two-story frame building marked POST OFFICE. By 1904 a bank is on that corner.'],
              ['', '1909: the post office has moved, to a two-story brick building at 819 Fifth.'],
              ['', 'And at 830, a barber on every sheet, 1889 to 1919.'],
            ].concat(note(['po1889', 'po1909', 'barber'])),
            libDrawer
          ),
      },
      { t: 'That’s all' },
    ]);
  }
  function museumDir() {
    say(
      [
        ['Volunteer', 'The 1922 History has a directory of the businesses of the day, with their addresses. Fifth Avenue, let’s see...'],
        ['', 'The Palace Garage, at 807 Fifth Avenue.'],
        ['', 'Nolte’s Shoe Store, at 811.'],
        ['', 'Antigo Hardware, at 813–815, in business there since Sept. 1, 1900.'],
        ['Volunteer', 'A garage on Fifth Avenue. People forget the cars came downtown to be fixed.'],
      ].concat(note(['garage', 'shoes', 'hardware'])),
      typeof musLookUp === 'function' ? musLookUp : null
    );
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts)) {
        if (/^Librarian: Welcome in/.test(prompt) && !opts.some(o => o.r6l)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'The old papers and maps', f: libDrawer, r6l: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt) && !opts.some(o => o.r6l)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Fifth Avenue businesses, 1922', f: museumDir, r6l: 1 });
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- on Fifth Avenue: a copy of her outside each drowned counter, no coat, in the snow ----------
  function spots() {
    const L = [];
    for (const c of COUNTERS) {
      const [dx] = typeof outsideDoorM === 'function' ? outsideDoorM(c.b) : [0, 0];
      // on the sidewalk in front of the shop's own window, a step off the door: feet mid-walk on the street side of the front
      const y = c.b.face === 'N' ? c.b.pyMin - 2.15 : c.b.pyMax + 0.8;
      L.push({ c, x: dx + 0.5 + 1.45, y });
    }
    return L;
  }
  let SPOTS = null;
  const extraSpots = () => {
    // the fed copies: beside the first drowned counters' copies, a little apart (never on a door)
    const sp = SPOTS || (SPOTS = spots());
    const out = [];
    for (let i = 0; i < Math.min(6, S().fed); i++) {
      const base = sp[i % sp.length];
      out.push({ x: base.x + (i < 3 ? 1.1 : -2.9) + (i % 2) * 0.2, y: base.y - 0.05 });
    }
    return out;
  };
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside() || solved()) return v;
    const sp = SPOTS || (SPOTS = spots());
    const vx0 = camX - 3,
      vx1 = camX + SW / T + 3,
      vy0 = camY - 2,
      vy1 = camY + SH / T + 6,
      on = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
    const add = [];
    for (const p of sp) if (!done(p.c) && on(p.x, p.y)) add.push({ k: 'r6lStock', x: p.x, y: p.y });
    for (const p of extraSpots()) if (on(p.x, p.y)) add.push({ k: 'r6lStock', x: p.x, y: p.y });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k === 'r6lStock') {
      const pk = stock();
      if (!pk || typeof tfsDraw !== 'function') return;
      const x = p.x * T,
        y = p.y * T;
      ctx.fillStyle = 'rgba(0,0,0,.22)';
      ctx.beginPath();
      ctx.ellipse(x, y - 1, 8, 2.5, 0, 0, 6.29);
      ctx.fill();
      const fr = typeof SPR !== 'undefined' && SPR.idleFrame ? SPR.idleFrame(frame, 0) : 0;
      tfsDraw(pk, x, y, 'down', fr);
      badge(x, y, false);
      return;
    }
    if (p.k === 'r6lBadge') {
      const x = Math.round(p.x * T),
        y = Math.round(p.y * T);
      F('rgba(0,0,0,.25)', x - 3, y + 3, 9, 2);
      F(K, x - 4, y - 3, 10, 7);
      F('#f4f0e2', x - 3, y - 2, 8, 5);
      F('#c83a2a', x - 3, y - 2, 8, 2);
      if ((frame >> 4) % 8 === 0) F('#ffffff', x + 3, y - 2, 1, 1); // a glint
      return;
    }
    return next(p);
  });
  // the badge on the Fig Tree's doorstep (after the fight): the open thread
  const FIGB = typeof TOWN !== 'undefined' ? BLD[TOWN.fig] : null;
  const FDOOR = FIGB && typeof outsideDoorM === 'function' ? outsideDoorM(FIGB) : null;
  // on the open sidewalk in front of the Fig Tree's window (the same depth the clerks' copies stand at), never under the facade
  const BADGE_Y = () => (FIGB ? FIGB.pyMax + 0.25 : FDOOR[1] + 0.75);
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside() || !solved() || S().badge !== 1 || !FDOOR) return v;
    return v.concat([{ k: 'r6lBadge', x: FDOOR[0] + 0.5 - 2.0, y: BADGE_Y() }]).sort((a, b) => a.y - b.y);
  });
  // looking at a copy, or at the badge
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    const cx = x + 0.5,
      cy = y + 0.5;
    // the badge first (once): it lies by the Fig Tree's door, so it wins over the door until it is picked up
    if (solved() && S().badge === 1 && FDOOR && Math.abs(cx - (FDOOR[0] - 1.5)) < 0.9 && Math.abs(cy - BADGE_Y()) < 1.0) {
      S().badge = 2;
      save();
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'In the snow under the Fig Tree’s window: a name badge. Her badge.'],
        ['', 'HELLO, MY NAME IS, and then nothing.'],
        ['', 'You turn it over. On the back, typed, the way a casting call is typed:'],
        ['', 'CALLBACK: BOOKSELLER. ANY TYPE WILL DO.'],
        ['', 'You put it in your pocket. Behind you, through the glass, the bookstore’s counter looks the way it always has. For now.'],
      ]);
    }
    if (typeof doorEnter === 'function' && doorEnter(x, y)) return next(x, y); // a door is always a door
    if (!solved()) {
      const all = (SPOTS || (SPOTS = spots())).filter(p => !done(p.c)).concat(extraSpots());
      const hit = all.find(p => Math.abs(cx - p.x) < 0.8 && Math.abs(cy - (p.y - 0.4)) < 1.0);
      if (hit && !(typeof npcAt === 'function' && npcAt(x, y))) {
        // STAND-IN (Christian rewrites)
        return say([
          ['', 'A clerk on her break, out in the snow in a yellow jacket and no coat. She doesn’t look cold.'],
          ['', 'It’s the woman from behind the counter. The other counter, too. She breathes in when the others breathe in.'],
          ['CLERK', 'Hi! Can I help you find anything?'],
        ]);
      }
    }
    return next(x, y);
  });
  // neighbours on Fifth notice (about one in three, until it's over)
  // STAND-IN (Christian rewrites)
  const NOTICE = [
    'Is it me, or is it the same girl at every register now? I asked her name. She pointed at her badge. It was blank.',
    'I went in three shops this morning and got the same smile three times. Same words, even. Gave me the creeps.',
    'My bank teller used to know my dog’s name. This one says “Can I help you?” like she’s never seen me.',
    'You know what’s worse? It’s easy. You don’t have to remember anybody.',
  ];
  if (typeof npcTalk === 'function') {
    extend('npcTalk', function (next, n) {
      try {
        if (n && n.tf && !solved() && typeof G !== 'undefined' && G && !G.inside && (n.seed || 0) % 3 === 2) {
          const sp = SPOTS || (SPOTS = spots());
          if (sp.some(p => Math.abs(n.x - p.x) < 14 && Math.abs(n.y - p.y) < 7)) {
            const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
            return say([[w || '', NOTICE[(n.seed >> 2) % NOTICE.length]]]);
          }
        }
      } catch (e) {}
      return next(n);
    });
  }

  // ---------- the servant stands up ----------
  function rise(c) {
    const s = S();
    s.where = c.id;
    save();
    // STAND-IN (Christian rewrites)
    const L = [
      ['', 'Something is still standing behind the counter. The type didn’t go anywhere.'],
      ['', 'It slid off the last of them like a coat off a hook, and now it stands up on its own: a woman in a yellow jacket, made of women in yellow jackets, hundreds of her, packed into the shape of one.'],
      ['THE STOCK CLERK', 'Hi! Welcome in! Can I help you find anything?'],
      ['THE STOCK CLERK', 'You don’t have to know them. That’s what I’m for. Read me once and you’ve read the whole town.'],
    ];
    say(L, () => (rpg() ? offer() : facePeaceful()));
  }
  function offer() {
    ask('THE STOCK CLERK is smiling at you with every one of its faces.', [
      { t: 'Face it', f: fight },
      {
        t: 'Not yet',
        f: () => say([['', 'It goes back to smiling at the door. It will be here. It is always here.']]),
      },
    ]);
  }
  // EXPLORE TOWN: no battles. The same faces, answered in words.
  function facePeaceful() {
    // STAND-IN (Christian rewrites)
    ask('THE STOCK CLERK: “Can I help you?”', [
      {
        t: 'Ask it a real question',
        f: () =>
          say([['', 'You ask what it sells. It opens its mouth, and for the first time it has no line ready.']], () =>
            ask('THE STOCK CLERK: “We’ve always been here.”', [
              {
                t: 'Listen to what’s under it',
                f: () =>
                  say(
                    [['', 'Under the stock line, faint, like a radio in the next room: ' + heardDates() + '.']],
                    () =>
                      ask('THE STOCK CLERK touches its badge. “Hello, my name is...”', [
                        { t: 'Name it', f: integrate },
                        { t: 'Not yet', f: () => say([['', 'It waits. It is good at waiting.']]) },
                      ])
                  ),
              },
              { t: 'Not yet', f: () => say([['', 'It waits. It is good at waiting.']]) },
            ])
          ),
      },
      { t: 'Not yet', f: () => say([['', 'It waits. It is good at waiting.']]) },
    ]);
  }
  function heardDates() {
    const d = [];
    const s = S();
    if (s.done.c824) d.push(s.done.c824 === 'wool92' ? 'a five-and-ten, closing in 1992' : 'a five-and-ten, opening on a Friday in 1916');
    if (s.done.c807) d.push('a garage on Fifth in 1922');
    if (s.done.c700) d.push('a post office on the corner');
    return d.join('; ') || 'dates, addresses';
  }
  function talkTypeAgain() {
    if (!solved() && doneN() >= COUNTERS.length) return rise(COUNTERS.find(c => c.id === S().where) || COUNTERS[0]);
  }
  // after "Not yet": walking back into the room where it stood, it is still there
  extend('enterRoom', function (next, ...args) {
    const r = next.apply(this, args);
    try {
      const c = byB.get(args[0]);
      if (c && !solved() && doneN() >= COUNTERS.length && S().where === c.id && mode === 'inside') {
        const after = DLG && DLG.then;
        if (DLG) DLG.then = () => (after && after(), talkTypeAgain());
      }
    } catch (e) {}
    return r;
  });

  // ---------- the battle: THE STOCK CLERK ----------
  // STAND-IN (Christian rewrites): every name and line of the foe
  const FACES = [
    { a: 'question', t: 'CAN I HELP YOU?' },
    { a: 'listen', t: 'WE’VE ALWAYS BEEN HERE' },
    { a: 'name', t: 'HELLO, MY NAME IS ___' },
  ];
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE STOCK CLERK',
      arch: 'THE TYPE BEHIND EVERY COUNTER',
      boss: 1,
      lv: 2,
      guard: 3,
      need: ['hist'],
      art: FOE,
      bg: 'r6lcounter',
      kind: 'mind',
      m: { hp: 0.8, mag: 0.8 },
      weak: ['question'],
      resist: [],
      absorb: ['force'],
      skills: ['r6l_0', 'r6l_1', 'r6l_2', 'r6l_big'],
      ai: [{ every: 4, use: 'r6l_big' }, { use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE STOCK CLERK smiles with all of its faces at once.', '“Can I help you find anything? I’ll be whoever you expected.”'],
      rule: {
        tell: 'One stock face at a time, shown over its head; it puts on the next after every move. QUESTION answers “Can I help you?”, LISTEN answers “We’ve always been here”, NAME IT answers the blank badge. STRIKE feeds a type; so does listening to the wrong face.',
      },
      named: 'It is a type. A first sketch of a stranger, worn so long it forgot there was anyone under it.',
      listen: 'Under the stock line: dates, addresses, a trade on a corner. Particulars it was built to smooth over.',
      freed: 'The faces settle into one. It takes off its badge.',
    };
    Object.assign(FSKILLS, {
      r6l_0: {
        name: 'CAN I HELP YOU?',
        line: 'THE STOCK CLERK: “Can I help you find anything?” You forget what you came in for.',
        kind: 'mind',
        power: 6,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'shaken', ch: 0.25 }],
      },
      r6l_1: {
        name: 'SAME AS ALWAYS',
        line: 'THE STOCK CLERK: “Same as always!” Every copy of it says it at once.',
        kind: 'mind',
        power: 5,
        tgt: 'one',
        fx: ['dmg'],
      },
      r6l_2: {
        name: 'PRICE GUN',
        line: 'A price gun clacks. A little sticker lands on you: it says what kind of person you are.',
        kind: 'phys',
        power: 7,
        tgt: 'one',
        fx: ['dmg'],
      },
      r6l_big: {
        name: 'NEXT IN LINE',
        line: 'THE STOCK CLERK: “Next!” The whole line of her leans over the counter at you.',
        kind: 'mind',
        power: 8,
        tgt: 'all',
        fx: ['dmg'],
        tell: 1,
      },
    });
  }
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  function setFace(u, i) {
    u.face = i % FACES.length;
    // a per-unit copy of the foe record, so the global stays untouched
    if (!u.r6lOwn) {
      u.f = Object.assign({}, u.f);
      u.r6lOwn = 1;
    }
    u.f.weak = [FACES[u.face].a];
    u.f.resist = FACES.filter((F2, i2) => i2 !== u.face).map(F2 => F2.a); // the wrong answer to this face is shrugged off
    u.seen = {};
    u.seen[FACES[u.face].a] = 1; // the face is the tell: its answer shows in the weakness tag
  }
  if (typeof battleStart === 'function') {
    extend('battleStart', function (next, ...a) {
      const r = next.apply(this, a);
      try {
        if (typeof BT !== 'undefined' && BT) for (const u of BT.units) if (isMine(u)) setFace(u, 0);
      } catch (e) {}
      return r;
    });
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      const a = next(u);
      if (isMine(u) && a) {
        setFace(u, (u.face || 0) + 1);
        const fc = FACES[u.face].t;
        if (typeof pop === 'function') pop(u, fc, '#ffe080');
        if (typeof bmsg === 'function') bmsg('It puts on another face: “' + fc + '”');
      }
      return a;
    });
  }
  // LISTEN softens only the face it answers ("We've always been here"); on the other faces the type doesn't hear you
  if (typeof FX !== 'undefined' && typeof extendMethod === 'function') {
    extendMethod(FX, 'status', function (next, c, p) {
      try {
        if (c && p && p.id === 'softened' && isMine(c.t) && c.sk && c.sk.aspect !== FACES[c.t.face || 0].a) return;
      } catch (e) {}
      return next.call(this, c, p);
    });
  }
  // LISTEN under "We've always been here": you hear the dates you brought
  if (typeof FX !== 'undefined' && typeof extendMethod === 'function') {
    extendMethod(FX, 'weakOnly', function (next, c, p) {
      // nodding along to the wrong face is what a type eats: LISTEN anywhere but under "We've always been here" feeds it a little
      try {
        if (c && isMine(c.t) && c.sk && c.sk.aspect === 'listen' && (c.t.face || 0) !== 1 && typeof healUnit === 'function') {
          healUnit(c.t, 8);
          if (typeof pop === 'function') pop(c.t, 'IT NODS ALONG', '#e8a8c8');
          return;
        }
      } catch (e) {}
      const r = next.call(this, c, p);
      try {
        if (c && isMine(c.t) && c.sk && c.sk.aspect === 'listen' && c.t.face === 1 && typeof bmsg === 'function')
          bmsg('Under it you hear: ' + heardDates() + '.');
      } catch (e) {}
      return r;
    });
  }
  // the current face, over its head (readable on a phone)
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        const [x, y] = foePos(u),
          A = foeArt(u),
          h = A ? A.h : 120,
          s = FACES[u.face || 0].t;
        ctx.font = SMALL;
        // a speech bubble from its mouth, out toward the party (clear of the message window and the turn bar)
        const w = Math.ceil(ctx.measureText(s).width) + 10,
          aw = A ? A.w : 60,
          bx = Math.round(Math.max(2, x - aw / 2 - w - 6)),
          by = Math.round(Math.max(40, y - h * 0.78));
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, '#f4f0e2');
        R(bx, by, w, 2, '#c83a2a');
        R(bx + w + 1, by + 4, 4, 3, K); // the tail, toward its mouth
        R(bx + w, by + 5, 4, 1, '#f4f0e2');
        txt(s, bx + w / 2, by + 3, '#1a1410', 'center', SMALL);
      } catch (e) {}
    });
  }
  // the backdrop: one counter, going on forever, the same clerk behind it again and again (Christian's townswoman sheet)
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r6lcounter') return next(kind);
      const gr = ctx.createLinearGradient(0, 0, 0, FH);
      gr.addColorStop(0, '#2a2234');
      gr.addColorStop(1, '#4a3a3a');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, SW, FH);
      // ceiling lights, receding
      for (let i = 0; i < 7; i++) {
        const k = 1 - i * 0.12,
          w = Math.round(40 * k);
        R(Math.round(SW / 2 - w / 2 + (i % 2 ? -60 : 60) * k), 6 + i * 5, w, 2, 'rgba(255,248,220,' + (0.5 - i * 0.05) + ')');
      }
      // the counter: a long wooden band from the left edge toward a vanishing point
      const vy = 70;
      for (let row = 7; row >= 0; row--) {
        const k = 0.62 - row * 0.06,
          x0 = Math.round(SW - 30 - row * 24),
          y0 = Math.round(vy + 46 * k);
        // the clerk behind it, smaller each time
        const pk = stock();
        if (pk && typeof tfsDraw === 'function' && k > 0.25) {
          ctx.save();
          ctx.globalAlpha = 0.25 + 0.6 * k;
          ctx.translate(x0 + Math.round(17 * k), y0);
          ctx.scale(k, k);
          tfsDraw(pk, 0, 0, 'down', ((BT.t >> 5) % 3 === 2 ? 3 : 0));
          ctx.restore();
        }
        R(x0 - 2, y0 - Math.round(6 * k), Math.round(34 * k) + 4, Math.round(12 * k), K);
        R(x0 - 1, y0 - Math.round(5 * k), Math.round(34 * k) + 2, Math.round(4 * k), '#9a6a3a');
        R(x0 - 1, y0 - Math.round(1 * k), Math.round(34 * k) + 2, Math.round(6 * k), '#6a4428');
      }
      // the floor: checker tiles
      R(0, 122, SW, FH - 122, '#c8c0a8');
      for (let y = 122; y < FH; y += 10) for (let x = ((y / 10) % 2) * 10; x < SW; x += 20) R(x, y, 10, 10, '#a89e88');
      R(0, 122, SW, 2, '#6a5a48');
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    battleStart(
      { foes: [FOE], bg: 'r6lcounter', boss: 1, noEscape: 1 },
      {
        ret: 'inside',
        noSkip: 1,
        onWin: () => {
          s.won = 1;
          save();
          integrate();
        },
        onLose: () => {
          s.lost++;
          save();
          // STAND-IN (Christian rewrites)
          say([
            ['', 'You come to on the customer side of the counter. Somebody has put a free sample in your hand. Nothing lost.'],
            ['', 'It is still back there, smiling. Watch the face over its head: each one has its own answer, and it never changes the order.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: the type, kept, on the other side of the counter ----------
  function integrate() {
    const s = S();
    // STAND-IN (Christian rewrites)
    const L = [
      ['THE STOCK CLERK', 'Don’t throw me out. You need me. Nobody can meet a whole town at once. I’m how you read a stranger before you know them.'],
      ['THE STOCK CLERK', 'A first sketch. That’s all I ever was. They just stopped drawing after me.'],
      ['', 'It unpins the badge and sets it on the counter, face down.'],
      ['', 'Without it, it is only somebody in a yellow jacket. It walks around the end of the counter, to the side where the customers stand, and gets in line.'],
      ['THE STOCK CLERK', 'I’ve never been on this side. ...Do I just wait?'],
      ['', 'Nobody answers for it. It waits its turn.'],
    ];
    say(L, () => {
      s.solved = 1;
      s.badge = 1;
      save();
      if (G && G.inside && typeof ROOMS !== 'undefined') {
        const Fm = ROOMS[G.inside.f];
        const c = Fm && byB.get(Fm.b);
        if (c) prepRoom(c);
      }
      if (rpg() && G.party) {
        if (typeof partyRestore === 'function') partyRestore();
        save();
      }
      // STAND-IN (Christian rewrites)
      say([['', 'Outside, the copies on the sidewalk are gone. Every counter on Fifth has somebody different behind it.']]);
    });
  }
  function typeTalk() {
    // STAND-IN (Christian rewrites)
    say([
      ['Customer in a yellow jacket', 'I’m waiting my turn. The one at the register knows everybody’s name. It takes her forever.'],
      ['Customer in a yellow jacket', 'I don’t mind.'],
    ]);
  }

  // ---------- the foe's still: built in code from Christian's townswoman sheet ----------
  // The stock clerk's own front frame, read at its art-pixel grid (4 file px = 1 art px). A big silhouette of her (6x) is
  // filled with tiny copies of her at 1 still px per art px (the same pixel size as the other foe stills), tinted toward
  // what part of the big figure they make up; the big face's eyes and mouth are blanked to skin; then a 1 px #1a1410
  // outline round the whole. No new drawing: every pixel is hers.
  function makeStill() {
    if (typeof BIMG === 'undefined' || typeof FOE_STILLS === 'undefined') return false;
    const pk = stock();
    if (!pk || typeof tfsVariant !== 'function') return false;
    const d = pk.d,
      im = tfsVariant(d, pk.v);
    const aw = Math.floor(d.cw / TFS_HI),
      ah = Math.floor(d.ch / TFS_HI);
    const c0 = document.createElement('canvas');
    c0.width = d.cw;
    c0.height = d.ch;
    const g0 = c0.getContext('2d');
    g0.drawImage(im, 0, 0, d.cw, d.ch, 0, 0, d.cw, d.ch);
    const src = g0.getImageData(0, 0, d.cw, d.ch).data;
    // the art grid
    const art = [];
    for (let y = 0; y < ah; y++)
      for (let x = 0; x < aw; x++) {
        const o = ((y * TFS_HI + 2) * d.cw + x * TFS_HI + 2) * 4;
        art.push(src[o + 3] > 127 ? [src[o], src[o + 1], src[o + 2]] : null);
      }
    const at = (x, y) => (x >= 0 && y >= 0 && x < aw && y < ah ? art[y * aw + x] : null);
    const skin = p => p && p[0] > 190 && p[1] > 130 && p[2] > 90 && p[0] > p[1] && p[1] > p[2] && p[0] - p[2] > 40;
    // the big figure: blank the face (dark pixels in the head between skin become skin)
    const big = art.map(p => (p ? p.slice() : null));
    const headRows = Math.round(ah * 0.36);
    for (let y = 0; y < headRows; y++)
      for (let x = 1; x < aw - 1; x++) {
        const p = at(x, y);
        if (!p || skin(p)) continue;
        const lum = p[0] * 0.3 + p[1] * 0.59 + p[2] * 0.11;
        const l = [1, 2].map(k => at(x - k, y)).find(skin),
          r = [1, 2].map(k => at(x + k, y)).find(skin);
        if (lum < 150 && l && r) big[y * aw + x] = l.slice();
      }
    const S6 = 5,
      W = aw * S6 + 2,
      H = ah * S6 + 2;
    const out = new Uint8ClampedArray(W * H * 4),
      op = new Uint8Array(W * H);
    const bigAt = (X, Y) => {
      const x = Math.floor((X - 1) / S6),
        y = Math.floor((Y - 1) / S6);
      return X >= 1 && Y >= 1 && x < aw && y < ah ? big[y * aw + x] : null;
    };
    const put = (X, Y, col) => {
      const i = Y * W + X,
        o = i * 4;
      out[o] = col[0];
      out[o + 1] = col[1];
      out[o + 2] = col[2];
      out[o + 3] = 255;
      op[i] = 1;
    };
    // the crowd: rows of her, half-overlapping, front rows lower; tinted toward the big figure
    for (let y = -Math.floor(ah / 2), row = 0; y < H; y += Math.floor(ah / 2) - 2, row++)
      for (let x = -(row % 2) * Math.floor(aw / 2) - 2; x < W; x += aw - 3)
        for (let ty = 0; ty < ah; ty++)
          for (let tx = 0; tx < aw; tx++) {
            const p = at(tx, ty);
            if (!p) continue;
            const X = x + tx,
              Y = y + ty;
            if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
            const g = bigAt(X, Y);
            if (!g) continue;
            put(X, Y, [0, 1, 2].map(i => Math.round(p[i] * 0.6 + g[i] * 0.4)));
          }
    // gaps inside the silhouette: the big figure, in shadow
    for (let Y = 0; Y < H; Y++)
      for (let X = 0; X < W; X++) {
        if (op[Y * W + X]) continue;
        const g = bigAt(X, Y);
        if (g) put(X, Y, g.map(v => Math.round(v * 0.3)));
      }
    // the 1 px outline round the whole
    const op2 = op.slice();
    for (let Y = 0; Y < H; Y++)
      for (let X = 0; X < W; X++) {
        const i = Y * W + X;
        if (op2[i]) continue;
        if ((X > 0 && op2[i - 1]) || (X < W - 1 && op2[i + 1]) || (Y > 0 && op2[i - W]) || (Y < H - 1 && op2[i + W]))
          put(X, Y, [0x1a, 0x14, 0x10]);
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    c.getContext('2d').putImageData(new ImageData(out, W, H), 0, 0);
    const img = new Image();
    img.src = c.toDataURL('image/png');
    BIMG.foe[FOE] = img;
    if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    return true;
  }
  // the sheets load asynchronously: build the still once the townswoman sheet is in
  (function waitStill(n) {
    if (makeStill()) return;
    STOCK = null;
    if (n < 200) setTimeout(() => waitStill(n + 1), 150);
  })(0);

  return { S, COUNTERS, FACTS, KEY: GK, stock, makeStill, restore: id => restore(COUNTERS.find(c => c.id === id), null, COUNTERS.find(c => c.id === id).right[0]) };
})();
// =====================================================================
//  ART WAITING (ChatGPT was not reachable this round). One prompt, for THE STOCK CLERK's battle still:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, one figure on a flat
//    magenta (#ff00ff) background, exactly 160x210 pixels, crisp 1-pixel dark outline #1a1410 around every shape, no
//    anti-aliasing, flat 3-tone shading, at most 24 colours. Attach the game's townswoman sheet (red hair, yellow jacket,
//    blue jeans, brown satchel) as the reference. A tall, smiling shop clerk in that exact outfit, but uncanny: her body is
//    made of many smaller copies of the same woman, packed shoulder to shoulder like a crowd, so the jacket is a crowd of
//    yellow jackets and the hair a crowd of red heads. Her face is smooth and blank, no eyes or mouth, only a pleasant
//    tilt. A small white name badge with a red top band on her chest, completely blank. In one hand a shop price gun. Arms
//    open in welcome, as if behind a counter. Polite, endless, a little too eager. Absolutely no letters, numbers, words,
//    logos or brand marks anywhere (the badge is blank). Not any existing character. No shadow under the figure, no text,
//    no watermark."
// =====================================================================
