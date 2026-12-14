'use strict';
// =====================================================================
//  DRAFT r8-story-shadow · "The shelf that pulls": the HORROR shelf (game bots, round 8, Stories, Dec 13, 2026)
//  Drift stage 2, the uncanny. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE.
//  The foe's name (THE UNDERNEATH) is a working title.
//
//  WHAT IT IS: the Fig Tree's HORROR shelf has a pull, and it has leaked out the door. Horror's pull (Jung): the shadow,
//  met at a safe distance; what we won't look at, imagined bigger in the dark. On Fifth it shows as the oldest horror
//  there is: something under the street. The storm grate at the curb in front of the bookstore breathes black fog, two
//  pale eyes blink under its bars, and a dark swell moves along the gutter toward Superior. Two more grates wake down the
//  street, each with a voice from below that tells passers-by what they'd most like to be afraid of.
//  THE UNDO is reality, from three different sources, each read in person:
//    · grate A, at the bookstore's curb ("it comes up through the floors when it rains")  <- the library: the Antigo
//      Republican, Apr. 27, 1899, p. 5: a 45-minute cloudburst overwhelmed the main sewer; back water five to six inches
//      deep in the basements along Fifth. (A decoy on the same reel: the March 1913 flood, true, but the Third and Fourth Wards.)
//    · grate B, at the Superior corner ("it has no name")  <- the museum: the 1922 History, p. 99, the town's own name:
//      Nequi-Antigo-Seebeh, the Chippewa name of Spring River, "balsam evergreen river". (Decoy: Clermont, named for a steamboat.)
//    · grate C, in the 600 block ("something alive down there, breathing")  <- your own ears: kneel at the grate and hold
//      still. It is water, running. (The library's 2005 "Hidden Places" walk is true and here, but second-hand: it slides.)
//  A MADE-UP answer feeds it: another grate wakes further up the street, and the thing is bigger. A LESSER FICTION (the
//  Norwegian folk tale of the three billy goats and the troll under the bridge, 1840s, in the game's own words) quiets a
//  grate for now, but leaves a troll-shaped shadow there and gives you nothing true to fight with.
//  THE FIGHT (THE STORY only), at grate C: THE UNDERNEATH. Its rule, shown before the fight and on a board
//  over it every turn: IT IS BIGGER IN THE DARK. WHILE IT'S UNDER THE STREET, HITTING IT FEEDS IT AND TRUE THINGS CAN'T
//  REACH IT. LISTEN BRINGS IT UP. UP, IT LISTENS FOR ONE TRUE THING AT A TIME (THE BOARD SAYS WHICH, AND IT CHANGES EACH
//  TURN): SAY THAT ONE (UNDERSTAND) AND IT SINKS; SAY ANOTHER AND IT GOES BACK UNDER, BIGGER. A reader reads the board.
//  INTEGRATED, NOT DESTROYED: it is the brook the town paved over and forgot (Spring Brook runs in a channel under the 600
//  block: ADJ, Apr. 23, 2005, p. 1). Named, it goes on downstream, where the trout came back (the DNR line the game already
//  uses in summon.js).
//  DOORS: (World side) grate C stays a place where you can kneel and hear the brook, with nothing to win there. (Stories
//  side) a soaked paperback in the gutter, no title, and a margin note in another hand: the next fear is of each other.
//
//  HOW TO REACH IT: /unwritten/?draft=r8-story-shadow, NEW GAME (THE STORY or EXPLORE TOWN). You start at the Fig Tree's
//  door: the grate is in the gutter just below you (step Left, step Down onto the curb, press A facing Down). Library: Librarian > "What's under
//  Fifth Avenue". Museum: Volunteer > Look something up > "The town's name". Grate C: walk east along Fifth past
//  Superior to x 812, face Down, Kneel and listen, and hold still.
//
//  RULES KEPT: draft state lives in localStorage 'unwritten-draft-r8-story-shadow' (try/catch), never in the game's save.
//  Without the flag this file never loads. No real clock. No business is a villain, renamed or quoted: the grates are city
//  street furniture in the gutter, and no front or label is drawn over. No owner named; no real person. No new image
//  files: the grates, the fog and the backdrop are code; the foe still is painted in code on its own pixel grid, 1 px
//  #1a1410 outline, flat 3-tone, no anti-aliasing. Quotes: 1899 and 1922 only, under 15 words. Nothing romantic.
// =====================================================================
const DRAFT_R8SB = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r8-story-shadow';
  const K = '#1a1410';
  const FOE = 'r8b_under';
  const EYE = '#e8d27a',
    EYE2 = '#fff6c8',
    FOG = 'rgba(14,16,28,',
    IRON = ['#26262e', '#44444e', '#6a6a76'];

  // ---------- the three grates, in the gutter on the north side of Fifth (walking cells) ----------
  // STAND-IN (Christian rewrites): every rumor
  const GRATES = [
    { id: 'A', x: 749, y: 957, where: 'the bookstore’s curb', right: ['cloud1899'], cmd: '1899: RAIN', rumor: 'It comes up through the floors when it rains. It’s been in every basement on this block. It’s been waiting under yours.' },
    { id: 'B', x: 787, y: 957, where: 'the Superior corner', right: ['name99'], cmd: 'A RIVER’S NAME', rumor: 'Nobody ever gave it a name. Nobody could. The worst things are the ones with no name.' },
    { id: 'C', x: 812, y: 957, where: 'the 600 block', right: ['listen600'], cmd: 'I HEARD WATER', rumor: 'Something alive down here. Breathing. Nobody’s ever been down to see it, and nobody would come back up.' },
  ];
  // where a made-up answer wakes one more grate (further along the same gutter)
  const FED = [
    { x: 742, y: 957 },
    { x: 732, y: 957 },
    { x: 770, y: 957 },
    { x: 722, y: 957 },
    { x: 800, y: 957 },
  ];

  // ---------- what is true, and where it is read ----------
  // Sources: claude/fifth-avenue-history.md (AR 1899; the 1913 flood; ADJ 2005), the game's own museum page 99 (museum.js),
  // and the game's own Spring Brook trout line (summon.js, DNR). t: the note's title.
  const FACTS = {
    cloud1899: { src: 'film', t: 'The cloudburst, 1899', s: 'The Antigo Republican, April 27, 1899: a 45-minute cloudburst overwhelmed the main sewer. Back water stood five to six inches deep in the basements along Fifth Avenue. It was rain.' },
    flood1913: { src: 'film', t: 'The flood, 1913', s: 'March 1913: floods in the Third and Fourth Wards, so high that neighbors visited each other by boat.' },
    walk2005: { src: 'film', t: 'Hidden Places, 2005', s: 'The Antigo Daily Journal, April 23, 2005, page 1: a reporter walked Spring Brook in waders, in its channel under the 600 block of Fifth, with the street commissioner.' },
    name99: { src: 'hist', t: 'The town’s name', s: 'The 1922 History, page 99: Antigo is named from Nequi-Antigo-Seebeh, the Chippewa name of Spring River, “balsam evergreen river.” The town’s own name is a river’s.' },
    clermont: { src: 'hist', t: 'Clermont Street', s: 'The 1922 History, page 99: Clermont Street is named for Robert Fulton’s steamboat, the Clermont.' },
    listen600: { src: 'ears', t: 'What you heard', s: 'You knelt at the grate in the 600 block and held still: water, running, cold, over stones. Not breathing. Moving.' },
  };
  const SRC = { film: 'The old papers (library)', hist: 'The 1922 History (museum)', ears: 'What you heard yourself' };

  // ---------- draft state: its own localStorage key, never the game's save ----------
  const blank = () => ({ facts: {}, done: {}, smudge: {}, fed: 0, seen: 0, solved: 0, won: 0, lost: 0, book: 0, ears: 0 });
  let ST = null;
  // tied to the save it was played in: G.started is the save's own birth time, so a NEW GAME starts the draft fresh
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
  function S() {
    const id = saveId();
    if (ST && (!id || ST.sid === id)) return ST;
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(LK) || 'null');
    } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    if (id && s.sid !== id) s = { sid: id }; // another save (or a new game): this one hasn't seen any of it
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return (ST = s);
  }
  function save() {
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const cleared = g => !!(S().done[g.id] || S().smudge[g.id]);
  const clearN = () => GRATES.filter(cleared).length;
  const solved = () => !!S().solved;
  const live = g => !solved() && !cleared(g);
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const truthsHeld = () => GRATES.filter(g => S().done[g.id]);
  const flashes = {}; // grate id -> frames of the true thing showing (not saved)
  let LISTEN = null; // kneeling at a grate: { g, t }

  // ---------- drawing (screen space, after the town's own labels) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const onScr = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  function grate(X, Y) {
    // a cast-iron curb grate in the gutter, at the top of its cell: 1 px ink, three flat tones, five slots
    const w = 24,
      h = 10,
      x = X + 4,
      y = Y + 2;
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, IRON[1]);
    R(x, y, w, 1, IRON[2]);
    R(x, y + h - 1, w, 1, IRON[0]);
    for (let i = 0; i < 5; i++) R(x + 2 + i * 5, y + 2, 3, h - 4, '#08080c');
    return [x, y, w, h];
  }
  function breath(x, y, w, k) {
    // black fog breathing up through the bars, in square puffs (no smoothing), each with a pale rim so it reads by night
    for (let i = 0; i < 6; i++) {
      const ph = ((frame + i * 29 + k * 13) % 150) / 150,
        sz = 4 + Math.round(ph * 7),
        px = x + 3 + ((i * 7 + k * 5) % (w - 6)) + Math.round(Math.sin(ph * 6 + i) * 4),
        py = y - Math.round(ph * 26),
        a = 1 - ph;
      const qx = px - (sz >> 1),
        qy = py - (sz >> 1);
      R(qx, qy, sz, sz, FOG + (0.8 * a).toFixed(2) + ')');
      // a pale rim on the lit (top and left) edges, so a puff reads as fog, not debris
      R(qx, qy - 1, sz, 1, 'rgba(206,214,236,' + (0.75 * a).toFixed(2) + ')');
      R(qx - 1, qy, 1, sz, 'rgba(206,214,236,' + (0.5 * a).toFixed(2) + ')');
    }
  }
  function eyes(x, y, w, k, big) {
    // two pale eyes under the bars; they blink, and look toward the kid
    if ((frame + k * 41) % 170 < 8) return;
    const look = G.x * 1 > GRATES[0].x ? 1 : 0;
    // each eye 4x3 in flat yellow with a white glint and an ink pupil, ringed in 1 px #1a1410 ink, set over the bars
    const cx = x + (w >> 1),
      ey = y + 2,
      gap = big ? 4 : 3;
    for (const ex of [cx - gap - 4, cx + gap]) {
      R(ex - 1, ey - 1, 6, 5, K);
      R(ex, ey, 4, 3, EYE);
      R(ex, ey, 1, 1, EYE2);
      R(ex + 1 + look, ey, 1, 3, K);
    }
  }
  function swell() {
    // something big moving along the gutter under Fifth, between the live grates
    const L = GRATES.filter(live);
    if (L.length === 0) return;
    const x0 = GRATES[0].x,
      x1 = GRATES[2].x + 1,
      y = GRATES[0].y;
    const [X0, Y] = scr(x0, y),
      [X1] = scr(x1, y);
    const a = Math.max(-4, X0),
      b = Math.min(SW + 4, X1);
    if (b < a || Y < -20 || Y > SH + 20) return;
    R(a, Y, b - a, 3, 'rgba(8,10,18,.6)');
    R(a, Y - 1, b - a, 1, 'rgba(170,190,230,.3)'); // a wet line along the curb, as if the snow over it were melting
    // the swell: a darker hump that travels east and back, slowly
    const ph = (frame % 900) / 900,
      p = ph < 0.5 ? ph * 2 : 2 - ph * 2,
      hx = Math.round(X0 + (X1 - X0) * p);
    if (hx > -30 && hx < SW + 30) {
      R(hx - 18, Y - 1, 36, 6, 'rgba(6,8,14,.75)');
      R(hx - 10, Y - 3, 20, 2, 'rgba(6,8,14,.6)');
      R(hx - 10, Y - 4, 20, 1, 'rgba(170,190,230,.35)');
    }
  }
  function trollShadow(x, y) {
    // a lesser fiction's cost: the tale's troll stays under the bridge, as a shadow beside the grate
    R(x + 2, y + 8, 12, 3, 'rgba(10,12,20,.45)');
    R(x + 4, y + 5, 4, 3, 'rgba(10,12,20,.45)');
    R(x + 11, y + 6, 2, 2, 'rgba(10,12,20,.45)');
  }
  function truthFlash(g, x, y, t) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, t / 30);
    // a rill of bright water running through the slots, for a moment
    for (let i = 0; i < 5; i++) R(x + 2 + i * 5, y + 3 + ((frame >> 2) + i) % 3, 3, 1, '#9fc8e8');
    ctx.restore();
  }
  function soakedBook(X, Y) {
    // the Stories door, after: a soaked paperback in the gutter beside grate C
    // a paperback lying open on the curb beside the grate: purple cover, pale swollen page edges, a glint of wet
    const bx = X + 30,
      by = Y + 3; // in the gutter just east of the grate, clear of anyone standing over it
    R(bx - 1, by - 1, 18, 11, K);
    R(bx, by, 16, 9, '#6a5a82');
    R(bx, by, 16, 1, '#8a7aa2');
    R(bx + 7, by, 2, 9, '#3a2a4a'); // the spine
    R(bx + 1, by + 2, 5, 5, '#e8e0c8'); // pages, left
    R(bx + 10, by + 2, 5, 5, '#e8e0c8'); // pages, right
    R(bx + 1, by + 6, 5, 1, '#b8b0a0');
    R(bx + 10, by + 6, 5, 1, '#b8b0a0');
    if ((frame >> 4) % 6 === 0) R(bx + 12, by + 3, 1, 1, '#ffffff');
  }
  function listenDraw() {
    if (!LISTEN) return;
    const [X, Y] = scr(LISTEN.g.x, LISTEN.g.y);
    const k = Math.min(1, LISTEN.t / 150);
    // the street goes quiet around you: a soft dark frame, and rings of sound coming up through the bars
    R(0, 0, SW, SH, 'rgba(0,0,0,' + (0.25 * k).toFixed(2) + ')');
    for (let i = 0; i < 3; i++) {
      const r = 4 + ((LISTEN.t + i * 20) % 60) / 3;
      ctx.globalAlpha = 0.6 * (1 - ((LISTEN.t + i * 20) % 60) / 60);
      R(X + 16 - r, Y + 6 - Math.round(r / 2), Math.round(r * 2), 1, '#c8d8f0');
    }
    ctx.globalAlpha = 1;
    txt('(hold still)', SW / 2, SH - 40, '#e8e8f0', 'center', SMALL);
  }
  // the grates, the swell and the shadows lie on the ground: drawn with the street, under the kid and the townsfolk
  extend('drawTown', function (next) {
    const r = next.apply(this, arguments);
    if (!outside()) return r;
    try {
      const s = S();
      if (!solved()) swell();
      GRATES.forEach((g, i) => {
        const [X, Y] = scr(g.x, g.y);
        if (!onScr(X, Y, 40)) return;
        const [x, y, w] = grate(X, Y);
        if (live(g)) {
          eyes(x, y, w, i, i === 2);
          breath(x, y, w, i);
        } else if (s.smudge[g.id] && !s.done[g.id] && !solved()) trollShadow(X, Y);
        if (flashes[g.id] > 0) truthFlash(g, x, y, flashes[g.id]--);
        if (solved() && g.id === 'C' && !s.book) soakedBook(X, Y);
      });
      if (!solved())
        for (let i = 0; i < Math.min(s.fed, FED.length); i++) {
          const [X, Y] = scr(FED[i].x, FED[i].y);
          if (!onScr(X, Y, 40)) continue;
          const [x, y, w] = grate(X, Y);
          eyes(x, y, w, 5 + i, false);
          breath(x, y, w, 5 + i);
        }
    } catch (e) {}
    return r;
  });
  // kneeling to listen: the overlay goes over everything
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      listenDraw();
    } catch (e) {}
  });

  // ---------- facing a grate ----------
  // a grate answers from its own cell, one cell either side, or the curb row above it (a tap that overshoots still finds it)
  const gateAt = (x, y) => GRATES.find(g => Math.abs(x - g.x) <= 1 && (y === g.y || y === g.y - 1)) || null;
  const fedAt = (x, y) => FED.findIndex((f, i) => i < S().fed && f.x === x && f.y === y);
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y); // the bookstore's door is always its door
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      const g = gateAt(x, y) || gateAt(G.x, G.y);
      if (g) return grateMenu(g);
      const k = fedAt(x, y);
      if (k >= 0 && !solved()) return fedLook();
    } catch (e) {}
    return next(x, y);
  });
  // first sight, by the bookstore's door
  extendMethod(MODES.walk, 'update', function (next) {
    try {
      if (LISTEN && !DLG) return listenTick();
      const s = S();
      if (!s.seen && !DLG && mode === 'walk' && G && !G.inside && !solved()) {
        const fig = BLD[TOWN.fig];
        if (fig && Math.abs(G.x - fig.door[0]) < 7 && Math.abs(G.y - fig.door[1]) < 5) {
          s.seen = 1;
          save();
          // STAND-IN (Christian rewrites)
          say([
            ['', 'The storm grate at the curb, right in front of the bookstore, is breathing.'],
            ['', 'Black fog comes up through the bars in slow puffs, the way breath does on a cold morning. Under the bars, two pale eyes open. They blink.'],
            ['', 'Along the gutter, something long moves under the street toward Superior, and the snow over it sags.'],
            ['', 'Behind you, inside, one shelf in the store has gone cold and damp: HORROR.'],
          ]);
        }
      }
    } catch (e) {}
    return next.call(this);
  });

  // ---------- a waking grate: what do you tell it? ----------
  function grateMenu(g) {
    const s = S();
    if (solved()) return g.id === 'C' ? afterC() : say([['', 'A storm grate. Under it, far down, water moving.']]);
    if (g.id === 'C' && clearN() >= GRATES.length) return rise(); // all three quiet: at the 600 block it comes up
    if (s.smudge[g.id] && !s.done[g.id]) return smudgeMenu(g);
    if (!live(g)) return say([['', 'A storm grate, quiet. Rain goes down it, and that’s all.']]);
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'You crouch by the grate. The fog is cold on your face. A voice comes up through the bars, low and pleased, as if it has been waiting for exactly you.'],
        ['THE VOICE UNDER THE STREET', g.rumor],
      ],
      () =>
        ask('What’s really down there?', [
          { t: 'Tell it what’s really down there', f: () => tellMenu(g) },
          { t: 'Kneel and listen', f: () => kneel(g) },
          { t: 'Make something up that sounds right', f: () => feed(g) },
          { t: 'Tell it a story instead', f: () => lesser(g) },
          { t: 'Leave it' },
        ])
    );
  }
  function held() {
    return Object.keys(FACTS).filter(id => S().facts[id]);
  }
  function tellMenu(g) {
    const h = held();
    if (!h.length) {
      // STAND-IN (Christian rewrites): where to look
      return say([
        ['', 'You open your mouth and realise you don’t know one true thing about what’s under Fifth Avenue. Not one. Only what it told you.'],
        ['', g.id === 'C' ? 'Somebody has been down there. But before you believe anybody, you could listen for yourself.' : 'Somebody keeps the record. The library on Clermont has the old papers on film. The museum on Superior has the 1922 History.'],
      ]);
    }
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    ask(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () =>
            ask(
              SRC[k] + ':',
              h
                .filter(id => FACTS[id].src === k)
                .map(id => ({ t: FACTS[id].t, f: () => tell(g, id) }))
                .concat([{ t: 'Back', f: () => tellMenu(g) }])
            ),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong grate
  const SLIDE = {
    flood1913: 'It’s true. It just isn’t here: the Third and Fourth Wards, not Fifth Avenue. The eyes don’t even blink.',
    clermont: 'True, and it’s about water. But it’s the name of a street, not of what runs under one. The voice laughs, politely.',
    walk2005: 'It’s true, and it’s here. But it’s what somebody else saw, twenty years ago. “That was then,” says the voice. “I’m breathing now.” You’d have to hear it yourself.',
  };
  function tell(g, id) {
    const F2 = FACTS[id],
      s = S();
    if (!g.right.includes(id)) {
      const why = SLIDE[id] || 'It’s true. It just doesn’t answer what this one said. The fog keeps breathing.';
      return say([['', 'You tell it: ' + F2.s], ['', why]]);
    }
    s.done[g.id] = id;
    delete s.smudge[g.id];
    save();
    flashes[g.id] = 150;
    if (typeof tone === 'function') [330, 440, 554.4].forEach((fr, i) => tone(fr, 0.25, 'triangle', 0.025, i * 0.12));
    // STAND-IN (Christian rewrites)
    const BACK = {
      A: 'The fog stops halfway out of the bars and falls back, like a held breath let go. For a moment you can almost see it: a cellar on Fifth in 1899, ankle-deep in brown rainwater, somebody in shirtsleeves carrying boxes up the stairs, swearing. Then only the grate, and the sound of meltwater going down.',
      B: 'The eyes look at you a long time. Then they close, slowly, the way a dog’s do when it’s decided you’re all right. The town’s own name is a river’s. Whatever is down there had a name before anything up here did.',
      C: 'The breathing stops being breathing. It was water the whole time: running, cold, over stones, under the street. You heard it yourself.',
    };
    say([['', 'You tell it: ' + F2.s], ['', BACK[g.id]]], afterClear);
  }
  function afterClear() {
    const left = GRATES.length - clearN();
    // STAND-IN (Christian rewrites)
    if (left > 0) return say([['', left === 1 ? 'One grate still breathing.' : left + ' grates still breathing.']]);
    say([
      ['', 'Every grate on Fifth is quiet.'],
      ['', 'Except the one in the 600 block. Down there, under the street, something heard all of it, and is coming up to see who said it.'],
    ]);
  }
  // a made-up answer: it loves it, and another grate wakes up the street
  // STAND-IN (Christian rewrites): the made-up answers
  const MADE = [
    ['“It’s been there since before the town. It was waiting.”', 'The voice sighs with pleasure. Waiting. Before. It likes old and it likes patient.'],
    ['“It’s a rat. They grow huge in the dark, everybody knows.”', 'Everybody knows. The eyes get bigger. It will be a rat for anyone who needs it to be.'],
    ['“It eats whatever goes down the drain. Cats. Mittens. Anything.”', 'The fog comes thicker. It wasn’t hungry before. It is now.'],
  ];
  function feed(g) {
    const s = S(),
      M = MADE[s.fed % MADE.length];
    const room = s.fed < FED.length;
    if (room) s.fed++;
    save();
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You say it like you know it: ' + M[0]],
      ['', M[1]],
      ['', room ? 'Up the street, another grate starts to breathe.' : 'Every grate it can reach is already awake. It just gets heavier.'],
    ]);
  }
  // a lesser fiction: an old tale, told honestly as a tale. It works, for now, and leaves a mark.
  function lesser(g) {
    const s = S();
    s.smudge[g.id] = 1;
    save();
    // STAND-IN (Christian rewrites). The tale: the Norwegian folk tale of the three billy goats, collected by Asbjørnsen
    // and Moe in the 1840s, told in the game's own words.
    say(
      [
        ['', 'You tell it the old one instead: three goats who had to cross a bridge, and a troll under it who wanted to eat whoever came over. The small goats talked their way past. The big one didn’t need to.'],
        ['', 'The voice listens. It likes being the troll. It likes that the story has a place for it. It settles back into the dark to be that.'],
        ['', 'The fog stops. But a troll-shaped shadow stays beside the grate. A story put it somewhere. It didn’t say what it was.'],
      ],
      afterClear
    );
  }
  function smudgeMenu(g) {
    // STAND-IN (Christian rewrites)
    say([['', 'A troll-shaped shadow beside the grate. The story quieted it. It didn’t say what was down there.']], () =>
      ask('The shadow:', [{ t: 'Tell it what’s really down there', f: () => tellMenu(g) }, { t: 'Kneel and listen', f: () => kneel(g) }, { t: 'Leave it' }])
    );
  }
  function fedLook() {
    // STAND-IN (Christian rewrites)
    say([
      ['', 'This grate woke up because of something you made up. Two eyes, and fog, and no voice at all.'],
      ['', 'It has nothing to say. You already said it for it.'],
    ]);
  }

  // ---------- kneel and listen: hold still and the street goes quiet (the third source is your own ears) ----------
  function kneel(g) {
    // STAND-IN (Christian rewrites)
    say([['', 'You kneel on the cold curb and put your ear near the bars. Hold still.']], () => {
      LISTEN = { g, t: 0 };
    });
  }
  function listenTick() {
    // no input for about two and a half seconds; any key or tap just ends it gently
    const moved = (typeof dirHeld === 'function' && dirHeld()) || (typeof pressed !== 'undefined' && (pressed.a || pressed.b || pressed.menu));
    if (moved) {
      LISTEN = null;
      return say([['', 'You moved, and the street noise comes back over it. You can kneel and listen again any time.']]);
    }
    if (++LISTEN.t < 150) return;
    const g = LISTEN.g;
    LISTEN = null;
    const s = S();
    if (g.id !== 'C') {
      // STAND-IN (Christian rewrites): too much street here; the hint walks you on
      return say([
        ['', 'Over the cars and the shovels and the bell over somebody’s door, you can’t make out anything down there but a hollow knock, knock.'],
        ['', 'Somewhere quieter, further down the street, you might hear what it really is.'],
      ]);
    }
    const first = !s.facts.listen600;
    s.facts.listen600 = 1;
    s.ears = (s.ears || 0) + 1;
    save();
    if (typeof tone === 'function') [196, 220, 196, 247].forEach((fr, i) => tone(fr, 0.4, 'sine', 0.012, i * 0.3));
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The street goes quiet. Under it, far down, close: water. Running. Cold. Moving over stones, steady, going somewhere.'],
        ['', 'It isn’t breathing. It’s flowing. It’s been flowing the whole time.'],
      ].concat(first ? [['', '(You write it in your notes: ' + FACTS.listen600.t + '.)']] : solved() ? [] : [])
    );
  }

  // ---------- the sources: the library (a new file) and the museum (its own page 99, as it already is) ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the librarian's lines; the facts themselves are sourced
  function libUnder() {
    ask('Librarian: Under Fifth Avenue? Funny, you’re the second person this week. It’s all on the reels.', [
      {
        t: 'Antigo Republican, 1899',
        f: () =>
          say(
            [
              ['', 'April 27, 1899, page 5. A 45-minute cloudburst overwhelmed the main sewer.'],
              ['', 'Back water “five to six inches deep” in the basements along Fifth Avenue, the main street of the city.'],
              ['Librarian', 'The sewer system came in 1901 and ’02. Before that, when it rained hard, Fifth came up through the floor.'],
            ].concat(note(['cloud1899'])),
            libUnder
          ),
      },
      {
        t: 'The 1913 flood',
        f: () =>
          say(
            [
              ['', 'March 1913. Flooding in the Third and Fourth Wards, so high that neighbors visited each other by boat.'],
              ['Librarian', 'Not Fifth Avenue, mind. The Third and Fourth Wards.'],
            ].concat(note(['flood1913'])),
            libUnder
          ),
      },
      {
        t: 'Daily Journal, 2005',
        f: () =>
          say(
            [
              ['', 'The Antigo Daily Journal, April 23, 2005, page 1. A series called Hidden Places.'],
              ['', 'A reporter walked Spring Brook in waders, in the channel it runs through under the 600 block of Fifth, with the street commissioner.'],
              ['Librarian', 'A whole brook, under the buildings. Most people walk over it every day and never know.'],
            ].concat(note(['walk2005'])),
            libUnder
          ),
      },
      { t: 'That’s all' },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o.r8b)) {
        if (/^Librarian: Welcome in/.test(prompt) && !solved()) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'What’s under Fifth Avenue', f: libUnder, r8b: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          // reading the museum's own page 99 is the source: the option is the game's, untouched; it just counts the reading
          opts = opts.map(o => (o && o.t === "The town's name" && typeof o.f === 'function' ? Object.assign({}, o, { r8b: 1, f: () => { note(['name99']); o.f(); } }) : o));
        } else if (/^Volunteer: The 1922 History lists how the old village/.test(prompt)) {
          opts = opts.map(o => (o && /Clermont/.test(o.t || '') && typeof o.f === 'function' ? Object.assign({}, o, { r8b: 1, f: () => { note(['clermont']); o.f(); } }) : o));
        } else if (/^FICTION\. /.test(prompt) && !solved()) {
          // the shelf the pull leaked from: damp, until it's over
          opts = opts.map(o => (o && /^HORROR/.test(o.t || '') ? Object.assign({}, o, { t: o.t + ' (damp)', r8b: 1 }) : o));
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- neighbours (about one in two townsfolk near a live grate, until it's over) ----------
  // STAND-IN (Christian rewrites). Each a different way of seeing it, each ending in something the person does.
  const NOTICE = [
    ['Hail Mary, full of grace. ...My grandmother said that walking past any dark doorway. I never knew if it was for her or for the doorway.', 'She says the rest of it under her breath, then walks right up to the grate and looks in.'],
    ['“Perfect love casts out fear.” That’s First John. Doesn’t say anything about not being scared. Says what to do with it.', 'He clears the snow off the grate with his boot so it can drain.'],
    ['Fear is a story about a future that hasn’t happened. Seneca said we suffer more in imagination than in reality.', 'He goes to stand over the grate on purpose, and waits to see what actually happens. Nothing does.'],
    ['Nothing’s down there. And if there is, it doesn’t mean anything. Nothing does.', 'He says it, but he crosses to the other side of the street anyway. Then he stops, and crosses back.'],
    ['Whatever it is, it isn’t going to tell us what it is. We have to decide what we do about it.', 'She calls the city to report a blocked drain. It’s the only true thing she knows to say about it.'],
    ['My kids want me to buy one of those cameras you put down the drain. Ninety-nine dollars. Find out what’s down there.', 'He looks it up on his phone, then puts the phone away and just listens.'],
    ['The city crews know every pipe under this town. Nobody pays them to tell stories about it. They just go down.', 'He nods toward the 600 block, where the street department’s cones were last spring.'],
    ['People love a monster under the street. Takes their mind off the leaky roof.', 'She looks up at her own gutters, and goes to get the ladder.'],
    ['In the Psalms the deep calls to the deep. The water’s never the enemy. It’s what you do when it rises.', 'She says a short blessing in Hebrew at the curb, then goes in to check her basement.'],
    ['The Prophet taught us to seek refuge from the evil of what he created, and then to tie the camel. You pray, and you do your part.', 'He says a short prayer, then spreads salt along the curb so nobody slips by the grate.'],
    ['Sit with it. Fear is a guest. You don’t have to feed it and you don’t have to fight it.', 'She sits on the bench by the grate for one slow minute, breathing, and the eyes under the bars look away first.'],
    ['Somebody should put a sensor down there. A camera, a level gauge, a little model that learns the sound. Then we’d know.', 'Then she frowns: “Or somebody could just go down with a flashlight. That’s also data.”'],
    ['A disciplined household tests a claim before it fears it. Show me the record. Then I’ll believe there’s a monster.', 'He writes “VERIFY” in the snow beside the grate, and goes to the library.'],
    ['We used to just get on with it. Pump the cellar, shovel the walk, sing at church. Nobody had time to be haunted.', 'He gets a shovel from his truck and clears the curb in front of three shops that aren’t his.'],
  ];
  if (typeof npcTalk === 'function') {
    extend('npcTalk', function (next, n) {
      try {
        if (n && n.tf && !solved() && G && !G.inside && (n.seed || 0) % 2 === 1 && GRATES.some(g => live(g) && Math.abs(n.x - g.x) < 18 && Math.abs(n.y - g.y) < 10)) {
          const L = NOTICE[((n.seed || 0) >> 1) % NOTICE.length];
          const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
          return say([[w || '', L[0]], ['', L[1]]], () => {
            n.talking = false;
            n.wait = 90;
          });
        }
      } catch (e) {}
      return next(n);
    });
  }

  // ---------- in the Fig Tree: a handwritten card on the LOCAL HISTORY shelf, pointing out the door ----------
  if (typeof figTile === 'function' && typeof FIG_SHELVES !== 'undefined') {
    extend('figLook', function (next, x, y) {
      try {
        const f = G.inside && G.inside.f;
        if ((f === 'main' || f === 'up') && figTile(x, y) === 'K' && !solved() && S().seen) {
          const sh = FIG_SHELVES[(x * 7 + y * 3 + (f === 'up' ? 5 : 0)) % FIG_SHELVES.length];
          if (/^LOCAL HISTORY/.test(sh))
            // STAND-IN (Christian rewrites): the card's wording
            return say([
              ['', sh],
              ['', 'A handwritten card is tucked in front of the spines: “WHAT’S UNDER FIFTH? Don’t take a story’s word for it. The library has the old papers on film. The museum has the 1922 History. And the street will tell you itself, if you hold still.”'],
            ]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- grate C, once all three are quiet: it comes up ----------
  function rise() {
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The grate in the 600 block lifts a finger’s width, and settles, and lifts again.'],
        ['', 'Up through the bars comes the whole of it: wet dark, more of it than could ever fit down there, with a storm grate for a mouth and more eyes than it needs.'],
        ['THE UNDERNEATH', 'You came all the way down the street to tell me what I am. Everyone else just walks faster.'],
        ['THE UNDERNEATH', 'They LIKE me, you know. They take me home from that shelf and read me in bed with the lights off. I’m the safest fear there is.'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    // STAND-IN (Christian rewrites). The rule, said before the fight.
    say(
      [
        ['', 'It is bigger in the dark. While it’s under the street, hitting it only feeds it, and true things can’t reach it.'],
        ['', 'LISTEN brings it up. Up in the light it listens for one true thing at a time, and the board over it says which; it turns to another each turn. Say that one (UNDERSTAND) and it sinks to think it over.'],
      ],
      () =>
        ask('THE UNDERNEATH waits under the bars.', [
          { t: 'Face it', f: fight },
          { t: 'Not yet', f: () => say([['', 'It sinks back down. It isn’t going anywhere. That’s rather its point.']]) },
        ])
    );
  }
  function afterC() {
    const s = S();
    const opts = [{ t: 'Kneel and listen', f: () => kneel(GRATES[2]) }];
    if (!s.book) opts.push({ t: 'Pick up the soaked book', f: bookLook });
    opts.push({ t: 'Leave it' });
    // STAND-IN (Christian rewrites). The World door: a place with nothing to win, where the brook can be heard.
    ask('The grate in the 600 block. Under it, the brook.', opts);
  }
  function bookLook() {
    const s = S();
    s.book = 1;
    save();
    // STAND-IN (Christian rewrites). The Stories door: the next fear is of each other (the shadow projected onto neighbours).
    say([
      ['', 'A paperback, swollen with gutter water, wedged against the grate. No title on the spine. It smells like the HORROR shelf.'],
      ['', 'Every page has run to grey. Only the last one is dry. There’s a note in the margin in another hand, small and neat:'],
      ['', '“Fear of the dark is easy to cure. They only have to look. Next time make them afraid of each other. Nobody looks at that.”'],
      ['', 'You put it in your coat. It’s cold through the cloth.'],
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, in words: listen, then a true thing, then listen again.
  function facePeaceful(st) {
    st = st || { up: 0, last: null, n: 0 };
    const truths = truthsHeld();
    if (!truths.length)
      return say([['THE UNDERNEATH', 'You never told me one true thing. Only stories. So I can be anything.'], ['', 'Bring one true thing about what’s under Fifth back to one of the grates. Then come back.']]);
    const opts = [
      {
        t: 'Listen',
        f: () => {
          st.up = 1;
          const pool = truths;
          st.want = pool[Math.floor(Math.random() * pool.length)].id;
          say([['', 'You hold still and listen. It comes up into the light to see why you’re so quiet. It looks smaller up here, and it is listening for something: ' + truths.find(g => g.id === st.want).cmd + '.']], () => facePeaceful(st));
        },
      },
    ].concat(
      truths.map(g => ({
        t: 'Say: ' + g.cmd,
        f: () => {
          if (!st.up) return say([['', 'You say it to the bars. Down there it can’t hear you. Listen first.']], () => facePeaceful(st));
          if (st.want && st.want !== g.id) return say([['', 'True, but it wasn’t listening for that. It sinks back under, a little bigger.']], () => facePeaceful(Object.assign(st, { up: 0, want: null })));
          st.last = g.id;
          st.up = 0;
          st.n++;
          if (st.n >= Math.min(3, Math.max(2, truths.length))) return say([['', 'It hears it, and sinks, and doesn’t come back up as anything but water.']], integrate);
          return say([['', 'It hears it. It sinks to think it over, a little smaller.']], () => facePeaceful(st));
        },
      }))
    );
    // STAND-IN (Christian rewrites)
    ask(st.up ? 'It’s up, in the light. What do you say?' : 'It’s down under the street. What do you do?', opts.concat([{ t: 'Not yet', f: () => say([['', 'It waits. Waiting is most of what it does.']]) }]));
  }

  // ---------- the battle: THE UNDERNEATH ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r8b;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = 'A TRUE THING';
  const TSK = {};
  for (const g of GRATES) {
    TSK[g.id] = 'r8b_t' + g.id;
    if (typeof SKILLS !== 'undefined')
      SKILLS['r8b_t' + g.id] = {
        name: g.cmd,
        menu: 'und',
        tgt: 'foe',
        kind: 'mind',
        aspect: 'truth',
        power: 16,
        anim: 'cast',
        fx: ['dmg'],
        r8t: g.id,
        desc: 'Say what is really down there. Only reaches it once it is up. Free.',
      };
  }
  // the library's 2005 walk is a true thing too, in the fight: it gives the brook its name
  if (typeof SKILLS !== 'undefined')
    SKILLS.r8b_tN = { name: 'SPRING BROOK', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 16, anim: 'cast', fx: ['dmg'], r8t: 'N', desc: 'Say its name. Only reaches it once it is up. Free.' };
  const truthIds = () => GRATES.filter(g => S().done[g.id]).map(g => TSK[g.id]).concat(S().facts.walk2005 ? ['r8b_tN'] : []);
  if (typeof memberSkills === 'function') {
    extend('memberSkills', function (next, id, menu) {
      const out = next(id, menu);
      try {
        if (inMine() && (!menu || menu === 'und')) for (const t of truthIds().reverse()) if (!out.includes(t)) out.unshift(t);
      } catch (e) {}
      return out;
    });
  }
  // STAND-IN (Christian rewrites): every name and line of the foe
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE UNDERNEATH',
      arch: 'THE FEAR THAT GROWS UNSEEN, LEAKED OFF THE HORROR SHELF',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r8under',
      kind: 'mind',
      m: { hp: 0.45, mag: 0.9, atk: 0.9 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r8b_0', 'r8b_1', 'r8b_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE UNDERNEATH comes up through the bars, more of it than could ever fit down there.', '“Go on. Hit me. Everybody does, in the dark.”'],
      rule: {
        tell: 'It is bigger in the dark. While it is under the street, hitting it feeds it and true things can’t reach it. LISTEN brings it up. Up, it is listening for one TRUE THING (UNDERSTAND), shown over it, and it turns to another each turn: say that one and it sinks to think it over. Say another and it goes back under, bigger.',
      },
      named: 'Not a monster. Water the town built over and forgot, imagined bigger in the dark.',
      listen: 'Under the knocking: water, running over stones, going downstream.',
      freed: 'It sinks, and what is left down there is only the sound of the brook.',
    };
    Object.assign(FSKILLS, {
      r8b_0: { name: 'COLD FROM BELOW', line: 'Something cold wraps your ankle from under the street.', kind: 'phys', power: 6, tgt: 'one', fx: ['dmg'] },
      r8b_1: { name: 'WHAT IF', line: 'THE UNDERNEATH whispers what might be down there. It’s worse than anything that is.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg', { k: 'status', id: 'shaken', ch: 0.15 }] },
      r8b_big: { name: 'THE FEAR YOU FEED', line: 'It rises the whole height of the street, made of everything you imagined.', kind: 'mind', power: 7, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // the rule, in the hit itself
  if (typeof applyHit === 'function') {
    extend('applyHit', function (next, a) {
      try {
        const t = a && a.tgts && a.tgts[0];
        if (inMine() && a.u && a.u.side === 'p' && isMine(t) && !a.counter) {
          const sk = a.sk || {};
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (sk.aspect === 'listen' || /^LISTEN/.test(sk.name || '')) {
            if (!t.r8up) {
              t.r8up = 1;
              t.r8wait = 0;
              want(t);
              if (typeof pop === 'function') pop(t, 'IT COMES UP', '#c8d8f0');
            }
            return next(a);
          }
          if (sk.r8t) {
            if (!t.r8up) {
              if (typeof pop === 'function') pop(t, 'IT CAN’T HEAR YOU DOWN THERE', '#8a90a8');
              return;
            }
            // it only takes in the true thing it is listening for: what the board said when you chose, or what it says now
            if (sk.r8t !== t.r8want && sk.r8t !== a.r8seen) {
              // the wrong true thing: it goes back under, and a little bigger for it
              t.r8up = 0;
              t.r8wait = 0;
              t.r8grow = (t.r8grow || 0) + 1;
              healUnit(t, Math.round(t.st.hpMax * 0.3)); // a true thing it wasn't ready for, it just swallows
              if (typeof pop === 'function') pop(t, 'NOT WHAT IT WAS LISTENING FOR', '#e87a5a');
              return;
            }
            const r = next(a);
            t.r8last = sk.r8t;
            t.r8up = 0;
            if (alive(t) && typeof pop === 'function') pop(t, 'IT SINKS TO THINK IT OVER', '#9fc8e8');
            return r;
          }
          if (hits && !t.r8up) {
            // swinging at the dark: it likes that
            const n = Math.max(3, Math.round((sk.power || 6) * 0.9));
            healUnit(t, n);
            t.r8grow = (t.r8grow || 0) + 1;
            if (typeof pop === 'function') pop(t, 'YOU HIT THE DARK. IT GROWS', '#e87a5a');
            return;
          }
          if (hits && t.r8up) {
            const m = a.mult;
            a.mult = (a.mult || 1) * 0.4; // in the light it's small, but a fist still isn't an answer
            const r = next(a);
            a.mult = m;
            return r;
          }
        }
      } catch (e) {}
      return next(a);
    });
  }
  // fairness: remember what the board said at the moment a command was chosen, so a turn in between doesn't punish a reader
  if (typeof btCommit === 'function') {
    extend('btCommit', function (next, tgts) {
      const r = next(tgts);
      try {
        const q = inMine() && BT.queue[BT.queue.length - 1];
        const f = q && q.tgts && q.tgts.find(isMine);
        if (f) q.r8seen = f.r8up ? f.r8want : null;
      } catch (e) {}
      return r;
    });
  }
  // what it is listening for: one of the true things you hold, never the one it just took, and it changes every turn it's up
  const cmdOf = c => (c === 'N' ? 'SPRING BROOK' : (GRATES.find(g => g.id === c) || {}).cmd || '?');
  function want(u, turned) {
    const codes = truthIds().map(id => SKILLS[id].r8t);
    const pool = codes; // any true thing you hold, even the one it just took: read the board, not a pattern
    const pick = (pool.length ? pool : codes)[Math.floor(Math.random() * Math.max(1, (pool.length ? pool : codes).length))];
    u.r8want = pick || null;
  }
  // its turn: from the dark it hits harder each time it was fed; up in the light it's small; every fourth turn, the fear you feed
  function plan(u) {
    if ((u.turn + 1) % 4 === 0) return 'big';
    return u.r8up ? 'up' : 'dark';
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      const p = plan(u);
      u.turn++;
      const grow = u.r8grow || 0;
      if (p === 'big') {
        const sk = Object.assign({}, FSKILLS.r8b_big, { power: FSKILLS.r8b_big.power + grow });
        return { u, sk, sid: 'r8b_big', tgts: foeTargets(u, sk) };
      }
      if (p === 'up') {
        // up in the light, unnamed: it waits a turn, then sinks on its own, bigger
        u.r8wait = (u.r8wait || 0) + 1;
        if (u.r8wait >= 2) {
          u.r8up = 0;
          u.r8wait = 0;
          u.r8grow = grow + 1;
          // STAND-IN (Christian rewrites)
          return { u, sk: { name: 'BACK UNDER', line: 'Nobody said what it was. It sinks back under the street, bigger.', tgt: 'self', fx: ['none'] }, tgts: [u] };
        }
        want(u, 1); // it turns its head: now it is listening for something else
        const sk = Object.assign({}, FSKILLS.r8b_1, { power: 4, line: 'Up in the light it is smaller. It turns, listening for something else.' });
        return { u, sk, sid: 'r8b_1', tgts: foeTargets(u, sk) };
      }
      const sid = u.turn % 2 ? 'r8b_0' : 'r8b_1';
      const sk = Object.assign({}, FSKILLS[sid], { power: FSKILLS[sid].power + Math.round(grow * 1.5) });
      return { u, sk, sid, tgts: foeTargets(u, sk) };
    });
  }
  // over it: what it is, right now (the rule, made readable)
  function tellText(u) {
    const p = plan(u);
    if (p === 'big' && !u.r8up) return 'NEXT: THE FEAR YOU FEED';
    if (p === 'up' || u.r8up) return 'LISTENING FOR: ' + cmdOf(u.r8want);
    return 'UNDER THE STREET: LISTEN FOR IT';
  }
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      if (isMine(u) && !u.freed && BT) {
        // under the street it is a shape in the dark; up, it's all there
        if (!u.r8up) {
          ctx.save();
          ctx.globalAlpha = 0.45;
          next(u);
          ctx.restore();
        } else next(u);
      } else next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        const [x, y] = foePos(u),
          A = foeArt(u),
          h = A ? A.h : 120,
          s = tellText(u);
        ctx.font = SMALL;
        // a sign held up over it, clear of the party on the left and of the message window
        const w = Math.ceil(ctx.measureText(s).width) + 10,
          bx = Math.round(Math.max(SW * 0.42, Math.min(SW - w - 2, x - w / 2))),
          by = Math.round(Math.max(38, y - h * 0.95 - 16));
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, u.r8up ? '#2a3a52' : '#14161e');
        R(bx, by + 11, w, 1, IRON[1]);
        txt(s, bx + w / 2, by + 3, u.r8up ? '#c8e0f8' : '#8a90a8', 'center', SMALL);
        if (u.r8last) {
          const lt = 'HEARD: ' + cmdOf(u.r8last);
          const w2 = Math.ceil(ctx.measureText(lt).width) + 8;
          R(bx - 1, by + 14, w2 + 2, 12, K);
          R(bx, by + 15, w2, 10, '#1e2230');
          txt(lt, bx + w2 / 2, by + 17, '#9fc8e8', 'center', SMALL);
        }
      } catch (e) {}
    });
  }
  // the backdrop: the channel under the street, brick arch, black water, light coming down through the grate
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r8under') return next(kind);
      R(0, 0, SW, FH, '#0c0e16');
      // the arch: brick courses, 3 tones, ink between
      for (let y = 0; y < 132; y += 8)
        for (let x = (y / 8) % 2 ? -8 : 0; x < SW; x += 16) {
          const edge = Math.abs(x + 8 - SW / 2) / (SW / 2),
            top = 20 + Math.round(70 * Math.pow(1 - Math.min(1, edge), 0.5) * 0);
          if (y < top) continue;
          const c = (hash(x, y) % 3) === 0 ? '#3a2a26' : (hash(x, y) % 3) === 1 ? '#2a1e1c' : '#201816';
          R(x + 1, y + 1, 14, 6, c);
        }
      // the vault overhead fades to black at the middle
      for (let i = 0; i < 6; i++) R(0, i * 6, SW, 6, 'rgba(12,14,22,' + (0.9 - i * 0.12).toFixed(2) + ')');
      // light through the grate, in bars
      for (let i = 0; i < 5; i++) {
        const x = SW / 2 - 40 + i * 18;
        R(x, 0, 8, 132, 'rgba(200,214,240,.06)');
        R(x + 2, 0, 4, 132, 'rgba(200,214,240,.05)');
      }
      // the water
      R(0, 132, SW, FH - 132, '#10182a');
      R(0, 132, SW, 2, '#2a3a5a');
      for (let y = 138; y < FH; y += 7)
        for (let x = ((y * 7 + (frame >> 3)) % 29) - 29; x < SW; x += 29) R(x, y, 6, 1, 'rgba(140,170,220,.25)');
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    // made-up answers and lesser fictions cost something: it is bigger for each
    const extra = s.fed * 0.15 + Object.keys(s.smudge).filter(k => !s.done[k]).length * 0.1;
    FOES[FOE].m.hp = 0.45 * (1 + extra);
    battleStart(
      { foes: [FOE], bg: 'r8under', boss: 1, noEscape: 1, r8b: 1 },
      {
        ret: 'walk',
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
            ['', 'You come to on the cold curb. Nothing is lost. The grate is just a grate, breathing.'],
            ['', 'Watch the board over it. Under the street, hitting it feeds it. LISTEN brings it up. Then say the true thing it is listening for.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: the shadow named, and let go downstream ----------
  function integrate() {
    const s = S();
    // STAND-IN (Christian rewrites)
    say(
      [
        ['THE UNDERNEATH', 'You didn’t kill me. Nobody can kill water.'],
        ['THE UNDERNEATH', 'They built the town right over the top of me and put a street on my back. Then they forgot. Things you forget get big in the dark. That’s all a monster is.'],
        ['', 'It gets smaller as it talks, and wetter, and quieter, until it is mostly the sound of itself.'],
        ['THE UNDERNEATH', 'That shelf in your bookstore knows it. People go there to meet me safely. Then they put the book back and walk over me on the way home.'],
        ['', 'You tell it what the street crews and the fish surveys know: since the city built its wastewater plant, trout have come back to the miles of the brook below town.'],
        ['THE UNDERNEATH', 'Trout. ...I’d like to see that.'],
        ['', 'It goes. Not up, not out. Downstream, the way water goes, under the 600 block and on past the edge of downtown, toward the park.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        const sm = GRATES.filter(g => s.smudge[g.id] && !s.done[g.id]).length;
        // STAND-IN (Christian rewrites)
        say(
          [['', 'The grates on Fifth are just grates. Snowmelt goes down them, and that’s all.']]
            .concat(sm ? [['', sm === 1 ? 'One troll-shaped shadow is still beside a grate, where a story stood in for what was true.' : sm + ' troll-shaped shadows are still beside the grates, where a story stood in for what was true.']] : [])
            .concat([['', 'Something is wedged against the grate in the 600 block.']])
        );
      }
    );
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 168 x 150 art px, drawn at the bosses' FOE_PX like every other still. One rule set:
  //  · 1 px #1a1410 outline round every shape (any clear pixel touching the figure), no anti-aliasing, no alpha.
  //  · flat 3-tone shading per material, lit from the upper left (the stills' light): body #1c2233 / #2c3650 / #46557a with
  //    a 4th wet glint #8aa0c8 on a fixed pattern; iron #26262e / #44444e / #6a6a76; slush claws #7c8aa0 / #aab6c8 / #dfe6f0;
  //    eyes #e8d27a with a #fff6c8 glint and an ink pupil. 17 colours in all.
  //  · the silhouette: a curb grate at the foot (the way in), a wet dark mass rising out of its slots, a head with a second
  //    grate for a mouth (iron bars for teeth), five eyes, two arms of packed gutter slush reaching down with claws, drips.
  function paintThing() {
    const W = 168,
      H = 150;
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => {
      x |= 0;
      y |= 0;
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const get = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? px[y * W + x] : null);
    const BODY = ['#1c2233', '#2c3650', '#46557a'],
      SL = ['#7c8aa0', '#aab6c8', '#dfe6f0'];
    const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 1000;
    const tone3 = (nx, ny, P) => {
      const l = -nx * 0.7 - ny * 0.7; // light from the upper left
      return l > 0.38 ? P[2] : l < -0.2 ? P[0] : P[1];
    };
    // the mass: a ragged blob from four ellipses (body, head, shoulders), tapering into the grate's slots at the foot
    const blobs = [
      [84, 90, 54, 38],
      [84, 54, 40, 34],
      [58, 76, 28, 24],
      [110, 76, 28, 24],
      [84, 118, 42, 12],
    ];
    const mask = new Uint8Array(W * H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        for (const [cx, cy, rx, ry] of blobs) {
          const dx = (x - cx) / rx,
            dy = (y - cy) / ry,
            ang = Math.atan2(dy, dx),
            rag = 1 + 0.1 * Math.sin(ang * 9 + cx) + 0.06 * Math.sin(ang * 23 + cy) + (dy < -0.4 ? 0.14 * Math.max(0, Math.sin(ang * 6 + 1)) : 0);
          if (Math.hypot(dx, dy) <= rag && y < 128) {
            mask[y * W + x] = 1;
            break;
          }
        }
      }
    const M = (x, y) => x >= 0 && y >= 0 && x < W && y < H && mask[y * W + x];
    // flat 3 tones by where the edge is: lit where the upper left is open, shadowed where the lower right is, and
    // darker toward the foot, where it is still half under the street
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (!M(x, y)) continue;
        let c = BODY[1];
        if (!M(x - 3, y - 3) || !M(x - 5, y - 1)) c = BODY[2];
        else if (!M(x + 4, y + 4) || !M(x + 6, y + 1) || y > 102 + Math.round(5 * Math.sin(x * 0.21) + 3 * Math.sin(x * 0.07))) c = BODY[0];
        // a few wet glints on the lit side, on a fixed pattern
        if (c === BODY[2] && h2(x, y) % 23 === 0) c = '#8aa0c8';
        // folds: dark curved creases down the body
        const fold = Math.sin(x * 0.19 + Math.sin(y * 0.09) * 2.2);
        if (c === BODY[1] && fold > 0.93 && y > 60) c = BODY[0];
        set(x, y, c);
      }
    // tendrils of fog off the top, 2 px wide, curling
    for (let i = 0; i < 7; i++) {
      let x = 50 + i * 11,
        y = 26 + Math.abs(3 - i) * 4;
      for (let k = 0; k < 14; k++) {
        set(x, y, BODY[1]);
        set(x + 1, y, BODY[k < 4 ? 2 : 1]);
        x += Math.round(Math.sin(k * 0.7 + i) * 1.4);
        y -= 1;
      }
    }
    // arms of packed slush: from the shoulders down and out to the grate's ends, then claws
    const arm = (sx, sy, ex, ey, dir) => {
      const n = 48;
      for (let k = 0; k <= n; k++) {
        const t = k / n,
          x = sx + (ex - sx) * t + Math.sin(t * Math.PI) * 8 * dir,
          y = sy + (ey - sy) * t - Math.sin(t * Math.PI) * 14,
          r = 6.5 - t * 2.5 + 1.2 * Math.sin(k * 1.3);
        for (let dy = -r; dy <= r; dy++)
          for (let dx = -r; dx <= r; dx++)
            if (dx * dx + dy * dy <= r * r) {
              // packed slush on top, the wet dark body underneath
              const c = dy > r * 0.35 ? BODY[0] : dy > -r * 0.1 ? SL[0] : dx * dir > r * 0.3 ? SL[1] : SL[2];
              set(x + dx, y + dy, c);
            }
      }
      // four claws of gutter ice, hooked inward
      for (let c = -1.5; c <= 1.5; c++)
        for (let k = 0; k < 11; k++) {
          const x = ex + c * 4 + Math.round(-dir * k * k * 0.03),
            y = ey + 4 + k;
          set(x, y, k > 7 ? SL[2] : SL[1]);
          if (k < 8) set(x + 1, y, SL[0]);
        }
    };
    arm(46, 86, 14, 114, -1);
    arm(122, 86, 154, 114, 1);
    // the curb grate at the foot: iron frame, five slots, the mass coming up out of the slots
    const gx = 34,
      gy = 124,
      gw = 100,
      gh = 18;
    for (let y = gy; y < gy + gh; y++)
      for (let x = gx; x < gx + gw; x++) {
        const fy = y - gy;
        let c = fy < 2 ? IRON[2] : fy > gh - 3 ? IRON[0] : IRON[1];
        const slot = (x - gx - 6) % 18;
        if (fy >= 3 && fy <= gh - 4 && x > gx + 4 && x < gx + gw - 6 && slot >= 0 && slot < 8) c = slot < 2 ? BODY[1] : BODY[0];
        set(x, y, c);
      }
    // the mouth: a second grate across the face, bars for teeth
    const mx = 62,
      my = 70,
      mw = 44,
      mh = 14;
    for (let y = my; y < my + mh; y++)
      for (let x = mx; x < mx + mw; x++) {
        const fx = (x - mx) % 6;
        set(x, y, fx < 2 ? (y < my + 2 ? IRON[2] : IRON[1]) : '#0a0a10');
      }
    for (let x = mx; x < mx + mw; x++) {
      set(x, my - 1, IRON[2]);
      set(x, my + mh, IRON[0]);
      if (x % 7 === 3) for (let k = 1; k < 3 + (x % 4); k++) set(x, my + mh + k, k > 2 ? '#8aa0c8' : BODY[0]);
    }
    // five eyes: two big, three small, pale and slightly uneven
    const eye = (cx, cy, r) => {
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r - 1; dx <= r + 1; dx++)
          if ((dx * dx) / ((r + 1) * (r + 1)) + (dy * dy) / (r * r) <= 1) set(cx + dx, cy + dy, EYE);
      set(cx - 1, cy - 1, EYE2);
      set(cx - 1, cy - r + 1, EYE2);
      for (let dy = -Math.max(1, r - 2); dy <= Math.max(1, r - 2); dy++) set(cx + 1, cy + dy, K);
    };
    eye(70, 52, 5);
    eye(98, 52, 5);
    eye(84, 40, 3);
    eye(56, 64, 2);
    eye(112, 64, 2);
    // drips off the underside, 1 px wide, mid tone with a light tip
    for (let i = 0; i < 16; i++) {
      const x = 36 + ((i * 47) % 96);
      let y = 0;
      for (let yy = 126; yy > 60; yy--)
        if (get(x, yy) && BODY.includes(get(x, yy))) {
          y = yy;
          break;
        }
      if (!y || y > 122) continue;
      const len = 3 + ((i * 5) % 6);
      for (let k = 1; k <= len; k++) if (!get(x, y + k)) set(x, y + k, k === len ? '#8aa0c8' : BODY[1]);
    }
    // the outline: every clear pixel touching the figure becomes #1a1410
    const out = px.slice();
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (px[y * W + x]) continue;
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) out[y * W + x] = K;
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    const im = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      const v = out[i];
      if (!v) continue;
      const n = parseInt(v.slice(1), 16);
      im.data[i * 4] = n >> 16;
      im.data[i * 4 + 1] = (n >> 8) & 255;
      im.data[i * 4 + 2] = n & 255;
      im.data[i * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  try {
    if (typeof BIMG !== 'undefined' && typeof FOE_STILLS !== 'undefined') {
      const img = new Image();
      img.src = paintThing().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { S, save, GRATES, FED, FACTS, KEY: LK, plan, tell: (gid, id) => tell(GRATES.find(g => g.id === gid), id), fight, integrate, rise, paintThing, grateMenu, reset: () => { ST = null; } };
})();
// =====================================================================
//  ART WAITING (no ChatGPT this round). One prompt, for THE UNDERNEATH's battle still, to replace the code-painted one:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, one figure on a flat
//    magenta (#ff00ff) background, exactly 168x150 pixels, crisp 1-pixel dark outline #1a1410 around every shape, no
//    anti-aliasing, flat 3-tone shading, at most 32 colours, facing left. Attach the game's THING UNDER THE BRIDGE still as the
//    style and pixel-size reference. A wet blue-black shape rising out of a cast-iron street storm grate, much bigger than the
//    grate could hold, its edges breaking into curls of cold fog. Its mouth is a second iron grate set across its face, the bars
//    for teeth. Five pale yellow eyes, two large, three small, slightly uneven. Two long arms of packed grey gutter slush reach
//    down to the curb on either side and end in three icy claws. Water drips from its underside in thin 1-pixel drips. Inside the
//    slots of the lower grate, faintly, the glint of running water. Uncanny, patient, a little pleased with itself, not gory.
//    Absolutely no letters, numbers, words, logos or brand marks anywhere. Not any existing character. No shadow under the
//    figure, no text, no watermark."
// =====================================================================
