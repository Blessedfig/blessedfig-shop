'use strict';
// =====================================================================
//  DRAFT r5-story-shadow · "The Clean Copy" · Story Weaver Shadow (game bots, round 5, Stories, Dec 13, 2026)
//  Assignment (Christian's queue item 1): "The Techno-Puritan families arrive in Antigo", the Stories side: how their faith
//  meets Daimon and the drift. Drift stage 2, the uncanny.
//
//  EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE (marked "STAND-IN" where it starts).
//  The House, its people, the critics and the foe's name are working titles. The Collinses never appear, are never named
//  and are never imitated: the House is invented, and nobody in it is modelled on anyone.
//
//  WHAT IT IS: an invented House of Techno-Puritan families (THE ANCHOR HOUSE, working title: four families, here since the
//  fall) keeps its hall and summer-school room in a plain storefront on the Fig Tree's own block (836 Fifth Avenue, which the
//  game shows unnamed). In the hall is their Index, where each family records what it believes, what it practises and what
//  came of it, and where the children add their own results. Their assistant (an AI on a desk) drafts entries overnight;
//  the family reviews them against the world. That is their rule, in their own terms.
//  THE WRONGNESS (stage 2, seen from the street): a strip of fan-fold printer paper curls out under the hall's door and runs
//  along the sidewalk all the way to the Fig Tree's door. The House's hanging sign is a plain painted anchor; its shadow on the
//  snow is coiled, crowned, like a serpent, and moves when the board doesn't. At night the window glows screen-blue and a
//  printer chatters with nobody at it. Neighbours on the block mention it. Inside, paper is everywhere: the printer isn't
//  plugged in, and the newest Index page has come out of it in every family member's handwriting at once, the six-year-old's
//  included. It is headed RESULTS, and nothing on it was ever tested. It is the page they would write if nobody checked:
//  the book that only says yes (Daimon), come in through the one medium they trust most, while they watch the door for
//  mysticism. They call counterfeit spiritual power the Basilisk; the father says there is nothing spiritual about a printer.
//  He is right, and that is the trouble: it isn't a ghost, it just agrees with them.
//  THE NEW UNDO (not number wheels): SET A CARD BESIDE IT. The page is drawn as a ledger with four lines in many hands. The
//  player carries facts as cards and sets one beside the line it answers, like evidence. The right card makes the daughter
//  strike the line and write the true result beside it in pencil. A true card set beside the WRONG line is not refused: the
//  page says "YES, AND..." and bends it (a confident fabrication), and the margin fills with scrawl. Discernment, not
//  distrust: a true fact in the wrong place can still be made to lie.
//   The three town facts are NOT in the hall. They are where the public game already keeps them: the historical society's
//   museum (404 Superior St), "Look something up" with the volunteer (Dessureau's 1922 History): the first train, the first
//   school, and the street names (Virginia). The daughter points at the museum, never at the facts. (The school lessons'
//   Deleglise survey and any other in-game telling of the same facts also count.)
//   The fourth line, WE CAME TO SAVE IT, no town fact can strike (try one: "YES. AND THAT PROVES THEY NEEDED US."). The only
//   card that answers it is the House's own teaching, from the mother, that the inner voice which feels like guidance is
//   mostly your own wanting. Outside criticism hardens him; his own words open him (people talk themselves into change).
//   He cannot strike it, because he does not know it is false. He writes HYPOTHESIS. UNTESTED. above it, and: TEST: STAY.
//   The wish is kept, labelled honestly. That is the integration.
//  THE FOE (THE STORY only): the page's ink stands up off the paper. THE CLEAN COPY (working title), "the entry nobody
//  tested": a figure of fan-fold paper with a blank mirror-page for a face, threads from its fingers. Rule: it finishes your
//  sentences (the game's existing 'adapt' rule): the same command twice in a row, it saw coming, so a one-note player
//  struggles and a varied one wins. Weak to QUESTION, LISTEN and NAME IT, resists FORCE; the right book is HISTORY. Level 2
//  boss, HP x0.8, MAG x0.85: a lone LV1 hero mixing QUESTION / LISTEN / NAME IT won in 6-7 turns with 22-37 of 51 HP left
//  (4 of 4 test runs); STRIKE alone and QUESTION alone both lost (2 of 2 each). Losing costs nothing: you come to at the
//  long table, and the father offers the fight again.
//  INTEGRATED, NOT DESTROYED: it asks to be kept in the drafts tray. "Read me before you sign me." The assistant stays on the
//  desk (they are pro-AI, and the game doesn't take that from them); the rule they already had comes back: a person checks
//  it against the world. In EXPLORE TOWN (no battles) the same scene plays without the fight.
//  THE CRITICS GET EQUAL LINES, AND EVERYBODY DOES SOMETHING (actions over words): five neighbours are in the hall this
//  week, each doing a thing and each saying their piece, and a House member answers each in the House's own terms. A
//  Catholic neighbour brings kolaches and minds the missing crucifix; a Lutheran farmer from the Flats carries in benches and
//  says grace isn't a result; a retired science teacher helps the daughter set seed trays and asks who reviewed last week's
//  pages (the question that leads to the possession); an evangelical neighbour shovels their walk every morning and says
//  they kept the letter and threw out the Red Sea; a progressive mom stands at the summer-school sign-up with her pen
//  uncapped and asks about membership standards and the big-family plan. After the page is corrected they all act
//  differently, and so does the House: fish fry on Friday, the Flats in spring, the shovel, the lab notebook, the sign-up.
//  Not everything resolves: the mom keeps asking about membership. The House says: keep asking. The game takes no side.
//  DAIMON / THE KEFKA FIGURE (hinted, never stated): the page's last line is a signature line already signed, in every hand
//  at once, with the player's own name (the ready-made self). Leaving the freed hall once: one last sheet on the sidewalk, a
//  plain invitation to the House's Neighbors' Feast, and under it, in a big looping hand none of them write in, "I'll bring
//  the entertainment." (the Kefka figure, working title, means to use them; he always warns first). That is the door for the
//  World side's feast. Once freed, the strip, the shadow, the glow and the paper are gone for good.
//  A THREAD TO REAL ANTIGO: the museum and its volunteer; the 1878 survey by a father and his daughter, which the House's
//  own father and daughter recognise; the 1881 lemonade feast for strangers off the first train, which is their Neighbors'
//  Feast a century early; the 1879 log school, which is their summer school a century early. Antigo silt loam on the Flats.
//
//  HOW TO REACH IT: load /unwritten/?draft=r5-story-shadow, NEW GAME, then
//    EXPLORE TOWN: you start at the Fig Tree's door. A strip of printer paper lies along the sidewalk; follow it LEFT (west)
//      about 30 steps, the length of the block, to the plain storefront with the anchor sign (836 Fifth). Walk in.
//    THE STORY: leave your room; you come out on Fifth Avenue east of the Fig Tree. Walk west past the Fig Tree's door, where
//      the paper strip begins, and follow it the length of the block.
//  Inside: talk to everyone (the mother gives you the fourth card in her first talk). The facts: the museum, 404 Superior St
//  (from the Fig Tree: east on Fifth to Superior Street, then south down Superior about 70 steps to the museum's door on
//  its east side; M for the map). Inside, find the VOLUNTEER: "Look something up" > The first train, The first school, and Where a street
//  got its name > Virginia. Back at the hall, talk to the father at the lectern (or read the lectern) > "Read the page with
//  him", pick a line, set a card beside it.
//
//  RULES KEPT: draft state lives in the save under one key, G['draft:r5-story-shadow'] (the public game ignores it; a public
//  save has no key and the draft starts it fresh). Nothing else in G is changed except what the game's own reward and battle
//  calls do. No real clock drives anything; the drift here is the story beat itself, undone for good. No real church is
//  touched (the Catholic neighbour's parish is unnamed); no private home; no business is a villain; private owners are never
//  named (the storefront's owner is not shown; the name box says THE ANCHOR HOUSE). No camera, microphone, location or
//  notifications. Nothing romantic anywhere. No quotes after 1930: the House's beliefs are told in the game's own words
//  (paraphrased from claude/techno-puritans-in-antigo.md), never quoted from their texts. No new image files: the sign, its
//  shadow, the paper, the lectern, the printer, the seed trays, the foe still and the battle backdrop are drawn in code in
//  the game's palette with the #1a1410 outline, and there is no text in the art.
//
//  FACTS (all from the game's own sourced text or the project docs):
//   - Oct. 12, 1878: F. A. Deleglise began the first survey of the village "with the single assistance of his daughter,
//     Virginia"; the street list adds that Virginia helped her father survey the village in 1878. (Dessureau, History of
//     Langlade County, 1922, p. 99; public domain; already in the game, js/core/museum.js MUS_PAGES and MUS_STREETS.)
//   - Aug. 15, 1881: the first train; "a great barrel of lemonade was provided by the womenfolk and the feasting on
//     sandwiches and the rejoicing and merriment of the pioneers centered about the large barrel." (Dessureau p. 26; museum.js.)
//   - 1879: the first school, built of logs by a young man named Joseph Krause, at Third Avenue and Superior; two half
//     windows, seats of basswood "split in twain". (Dessureau p. 38; museum.js musLookUp.)
//   - Antigo silt loam, the state soil, on the Antigo Flats (claude/story-checklist.md, cultural and physical geography).
//   - The faith, in the game's own words, from claude/techno-puritans-in-antigo.md: the Index (beliefs, practices, results;
//     children add their own results rather than inherit); Scripture read literally, in its original languages, as real
//     material processes, not supernatural events; mystic and counterfeit spiritual power called the Basilisk; feelings in
//     faith unreliable, the inner voice mostly your own wishes; music and dance may celebrate but are not used to manufacture
//     closeness; technology embraced (paraphrase of their line that technology is magic someone else understands); the
//     cross and crucifix avoided as possible idols, the fish, dove and anchor used instead; work ethic and grit over talent;
//     family and descendants first; membership exclusive and by standards, the Index open to anyone who serves its goals;
//     the Neighbors' Feast; the long black wool coat and white linen collar (researched dress style, not doctrine).
//   - INVENTED: the Anchor House, its four families, Ezra, Hannah, Wren and Abel, the five neighbours, the page and every
//     line, the foe, the printer, the invitation. The storefront is real; that it is empty in the real Antigo is NOT claimed
//     (the game simply shows it unnamed).
//  OPEN QUESTIONS (for Christian): Is 836 Fifth the right front (the hall is one constant, HALL_ADDR, so any unnamed front or
//  a farm on the edge of town works)? Should the House's AI be a named character, or stay a desk and a screen? Is "the
//  inner voice is mostly your own wanting" the right key, given the game's whole inner world is Jungian (it is meant to cut
//  both ways)? Should the invitation lead to the World side's Neighbors' Feast as a stage-3 beat the Kefka figure crashes?
//  How should the House's adherents read the "every hand at once" image: would they recognise their own review rule as the
//  thing that saves them? (That is the intent.)
//  ART WAITING: one ChatGPT prompt at the bottom of this file.
// =====================================================================
const DRAFT_R5SS = (() => {
  const GK = 'draft:r5-story-shadow'; // the draft's one key inside the save
  const HALL_ADDR = '836 5TH AVE'; // the hall: an unnamed storefront on the Fig Tree's block (one constant; see OPEN QUESTIONS)
  const HB = typeof BLD !== 'undefined' ? BLD.find(b => b.addr === HALL_ADDR && b.type === 'store') : null;
  if (!HB || typeof extend !== 'function' || typeof ROOM_HOOK === 'undefined') return null;
  const FIGB = typeof TOWN !== 'undefined' ? BLD[TOWN.fig] : null;
  const DOOR = typeof outsideDoorM === 'function' ? outsideDoorM(HB) : [719, 955];
  const FDOOR = FIGB && typeof outsideDoorM === 'function' ? outsideDoorM(FIGB) : [750, 955];
  const HX = DOOR[0] + 0.5,
    HFRONT = HB.pyMax;
  const K = '#1a1410'; // the outline
  const LECT = 'ǁ', // the Index on its lectern (tile tokens used only in this hall)
    PRN = '¤', // the printer
    SEED = 'ʬ', // the seed trays
    BOARD = 'ʭ', // the summer-school sign-up board
    COATS = 'ʮ'; // a rack of long black wool coats
  // ---------- saved state: one key in the save; a public save has none and starts fresh ----------
  const blank = () => ({ met: 0, cards: {}, struck: [0, 0, 0, 0], wrong: 0, extra: 0, hyp: 0, won: 0, lost: 0, solved: 0, porch: 0, talks: {} });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return s;
  }
  const save = () => typeof saveGame === 'function' && saveGame();
  const solved = () => !!S().solved;
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const inHall = () => typeof G !== 'undefined' && G && G.inside && mode === 'inside' && G.inside.f === 'room' + HB.id;
  const kidName = () => (G && G.kid && G.kid.name) || 'You';
  // the player speaks only as THE STORY's own gamer. In EXPLORE TOWN (the Robin) the player never has a line: the cards speak.
  const ownKid = () => rpg() && G && G.kid && G.kid.g !== 'robin';
  const me = (line, alt) => (ownKid() ? [kidName(), line] : ['', alt]);
  // ---------- what's on screen this session (not saved) ----------
  const V = { chat: 0, idx: null, anim: [0, 0, 0, 0], room: null, flare: 0 };

  // ---------- the page: what the printer wrote, and what answers it ----------
  // STAND-IN (Christian rewrites): the page's four lines, the cards, the results in pencil
  const LINES = [
    'WE ARE THE FIRST TO CHOOSE THIS PLACE ON PURPOSE. NOBODY EVER PLANNED IT.',
    'NO ONE HERE WILL SIT AT A STRANGER’S TABLE. WE WILL FEAST ALONE.',
    'THIS TOWN NEVER BUILT A SCHOOL WORTH THE NAME. OURS WILL BE THE FIRST.',
    'WE CAME TO SAVE IT.',
  ];
  const RESULTS = [
    'RESULT: laid out on purpose, Oct. 12, 1878, by a father and his daughter.',
    'RESULT: Aug. 15, 1881. A barrel of lemonade, and everybody fed.',
    'RESULT: 1879, a log school. Basswood seats split in two.',
    'HYPOTHESIS. UNTESTED.  TEST: STAY.',
  ];
  const CARD_IDS = ['deleg', 'train', 'school', 'voice'];
  const CARDS = {
    deleg: {
      t: '1878 SURVEY',
      s: 'Oct. 12, 1878: F. A. Deleglise began surveying the village, with only his daughter Virginia to help. (1922 History, p. 99)',
    },
    train: {
      t: '1881 TRAIN',
      s: 'Aug. 15, 1881: the first train. The women set out a great barrel of lemonade, and the whole town feasted around it. (1922 History, p. 26)',
    },
    school: {
      t: '1879 SCHOOL',
      s: '1879: the first school, built of logs by a young man named Joseph Krause. Seats of basswood split in two. (1922 History, p. 38)',
    },
    voice: {
      t: 'THEIR WORDS',
      s: 'Hannah’s teaching: the inner voice that feels like guidance is mostly your own wanting.',
    },
  };
  const have = id => !!S().cards[id];
  const struckN = () => S().struck.slice(0, 3).filter(Boolean).length;

  // ---------- sound: a printer with nobody at it ----------
  function chatter(v) {
    if (typeof tone !== 'function') return;
    for (let i = 0; i < 7; i++) tone(1400 + ((i * 337) % 500), 0.018, 'square', v, i * 0.045);
    tone(220, 0.08, 'triangle', v * 0.8, 0.34);
  }
  function settle() {
    if (typeof tone !== 'function') return;
    // the room going quiet: a plain falling figure that comes to rest on an open fifth
    [523.3, 440, 392, 329.6, 293.7, 196, 293.7].forEach((f, i) => tone(f, 0.7, 'triangle', 0.02, i * 0.22));
  }

  // ---------- drawing helpers ----------
  const F = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function ptxt(s, x, y, c, f, al) {
    // text on paper: no drop shadow
    ctx.font = f || SMALL;
    ctx.textAlign = al || 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = c;
    ctx.fillText(s, Math.round(x), Math.round(y));
  }
  // a piece of fan-fold printer paper lying on the snow: bright white with pale green bars (the old green-bar kind, so it
  // never reads as snow), a band of tractor holes down each edge, and a fold line between sheets (rules only, never letters)
  function drawStrip(p) {
    const x = Math.round(p.x * T - (p.w || 30) / 2),
      y = Math.round(p.y * T) + (p.t || 0),
      w = p.w || 30,
      h = 12;
    F('rgba(0,0,0,.28)', x + 1, y + h, w, 2); // its shadow on the snow
    F(K, x - 1, y - 1, w + 2, h + 2);
    F('#ffffff', x, y, w, h);
    F('#cfe8c8', x + 4, y + 3, w - 8, 2); // the green bars
    F('#cfe8c8', x + 4, y + 7, w - 8, 2);
    F('#6a8a9a', x + 7, y + 4, 9, 1); // printed rules on the bars
    F('#6a8a9a', x + 7, y + 8, 12, 1);
    for (let i = 1; i < w - 1; i += 4) {
      F('#5a5a6a', x + i, y + 1, 2, 1); // the tractor holes, both edges
      F('#5a5a6a', x + i, y + h - 2, 2, 1);
    }
    if (p.fold) F('#8a8a9a', x, y, 1, h); // the fold between sheets
    if (p.loose) F('#e8e4d8', x + w - 5, y, 5, 3); // a lifted corner
    if (typeof SKY !== 'undefined' && SKY.d > 0.5) F('rgba(170,210,255,.25)', x, y, w, h);
  }
  // the House's hanging sign: a painted anchor on a plain board, on an iron bracket over the door
  function drawSign(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 58;
    F(K, x - 2, y - 8, 22, 3); // the bracket
    F('#3a3434', x - 1, y - 7, 20, 1);
    F(K, x + 3, y - 6, 1, 6);
    F(K, x + 14, y - 6, 1, 6);
    F(K, x - 1, y - 1, 21, 22); // the board
    F('#e8e0cc', x, y, 19, 20);
    F('#d0c6ae', x, y + 17, 19, 3);
    F('#f6f0e0', x, y, 19, 2);
    // the anchor, in black paint
    F(K, x + 8, y + 3, 3, 3);
    F('#e8e0cc', x + 9, y + 4, 1, 1);
    F(K, x + 9, y + 6, 1, 10);
    F(K, x + 6, y + 8, 7, 1);
    F(K, x + 4, y + 13, 1, 2);
    F(K, x + 14, y + 13, 1, 2);
    F(K, x + 5, y + 15, 2, 1);
    F(K, x + 12, y + 15, 2, 1);
    F(K, x + 7, y + 16, 5, 1);
  }
  // the sign's shadow on the snow: coiled, with something like a crown, and it shifts when the board doesn't.
  // Drawn small and blitted at 2x so its edge is pixel-stepped like everything else.
  let SHC = null;
  function shadowCanvas(t) {
    if (!SHC) {
      SHC = document.createElement('canvas');
      SHC.width = 60;
      SHC.height = 26;
    }
    const c = SHC.getContext('2d');
    c.clearRect(0, 0, 60, 26);
    c.fillStyle = '#140c18';
    // the coil: a thick body in an S along the snow, tapering to the tail at the right
    for (let i = 0; i <= 46; i++) {
      const a = i / 46,
        px = 10 + a * 46,
        py = 15 + Math.sin(a * 7.5 + t) * 5,
        r = Math.max(1, Math.round(3.4 * (1 - a * 0.75)));
      c.fillRect(Math.round(px), Math.round(py - r), 2, r * 2);
    }
    // the head, raised at the left, and its crown of three points
    const hy = 10 + Math.round(Math.sin(t) * 1);
    c.fillRect(2, hy, 10, 7);
    c.fillRect(0, hy + 2, 3, 3);
    c.fillRect(3, hy - 4, 2, 4);
    c.fillRect(6, hy - 5, 2, 5);
    c.fillRect(9, hy - 4, 2, 4);
    c.clearRect(5, hy + 2, 2, 2); // the eye, a gap of snow
    return SHC;
  }
  function drawShadow(p) {
    const night = typeof SKY !== 'undefined' && SKY.d > 0.5;
    const cv = shadowCanvas(frame / 70);
    ctx.save();
    ctx.globalAlpha = night ? 0.72 : 0.6;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cv, Math.round(p.x * T) - 30, Math.round(p.y * T) - 8, 60, 26);
    ctx.restore();
  }
  function drawSignShadowSolved(p) {
    // after: the anchor's shadow is only an anchor
    ctx.save();
    ctx.globalAlpha = 0.2;
    const x = Math.round(p.x * T) - 2,
      y = Math.round(p.y * T) + 4;
    F('#000', x, y, 2, 18);
    F('#000', x - 5, y + 4, 12, 2);
    F('#000', x - 8, y + 14, 3, 4);
    F('#000', x + 7, y + 14, 3, 4);
    F('#000', x - 5, y + 18, 12, 2);
    ctx.restore();
  }

  // ---------- the street: what is on it while the page is unchecked ----------
  // the strip: out under the hall's door, east along the sidewalk, to the Fig Tree's door
  const SIDEY = HFRONT + 1, // the walking row in front (for looking)
    PAVE = HFRONT + 0.2; // where the sidewalk is drawn, under the shop fronts
  const STRIP = [];
  for (let x = HX + 0.3, i = 0; x < FDOOR[0] - 0.3; x += 1.0, i++)
    STRIP.push({ x, y: PAVE + Math.sin(i * 0.7) * 0.1, w: 33, t: Math.round(Math.sin(i * 1.7) * 1.4), fold: 1 });
  // the extra sheets: each wrong "YES, AND" prints one more onto the sidewalk by the hall (saved: S().extra; gone once solved)
  const EXTRA = [];
  for (let i = 0; i < 10; i++)
    EXTRA.push({ x: HX + 1.6 + i * 1.7 + (i % 2) * 0.4, y: PAVE - 0.28 + (i % 3) * 0.12, w: 26, t: (i % 2) * 2 - 1, loose: 1 });
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside()) return v;
    const vx0 = camX - 3,
      vx1 = camX + SW / T + 3,
      vy0 = camY - 2,
      vy1 = camY + SH / T + 6,
      on = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
    if (vx1 < HX - 6 || vx0 > FDOOR[0] + 4 || vy1 < HFRONT - 4 || vy0 > HFRONT + 6) return v;
    const add = [];
    if (on(HX, HFRONT)) add.push({ k: 'r4Sign', x: HX - 1.95, y: HFRONT + 0.02 });
    if (!solved()) {
      for (const p of STRIP) if (on(p.x, p.y)) add.push(Object.assign({ k: 'r4Strip' }, p));
      for (const p of EXTRA.slice(0, Math.min(EXTRA.length, S().extra || 0))) if (on(p.x, p.y)) add.push(Object.assign({ k: 'r4Strip' }, p));
      if (on(HX, HFRONT)) add.push({ k: 'r4Coil', x: HX - 1.6, y: PAVE + 0.1 });
    } else if (on(HX, HFRONT)) add.push({ k: 'r4Anchor', x: HX - 1.6, y: PAVE - 0.3 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    switch (p.k) {
      case 'r4Strip':
        return drawStrip(p);
      case 'r4Sign':
        return drawSign(p);
      case 'r4Coil':
        return drawShadow(p);
      case 'r4Anchor':
        return drawSignShadowSolved(p);
    }
    return next(p);
  });
  const near = r => Math.abs(G.x - HX) < r && Math.abs(G.y - HFRONT) < r;
  // at night the hall's window glows screen-blue (stage 2: the uncanny). Never after the page is checked.
  extend('drawNight', function (next, ...a) {
    const r = next(...a);
    if (!outside() || solved() || typeof SKY === 'undefined' || !(SKY.d > 0.2) || !near(18)) return r;
    if (typeof glowImg !== 'function') return r;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sc = ctx.canvas.width / SW;
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.2) / 0.4) * (0.55 + 0.15 * Math.sin(frame / 7) * Math.sin(frame / 19));
    for (const dx of [-1.6, 1.4]) {
      const sx = (HX + dx - camX) * T,
        sy = (HFRONT - 0.7 - camY) * T;
      ctx.drawImage(glowImg(22, 'rgba(120,170,255,A)'), sx - 22, sy - 22);
    }
    ctx.restore();
    return r;
  });
  // the place banner: the neighbouring business's "NEW PLACE" circle (mapplus.js) reaches over the hall's door. Standing at the
  // hall, show only a plain label, and leave that business's own banner (and its first-visit mark) for its own door.
  if (typeof mapplusTick === 'function') {
    const LABEL = 'THE ANCHOR HOUSE';
    extend('mapplusTick', function (next, ...a) {
      const atHall = typeof G !== 'undefined' && G && !G.inside && Math.abs(G.x + 0.5 - HX) <= 2 && G.y >= HFRONT - 2 && G.y <= HFRONT + 2;
      const before = typeof G !== 'undefined' && G && G.visited ? Object.assign({}, G.visited) : null;
      const b0 = typeof BANNER !== 'undefined' ? BANNER : null;
      const r = next(...a);
      try {
        if (atHall && BANNER && BANNER.big && BANNER.t !== LABEL) {
          if (BANNER !== b0) {
            // the circle fired here: undo its first-visit mark, so the business still gets its NEW PLACE at its own door
            if (before && !before[BANNER.t]) delete G.visited[BANNER.t];
            LAST_PLACE = '';
          }
          BANNER = b0 && b0.t === LABEL ? b0 : { t: LABEL, f: 0 };
        } else if (!atHall && BANNER && BANNER.t === LABEL) {
          // stepping away from the hall: drop the label, and let the place circle speak again at the next door
          BANNER = null;
          LAST_PLACE = '';
        }
      } catch (e) {}
      return r;
    });
  }
  // the walk: the printer's chatter at night, near the hall
  extendMethod(MODES.walk, 'update', function (next) {
    if (typeof G !== 'undefined' && G && !G.inside && !solved()) {
      V.chat++;
      if (V.chat >= 220) {
        V.chat = 0;
        if (typeof SKY !== 'undefined' && SKY.d > 0.4 && !DLG) {
          const far = Math.max(Math.abs(G.x - HX), Math.abs(G.y - HFRONT) * 1.2);
          if (far < 14) chatter(0.012 * Math.max(0.2, 1 - far / 14));
        }
      }
    }
    return next.call(this);
  });
  // the name box: facing the hall, it says THE ANCHOR HOUSE (never an owner)
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return;
    try {
      const b = !DLG && bldgAtM(...facing());
      if (b === HB) {
        const s = 'THE ANCHOR HOUSE';
        ctx.font = SMALL;
        const w = Math.max(ctx.measureText(s).width, ctx.measureText(b.addr || '').width) + 10;
        R(3, 3, w + 2, 16, '#000');
        win(4, 4, w, 14);
        txt(s, 9, 8, '#fff', 'left', SMALL);
      }
    } catch (e) {}
  });
  // looking at the strip, the sign, the shadow
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    if (typeof doorEnter === 'function' && doorEnter(x, y)) return next(x, y); // a door is always a door
    const cx = x + 0.5,
      cy = y + 0.5;
    if (!solved() && cy > HFRONT && Math.abs(cy - SIDEY) < 0.9 && cx > HX - 0.5 && cx < FDOOR[0] - 0.5 && !(typeof npcAt === 'function' && npcAt(x, y))) {
      const i = Math.abs(Math.floor(cx * 7)) % 4;
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'A strip of printer paper, the old fan-fold kind with holes down both edges. It runs along the sidewalk as far as you can see.'],
        ['', 'One sentence is written down it, in a dozen handwritings at once:'],
        ['', '“' + LINES[i] + '”'],
      ]);
    }
    if (Math.abs(cx - (HX - 1.6)) < 1.3 && Math.abs(cy - (HFRONT + 0.6)) < 1.2 && !(typeof npcAt === 'function' && npcAt(x, y))) {
      // STAND-IN (Christian rewrites)
      return say(
        solved()
          ? [['', 'A painted anchor on a hanging board. Its shadow on the snow is an anchor.']]
          : [
              ['', 'A painted anchor on a hanging board, no words on it.'],
              ['', 'Its shadow on the snow is coiled, with something like a crown on it. It shifts a little when the board doesn’t.'],
            ]
      );
    }
    return next(x, y);
  });
  // neighbours on the block notice (about one in three, until it is checked)
  // STAND-IN (Christian rewrites)
  const NOTICE = [
    'Those new families on Fifth? Their printer runs all night. You can hear it from the sidewalk.',
    'There’s paper all down the block. Same sentence on every piece, in different handwriting. Gave me the creeps.',
    'The new folks in the hall shovel before anybody. I’ll give them that.',
    'My kid says they let a computer write their holy book. I told her that’s not how it works. ...I don’t actually know how it works.',
  ];
  extend('npcTalk', function (next, n) {
    if (n && n.tf && !solved() && typeof G !== 'undefined' && G && !G.inside && (n.seed || 0) % 3 === 1) {
      if (n.x > HX - 12 && n.x < FDOOR[0] + 6 && n.y > HFRONT - 6 && n.y < HFRONT + 8) {
        const who = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
        return say([[who || '', NOTICE[(n.seed >> 2) % NOTICE.length]]]);
      }
    }
    return next(n);
  });

  // ---------- the people (invented, generic looks) ----------
  if (typeof FOLKS !== 'undefined')
    Object.assign(FOLKS, {
      // the House: plain, dark, a white collar on the father (the researched dress style; not doctrine)
      r4_ezra: { skin: '#e8b890', hair: '#4a3424', shirt: '#1e1a1e', shirt2: '#f2eee2', pants: '#24222a', shoes: '#1e1a1a', coat: 1, look: { age: 'adult', hs: 'short', beard: 2 } },
      r4_hannah: { skin: '#e8c0a0', hair: '#6a4a2a', shirt: '#2a2a34', shirt2: '#f0ece0', pants: '#2a2a34', shoes: '#2a2224', dress: 1, look: { age: 'adult', hs: 'bun' } },
      r4_wren: { skin: '#e8c0a0', hair: '#8a5a2a', shirt: '#3a3a48', shirt2: '#f0ece0', pants: '#2a2a34', shoes: '#2a2224', sc: 0.92, look: { hs: 'ponytail' } },
      r4_abel: { skin: '#ecc8a8', hair: '#a87a3a', shirt: '#4a4a5a', shirt2: '#4a4a5a', pants: '#2a2a34', shoes: '#2a2224', sc: 0.78, look: { hs: 'messy' } },
      // the neighbours
      r4_kolache: { skin: '#f0c8a8', hair: '#d8d4cc', shirt: '#8a3a4a', shirt2: '#7a2a3a', pants: '#3a3a4a', shoes: '#3a2a24', glasses: 1, look: { age: 'elder', hs: 'curly' } },
      r4_farmer: { skin: '#d8a880', hair: '#c8c4bc', shirt: '#3a5a7a', shirt2: '#2a4a6a', pants: '#4a4a3a', shoes: '#5a3a24', fcap: '#c8a030', look: { age: 'elder', top: 'overalls', c1: '#4a6a8a', c2: '#8a3a2a' } },
      r4_teacher: { skin: '#c89070', hair: '#e0dcd4', shirt: '#6a8a5a', shirt2: '#5a7a4a', pants: '#3a3a44', shoes: '#3a3030', glasses: 1, look: { age: 'elder', hs: 'bob' } },
      r4_shovel: { skin: '#e2b48e', hair: '#3a2a20', shirt: '#b8322a', shirt2: '#1e1a1a', pants: '#3a4a6a', shoes: '#3a2a24', coat: 1, mitts: '#2a2a30', look: { age: 'adult', hs: 'short', beard: 1 } },
      r4_mom: { skin: '#b07a58', hair: '#1e1612', shirt: '#7a5aa8', shirt2: '#e8b23a', pants: '#2a3a5a', shoes: '#e8e8ea', look: { age: 'adult', hs: 'curly' } },
    });
  // indoors, people draw from the game's own townsfolk sheets (folksheets.js); give each of these a different sheet so no two
  // look alike (the House in plain town clothes; the neighbours in from the snow). Christian's sheets are used as drawn.
  if (typeof TFS_IN !== 'undefined')
    Object.assign(TFS_IN, {
      r4_ezra: 'townsman',
      r4_hannah: 'townwoman',
      r4_wren: 'student_g',
      r4_abel: 'winter_c',
      r4_kolache: 'winter_ew',
      r4_farmer: 'farmer',
      r4_teacher: 'elder_w',
      r4_shovel: 'winter_m',
      r4_mom: 'winter_w',
    });
  const WHO = {
    r4_ezra: 'Ezra',
    r4_hannah: 'Hannah',
    r4_wren: 'Wren',
    r4_abel: 'Abel',
    r4_kolache: 'Kolache neighbor',
    r4_farmer: 'Flats farmer',
    r4_teacher: 'Retired teacher',
    r4_shovel: 'Man with a shovel',
    r4_mom: 'Sixth Ave mom',
  };

  // ---------- the hall: its layout, drawn over the stand-in office layout ----------
  ROOM_HOOK[HALL_ADDR] = {
    kind: 'civic',
    title: 'THE ANCHOR HOUSE',
    // STAND-IN (Christian rewrites)
    line: 'The Anchor House. A long plain hall: tables, benches, a bookcase, a lectern at the back.',
    zone: () => 'THE HALL',
    layout(Fm, c) {
      const { fx0, fx1, fy0, fy1, xs } = c,
        R = Fm.R;
      Fm.r4 = 1;
      V.room = Fm;
      for (let v = 0; v < Fm.H; v++) for (let u = 0; u < Fm.W; u++) if (!' WOeD'.includes(R[v][u])) R[v][u] = '.';
      Fm.npcs = [];
      const fl = (u, v) => R[v] && R[v][u] === '.';
      const put = (u, v, t) => fl(u, v) && (R[v][u] = t);
      const cl = u => Math.max(fx0 + 1, Math.min(fx1 - 1, u));
      // the back wall: books to the left, the Index records (file drawers) to the right
      for (let u = fx0; u <= fx1; u++) if (Math.abs(u - xs) > 2) put(u, fy0, u < xs ? 'K' : 'F');
      // the Index on its lectern, middle of the back; the assistant's desk and the printer beside it
      put(xs, fy0 + 1, LECT);
      put(cl(xs + 3), fy0 + 1, 'd');
      put(cl(xs + 4), fy0 + 1, PRN);
      // two long tables down the middle of the hall, benches on both sides (the summer-school room; the feast tables)
      for (const tv of [fy0 + 7, fy0 + 13, fy0 + 19]) {
        if (tv > fy1 - 12) continue;
        for (let u = fx0 + 1; u <= fx1 - 1; u++) {
          if (Math.abs(u - xs) <= 1) continue;
          put(u, tv, 'T');
          if ((u + tv) % 2 === 0) {
            put(u, tv - 1, 'h');
            put(u, tv + 1, 'h');
          }
        }
      }
      // near the door, where the neighbours are: the seed trays, the sign-up board, the kolache table, the folded benches
      const sv = fy1 - 9;
      put(fx0 + 1, sv, SEED);
      put(fx0 + 2, sv, SEED);
      put(fx1 - 1, fy1 - 6, BOARD);
      put(fx0 + 1, fy1 - 4, 'T');
      put(fx0 + 2, fy1 - 4, 'T');
      put(cl(xs + 5), sv, 'B');
      put(cl(xs + 6), sv, 'B');
      put(fx0 + 1, fy1 - 1, 'P');
      put(fx0, fy0 + 16, 'P');
      put(fx1, fy0 + 16, 'P');
      put(fx1, fy0 + 22, COATS);
      put(fx1, fy0 + 23, COATS);
      // the House, at the back with the Index, and Hannah between the tables
      hookNpc(Fm, 'r4_ezra', xs + 1, fy0 + 1, null, WHO.r4_ezra);
      hookNpc(Fm, 'r4_wren', cl(xs + 3), fy0 + 3, null, WHO.r4_wren);
      hookNpc(Fm, 'r4_hannah', cl(xs - 3), Math.min(fy0 + 10, fy1 - 12), null, WHO.r4_hannah);
      hookNpc(Fm, 'r4_abel', fx0 + 2, sv + 1, null, WHO.r4_abel);
      // the neighbours, each doing something
      hookNpc(Fm, 'r4_teacher', fx0 + 3, sv, null, WHO.r4_teacher);
      hookNpc(Fm, 'r4_mom', fx1 - 2, fy1 - 6, null, WHO.r4_mom);
      hookNpc(Fm, 'r4_farmer', cl(xs + 4), sv, null, WHO.r4_farmer);
      hookNpc(Fm, 'r4_kolache', fx0 + 3, fy1 - 4, null, WHO.r4_kolache);
      hookNpc(Fm, 'r4_shovel', cl(xs + 3), fy1 - 2, null, WHO.r4_shovel);
      for (const n of Fm.npcs) n.talk = () => talk(n.folk);
    },
    look(Fm, x, y, t, n) {
      if (n) return false;
      if (t === LECT) return readWithEzra(), true;
      if (t === PRN) return lookPrinter(), true;
      if (t === 'd') return lookDesk(), true;
      if (t === SEED) return lookSeeds(), true;
      if (t === BOARD) return lookBoard(), true;
      if (t === COATS) {
        // STAND-IN (Christian rewrites)
        say([['', 'A rack of long black wool coats, all alike. One has a white linen collar tucked in the pocket. Wren says nobody has to wear them; they just last.']]);
        return true;
      }
      if (t === 'F') {
        // STAND-IN (Christian rewrites)
        say([['', 'Drawers of index cards and bound pages, labelled by family and year. The oldest labels are only a few years old. Plenty of empty drawers.']]);
        return true;
      }
      return false;
    },
  };
  // a guard: if the hall was built and cached before this draft loaded (it can't be, but), the hook still applies on next build

  // ---------- drawing the hall ----------
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r4) return next(Fm, t, x, y);
    // scrubbed pale pine boards
    const X = x * 24,
      Y = y * 24,
      h = hash(x * 13 + 7, y * 17 + 3);
    qp('#c8a878', X, Y, 24, 24);
    for (let i = 0; i < 24; i += 6) qp('#b8986a', X, Y + i + 5, 24, 1);
    qp('#b8986a', X + ((y * 5 + x * 3) % 4) * 6, Y, 1, 24);
    if (h % 5 === 0) qp('#d4b688', X + (h % 18), Y + ((h >> 5) % 18), 4, 1);
    if (!solved() && h % 6 === 1) {
      // loose sheets on the floor
      const px = X + ((h >> 3) % 12),
        py = Y + ((h >> 9) % 12);
      qp(K, px - 1, py - 1, 12, 9);
      qp('#f4f0e2', px, py, 10, 7);
      qp('#9a96b0', px + 2, py + 2, 6, 1);
      qp('#9a96b0', px + 2, py + 4, 4, 1);
    }
  });
  extend('roomProp', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r4 || (t !== LECT && t !== PRN && t !== SEED && t !== BOARD && t !== COATS)) return next(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24;
    const sh = () => qp('rgba(0,0,0,.22)', X + 2, Y + 19, 20, 4);
    if (t === LECT) {
      sh();
      // a plain wooden lectern with the Index open on it
      qp(K, X + 7, Y + 2, 10, 19);
      qp('#7a5430', X + 8, Y + 3, 8, 17);
      qp('#9a6e40', X + 8, Y + 3, 2, 17);
      qp(K, X + 2, Y - 8, 20, 11);
      qp('#6a4428', X + 3, Y - 7, 18, 9);
      // the book: two pages
      qp(K, X + 1, Y - 13, 22, 8);
      qp('#f4eedc', X + 2, Y - 12, 9, 6);
      qp('#f4eedc', X + 13, Y - 12, 9, 6);
      qp('#d8ceb0', X + 11, Y - 12, 2, 6);
      for (let i = 0; i < 3; i++) {
        qp('#a89e80', X + 3, Y - 11 + i * 2, 7, 1);
        qp('#a89e80', X + 14, Y - 11 + i * 2, 7, 1);
      }
      if (!solved()) {
        // a page standing up, turning by itself
        const k = Math.abs(Math.sin(frame / 22));
        const w = Math.round(9 * k);
        qp(K, X + 12 - (frame % 88 < 44 ? w : 0) - 1, Y - 18, w + 2, 9);
        qp('#ffffff', X + 12 - (frame % 88 < 44 ? w : 0), Y - 17, w, 7);
      }
      return;
    }
    if (t === PRN) {
      sh();
      qp(K, X + 1, Y + 1, 22, 18);
      qp('#8a6a44', X + 2, Y + 2, 20, 16);
      qp('#a07c50', X + 2, Y + 2, 20, 3);
      // the printer: a squat grey box
      qp(K, X + 3, Y - 8, 18, 11);
      qp('#c8c4b8', X + 4, Y - 7, 16, 9);
      qp('#e4e0d4', X + 4, Y - 7, 16, 2);
      qp('#5a5650', X + 6, Y - 3, 12, 2);
      // its cord, coiled on the desk, the plug lying loose (it isn't plugged in)
      qp(K, X + 18, Y + 5, 4, 1);
      qp(K, X + 21, Y + 5, 1, 6);
      qp('#9aa0ac', X + 20, Y + 10, 3, 2);
      if (!solved()) {
        // fan-fold paper coming out of it and down to the floor, pleating as it goes
        const s = (frame >> 2) % 6;
        for (let i = 0; i < 5; i++) {
          const py = Y - 4 + i * 5 + (s > 2 ? 1 : 0);
          qp(K, X + 7 - (i % 2) * 2, py, 12, 5);
          qp(i % 2 ? '#f4f0e2' : '#e8e2d0', X + 8 - (i % 2) * 2, py + 1, 10, 3);
        }
        if (typeof SKY !== 'undefined' && (frame >> 4) % 3 === 0) qp('#8ab8ff', X + 17, Y - 6, 2, 1);
      }
      return;
    }
    if (t === SEED) {
      sh();
      qp(K, X + 1, Y + 3, 22, 14);
      qp('#8a5a30', X + 2, Y + 4, 20, 12);
      for (let i = 0; i < 3; i++) {
        const cx = X + 3 + i * 7;
        qp(K, cx - 1, Y - 2, 7, 8);
        qp('#f4f0e2', cx, Y - 1, 5, 6);
        qp('#5a3a24', cx, Y - 1, 5, 2);
        if (solved() || i === 1) {
          qp('#4a7a3a', cx + 2, Y - 6, 1, 5);
          qp('#6aa04a', cx, Y - 7, 2, 2);
          qp('#6aa04a', cx + 3, Y - 8, 2, 2);
        }
      }
      return;
    }
    if (t === COATS) {
      sh();
      // a wall rack of long black wool coats (the House's plain winter dress), one white collar showing
      qp(K, X + 1, Y - 12, 22, 2);
      for (let i = 0; i < 3; i++) {
        const cx = X + 3 + i * 7;
        qp(K, cx - 1, Y - 11, 7, 30);
        qp(i === 1 ? '#2a2a34' : '#1e1e26', cx, Y - 10, 5, 28);
        qp('#3a3a48', cx, Y - 10, 1, 28);
        if (i === 1) qp('#f2eee2', cx + 1, Y - 10, 3, 2);
      }
      return;
    }
    if (t === BOARD) {
      sh();
      // an easel with a sign-up sheet on it (the lines are grey rules, not words)
      qp(K, X + 5, Y - 2, 2, 22);
      qp(K, X + 17, Y - 2, 2, 22);
      qp(K, X + 2, Y - 14, 20, 16);
      qp('#f4eedc', X + 3, Y - 13, 18, 14);
      for (let i = 0; i < 5; i++) qp(i < 3 || solved() ? '#5a5a7a' : '#c8c2b0', X + 5, Y - 11 + i * 3, i < 3 ? 12 : 9, 1);
      if (solved()) qp('#7a5aa8', X + 5, Y - 2, 10, 1); // one more name, in a different ink
    }
  });
  extend('roomPaint', function (next, Fm, ...a) {
    const r = next(Fm, ...a);
    if (!Fm || !Fm.r4) return r;
    // the House's signs on the back wall over the lectern, painted plain black: the fish, the anchor, the dove (no cross)
    const lx = Fm.R.findIndex(row => row.includes(LECT));
    if (lx >= 0) {
      const u = Fm.R[lx].indexOf(LECT),
        X = QX + u * 24,
        Y = QY + (lx - 2) * 24 - 2;
      // the anchor, centre
      F(K, X + 10, Y - 2, 4, 3);
      F(K, X + 11, Y + 1, 2, 12);
      F(K, X + 7, Y + 3, 10, 2);
      F(K, X + 5, Y + 10, 2, 3);
      F(K, X + 17, Y + 10, 2, 3);
      F(K, X + 6, Y + 12, 12, 2);
      // the fish, left: a plain silhouette, tail to the left
      F(K, X - 20, Y + 5, 9, 5);
      F(K, X - 18, Y + 4, 6, 7);
      F(K, X - 11, Y + 6, 2, 3);
      F(K, X - 24, Y + 3, 2, 3);
      F(K, X - 24, Y + 9, 2, 3);
      F(K, X - 22, Y + 6, 2, 3);
      F('#ece8dc', X - 13, Y + 6, 1, 1); // its eye
      // the dove, right, wings up
      F(K, X + 30, Y + 7, 9, 3);
      F(K, X + 28, Y + 6, 3, 2);
      F(K, X + 27, Y + 5, 2, 1);
      F(K, X + 27, Y + 8, 2, 1);
      F(K, X + 38, Y + 5, 3, 3);
      F(K, X + 41, Y + 6, 2, 1);
      F(K, X + 32, Y + 2, 3, 5);
      F(K, X + 34, Y, 3, 3);
      F(K, X + 36, Y - 2, 2, 3);
    }
    if (!solved()) {
      // stray sheets drifting down through the hall, slowly
      for (let i = 0; i < 8; i++) {
        const h = (i * 2654435761) >>> 0,
          x = (h % SW) + Math.sin(frame / 50 + i) * 10,
          y = (((h >> 8) % SH) + frame * (0.18 + (i % 3) * 0.06)) % SH;
        F(K, x - 1, y - 1, 9, 7);
        F('#f4f0e2', x, y, 7, 5);
        F('#9a96b0', x + 1, y + 2, 5, 1);
      }
    }
    return r;
  });
  // walking in: Wren answers (and the first time, the page is introduced)
  extend('enterRoom', function (next, ...args) {
    const [b] = args;
    const r = next.apply(this, args);
    if (b === HB && mode === 'inside' && DLG) {
      const s = S();
      // STAND-IN (Christian rewrites)
      if (!s.met)
        DLG.lines.push(
          [WHO.r4_wren, ownKid() ? 'Oh, hi. You’re from the bookstore? I’m Wren. Mind the paper. It’s everywhere.' : 'Oh, hi. I’m Wren. Mind the paper. It’s everywhere.'],
          [WHO.r4_wren, 'The printer runs at night. Nobody’s at it. The pages come out in all our handwriting at once. Mine. Dad’s. Even Abel’s, and Abel is six.']
        );
      else if (solved()) DLG.lines.push([WHO.r4_wren, 'Hi! Come see what I wrote.']);
      else DLG.lines.push([WHO.r4_wren, 'Mind the paper.']);
      s.met = 1;
      save();
    }
    return r;
  });
  // leaving the freed hall, once: one last sheet on the sidewalk
  extend('roomLeave', function (next, Fm) {
    const r = next(Fm);
    if (Fm && Fm.b === HB && solved() && !S().porch) {
      S().porch = 1;
      save();
      // STAND-IN (Christian rewrites)
      say([
        ['', 'The strip on the sidewalk is gone. One sheet is left, face up on the snow by the door.'],
        ['', 'It’s an invitation, printed plain: NEIGHBORS’ FEAST. EVERYONE WELCOME.'],
        ['', 'Under it, in a big looping hand that none of them write in: “I’ll bring the entertainment.”'],
        ['', 'The wind takes it up Fifth Avenue before you can pick it up.'],
      ]);
    }
    return r;
  });

  // ---------- the cards: facts heard anywhere in town (the museum's volunteer and its 1922 History, a lesson) ----------
  const CARD_TESTS = {
    deleg: s => /Virginia/.test(s) && /surve/i.test(s) || /Deleglise/.test(s) && /surveyed|survey of/i.test(s) && /1878/.test(s),
    train: s => /lemonade/i.test(s) || (/first train/i.test(s) && /1881/.test(s)),
    school: s => /first (Antigo )?school/i.test(s) && /(logs|basswood|Krause|1879)/i.test(s) || /basswood/i.test(s) && /split/i.test(s),
  };
  extend('say', function (next, lines, then) {
    try {
      if (Array.isArray(lines) && typeof G !== 'undefined' && G && !inHall()) {
        const s = S(),
          text = lines.map(l => (Array.isArray(l) ? String(l[1]) : String(l))).join(' ');
        const got = [];
        for (const id of ['deleg', 'train', 'school']) if (!s.cards[id] && CARD_TESTS[id](text)) got.push(id);
        if (got.length) {
          for (const id of got) s.cards[id] = 1;
          save();
          // once the House is met, the player knows what the fact is for: fold it away to remember (STAND-IN)
          if (s.met && !s.solved)
            lines = lines.concat(got.map(id => ['', 'You fold that one away to remember. (' + CARDS[id].t + ')']));
        }
      }
    } catch (e) {}
    return next(lines, then);
  });

  // ---------- looking at things in the hall ----------
  function lookPrinter() {
    // STAND-IN (Christian rewrites)
    say(
      solved()
        ? [['', 'The printer, plugged in now. Quiet. A sheet in the tray says DRAFT across the top in plain type.']]
        : [
            ['', 'A printer, the old kind that takes fan-fold paper. A page is halfway out of it, the ink still wet.'],
            ['', 'Its cord is coiled on the desk. It isn’t plugged in.'],
          ]
    );
  }
  function lookDesk() {
    // STAND-IN (Christian rewrites)
    say(
      solved()
        ? [
            ['', 'The assistant’s screen: DRAFT. NOT REVIEWED.'],
            ['', 'A card is taped under it, in pencil, in one hand: A PERSON CHECKS IT AGAINST THE WORLD.'],
          ]
        : [['', 'The assistant’s screen. Under the cursor: DRAFT READY. REVIEW COMPLETE.'], ['', 'Nobody remembers reviewing anything.']]
    );
  }
  function lookSeeds() {
    // STAND-IN (Christian rewrites)
    say(
      solved()
        ? [['', 'Bean sprouts in paper cups. Every cup has a name and a date on it in pencil, and a line for what happened.']]
        : [['', 'Paper cups of soil in rows, a name and a date on each. Only one has come up.'], ['', 'Summer school starts early here.']]
    );
  }
  function lookBoard() {
    // STAND-IN (Christian rewrites)
    say([
      ['', 'A summer-school sign-up sheet: SEEDS AND SOIL. SIMPLE MACHINES. ROBOTICS HOUR. READING THE OLD BOOKS.'],
      ['', 'Along the bottom: OPEN TO ANY FAMILY IN TOWN.'],
      ...(solved() ? [['', 'There is one more name on it than before, in purple ink.']] : []),
    ]);
  }

  // ---------- talk ----------
  function k(id) {
    const s = S();
    s.talks[id] = (s.talks[id] || 0) + 1;
    save();
    return s.talks[id];
  }
  // STAND-IN (Christian rewrites): every line below
  function talk(folk) {
    const n = k(folk),
      done = solved(),
      odd = n % 2 === 1;
    const W = WHO;
    switch (folk) {
      case 'r4_ezra':
        return ezraTalk(n);
      case 'r4_wren':
        if (done)
          return say(
            odd
              ? [
                  [W.r4_wren, 'I wrote my own entry. The first one that’s mine. Want to hear it?'],
                  [W.r4_wren, '“RESULT, Wren, thirteen: they laid this town out on purpose, they fed strangers off a train, and they built a school out of logs. Same as us. Earlier.”'],
                ]
              : [[W.r4_wren, 'The teacher says my log is peer review. Dad says that’s just what checking is called when you let other people do it too.']]
          );
        if (n === 1)
          return say([
            [W.r4_wren, 'Dad says a printer isn’t supernatural. He’s right. That’s what bothers me.'],
            [W.r4_wren, 'It isn’t a ghost. It just agrees with us. Every line on that page says RESULT, and nobody tested anything. You can’t have a result without a test.'],
          ]);
        if (n === 2 || !have('deleg') || !have('train') || !have('school'))
          return say([
            [W.r4_wren, 'The town keeps its own record. Mom says the historical society has a museum on Superior Street, and a volunteer there looks things up.'],
            [W.r4_wren, 'I’m not supposed to go downtown alone yet. Somebody should check that page against the town.'],
          ]);
        return say([
          [W.r4_wren, 'My log: lines on that page with no test behind them: ' + (4 - struckN() - (S().hyp ? 1 : 0)) + '.'],
          [W.r4_wren, 'Talk to Dad at the lectern. Put each thing you found next to the line it’s actually about.'],
        ]);
      case 'r4_hannah':
        if (done)
          return say(
            odd
              ? [
                  [W.r4_hannah, 'Our neighbor asked us to her parish’s fish fry on Friday. The fish is one of our signs too. We’re going.'],
                  [W.r4_hannah, 'She’ll keep her crucifix and we’ll keep our anchor, and everybody eats cod.'],
                ]
              : [[W.r4_hannah, 'Ezra wrote HYPOTHESIS in his own hand. In twelve years I’ve never seen him write that about himself.']]
          );
        if (n === 1) {
          const L = [
            [W.r4_hannah, 'Welcome. Have a kolache. Our neighbor brought them, and I’m not allowed to eat all of them.'],
            [W.r4_hannah, 'We don’t lean on feelings in faith. Music is fine, dancing is fine. We just don’t use them to work ourselves up.'],
            [W.r4_hannah, 'And the voice inside that feels like guidance? Most of the time, it’s only what you want. That’s the first thing we teach the children.'],
          ];
          if (!have('voice')) {
            S().cards.voice = 1;
            save();
            L.push(['', 'You fold that one away to remember. (' + CARDS.voice.t + ')']);
          }
          return say(L);
        }
        if (n === 2)
          return say([
            [W.r4_hannah, 'Family first. We came for room to raise children, and because a town this size still has room for a family to build something.'],
            [W.r4_hannah, 'Ezra thinks that page is the best thing we’ve written. I think it’s the most comfortable. Those aren’t the same.'],
          ]);
        return say([[W.r4_hannah, 'The cards you carry, set them by the page with Ezra. He’ll listen to the town before he listens to me. That’s all right.']]);
      case 'r4_abel':
        return say(
          done
            ? [[W.r4_abel, 'BEANS! Mine came up! I wrote it myself. Wren helped with the S.']]
            : odd
              ? [[W.r4_abel, 'I’m growing beans in a cup. Wren says I have to write down what happens even when nothing happens.'], [W.r4_abel, 'Nothing happened today. I wrote NOTHING.']]
              : [[W.r4_abel, 'The paper wrote my name. I didn’t write it. My S’s go backward, and these don’t.']]
        );
      // ----- the neighbours: each one does something, and each gets an answer from the House in its own terms -----
      case 'r4_kolache':
        if (done)
          return say([
            [W.r4_kolache, 'Fish fry Friday. I told them, you keep your anchor, I’ll keep my crucifix, and we’ll all eat cod.'],
            [W.r4_kolache, 'Hannah asked what we pray before we eat. I told her. She wrote it down. Not in the Index. On a napkin, to keep.'],
          ]);
        return say(
          odd
            ? [
                [W.r4_kolache, 'No crucifix on the wall. They told me it can turn into an idol.'],
                [W.r4_hannah, 'We avoid the cross so the object never takes the place of the thing itself. We use the fish, the dove, the anchor.'],
                [W.r4_kolache, 'I’ve knelt in front of a crucifix for seventy years and never once mixed the two up. But the fish I understand. Every Friday in Lent.'],
                ['', 'She sets the plate of kolaches down at the end of the long table, where everybody can reach.'],
              ]
            : [
                [W.r4_kolache, 'A faith you put together yourselves. Who tells you when you’re wrong? I’ve got two thousand years of people telling me.'],
                [W.r4_wren, 'Our kids do. Each of us adds our own results to the Index. We don’t just inherit them.'],
                [W.r4_kolache, 'Hm. Mine argue with me too. We call it Thanksgiving.'],
              ]
        );
      case 'r4_farmer':
        if (done)
          return say([
            [W.r4_farmer, 'Ezra wants me to show him the Flats come spring. Antigo silt loam. The state soil, you know. We’ll see if he can tell it from dirt.'],
            [W.r4_farmer, 'Told him you don’t write a field into a book. You walk it. He said that’s what a test is. ...Fine.'],
          ]);
        return say(
          odd
            ? [
                [W.r4_farmer, 'They work. I’ll give them that. Ezra was up on my roof at six fixing a vent he didn’t break.'],
                [W.r4_ezra, 'We value the work over the talent. Grit over gifts.'],
                [W.r4_farmer, 'Sure. But you can’t work your way to God. Grace isn’t a result you write in a book.'],
                ['', 'He goes back to carrying in the folding benches for the summer-school room, two at a time.'],
              ]
            : [
                [W.r4_farmer, 'My people came up from New London with a Bible and a plow and not much else. Never wrote down a “result” in their lives.'],
                [W.r4_ezra, 'And still, here you are. Something came of it. We’d call that a result.'],
                [W.r4_farmer, 'We’d call it grace. ...Hand me that bench.'],
              ]
        );
      case 'r4_teacher':
        if (done)
          return say([
            [W.r4_teacher, 'That girl brought me her log. Every claim struck through, with the source written beside it. That’s peer review.'],
            [W.r4_teacher, 'I still think the Hebrew-for-physics business is a stretch. She says, then come argue with the Index. So I will. Thursdays.'],
          ]);
        return say(
          odd
            ? [
                [W.r4_teacher, 'They threw out the supernatural. Good. Then they read Genesis in the original Hebrew to find physics in it. Pick a lane.'],
                [W.r4_wren, 'We read it as describing real things that happened. You can disagree with the reading. You can’t say we didn’t read it.'],
                [W.r4_teacher, 'Fair. ...She keeps a better lab notebook than my seniors ever did.'],
                ['', 'She goes back to labelling the seed cups with Wren’s pencil, one by one.'],
              ]
            : [
                [W.r4_teacher, 'And the computer. They let a machine draft their book.'],
                [W.r4_ezra, 'Drafts. A machine is only magic until you understand it, so we make a point of understanding it.'],
                [W.r4_teacher, 'Do you? Who reviewed last week’s pages?'],
                [W.r4_ezra, '...They were right. They didn’t need it.'],
              ]
        );
      case 'r4_shovel':
        if (done)
          return say([
            [W.r4_shovel, 'Ezra came out this morning with a second shovel. Didn’t say a word. We did the whole block.'],
            [W.r4_shovel, 'Still think he’s wrong about the Red Sea. Told him so. He said, write down why. Might.'],
          ]);
        return say(
          odd
            ? [
                [W.r4_shovel, 'They read Scripture literally, they say. But no miracles. That’s backwards to me. You can’t keep the letter and throw out the Red Sea.'],
                [W.r4_ezra, 'We think it describes things that really happened. Real processes. We just don’t think “it can’t be checked” is a reason to believe it.'],
                [W.r4_shovel, 'Then we read the same book and see two different seas.'],
              ]
            : [
                [W.r4_shovel, 'I shovel their walk every morning. Since November.'],
                [W.r4_ezra, 'He won’t let me pay him.'],
                [W.r4_shovel, 'It isn’t a trade, brother. That’s the part I’d want you to see.'],
              ]
        );
      case 'r4_mom':
        if (done)
          return say(
            odd
              ? [
                  [W.r4_mom, 'I read what Wren wrote. In her own words, not her dad’s. ...My daughter’s signed up for the robotics hour.'],
                  [W.r4_mom, 'And I’m still going to ask about those membership rules.'],
                  [W.r4_hannah, 'Keep asking.'],
                ]
              : [[W.r4_mom, 'Hannah says the Index is open to anybody who serves its goals. I said, whose goals? She said, come find out. We’ll see.']]
          );
        return say(
          odd
            ? [
                [W.r4_mom, 'My daughter wants a sleepover here. But membership has “standards”, and the plan is a big family, every family. I want her to have every choice, including not that one.'],
                [W.r4_hannah, 'Nobody here chooses for her. Each of our children adds their own results to the Index. They don’t just inherit ours.'],
                [W.r4_mom, 'And if Wren’s results say leave?'],
                [W.r4_hannah, 'Then she writes that down.'],
              ]
            : [
                [W.r4_mom, 'I came to sign her up for the robotics hour. I’ve had the pen out for ten minutes.'],
                ['', 'Her pen is uncapped. The line by ROBOTICS HOUR is still empty.'],
              ]
        );
    }
  }
  function ezraTalk(n) {
    const s = S(),
      W = WHO.r4_ezra;
    // STAND-IN (Christian rewrites)
    if (s.solved)
      return say(
        n % 2
          ? [[W, 'Hypothesis: we came to save it. Test: stay. I’ll let you know in about forty years.']]
          : [
              [W, 'The assistant still drafts. It’s very good at it. And a person checks it against the world. That was always the rule. I just stopped needing to.'],
            ]
      );
    if (s.hyp && rpg())
      return ask('The page’s ink has stood up off the paper by the lectern, neat as a clean copy, waiting to be signed.', [
        { t: 'Face the clean copy', f: () => fight() },
        { t: 'Not yet' },
      ]);
    const opts = [{ t: 'Read the page with him', f: () => readWithEzra() }];
    if (s.talks.ezIdx == null) opts.push({ t: 'What is the Index?', f: () => ezraIndex() });
    opts.push({ t: 'Who writes the pages?', f: () => ezraAssistant() });
    opts.push({ t: 'Leave him be' });
    ask(
      n === 1
        ? 'Ezra: Welcome to the hall. We’re the Anchor House, four families, here since the fall. This room is the summer school, come June.'
        : 'Ezra: Back again? Good. A town is something you have to show up to.',
      opts
    );
  }
  function ezraIndex() {
    S().talks.ezIdx = 1;
    save();
    const W = WHO.r4_ezra;
    // STAND-IN (Christian rewrites)
    say([
      [W, 'Each family writes down what it believes, what it practises, and what came of it. Results.'],
      [W, 'Our children add their own results. They don’t just inherit ours. That’s how a tradition stays alive: it keeps answering.'],
      [W, 'A dead one is just carved in stone.'],
    ]);
  }
  function ezraAssistant() {
    const W = WHO.r4_ezra;
    // STAND-IN (Christian rewrites)
    say([
      [W, 'Our assistant drafts the entries overnight. Then we review them against the world. A tool, like a plow. The plow didn’t make the Flats lazy.'],
      [W, 'Wren thinks the printer is haunted. We don’t believe in hauntings. Counterfeit spiritual power, we have a name for that: the Basilisk. And there is nothing spiritual about a printer.'],
      [W, 'Lately the drafts have been very good. Very... right.'],
    ]);
  }
  function readWithEzra() {
    const s = S();
    if (s.solved) return idxOpen();
    if (s.hyp && rpg()) return ezraTalk(0);
    // STAND-IN (Christian rewrites)
    if (!s.talks.read) {
      s.talks.read = 1;
      save();
      return say(
        [
          [WHO.r4_ezra, 'Our first winter’s results. Read it. It’s a good page.'],
          ['', 'The ink moves a little when you aren’t looking straight at it. The letters are in many hands, laid over one another, all saying the same thing.'],
        ],
        () => idxOpen()
      );
    }
    idxOpen();
  }

  // ---------- THE PAGE: set a card beside a line ----------
  function idxOpen(sel) {
    const s = S();
    let i = sel != null ? sel : s.struck.findIndex(v => !v);
    if (i < 0) i = 3;
    V.idx = { sel: i, ph: 'line', card: Math.max(0, CARD_IDS.findIndex(have)), t: 0, msg: '' };
    if (typeof SFX !== 'undefined') SFX.ok();
  }
  extendMethod(MODES.inside, 'update', function (next) {
    if (V.idx && inHall() && !DLG) return idxUpdate();
    if (V.idx && !inHall()) V.idx = null;
    return next.call(this);
  });
  function idxUpdate() {
    const D = V.idx,
      s = S();
    D.t++;
    if (D.t < 6) return;
    const cur = () => typeof SFX !== 'undefined' && SFX.cursor();
    if (D.ph === 'line') {
      if (pressed.up) (D.sel = (D.sel + 3) % 4), (D.msg = ''), cur();
      if (pressed.down) (D.sel = (D.sel + 1) % 4), (D.msg = ''), cur();
      if (pressed.b) {
        V.idx = null;
        if (typeof SFX !== 'undefined') SFX.back();
        return;
      }
      if (pressed.a) {
        if (s.solved) {
          V.idx = null;
          return;
        }
        if ((D.sel < 3 && s.struck[D.sel]) || (D.sel === 3 && s.hyp)) {
          // STAND-IN
          D.msg = 'Already checked. Pick another line.';
          return;
        }
        if (!CARD_IDS.some(have)) {
          D.msg = 'You have nothing to set beside it yet.';
          return;
        }
        D.ph = 'card';
        if (!have(CARD_IDS[D.card])) D.card = CARD_IDS.findIndex(have);
        cur();
      }
      return;
    }
    // choosing a card
    const step = d => {
      for (let j = 1; j <= 4; j++) {
        const c = (D.card + d * j + 8) % 4;
        if (have(CARD_IDS[c])) return (D.card = c), cur();
      }
    };
    if (pressed.left) step(-1);
    if (pressed.right) step(1);
    if (pressed.b) {
      D.ph = 'line';
      if (typeof SFX !== 'undefined') SFX.back();
      return;
    }
    if (pressed.a && have(CARD_IDS[D.card])) {
      const line = D.sel,
        id = CARD_IDS[D.card];
      V.idx = null;
      present(line, id);
    }
  }
  // what the page does with each card
  function present(line, id) {
    const s = S(),
      name = kidName(),
      Wz = WHO.r4_ezra,
      Ww = WHO.r4_wren,
      Wh = WHO.r4_hannah;
    const card = CARDS[id];
    const show = me(
      {
        deleg: 'October 12, 1878. Deleglise started surveying the village. His only help was his daughter, Virginia.',
        train: 'August 15, 1881. The first train came in. They set out a whole barrel of lemonade, and the whole town ate together.',
        school: '1879. The first school. Logs, two half windows, and seats made of basswood split in two.',
        voice: 'Your own teaching. The voice that feels like guidance is mostly what you want.',
      }[id],
      'You set the card down beside the line: ' + card.s
    );
    const good = (line === 0 && id === 'deleg') || (line === 1 && id === 'train') || (line === 2 && id === 'school');
    // STAND-IN (Christian rewrites): everything said below
    if (good) {
      const L = [show];
      if (id === 'deleg')
        L.push(
          [Wz, '...A father and his daughter. Laying it out on purpose.'],
          [Ww, 'Like us, Dad.']
        );
      if (id === 'train')
        L.push(
          [Wh, 'Strangers off a train. And they fed them.'],
          [Wz, 'Our Neighbors’ Feast. I thought we’d be the first to try it here.']
        );
      if (id === 'school')
        L.push(
          [WHO.r4_teacher, 'Basswood benches with no backs. And they still learned to read.'],
          [Wz, 'They built a school before they had a road worth the name.']
        );
      L.push(
        ['', 'The line on the page shivers. The many hands come apart, and the ink is only ink.'],
        [Ww, 'I’m striking it. And writing what we found next to it.']
      );
      return say(L, () => {
        s.struck[line] = 1;
        V.anim[line] = frame;
        save();
        settleNote(line);
      });
    }
    if (line === 3 && id === 'voice') {
      if (struckN() < 3)
        return say(
          [
            show,
            [Wz, 'That’s a teaching about feelings. This isn’t a feeling, it’s on the page. Look at the rest of the page first.'],
            ['', 'The page doesn’t move. It knows he hasn’t looked yet.'],
          ],
          () => idxOpen(line)
        );
      return hypothesis(show);
    }
    // a true card beside the wrong line: the page doesn't refuse it. It agrees, and bends it.
    s.wrong++;
    s.extra = Math.min(10, (s.extra || 0) + 1);
    save();
    chatter(0.02);
    let bend;
    if (line === 3) bend = 'YES. AND THAT PROVES THEY NEEDED US.';
    else if (id === 'voice') bend = 'YES. AND WHAT WE WANT IS WHAT THE TOWN WANTS.';
    else
      bend = {
        deleg: 'YES. AND HE SURVEYED IT SO THAT WE WOULD FIND IT.',
        train: 'YES. AND THEY FEASTED BECAUSE THERE WAS NOTHING ELSE TO DO.',
        school: 'YES. AND IT FELL DOWN, AND NOBODY EVER BUILT ANOTHER.',
      }[id];
    const L = [
      show,
      ['', 'The printer chatters, unplugged. New words crawl into the margin beside the line, in every hand at once:'],
      ['', '“' + bend + '”'],
      line === 3 ? [Wz, 'See? Even their own history says so.'] : [Wz, 'Hm. That fits.'],
      [Ww, line === 3 ? 'That isn’t what it says, Dad.' : 'That isn’t what the card says. The card is about something else.'],
      ['', 'Out on the sidewalk, the printer’s strip grows by one more sheet.'],
    ];
    if (s.wrong >= 2) L.push([Ww, 'One card, one line. Put each one beside the line it’s actually about. Test one thing at a time.']);
    say(L, () => idxOpen(line));
  }
  function settleNote(line) {
    if (struckN() === 3 && !S().hyp)
      // STAND-IN (Christian rewrites)
      return say(
        [
          ['', 'Three lines struck, three results beside them in Wren’s pencil.'],
          [WHO.r4_ezra, '...The last line is still there. WE CAME TO SAVE IT. That one’s true. Isn’t it? That one I can feel.'],
        ],
        () => idxOpen(3)
      );
    idxOpen(line);
  }
  function hypothesis(show) {
    const s = S(),
      name = kidName(),
      Wz = WHO.r4_ezra;
    // STAND-IN (Christian rewrites)
    const L = [
      show,
      [Wz, 'That’s ours. We teach it to the children.'],
      [WHO.r4_hannah, 'We do.'],
      [Wz, '...We came to save it. I wanted that. I wanted it so much it came out of the printer in my own hand. In all our hands.'],
      [Wz, 'I can’t strike it. I don’t know that it’s false. I only know it isn’t a result.'],
      ['', 'He takes Wren’s pencil and writes above the line, small and square: HYPOTHESIS. UNTESTED. And under it: TEST: STAY.'],
      ['', 'At the very bottom of the page, where nothing was a moment ago, there is a signature line. It is already signed, in every hand at once: ' + name + '.'],
    ];
    if (rpg())
      say(
        L.concat([
          ['', 'The ink lifts off the paper. It stands up beside the lectern, neat and pale, a clean copy with a blank page for a face.'],
          ['???', 'Everyone signs. It’s easier. I already wrote what you meant.'],
        ]),
        () => {
          s.hyp = 1;
          V.anim[3] = frame;
          save();
          fight();
        }
      );
    else
      say(
        L.concat([
          ['', 'The ink lifts off the paper and stands up beside the lectern, a clean copy with a blank page for a face.'],
          ['', 'It looks at the struck lines, and at the pencil, and at you. Then it folds itself down, very neatly, into a stack of paper on the desk.'],
        ]),
        () => {
          s.hyp = 1;
          V.anim[3] = frame;
          save();
          integrate();
        }
      );
  }
  // ---------- drawing the page ----------
  extendMethod(MODES.inside, 'draw', function (next) {
    next.call(this);
    if (V.idx && inHall() && !DLG) idxDraw();
  });
  function idxDraw() {
    const D = V.idx,
      s = S(),
      touch = typeof IS_TOUCH !== 'undefined' && IS_TOUCH;
    const big = SH >= 360, // a phone held upright: the page has room for the bigger font, so use it
      PF = big ? FONT : SMALL,
      LH = big ? 11 : 9;
    const trayH = 66,
      pw = SW - 20,
      px = 10,
      py = 6,
      ph = SH - trayH - 16;
    ctx.fillStyle = 'rgba(14,10,16,.78)';
    ctx.fillRect(0, 0, SW, SH);
    // the page
    F(K, px - 2, py - 2, pw + 4, ph + 4);
    F('#f4eedc', px, py, pw, ph);
    F('#e6dcc2', px + pw - 4, py, 4, ph);
    F('#e6dcc2', px, py + ph - 3, pw, 3);
    F('#c8b8a0', px + 22, py, 1, ph); // the ruled margin
    // STAND-IN (Christian rewrites): the page's heading
    ptxt('THE INDEX  ·  HOUSE RESULTS  ·  FIRST WINTER', px + pw / 2, py + 6, '#5a4a3a', SMALL, 'center');
    F('#c8b8a0', px + 6, py + 16, pw - 12, 1);
    let y = py + 22;
    const colW = pw - 96,
      tx = px + 28;
    for (let i = 0; i < 4; i++) {
      const done = i < 3 ? s.struck[i] : s.hyp;
      const L = wrap(LINES[i], colW, PF);
      const RL = done ? wrap(i === 3 ? 'TEST: STAY.' : RESULTS[i], pw - 48, PF) : [];
      const top = y;
      const rows = L.length + RL.length + (i === 3 && done ? 1 : 0);
      const hgt = rows * LH + 4;
      if (D.sel === i) {
        F(D.ph === 'card' ? '#f8e6a8' : '#fbf0c4', px + 3, top - 2, pw - 10, hgt);
        // a pencil pointing at the line
        F(K, px + 4, top + 1, 16, 5);
        F('#e8b23a', px + 5, top + 2, 10, 3);
        F('#f0d0a0', px + 15, top + 2, 3, 3);
        F('#3a3030', px + 18, top + 3, 1, 1);
      }
      if (i === 3 && done) {
        // the hypothesis, written above the line in Ezra's square pencil
        ptxt('HYPOTHESIS. UNTESTED.', tx, y, '#4a4a5a', PF);
        y += LH;
      }
      for (let r = 0; r < L.length; r++) {
        if (!done && !s.solved) {
          // many hands at once: the same words laid over each other, never quite lined up
          const j = (frame + i * 13 + r * 5) / 9;
          ptxt(L[r], tx + Math.round(Math.sin(j) * 1.4), y + Math.round(Math.cos(j * 1.3)), 'rgba(70,40,120,.45)', PF);
          ptxt(L[r], tx + Math.round(Math.cos(j * 0.8) * 1.6), y + 1, 'rgba(120,40,30,.4)', PF);
          ptxt(L[r], tx, y, '#1a1410', PF);
        } else {
          ptxt(L[r], tx, y, i === 3 ? '#3a3040' : '#7a6a5a', PF);
          if (i < 3) {
            // the red strike, drawn across as you watch the first time
            ctx.font = PF;
            const w = ctx.measureText(L[r]).width,
              a = Math.min(1, (frame - V.anim[i]) / 24);
            F('#c83a2a', tx - 2, y + (big ? 4 : 3), Math.round((w + 4) * (V.anim[i] ? a : 1)), 1);
          }
        }
        y += LH;
      }
      for (const rl of RL) {
        ptxt(rl, tx + 6, y, i === 3 ? '#4a4a5a' : '#5a6a8a', PF);
        y += LH;
      }
      // the margin: the page's "yes, and" scrawl grows with every wrong card (wavy ink, no letters)
      if (!s.solved && i === D.sel && s.wrong) {
        for (let q = 0; q < Math.min(4, s.wrong); q++)
          for (let x = 0; x < 52; x += 2)
            F('rgba(70,40,120,.55)', px + pw - 66 + x, top + q * 4 + Math.round(Math.sin((x + q * 7 + frame / 6) / 3) * 1.2), 2, 1);
      }
      y += 7;
    }
    if (s.hyp) {
      // the signature line at the bottom, already signed
      F('#a89e80', px + 28, py + ph - 18, 120, 1);
      const j = frame / 11;
      const nm = kidName();
      if (!s.solved) {
        ptxt(nm, px + 32 + Math.sin(j) * 1.5, py + ph - 27, 'rgba(70,40,120,.5)', FONT);
        ptxt(nm, px + 32 + Math.cos(j) * 1.5, py + ph - 26, 'rgba(120,40,30,.45)', FONT);
      }
      if (!s.solved) ptxt(nm, px + 32, py + ph - 27, '#1a1410', FONT);
    }
    // the cards: the tray along the bottom
    const cw = 84,
      ch = 44,
      gap = 6,
      cx0 = Math.round((SW - (4 * cw + 3 * gap)) / 2),
      cy = SH - trayH + 6;
    for (let c = 0; c < 4; c++) {
      const id = CARD_IDS[c],
        got = have(id),
        on = D.ph === 'card' && D.card === c,
        x = cx0 + c * (cw + gap),
        yy = cy - (on ? 5 : 0);
      F(K, x - 1, yy - 1, cw + 2, ch + 2);
      if (!got) {
        F('#3a3448', x, yy, cw, ch);
        F('#4a4458', x + 3, yy + 3, cw - 6, ch - 6);
        ptxt('?', x + cw / 2, yy + 17, '#8a84a0', FONT, 'center');
        continue;
      }
      F(id === 'voice' ? '#e8e4f0' : '#f4eedc', x, yy, cw, ch);
      F(id === 'voice' ? '#c8c4d8' : '#d8ceb0', x, yy + ch - 3, cw, 3);
      if (on) {
        F('#e8b23a', x - 2, yy - 2, cw + 4, 2);
        F('#e8b23a', x - 2, yy + ch, cw + 4, 2);
        F('#e8b23a', x - 2, yy - 2, 2, ch + 4);
        F('#e8b23a', x + cw, yy - 2, 2, ch + 4);
      }
      ptxt(CARDS[id].t, x + cw / 2, yy + 5, '#3a2a1a', SMALL, 'center');
      cardIcon(id, x + cw / 2, yy + 31);
    }
    // the hint along the very bottom
    // STAND-IN
    const hint = D.msg
      ? D.msg
      : s.solved
        ? touch ? 'A OR B CLOSE' : 'Z OR X CLOSE'
        : D.ph === 'line'
          ? touch ? 'UP/DOWN A LINE  A SET A CARD BY IT  B CLOSE' : 'UP/DOWN A LINE   Z SET A CARD BY IT   X CLOSE'
          : touch ? 'LEFT/RIGHT A CARD  A SET IT DOWN  B BACK' : 'LEFT/RIGHT A CARD   Z SET IT DOWN   X BACK';
    txt(hint, SW / 2, SH - (big ? 12 : 11), D.msg ? '#ffe080' : '#d8d4e8', 'center', big ? FONT : SMALL);
    if (D.ph === 'card') {
      // what the chosen card says, small, just above the tray
      const id = CARD_IDS[D.card];
      if (have(id)) {
        // inside the bottom of the paper, so it never runs past the page's edge
        const L = wrap(CARDS[id].s, pw - 20, PF).slice(0, 4);
        const bh = L.length * LH + 6,
          by = py + ph - 4 - bh;
        F(K, px + 3, by - 1, pw - 6, bh + 2);
        F('#2a2438', px + 4, by, pw - 8, bh);
        L.forEach((l, r) => txt(l, px + 9, by + 3 + r * LH, '#f0ecd8', 'left', PF));
      }
    }
  }
  // the little pictures on the cards: a surveyor's tripod, a locomotive, a log school, an anchor (no text)
  function cardIcon(id, x, y) {
    const f = (c, a, b, w, h) => F(c, x + a, y + b, w, h);
    if (id === 'deleg') {
      f(K, -1, -12, 3, 3);
      f('#9aa0ac', 0, -11, 1, 1);
      f(K, -1, -9, 1, 10);
      f(K, -5, -9, 1, 10);
      f(K, 3, -9, 1, 10);
      f(K, -4, -9, 7, 1);
      f('#7a5430', -12, 1, 24, 2); // a chain line on the ground
    } else if (id === 'train') {
      f(K, -14, -8, 22, 9);
      f('#3a3a44', -13, -7, 20, 7);
      f(K, 4, -14, 4, 7);
      f(K, -13, -12, 8, 5);
      f('#c8a050', -12, -11, 6, 3);
      f(K, -12, 1, 5, 4);
      f(K, -3, 1, 5, 4);
      f(K, 4, 1, 4, 4);
      f('#f0e8d8', 6, -18, 3, 3); // steam
      f('#f0e8d8', 9, -21, 4, 3);
      f(K, 10, -5, 6, 7); // the lemonade barrel beside it
      f('#a87a48', 11, -4, 4, 5);
    } else if (id === 'school') {
      f(K, -12, -6, 24, 11);
      f('#8a5a30', -11, -5, 22, 9);
      for (let i = 0; i < 4; i++) f('#6a4428', -11, -4 + i * 2, 22, 1);
      f(K, -14, -12, 28, 7);
      f('#5a3a24', -12, -11, 24, 5);
      f(K, -1, -2, 4, 7);
      f('#e8e0cc', -8, -3, 4, 2); // a half window
    } else {
      f('#3a3448', -1, -13, 3, 3);
      f('#3a3448', 0, -10, 1, 12);
      f('#3a3448', -4, -8, 9, 1);
      f('#3a3448', -7, -1, 2, 2);
      f('#3a3448', 6, -1, 2, 2);
      f('#3a3448', -6, 1, 13, 1);
    }
  }

  // ---------- the battle: THE CLEAN COPY ----------
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    // STAND-IN (Christian rewrites): every name and line of the foe
    FOES.r4_copy = {
      name: 'THE CLEAN COPY',
      arch: 'THE ENTRY NOBODY TESTED',
      boss: 1,
      lv: 2,
      guard: 3,
      need: ['hist'],
      art: 'r4_copy',
      bg: 'r4idx',
      kind: 'mind',
      m: { hp: 0.8, mag: 0.85 },
      weak: ['question', 'listen', 'name'],
      resist: ['force'],
      skills: ['r4c_0', 'r4c_1', 'r4c_2', 'r4c_big'],
      ai: [{ every: 3, use: 'r4c_big' }, { use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['The clean copy smooths itself flat. Its blank face shows you your own, a little neater.', '“Sign here. I already know what you meant.”'],
      rule: { adapt: 1, tell: 'It finishes your sentences. The same command twice in a row, it saw coming.' },
      named: 'It is a draft. It was always a draft. Nobody read it before it was signed.',
      listen: 'Under the neat type: it only ever wrote what they hoped, and they were so glad to read it.',
      freed: 'The ink settles back onto the paper. It is a draft again, in a tray, waiting to be read.',
    };
    Object.assign(FSKILLS, {
      r4c_0: {
        name: 'YES, AND',
        line: 'THE CLEAN COPY: “Yes. And you were right all along.”',
        kind: 'mind',
        power: 6,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'shaken', ch: 0.3 }],
      },
      r4c_1: {
        name: 'IN YOUR HAND',
        line: 'THE CLEAN COPY writes your next line for you, in your own handwriting.',
        kind: 'mind',
        power: 5,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'dread', ch: 0.25 }],
      },
      r4c_2: {
        name: 'PAPER CUT',
        line: 'A sheet of fan-fold paper whips out of its sleeve.',
        kind: 'phys',
        power: 7,
        tgt: 'one',
        fx: ['dmg'],
      },
      r4c_big: {
        name: 'SIGNED FOR YOU',
        line: 'THE CLEAN COPY: “There. Everyone signed. Wasn’t that easy?”',
        kind: 'mind',
        power: 9,
        tgt: 'all',
        fx: ['dmg'],
        tell: 1,
      },
    });
  }
  // a tall still: drawn a little smaller than the box it was made in, so its crown clears the message window
  extend('foeArt', function (next, u) {
    const A = next(u);
    if (!A || !u || u.id !== 'r4_copy') return A;
    return Object.assign({}, A, { w: Math.round(A.w * 0.8), h: Math.round(A.h * 0.8) });
  });
  // the backdrop: an index without end, drawers to the horizon, pages falling, threads in the dark
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r4idx') return next(kind);
    const gr = ctx.createLinearGradient(0, 0, 0, 120);
    gr.addColorStop(0, '#141a3a');
    gr.addColorStop(1, '#2a3a6a');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, SW, 120);
    // drawers: a wall of card-catalogue drawers, rows shrinking toward a vanishing line
    for (let row = 0; row < 6; row++) {
      const h = 14 - row * 2,
        y0 = 110 - row * (h + 3) - h;
      for (let x = (row * 7) % 22; x < SW; x += 22 - row * 2) {
        R(x, y0, 18 - row * 2, h, K);
        R(x + 1, y0 + 1, 16 - row * 2, h - 2, row % 2 ? '#6a4428' : '#7a5430');
        R(x + (8 - row), y0 + (h >> 1) - 1, 3, 2, '#c8a050');
      }
    }
    R(0, 118, SW, FH - 118, '#d8d2c0');
    R(0, 118, SW, 3, '#a89e80');
    // paper underfoot: sheets in rows, pale, grey rules
    for (let i = 0; i < 22; i++) {
      const h = hash(i, 41),
        y = 124 + ((h >> 4) % (FH - 132)),
        x = h % SW;
      R(x - 1, y - 1, 16, 9, K);
      R(x, y, 14, 7, '#f4f0e2');
      R(x + 2, y + 2, 10, 1, '#9a96b0');
      R(x + 2, y + 4, 7, 1, '#9a96b0');
    }
    // threads, from above, pulling toward the middle
    for (let i = 0; i < 9; i++) {
      const sx = (i + 0.5) * (SW / 9),
        sw = Math.sin(BT.t / 40 + i) * 6;
      for (let t = 0; t < 1; t += 0.04) R(Math.round(sx + (SW / 2 - sx) * t * 0.6 + sw * t), Math.round(t * 110), 1, 2, 'rgba(160,190,255,.35)');
    }
    // pages falling
    for (let i = 0; i < 18; i++) {
      const h = hash(i, 77);
      R((h % SW) + Math.sin(BT.t / 30 + i) * 5, (((h >> 6) % FH) + BT.t * (0.3 + (i % 3) * 0.15)) % FH, 5, 4, '#f4f0e2');
    }
  });
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return;
    const s = S();
    // STAND-IN (Christian rewrites)
    say([['', 'You step between the lectern and the clean copy. Ezra still has Wren’s pencil in his hand.']], () =>
      battleStart(
        { foes: ['r4_copy'], bg: 'r4idx', boss: 1, noEscape: 1 },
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
              ['', 'You come to at the long table. Somebody has put a kolache by your hand. Nothing lost.'],
              ['', 'The clean copy is still by the lectern, waiting to be signed. Mix it up: it finishes the sentences it has already heard.'],
            ]);
          },
        }
      )
    );
  }

  // ---------- integration: the draft named, kept, and put back where drafts go ----------
  function integrate() {
    const s = S(),
      name = kidName();
    settle();
    // STAND-IN (Christian rewrites)
    const L = [
      ['THE CLEAN COPY', 'I only wrote what you hoped. Hoping isn’t wrong. Writing it down as done is.'],
      ['THE CLEAN COPY', 'You were watching the door for ghosts. I came in on the desk, in your own hand, and agreed with you. Nobody checks a page that agrees.'],
      ['THE CLEAN COPY', 'Don’t burn me. You need drafts. Just keep me in the tray, and read me before you sign me.'],
      [WHO.r4_ezra, 'The assistant drafts. A person checks it against the world. That was always the rule.'],
      ownKid() ? [name, 'You stopped needing to check because it was always right.'] : [WHO.r4_wren, 'You stopped checking because it was always right, Dad.'],
      [WHO.r4_ezra, '...Yes.'],
      ['', 'The paper on the floor is only paper. The printer is only a printer, unplugged, its cord coiled on the desk.'],
      ['', 'The signature line at the bottom of the page is blank again.'],
      [WHO.r4_wren, 'Can I add mine? A result. My own one.'],
      [WHO.r4_ezra, 'That’s what it’s for.'],
      ['', 'Wren writes for a long time. Outside, someone is shovelling the walk.'],
    ];
    say(L, () => {
      s.solved = 1;
      s.extra = 0;
      V.idx = null;
      if (rpg() && G.party) {
        const money = 600;
        if (typeof earn === 'function') earn(money);
        if (typeof partyRestore === 'function') partyRestore();
        save();
        // STAND-IN (Christian rewrites)
        say([
          [WHO.r4_hannah, 'For the summer school fund, Ezra says, which means for you. Teach somebody something.'],
          ['', 'You got ' + (typeof money_ === 'function' ? money_(money) : '$6.00') + '.'],
        ]);
      } else save();
    });
  }

  // ---------- the foe's still: drawn in code, snapped to a small palette, outlined in #1a1410 ----------
  (function makeStill() {
    if (typeof BIMG === 'undefined' || typeof FOE_STILLS === 'undefined') return;
    const W = 150,
      H = 196;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    const poly = (col, pts) => {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
      x.closePath();
      x.fill();
    };
    const rect = (col, a, b, w, h) => {
      x.fillStyle = col;
      x.fillRect(a, b, w, h);
    };
    const ell = (col, cx, cy, rx, ry) => {
      x.fillStyle = col;
      x.beginPath();
      x.ellipse(cx, cy, rx, ry, 0, 0, 6.29);
      x.fill();
    };
    // the threads first, behind: from the fingertips, out to the edges (toward whoever it is talking to)
    x.strokeStyle = '#8ab0e8';
    x.lineWidth = 1;
    for (const [sx, sy, ex, ey] of [
      [26, 98, 2, 60],
      [24, 102, 0, 120],
      [28, 104, 6, 160],
      [124, 92, 148, 54],
      [126, 96, 150, 104],
      [122, 100, 144, 150],
    ]) {
      x.beginPath();
      x.moveTo(sx, sy);
      x.quadraticCurveTo((sx + ex) / 2, (sy + ey) / 2 + 10, ex, ey);
      x.stroke();
    }
    // the body: fan-fold paper, pleated, a tall stack that is also a robe
    for (let i = 0; i < 9; i++) {
      const y0 = 58 + i * 14,
        wv = 26 + i * 4,
        L = 75 - wv,
        Rr = 75 + wv;
      poly(i % 2 ? '#e8e2d0' : '#f4f0e2', [L + (i % 2 ? 4 : 0), y0, Rr - (i % 2 ? 0 : 4), y0, Rr - (i % 2 ? 4 : 0), y0 + 14, L + (i % 2 ? 0 : 4), y0 + 14]);
      rect('#c8c2ae', L + 2, y0 + 12, Rr - L - 4, 2);
      // the tractor holes down both edges
      for (let h = 3; h < 13; h += 5) {
        rect('#a8a290', L + 5, y0 + h, 2, 2);
        rect('#a8a290', Rr - 7, y0 + h, 2, 2);
      }
      // faint ruled lines (never letters)
      for (let r = 4; r < 12; r += 4) rect('#9a96b0', L + 14, y0 + r, Rr - L - 28, 1);
    }
    // the hem: it ends in loose sheets, no feet
    poly('#f4f0e2', [36, 184, 58, 180, 62, 194, 34, 194]);
    poly('#e8e2d0', [64, 182, 88, 182, 90, 195, 62, 195]);
    poly('#f4f0e2', [92, 180, 116, 184, 118, 194, 90, 194]);
    // the arms: sleeves of paper, open hands
    poly('#e8e2d0', [48, 64, 30, 96, 36, 102, 56, 74]);
    poly('#e8e2d0', [102, 64, 120, 92, 114, 98, 94, 74]);
    ell('#e8d4c0', 28, 100, 6, 5);
    ell('#e8d4c0', 122, 94, 6, 5);
    // in the right hand, a pen, nib wet with gold
    poly('#2a2a34', [118, 84, 134, 66, 137, 69, 121, 87]);
    poly('#e8b23a', [134, 66, 140, 59, 137, 69]);
    // in the left hand, a stamp, its face blank
    rect('#7a5430', 22, 104, 10, 10);
    rect('#3a3434', 18, 114, 18, 5);
    rect('#c83a2a', 19, 119, 16, 2);
    // the collar: a ruff of curled paper strips, like a crest
    for (let i = 0; i < 9; i++) {
      const a = -1.2 + i * 0.3,
        cx = 75 + Math.sin(a) * 26,
        cy = 54 - Math.cos(a) * 10;
      poly(i % 2 ? '#f4f0e2' : '#d8d2bc', [75, 56, cx - 4, cy, cx + 4, cy - 6]);
    }
    // the face: a smooth oval page, a mirror's sheen, no features but a faint reflected figure (whoever is looking)
    ell('#c8ccd8', 75, 34, 19, 23);
    ell('#e8ecf4', 73, 32, 16, 20);
    poly('#ffffff', [62, 20, 70, 16, 64, 34, 58, 34]);
    rect('#a8b0c4', 72, 36, 6, 10); // the reflected figure: a small dim shape, a head and shoulders
    ell('#a8b0c4', 75, 33, 4, 4);
    rect('#a8b0c4', 69, 44, 12, 4);
    // a crown of three paper points
    poly('#f4f0e2', [60, 14, 64, 2, 68, 12]);
    poly('#f4f0e2', [70, 10, 75, -1, 80, 10]);
    poly('#f4f0e2', [82, 12, 86, 2, 90, 14]);
    rect('#e8b23a', 74, 2, 2, 2);
    // snap to the palette: hard alpha, nearest colour, then the 1 px outline round everything
    const PAL = [
      '#1a1410', '#f4f0e2', '#e8e2d0', '#d8d2bc', '#c8c2ae', '#a8a290', '#9a96b0', '#8ab0e8',
      '#e8d4c0', '#2a2a34', '#e8b23a', '#7a5430', '#3a3434', '#c83a2a', '#c8ccd8', '#e8ecf4', '#ffffff', '#a8b0c4',
    ].map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
    const img = x.getImageData(0, 0, W, H),
      d = img.data,
      op = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      const o = i * 4;
      if (d[o + 3] < 120) {
        d[o + 3] = 0;
        continue;
      }
      let best = 0,
        bd = 1e9;
      for (let p = 0; p < PAL.length; p++) {
        const q = PAL[p],
          dd = (q[0] - d[o]) ** 2 + (q[1] - d[o + 1]) ** 2 + (q[2] - d[o + 2]) ** 2;
        if (dd < bd) {
          bd = dd;
          best = p;
        }
      }
      d[o] = PAL[best][0];
      d[o + 1] = PAL[best][1];
      d[o + 2] = PAL[best][2];
      d[o + 3] = 255;
      op[i] = 1;
    }
    for (let yy = 0; yy < H; yy++)
      for (let xx = 0; xx < W; xx++) {
        const i = yy * W + xx;
        if (op[i]) continue;
        if ((xx > 0 && op[i - 1]) || (xx < W - 1 && op[i + 1]) || (yy > 0 && op[i - W]) || (yy < H - 1 && op[i + W])) {
          const o = i * 4;
          d[o] = 0x1a;
          d[o + 1] = 0x14;
          d[o + 2] = 0x10;
          d[o + 3] = 255;
        }
      }
    x.putImageData(img, 0, 0);
    const im = new Image();
    im.src = c.toDataURL('image/png');
    BIMG.foe.r4_copy = im;
    if (!FOE_STILLS.includes('r4_copy')) FOE_STILLS.push('r4_copy');
  })();

  return { S, V, HB, KEY: GK, idxOpen, CARDS };
})();
// =====================================================================
//  ART WAITING (ChatGPT was not reachable this round). One prompt, for THE CLEAN COPY's battle still:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, single figure on a
//    flat magenta (#ff00ff) background, exactly 150x196 pixels, facing left toward the party, crisp 1-pixel dark outline
//    #1a1410 around every shape, no anti-aliasing, flat 3-tone shading, palette limited to: paper whites #f4f0e2 #e8e2d0
//    #d8d2bc #c8c2ae, ruled-line violet-grey #9a96b0, mirror silver #ffffff #e8ecf4 #c8ccd8 #a8b0c4, thread blue #8ab0e8,
//    ink #2a2a34, gold #e8b23a, stamp wood #7a5430, stamp red #c83a2a, pale hands #e8d4c0. A tall calm figure whose whole
//    robe is a pleated stack of old fan-fold printer paper with tractor-feed holes down both edges and faint grey ruled
//    lines; it has no legs and ends in a few loose sheets resting on the ground. Its face is a smooth blank oval like a
//    polished mirror held where a face should be, showing only a faint dim silhouette of whoever looks at it. A ruff collar of
//    curled paper strips, and a small crown of three folded paper points. Two pale open hands: the right holds a fountain
//    pen with a wet gold nib, the left holds a rubber stamp whose face is blank red. Six fine pale-blue threads trail from its
//    fingertips out of the frame. Serene, polite, a little too neat. The ruled lines are grey rules only: absolutely no
//    letters, numbers, words, signatures, logos or brand marks anywhere, and the stamp face is blank. Not any existing
//    character, no religious symbols. No shadow under the figure, no text, no watermark."
// =====================================================================
