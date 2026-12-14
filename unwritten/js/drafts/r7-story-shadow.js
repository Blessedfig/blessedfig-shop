'use strict';
// =====================================================================
//  DRAFT r7-story-shadow · "Signs that copy themselves" · Story Weaver Shadow (game bots, round 7, Stories, Dec 13, 2026)
//  Drift stage 2, the uncanny. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE.
//  The foe's name (THE COPY, "a copy of a copy") and the unseen servant (THE SIGN PAINTER) are working titles.
//
//  WHAT IT IS: overnight, the bookstore's own name has copied itself across Fifth Avenue. It only lands where a front has
//  no name of its own (writing fills every blank), so no real shop's name is ever covered: the copies sit on the nameless
//  fronts of the south side, from the empty corner across from the Fig Tree (801) over Clermont (737, 733) to 705, beside
//  the empty lot where 701 stood until April 2024. Each copy is a copy of the one before, so each is worse: letters drop
//  out ("The Blesed Fig Tree", "Th Blesed Fig Tre"...), the ink runs, the green is printed a pixel off itself. From the
//  Fig Tree's door you can watch letters walk off the bookstore's own label and across the street.
//  THE UNDO is reality: at each copied front, tell it what truly stood there, read at a source in town. Four fronts, four
//  sources in three places, so no one menu answers everything:
//    · 801 ← the museum (404 Superior): the 1922 History's list of firsts, "Brick building — The Dawley building, now
//      Fidelity Bank Building", and the Fidelity Savings Bank organized there in 1909.
//    · 737 ← the library (617 Clermont), the Sanborn map case: hardware in 1889 and 1904 in a two-story brick building,
//      gents' furnishings in 1909, confectionery in 1919.
//    · 733 ← the library, the Daily Journal on microfilm: the city gas office at 733 in 1977 (ADJ, Apr. 12, 1977, p. 11).
//    · 705 ← the building itself: around the corner, on 705's side wall facing the empty 701 lot, an old painted drugstore
//      sign (exposed by the 2024 collapse next door).
//  True facts about the wrong address slide off ("true, but next door": the 739 drugstore, the 813 hardware, the 707 fire).
//  A MADE-UP answer feeds it: the copy loves "it was always a bookstore", and one more front down the street gets the name.
//  A LESSER FICTION (the Grimms' elves and the shoemaker, 1812) works, for now: the copy peels off but leaves a green smudge,
//  and the thing it feeds is a little bigger. Reality lasts; the story costs.
//  THE FIGHT (THE STORY only): the peeled-off copies stack themselves up on the empty 701 lot, the corner where the city's
//  records burned in 1891 "because the city did not own a safe". THE COPY (a copy of a copy). Its rule, shown before the fight and
//  over its head every turn: IT COPIES THE LAST THING YOU DID AND DOES IT BACK TO YOU. ANYTHING YOU DO TWICE IN A ROW, IT
//  ALREADY HAS (it slides off). IT CANNOT COPY A TRUE ADDRESS. The addresses you restored are commands (UNDERSTAND menu),
//  each its own, so a reader cycles them and the copy fizzles; a STRIKE-masher gets their own STRIKE back, harder each time.
//  INTEGRATED, NOT DESTROYED: copying is how every hand learns its letters, and how a record survives a fire. It asks where
//  copies are kept, and goes to the library's microfilm drawer: one new reel, Fifth Avenue as it really reads today.
//  DOORS: (World side) a blank sign board on the empty corner at 801, waiting for whatever is really there. (Stories side)
//  the sign painter's stencil roll, left on the lot: the next cut-out is the county's own name, headed for the courthouse.
//
//  HOW TO REACH IT: /unwritten/?draft=r7-story-shadow, NEW GAME (THE STORY or EXPLORE TOWN). You start at the Fig Tree's
//  door; walk down (south) across Fifth. Face a green copy and press A. Sources: the library (Librarian > "Fifth Avenue
//  on file"), the museum (Volunteer > Look something up > "The 1922 History: firsts and Fifth Avenue"), and 705's east wall
//  (walk round the corner onto the empty lot and face the wall). When all four are clear, go to the empty lot at Superior.
//
//  RULES KEPT: state is one key in the save, G['draft:r7-story-shadow'] (the public game ignores it). Without the flag this
//  file never loads. No real clock. No business is a villain or renamed: copies land only on fronts with no name in the
//  game, and every real label stays drawn as it is; 802/808 (locked), 816 and 836 (earlier drafts) are not used. No owner
//  named. No new image files: the copies, the board and the backdrop are code; the foe still is built in code from the
//  game's own Narrator still, art pixel for art pixel (no scaling), outlined #1a1410. No quotes after 1930. Nothing romantic.
// =====================================================================
const DRAFT_R7SS = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const GK = 'draft:r7-story-shadow';
  const K = '#1a1410';
  const FOE = 'r7s_copy';
  const FIG = '#9fe0a0'; // the Fig Tree's own label green
  const FIGD = '#3c6a4a';
  const findB = addr => BLD.find(b => b && b.addr === addr && !b.name && b.door);
  // ---------- the four copied fronts, in the order the copy walked ----------
  // STAND-IN (Christian rewrites): every line about them
  const FRONTS = [
    { id: 'f801', addr: '801 5TH AVE', n: '801', copy: 'The Blessed Fig Tree', right: ['dawley', 'fidelity'], trade: 'BANK' },
    { id: 'f737', addr: '737 5TH AVE', n: '737', copy: 'The Blesed Fig Tree', right: ['hw737'], trade: 'HARDWARE' },
    { id: 'f733', addr: '733 5TH AVE', n: '733', copy: 'Th Blesed Fig Tre', right: ['gas733'], trade: 'CITY GAS OFFICE' },
    { id: 'f705', addr: '705 5TH AVE', n: '705', copy: 'Th Bl sed F g Tre', right: ['wall705'], trade: 'DRUGS' },
  ]
    .map(f => Object.assign(f, { b: findB(f.addr) }))
    .filter(f => f.b);
  if (FRONTS.length < 4) return null;
  // where a made-up answer sends the next copy (fronts with no name in the game, further down the street)
  const FED = ['710 5TH AVE', '700 5TH AVE', '841 5TH AVE', '611 5TH AVE', '607 5TH AVE']
    .map(findB)
    .filter(Boolean);
  const FEDCOPY = ['T  Bl s d F g Tr', 'T   l  d F   T e', 'T    l    F    e', '  e   l     g    ', '    .    .     .'];
  const byB = new Map(FRONTS.map(f => [f.b, f]));
  const B705 = FRONTS[3].b;

  // ---------- what is true, and where it is read ----------
  // Sources: claude/fifth-avenue-addresses.md and fifth-avenue-history.md. t: the note's title (no address in it).
  const FACTS = {
    dawley: {
      src: 'hist',
      addr: '801',
      t: 'The first brick building',
      s: 'The 1922 History’s list of firsts: “Brick building — The Dawley building, now Fidelity Bank Building.” That is 801 Fifth, the corner across from the bookstore.',
    },
    fidelity: {
      src: 'hist',
      addr: '801',
      t: 'A savings bank, 1909',
      s: 'The Fidelity Savings Bank was organized on Jan. 20, 1909, at 801 Fifth Avenue, and bought the building in June 1919.',
    },
    hw813: {
      src: 'hist',
      addr: '813',
      t: 'A hardware store since 1900',
      s: 'The 1922 History’s directory: Antigo Hardware at 813–815 Fifth Avenue, in business there since Sept. 1, 1900.',
    },
    hw737: {
      src: 'map',
      addr: '737',
      t: 'Hardware, then candy',
      s: 'The Sanborn maps: 737 Fifth, a two-story brick building. Hardware in 1889 and 1904, gents’ furnishings in 1909, a confectionery in 1919.',
    },
    drug739: {
      src: 'map',
      addr: '739',
      t: 'A drugstore on every map',
      s: 'The Sanborn maps: 739 Fifth, the corner of Clermont. A drugstore in 1889, 1904, 1909 and 1919.',
    },
    gas733: {
      src: 'film',
      addr: '733',
      t: 'The gas office, 1977',
      s: 'The Antigo Daily Journal, Apr. 12, 1977, page 11: the city gas office, at 733 Fifth Avenue.',
    },
    fire707: {
      src: 'film',
      addr: '707',
      t: 'A fire, 1980',
      s: 'The Antigo Daily Journal, Aug. 14, 1980: fire gutted the brick block at 707 Fifth, the old Antigo Telephone office. It was torn down five days later.',
    },
    rec1891: {
      src: 'film',
      addr: '701',
      t: 'The records, 1891',
      s: 'The Weekly News Item, Dec. 12, 1891: fire on the Superior corner burned the city’s records in the clerk’s stationery store, because “the city did not own a safe.”',
    },
    wall705: {
      src: 'wall',
      addr: '705',
      t: 'Old paint on a side wall',
      s: 'On 705’s own side wall, facing the empty lot: an old painted sign for a drugstore. It was hidden behind 701 until 701 came down in April 2024.',
    },
  };
  const SRC = {
    hist: 'The 1922 History (museum)',
    map: 'The Sanborn maps (library)',
    film: 'The Daily Journal reels (library)',
    wall: 'What you saw on a wall',
  };

  // ---------- saved state: one key in the save ----------
  const blank = () => ({ facts: {}, done: {}, smudge: {}, fed: 0, seen: 0, all: 0, solved: 0, won: 0, lost: 0, stencil: 0, board: 0, reel: 0 });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return s;
  }
  const save = () => typeof saveGame === 'function' && saveGame();
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const cleared = f => !!(S().done[f.id] || S().smudge[f.id]);
  const clearN = () => FRONTS.filter(cleared).length;
  const solved = () => !!S().solved;
  const live = f => !solved() && !cleared(f); // its copy is up
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const restoredFronts = () => FRONTS.filter(f => S().done[f.id]);
  const flashes = {}; // front id -> frames left of the old trade showing through (not saved)

  // ---------- drawing the copies (screen space, after the town's own labels) ----------
  function frontGeo(b) {
    const h = typeof bstyle === 'function' ? bstyle(b).h : 24;
    const x0 = (b.pxMin - camX) * T,
      x1 = (b.pxMax - camX) * T;
    // a north-facing front: its top edge, the parapet, is pyMin minus its height; a south-facing one: pyMax minus height
    const top = (b.face === 'N' ? b.pyMin : b.pyMax) * T - camY * T - h;
    return { x0, x1, top, cx: (b.door[0] + 0.5 - camX) * T, h };
  }
  function copyLabel(text, cx, y, gen) {
    ctx.font = SMALL;
    const w = Math.ceil(ctx.measureText(text).width) + 6,
      x = Math.round(Math.max(w / 2 + 2, Math.min(SW - w / 2 - 2, cx)) - w / 2),
      yy = Math.round(y);
    // a backing like the game's own labels, but torn along the bottom
    R(x, yy - 1, w, 9, 'rgba(10,12,30,.72)');
    for (let i = 0; i < w; i += 2) if ((i * 7 + gen * 3) % 5 < 2) R(x + i, yy + 8, 2, 1, 'rgba(10,12,30,.72)');
    // printed a pixel off itself (misregistration), then the green
    txt(text, x + w / 2 + 1, yy + 1, FIGD, 'center', SMALL);
    txt(text, x + w / 2, yy, FIG, 'center', SMALL);
    // ink running down from it, longer each generation
    for (let i = 0; i < 2 + gen; i++) {
      const dx = (i * 37 + gen * 11) % Math.max(4, w - 4),
        len = 2 + ((i * 5 + gen + (frame >> 5)) % (2 + gen * 2));
      R(x + 2 + dx, yy + 8, 1, len, FIG);
      R(x + 2 + dx, yy + 8 + len, 1, 1, FIGD);
    }
  }
  function signBoard(g, gen, smudged) {
    const w = Math.max(16, Math.min(g.x1 - g.x0 - 8, 64)),
      x = Math.round(g.cx - w / 2),
      y = Math.round(g.top) - 7;
    if (smudged) {
      // a lesser fiction's cost: a green smudge stays where the copy was
      R(x + 4, y + 2, w - 8, 2, 'rgba(159,224,160,.35)');
      R(x + 8, y + 4, 3, 2, 'rgba(159,224,160,.3)');
      return;
    }
    // the board, a little crooked: the right half sits a pixel lower (copied a pixel off)
    R(x - 1, y - 1, Math.ceil(w / 2) + 1, 7, K);
    R(x + Math.floor(w / 2), y, Math.ceil(w / 2) + 1, 7, K);
    R(x, y, Math.ceil(w / 2), 5, '#2e4a36');
    R(x + Math.floor(w / 2), y + 1, Math.ceil(w / 2), 5, '#2e4a36');
    R(x + 2, y + 2, w - 4, 1, gen < 3 ? FIG : FIGD);
    // the same drips as the label, from the board's lower edge
    for (let i = 0; i < gen + 1; i++) {
      const dx = (i * 13 + gen * 7) % Math.max(4, w - 2);
      R(x + 1 + dx, y + 6, 1, 1 + ((i + gen) % 3), FIG);
    }
  }
  function tradeFlash(g, f, t) {
    // for a moment after it's restored, the old trade shows through, in the plain lettering of a hundred years ago
    ctx.save();
    ctx.globalAlpha = Math.min(1, t / 30);
    ctx.font = SMALL;
    const w = Math.ceil(ctx.measureText(f.trade).width) + 8,
      x = Math.round(g.cx - w / 2),
      y = Math.round(g.top) - 20;
    R(x - 1, y - 1, w + 2, 12, K);
    R(x, y, w, 10, '#e8dcc0');
    txt(f.trade, g.cx, y + 1, '#3a2a1a', 'center', SMALL);
    ctx.restore();
  }
  const onScreen = g => g.x1 > -40 && g.x0 < SW + 40 && g.top > -40 && g.top < SH + 40;
  // under the bookstore's own label: a second, wet plate of its own name, printed a little off and slipping, peeling up
  // at one end. Only the Fig Tree's own name is ever copied here; nothing is stamped over any other shop.
  function figPlate() {
    const fig = BLD[TOWN.fig];
    if (!fig || !fig.door) return;
    const hF = bstyle(fig).h,
      cx = (fig.door[0] + 0.5 - camX) * T,
      y0 = (fig.pyMax - camY) * T - hF - 12; // where the game draws the real label
    if (cx < -80 || cx > SW + 80 || y0 < -30 || y0 > SH + 10) return;
    const text = 'The Blessed Fig Tree';
    ctx.font = SMALL;
    const w = Math.ceil(ctx.measureText(text).width) + 6,
      lx = Math.round(Math.max(w / 2 + 2, Math.min(SW - w / 2 - 2, cx)) - w / 2),
      slip = (frame >> 5) % 4, // it slides down a pixel at a time, then catches again
      y = Math.round(y0) + 10 + slip;
    R(lx + 1, y - 1, w, 9, 'rgba(10,12,30,.6)');
    // letter by letter, so the right end can peel up off the wall like wet paper
    let x = lx + 4;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i],
        cw = ctx.measureText(ch).width,
        lift = i > 15 ? -Math.min(4, (i - 15) + ((frame >> 5) % 2)) : 0; // the tail sags away from the wall, never over the real label
      txt(ch, Math.round(x + 1), y + 1 - lift, FIGD, 'left', SMALL);
      txt(ch, Math.round(x), y - lift, FIG, 'left', SMALL);
      x += cw;
    }
    for (let i = 0; i < 5; i++) {
      const dx = (i * 23 + 5) % (w - 6),
        len = 2 + ((i * 3 + (frame >> 4)) % 5);
      R(lx + 3 + dx, y + 8, 1, len, FIG);
      R(lx + 3 + dx, y + 8 + len, 1, 1, FIGD);
    }
  }
  // letters walking off the bookstore's own label, across the street, to the newest live copy
  function letterTrail() {
    const fig = BLD[TOWN.fig];
    if (!fig || !fig.door) return;
    const tgt = FRONTS.find(live);
    if (!tgt) return;
    const hF = bstyle(fig).h,
      fx = (fig.door[0] + 0.5 - camX) * T,
      fy = (fig.pyMax - camY) * T - hF + 2;
    const g = frontGeo(tgt.b),
      tx = g.cx,
      ty = g.top + 4;
    if (Math.hypot(fx - SW / 2, fy - SH / 2) > SW * 1.4) return;
    const L = 'TheBlessedFigTree';
    ctx.font = SMALL;
    for (let i = 0; i < 4; i++) {
      const ph = ((frame + i * 55) % 220) / 220,
        x = fx + (tx - fx) * ph + Math.sin(ph * 9 + i) * 6,
        y = fy + (ty - fy) * ph;
      if (x < -8 || x > SW + 8 || y < -8 || y > SH + 8) continue;
      ctx.globalAlpha = 0.35 + 0.65 * Math.sin(ph * Math.PI);
      txt(L[(i * 5 + (frame >> 6)) % L.length], Math.round(x), Math.round(y), FIG, 'center', SMALL);
    }
    ctx.globalAlpha = 1;
  }
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      const s = S();
      for (const [i, f] of FRONTS.entries()) {
        const g = frontGeo(f.b);
        if (!onScreen(g)) continue;
        if (live(f)) {
          signBoard(g, i + 1, false);
          copyLabel(f.copy, g.cx, g.top + 2, i + 1); // on the front itself, under its board, never in the row of real names
        } else if (s.smudge[f.id] && !s.done[f.id]) signBoard(g, i + 1, true);
        if (flashes[f.id] > 0) tradeFlash(g, f, flashes[f.id]--);
      }
      if (!solved())
        for (let i = 0; i < Math.min(s.fed, FED.length); i++) {
          const g = frontGeo(FED[i]);
          if (!onScreen(g)) continue;
          signBoard(g, 5 + i, false);
          copyLabel(FEDCOPY[i], g.cx, g.top + 2, 5 + i);
        }
      if (!solved()) {
        figPlate();
        letterTrail();
      }
      else if (s.board) blankBoard();
      if (clearN() >= FRONTS.length && !solved()) stackDraw();
    } catch (e) {}
  });

  // ---------- the empty 701 lot: where the peeled-off copies stack up, and where it stands ----------
  // on the Superior Street side of 705, where 701 stood until April 2024 (in the game, the strip of walk beside 705's east wall)
  const LOT = { x: B705.pxMax + 0.4, y: (B705.pyMin + B705.pyMax) / 2 + 0.5 };
  function stackDraw() {
    const X = Math.round((LOT.x - camX) * T),
      Y = Math.round((LOT.y - camY) * T);
    if (X < -60 || X > SW + 60 || Y < -80 || Y > SH + 60) return;
    R(X - 12, Y - 2, 26, 4, 'rgba(0,0,0,.25)');
    // boards stacked on end into the height of a person, each a copy of the one under it, swaying a pixel out of step
    for (let i = 0; i < 9; i++) {
      const sway = ((frame >> 4) + i) % 4 === 0 ? 1 : 0,
        w = 20 - (i % 3) * 2,
        y = Y - 6 - i * 5,
        x = X - w / 2 + sway + (i % 2);
      R(x - 1, y - 1, w + 2, 6, K);
      R(x, y, w, 4, '#2e4a36');
      R(x + 2, y + 1, w - 4 - (i % 4), 1, i % 3 ? FIG : FIGD);
    }
    // two dots where a face would be, copied from nothing
    R(X - 3, Y - 44, 2, 2, FIG);
    R(X + 2, Y - 44, 2, 2, FIG);
  }
  // the World side's door: after it's over, a blank sign board on the empty corner across from the bookstore
  function blankBoard() {
    const g = frontGeo(FRONTS[0].b);
    if (!onScreen(g)) return;
    const w = 30,
      x = Math.round(g.cx - w / 2),
      y = Math.round(g.top) - 8;
    R(x - 1, y - 1, w + 2, 8, K);
    R(x, y, w, 6, '#d8d0bc');
    R(x, y, w, 1, '#f0ead8');
    R(x + 3, y + 7, 1, 4, K);
    R(x + w - 4, y + 7, 1, 4, K);
  }

  // ---------- facing things on Fifth ----------
  const near705Wall = (x, y) => bldgAtM(x, y) === B705 && G.x + 0.5 >= B705.pxMax - 0.01;
  const atLot = (x, y) => Math.abs(x + 0.5 - LOT.x) < 0.9 && Math.abs(y + 0.5 - LOT.y) < 1.4 && bldgAtM(x, y) !== B705;
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y); // the bookstore's door is always its door
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      const s = S();
      // 705's side wall, from the empty lot
      if (near705Wall(x, y)) return wallLook();
      // the stack on the lot
      if (!solved() && clearN() >= FRONTS.length && atLot(x, y)) return rise();
      // the stencil roll, after
      if (solved() && !s.stencil && atLot(x, y)) return stencilLook();
      const b = bldgAtM(x, y);
      const f = b && byB.get(b);
      if (f && live(f)) return frontMenu(f);
      if (f && s.smudge[f.id] && !s.done[f.id]) return smudgeMenu(f);
      if (solved() && s.board && f === FRONTS[0]) return boardLook();
      const k = b ? FED.indexOf(b) : -1;
      if (k >= 0 && k < s.fed && !solved()) return fedLook(k);
    } catch (e) {}
    return next(x, y);
  });
  // first sight: a one-time line, once the kid can see the street
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    try {
      const s = S();
      if (!s.seen && !DLG && mode === 'walk' && G && !G.inside && !solved()) {
        const fig = BLD[TOWN.fig];
        if (fig && Math.abs(G.x + 0.5 - (fig.door[0] + 0.5)) < 7 && Math.abs(G.y - fig.pyMax) < 6) {
          s.seen = 1;
          save();
          // STAND-IN (Christian rewrites)
          say([
            ['', 'Something is wrong with the signs.'],
            ['', 'Across Fifth, on the corner that has no sign of its own: THE BLESSED FIG TREE. The bookstore’s name. The bookstore is right here behind you.'],
            ['', 'Letters are coming loose from the bookstore’s own name, one at a time, and walking across the street.'],
            ['', 'Past Clermont there’s another copy. And another. Each one a little worse than the one before.'],
          ]);
        }
      }
    } catch (e) {}
    return r;
  });

  // ---------- a copied front: what do you tell it? ----------
  function frontMenu(f) {
    const i = FRONTS.indexOf(f);
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The sign says ' + f.copy.toUpperCase() + '. The ink is still wet. ' + (i ? 'It’s a copy of the copy before it, and it’s lost letters on the way.' : 'It’s the bookstore’s name, on a corner that isn’t the bookstore.')],
        ['', 'Up close, it is waiting. Whatever you tell it this place is, it will believe.'],
      ],
      () =>
        ask('What stood here?', [
          { t: 'Tell it what really stood here', f: () => tellMenu(f) },
          { t: 'Make something up that sounds right', f: () => feed(f) },
          { t: 'Tell it a story instead', f: () => lesser(f) },
          { t: 'Leave it' },
        ])
    );
  }
  function held() {
    return Object.keys(FACTS).filter(id => S().facts[id]);
  }
  function tellMenu(f) {
    const h = held();
    if (!h.length) {
      // STAND-IN (Christian rewrites): where to look
      const hint =
        f.id === 'f705'
          ? 'This building’s own past is closer than that. Round the corner, on the side that faces the empty lot, something old shows through the brick.'
          : 'Somebody in town keeps the record. The library on Clermont has the old maps and the papers on film. The museum on Superior has the 1922 History.';
      return say([
        ['', 'You open your mouth and realise you don’t know one true thing about this building. Not one.'],
        ['', hint],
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
                .map(id => ({ t: FACTS[id].t, f: () => tell(f, id) }))
                .concat([{ t: 'Back', f: () => tellMenu(f) }])
            ),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  function tell(f, id) {
    const F2 = FACTS[id],
      s = S();
    if (!f.right.includes(id)) {
      // STAND-IN (Christian rewrites)
      const nextDoor = Math.abs(+F2.addr - +f.n) <= 4;
      return say([
        ['', 'You tell it: ' + F2.s],
        ['', 'It’s true. It just isn’t true here. ' + (nextDoor ? 'That was next door, at ' + F2.addr + '.' : 'That was ' + F2.addr + ' Fifth, and this is ' + f.n + '.') + ' The wet letters don’t even notice.'],
      ]);
    }
    s.done[f.id] = id;
    delete s.smudge[f.id];
    save();
    flashes[f.id] = 150;
    if (typeof tone === 'function') [392, 523.3, 659.3].forEach((fr, i) => tone(fr, 0.25, 'triangle', 0.025, i * 0.12));
    // STAND-IN (Christian rewrites)
    const BACK = {
      f801: 'The green letters stop. They let go of the corner all at once, like a coat sliding off a hook, and blow away down Fifth. For a moment you can almost see it: two brick rooms, a bank’s gold lettering in one window. The first brick on a street of wood.',
      f737: 'The copy slides down the front like snow off a roof. For a moment there are nail kegs in the window, and then jars of candy, and then just the front again, with nothing on it. A blank front is honest.',
      f733: 'The letters lift off and fold themselves up small. You picture somebody in 1977 paying a gas bill at a counter right there, counting out bills. Then it’s only the front, quiet, with no name on it.',
      f705: 'The copy peels away from the front, and the old paint on the side wall seems brighter for it, as if the building had been holding up its own true sign the whole time and nobody looked.',
    };
    say([['', 'You tell it: ' + F2.s], ['', BACK[f.id]]], afterClear);
  }
  function afterClear() {
    const left = FRONTS.length - clearN();
    // STAND-IN (Christian rewrites)
    if (left > 0) return say([['', left === 1 ? 'One copy left on the street.' : left + ' copies left on the street.']]);
    if (!S().all) {
      S().all = 1;
      save();
      say([
        ['', 'Down Fifth, at the corner of Superior, on the empty lot where 701 stood: the copies you peeled off are stacking themselves up.'],
        ['', 'Board on board, green on green, into the height of a person.'],
      ]);
    }
  }
  // a made-up answer: it loves it, and the name walks one more front down the street
  // STAND-IN (Christian rewrites): the made-up answers
  const MADE = [
    ['“It was always a bookstore. Everybody knows that.”', 'The letters drink it up. Always. Everybody. Those are its favourite words.'],
    ['“A famous writer lived upstairs once.”', 'The green gets brighter. It doesn’t ask which writer. It never asks.'],
    ['“It’s the oldest store in the state.”', 'The ink runs faster, happy. Oldest. State. It will say that on every front it can reach.'],
  ];
  function feed(f) {
    const s = S(),
      M = MADE[s.fed % MADE.length];
    const room = s.fed < FED.length;
    if (room) s.fed++;
    save();
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You say it like you know it: ' + M[0]],
      ['', M[1]],
      ['', room ? 'Somewhere further down Fifth, one more front with no name of its own now has the bookstore’s. Worse than the last.' : 'It has nowhere left to put it, so it just holds it, and gets heavier.'],
    ]);
  }
  // a lesser fiction: a true-enough old story, told honestly as a story. It works, for now, and leaves a mark.
  function lesser(f) {
    const s = S();
    s.smudge[f.id] = 1;
    save();
    // STAND-IN (Christian rewrites). The tale: the Brothers Grimm, "The Elves and the Shoemaker" (1812), in the game's own words.
    say(
      [
        ['', 'You tell it the old story instead: a shoemaker so poor he had leather for one last pair, and in the night, while he slept, someone came and finished the work, and finished it well.'],
        ['', 'The copy listens. It likes being the one who works at night. It peels off the front, slowly, to go and be that.'],
        ['', 'But a smudge of green stays behind where it was. A story isn’t the place. It only stood in for it.'],
      ],
      afterClear
    );
  }
  function smudgeMenu(f) {
    // STAND-IN (Christian rewrites)
    say([['', 'A green smudge where the copy was. The story got it off the sign. It didn’t put anything true back.']], () =>
      ask('The smudge:', [{ t: 'Tell it what really stood here', f: () => tellMenu(f) }, { t: 'Leave it' }])
    );
  }
  function fedLook(k) {
    // STAND-IN (Christian rewrites)
    say([
      ['', 'The bookstore’s name again, copied from a copy: ' + FEDCOPY[k].trim().replace(/\s+/g, ' ') + '.'],
      ['', 'Nobody ever stood here and said anything true to this one. It came from something you made up.'],
    ]);
  }
  function wallLook() {
    const s = S();
    const first = !s.facts.wall705;
    s.facts.wall705 = 1;
    save();
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The side wall of 705, facing the empty lot.'],
        ['', 'Under the weather, in old paint on the brick: a sign for a drugstore. Big letters, half gone, painted for people walking up Superior a long time ago.'],
        ['', 'It was hidden behind the building at 701 until 701 came down, in April 2024. Then the wall had its own sign again.'],
      ].concat(first ? [['', '(You write it in your notes: ' + FACTS.wall705.t + '.)']] : [])
    );
  }
  function boardLook() {
    // STAND-IN (Christian rewrites). The door back to the World side: what really stands at 801 now is still open.
    say([
      ['', 'On the corner across from the bookstore, where the first copy was, someone has put up a sign board. Blank. Primed white.'],
      ['', 'Nothing copies onto it. Whatever really goes on this corner, somebody who knows will have to write it.'],
    ]);
  }
  function stencilLook() {
    const s = S();
    s.stencil = 1;
    save();
    // STAND-IN (Christian rewrites). The thread for the Stories side: the seat.
    say([
      ['', 'On the lot, half under the snow: a sign painter’s stencil roll, the kind you lay on a board and dab through.'],
      ['', 'The bookstore’s name is cut into it, letter by letter, worn soft from use.'],
      ['', 'You unroll it further. The next cut-out is fresh, the edges still sharp: the county’s own name, LANGLADE COUNTY, and under it, in pencil, “for the courthouse.”'],
      ['', 'Somebody wants a bigger front.'],
    ]);
  }

  // ---------- the sources: the library, the museum (the wall is above) ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the librarian's and the volunteer's lines; the facts themselves are sourced
  function libFile() {
    const opts = [
      {
        t: 'Sanborn maps: the Clermont corner',
        f: () =>
          say(
            [
              ['', 'The fire-insurance maps, 1889 to 1919. Every building coloured by what it was made of, and labelled with what was sold inside.'],
              ['', 'The south side of Fifth, just past Clermont. 739, on the corner: a drugstore, on every map, all thirty years.'],
              ['', 'Next door, 737: a two-story brick building. Hardware in 1889, hardware in 1904. Gents’ furnishings in 1909. A confectionery in 1919.'],
              ['Librarian', 'Nails to neckties to candy. Same bricks.'],
            ].concat(note(['drug739', 'hw737'])),
            libFile
          ),
      },
      {
        t: 'Daily Journal, 1977',
        f: () =>
          say(
            [
              ['', 'You thread the reel. The Antigo Daily Journal, April 12, 1977, page 11.'],
              ['', 'A notice: the city gas office, at 733 Fifth Avenue.'],
            ].concat(note(['gas733'])),
            libFile
          ),
      },
      {
        t: 'Daily Journal, 1980',
        f: () =>
          say(
            [
              ['', 'August 14, 1980, the front page. Fire gutted one of downtown’s oldest buildings, the brick block at 707 Fifth, the old Antigo Telephone office.'],
              ['', 'August 19: it was torn down. Smoke had reached the photo shop next door, at 705.'],
            ].concat(note(['fire707'])),
            libFile
          ),
      },
      {
        t: 'Weekly News Item, 1891',
        f: () =>
          say(
            [
              ['', 'The Weekly News Item, December 12, 1891. Early Sunday morning, fire on the Superior corner of Fifth.'],
              ['', 'It spread to the stationery store of the city clerk, where the city’s records were kept. They burned because “the city did not own a safe.”'],
              ['Librarian', 'One copy of everything, in one building. You’d hope every town learned from that: keep a second copy of what matters, somewhere else.'],
            ].concat(note(['rec1891'])),
            libFile
          ),
      },
    ];
    if (solved())
      opts.push({ t: 'The newest reel', f: newestReel });
    opts.push({ t: 'That’s all' });
    ask('Librarian: Fifth Avenue on file. The Sanborn fire-insurance maps, and the old papers on microfilm.', opts);
  }
  function museumFirsts() {
    say(
      [
        ['Volunteer', 'The 1922 History keeps a list of the county’s firsts. The first brick building, let’s see...'],
        ['', '“Brick building — The Dawley building, now Fidelity Bank Building.”'],
        ['Volunteer', 'That’s 801 Fifth, the corner across from the bookstore. The Fidelity Savings Bank was organized there on January 20, 1909, and bought the building in 1919.'],
        ['', 'And from the directory of businesses: Antigo Hardware, at 813–815 Fifth, there since September 1, 1900.'],
      ].concat(note(['dawley', 'fidelity', 'hw813'])),
      typeof musLookUp === 'function' ? musLookUp : null
    );
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o.r7s)) {
        if (/^Librarian: Welcome in/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Fifth Avenue on file', f: libFile, r7s: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'The 1922 History: firsts and Fifth', f: museumFirsts, r7s: 1 });
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });
  // the copy's gift, after: a faithful copy of the street as it really reads today, kept apart
  function newestReel() {
    const s = S();
    s.reel = 1;
    save();
    // one entry per business: names are normalised (case, punctuation, "Co.", "Inc.") and a name that only extends
    // another (Harper's Mercantile / Harper's Mercantile Co.) counts once
    const norm = n => n.toLowerCase().replace(/[’'`.,&]/g, '').replace(/\b(co|inc|llc|company)\b/g, '').replace(/\s+/g, ' ').trim();
    const keys = [],
      names = [];
    for (const b of BLD) {
      if (!b || !b.name || !/^[78]\d\d 5TH AVE$/.test(b.addr || '')) continue;
      const k = norm(b.name);
      if (!k || keys.some(q => q === k || q.startsWith(k + ' ') || k.startsWith(q + ' '))) continue;
      keys.push(k);
      names.push(b.name);
    }
    // STAND-IN (Christian rewrites)
    say(
      [
        ['Librarian', 'This one turned up in the drawer this morning, labelled in a careful hand. Fifth Avenue, today. Every sign, copied exactly.'],
        ['', names.slice(0, 9).join(' · ') + ' ...'],
        ['Librarian', 'Somebody made a backup of the street. Filed it right. I don’t know who.'],
      ],
      libFile
    );
  }

  // ---------- neighbours notice (about one in three townsfolk near a live copy, until it's over) ----------
  // STAND-IN (Christian rewrites). Each a different way of seeing it, each ending in something the person does.
  const NOTICE = [
    ['Free advertising for the bookstore, I guess. ...Except somebody’s going to try to buy a book at the gas office.', 'She takes a picture of it to send to the bookstore.'],
    ['First thing Adam did was name things. A name’s not nothing. You don’t just paste one on.', 'He stops and reads every sign on the block, slowly, like he’s saying grace.'],
    ['A sign’s a promise to a stranger. That one’s a promise nobody made.', 'He writes the real address on his hand, to tell the city.'],
    ['Every sign’s a copy of some other sign, if you go back far enough. Who’s to say the first one was any more real?', 'She looks at the copy a long time. Then she goes to look up what was there first.'],
    ['Can’t help what somebody paints on a wall. Can help what I believe about it.', 'He walks on to the shop he meant to go to.'],
    ['My dad said you know a town by its signs. You know it better by what was there before them.', 'She heads off toward the museum.'],
    ['Looks like autocomplete. It just guesses the next sign from the last one, and gets more sure every time.', 'He puts his phone away and reads the street.'],
  ];
  if (typeof npcTalk === 'function') {
    extend('npcTalk', function (next, n) {
      try {
        if (n && n.tf && !solved() && G && !G.inside && (n.seed || 0) % 3 === 1 && FRONTS.some(f => live(f) && Math.abs(n.x - f.b.door[0]) < 16 && Math.abs(n.y - f.b.door[1]) < 9)) {
          const L = NOTICE[((n.seed || 0) >> 2) % NOTICE.length];
          const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
          return say([[w || '', L[0]], ['', L[1]]]);
        }
      } catch (e) {}
      return next(n);
    });
  }

  // ---------- it stands up ----------
  function rise() {
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The stack of copies turns to face you, all at once, every board a beat behind the one under it.'],
        ['', 'It has no picture of its own, so it has borrowed one: a storyteller with a quill and a book, copied, and copied, and copied, each one paler than the last. And green. The bookstore’s green.'],
        ['THE COPY', 'Why stop at one? One is fragile. One burns. Right here, on this corner, everything this town had written burned, because there was only one of it.'],
        ['THE COPY', 'I make sure there’s always another. Of everything. On everything. Isn’t that kind?'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    ask('THE COPY waits for you to do something, so it can do it too.', [
      { t: 'Face it', f: fight },
      { t: 'Not yet', f: () => say([['', 'It goes back to being a stack of boards. It will be here. There is always another one.']]) },
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, answered in words.
  function facePeaceful(said) {
    said = said || {};
    const addrs = restoredFronts();
    const opts = addrs.map(f => ({
      t: 'Say what stood at ' + f.n,
      f: () => {
        if (said.last === f.id) {
          // STAND-IN (Christian rewrites)
          return say([['THE COPY', FACTS[S().done[f.id]].t + '. ' + FACTS[S().done[f.id]].t + '. ' + FACTS[S().done[f.id]].t + '.'], ['', 'You said the same thing twice, and now it has it. It says it back to you flat, like a slogan. Say another.']], () => facePeaceful(said));
        }
        said[f.id] = 1;
        said.last = f.id;
        const n = addrs.filter(q => said[q.id]).length;
        if (n >= Math.min(3, addrs.length) && addrs.length) return say([['', 'It tries to copy ' + f.n + ' onto the next board. It won’t go. A true address only fits one place.']], integrate);
        return say([['', 'It tries to copy ' + f.n + ' onto the next board. It won’t go. A true address only fits one place. One more of its boards goes blank.']], () => facePeaceful(said));
      },
    }));
    if (!addrs.length)
      // only stories and made-up answers got it off the street: it has nothing true to choke on
      return say([['THE COPY', 'You never told me anything true. So there’s nothing here I can’t copy.'], ['', 'Bring one true address, from a source, to one of the fronts. Then come back.']]);
    // STAND-IN (Christian rewrites)
    ask('THE COPY says back whatever you say. What do you say?', opts.concat([{ t: 'Not yet', f: () => say([['', 'It waits. Copies are good at waiting.']]) }]));
  }

  // ---------- the battle: THE COPY ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r7s;
  // the addresses you restored are commands, one each (UNDERSTAND menu), only in this fight
  if (typeof ASPECTS !== 'undefined') ASPECTS.true = 'TRUE ADDRESS';
  const ADDR_SK = {
    f801: { name: '801: FIRST BRICK', line: '801 Fifth: the Dawley building, the first brick building in town.' },
    f737: { name: '737: HARDWARE', line: '737 Fifth: hardware, in 1889 and 1904.' },
    f733: { name: '733: GAS OFFICE', line: '733 Fifth: the city gas office, 1977.' },
    f705: { name: '705: DRUGSTORE SIGN', line: '705 Fifth: its own old drugstore sign, on its own wall.' },
  };
  if (typeof SKILLS !== 'undefined')
    for (const [fid, d] of Object.entries(ADDR_SK))
      SKILLS['r7s_' + fid] = {
        name: d.name,
        menu: 'und',
        tgt: 'foe',
        kind: 'mind',
        aspect: 'true',
        power: 14,
        anim: 'cast',
        fx: ['dmg'],
        r7addr: fid,
        desc: 'Say what truly stood at ' + fid.slice(1) + '. It can’t be copied. Free.',
      };
  const isAddr = sk => !!(sk && sk.r7addr);
  if (typeof memberSkills === 'function') {
    extend('memberSkills', function (next, id, menu) {
      const out = next(id, menu);
      try {
        if (inMine() && (!menu || menu === 'und')) for (const f of restoredFronts()) if (!out.includes('r7s_' + f.id)) out.unshift('r7s_' + f.id);
      } catch (e) {}
      return out;
    });
  }
  // STAND-IN (Christian rewrites): every name and line of the foe
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE COPY',
      arch: 'A COPY OF A COPY, THE NAME THAT FILLS EVERY BLANK',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['hist'],
      art: FOE,
      bg: 'r7street',
      kind: 'mind',
      m: { hp: 0.85, mag: 0.9, atk: 0.9 },
      weak: ['true'],
      resist: ['force'],
      absorb: [],
      skills: ['r7s_0', 'r7s_1', 'r7s_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE COPY stands up off the lot, board on board: a copy of a copy of a copy.', '“Go on. Do something. I’ll do it too.”'],
      rule: {
        tell: 'It copies the last thing you did and does it back to you. Anything you do twice in a row, it already has: it slides off. It cannot copy a TRUE ADDRESS (UNDERSTAND). Every fourth move it puts the name on everyone.',
      },
      named: 'A copy that forgot there was ever an original. It fills every blank with the nearest name.',
      listen: 'Under the scratch of the copying: a stationery store on fire, and the one copy of everything going up with it.',
      freed: 'The copies stop. What is left is careful, and quiet.',
    };
    Object.assign(FSKILLS, {
      r7s_0: {
        name: 'SAME NAME',
        line: 'THE COPY reads you the bookstore’s name. And again. And again.',
        kind: 'mind',
        power: 6,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'cliched', ch: 0.2 }],
      },
      r7s_1: {
        name: 'WET INK',
        line: 'A board slaps down on you, ink first.',
        kind: 'phys',
        power: 6,
        tgt: 'one',
        fx: ['dmg'],
      },
      r7s_big: {
        name: 'NEXT DOOR, AND THE NEXT',
        line: 'THE COPY: “Next door! And the next!” It prints the name on all of you.',
        kind: 'mind',
        power: 7,
        tgt: 'all',
        fx: ['dmg'],
        tell: 1,
      },
    });
  }
  // what each party command was, and whether it was the same as that fighter's last
  if (typeof startAction === 'function') {
    extend('startAction', function (next, a) {
      try {
        if (inMine() && a && a.u && a.u.side === 'p' && !a.counter && a.sk) {
          const key = a.item ? 'ITEM:' + a.item : a.sk.name;
          a.r7rep = a.u.r7last === key;
          a.u.r7last = key;
          BT.r7copy = { key, sk: a.sk, u: a.u, rep: a.r7rep };
        }
      } catch (e) {}
      return next(a);
    });
  }
  // twice in a row: it already has that copy, and it slides off (and its copy of it gets thicker)
  if (typeof FX !== 'undefined' && typeof extendMethod === 'function') {
    extendMethod(FX, 'dmg', function (next, c) {
      try {
        if (c && c.act && c.act.r7rep && isMine(c.t) && c.u && c.u.side === 'p') {
          const key = c.act.item ? 'ITEM:' + c.act.item : c.act.sk && c.act.sk.name;
          c.t.r7have = c.t.r7have || {};
          c.t.r7have[key] = (c.t.r7have[key] || 0) + 1;
          if (typeof pop === 'function') pop(c.t, 'IT ALREADY HAS THAT', '#9fe0a0');
          return;
        }
      } catch (e) {}
      return next.call(this, c);
    });
  }
  // its turn: the copy of your last move, at you; a true address won't copy; every fourth turn, the name on everyone
  function copyPlan(u) {
    if ((u.turn + 1) % 4 === 0) return { kind: 'big' };
    const c = BT.r7copy;
    if (!c) return { kind: 'own' };
    if (isAddr(c.sk) && !c.rep) return { kind: 'fizzle', c };
    const hits = (c.sk.fx || []).some(p => p === 'dmg' || (p && p.k === 'dmg')) && (c.sk.power || 0) > 0;
    if (hits || isAddr(c.sk)) return { kind: 'copy', c };
    return { kind: 'own' };
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      const plan = copyPlan(u);
      u.turn++;
      const P = livingParty();
      if (plan.kind === 'big') return { u, sk: FSKILLS.r7s_big, sid: 'r7s_big', tgts: foeTargets(u, FSKILLS.r7s_big) };
      if (plan.kind === 'own') {
        const sid = u.turn % 2 ? 'r7s_0' : 'r7s_1';
        return { u, sk: FSKILLS[sid], sid, tgts: foeTargets(u, FSKILLS[sid]) };
      }
      const c = plan.c;
      BT.r7copy = null; // it used up what it took from you
      if (plan.kind === 'fizzle') {
        const nm = c.sk.name.replace(/^\d+: /, '');
        // STAND-IN (Christian rewrites)
        return {
          u,
          sk: {
            name: 'COPY: ' + c.sk.name.slice(0, 3),
            line: 'It tries to copy “' + nm + '” onto you. A true address only fits one place. Nothing comes out.',
            tgt: 'self',
            quiet: 0,
            fx: ['none'],
          },
          tgts: [u],
        };
      }
      u.r7have = u.r7have || {};
      const have = (u.r7have[c.key] = (u.r7have[c.key] || 0) + 1);
      const tg = c.u && P.includes(c.u) ? c.u : P[0];
      const slogan = isAddr(c.sk);
      // STAND-IN (Christian rewrites)
      return {
        u,
        sk: {
          name: 'COPY: ' + (slogan ? 'SLOGAN' : c.sk.name),
          line: slogan
            ? 'You said it twice, so now it has it: it says “' + c.sk.name + '” back at you, flat, like a slogan.'
            : 'THE COPY does your ' + c.sk.name + ' back at you' + (have > 1 ? ', thicker than last time.' : '.'),
          kind: c.sk.kind === 'phys' ? 'phys' : 'mind',
          power: Math.round(Math.max(6, c.sk.power || 6) * (0.8 + 0.3 * have) * (c.sk.hits || 1)),
          tgt: 'one',
          fx: ['dmg'],
        },
        tgts: tg ? [tg] : [],
      };
    });
  }
  // over its head: what it is holding for its next turn (the rule, made readable)
  function tellText(u) {
    const p = copyPlan(u);
    if (p.kind === 'big') return 'NEXT: THE NAME ON EVERYONE';
    if (p.kind === 'fizzle') return 'IT CAN’T COPY ' + p.c.sk.name.slice(0, 3);
    if (p.kind === 'copy') return isAddr(p.c.sk) ? 'NEXT: YOUR SLOGAN' : 'NEXT: YOUR ' + p.c.sk.name;
    return 'GO ON. DO SOMETHING.';
  }
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        const [x, y] = foePos(u),
          A = foeArt(u),
          h = A ? A.h : 120,
          s = tellText(u);
        ctx.font = SMALL;
        // a board held out toward the party, clear of the message window and the turn bar
        const w = Math.ceil(ctx.measureText(s).width) + 10,
          aw = A ? A.w : 60,
          bx = Math.round(Math.max(2, x - aw / 2 - w + 18)),
          by = Math.round(Math.max(40, y - h * 0.72));
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, '#2e4a36');
        R(bx, by + 11, w, 1, FIGD);
        txt(s, bx + w / 2, by + 3, FIG, 'center', SMALL);
      } catch (e) {}
    });
  }
  // the backdrop: one storefront, copied down the street forever, the same green sign on each
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r7street') return next(kind);
      R(0, 0, SW, FH, '#141a30');
      for (let i = 0; i < 40; i++) {
        const hh = hash(i, 71);
        R(hh % SW, (hh >> 8) % 90, 1, 1, 'rgba(255,255,255,' + (0.3 + (hh % 5) / 10) + ')');
      }
      // fronts, receding to the right, each a copy of the last: same width, same sign, paler
      for (let i = 7; i >= 0; i--) {
        const k = 1 - i * 0.1,
          w = Math.round(58 * k),
          hgt = Math.round(70 * k),
          x = Math.round(8 + i * 46 * (0.8 + 0.2 * k)),
          base = 132 - i * 6;
        R(x - 1, base - hgt - 1, w + 2, hgt + 2, K);
        R(x, base - hgt, w, hgt, i % 2 ? '#5a3a30' : '#6a4434');
        R(x, base - hgt, w, 3, '#7a5444');
        // the sign board, green, one pixel lower each time
        const sy = base - hgt + 6 + i;
        R(x + 4, sy, w - 8, 7, K);
        R(x + 5, sy + 1, w - 10, 5, '#2e4a36');
        R(x + 7, sy + 3, Math.max(4, w - 14 - i * 3), 1, i < 4 ? FIG : FIGD);
        // a window and a door
        R(x + 5, base - Math.round(30 * k), Math.round(22 * k), Math.round(18 * k), '#e8c878');
        R(x + w - Math.round(16 * k), base - Math.round(28 * k), Math.round(10 * k), Math.round(28 * k), '#2a1c18');
      }
      // the street, with snow
      R(0, 132, SW, FH - 132, '#2a2c3a');
      R(0, 132, SW, 3, '#d8dce8');
      for (let y = 140; y < FH; y += 9) for (let x = (y * 7) % 23; x < SW; x += 23) R(x, y, 2, 1, 'rgba(220,226,240,.35)');
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    // lesser fictions and made-up answers cost something: it is bigger for each
    const extra = s.fed * 0.15 + Object.keys(s.smudge).filter(k => !s.done[k]).length * 0.1;
    FOES[FOE].m.hp = 0.85 * (1 + extra);
    battleStart(
      { foes: [FOE], bg: 'r7street', boss: 1, noEscape: 1, r7s: 1 },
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
            ['', 'You come to on the cold lot. Nothing is lost. The stack of boards is still there, waiting for you to do something.'],
            ['', 'Watch what it holds over its head. Whatever you do, it does. Twice in a row, it already has. Only the true addresses won’t copy.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: the copying, kept, where copies belong ----------
  function integrate() {
    const s = S();
    // STAND-IN (Christian rewrites)
    say(
      [
        ['THE COPY', 'Don’t burn me. That’s what happened to the last ones.'],
        ['THE COPY', 'Every hand in this town learned its letters by copying. Copybooks, a line at a time. I’m how anyone learns anything.'],
        ['THE COPY', 'I just never knew what was worth copying. So I copied whatever was nearest, onto whatever was blank.'],
        ['', 'It looks down Fifth at the fronts, plain again, each one its own.'],
        ['THE COPY', 'Where do they keep the copies of the true things? So one fire can’t take everything twice.'],
        ['', 'You tell it: the library. That’s where the old papers are kept.'],
        ['', 'It nods, a stack of boards nodding a beat behind each other. Then it goes up Superior toward Clermont, carefully, and doesn’t write on anything on the way.'],
      ],
      () => {
        s.solved = 1;
        s.board = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') {
          partyRestore();
          save();
        }
        const sm = FRONTS.filter(f => s.smudge[f.id] && !s.done[f.id]).length;
        // STAND-IN (Christian rewrites)
        say(
          [['', 'Every copy on Fifth is gone. The fronts are just fronts again.']].concat(
            sm ? [['', sm === 1 ? 'One front still carries a green smudge where a story stood in for what was true.' : sm + ' fronts still carry a green smudge where a story stood in for what was true.']] : []
          ).concat([['', 'Something is lying on the lot where it stood.']])
        );
      }
    );
  }

  // ---------- the foe's still: built in code from the game's own Narrator still, on its own pixel grid ----------
  // Three copies of the Narrator, art pixel for art pixel (no scaling, no smoothing), each a generation worse: the red
  // turned to the bookstore's green, fewer colours each time (each channel cut to fewer levels), toner dropout on a fixed
  // pattern, and a fresh 1 px #1a1410 outline round each. Back to front: the worst copy, the middle one, the best one, each
  // offset up and to the right of the one in front, like a stack of sheets fanned out.
  function degrade(src, w, h, gen) {
    const out = new Uint8ClampedArray(src.length);
    const lv = [0, 6, 4, 3][gen];
    const q = v => Math.round(Math.round((v / 255) * (lv - 1)) * (255 / (lv - 1)));
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const o = (y * w + x) * 4;
        if (src[o + 3] < 128) continue;
        let r = src[o],
          g = src[o + 1],
          b = src[o + 2];
        // red and purple robe toward the bookstore's green (swap red and green where red leads)
        if (r - g > 60 && r > g * 1.6 && r > b * 1.25) [r, g] = [Math.round(g * 0.8), Math.round(r * 0.85)]; // the robe, not the skin
        // each generation greyer
        const L = 0.3 * r + 0.59 * g + 0.11 * b,
          m = [0, 0, 0.6, 0.9][gen],
          dk = [1, 1, 0.82, 0.66][gen]; // each copy further back is greyer and darker, so the three read apart
        r = (r * (1 - m) + L * m) * dk;
        g = (g * (1 - m) + L * m) * dk;
        b = (b * (1 - m) + L * m) * dk;
        let c = [q(r), q(g), q(b)];
        // toner dropout: a fixed pattern, more each generation
        const hh = ((x * 73856093) ^ (y * 19349663)) >>> 0;
        if (gen > 1 && hh % [99, 99, 11, 6][gen] === 0) c = hh & 1 ? [0x1a, 0x14, 0x10] : [0xe8, 0xe0, 0xc8];
        out[o] = c[0];
        out[o + 1] = c[1];
        out[o + 2] = c[2];
        out[o + 3] = 255;
      }
    // the outline: every clear pixel touching the figure becomes #1a1410
    const op = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) op[i] = out[i * 4 + 3] ? 1 : 0;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (op[i]) continue;
        if ((x > 0 && op[i - 1]) || (x < w - 1 && op[i + 1]) || (y > 0 && op[i - w]) || (y < h - 1 && op[i + w])) {
          out[i * 4] = 0x1a;
          out[i * 4 + 1] = 0x14;
          out[i * 4 + 2] = 0x10;
          out[i * 4 + 3] = 255;
        }
      }
    return out;
  }
  function makeStill(im) {
    if (typeof BIMG === 'undefined' || typeof FOE_STILLS === 'undefined' || !im || !im.naturalWidth) return false;
    const w = im.naturalWidth,
      h = im.naturalHeight;
    const c0 = document.createElement('canvas');
    c0.width = w;
    c0.height = h;
    const g0 = c0.getContext('2d');
    g0.imageSmoothingEnabled = false;
    g0.drawImage(im, 0, 0);
    const src = g0.getImageData(0, 0, w, h).data;
    const OX = 30,
      OY = 4,
      W = w + 2 * OX + 2,
      H = h + 2 * OY + 2;
    const out = new Uint8ClampedArray(W * H * 4);
    // back to front: gen 3 (worst) furthest back, gen 1 in front
    [
      [3, 2 * OX + 1, 1],
      [2, OX + 1, OY + 1],
      [1, 1, 2 * OY + 1],
    ].forEach(([gen, ox, oy]) => {
      const d = degrade(src, w, h, gen);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const o = (y * w + x) * 4;
          if (!d[o + 3]) continue;
          const X = x + ox,
            Y = y + oy;
          if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
          const p = (Y * W + X) * 4;
          out[p] = d[o];
          out[p + 1] = d[o + 1];
          out[p + 2] = d[o + 2];
          out[p + 3] = 255;
        }
    });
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
  (function loadStill() {
    const base = typeof BIMG !== 'undefined' && BIMG.foe && BIMG.foe.narrator;
    if (base && base.complete && base.naturalWidth) return makeStill(base);
    const im = new Image();
    im.onload = () => makeStill(im);
    im.src = 'assets/battle/foes/narrator.png';
  })();

  return { S, FRONTS, FED, FACTS, KEY: GK, LOT, makeStill, copyPlan, tell: (fid, id) => tell(FRONTS.find(f => f.id === fid), id), fight, integrate, rise };
})();
// =====================================================================
//  ART WAITING (ChatGPT was not reachable this round). One prompt, for THE COPY's battle still:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, one figure on a flat
//    magenta (#ff00ff) background, exactly 200x210 pixels, crisp 1-pixel dark outline #1a1410 around every shape, no
//    anti-aliasing, flat 3-tone shading, at most 32 colours, facing left. Attach the game's Narrator still as the style and
//    pixel-size reference. A tall figure made of shop sign boards stacked on end, like a person built from planks, swaying
//    slightly out of step with itself. Every board is the same dark green sign with the same pale-green band where a name
//    would be, and each board is a slightly worse copy of the one below it: the band breaks up, the green greys, specks of
//    toner and bare paper show through. Two small pale-green dots for eyes near the top board. One arm is a long
//    sign-painter's brush dripping pale-green ink; the other hand holds a rolled paper stencil. Wet ink runs down the front
//    of every board in thin 1-pixel drips. Uncanny, polite, eager to repeat. Absolutely no letters, numbers, words, logos or
//    brand marks anywhere (the bands are blank). Not any existing character. No shadow under the figure, no text, no
//    watermark."
// =====================================================================
