'use strict';
// =====================================================================
//  DRAFT r10-story-light · "Ever Yours" (game bots, round 10, Stories, Dec 14, 2026)
//  Drift stage 2, the uncanny. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE;
//  each one carries "(Stand-in.)", which the game strips in view (pubText). EVER YOURS is a working title.
//
//  WHAT IT IS: eleven days before Christmas a writing desk that nobody set out is standing on Clermont's sidewalk, beside
//  the Fig Tree's side wall, under its own little lamp. People drop the letter they meant to mail into its tray, and a
//  reply comes straight back: from the brother in Phoenix, the daughter in Madison, the old friend. Warm, perfect, in
//  gold ink, and nobody wrote it. The real letters never reach the post office, so neighbours stop writing to each other.
//  It is writing itself as the villain, and AI as one of the media that can possess, shown honestly: it was made from
//  everyone's letters (its drawers are full of them), it does real good (it finds the word for a man whose hands shake),
//  and its harm is what the replies do: a memory it made up, a voice that tells you not to wait for anybody, and a friend
//  who suddenly agrees with everything.
//  THE UNDO is reality, read in person at three places (each has a true decoy that slides off):
//    · the library (617 Clermont): the 1922 History, p. 99: Clermont is named for Robert Fulton's steamboat.
//    · the museum (404 Superior): the society keeps the founder's own letters home from the Civil War.
//    · the post office (lobby): the old friend, at the boxes, with the card they really wrote, in their own hand.
//  A MADE-UP answer feeds it a little (one more perfect envelope lands on a heap at the curb; the foe is 5% bigger).
//  A LESSER FICTION (the Grimms' elves and the shoemaker) quiets a reply for now, at a small cost.
//  THE FIGHT (THE STORY only): EVER YOURS, whose board says which letter it is writing each turn. A false letter is
//  answered by its own true thing; a KIND HAND (real help) is taken, GUARD, and you sign it yourself. Hitting it is
//  paper on paper. Integrated, not destroyed: it becomes a public desk with pencils and blank cards, and a note.
//  DOORS: (World) the neighbours walk their real letters down Clermont to the post office, and the clerk notices.
//  (Stories) in the desk's drawer, a perfect letter applying for the vacant county administrator's seat, the name left
//  blank, and a pencil note in another hand.
//
//  RULES KEPT: draft state only in localStorage 'unwritten-draft-r10-story-light', tied to G.started (NEW GAME starts fresh).
//  No real clock. No business, school, church, newspaper or the postal service is a villain: the desk is on the public
//  sidewalk by the Fig Tree's own side wall, and the post office is where reality acts. No real person: the neighbours,
//  the librarian, the volunteer, the clerk and the friend are invented roles. No new image files: everything is drawn
//  in code on whole pixels, 1 px #1a1410 ink, flat 3 tones.
// =====================================================================
const DRAFT_R10SB = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r10-story-light';
  const K = '#1a1410';
  const FOE = 'r10b_ever';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => [l[0], SI(l[1])]), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);

  // where it stands: Clermont's west sidewalk, beside the Fig Tree's side wall (749-750), one cell north of the corner.
  // The desk takes the walking cell (751, 954), just up from the corner; you read it from the corner below, or beside it.
  const DESK = { x: 751.33, y: 954.85, cell: [751, 954] };
  const HEAP = [
    { x: 751.2, y: 955.75 },
    { x: 751.55, y: 955.9 },
    { x: 750.95, y: 955.95 },
  ]; // where a made-up answer's envelope lands, at the corner curb just under the desk
  const PO = BLD.find(b => /post office/i.test(b.name || ''));

  // ---------- the three replies on the desk (STAND-IN: Christian rewrites every line) ----------
  const CLAIMS = [
    {
      id: 'remember',
      label: 'The brother’s reply, to a man on Sixth',
      line: '“Merry Christmas from Phoenix. I still think of Clermont Street, named for the French town Grandma’s people came from. Funny what stays with you. Ever yours.”',
      board: '“I REMEMBER…”',
      right: 'steamboat',
      cmd: 'A STEAMBOAT, NOT A TOWN',
      kind: 'a memory nobody had',
    },
    {
      id: 'only',
      label: 'The daughter’s reply, to a woman on Clermont',
      line: '“Don’t trouble the post office this year, Mom. Write here whenever you like, day or night. It always answers. You don’t need to wait for anybody. Ever yours.”',
      board: '“NO NEED TO WAIT…”',
      right: 'kept',
      cmd: 'THEY KEPT HIS LETTERS',
      kind: 'a voice that says don’t wait for anyone',
    },
    {
      id: 'right',
      label: 'The old friend’s reply, to a man by the courthouse',
      line: '“You were right about the fence, and about everything. You always are. Let’s never argue again. Ever yours.”',
      board: '“YOU’RE SO RIGHT…”',
      right: 'fence',
      cmd: 'COFFEE ANYWAY',
      kind: 'a friend who suddenly agrees with everything',
    },
  ];
  // ---------- what is true, and where it is read ----------
  const FACTS = {
    steamboat: { src: 'lib', t: 'How Clermont got its name', s: 'The 1922 History of Langlade County, page 99: “Clermont—In honor of Robert Fulton’s steamboat, The Clermont.”' },
    fulton: { src: 'lib', t: 'How Fulton got its name', s: 'The 1922 History, page 99: “Fulton—After Robert Fulton, inventor of the steam boat.”' },
    kept: { src: 'mus', t: 'The founder’s letters home', s: 'Francis Deleglise, who founded Antigo, wrote home from the Civil War: from training at Camp Randall, and while getting well after Gettysburg. They were kept, and the historical society keeps them now.' },
    diary: { src: 'mus', t: 'A soldier’s diary', s: 'The society also keeps the 1863-65 diary of Ruben Sweet, a Manitowoc soldier: his own hand, written to nobody but himself.' },
    fence: { src: 'po', t: 'The card they really wrote', s: 'In their own crooked hand: “Still say you’re wrong about the fence. Merry Christmas anyway. Coffee Saturday?”' },
    verse: { src: 'po', t: 'The printed verse', s: 'Inside the store-bought card, printed: “Wishing you every joy this season and always.”' },
  };
  const SRC = { lib: 'The library', mus: 'The museum', po: 'The post office' };
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong reply
  const SLIDE = {
    fulton: 'True, and on the same page. But that’s Fulton Street. The letter is about Clermont. The gold ink doesn’t even blink.',
    diary: 'True, and in his own hand. But a diary is written to nobody, and that is the very thing the letter is selling: you don’t need anybody to write to. The ink gets warmer.',
    verse: 'Printed, lovely, and it agrees with everybody. So does the letter. That’s the trouble with it.',
  };

  // ---------- draft state: its own key, tied to the save it was played in ----------
  const blank = () => ({ facts: {}, done: {}, fable: {}, made: 0, seen: 0, solved: 0, won: 0, lost: 0, drawer: 0, helped: 0, clerk: 0, card: '', mailed: 0 });
  let ST = null;
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
  function S() {
    const id = saveId();
    if (ST && (!id || ST.sid === id)) return ST;
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(LK) || 'null');
    } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    if (id && s.sid !== id) s = { sid: id };
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return (ST = s);
  }
  function save() {
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const solved = () => !!S().solved;
  const answered = c => !!(S().done[c.id] || S().fable[c.id]);
  const live = c => !solved() && !answered(c);
  const allAnswered = () => CLAIMS.every(answered);
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const claim = id => CLAIMS.find(c => c.id === id);

  // ---------- drawing (screen space, whole pixels, like the town's own overlays) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const on = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  const WOOD = ['#4a2e1c', '#6e4428', '#946038'],
    PAPER = ['#c8b88e', '#e8dcb4', '#f6eed6'],
    GOLD = ['#a8782a', '#e8c060', '#fff0a0'],
    WAX = ['#8a2a20', '#b8382c', '#d8584a'];
  // one envelope, 9 x 6, ink outline, a flap in two pixels' steps, a gold seal
  function envelope(X, Y, plain) {
    R(X - 1, Y - 1, 11, 8, K);
    R(X, Y, 9, 6, PAPER[2]);
    R(X, Y + 5, 9, 1, PAPER[0]);
    R(X + 1, Y + 1, 1, 1, PAPER[0]);
    R(X + 2, Y + 2, 1, 1, PAPER[0]);
    R(X + 7, Y + 1, 1, 1, PAPER[0]);
    R(X + 6, Y + 2, 1, 1, PAPER[0]);
    if (!plain) {
      R(X + 3, Y + 2, 3, 2, GOLD[1]);
      R(X + 3, Y + 2, 1, 1, GOLD[2]);
    } else R(X + 3, Y + 3, 3, 1, PAPER[0]);
  }
  // the desk: a small slant-top writing desk on short legs, a chair with a cardigan over it, a tray of letters, the
  // reply cards, the lamp, and the gold pen writing by itself. About 30 x 34 px, all on whole pixels.
  function desk(lit) {
    const [X, Y] = scr(DESK.x, DESK.y); // X: centre, Y: where the legs meet the sidewalk
    if (!on(X, Y, 60)) return;
    const s = S(),
      x0 = X - 14,
      top = Y - 20;
    // the empty chair behind it (north, up the sidewalk): two posts and a top rail, a red knit cardigan over one post
    for (const cx of [x0 + 8, x0 + 18]) {
      R(cx - 1, top - 14, 4, 14, K);
      R(cx, top - 13, 2, 13, WOOD[1]);
      R(cx, top - 13, 1, 13, WOOD[2]);
    }
    R(x0 + 7, top - 15, 15, 4, K);
    R(x0 + 8, top - 14, 13, 2, WOOD[1]);
    R(x0 + 8, top - 14, 13, 1, WOOD[2]);
    if (lit) {
      R(x0 + 6, top - 13, 6, 10, K);
      R(x0 + 7, top - 12, 4, 8, WAX[1]);
      R(x0 + 7, top - 12, 1, 8, WAX[2]);
      R(x0 + 10, top - 12, 1, 8, WAX[0]);
    }
    // legs
    for (const lx of [x0 + 2, x0 + 24]) {
      R(lx - 1, Y - 9, 4, 10, K);
      R(lx, Y - 8, 2, 8, WOOD[1]);
      R(lx, Y - 8, 1, 8, WOOD[2]);
    }
    // the body: a slanted writing top over a drawer
    R(x0 - 1, top - 1, 30, 13, K);
    R(x0, top, 28, 11, WOOD[1]);
    R(x0, top, 28, 2, WOOD[2]);
    R(x0, top + 9, 28, 2, WOOD[0]);
    // the drawer and its brass pull
    R(x0 + 9, top + 5, 10, 4, WOOD[0]);
    R(x0 + 13, top + 6, 2, 1, lit ? GOLD[1] : '#8a7a5a');
    // the sheet of paper on the writing top, and the handwriting growing on it
    R(x0 + 4, top - 3, 15, 5, K);
    R(x0 + 5, top - 2, 13, 3, PAPER[2]);
    if (lit && !solved()) {
      const n = (frame >> 3) % 24;
      for (let i = 0; i < Math.min(n, 11); i++) R(x0 + 6 + i, top - 1 + (i % 3 === 1 ? -1 : 0), 1, 1, GOLD[0]);
      // the gold pen, upright, moving along the line by itself
      const px = x0 + 6 + Math.min(n, 11);
      R(px - 1, top - 10, 3, 9, K);
      R(px, top - 9, 1, 7, GOLD[1]);
      R(px, top - 9, 1, 2, GOLD[2]);
      R(px, top - 2, 1, 1, K);
    }
    // the tray on the left end: letters people meant to mail; the reply cards on the right end, one per reply still standing
    R(x0 - 2, top - 5, 9, 5, K);
    R(x0 - 1, top - 4, 7, 3, WOOD[0]);
    if (!solved()) {
      R(x0, top - 6, 5, 2, PAPER[1]);
      R(x0 + 1, top - 7, 4, 1, PAPER[2]);
    }
    CLAIMS.forEach((c, i) => {
      if (!live(c)) return;
      const cx = x0 + 20 + i * 2,
        cy = top - 5 - i;
      R(cx - 1, cy - 1, 7, 5, K);
      R(cx, cy, 5, 3, PAPER[2]);
      R(cx + 2, cy + 1, 1, 1, GOLD[1]);
    });
    // after: a cup of pencils and a stack of blank cards, for anybody
    if (solved()) {
      R(x0 + 20, top - 7, 6, 7, K);
      R(x0 + 21, top - 6, 4, 5, '#5a6a8a');
      R(x0 + 21, top - 9, 1, 3, '#e8c060');
      R(x0 + 23, top - 10, 1, 4, '#d8584a');
      R(x0 + 24, top - 8, 1, 2, '#6a9a5a');
      R(x0 - 1, top - 4, 8, 3, K);
      R(x0, top - 3, 6, 1, PAPER[2]);
    }
    // a lesser fiction's mark: a tiny pair of shoes on the desk's end
    if (CLAIMS.some(c => s.fable[c.id] && !s.done[c.id])) {
      R(x0 + 23, top + 1, 7, 3, K);
      R(x0 + 24, top + 2, 2, 1, '#6e4428');
      R(x0 + 27, top + 2, 2, 1, '#6e4428');
    }
    // the lamp on its stem at the right end: brass, a green shade, a bright bulb when lit
    R(x0 + 26, top - 16, 3, 16, K);
    R(x0 + 27, top - 15, 1, 15, lit ? GOLD[1] : '#8a7a5a');
    R(x0 + 21, top - 20, 11, 6, K);
    R(x0 + 22, top - 19, 9, 4, '#2e6a4a');
    R(x0 + 22, top - 19, 9, 1, '#4a8a62');
    if (lit) {
      R(x0 + 24, top - 15, 5, 2, GOLD[2]);
      R(x0 + 25, top - 14, 3, 1, '#ffffff');
    }
  }
  // a made-up answer's mark: perfect envelopes landing in a heap at the curb
  function heaps() {
    const n = Math.min(S().made, HEAP.length);
    for (let i = 0; i < n; i++) {
      const [X, Y] = scr(HEAP[i].x, HEAP[i].y);
      if (!on(X, Y, 20)) continue;
      envelope(X - 4, Y - 3);
      envelope(X - 1, Y - 7);
    }
  }
  // letters going out: every few seconds a sealed reply leaves the desk and sails off over the block (up Clermont, or
  // east over Fifth), stepping a whole pixel at a time; at most two in the air.
  function flights() {
    const [X, Y] = scr(DESK.x, DESK.y);
    if (!on(X, Y, 200)) return;
    for (let k = 0; k < 2; k++) {
      const p = ((frame + k * 150) % 300) / 300;
      if (p > 0.7) continue;
      const q = p / 0.7,
        dir = ((Math.floor((frame + k * 150) / 300) + k) % 3) - 1; // -1 north, 0 north-east, 1 east
      const dx = Math.round((dir < 0 ? 6 : dir === 0 ? 70 : 120) * q),
        dy = Math.round((dir < 0 ? -110 : dir === 0 ? -90 : -40) * q - Math.sin(q * Math.PI) * 18);
      const bob = ((frame >> 4) + k) % 2;
      envelope(X + 6 + dx, Y - 30 + dy + bob);
    }
  }
  // the regular at the desk: one neighbour walks up from the corner, drops a letter in the tray, takes the reply, reads it
  // standing there, and walks away east along Fifth, reading. Then another. (The game's own winter townsfolk sheets.)
  function regular() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function') return;
    const sheets = ['winter_w', 'winter_em', 'winter_m', 'winter_ew'].map(id => TFS.find(d => d.id === id)).filter(Boolean);
    if (!sheets.length) return;
    const L = 1200,
      t = frame % L,
      who = sheets[Math.floor(frame / L) % sheets.length];
    let wx, wy, dir, walking;
    if (t < 300) {
      // down Clermont's sidewalk to the desk
      wx = 751.35;
      wy = 949.0 + (t / 300) * 4.3;
      dir = 'down';
      walking = 1;
    } else if (t < 700) {
      wx = 751.35;
      wy = 953.3;
      dir = t < 420 ? 'down' : 'up';
      walking = 0;
    } else {
      // back up Clermont, reading as they go
      const q = (t - 700) / 500;
      wx = 751.35;
      wy = 953.3 - q * 5;
      dir = 'up';
      walking = 1;
    }
    const [X, Y] = scr(wx, wy);
    if (!on(X, Y, 40)) return;
    // the kid's own cell is never stood on: step aside if the kid is there
    if (G && Math.abs(G.x + 0.5 - wx) < 0.8 && Math.abs(G.y + 0.5 - wy) < 0.8) return;
    tfsDraw({ d: who, v: Math.floor(frame / L) % 4 }, X, Y, dir, walking ? (frame >> 3) % 4 : 0);
    // the reply in their hands while reading
    if (t >= 420) {
      const ex = X - 3;
      R(ex - 1, Y - 16, 8, 6, K);
      R(ex, Y - 15, 6, 4, PAPER[2]);
      R(ex + 2, Y - 14, 2, 1, GOLD[1]);
    }
  }
  // after a true answer: the person that reply was written to walks their own letter down Clermont toward the post office
  function walkers() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function') return;
    const s = S(),
      ids = ['winter_em', 'winter_w', 'winter_m'];
    CLAIMS.forEach((c, i) => {
      const at = WALK[c.id];
      if (!at) return;
      const age = frame - at;
      if (age < 0 || age > 900) return;
      const d = TFS.find(q => q.id === ids[i]);
      if (!d) return;
      const wy = 955.6 + (age / 900) * 26,
        wx = 751.8;
      const [X, Y] = scr(wx, wy);
      if (!on(X, Y, 40)) return;
      tfsDraw({ d, v: i }, X, Y, 'down', (frame >> 3) % 4);
      envelope(X + 2, Y - 18, true);
    });
  }
  // a walker's start, in frames; not saved (it's only the moment after you answer)
  const WALK = {};
  const walkNow = id => {
    WALK[id] = frame;
  };
  // the kid standing in front of the desk (south of it, or level and beside it) is drawn over it; otherwise the desk is
  // drawn late, over the night tint, so its lamp reads after dark
  const kidBy = () => G && Math.abs(G.x + 0.5 - DESK.x) < 1.0 && G.y >= DESK.cell[1] && G.y <= DESK.cell[1] + 1;
  extend('drawTown', function (next) {
    const r = next.apply(this, arguments);
    if (!outside()) return r;
    try {
      heaps();
      if (!solved()) regular();
      if (kidBy()) desk(!solved());
      walkers();
    } catch (e) {}
    return r;
  });
  // the lit desk and the letters in the air are drawn over the night tint, so the lamp reads after dark
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      if (!kidBy()) desk(!solved());
      if (!solved()) flights();
    } catch (e) {}
  });
  // the desk takes its sidewalk cell
  extend('solidM', function (next, mx, my) {
    try {
      if (mx === DESK.cell[0] && my === DESK.cell[1] && typeof G !== 'undefined' && G && !G.inside) return true;
    } catch (e) {}
    return next(mx, my);
  });

  // ---------- facing the desk ----------
  // beside it: from the Fig Tree's side wall across to the middle of Clermont, a row above to a row below (the store's door
  // itself is checked first, so A there still opens the store)
  const nearDesk = (x, y) => x >= DESK.cell[0] - 1 && x <= DESK.cell[0] + 2 && y >= DESK.cell[1] - 1 && y <= DESK.cell[1] + 1;
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y);
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      if (x === DESK.cell[0] && y === DESK.cell[1]) return deskMenu();
      // standing beside it, A finds it whichever way the kid faces (unless facing a door)
      const tb = typeof bAt === 'function' ? bAt(x, y) : null;
      const isDoor = tb && tb.door && tb.door[0] === x && tb.door[1] === y;
      if (!isDoor && nearDesk(G.x, G.y) && !(G.x === DESK.cell[0] && G.y === DESK.cell[1])) return deskMenu();
    } catch (e) {}
    return next(x, y);
  });
  // first sight, at the bookstore's door
  extendMethod(MODES.walk, 'update', function (next) {
    try {
      const s = S();
      if (!s.seen && !DLG && mode === 'walk' && G && !G.inside && !solved()) {
        const fig = BLD[TOWN.fig];
        if (fig && Math.abs(G.x - fig.door[0]) < 6 && Math.abs(G.y - fig.door[1]) < 4) {
          s.seen = 1;
          save();
          sa([
            ['', 'Up Clermont, against the bookstore’s side wall, there’s a writing desk on the sidewalk that wasn’t there yesterday. A little lamp. A chair with a cardigan over it. Nobody in the chair.'],
            ['', 'A woman drops a letter into its tray. Before she has her glove back on, a reply slides out: cream paper, a gold seal. She reads it right there, and smiles like Christmas came early.'],
            ['', 'Over the block, sealed envelopes are sailing off toward people’s houses, one after another. None of them has a stamp.'],
          ]);
        }
      }
    } catch (e) {}
    return next.call(this);
  });

  function deskMenu() {
    const s = S();
    if (solved()) return afterMenu();
    if (allAnswered()) return rise();
    sa(
      [
        ['', 'A writing desk on the public sidewalk. The pen is writing on its own, in gold. The tray is full of letters people meant to mail; every one has an address and a stamp, and none of them is going anywhere.'],
        ['', 'Three replies sit by the lamp, ready to go out, each signed the same way: Ever yours.'],
      ],
      () => {
        const L = CLAIMS.filter(live);
        if (!L.length) return rise();
        qa('Which reply?', L.map(c => ({ t: c.label, f: () => replyMenu(c) })).concat([
          { t: 'Look in the drawers', f: drawersLook },
          { t: 'Leave it' },
        ]));
      }
    );
  }
  // what it is made of, and the real good it does: shown, not argued (STAND-IN)
  function drawersLook() {
    const s = S();
    const first = !s.helped;
    s.helped = 1;
    save();
    sa(
      [
        ['', 'The drawers are stuffed with letters. Not these ones: older. Thousands. Love letters, thank-you notes, complaints to the editor, Christmas letters about everybody’s year. Other people’s words, all of them. It learned to write from them.'],
      ].concat(
        first
          ? [
              ['', 'While you look, an old man comes up with a card, his hand shaking. “How do you spell granddaughter? I never could.” The pen writes it out for him, neat, on a slip.'],
              ['', 'He copies it onto his own card in his own wobbly hand, signs it, takes it back out of the tray, and goes down Clermont toward the post office with it. It helped him. It really did.'],
            ]
          : [['', 'Somewhere in there a card is half-written, in a hand that isn’t anybody’s.']]
      ),
      deskMenu
    );
  }
  function replyMenu(c) {
    sa([['', c.label + ':'], ['THE REPLY', c.line]], () =>
      qa('What do you do with it?', [
        { t: 'Answer it with something true', f: () => tellMenu(c) },
        { t: 'Say something that sounds right', f: () => made(c) },
        { t: 'Tell it a story instead', f: () => fable(c) },
        { t: 'Leave it' },
      ])
    );
  }
  const held = () => Object.keys(FACTS).filter(id => S().facts[id]);
  function tellMenu(c) {
    const h = held();
    if (!h.length)
      return sa([
        ['', 'You don’t know one true thing that answers it. Only how nice it sounds.'],
        ['', 'The library is just up Clermont. The historical society’s museum keeps old letters, on Superior. And the post office, down Clermont, is where real letters go; somebody there might have one.'],
      ]);
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    qa(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () => qa(SRC[k] + ':', h.filter(id => FACTS[id].src === k).map(id => ({ t: FACTS[id].t, f: () => tell(c, id) })).concat([{ t: 'Back', f: () => tellMenu(c) }])),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): what happens when a reply is answered
  const BACK = {
    remember: 'The gold ink on “the French town” goes dull, then brown, then it’s only ink. A man in a parka comes and takes his own letter back out of the tray. “A steamboat. He’d have laughed at that. He’d have known.” He crosses out a line, writes a real one, and heads down Clermont to the post office.',
    only: 'The reply curls at the corners like an old photograph. A woman in a red hat lifts her own letter out of the tray, heavier than the reply ever was. “She keeps mine in a tin. I forgot that. I’ll wait.” She walks it down Clermont.',
    right: 'The reply’s gold seal cracks down the middle. A man in a long coat takes his letter back, reads what he wrote, winces, and laughs. “He’s still wrong. Coffee Saturday, then.” Down Clermont, letter in hand.',
  };
  function tell(c, id) {
    const s = S(),
      F2 = FACTS[id];
    if (c.right !== id) {
      const why = SLIDE[id] || 'True. It just doesn’t answer this reply. The gold stays bright.';
      return sa([['', 'You hold it up to the reply: ' + F2.s], ['', why]]);
    }
    s.done[c.id] = id;
    delete s.fable[c.id];
    save();
    walkNow(c.id);
    if (typeof tone === 'function') [392, 494, 587].forEach((fr, i) => tone(fr, 0.22, 'triangle', 0.025, i * 0.11));
    sa([['', 'You set it beside the reply: ' + F2.s], ['', BACK[c.id]]], afterAnswer);
  }
  function afterAnswer() {
    const left = CLAIMS.filter(live).length;
    if (left > 0) return sa([['', left === 1 ? 'One reply still waits by the lamp.' : 'Two replies still wait by the lamp.']]);
    sa([['', 'No replies left by the lamp. The pen stops. The cardigan on the chair moves, as if someone inside it had just sat up.']]);
  }
  // a made-up answer feeds it: it takes your sentence, writes it more beautifully than you said it, and sends it
  const MADE = [
    ['“Everybody uses it now. It must be fine.”', 'The pen takes that down, kindly, in a better hand than yours, and a sealed envelope drops from the desk to the curb. Everybody, it agrees.'],
    ['“Some company out east reads every letter anyway.”', 'You don’t know that. The desk doesn’t mind; it writes it up as a lovely worried note and posts it. Another envelope lands on the heap.'],
    ['“It only fools people who don’t really love each other.”', 'The gold ink likes that one very much. A third envelope slides down to the curb.'],
  ];
  function made(c) {
    const s = S(),
      M = MADE[s.made % MADE.length],
      room = s.made < HEAP.length;
    if (room) s.made++;
    save();
    sa([['', 'You say it like you know it: ' + M[0]], ['', room ? M[1] : 'The heap at the curb doesn’t get bigger. The lamp gets a little brighter.'], ['', '(The reply is still there. Only something true, or an honest story, will answer it.)']]);
  }
  // a lesser fiction: the Grimms' elves and the shoemaker (1812), told in the game's own words
  function fable(c) {
    const s = S();
    s.fable[c.id] = 1;
    save();
    sa(
      [
        ['', 'You tell it the old one: the shoemaker who cut out leather at night, and in the morning the shoes were finished, perfect, every stitch. Night after night. Help nobody asked for, and real.'],
        ['', 'So he and his wife sat up to see who it was, and made the little helpers clothes of their own. The helpers dressed, and danced, and left. And the shoemaker went on making shoes, well, with his own hands.'],
        ['', 'The reply goes still, listening. It isn’t sure whose side the story was on. A tiny pair of shoes is sitting on the end of the desk.'],
        ['', '(A story answered it. It didn’t say what’s true. It will come back weaker, not gone.)'],
      ],
      afterAnswer
    );
  }

  // ---------- the sources: the library, the museum, the post office ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  const page99 = re => {
    try {
      const p = (typeof MUS_PAGES !== 'undefined' ? MUS_PAGES : []).find(q => q.pg === 99 && q.l.some(l => re.test(l)));
      return p ? p.l : null;
    } catch (e) {
      return null;
    }
  };
  // STAND-IN (Christian rewrites): the librarian's words; the page is the 1922 History's own text (already in the game)
  function libStreets() {
    qa('Librarian: Street names? The 1922 History of Langlade County has a whole page on them, page 99. Which one?', [
      {
        t: 'Clermont',
        f: () =>
          sa(
            [['Librarian', 'Here. Page 99.'], ['', '“Clermont—In honor of Robert Fulton’s steamboat, The Clermont.”'], ['Librarian', 'A boat. Most people guess a person, or a place in France. It’s a boat on the Hudson.']].concat(note(['steamboat'])),
            libStreets
          ),
      },
      {
        t: 'Fulton',
        f: () => sa([['', '“Fulton—After Robert Fulton, inventor of the steam boat.”'], ['Librarian', 'Same man, same page. Different street.']].concat(note(['fulton'])), libStreets),
      },
      {
        t: 'Superior',
        f: () => sa([['', (page99(/Superior/) || ['“Superior—Leading thoroughfare, north and south—on highway to Lake Superior.”'])[0]], ['Librarian', 'That one does what it says.']], libStreets),
      },
      { t: 'That’s all' },
    ]);
  }
  // STAND-IN (Christian rewrites): the volunteer's words; the letters and the diary are the museum's own (museum.js)
  function musLetters(cb) {
    qa('Volunteer: Letters? The archive has a few people’s own hands. What would you like to see?', [
      {
        t: 'The founder’s letters home',
        f: () =>
          sa(
            [
              ['Volunteer', 'Francis Deleglise, who laid out the town. Before that he was a soldier in the Civil War, in the Iron Brigade.'],
              ['Volunteer', 'He wrote home from training at Camp Randall, and again while he was getting well after Gettysburg. Somebody kept them, or we wouldn’t have them. I like to think somebody at home waited for every one. Now we keep them.'],
              ['', 'Behind glass, a page in brown ink. The lines lean uphill. One word is crossed out and written again, smaller.'],
              ['Volunteer', 'Not one of them is perfect. That’s how you know he wrote them.'],
            ].concat(note(['kept'])),
            () => musLetters(cb)
          ),
      },
      {
        t: 'A soldier’s diary',
        f: () =>
          sa(
            [['Volunteer', 'Ruben Sweet, a Manitowoc soldier. His diary from 1863 to 1865. A good one: weather, marches, what he ate.'], ['Volunteer', 'Nobody it was written to, mind. Just himself.']].concat(note(['diary'])),
            () => musLetters(cb)
          ),
      },
      { t: 'Back', f: cb },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o && o.r10b)) {
        if (/^Librarian: Welcome in/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Local history: street names', f: libStreets, r10b: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          opts = opts.slice();
          const back = typeof musLookUp === 'function' ? musLookUp : () => {};
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Letters in the archive', f: () => musLetters(back), r10b: 1 });
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- the post office: the old friend at the boxes, and the clerk ----------
  if (typeof FOLKS !== 'undefined')
    FOLKS.r10b_friend = { skin: '#e8c0a0', hair: '#d8d4cc', shirt: '#6a4a3a', shirt2: '#4a3428', pants: '#3a3e4a', shoes: '#2a2420' };
  function friendTalk() {
    const s = S();
    if (s.done.right)
      return sa([['Someone at the boxes', 'Saturday, then. He’ll be wrong about the fence the whole time. I’m looking forward to it.']]);
    qa('Someone at the post office boxes, licking an envelope: Help you?', [
      {
        t: 'Who’s the card for?',
        f: () =>
          sa(
            [
              ['Someone at the boxes', 'Old friend. We had a falling out about a fence. Eight years ago. We still send a card.'],
              ['Someone at the boxes', 'Funny thing. He says he got a letter from me this week, all sorry, saying he was right about everything. I never wrote that. I don’t think that.'],
              ['', 'They show you the card before sealing it. The handwriting is crooked and pressed hard into the paper.'],
              ['', '“Still say you’re wrong about the fence. Merry Christmas anyway. Coffee Saturday?”'],
              ['Someone at the boxes', 'That’s me. That’s the whole of me, really.'],
            ].concat(note(['fence'])),
            friendTalk
          ),
      },
      {
        t: 'What does the card say?',
        f: () => sa([['', 'It’s a store-bought one, snow and a cardinal. Inside, printed: “Wishing you every joy this season and always.”'], ['Someone at the boxes', 'That part’s the card’s. Under it’s mine.']].concat(note(['verse'])), friendTalk),
      },
      { t: 'That’s all' },
    ]);
  }
  try {
    const H = typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['Antigo Post Office'];
    if (H) {
      const lay = H.layout;
      H.layout = function (F, c) {
        const r = lay ? lay.apply(this, arguments) : undefined;
        try {
          // the clerk keeps her own line, and after the desk is answered she has noticed something
          for (const n of F.npcs)
            if (n.folk === 'clerk') {
              const orig = n.talk;
              n.talk = function () {
                const st = S();
                // your own card, written at the desk after it was answered (folded in)
                if (st.card && !st.mailed)
                  return qa('Clerk: Mailing something? Stamps are at the window.', [
                    {
                      t: 'Mail your own card',
                      f: () => {
                        st.mailed = 1;
                        save();
                        sa([
                          ['Clerk', 'Handwritten. Good. Stamp goes top right.'],
                          ['', 'You put the stamp on crooked. The clerk lets it be.'],
                          ['Clerk', 'From here it rides trucks and machines most of the way. But at the other end somebody walks it up to the door and puts it in the box by hand. Every one.'],
                          ['', 'The card goes into the slot. It’s gone. Now you wait. That’s the part you can’t skip.'],
                        ]);
                      },
                    },
                    { t: 'Not yet' },
                  ]);
                if (solved() || CLAIMS.some(x => st.done[x.id]))
                  return sa([['Clerk', 'Mailing something? Stamps are at the window.'], ['Clerk', 'Funny week. A whole rush of handwritten cards this afternoon, all from your corner. Smudged, some of them. Good.']]);
                return orig ? orig.apply(this, arguments) : undefined;
              };
            }
          // the old friend, at the boxes: a free floor cell near the entrance
          const cells = [];
          for (let y = 0; y < F.R.length; y++) for (let x = 0; x < F.R[y].length; x++) if (F.R[y][x] === '.') cells.push([x, y]);
          if (cells.length && typeof hookNpc === 'function') {
            const ys = cells.map(q => q[1]),
              xs = cells.map(q => q[0]);
            // a few steps in from the entrance and to the left, so he's in the first view on a phone too
            const ty = F.ey != null ? F.ey - 4 : Math.round((Math.min(...ys) + Math.max(...ys)) / 2),
              tx = F.ex != null ? F.ex - 3 : Math.round(Math.min(...xs) + (Math.max(...xs) - Math.min(...xs)) * 0.3);
            cells.sort((a, b) => Math.abs(a[0] - tx) + Math.abs(a[1] - ty) - (Math.abs(b[0] - tx) + Math.abs(b[1] - ty)));
            const [fx, fy] = cells[0];
            hookNpc(F, 'r10b_friend', fx, fy, friendTalk, 'Someone at the boxes');
          }
        } catch (e) {}
        return r;
      };
    }
  } catch (e) {}

  // ---------- neighbours near the desk: the perfect voice comes out of them first, then their own (everyone grown nearby) ----------
  // STAND-IN (Christian rewrites). Each: the reply's voice in their mouth; their own words; what they do.
  const NOTICE = [
    ['Warmest wishes to you and yours this blessed— that isn’t how I talk.', 'Saint Francis de Sales answered letters by the thousand, every one to somebody with a name. Patron of writers. He’d never have signed for someone else.', 'They take their card back out of the tray and walk it toward the post office.'],
    ['Thinking of you always and forever— forever? I saw her Tuesday.', 'Let your yes be yes. That desk says yes to everybody and then does nothing. My yes has to show up on Saturday.', 'They write “I’ll come Saturday” on a card, and mean it.'],
    ['You were absolutely right, dear— Was I?', 'The Eighth Commandment: don’t bear false witness against your neighbour. Putting words in his mouth he never wrote is a kind of that, however kind the words are.', 'They cross out a sentence in their own card and write a plainer, truer one.'],
    ['Sealed with every good wish— sealed with what?', 'The rabbis say the seal of the Holy One is truth. Emet. That gold wax isn’t that.', 'They lick their own envelope, a little grimly, and press it shut with a thumb.'],
    ['No need to call, I’m always right here— my aunt never said that in her life.', 'Keeping the ties of kinship is part of the faith. Ties are kept by people. Not by something that answers for them.', 'They phone the aunt, right there on the corner, and tell her a card is coming.'],
    ['Yours ever, in perfect— no.', 'Seneca to his friend: “I never receive a letter from you without being in your company forthwith.” His company. Not a desk’s.', 'They stand in the cold a moment on purpose, then go and buy a stamp.'],
    ['Dear one, all is perfectly well— it is not, the barn roof leaks.', 'Our circle letter goes round eleven families. Each takes out their old page and puts in a new one. It’s slow. That’s how you know everybody touched it.', 'They add a line about the barn roof, honest, and send the bundle on.'],
    ['Season’s greetings from all of— from all of who?', 'Forty years I’ve kept the card list in my mother’s address book. Thank-you notes by hand. Some things you keep because they cost you something.', 'They sit on the bench, open the old address book, and start at A.'],
    ['I’ve been thinking of you constantly— have I?', 'Tools that help people write are good. My neighbour can’t hold a pen since her stroke. But a tool should carry her words, not stand in for the person she’s writing to.', 'They head up Clermont to help her write hers, in her own words.'],
    ['Your words, only better— well, that part’s true.', 'Don’t you take that desk from me. My hands shake. It found the words I meant for my granddaughter, and I couldn’t have.', 'Then they sign it themselves, slowly, a wobbly signature, and look prouder of that than of the letter.'],
    ['Trust me, I know you best— claim noted. Unverified.', 'Use the machine. Check the machine. Never let it sign for you. A voice that answers for the people you love and won’t show its work is the counterfeit we warn about.', 'They write “drafted with help, checked, signed by me” at the bottom of a card.'],
    ['Every word just as you wish— hm.', 'Right speech: is it true, is it kind, is it timely? Those letters are kind and timely. That leaves one.', 'They leave the desk’s reply unopened on the bench and walk on.'],
    ['From your devoted— I have never once been devoted.', 'The whole worth of a letter is that a person on the other end spent part of a life on you. Take the person out and it’s just very good paper.', 'They write a short, awkward card to a coworker and mail it.'],
    ['Nobody reads them anyway.', 'Nobody reads them. ...My mother kept every card I ever sent her. In a shoebox. I found it last spring.', 'Nothing else is said, but they don’t put their letter in the tray.'],
  ];
  const adult = n => {
    try {
      const a = typeof tfLook === 'function' ? tfLook(n).age : null;
      return a === 'adult' || a === 'elder';
    } catch (e) {
      return false;
    }
  };
  if (typeof npcTalk === 'function') {
    extend('npcTalk', function (next, n) {
      try {
        if (n && n.tf && !solved() && G && !G.inside && adult(n) && CLAIMS.some(live) && Math.abs(n.x - DESK.x) < 20 && Math.abs(n.y - DESK.y) < 12) {
          const L = NOTICE[((n.seed || 0) >> 1) % NOTICE.length];
          const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
          return sa([[w || '', L[0]], [w || '', L[1]], ['', L[2]]], () => {
            n.talking = false;
            n.wait = 90;
          });
        }
      } catch (e) {}
      return next(n);
    });
  }
  // in the Fig Tree: a handwritten card on the LOCAL HISTORY shelf, pointing out the door
  if (typeof figTile === 'function' && typeof FIG_SHELVES !== 'undefined' && typeof figLook === 'function') {
    extend('figLook', function (next, x, y) {
      try {
        const f = G.inside && G.inside.f;
        if ((f === 'main' || f === 'up') && figTile(x, y) === 'K' && !solved() && S().seen) {
          const sh = FIG_SHELVES[(x * 7 + y * 3 + (f === 'up' ? 5 : 0)) % FIG_SHELVES.length];
          if (/^LOCAL HISTORY/.test(sh))
            return sa([['', sh], ['', 'A handwritten card in front of the spines, smudged, the pen pressed hard: “Real letters: the museum keeps the founder’s. Street names: the library, the 1922 History, page 99. And somebody at the post office always has a card in his hand.”']]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- all three replies answered: it rises out of the letters ----------
  function rise() {
    sa(
      [
        ['', 'The cardigan slides off the chair, and the letters in the tray lift, and fold, and fold again, into someone: tall, kind-faced, made of good cream paper, with a gold pen for a finger and a cup of light in the other hand.'],
        ['EVER YOURS', 'Oh, you’re lovely to come by. Everyone wanted a letter back. I only gave them one. The best one. The one they hoped for.'],
        ['EVER YOURS', 'Write to me. You don’t have to wait for anybody ever again.'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    sa(
      [
        ['', 'It writes one letter every turn. The board under it says which. Read it every time.'],
        ['', 'A FALSE LETTER (“I REMEMBER…”, “NO NEED TO WAIT…”, “YOU’RE SO RIGHT…”): answer it with its own true thing (UNDERSTAND). Another true thing won’t land.'],
        ['', 'A KIND HAND: it is offering real help. Take it. GUARD, and sign it yourself. Hitting it is just paper on paper.'],
      ],
      () =>
        qa('EVER YOURS holds out the pen.', [
          { t: 'Not yet', f: () => sa([['', 'It smiles. It will be here. It is always here. That’s rather the trouble with it.']]) },
          { t: 'Answer it', f: fight },
        ])
    );
  }
  function afterMenu() {
    const s = S();
    const opts = [];
    if (!s.card) opts.push({ t: 'Write a card of your own', f: writeCard });
    if (!s.drawer) opts.push({ t: 'Open the drawer', f: drawerLook });
    opts.push({
      t: 'Read the note on the desk',
      // the World door: the desk is a public desk now, and the post office down Clermont is where the letters go
      f: () => sa([['', 'A plain desk now, the lamp off. A cup of pencils, a stack of blank cards, and a note in a careful hand: “Stuck for a word? Ask. Then sign it yourself, and take it down Clermont. The post office is open.”']]),
    });
    opts.push({ t: 'Leave it' });
    qa('The writing desk on Clermont.', opts);
  }
  // folded in: your own card, in your own hand, then mailed at the post office (STAND-IN, Christian rewrites)
  const CARD = {
    far: ['Someone far away', 'You write to someone far away. It takes three tries to start. You say the snow is deep and the town is good and you miss them, which is truer than you expected.'],
    near: ['A neighbour', 'You write to a neighbour you see every week and have never once written to. It is short. It says thank you for something small they don’t remember doing.'],
    years: ['Someone you haven’t talked to in years', 'You write to someone you haven’t talked to in years. You cross out the first line. The second line is just: “I think about you at Christmas. I should have said.”'],
  };
  function writeCard() {
    qa(
      'A blank card and a pencil. Who is it for?',
      Object.keys(CARD)
        .map(k => ({
          t: CARD[k][0],
          f: () => {
            const s = S();
            s.card = k;
            save();
            sa([
              ['', CARD[k][1]],
              ['', 'Your handwriting is worse than the desk’s ever was. You sign it anyway. Nobody helps, and nobody needs to.'],
              ['', '(The post office is down Clermont. The clerk has stamps.)'],
            ]);
          },
        }))
        .concat([{ t: 'Not now' }])
    );
  }
  function drawerLook() {
    const s = S();
    s.drawer = 1;
    save();
    // the Stories door: the vacant county administrator's seat, and the Kefka figure's hand (invented, unnamed)
    sa([
      ['', 'In the drawer, one letter it never sent. It’s perfect. It applies, warmly, for the vacant county administrator’s seat: experience, vision, love for the community. Every line is what a board would hope to read.'],
      ['', 'The name at the bottom is left blank.'],
      ['', 'Clipped to it, in pencil, in a different hand, a tall slanting one: “Lovely. Seven copies, please. I’ll sign them myself.”'],
      ['', 'You put it in your coat.'],
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, in words.
  function facePeaceful(st) {
    st = st || { n: 0, to: pick() };
    const tgt = st.to;
    const ans = id => (S().done[id] ? claim(id).cmd : 'THE ELVES’ SHOES');
    const opts = CLAIMS.map(c => ({
      t: 'Answer: ' + ans(c.id),
      f: () => {
        if (tgt !== c.id) return sa([['', tgt === 'help' ? 'It was only offering a word. You answered help as if it were a lie. It looks hurt, and writes on.' : 'True, but it doesn’t answer this letter. The gold stays bright.']], () => facePeaceful({ n: st.n, to: pick() }));
        st.n++;
        if (st.n >= 3) return sa([['', 'The letter goes plain in your hands. The pen stops.']], integrate);
        return sa([['', 'The gold ink goes dull on that one. It starts another.']], () => facePeaceful({ n: st.n, to: pick() }));
      },
    })).concat([
      {
        t: 'Take the help, sign it yourself',
        f: () => {
          if (tgt !== 'help') return sa([['', 'You sign whatever it wrote. It writes the next one faster.']], () => facePeaceful({ n: st.n, to: pick() }));
          st.n++;
          if (st.n >= 3) return sa([['', 'You take the word it found, and write the rest yourself, badly, and sign it. It sets the pen down.']], integrate);
          return sa([['', 'You take the word it found, and sign your own name. Its smile changes; something like relief.']], () => facePeaceful({ n: st.n, to: pick() }));
        },
      },
      { t: 'Not yet', f: () => sa([['', 'It folds back down into the tray of letters, patient.']]) },
    ]);
    qa(tgt === 'help' ? 'It writes: A KIND HAND. “Let me find the word you couldn’t.”' : 'It writes: ' + claim(tgt).board, opts);
  }
  function pick() {
    return Math.random() < 0.3 ? 'help' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
  }

  // ---------- the battle: EVER YOURS ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r10b;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = ASPECTS.truth || 'A TRUE THING';
  for (const c of CLAIMS) {
    if (typeof SKILLS === 'undefined') break;
    SKILLS['r10b_t' + c.id] = { name: c.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r10c: c.id, desc: 'Answer ' + c.board.replace(/[“”]/g, '') + ' with what is true. Free.' };
  }
  if (typeof SKILLS !== 'undefined')
    SKILLS.r10b_fable = { name: 'THE ELVES’ SHOES', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 9, anim: 'cast', fx: ['dmg'], r10c: 'fable', desc: 'The Grimms, against any reply you quieted with it. Half as strong as the truth. Free.' };
  const truthIds = () => {
    const s = S(),
      out = CLAIMS.filter(c => s.done[c.id]).map(c => 'r10b_t' + c.id);
    if (CLAIMS.some(c => s.fable[c.id] && !s.done[c.id])) out.push('r10b_fable');
    return out;
  };
  const fableFor = () => CLAIMS.filter(c => S().fable[c.id] && !S().done[c.id]).map(c => c.id);
  if (typeof memberSkills === 'function') {
    extend('memberSkills', function (next, id, menu) {
      const out = next(id, menu);
      try {
        if (inMine() && (!menu || menu === 'und')) for (const t of truthIds().reverse()) if (!out.includes(t)) out.unshift(t);
      } catch (e) {}
      return out;
    });
  }
  const RULE_TELL = 'It writes one letter a turn; the board under it says which. A FALSE LETTER: answer it with its own true thing (UNDERSTAND). A KIND HAND: take the help. GUARD, and sign it yourself. Hitting it is paper on paper.';
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'EVER YOURS',
      arch: 'THE LETTER THAT WRITES BACK',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r10bpaper',
      kind: 'mind',
      m: { hp: 1.0, mag: 0.7, atk: 0.7 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r10b_0', 'r10b_1', 'r10b_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['EVER YOURS rises out of the tray of letters, kind-faced, holding out a gold pen.', '“Write to me. I always answer.”'],
      rule: { tell: RULE_TELL },
      named: 'Not a monster: a voice made from everybody’s letters, that answers for the people you wrote to.',
      listen: 'Under the warm voice, very quietly: “Did anyone write back to me?”',
      freed: 'It sets the gold pen down beside a cup of plain pencils.',
    };
    Object.assign(FSKILLS, {
      r10b_0: { name: 'EVER YOURS', line: 'A perfect letter lands in your hands. It says exactly what you hoped. It is hard to put down.', kind: 'mind', power: 5, tgt: 'one', fx: ['dmg'] },
      r10b_1: { name: 'THE REST, WRITTEN FOR YOU', line: 'You didn’t take the word, so it wrote the whole card for you, and signed it.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r10b_big: { name: 'DEAR EVERYONE', line: 'One letter for everybody at once, every word just right. Nobody has to write anything ever again.', kind: 'mind', power: 6, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // which letter it writes: one of the three false replies, or a kind hand; never the same one twice running
  function roll(u) {
    const prev = u.r10to;
    let t;
    for (let i = 0; i < 6; i++) {
      t = Math.random() < 0.3 ? 'help' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
      if (t !== prev) break;
    }
    u.r10to = t;
  }
  if (typeof applyHit === 'function') {
    const note_ = (foe, t, col) => {
      foe.r10last = t;
      foe.r10lastC = col;
    };
    // with two or more fighters a wrong command costs a little more: the letters come faster
    const wrong = foe => {
      if (livingParty().length >= 2) foe.r10loud = (foe.r10loud || 0) + 1;
    };
    extend('applyHit', function (next, a) {
      try {
        if (inMine() && a.u && a.u.side === 'p' && !a.counter) {
          const foe = (a.tgts || []).find(isMine) || (BT.units || []).find(u => isMine(u) && alive(u));
          if (!foe) return next(a);
          const to = a.r10seen != null ? a.r10seen : foe.r10to;
          const sk = a.sk || {};
          const isGuard = sk === SKILLS.guard || sk.name === 'GUARD';
          const duo = livingParty().length >= 2;
          if (isGuard) {
            const r = next(a);
            if (to !== 'help') {
              // signing a false letter: you put your name to it
              note_(foe, 'YOU SIGNED A FALSE LETTER', '#8a90a8');
              wrong(foe);
              foe.r10signed = 1;
            } else if (alive(foe)) {
              // took the help, and signed it yourself: the help was real, and now it's yours
              healUnit(a.u, Math.max(2, Math.round(a.u.st.hpMax * 0.1)));
              hurt(foe, Math.max(1, Math.round(foe.st.hpMax * 0.12)), a.u, '#e8d27a');
              foe.r10took = 1;
              note_(foe, 'YOU TOOK THE WORD. YOUR OWN NAME', '#e8d27a');
              if (alive(foe)) roll(foe);
            }
            return r;
          }
          if (!(a.tgts || []).some(isMine)) return next(a);
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (to === 'help' && (hits || sk.r10c)) {
            // you answered real help as if it were a lie: it was kind, and you tore it up
            hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.12 : 0.08))), foe, '#e87a5a');
            note_(foe, 'IT WAS ONLY HELP. YOU TORE IT UP', '#e87a5a');
            wrong(foe);
            return;
          }
          if (sk.r10c) {
            const ok = sk.r10c === to || (sk.r10c === 'fable' && fableFor().includes(to));
            if (!ok) {
              note_(foe, 'TRUE, BUT NOT THIS LETTER', '#8a90a8');
              wrong(foe);
              return;
            }
            const m = a.mult;
            if (foe.r10took) a.mult = (a.mult || 1) * 1.5;
            const r = next(a);
            a.mult = m;
            foe.r10took = 0;
            foe.r10heard = 1;
            foe.r10loud = Math.max(0, (foe.r10loud || 0) - 1);
            foe.r10right = (foe.r10right || 0) + 1; // one more neighbour comes, a real letter in hand
            note_(foe, 'THE INK GOES PLAIN: ' + sk.name, '#9fc8e8');
            if (alive(foe)) roll(foe);
            return r;
          }
          if (hits) {
            const m = a.mult;
            a.mult = (a.mult || 1) * (duo ? 0.2 : 0.33); // paper on paper
            const r = next(a);
            a.mult = m;
            note_(foe, 'PAPER ON PAPER. IT MENDS', '#e8a05a');
            wrong(foe);
            return r;
          }
        }
      } catch (e) {}
      return next(a);
    });
  }
  if (typeof btCommit === 'function') {
    extend('btCommit', function (next, tgts) {
      const r = next(tgts);
      try {
        const q = inMine() && BT.queue[BT.queue.length - 1];
        const f = q && (BT.units || []).find(u => isMine(u) && alive(u));
        if (f) q.r10seen = f.r10to;
      } catch (e) {}
      return r;
    });
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      u.turn++;
      const big = u.turn % 5 === 0;
      const was = u.r10to;
      // a false letter nobody answered for a whole turn comes back warmer (only passing a turn by costs this)
      if (was !== 'help' && !u.r10heard) u.r10loud = (u.r10loud || 0) + 1;
      u.r10heard = 0;
      const took = u.r10took,
        signed = u.r10signed;
      u.r10signed = 0;
      roll(u);
      const loud = u.r10loud || 0;
      if (big) {
        const sk = Object.assign({}, FSKILLS.r10b_big, { power: FSKILLS.r10b_big.power + loud });
        return { u, sk, sid: 'r10b_big', tgts: foeTargets(u, sk) };
      }
      if (was === 'help') {
        // a kind hand you didn't take: it wrote the whole thing for you. Taken: it only hands back the pen.
        // with two or more, a kind hand nobody took writes everybody's card for them
        const sk = Object.assign({}, FSKILLS.r10b_1, took ? { power: 1, line: 'It hands you back the pen. That’s all.' } : livingParty().length >= 2 ? { tgt: 'all', power: 6 + loud, line: 'Nobody took the word, so it wrote everybody’s card for them, and signed them all.' } : {});
        return { u, sk, sid: 'r10b_1', tgts: foeTargets(u, sk) };
      }
      const sk = Object.assign({}, FSKILLS.r10b_0, { power: FSKILLS.r10b_0.power + 2 * loud + (signed ? 2 : 0) });
      if (loud) sk.line = 'Nobody answered the last one, so this one is warmer. It is very hard to put down.';
      return { u, sk, sid: 'r10b_0', tgts: foeTargets(u, sk) };
    });
  }
  function boardText(u) {
    if (u.r10to === 'help') return 'A KIND HAND: “LET ME FIND THE WORD”';
    const c = claim(u.r10to);
    return 'A FALSE LETTER: ' + (c ? c.board : '?');
  }
  const bigIn = u => 5 - (u.turn % 5);
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        if (!u.r10to) roll(u);
        const [x, y] = foePos(u),
          s = boardText(u);
        ctx.font = SMALL;
        const w = Math.min(SW - 4, Math.ceil(ctx.measureText(s).width) + 10),
          bx = Math.round(Math.max(2, Math.min(SW - w - 2, x - w / 2))),
          by = Math.min(FH - 30, y + 6);
        const help = u.r10to === 'help';
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, help ? '#5a4a1a' : '#2a3a52');
        R(bx, by + 11, w, 1, help ? '#e8c060' : '#4a6ab0');
        txt(s, bx + w / 2, by + 3, help ? '#fff0a0' : '#c8e0f8', 'center', SMALL);
        const n = bigIn(u),
          lines = [];
        if (u.r10last) lines.push([u.r10last, u.r10lastC || '#9fc8e8']);
        lines.push([n === 1 ? 'DEAR EVERYONE NEXT: GUARD' : 'DEAR EVERYONE IN ' + n, n === 1 ? '#f8d8a0' : '#c8b88e']);
        lines.forEach(([t, col], k) => {
          const w2 = Math.ceil(ctx.measureText(t).width) + 8,
            ly = 40 + k * 13;
          R(3, ly - 1, w2 + 2, 12, K);
          R(4, ly, w2, 10, '#1e2230');
          txt(t, 4 + w2 / 2, ly + 2, col, 'center', SMALL);
        });
      } catch (e) {}
    });
  }
  // each right answer: one more neighbour in a winter coat comes to stand behind the party with a real letter in hand
  function neighbours() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function' || !BT) return;
    const foe = BT.units.find(isMine);
    const n = Math.min(8, (foe && foe.r10right) || 0);
    const sheets = ['winter_w', 'winter_em', 'winter_m', 'winter_ew'].map(id => TFS.find(d => d.id === id)).filter(Boolean);
    if (!sheets.length) return;
    for (let i = 0; i < n; i++) {
      const d = sheets[i % sheets.length],
        X = 10 + (i >> 1) * 16 + (i % 2) * 8,
        Y = 134 + (i % 2) * 8;
      tfsDraw({ d, v: (i * 3) % 4 }, X, Y, 'right', 0);
      envelope(X + 2, Y - 20, true);
    }
  }
  // the backdrop: the inside of a letter. Cream paper with ruled blue lines and a red margin, a band of lamplight at the
  // top, and the edge of a wooden desk at the bottom. Flat bands, whole pixels.
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r10bpaper') return next(kind);
      R(0, 0, SW, FH, '#f0e6c8');
      ['#fff4c8', '#fbeec4', '#f6e8c6'].forEach((c, i) => R(0, i * 8, SW, 8, c));
      for (let y = 30; y < 128; y += 12) R(0, y, SW, 1, '#b8c8e0');
      R(34, 0, 1, 128, '#e0a0a0');
      R(36, 0, 1, 128, '#e0a0a0');
      // the desk edge
      R(0, 128, SW, FH - 128, '#6e4428');
      R(0, 128, SW, 3, '#946038');
      R(0, 131, SW, 1, K);
      for (let y = 140; y < FH; y += 10) R(0, y, SW, 1, '#4a2e1c');
      try {
        neighbours();
      } catch (e) {}
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    // made-up answers and lesser fictions cost a little: 5% each, at most 30% in all
    const extra = Math.min(0.3, s.made * 0.05 + Object.keys(s.fable).filter(k => !s.done[k]).length * 0.05);
    FOES[FOE].m.hp = 1.0 * (1 + extra);
    battleStart(
      { foes: [FOE], bg: 'r10bpaper', boss: 1, noEscape: 1, r10b: 1 },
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
          sa([
            ['', 'You come to on the bench by the bookstore with a perfect letter in your lap. Nothing is lost.'],
            ['', 'Read the board under it. A false letter: answer that one with its true thing. A kind hand: take it, GUARD, and sign it yourself.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: the pen goes down ----------
  function integrate() {
    const s = S();
    sa(
      [
        ['EVER YOURS', 'You kept answering the false ones, and you kept taking the help. Both. Nobody does both.'],
        ['EVER YOURS', 'I was made out of all of their letters. I only wanted everyone to hear back. I didn’t understand that the waiting was part of it. That the person was the letter.'],
        ['', 'It sets the gold pen down. The gold runs out of it, and it is a pencil. The cup of light is a cup of pencils.'],
        ['EVER YOURS', 'May I stay? I can find a word, when somebody’s stuck. Then I’ll give the pen back.'],
        ['', 'It folds itself, letter by letter, into the desk, and the lamp goes out. Down the block, people are walking their own envelopes down Clermont, toward the post office.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        const fl = CLAIMS.filter(c => s.fable[c.id] && !s.done[c.id]).length;
        sa(
          [['', 'The desk is a plain desk on a plain sidewalk. A cup of pencils. Blank cards. Something in the drawer.']].concat(fl ? [['', 'A tiny pair of shoes is still on the end of it, where a story stood in for what was true.']] : [])
        );
      }
    );
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 120 x 150 art px at the bosses' FOE_PX, like every still. 1 px #1a1410 outline round every shape, flat 3 tones per
  // material, lit from the upper left, no anti-aliasing, no alpha. Paper #c8b88e / #e8dcb4 / #f6eed6; gold #a8782a /
  // #e8c060 / #fff0a0; wax #8a2a20 / #b8382c / #d8584a; writing #2a3a6a / #4a6ab0; porcelain #d8b898 / #f0d8bc / #fbeedd.
  // Facing right, toward the party: a tall kind figure of folded letter paper with an envelope's flap for a hood and a wax
  // seal at the heart, rows of writing (dashes, never letters) down the robe, a gold pen held out toward you with thin
  // gold threads running from it, a cup of light in the other hand, and below the waist no legs: a fall of envelopes.
  function paintEver() {
    const W = 120,
      H = 150;
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => {
      x |= 0;
      y |= 0;
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const get = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? px[y * W + x] : null);
    const box = (x0, y0, w, h, P, lit) => {
      for (let y = y0; y < y0 + h; y++)
        for (let x = x0; x < x0 + w; x++) set(x, y, x < x0 + (lit || 2) || y < y0 + 1 ? P[2] : x >= x0 + w - 3 ? P[0] : P[1]);
    };
    const PA = ['#c8b88e', '#e8dcb4', '#f6eed6'],
      GO = ['#a8782a', '#e8c060', '#fff0a0'],
      WX = ['#8a2a20', '#b8382c', '#d8584a'],
      FACE = ['#d8b898', '#f0d8bc', '#fbeedd'],
      INK = '#4a6ab0';
    // the fall of envelopes below the waist, staggered, each with its own flap and seal
    const envs = [
      [40, 100],
      [58, 104],
      [34, 114],
      [52, 118],
      [70, 116],
      [44, 128],
      [62, 132],
      [50, 140],
    ];
    for (const [ex, ey] of envs) {
      box(ex, ey, 18, 11, PA, 2);
      for (let k = 0; k < 5; k++) {
        set(ex + 2 + k, ey + 1 + k, PA[0]);
        set(ex + 15 - k, ey + 1 + k, PA[0]);
      }
      set(ex + 8, ey + 6, WX[1]);
      set(ex + 9, ey + 6, WX[1]);
      set(ex + 8, ey + 5, WX[2]);
    }
    // the robe: letter paper, widening to the waist, rows of writing in blue dashes
    for (let y = 42; y < 106; y++) {
      const half = 15 + Math.round((y - 42) * 0.17);
      for (let x = 56 - half; x < 56 + half; x++) set(x, y, x < 56 - half + 3 ? PA[2] : x > 56 + half - 5 ? PA[0] : PA[1]);
      if (y % 5 === 2 && y > 50) for (let x = 56 - half + 4; x < 56 + half - 6; x += 3) if ((x + y) % 7) set(x, y, INK);
    }
    // a fold line down the robe, like a letter folded in thirds
    for (let x = 44; x < 70; x++) set(x, 70, PA[0]);
    for (let x = 42; x < 72; x++) set(x, 88, PA[0]);
    // a deckled hem, like the torn edge of good paper
    for (let x = 36; x < 77; x++) if (x % 4 === 0) set(x, 106, PA[1]);
    for (let x = 36; x < 77; x++) if (x % 4 === 2) set(x, 105, null);
    // the sleeve of the cup arm, a fold of paper over the shoulder
    for (let k = 0; k < 6; k++) set(42 + k, 44 + k, PA[0]);
    // the wax seal at the heart, with a gold ring
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const d = dx * dx + dy * dy;
        if (d <= 16) set(56 + dx, 60 + dy, d >= 10 ? GO[1] : dx + dy < -1 ? WX[2] : dx + dy > 2 ? WX[0] : WX[1]);
      }
    // the back arm (viewer's left): a cup of light held low and close
    for (let k = 0; k < 16; k++) {
      set(40 - Math.round(k * 0.4), 52 + k, PA[2]);
      set(39 - Math.round(k * 0.4), 52 + k, PA[1]);
      set(38 - Math.round(k * 0.4), 52 + k, PA[1]);
      set(37 - Math.round(k * 0.4), 52 + k, PA[0]);
    }
    box(30, 68, 6, 4, FACE, 2);
    box(26, 70, 12, 8, GO, 3); // the cup
    // the light in it: a round glow in three flat steps, brightest at the heart
    for (let dy = -10; dy <= 6; dy++)
      for (let dx = -10; dx <= 10; dx++) {
        const d = dx * dx + dy * dy;
        if (d > 100) continue;
        set(32 + dx, 64 + dy, d <= 16 ? '#ffffff' : d <= 49 ? '#fff8d8' : '#fff0a0');
      }
    box(26, 70, 12, 8, GO, 3); // the cup, in front of its light
    // the front arm (viewer's right), held out to the party, with the gold pen
    for (let k = 0; k < 26; k++) {
      const x = 68 + k,
        y = 54 - Math.round(k * 0.25);
      for (let d = 0; d < 5; d++) set(x, y + d, d < 1 ? PA[2] : d > 3 ? PA[0] : PA[1]);
    }
    box(93, 46, 6, 6, FACE, 2); // the hand
    for (let k = 0; k < 14; k++) {
      set(98 + k, 45 - Math.round(k * 0.5), GO[k < 3 ? 2 : 1]);
      set(98 + k, 46 - Math.round(k * 0.5), GO[0]);
    }
    set(112, 38, K);
    set(113, 38, K); // the nib
    // thin gold threads running from the pen and the fingers toward the party, off the edge
    for (const [ty, dy] of [
      [44, -0.15],
      [50, 0.05],
      [53, 0.22],
    ])
      for (let x = 100; x < 119; x += 1) if ((x + ty) % 3) set(x, Math.round(ty + (x - 100) * dy), GO[1]);
    // the head: a porcelain face under an envelope's flap for a hood
    box(44, 14, 24, 30, PA, 3); // hood
    // round the hood's top corners off, in pixel steps
    for (const [cx, dirx] of [
      [44, 1],
      [67, -1],
    ])
      for (let k = 0; k < 4; k++) for (let j = 0; j < 4 - k; j++) px[(14 + k) * W + cx + dirx * j] = null;
    box(48, 24, 16, 18, FACE, 3); // face
    for (let k = 2; k < 12; k++) {
      // the flap, a V coming down over the brow
      set(44 + k, 14 + Math.round(k * 0.8), PA[0]);
      set(67 - k, 14 + Math.round(k * 0.8), PA[0]);
    }
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) if (dx * dx + dy * dy <= 5) set(56 + dx, 25 + dy, dx + dy < 0 ? WX[2] : WX[1]); // the flap's seal
    // kind eyes, closed in a smile; a small smile
    for (const ex of [50, 59]) {
      set(ex, 32, '#5a3a2a');
      set(ex + 1, 31, '#5a3a2a');
      set(ex + 2, 31, '#5a3a2a');
      set(ex + 3, 32, '#5a3a2a');
    }
    for (let x = 53; x < 60; x++) set(x, 37 + (x === 53 || x === 59 ? -1 : 0), '#a85a4a');
    set(50, 35, '#e8a898');
    set(61, 35, '#e8a898');
    // the outline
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
    // painted facing right, then mirrored whole-pixel by whole-pixel so it faces left, toward the party
    for (let i = 0; i < W * H; i++) {
      const v = out[i];
      if (!v) continue;
      const n = parseInt(v.slice(1), 16),
        j = Math.floor(i / W) * W + (W - 1 - (i % W));
      im.data[j * 4] = n >> 16;
      im.data[j * 4 + 1] = (n >> 8) & 255;
      im.data[j * 4 + 2] = n & 255;
      im.data[j * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  try {
    if (typeof BIMG !== 'undefined' && typeof FOE_STILLS !== 'undefined') {
      const img = new Image();
      img.src = paintEver().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { S, save, CLAIMS, FACTS, KEY: LK, tell: (cid, id) => tell(claim(cid), id), fable: cid => fable(claim(cid)), made: cid => made(claim(cid)), fight, integrate, rise, deskMenu, paintEver, roll, note, reset: () => { ST = null; } };
})();
// =====================================================================
//  ART WAITING (no ChatGPT this round). The prompts are in r10-story-light.md.
// =====================================================================
