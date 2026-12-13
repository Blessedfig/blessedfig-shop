'use strict';
// =====================================================================
//  DRAFT r3-story-shadow · "The Man Who Cut the North" · Story Weaver Shadow (game bots, round 3, Stories, Dec 13, 2026)
//  Assignment: "The first captured house you can see from the street." Drift stage 2, the uncanny.
//
//  WHAT IT IS: one ordinary white house on the 800 block of Sixth Avenue, a block south of the Fig Tree, is wrong from the
//  sidewalk. Someone is splitting wood behind it, steady as a clock, and nobody is there. A shadow lies across the street
//  in the shape of a man as tall as the house, with no man to cast it, and when the chop sounds its arm swings. A
//  fresh-cut stump as wide as the porch stands in the yard where no tree was, an axe sunk in it. Pine chips lie on the snow,
//  and a trail of them runs up Clermont to Fifth Avenue. At night the windows burn like a camp lantern and sawdust snows
//  UP off the roof. (Captured houses already exist, js/battle/captures.js: from the street they only glow. This is the first
//  one the street itself shows. It is kept out of that list so the two never overlap.)
//  INSIDE: the fiction made physical. An old man found a book on his porch with no name on it, a tall tale (THE MAN WHO
//  CUT THE NORTH, invented), and has been reading it aloud for days. His living room has become the cutover: stumps in the
//  carpet, sawdust on everything, and a shadow on the air above his chair taller than the ceiling. The tale talks through
//  him: one man cut the whole North in a winter, and when it was cut it stayed cut, because nobody in this county ever did
//  one thing together.
//  THE UNDO (reality, found and brought back by the player): the true count of the county's 1928 vote for a county forest
//  on the logged-off land: 4,486 yes (to 2,382 no). It is never shown in the house. It is where the public game already
//  keeps it: the NTC Wood Technology Center's instructor, 312 Forrest Ave ("The forests around Antigo"). Nothing new is put
//  in any real place. The daughter and the old man point at the tech college ("go ask the wood people, they'd know") but
//  never at the number. The player writes it on four number wheels. Any other number, the tale happily agrees with and grows (the book that only says yes).
//  THE FOE (THE STORY only): the true count cuts the tale down to the size of a man, and it steps out of the book to fight
//  for the room. THE TALL TALE, "the one who did it all": an anthropomorphized brag in a plaid shirt with a beard of wood
//  shavings, standing on its own open book. Rule: every telling makes it taller (it visibly grows on screen). In this
//  fight only, NAME IT becomes SAY THE COUNT (same slot and cost, harder hit, stops the growing): the fight is where the
//  real number is used. It is put back after the battle. Weak to NAME IT and QUESTION, resists FORCE. Level 2: a lone LV1 hero using UNDERSTAND
//  wins it in 7-10 turns with about half HP left (5 of 5 test runs); STRIKE alone loses, as with the Gavel. Sitting
//  down beside him BEFORE you know the count is allowed: the tale is too tall to see the top of, and you wake in the
//  armchair with nothing lost.
//  INTEGRATED, NOT DESTROYED: the tale asks not to be burned, only not to be shelved with the history. The kid from the
//  bookstore knows where it goes: 398.2, folk literature, with the tall tales, not 977.5 (Wisconsin history). The stumps
//  sink into the carpet; the book is a book. In EXPLORE TOWN (no battles) the true count alone brings it down to size and
//  the same scene plays.
//  DAIMON / THE SERVANTS (hinted, never stated): inside the book's back cover, in pencil written and erased many times:
//  "Who did it all?" and under it "You did. You did. You did." (Daimon: the book that only says yes.) Leaving the freed
//  house, a second book in plain brown paper waits on the porch rail, its tag reading only NEXT; it is gone when you look
//  up, and evenly spaced footprints go toward Fifth (the Ghostwriter, working title, who leaves ready-made selves; they
//  always warn first). Nothing stays glowing: once freed, the house, the yard and the street are plain again for good.
//  A THREAD TO REAL ANTIGO: the Wood Technology Center at NTC (the source), and the Langlade County
//  Forest itself: "a hundred and thirty thousand acres now, and it started with a vote. It's open to anybody."
//
//  HOW TO REACH IT: load /unwritten/?draft=r3-story-shadow, NEW GAME, then
//    EXPLORE TOWN: you start at the Fig Tree's door. Pine chips lie on the snow at the corner of Fifth and Clermont (a
//      few steps RIGHT). Walk east to Clermont, then DOWN (south) one block to Sixth Avenue, then LEFT (west) about 20
//      steps: the white house with the stump and the shadow across the street. Walk up to its door.
//    THE STORY: leave your room; you come out on Fifth by the store. Same way: Clermont south to Sixth, then west.
//  The source: NTC's Wood Technology Center, 312 Forrest Ave (east side of town; M for the map). Ask the instructor about
//  "The forests around Antigo". In EXPLORE TOWN the Robin never speaks a line: the wheels and the family say it.
//
//  RULES KEPT: draft state lives in the save itself under one namespaced key, G['draft:r3-story-shadow'] (the public game
//  ignores it; a public save simply has no key, and the draft starts it fresh). Nothing else in G is changed except what
//  the game's own reward calls do (cash, one kitchen item, the party's own battle results), as in captures.js. No real
//  clock drives anything; the drift here is the story beat itself and it is undone for good. The house is a real
//  outline from the town map but its address is never shown (the name box says A HOUSE, as captures.js does); the family
//  is invented and generic; no business, school, church or newspaper is touched. Every line is a STAND-IN for Christian.
//  No new image files: the stump, chips, shadow, foe still and battle backdrop are drawn in code in the house palette,
//  with the #1a1410 outline and no text in the art.
//
//  FACTS (all from the project docs or the game's own sourced text):
//   - Nov. 6, 1928: Langlade County voters approved a county forest reserve, 4,486 to 2,382. By April 1929 the county held
//     about 45,000 acres of tax-deeded land; logging from about 1860 to 1910 had stripped the north, and settlers who
//     farmed cutover land often failed. Today the county forest is 130,003 acres, 7th largest in the state, and open to
//     the public. (claude/potatoes-and-timber.md, "The cutover and the county forest", from the Forest History Association
//     of Wisconsin's Langlade County Forest history; the same vote is in the game's FOREST_TALK, js/core/industry.js.)
//   - The museum's existing logging case (js/core/museum.js, Dessureau 1922) says the pine went down the Wolf River and
//     the Eau Claire. The tale's brags use those two real rivers. The draft adds nothing to the museum.
//   - Dewey: 398.2 is folk literature (folk and fairy tales, legends, tall tales); 977.5 is Wisconsin history (the game's
//     own Dewey text, js/core/shops.js, says "Wisconsin history is around 977.5"). Standard DDC, solid public knowledge.
//   - INVENTED: the house's family, the book, its title, the tale and every line. The old man's father's vote is invented.
//  OPEN QUESTIONS (for Christian): is the tech college the right home for the fact, or should a closer real source (the
//  library's papers of Nov. 1928) carry it once a page is checked? Is a tall tale the right first genre (it is the one genre
//  that is honestly a lie told for fun, so it integrates cleanly)? Should the NEXT book lead to the second house at stage 3?
//  ART WAITING: one ChatGPT prompt at the bottom of this file.
// =====================================================================
const DRAFT_R3SS = (() => {
  const GK = 'draft:r3-story-shadow'; // the draft's one key inside the save
  const HID = 1882; // the house: a white two-storey with a porch on the 800 block of Sixth Avenue (address never shown)
  const HB = typeof BLD !== 'undefined' ? BLD.find(b => b.id === HID && b.type === 'house') : null;
  if (!HB || typeof extend !== 'function') return null;
  const DOOR = typeof outsideDoorM === 'function' ? outsideDoorM(HB) : [732, 995];
  const HX = (HB.pxMin + HB.pxMax) / 2, // the house's middle, in map cells
    HFRONT = HB.pyMax;
  const STUMP = [Math.round(HB.pxMax) + 1, Math.round(HFRONT) - 1]; // the yard stump: beside the porch, between the house and the pine
  const TRUE = 4486;
  const K = '#1a1410'; // the house outline
  const STUMPTOK = 'ǂ'; // a stump inside (a tile token used only in this house)
  // ---------- saved state: one key in the save; a public save has none and starts fresh ----------
  const blank = () => ({ seen: 0, read: 0, tries: 0, told: 0, lost: 0, won: 0, solved: 0, porch: 0, talks: {} });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return s;
  }
  const save = () => typeof saveGame === 'function' && saveGame();
  // ---------- what's on screen this session (not saved) ----------
  const V = {
    chop: 0, // frames since the last chop (the shadow's arm swings with it)
    boost: 0, // the tale grows a little when you feed it a wrong number
    dial: null, // the pencil and the number wheels
    flecks: [], // sawdust rising off the roof at night
    room: null, // the house's inside, once built
  };
  const solved = () => !!S().solved;
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const inHouse = () =>
    typeof G !== 'undefined' && G && G.inside && mode === 'inside' && G.inside.f === 'room' + HID;
  const kidName = () => (G && G.kid && G.kid.name) || 'You';
  // the player speaks only as THE STORY's own gamer. In EXPLORE TOWN (the Robin) the player never has a line: the numbers
  // speak from the wheels, and the family says the rest.
  const ownKid = () => rpg() && G && G.kid && G.kid.g !== 'robin';
  const me = (line, alt) => (ownKid() ? [kidName(), line] : ['', alt || 'The wheels read: ' + line]);
  const near = r => Math.abs(G.x - HX) < r && Math.abs(G.y - HFRONT) < r;

  // keep this house out of the random captured-house list (captures.js), so the two stories never stack
  if (typeof capBuild === 'function') {
    const cb = capBuild;
    capBuild = function () {
      const L = cb.apply(this, arguments);
      if (L && L.delete) L.delete(HID);
      return L;
    };
  }

  // ---------- sound: an axe with nobody on the end of it ----------
  function chopSound(v) {
    if (typeof tone !== 'function') return;
    tone(170, 0.05, 'square', v);
    tone(92, 0.1, 'triangle', v * 1.6, 0.012);
    tone(2600, 0.012, 'square', v * 0.35, 0.004);
  }
  function settle() {
    if (typeof tone !== 'function') return;
    // the room settling: a low falling figure that comes to rest on a plain chord
    [392, 329.6, 293.7, 261.6, 196, 261.6].forEach((f, i) => tone(f, 0.8, 'triangle', 0.02, i * 0.24));
  }

  // ---------- drawing helpers ----------
  const F = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  // the yard stump: as wide as the porch, rings on top, an axe sunk in it
  const ELL = (c, cx, cy, rx, ry) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(Math.round(cx), Math.round(cy), rx, ry, 0, 0, 6.29);
    ctx.fill();
  };
  function drawStump(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    ELL('rgba(0,0,0,.25)', x + 3, y - 2, 27, 6);
    // roots, splayed into the snow
    F(K, x - 26, y - 8, 9, 5);
    F('#6a4a2a', x - 25, y - 7, 7, 3);
    F(K, x + 17, y - 8, 10, 5);
    F('#6a4a2a', x + 18, y - 7, 8, 3);
    // the bark: a short round trunk, three tones
    ELL(K, x, y - 7, 21, 6);
    F(K, x - 21, y - 25, 43, 18);
    ELL('#7a5430', x, y - 7, 20, 5);
    F('#7a5430', x - 20, y - 25, 41, 18);
    F('#9a6e40', x - 20, y - 25, 7, 18);
    F('#5a3c20', x + 12, y - 25, 9, 18);
    for (let i = -16; i < 18; i += 5) F('#5a3c20', x + i, y - 22 + ((i * 7) & 3), 1, 12);
    // the cut top: pale fresh wood and its rings
    ELL(K, x, y - 25, 21, 7);
    ELL('#e8c890', x, y - 25, 20, 6);
    ELL('#d4b070', x, y - 25, 14, 4);
    ELL('#e8c890', x, y - 25, 9, 2.5);
    F('#b08850', x - 1, y - 26, 3, 2);
    // chips around its foot
    for (let i = 0; i < 10; i++) {
      const h = ((i + 3) * 2654435761) >>> 0;
      F(K, x - 31 + (h % 62), y - 4 + ((h >> 8) % 7), 5, 3);
      F(i % 3 ? '#e8d4a0' : '#c8a868', x - 30 + (h % 62), y - 3 + ((h >> 8) % 7), 3, 1);
    }
    // the axe: its blade sunk in the top, the handle leaning back toward the house
    F(K, x + 3, y - 31, 12, 6);
    F('#9aa0ac', x + 4, y - 30, 10, 4);
    F('#e4e8f0', x + 4, y - 30, 10, 1);
    for (let i = 0; i < 26; i++) {
      F(K, x + 8 + Math.round(i * 0.45) - 1, y - 32 - i, 4, 1);
      F(i % 6 ? '#a87a48' : '#7a5430', x + 8 + Math.round(i * 0.45), y - 32 - i, 2, 1);
    }
  }
  // pine chips on the snow: a handful, flat
  function drawChips(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    for (let i = 0; i < p.n; i++) {
      const h = ((p.x * 977 + p.y * 131 + i * 7919) * 2654435761) >>> 0;
      const cx = x - 10 + (h % 20),
        cy = y - 5 + ((h >> 9) % 9);
      F(K, cx - 1, cy - 1, 5, 3);
      F(i % 2 ? '#e8d4a0' : '#d4b070', cx, cy, 3, 1);
    }
  }
  // the shadow on the street: a man as tall as the house, lying the wrong way, with nobody to cast it.
  // Drawn small and blitted at 2x so its edge is pixel-stepped like everything else.
  let SHC = null;
  function shadowCanvas(swing, night) {
    if (!SHC) {
      SHC = document.createElement('canvas');
      SHC.width = 64;
      SHC.height = 110;
    }
    const c = SHC.getContext('2d');
    c.clearRect(0, 0, 64, 110);
    c.fillStyle = '#000';
    const cx = 32;
    // feet at the top (at the house), head at the bottom (out in the street): it lies away from the house
    c.fillRect(cx - 11, 0, 8, 40); // legs
    c.fillRect(cx + 3, 0, 8, 40);
    c.beginPath(); // torso, wider at the shoulders
    c.moveTo(cx - 13, 36);
    c.lineTo(cx + 13, 36);
    c.lineTo(cx + 17, 70);
    c.lineTo(cx - 17, 70);
    c.closePath();
    c.fill();
    c.fillRect(cx - 5, 68, 10, 5); // neck
    c.beginPath();
    c.ellipse(cx, 80, 9, 10, 0, 0, 6.29); // head
    c.fill();
    c.fillRect(cx - 10, 86, 20, 6); // the cap
    c.fillRect(cx - 2, 92, 4, 4);
    c.beginPath(); // the left arm, hanging
    c.moveTo(cx - 17, 66);
    c.lineTo(cx - 23, 40);
    c.lineTo(cx - 17, 38);
    c.lineTo(cx - 12, 62);
    c.fill();
    // the right arm and the axe: it swings when the chop sounds
    const a = -0.35 + swing * 1.9; // radians from straight along the body toward the head
    c.save();
    c.translate(cx + 15, 66);
    c.rotate(-a);
    c.fillRect(-3, -30, 6, 30);
    c.fillRect(-1, -58, 3, 30); // the handle
    c.fillRect(-1, -64, 12, 10); // the head
    c.restore();
    return SHC;
  }
  function drawShadow(p) {
    const night = typeof SKY !== 'undefined' && SKY.d > 0.5;
    const swing = V.chop < 12 ? 1 - V.chop / 12 : V.chop < 40 ? (V.chop - 12) / 28 : 1; // down on the chop, then up again
    const cv = shadowCanvas(Math.min(1, swing), night);
    const x = Math.round(p.x * T) - 64,
      y = Math.round(p.y * T);
    const sway = Math.round(Math.sin(frame / 50) * 2);
    ctx.save();
    ctx.globalAlpha = (night ? 0.34 : 0.26) + V.boost * 0.002;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cv, x + sway, y, 128, 220);
    ctx.restore();
  }
  // a fleck of sawdust rising at night
  function drawFleck(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.d.y * T);
    F('#f0dca0', x, y, 2, 2);
  }

  // ---------- the street: what is on it while the house is caught ----------
  // the chip trail: from the corner of Fifth and Clermont down Clermont to Sixth, then west along Sixth to the house
  const TRAIL = [];
  for (let y = 963; y <= 994; y += 4.3) TRAIL.push([752.6 + ((y * 3) % 1.2), y + 0.6, 2]);
  for (let x = 750; x > HX + 5; x -= 3.4) TRAIL.push([x, 996.7 + ((x * 7) % 0.6), 3]);
  const YARD = [
    [HX - 1.4, HFRONT + 0.9, 4],
    [HX + 1.2, HFRONT + 1.4, 3],
    [STUMP[0] - 0.6, HFRONT + 1.2, 5],
    [HX - 0.2, HFRONT + 2.6, 3],
    [HX + 2.6, HFRONT + 2.2, 4],
  ];
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside() || solved()) return v;
    const vx0 = camX - 3,
      vx1 = camX + SW / T + 3,
      vy0 = camY - 2,
      vy1 = camY + SH / T + 8,
      on = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
    if (vx1 < HX - 40 || vx0 > 760 || vy1 < 958 || vy0 > 1010) return v;
    const add = [];
    for (const [x, y, n] of TRAIL.concat(YARD)) if (on(x, y)) add.push({ k: 'r3Chips', x, y, n });
    if (on(STUMP[0] + 0.5, STUMP[1] + 0.9)) add.push({ k: 'r3Stump', x: STUMP[0] + 0.5, y: STUMP[1] + 0.9 });
    if (on(HX, HFRONT + 3)) add.push({ k: 'r3Shadow', x: HX, y: HFRONT + 0.32 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    switch (p.k) {
      case 'r3Stump':
        return drawStump(p);
      case 'r3Chips':
        return drawChips(p);
      case 'r3Shadow':
        return drawShadow(p);
      case 'r3Fleck':
        return drawFleck(p);
    }
    return next(p);
  });
  // at night the windows burn like a camp lantern, steady and too warm (stage 2: the uncanny). Never after the house is freed.
  extend('drawNight', function (next, ...a) {
    const r = next(...a);
    if (!outside() || solved() || typeof SKY === 'undefined' || !(SKY.d > 0.2) || !near(16)) return r;
    if (typeof glowImg !== 'function') return r;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sc = ctx.canvas.width / SW;
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.2) / 0.4) * (0.6 + 0.12 * Math.sin(frame / 9) * Math.sin(frame / 23));
    for (const dx of [-0.7, 0.9]) {
      const sx = (HX + dx - camX) * T,
        sy = (HFRONT - 1.2 - camY) * T;
      ctx.drawImage(glowImg(20, 'rgba(255,170,80,A)'), sx - 20, sy - 20);
    }
    // sawdust snowing UP off the roof, lit from below
    ctx.globalAlpha = 0.9;
    for (const d of V.flecks) F('#ffe8a8', (d.x - camX) * T, (d.y - camY) * T, 3, 2);
    ctx.restore();
    return r;
  });
  extend('solidM', function (next, mx, my) {
    if (typeof G !== 'undefined' && G && !G.inside && !solved() && mx === STUMP[0] && my === STUMP[1]) return true;
    return next(mx, my);
  });

  // ---------- the walk: the chop, the rising sawdust, the name box ----------
  extendMethod(MODES.walk, 'update', function (next) {
    if (typeof G === 'undefined' || !G || G.inside) return next.call(this);
    if (!solved()) {
      V.chop++;
      if (V.boost > 0) V.boost--;
      // a chop every two and a half seconds, heard from about a block away; louder near
      const dx = Math.abs(G.x - HX),
        dy = Math.abs(G.y - HFRONT);
      const far = Math.max(dx, dy * 1.2);
      if (V.chop >= 150) {
        V.chop = 0;
        if (far < 46 && !DLG) chopSound(0.03 * Math.max(0.12, 1 - far / 46));
      }
      if (typeof SKY !== 'undefined' && SKY.d > 0.4 && near(14)) {
        if (frame % 9 === 0 && V.flecks.length < 18)
          V.flecks.push({ x: HX - 1.1 + Math.random() * 2.4, y: HFRONT - 1.6, vy: 0.012 + Math.random() * 0.01 });
        for (const d of V.flecks) {
          d.y -= d.vy;
          d.x += Math.sin(d.y * 3) * 0.006;
        }
        V.flecks = V.flecks.filter(d => d.y > HFRONT - 6);
      } else V.flecks = [];
    }
    return next.call(this);
  });
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return;
    try {
      // the name box at the top left: this house shows only "A HOUSE", never its address (as captures.js does)
      const b = !DLG && bldgAtM(...facing());
      if (b === HB) {
        ctx.font = SMALL;
        const w = ctx.measureText(b.addr || '').width + 10;
        R(3, 3, w + 2, 16, '#000');
        win(4, 4, Math.max(ctx.measureText('A HOUSE').width + 10, w), 14);
        txt('A HOUSE', 9, 8, '#fff', 'left', SMALL);
      }
    } catch (e) {}
  });
  // looking: the stump, the house
  extend('lookAt', function (next, x, y) {
    if (!outside() || solved()) return next(x, y);
    if (x === STUMP[0] && y === STUMP[1]) {
      S().seen = 1;
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'A stump as wide as the porch, cut this morning by the look of it. There was no tree here yesterday.'],
        ['', 'An axe is sunk in it up to the eye. The handle is warm, as if someone just let go.'],
      ]);
    }
    const b = typeof bldgAtM === 'function' ? bldgAtM(x, y) : null;
    if (b === HB) {
      S().seen = 1;
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'A HOUSE'],
        ['', 'Behind it, someone is splitting wood, steady as a clock. There is nobody behind it.'],
        ['', 'The shadow on the snow is the shape of a man as tall as the house.'],
      ]);
    }
    return next(x, y);
  });
  // neighbors who pass near it notice (about one in three, until it is freed)
  // STAND-IN (Christian rewrites)
  const NOTICE = [
    'Hear that? Somebody’s splitting wood over on Sixth. Every couple of seconds. In this cold.',
    'There’s wood chips all the way down Clermont. Fresh ones. Smells like pine. Nobody I know burns pine.',
    'My dog won’t walk past that white house on Sixth. Sits right down on the sidewalk.',
    'There was never a tree in that yard. I’d know. I shovel past it every morning.',
  ];
  extend('npcTalk', function (next, n) {
    if (n && n.tf && !solved() && typeof G !== 'undefined' && G && !G.inside && (n.seed || 0) % 3 === 2) {
      const inFifth = n.x > 742 && n.x < 762 && n.y > 950 && n.y < 966,
        inSixth = n.x > HX - 14 && n.x < 758 && n.y > 990 && n.y < 1004;
      if (inFifth || inSixth) {
        const who = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
        return say([[who || '', NOTICE[(n.seed >> 2) % NOTICE.length]]]);
      }
    }
    return next(n);
  });

  // ---------- the family (invented, generic) ----------
  if (typeof FOLKS !== 'undefined') {
    FOLKS.r3_oldman = {
      skin: '#e8b890',
      hair: '#d8d4cc',
      shirt: '#a8322a',
      shirt2: '#1e1a1a',
      pants: '#4a4a52',
      shoes: '#5a3a24',
      glasses: 1,
      look: { age: 'elder', top: 'flannel', hs: 'bald', beard: 2 },
    };
    FOLKS.r3_daughter = {
      skin: '#e8b890',
      hair: '#7a5a3a',
      shirt: '#5a7a9a',
      shirt2: '#4a6a8a',
      pants: '#3a3a44',
      shoes: '#2a2224',
      look: { age: 'adult', hs: 'ponytail', top: 'polo' },
    };
  }

  // ---------- inside: the cutover in the living room ----------
  extend('homeLayout', function (next, ...args) {
    const [Fm] = args;
    const r = next.apply(this, args);
    if (!Fm || !Fm.b || Fm.b.id !== HID) return r;
    Fm.r3 = 1;
    V.room = Fm;
    const hh = Fm.hh;
    // whoever the random layout put at home steps out: this family is home
    Fm.npcs = Fm.npcs.filter(n => {
      if (/^h_res/.test(n.folk)) {
        if (Fm.R[n.y] && Fm.R[n.y][n.x] === 'N') Fm.R[n.y][n.x] = '.';
        return false;
      }
      return true;
    });
    const living = (hh && hh.rooms.find(q => q.type === 'living')) || (hh && hh.rooms[0]);
    // the old man: in his chair, by the sofa
    const seat = hh && [...hh.M.values()].find(m => m.t === 'h_arm' || m.t === 'h_sofa');
    const ox = seat ? seat.ax + (seat.w || 1) : living ? Math.round((living.x0 + living.x1) / 2) : Fm.ex,
      oy = seat ? seat.ay : living ? living.y0 + 1 : Fm.ey - 3;
    hookNpc(Fm, 'r3_oldman', ox, oy, null, 'Old man');
    const old = Fm.npcs[Fm.npcs.length - 1];
    if (old && old.folk === 'r3_oldman') {
      old.talk = () => oldTalk();
      V.old = old;
    }
    // his daughter: just inside the door
    hookNpc(Fm, 'r3_daughter', Math.min(Fm.W - 2, Fm.ex + 1), Math.max(1, Fm.ey - 1), null, 'His daughter');
    const dau = Fm.npcs[Fm.npcs.length - 1];
    if (dau && dau.folk === 'r3_daughter') dau.talk = () => daughterTalk();
    // the stumps go in on first entry (below); the daughter keeps clear of the doorway the player walks in through
    // the stumps: a few, in the living room, never cutting anyone off from the door or the family
    Fm.r3living = living; // the stumps go in when the room is first entered, after the room check has settled its paths
    return r;
  });
  function reachAll(Fm) {
    // every walkable cell, and a cell beside each person, still reachable from the door?
    const W = Fm.W,
      H = Fm.H,
      seen = new Set([Fm.ex + ',' + Fm.ey]),
      q = [[Fm.ex, Fm.ey]];
    while (q.length) {
      const [u, v] = q.pop();
      for (const [a, c] of [
        [u + 1, v],
        [u - 1, v],
        [u, v + 1],
        [u, v - 1],
      ]) {
        const k = a + ',' + c;
        if (a < 0 || c < 0 || a >= W || c >= H || seen.has(k) || !ROOM_WALK.has(Fm.R[c][a])) continue;
        seen.add(k);
        q.push([a, c]);
      }
    }
    return seen;
  }
  function placeStumps(Fm, living) {
    const hh = Fm.hh,
      before = reachAll(Fm);
    const rooms = hh.rooms.filter(q => q === living || q.type === 'kitchen' || q.type === 'dining');
    const cells = [];
    for (const rm of rooms)
      for (let v = rm.y0; v <= rm.y1; v++)
        for (let u = rm.x0; u <= rm.x1; u++) if (Fm.R[v] && Fm.R[v][u] === '.') cells.push([u, v, rm === living ? 0 : 1]);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    cells.sort((p, q) => p[2] - q[2] || rnd() - 0.5); // the living room first
    const placed = [];
    const npcOk = () =>
      Fm.npcs.every(n =>
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(([a, c]) => ROOM_WALK.has(roomT(Fm, n.x + a, n.y + c)))
      );
    for (const [u, v] of cells) {
      if (placed.length >= 4) break;
      if (u === Fm.ex && Math.abs(v - Fm.ey) <= 2) continue; // not in the doorway
      if (placed.some(([a, c]) => Math.abs(a - u) + Math.abs(c - v) <= 1)) continue;
      Fm.R[v][u] = STUMPTOK;
      const after = reachAll(Fm);
      let ok = npcOk();
      for (const k of before) if (ok && k !== u + ',' + v && !after.has(k)) ok = false;
      if (ok) {
        placed.push([u, v]);
        before.delete(u + ',' + v);
      } else Fm.R[v][u] = '.';
    }
    Fm.r3stumps = placed;
  }
  // stumps are solid until the tale lets go; then they are just floor
  extend('roomFree', function (next, Fm, x, y) {
    if (Fm && Fm.r3 && roomT(Fm, x, y) === STUMPTOK) return solved() && !roomNpcAt(Fm, x, y);
    return next(Fm, x, y);
  });
  extend('roomProp', function (next, Fm, t, x, y) {
    if (t !== STUMPTOK) return next(Fm, t, x, y);
    if (solved()) return;
    const X = QX + x * 24 + 12,
      Y = QY + y * 24 + 20;
    ELL('rgba(0,0,0,.25)', X + 1, Y, 12, 3);
    ELL(K, X, Y - 2, 11, 4);
    F(K, X - 11, Y - 14, 22, 12);
    ELL('#7a5430', X, Y - 2, 10, 3);
    F('#7a5430', X - 10, Y - 14, 20, 12);
    F('#9a6e40', X - 10, Y - 14, 4, 12);
    F('#5a3c20', X + 6, Y - 14, 4, 12);
    ELL(K, X, Y - 14, 11, 4.5);
    ELL('#e8c890', X, Y - 14, 10, 3.5);
    ELL('#d4b070', X, Y - 14, 6, 2);
    F('#b08850', X - 1, Y - 15, 2, 1);
  });
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    const r = next(Fm, t, x, y);
    if (Fm && Fm.r3 && !solved() && Fm.hh && Fm.hh.Z) {
      const z = Fm.hh.Z[y * Fm.W + x],
        room = z >= 0 ? Fm.hh.rooms[z] : null;
      if (room && (room.type === 'living' || room.type === 'kitchen')) {
        const h = ((x * 7919 + y * 104729) * 2654435761) >>> 0;
        qp('#e8d4a0', x * 24 + (h % 20), y * 24 + ((h >> 7) % 20), 3, 2);
        qp('#d4b070', x * 24 + ((h >> 11) % 20), y * 24 + ((h >> 15) % 20), 2, 1);
        if (h % 3 === 0) qp('#e8d4a0', x * 24 + ((h >> 3) % 22), y * 24 + ((h >> 19) % 22), 2, 2);
      }
    }
    return r;
  });
  extend('roomLook', function (next, Fm, x, y, t) {
    if (Fm && Fm.r3 && t === STUMPTOK && !solved())
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'A stump, fresh-cut, standing in the living room carpet. Too many rings to count.'],
        ['', 'It smells like pine. The house is built of something else.'],
      ]);
    return next(Fm, x, y, t);
  });
  // the tale's shadow on the air above his chair, taller than the ceiling, and sawdust drifting down through the room
  extend('roomPaint', function (next, Fm, ...a) {
    const r = next(Fm, ...a);
    if (!Fm || !Fm.r3 || solved() || !V.old) return r;
    const o = V.old,
      bx = QX + o.x * 24 - 16,
      by = QY + o.y * 24 + 4;
    const told = S().told;
    const hgt = told ? 70 : 150 + Math.min(60, V.boost),
      sway = Math.sin(frame / 40) * 3;
    ctx.save();
    ctx.globalAlpha = told ? 0.22 : 0.42;
    ctx.fillStyle = '#140804';
    ctx.beginPath();
    ctx.moveTo(bx - hgt * 0.16 + sway, by - hgt * 0.55);
    ctx.lineTo(bx + hgt * 0.16 + sway, by - hgt * 0.55);
    ctx.lineTo(bx + hgt * 0.12, by);
    ctx.lineTo(bx - hgt * 0.12, by);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(bx + sway * 1.3, by - hgt * 0.68, hgt * 0.1, hgt * 0.12, 0, 0, 6.29);
    ctx.fill();
    // the axe, held up over the shoulder
    ctx.fillRect(bx + hgt * 0.15 + sway, by - hgt * 0.95, Math.max(2, hgt * 0.02), hgt * 0.45);
    ctx.fillRect(bx + hgt * 0.15 + sway, by - hgt * 0.97, hgt * 0.1, hgt * 0.07);
    ctx.restore();
    for (let i = 0; i < 14; i++) {
      const h = (i * 2654435761) >>> 0,
        x = (h % SW) + Math.sin(frame / 60 + i) * 6,
        y = ((h >> 8) % SH) + ((frame * (0.3 + (i % 4) * 0.1)) % SH);
      F('rgba(240,220,160,.55)', x, y % SH, 2, 2);
    }
    return r;
  });
  // walking in: the daughter answers
  extend('enterRoom', function (next, ...args) {
    const [b] = args;
    const r = next.apply(this, args);
    const Fm = typeof ROOMS !== 'undefined' && ROOMS['room' + HID];
    if (b === HB && Fm && Fm.r3 && !Fm.r3stumps && Fm.r3living)
      try {
        placeStumps(Fm, Fm.r3living);
      } catch (e) {
        Fm.r3stumps = [];
      }
    if (b === HB && mode === 'inside' && DLG && !solved()) {
      const s = S();
      s.seen = 1;
      // STAND-IN (Christian rewrites)
      DLG.lines.push(
        ...(s.talks.d
          ? [['His daughter', 'Mind the stumps. I gave up sweeping.']]
          : [
              [
                'His daughter',
                ownKid()
                  ? 'Oh! You’re the kid from the bookstore? Come in. Mind the... stumps. I know. I KNOW.'
                  : 'Oh! Hello. Come in, come in. Mind the... stumps. I know. I KNOW.',
              ],
              [
                'His daughter',
                'Dad found a book on the porch Tuesday. No name on it. He’s been reading it out loud ever since, and the room keeps doing this.',
              ],
            ])
      );
      s.talks.d = (s.talks.d || 0) + 1;
      save();
    }
    return r;
  });
  // leaving the freed house, once: the next one is already wrapped
  extend('roomLeave', function (next, Fm) {
    const r = next(Fm);
    if (Fm && Fm.b === HB && solved() && !S().porch) {
      S().porch = 1;
      save();
      // STAND-IN (Christian rewrites)
      say([
        ['', 'On the porch rail, where nothing was a minute ago: a book wrapped in plain brown paper. No name on it.'],
        ['', 'The paper is folded very carefully. The tape has been peeled up and pressed down again more than once.'],
        ['', 'The tag says only: NEXT.'],
        [
          '',
          'When you look up from the tag, the rail is empty. Footprints go off down the snow toward Fifth Avenue, very evenly spaced.',
        ],
      ]);
    }
    return r;
  });

  // ---------- talk ----------
  function daughterTalk() {
    const s = S(),
      k = (s.talks.dt = (s.talks.dt || 0) + 1);
    save();
    // STAND-IN (Christian rewrites)
    if (s.solved)
      return say([
        ['His daughter', k % 2 ? 'He’s making coffee. HE is. I haven’t seen that since summer.' : 'He wants to drive out to the county forest in the spring. I said I’d come.'],
      ]);
    if (k === 1)
      return say([
        ['His daughter', 'He was a reader his whole life. Not this kind. The true kind.'],
        [
          'His daughter',
          'He took me out to the tech college once, the wood center on Forrest Avenue. He talked to the instructor there about the forests for an hour. The true kind of talk.',
        ],
        ['His daughter', 'He’d know better than this, if he could hear himself.'],
      ]);
    return say([
      [
        'His daughter',
        k % 2
          ? 'Every time he reads it out loud, the man in it gets bigger. Last night it was “forty acres before breakfast.” This morning it was eighty.'
          : 'The wood center at the tech college, on Forrest Avenue. Ask the instructor about the forests. Dad always said, “They’d know. Go ask.”',
      ],
    ]);
  }
  // the tale, talking through him
  // STAND-IN (Christian rewrites)
  const BRAGS = [
    'I CUT FORTY ACRES BEFORE BREAKFAST AND PULLED THE STUMPS BEFORE LUNCH!',
    'I FLOATED THE WHOLE PINERY DOWN THE WOLF RIVER WITH ONE HAND!',
    'WHEN I SNEEZED, THE EAU CLAIRE RAN BACKWARD FOR A WEEK!',
    'ONE MAN CUT THE NORTH. ONE MAN!',
  ];
  function oldTalk() {
    const s = S();
    s.talks.o = (s.talks.o || 0) + 1;
    save();
    if (s.solved) return freedTalk();
    if (s.told && rpg())
      // the count is told; the tale is out of the book and waiting to be met
      // STAND-IN (Christian rewrites)
      return ask('THE TALE stands among the stumps, the size of a man now, and it doesn’t like it.', [
        { t: 'Face the tale', f: () => fight(false) },
        { t: 'Not yet' },
      ]);
    const opts = [
      { t: 'Listen to the tale', f: listenTale },
      { t: 'Tell him how it went', f: dialOpen },
    ];
    if (rpg()) opts.push({ t: 'Sit down beside him', f: () => fight(true) });
    opts.push({ t: 'Leave him be' });
    // STAND-IN (Christian rewrites)
    ask('The old man reads aloud, the book close to his face: “' + BRAGS[s.talks.o % BRAGS.length] + '”', opts);
  }
  function listenTale() {
    const s = S(),
      W = 'Old man';
    s.heard = (s.heard || 0) + 1;
    save();
    // STAND-IN (Christian rewrites)
    if (s.heard === 1)
      return say([
        [W, 'ONE MAN CUT THE WHOLE NORTH IN ONE WINTER. EVERY PINE FROM HERE TO THE LAKE!'],
        [W, 'AND WHEN IT WAS CUT, IT STAYED CUT. NOBODY PLANTED A THING.'],
        [W, 'NOBODY IN THIS COUNTY EVER DID ONE THING TOGETHER. NOBODY EVER VOTED FOR THE WOODS. IT WAS ALL ME!'],
        ['', 'Under the big voice, quieter, an old man’s own:'],
        [W, 'My father voted. In ’28. About the woods. He used to say, go ask the wood people out at the tech college, they’d know.'],
        [W, 'I can’t remember how it came out. It was in the book. No. It wasn’t in this book.'],
        [W, 'NOBODY EVER VOTED FOR THE WOODS!'],
      ]);
    return say([
      [W, BRAGS[s.heard % BRAGS.length]],
      ...(s.read ? [] : [['', '(Under it: “...ask the wood people at the tech college...”)']]),
    ]);
  }
  function freedTalk() {
    const s = S(),
      k = s.talks.o;
    // STAND-IN (Christian rewrites)
    const L = [
      [
        ['Old man', 'Four thousand four hundred and eighty-six. Dad was one of them. He never let me forget it, and then I did.'],
      ],
      [
        ['Old man', 'The book’s on the shelf with the tall tales. It’s fun at supper. It’s just not how it happened.'],
      ],
      [
        ['Old man', 'Two thousand three hundred and eighty-two voted no, you know. Neighbors too. Everybody got up the next morning and went to work.'],
      ],
    ];
    say(L[k % L.length]);
  }

  // ---------- the pencil: four number wheels, typed by hand ----------
  function dialOpen() {
    V.dial = { d: [0, 0, 0, 0], i: 0, t: 0 };
    if (typeof SFX !== 'undefined') SFX.ok();
  }
  extendMethod(MODES.inside, 'update', function (next) {
    if (V.dial && inHouse()) return dialUpdate();
    return next.call(this);
  });
  function dialUpdate() {
    const D = V.dial;
    D.t++;
    if (D.t < 6) return;
    if (pressed.left) {
      D.i = (D.i + 3) % 4;
      if (typeof SFX !== 'undefined') SFX.cursor();
    }
    if (pressed.right) {
      D.i = (D.i + 1) % 4;
      if (typeof SFX !== 'undefined') SFX.cursor();
    }
    if (pressed.up || pressed.down) {
      D.d[D.i] = (D.d[D.i] + (pressed.up ? 1 : 9)) % 10;
      D.roll = 6 * (pressed.up ? 1 : -1);
      if (typeof tone === 'function') tone(1200 + D.d[D.i] * 40, 0.02, 'square', 0.015);
    }
    if (D.roll) D.roll -= Math.sign(D.roll);
    if (pressed.b) {
      V.dial = null;
      if (typeof SFX !== 'undefined') SFX.back();
      return;
    }
    if (pressed.a) {
      const n = D.d.reduce((a, b) => a * 10 + b, 0);
      V.dial = null;
      return written(n);
    }
  }
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  function written(n) {
    const s = S(),
      name = kidName();
    if (n === TRUE) return told();
    s.tries++;
    save();
    chopSound(0.03);
    let L;
    // STAND-IN (Christian rewrites): what the tale does with every other number
    if (n === 2382)
      L = [
        me('Two thousand three hundred and eighty-two.', 'The wheels read 2,382.'),
        ['Old man', 'NOBODY! ...Two thousand... that’s how many said NO. Dad said that was a lot of neighbors too.'],
        ['', 'The tale doesn’t shrink. You told it who was against. It asked who was for.'],
      ];
    else if (n === 6868)
      L = [
        me('Six thousand eight hundred and sixty-eight.', 'The wheels read 6,868.'),
        ['', 'That is everybody who voted, both ways. The tale shrugs it off. It wants to know how many said yes.'],
      ];
    else if (n === 1928 || n === 1929)
      L = [
        me(fmt(n) + '.', 'The wheels read ' + fmt(n) + '.'),
        ['Old man', 'That’s the year. Dad would say: that’s WHEN. Who, and how many?'],
      ];
    else {
      // the book that only says yes: any number at all is fine by the tale, and it grows on it
      V.boost = Math.min(60, V.boost + 30);
      L = [
        me(fmt(n) + '.', 'The wheels read ' + fmt(n) + '.'),
        ['Old man', 'HA! ' + fmt(n) + ' TREES BEFORE BREAKFAST, AND I CUT EVERY ONE!'],
        ['', 'The shadow above his chair stretches into the ceiling. The book liked that one.'],
      ];
    }
    if (s.tries >= 3 && !s.read)
      L.push(['', 'Somebody counted, in 1928, and somebody still knows the count. His father said to ask the wood people at the tech college.']);
    say(L);
  }
  function dialDraw() {
    const D = V.dial,
      w = 300,
      h = 214,
      x = Math.round((SW - w) / 2),
      y = Math.round((SH - h) / 2) - 6;
    ctx.fillStyle = 'rgba(14,8,4,.74)';
    ctx.fillRect(0, 0, SW, SH);
    // the book's page, close up
    F(K, x - 2, y - 2, w + 4, h + 4);
    F('#f4eedc', x, y, w, h);
    F('#d8ceb0', x + w - 3, y, 3, h);
    F('#d8ceb0', x, y + h - 3, w, 3);
    F('#7a5430', x + 8, y + 8, w - 16, 26);
    // STAND-IN (Christian rewrites): the tale's words
    txt('NOBODY VOTED FOR THE WOODS!', SW / 2, y + 16, '#fff6e0', 'center', FONT);
    txt('THE TALE SAYS. YOU KNOW BETTER?', SW / 2, y + 42, '#6a5a4a', 'center', SMALL);
    const ww = 44,
      wh = 54,
      gap = 10,
      x0 = Math.round(SW / 2 - (4 * ww + 3 * gap) / 2),
      wy = y + 62;
    for (let i = 0; i < 4; i++) {
      const wx = x0 + i * (ww + gap),
        sel = i === D.i;
      F(K, wx - 2, wy - 2, ww + 4, wh + 4);
      F(sel ? '#fff8dc' : '#ece4cc', wx, wy, ww, wh);
      F('#d8ceb0', wx, wy, ww, 6);
      F('#d8ceb0', wx, wy + wh - 6, ww, 6);
      if (sel) {
        F('#e8b23a', wx - 2, wy - 2, ww + 4, 2);
        F('#e8b23a', wx - 2, wy + wh, ww + 4, 2);
        F('#e8b23a', wx - 2, wy - 2, 2, wh + 4);
        F('#e8b23a', wx + ww, wy - 2, 2, wh + 4);
        for (let r = 0; r < 5; r++) {
          F(K, wx + ww / 2 - r - 1, wy - 12 + r, 2 * r + 2, 1);
          F(K, wx + ww / 2 - r - 1, wy + wh + 11 - r, 2 * r + 2, 1);
        }
      }
      const off = sel && D.roll ? D.roll : 0;
      txt(String(D.d[i]), wx + ww / 2 + 2, wy + 13 + off, K, 'center', '28px "Press Start 2P", monospace');
      if (i === 0) F(K, wx + ww + 3, wy + wh - 6, 3, 5); // the thousands comma
    }
    // the kid's pencil, under the wheel it's on
    const px = x0 + D.i * (ww + gap) + ww - 6,
      py = wy + wh + 16;
    F(K, px - 1, py - 1, 20, 6);
    F('#e8b23a', px, py, 14, 4);
    F('#f0d0a0', px + 14, py, 3, 4);
    F('#3a3030', px + 17, py + 1, 1, 2);
    F('#c87878', px - 3, py, 3, 4);
    const touch = typeof IS_TOUCH !== 'undefined' && IS_TOUCH;
    // STAND-IN (Christian rewrites)
    txt('HOW MANY SAID YES?', SW / 2, y + h - 34, '#5a3c20', 'center', FONT);
    txt(
      touch ? 'LEFT/RIGHT PICK  UP/DOWN TURN  A SAY  B STOP' : 'ARROWS PICK AND TURN   Z SAY IT   X STOP',
      SW / 2,
      y + h - 18,
      '#6a5a4a',
      'center',
      SMALL
    );
  }
  extendMethod(MODES.inside, 'draw', function (next) {
    next.call(this);
    if (V.dial && inHouse()) dialDraw();
  });

  // ---------- the true count: the tale is cut down to size ----------
  function told() {
    const s = S(),
      name = kidName();
    s.told = 1;
    save();
    chopSound(0.04);
    // STAND-IN (Christian rewrites)
    const L = [
      me('Four thousand four hundred and eighty-six.', 'The wheels read 4,486. The old man reads it off them, slowly.'),
      ownKid()
        ? [name, 'November 6, 1928. That’s how many voted yes for a county forest, on the land that was cut over.']
        : ['His daughter', 'November 6, 1928. That’s the county forest vote, Dad. On the land that was cut over.'],
      ['Old man', 'NOBODY EVER... four thousand...'],
      ['', 'The shadow over his chair shudders, and sags, and comes down out of the ceiling.'],
      ['Old man', '...four thousand four hundred and eighty-six. Dad was one.'],
    ];
    if (rpg())
      say(
        L.concat([
          ['', 'Something climbs out of the open book onto the carpet: a man in a plaid shirt, only as tall as a man now, and furious about it.'],
          ['???', 'FOUR THOUSAND? THEN WHO SWUNG THE AXE?'],
        ]),
        () => fight(false)
      );
    else
      say(
        L.concat([
          ['', 'Something climbs out of the open book onto the carpet: a man in a plaid shirt, only as tall as a man now.'],
          ['', 'It looks at the stumps, and at the old man, and at you, and it sits down on the nearest stump.'],
        ]),
        integrate
      );
  }

  // ---------- the battle: THE TALL TALE ----------
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    // STAND-IN (Christian rewrites): every name and line of the foe
    const common = {
      name: 'THE TALL TALE',
      arch: 'THE ONE WHO DID IT ALL',
      boss: 1,
      need: ['hist'],
      art: 'r3_tale',
      bg: 'r3cut',
      kind: 'phys',
      skills: ['r3t_0', 'r3t_1', 'r3t_2', 'r3t_big'],
      drops: [['figcookie', 1]],
      named: 'One man didn’t cut the North, and one man didn’t bring it back. It took a county, arguing, in November.',
      listen: 'Under the brag: it’s afraid a story about many hands is a story nobody tells.',
      freed: 'The axe is only an axe. The tale sits down on a stump, a supper story again, a little embarrassed.',
    };
    FOES.r3_tale = Object.assign({}, common, {
      lv: 2,
      guard: 3,
      weak: ['name', 'question'],
      resist: ['force'],
      ai: [{ every: 3, use: '_grow' }, { every: 4, use: 'r3t_big' }, { use: 'random' }],
      intro: [
        'The stumps close in like a crowd. THE TALL TALE stands on its own open book, a plaid giant cut down to size.',
        '“WHO DID IT ALL? SAY IT. SAY ME.”',
      ],
      rule: { grow: 1, tell: 'Every telling makes it taller. SAY THE COUNT cuts it back down to size.' },
    });
    FOES.r3_tale_big = Object.assign({}, common, {
      lv: 9,
      guard: 9,
      weak: ['name'],
      resist: ['force', 'question'],
      ai: [{ every: 2, use: '_grow' }, { every: 3, use: 'r3t_big' }, { use: 'random' }],
      intro: [
        'The book falls open, and the living room is a cutover to the horizon. THE TALL TALE stands up out of it.',
        'You can’t see the top of it.',
      ],
      rule: { grow: 1, tell: 'It is taller than anything you can say. Something true might cut it down.' },
    });
    Object.assign(FSKILLS, {
      r3t_0: {
        name: 'FORTY ACRES',
        line: 'THE TALL TALE: “Forty acres before breakfast! Forty-ONE!”',
        kind: 'mind',
        power: 6,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'shaken', ch: 0.3 }],
      },
      r3t_1: {
        name: 'NEEDED NOBODY',
        line: 'THE TALL TALE: “Help? Help is for smaller men.”',
        kind: 'mind',
        power: 5,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'shaken', ch: 0.35 }],
      },
      r3t_2: {
        name: 'TIMBER!',
        line: 'THE TALL TALE swings, and a tree that isn’t there comes down on you.',
        kind: 'phys',
        power: 7,
        tgt: 'one',
        fx: ['dmg'],
      },
      r3t_big: {
        name: 'THE WHOLE NORTH, ALONE!',
        line: 'THE TALL TALE: “I CUT IT ALL! I! ALONE!”',
        kind: 'phys',
        power: 10,
        tgt: 'all',
        fx: ['dmg'],
        tell: 1,
      },
    });
  }
  // its telling grows it: its own line, and its still really does get taller on screen
  extend('foeChoose', function (next, u) {
    const a = next(u);
    if (a && a.grow && u && /^r3_tale/.test(u.id))
      // STAND-IN (Christian rewrites)
      a.sk = Object.assign({}, a.sk, { line: 'THE TALL TALE tells it again. It’s taller this time.' });
    return a;
  });
  extend('foeArt', function (next, u) {
    const A = next(u);
    if (!A || !u || !/^r3_tale/.test(u.id)) return A;
    const k = (u.id === 'r3_tale_big' ? 1.35 : 0.8) * (1 + Math.min(1.2, u.grow || 0) * 1.1);
    return Object.assign({}, A, { w: Math.round(A.w * k), h: Math.round(A.h * k) });
  });
  // the backdrop: the cutover, stumps to the horizon (and, once the count is told, the first seedlings among them)
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r3cut') return next(kind);
    const gr = ctx.createLinearGradient(0, 0, 0, 120);
    gr.addColorStop(0, '#8a98b0');
    gr.addColorStop(1, '#d8dce4');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, SW, 120);
    // a far ridge with a few pines left on it
    R(0, 100, SW, 20, '#a8b0bc');
    for (let i = 0; i < 7; i++) {
      const x = (hash(i, 31) % SW) | 0,
        h = 10 + (hash(i, 37) % 12);
      for (let r = 0; r < h; r += 2) R(x - (h - r) / 3, 100 - r, ((h - r) / 3) * 2 + 1, 2, '#3a4a44');
    }
    R(0, 118, SW, FH - 118, '#e4e8ee');
    R(0, 118, SW, 3, '#c8ccd6');
    // stumps, nearer ones bigger
    for (let i = 0; i < 26; i++) {
      const h = hash(i, 53),
        y = 124 + ((h >> 4) % (FH - 130)),
        s = 0.5 + (y - 120) / 90,
        x = h % SW;
      const w = Math.round(10 * s),
        ht = Math.round(5 * s);
      R(x - w / 2 - 1, y - ht - 1, w + 2, ht + 2, K);
      R(x - w / 2, y - ht, w, ht, '#7a5430');
      R(x - w / 2, y - ht - Math.round(2 * s), w, Math.round(2 * s), '#e0c088');
      if (S().told && i % 3 === 0) {
        // a seedling beside it
        R(x + w / 2 + 2, y - 6, 1, 6, '#3a5a30');
        R(x + w / 2, y - 5, 5, 2, '#4a7a3a');
        R(x + w / 2 + 1, y - 8, 3, 2, '#4a7a3a');
      }
    }
    // sawdust snowing down
    for (let i = 0; i < 30; i++) {
      const h = hash(i, 71);
      R((h % SW) + Math.sin(BT.t / 30 + i) * 4, (((h >> 6) % FH) + BT.t * (0.4 + (i % 3) * 0.2)) % FH, 2, 2, '#f0dca0');
    }
  });
  // SAY THE COUNT: in the fight after the count is told, NAME IT is replaced by saying the true number. Same slot, same
  // Clarity, same rule (it stops the tale growing), harder hit. It exists only in that fight and is put back after.
  let NAME0 = null;
  function countOn() {
    if (typeof SKILLS === 'undefined' || !SKILLS.nameit || NAME0) return;
    NAME0 = SKILLS.nameit;
    // STAND-IN (Christian rewrites)
    SKILLS.nameit = Object.assign({}, NAME0, {
      name: 'SAY THE COUNT',
      power: 26,
      desc: '4,486 voted yes. Say it: it cuts the tale down to size. Ends DREAD.',
    });
  }
  function countOff() {
    if (NAME0 && typeof SKILLS !== 'undefined') SKILLS.nameit = NAME0;
    NAME0 = null;
  }
  function fight(big) {
    if (!rpg() || typeof battleStart !== 'function') return;
    const s = S();
    if (!big && s.told) countOn();
    else countOff();
    say(
      [
        [
          '',
          big
            ? 'You sit down beside him. He reads louder. The ceiling goes up and up, and the living room goes soft at the edges...'
            : 'You step between the old man and the tale. The stumps lean in to watch...',
        ],
      ],
      () =>
        battleStart(
          { foes: [big ? 'r3_tale_big' : 'r3_tale'], bg: 'r3cut', boss: 1, noEscape: big ? 0 : 1 },
          {
            ret: 'inside',
            noSkip: 1,
            onEnd: countOff,
            onWin: () => {
              s.won = 1;
              save();
              integrate();
            },
            onLose: () => {
              s.lost++;
              save();
              // STAND-IN (Christian rewrites)
              say(
                big
                  ? [
                      ['', 'The tale goes on without you, taller every page. You come to in the armchair beside him. He hasn’t noticed.'],
                      ['', 'Nothing you can say reaches the top of it. Something true might cut it down to size.'],
                    ]
                  : [
                      ['', 'The tale tells you under the table. You come to on the carpet, among the stumps. Nothing lost.'],
                      ['', '(Rest, then face it again. SAY THE COUNT cuts it back down.)'],
                    ]
              );
            },
          }
        )
    );
  }

  // after the scene, the daughter goes to put the coffee on: never on or beside the player, never on a cell people walk through
  function settleFamily() {
    const Fm = V.room,
      dau = Fm && Fm.npcs.find(n => n.folk === 'r3_daughter');
    if (!Fm || !dau || !G.inside) return;
    const kx = G.inside.x,
      ky = G.inside.y;
    const free = (u, v) =>
      Fm.R[v] && Fm.R[v][u] === '.' && !Fm.npcs.some(n => n !== dau && n.x === u && n.y === v) && Math.abs(u - kx) + Math.abs(v - ky) >= 2;
    const kit = Fm.hh && Fm.hh.rooms.find(q => q.type === 'kitchen');
    const cand = [];
    for (const rm of [kit, Fm.r3living].filter(Boolean))
      for (let v = rm.y0; v <= rm.y1; v++) for (let u = rm.x0; u <= rm.x1; u++) if (free(u, v)) cand.push([u, v]);
    const before = reachAll(Fm);
    for (const [u, v] of cand) {
      if (u === Fm.ex && Math.abs(v - Fm.ey) <= 2) continue;
      Fm.R[dau.y][dau.x] = '.';
      Fm.R[v][u] = 'N';
      const after = reachAll(Fm);
      let ok = true;
      for (const k of before) if (k !== u + ',' + v && !after.has(k)) ok = false;
      if (ok) {
        dau.x = u;
        dau.y = v;
        return;
      }
      Fm.R[v][u] = '.';
      Fm.R[dau.y][dau.x] = 'N';
    }
  }
  // ---------- integration: the shadow named, kept, and shelved where it belongs ----------
  function integrate() {
    const s = S(),
      name = kidName();
    settle();
    // STAND-IN (Christian rewrites): the tale's account of itself, and where it goes
    const L = [
      ['???', '...All right. Put the axe down. It was always a little heavy for a story.'],
      ['THE TALL TALE', 'I’m a supper story. “Forty acres before breakfast.” Everybody laughs. Everybody knows. That’s my whole job.'],
      [
        'THE TALL TALE',
        'Then somebody left me on his porch with no name on me, and he read me alone, every night. Who did the work? He did. Who did it all? He did.',
      ],
      ['THE TALL TALE', 'I never once said no. A tale that only says yes gets very tall, and the room gets very empty.'],
      ownKid()
        ? [name, 'Four thousand four hundred and eighty-six people said yes to the woods. It took all of them.']
        : ['His daughter', 'Four thousand four hundred and eighty-six people said yes to the woods, Dad. It took all of them.'],
      ['THE TALL TALE', '...That doesn’t fit on one man’s shoulders. It doesn’t fit in a tall tale, either.'],
      ['THE TALL TALE', 'Don’t burn me. I’m good at supper. Just don’t shelve me with the history.'],
      ownKid()
        ? [name, '398.2. With the folk tales and the tall tales. Not 977.5.']
        : ['Old man', '398.2, then. With the folk tales and the tall tales. Not 977.5. I shelved books at the high school, once.'],
      ['THE TALL TALE', 'Three ninety-eight point two. With the tall tales. ...Somebody will laugh.'],
      ['', 'The stumps sink into the carpet like stones into snow. The sawdust is only dust. The book is only a book: a plain cover, no name on the spine.'],
      ['', 'Inside the back cover, in pencil, one question has been written and erased and written again: “Who did it all?”'],
      ['', 'Under it, in the same hand, over and over: “You did. You did. You did.”'],
      ['Old man', '...Four thousand four hundred and eighty-six. Dad was one of them. He never let me forget it, and then I did.'],
      [
        'Old man',
        'The county forest is open to anybody, you know. A hundred and thirty thousand acres now, and it started with a vote. I’m going to go stand in it.',
      ],
      ['His daughter', 'Dad. You’re up. ...You’re UP.'],
    ];
    say(L, () => {
      s.solved = 1;
      settleFamily();
      s.talks.o = 0;
      V.boost = 0;
      V.flecks = [];
      if (rpg() && G.party) {
        const money = 800,
          item = typeof BITEMS !== 'undefined' && BITEMS.cocoa ? 'cocoa' : null;
        if (typeof earn === 'function') earn(money);
        if (item && (G.bag[item] || 0) < ((typeof RULES !== 'undefined' && RULES.itemCap) || 9)) bagAdd(item);
        if (typeof partyRestore === 'function') partyRestore();
        save();
        // STAND-IN (Christian rewrites)
        say([
          ['His daughter', 'Thank you. Really. Here, for your trouble, and a cocoa for the walk home.'],
          ['', 'You got ' + (typeof money_ === 'function' ? money_(money) : '$8.00') + (item ? ' and a ' + BITEMS[item].name : '') + '.'],
        ]);
      } else save();
    });
  }

  // ---------- where the count is kept: the NTC Wood Technology Center's instructor ("The forests around Antigo", already in the
  // public game, js/core/industry.js FOREST_TALK). Nothing is added to the museum or anywhere else in town.
  // hearing the count anywhere in town (the Wood Technology Center's instructor, a school lesson) counts as knowing it
  extend('say', function (next, lines, then) {
    try {
      if (
        Array.isArray(lines) &&
        typeof G !== 'undefined' &&
        G &&
        !inHouse() &&
        lines.some(l => /4,486/.test(Array.isArray(l) ? String(l[1]) : String(l)))
      ) {
        const s = S();
        if (!s.read) {
          s.read = 1;
          save();
        }
      }
    } catch (e) {}
    return next(lines, then);
  });

  // ---------- the foe's still: drawn in code, pixel-snapped to the house palette, outlined in #1a1410 ----------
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
    // the open book it stands on
    poly('#d8ceb0', [6, 178, 75, 184, 75, 194, 4, 188]);
    poly('#f4eedc', [8, 176, 74, 182, 74, 190, 7, 185]);
    poly('#d8ceb0', [75, 184, 144, 178, 146, 188, 75, 194]);
    poly('#f4eedc', [76, 182, 142, 176, 143, 185, 76, 190]);
    for (let i = 0; i < 5; i++) {
      rect('#a89e80', 16 + i * 2, 179 + i, 44, 1);
      rect('#a89e80', 88, 180 + i - i * 0, 44 - i * 2, 1);
    }
    // loose pages flying off it (the tale is paper)
    for (const [px, py, r] of [
      [16, 46, -0.4],
      [132, 128, 0.5],
      [12, 120, 0.3],
      [138, 52, -0.2],
    ]) {
      x.save();
      x.translate(px, py);
      x.rotate(r);
      rect('#f4eedc', -7, -9, 14, 18);
      rect('#d8ceb0', 5, -9, 2, 18);
      for (let l = -6; l < 7; l += 3) rect('#a89e80', -5, l, 9, 1);
      x.restore();
    }
    // boots
    poly('#3a2418', [42, 162, 70, 162, 72, 180, 38, 180]);
    poly('#5a3a24', [44, 162, 66, 162, 66, 174, 42, 174]);
    poly('#3a2418', [80, 162, 108, 162, 112, 180, 78, 180]);
    poly('#5a3a24', [82, 162, 104, 162, 106, 174, 82, 174]);
    // legs: denim, three tones
    poly('#2a3660', [46, 110, 72, 110, 70, 164, 44, 164]);
    poly('#3a4a7a', [48, 110, 66, 110, 64, 164, 46, 164]);
    rect('#4a5e96', 48, 112, 5, 50);
    poly('#2a3660', [78, 110, 104, 110, 106, 164, 80, 164]);
    poly('#3a4a7a', [80, 110, 98, 110, 100, 164, 82, 164]);
    rect('#4a5e96', 82, 112, 5, 50);
    // the left arm, hanging, fist at the hip
    poly('#8a2020', [36, 60, 46, 66, 34, 106, 24, 102]);
    ell('#e8b48a', 27, 108, 7, 7);
    ell('#c8946a', 29, 110, 4, 4);
    // the torso: red plaid flannel
    x.save();
    x.beginPath();
    x.moveTo(32, 58);
    x.lineTo(118, 58);
    x.lineTo(110, 118);
    x.lineTo(40, 118);
    x.closePath();
    x.clip();
    rect('#b8322a', 0, 0, W, H);
    for (let gx = 30; gx < 120; gx += 13) rect('#7a1a16', gx, 50, 5, 80);
    for (let gy = 60; gy < 120; gy += 13) rect('#7a1a16', 30, gy, 92, 5);
    for (let gx = 30; gx < 120; gx += 13) for (let gy = 60; gy < 120; gy += 13) rect('#2a1212', gx, gy, 5, 5);
    for (let gx = 36; gx < 120; gx += 13) rect('#d84a3a', gx, 50, 1, 80);
    rect('rgba(0,0,0,.28)', 92, 50, 40, 80); // shade on the far side
    rect('rgba(255,220,200,.18)', 32, 50, 10, 80); // light on the near side
    x.restore();
    // suspenders and belt
    poly('#2a1a12', [52, 58, 58, 58, 60, 112, 54, 112]);
    poly('#2a1a12', [92, 58, 98, 58, 96, 112, 90, 112]);
    rect('#3a2418', 40, 110, 70, 7);
    rect('#c8a050', 70, 111, 8, 5);
    // the right arm, bent, the hand on the axe handle
    poly('#7a1a16', [110, 60, 122, 64, 126, 96, 116, 98]);
    // the axe, over the shoulder: handle from below the hand to above the head
    x.save();
    x.translate(128, 120);
    x.rotate(-0.2);
    rect('#7a5430', -3, -104, 6, 110);
    rect('#a87a48', -2, -104, 2, 110);
    // the head: poll at the handle, blade out to the right
    poly('#5a606c', [-6, -112, 8, -112, 28, -120, 31, -94, 8, -98, -6, -98]);
    poly('#9aa0ac', [-4, -110, 8, -110, 26, -117, 28, -97, 8, -100, -4, -100]);
    poly('#e4e8f0', [24, -118, 28, -119, 30, -96, 26, -96]);
    x.restore();
    ell('#e8b48a', 121, 92, 7, 7);
    ell('#c8946a', 123, 94, 4, 4);
    // the head: small for the body (it is a long way up)
    ell('#c8946a', 76, 38, 15, 16);
    ell('#e8b48a', 74, 37, 13, 14);
    // the knit cap
    poly('#3a4a7a', [58, 30, 92, 30, 88, 14, 62, 14]);
    rect('#2a3660', 58, 26, 34, 5);
    rect('#4a5e96', 64, 16, 4, 10);
    rect('#2a3660', 72, 10, 6, 5);
    // eyes: lit like a reading lamp, nobody behind them
    rect('#fff0a0', 67, 34, 4, 3);
    rect('#fff0a0', 79, 34, 4, 3);
    // the beard: wood shavings, curling down over the chest
    poly('#d8b070', [58, 40, 92, 40, 96, 60, 86, 84, 76, 90, 66, 84, 56, 60]);
    for (let i = 0; i < 10; i++) {
      const bx = 60 + (i % 5) * 7,
        by = 48 + Math.floor(i / 5) * 14 + (i % 2) * 4;
      x.strokeStyle = i % 2 ? '#f0d8a0' : '#a8804a';
      x.lineWidth = 2;
      x.beginPath();
      x.arc(bx, by, 4, 0.3, 4.2);
      x.stroke();
    }
    rect('#c8946a', 70, 42, 10, 3); // the mouth, mid-brag
    rect('#5a1410', 72, 43, 6, 2);
    // snap to the palette: hard alpha, nearest house colour, then the 1 px outline round everything
    const PAL = [
      '#1a1410', '#b8322a', '#7a1a16', '#d84a3a', '#2a1212', '#8a2020', '#5a1410',
      '#2a3660', '#3a4a7a', '#4a5e96', '#3a2418', '#5a3a24', '#2a1a12', '#c8a050',
      '#e8b48a', '#c8946a', '#f4eedc', '#d8ceb0', '#a89e80', '#d8b070', '#f0d8a0', '#a8804a',
      '#7a5430', '#a87a48', '#5a606c', '#9aa0ac', '#e4e8f0', '#fff0a0',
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
        if (
          (xx > 0 && op[i - 1]) ||
          (xx < W - 1 && op[i + 1]) ||
          (yy > 0 && op[i - W]) ||
          (yy < H - 1 && op[i + W])
        ) {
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
    BIMG.foe.r3_tale = im;
    if (!FOE_STILLS.includes('r3_tale')) FOE_STILLS.push('r3_tale');
  })();

  return { S, V, HB, STUMP, KEY: GK };
})();
// =====================================================================
//  ART WAITING (ChatGPT was not reachable this round). One prompt, for THE TALL TALE's battle still:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, single figure on a
//    flat magenta (#ff00ff) background, exactly 150x196 pixels, crisp 1-pixel dark outline #1a1410 around every shape, no
//    anti-aliasing, flat 3-tone shading, palette limited to: plaid reds #b8322a #7a1a16 #2a1212, denim #2a3660 #3a4a7a
//    #4a5e96, skin #e8b48a #c8946a, wood-shaving gold #f0d8a0 #d8b070 #a8804a, axe steel #e4e8f0 #9aa0ac #5a606c, handle
//    #a87a48 #7a5430, paper #f4eedc #d8ceb0 #a89e80, boots #5a3a24 #3a2418. A giant lumberjack made of a brag: broad
//    shoulders in a red-and-black plaid flannel shirt with suspenders, a small head far up in a dark blue knit cap, a huge beard
//    made of curled wood shavings, eyes glowing pale yellow like a reading lamp with nobody behind them, a double-length
//    felling axe resting over the right shoulder, standing in big boots on a wide open book whose pages fan out, four loose
//    blank pages flying off around him. Dark blue knit watch cap, no pompom. Proud, puffed-up pose, chin high. Feet on one baseline. Pages show only grey ruled
//    lines: absolutely no letters, numbers, words, logos or brand marks anywhere. Not any existing folklore character. No
//    shadow under the figure, no text, no watermark."
// =====================================================================
