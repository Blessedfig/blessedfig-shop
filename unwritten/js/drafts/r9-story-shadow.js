'use strict';
// =====================================================================
//  DRAFT r9-story-shadow · "His first poster" (game bots, round 9, Stories, Dec 14, 2026)
//  Drift stage 3, the storied. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE.
//  "The man in the tall hat" is the Kefka figure, unnamed (Christian names him). THE STRANGER is a working title.
//
//  WHAT IT IS: the Kefka figure is campaigning for the county's vacant administrator seat. His first poster goes up on
//  the city's traffic-signal pole at the northeast corner of Fifth and Clermont, across Clermont from the Fig Tree's
//  door (never in front of the locked 802 or 808), and it is STORIED: the block in front of it
//  starts acting out a WESTERN, a little. Each of the poster's three lines makes one piece of the genre real:
//    · "SHOWDOWN FOR THE COUNTY SEAT. ELECTION DAY, HIGH NOON."  -> Fifth turns to a dirt main street, with a duel
//      line scratched across it and two boot marks.
//    · "WHAT ARE THEY HIDING IN THAT BACK ROOM?"                -> a tumbleweed rolls down the empty street.
//    · "THIS TOWN NEEDS A STRANGER TO RIDE IN AND CLEAN IT UP." -> a hitching rail at the curb, hoofprints coming in
//      from the west, and a horse's shadow tied there with no horse.
//  Why a Western (the Jungian reading): the town's wish not to have to show up, projected onto a stranger who will ride
//  in and settle it in one duel. The genre's lie here is that there is a duel at all.
//  THE UNDO is reality, read in person at three places:
//    · the courthouse (county clerk): Wis. Stat. 59.18, the county administrator "shall be appointed by majority vote
//      of the board". There is no election for this seat. (Decoy, true: the 21 supervisors are elected each April.)
//    · the library (reference shelf): Wis. Stat. 19.84, a public meeting is noticed at least 24 hours ahead, posted in
//      public places. (Decoy, true: the DOJ guide's "walking quorum", a rule for the members, not a seat for you.)
//    · the museum (volunteer): the 1922 History, p. 101, the surprise voters of 1879, who camped out on the road and
//      "won by superior numbers". The town has ridden in for itself before. (Decoy, true: in 1878 the nearest town
//      officers were twenty-one miles away.)
//  A MADE-UP answer costs a little: another, smaller poster goes up on the next lamp post, and THE STRANGER is 5% bigger.
//  A LESSER FICTION (Aesop's frogs who asked for a king) quiets a line for now; a log lies at the pole's foot,
//  THE STRANGER is 5% bigger, and in the fight that line is answered with the fable at half strength.
//  THE FIGHT (THE STORY only), at the corner pole: THE STRANGER, peeled off the poster. He always plays to someone, and the
//  board over him says who, every turn:
//    PLAYING TO THE STREET: "<one line of his poster>"  -> answer that line with its true thing (UNDERSTAND).
//    PLAYING TO YOU: DRAW!                             -> don't. GUARD, and he flinches.
//  A wrong answer costs a little and never heals him: a different true thing just doesn't land; drawing when he plays
//  to you lets him fire first (a small hit); hitting him is part of his show (a third of the damage).
//  INTEGRATED, NOT DESTROYED: he takes off the hat, and it is a folding chair; he goes to sit in the public seats.
//  DOORS: (World) the clean square on the corner pole where the poster was, and the county clerk's new answer about
//  where the public sits at a board meeting. (Stories) the back of the poster: a printer's pencil note, "No. 1 of 7".
//
//  HOW TO REACH IT: /unwritten/?draft=r9-story-shadow, NEW GAME. You start at the Fig Tree's door; the poster is on the lamp
//  post two steps to your left. Courthouse (800 Clermont): County clerk > "Is the county administrator elected?".
//  Library (617 Clermont): Librarian > "Public meetings (reference)". Museum (404 Superior): Volunteer > Look something
//  up > "Elections in the old village".
//
//  RULES KEPT: draft state in localStorage 'unwritten-draft-r9-story-shadow', tied to the save's G.started (NEW GAME starts
//  fresh), never the game's save. Without the flag this file never loads. No real clock. No business, school, church
//  or newspaper is touched: the poster is on city street furniture, and the dirt is the public road. No real person,
//  board member or applicant; no owner. No new image files: everything is drawn in code, whole pixels, 1 px #1a1410 ink
//  on the props and the foe still, flat 3 tones. Quotes: 1922 History (under 15 words) and the statutes' own words.
// =====================================================================
const DRAFT_R9SA = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r9-story-shadow';
  const K = '#1a1410';
  const FOE = 'r9a_stranger';
  // where things stand (walking cells and world cells). The poster goes on the city's traffic-signal pole at the northeast
  // corner of Fifth and Clermont (754.62, 956.08), across Clermont from the Fig Tree's door, at the crosswalk: the corner,
  // not anybody's front. Nothing is drawn in front of 802 or 808 (locked).
  const LAMP = { x: 754.62, y: 956.08, cell: [754, 956] };
  const ROAD = { y0: 956.4, y1: 960.05, x0: 735.5, x1: 765.5 }; // Fifth's roadway in front of the block
  const GAPS = [
    [749.55, 751.25],
    [755.1, 756.8],
  ]; // the painted crosswalks stay painted
  const RAIL = { x: 749.05, y: 956.62 }; // on the Fig Tree's own curb, by its corner door
  const COPIES = [
    { x: 759.5, y: 956.225 },
    { x: 744.5, y: 961.325 },
    { x: 738.5, y: 961.325 },
  ]; // the next lamp posts along the block, for a made-up answer

  // ---------- the poster's three lines (STAND-IN: Christian rewrites every line) ----------
  const CLAIMS = [
    { id: 'noon', line: 'SHOWDOWN FOR THE COUNTY SEAT! ELECTION DAY, HIGH NOON. BE THERE.', label: '“Election day, high noon”', chant: '“ELECTION DAY!”', right: 'appoint', cmd: 'THE BOARD APPOINTS' },
    { id: 'room', line: 'WHAT ARE THEY HIDING IN THAT BACK ROOM?', label: '“The back room”', chant: '“THE BACK ROOM!”', right: 'notice', cmd: 'THE NOTICE IS POSTED' },
    { id: 'hero', line: 'THIS TOWN NEEDS A STRANGER TO RIDE IN AND CLEAN IT UP.', label: '“A stranger to ride in”', chant: '“A STRANGER!”', right: 'voters', cmd: 'THEY SHOWED UP' },
  ];
  // ---------- what is true, and where it is read ----------
  const FACTS = {
    appoint: { src: 'court', t: 'Who picks the administrator', s: 'Wisconsin law, 59.18: the county administrator “shall be appointed by majority vote of the board.” Nobody runs for it. There is no election day for this seat.' },
    april: { src: 'court', t: 'The board’s own election', s: 'The 21 county supervisors are elected each April, for two years, one from each district.' },
    notice: { src: 'lib', t: 'Public notice', s: 'Wisconsin law, 19.84: a public body gives notice of every meeting at least 24 hours ahead, posted in public places, and the public may come.' },
    quorum: { src: 'lib', t: 'The walking quorum', s: 'The state’s open meetings guide: members may not settle things in a chain of small private talks, a “walking quorum.”' },
    voters: { src: 'mus', t: 'The surprise voters, 1879', s: 'The 1922 History, page 101: in the spring of 1879 Antigo’s people camped out on the road overnight, turned up at the town election, and “won by superior numbers.”' },
    far1878: { src: 'mus', t: 'The village in 1878', s: 'The 1922 History, page 101: in 1878 there were eighteen people in Antigo, and the nearest town officers were twenty-one miles away.' },
  };
  const SRC = { court: 'The courthouse', lib: 'The library', mus: 'The museum' };
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong line
  const SLIDE = {
    april: 'True: there is an election, every April. For the board. Not for this seat. The ink doesn’t even smear.',
    quorum: 'True, and it’s a rule against back rooms. But it binds the members. It doesn’t put you in the room. The question stays.',
    far1878: 'True. The help was twenty-one miles away. That’s exactly the story the poster wants. The line gets bolder.',
  };

  // ---------- draft state: its own key, tied to the save it was played in ----------
  const blank = () => ({ facts: {}, done: {}, fable: {}, made: 0, seen: 0, solved: 0, won: 0, lost: 0, back: 0, clerk: 0 });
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

  // ---------- drawing (screen space, like the town's own overlays) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const on = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 1000;
  const DIRT_DAY = ['#7a5a36', '#9c7a4e', '#b8966a'],
    DIRT_NIGHT = ['#c88a3c', '#f0b058', '#ffd890']; // lifted and warmer, so it still reads as dust under the night tint
  let DIRT = DIRT_DAY;
  function dirt() {
    DIRT = typeof SKY !== 'undefined' && SKY.d > 0.4 ? DIRT_NIGHT : DIRT_DAY;
    // the public road turns to a dusty main street: flat base, darker ruts, lit pebbles, on whole pixels
    const [X0, Y0] = scr(ROAD.x0, ROAD.y0),
      [X1, Y1] = scr(ROAD.x1, ROAD.y1);
    if (X1 < -8 || X0 > SW + 8 || Y1 < -8 || Y0 > SH + 8) return;
    const spans = [];
    let a = ROAD.x0;
    for (const [g0, g1] of GAPS) {
      spans.push([a, g0]);
      a = g1;
    }
    spans.push([a, ROAD.x1]);
    for (const [s0, s1] of spans) {
      const [A] = scr(s0, 0),
        [B] = scr(s1, 0);
      const xa = Math.max(-2, A),
        xb = Math.min(SW + 2, B);
      if (xb <= xa) continue;
      R(xa, Y0, xb - xa, Y1 - Y0, DIRT[1]);
      // the edges go ragged into the asphalt, 2 px steps
      for (let x = xa - (xa % 4); x < xb; x += 4) {
        const k = h2(x + Math.round(camX * T), 1) % 3;
        R(x, Y0, 4, k, '#3a3c44');
        R(x, Y1 - (h2(x + Math.round(camX * T), 2) % 3), 4, 3, '#3a3c44');
      }
      // two ruts, a wagon's width apart, in each half of the road
      for (const ry of [0.2, 0.42, 0.6, 0.82]) {
        const y = Math.round(Y0 + (Y1 - Y0) * ry);
        R(xa, y, xb - xa, 2, DIRT[0]);
        R(xa, y + 2, xb - xa, 1, DIRT[2]);
      }
      // pebbles and dust, fixed to the world so they don't swim when the camera moves
      const wx0 = Math.round(camX * T),
        wy0 = Math.round(camY * T);
      for (let y = Y0 + 2; y < Y1 - 2; y += 3)
        for (let x = xa; x < xb; x += 3) {
          const v = h2(x + wx0, y + wy0);
          if (v < 14) R(x, y, 2, 1, DIRT[2]);
          else if (v < 22) R(x, y, 1, 1, DIRT[0]);
        }
    }
    // the duel line, scratched across the street in the middle of the intersection, and two boot marks facing each other
    const [LX] = scr(753.1, 0);
    for (let y = Y0 + 2; y < Y1 - 2; y += 2) if (h2(y, 7) % 5) R(LX, y, 2, 2, DIRT[0]);
    for (const [bx, by] of [
      [747.6, 958.6],
      [758.2, 958.6],
    ]) {
      const [X, Y] = scr(bx, by);
      R(X, Y, 4, 2, DIRT[0]);
      R(X + 5, Y - 1, 4, 2, DIRT[0]);
      R(X - 1, Y + 3, 11, 1, DIRT[0]);
      R(X + 4, Y + 1, 1, 3, DIRT[0]);
    }
  }
  function tumbleweed() {
    // a tumbleweed rolling down the empty street, west to east, bouncing; drawn in 3 browns with ink, whole pixels
    const span = ROAD.x1 - ROAD.x0,
      ph = (frame % 720) / 720,
      wx = ROAD.x0 + span * ph,
      hop = Math.abs(Math.sin(ph * Math.PI * 9)) * 0.35;
    const [X, Y] = scr(wx, 958.2 - hop);
    if (!on(X, Y, 20)) return;
    const [, Yg] = scr(0, 958.45);
    R(X - 6, Yg + 6, 13, 2, 'rgba(0,0,0,.22)');
    const rot = (frame >> 3) % 4;
    const W = ['#5a4024', '#8a6a3e', '#b8945e'];
    R(X - 7, Y - 5, 14, 12, K);
    R(X - 5, Y - 7, 10, 16, K);
    R(X - 6, Y - 4, 12, 10, W[1]);
    R(X - 4, Y - 6, 8, 14, W[1]);
    // tangled twigs: a fixed pattern that turns as it rolls
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7 + rot * 0.8,
        px = X + Math.round(Math.cos(a) * 4),
        py = Y + 1 + Math.round(Math.sin(a) * 4);
      R(px - 1, py, 3, 1, i % 2 ? W[0] : W[2]);
      R(px, py - 1, 1, 3, i % 3 ? W[0] : W[2]);
    }
    R(X - 4, Y - 5, 3, 1, W[2]);
    R(X - 5, Y - 3, 1, 3, W[2]);
  }
  function rail(fed) {
    // a hitching rail on the Fig Tree's curb, hoofprints coming up Clermont, and a horse's shadow with no horse
    const [X, Y] = scr(RAIL.x, RAIL.y);
    if (!on(X, Y, 120)) return;
    const WD = ['#4a3220', '#6e4c2e', '#946a42'];
    // hoofprints: pairs of small crescents, every half cell, coming up Clermont from the south and turning to the rail
    for (let wy = 960.4; wy > 957.0; wy -= 0.55) {
      const [hx, hy] = scr(752.6 + (Math.round(wy * 2) % 2 ? 0.18 : 0) - (wy < 957.8 ? (957.8 - wy) * 2.4 : 0), wy);
      if (!on(hx, hy, 6)) continue;
      R(hx, hy, 3, 1, '#4a3a2a');
      R(hx, hy + 1, 1, 1, '#4a3a2a');
      R(hx + 2, hy + 1, 1, 1, '#4a3a2a');
    }
    // the horse's shadow: flat, on the road, tied to the rail, nobody casting it
    const sx = X + 4,
      sy = Y + 14;
    const SH_ = 'rgba(8,8,16,.42)';
    R(sx, sy, 34, 9, SH_); // body
    R(sx + 30, sy - 7, 8, 8, SH_); // neck
    R(sx + 34, sy - 10, 10, 6, SH_); // head
    R(sx + 2, sy + 9, 3, 9, SH_);
    R(sx + 9, sy + 9, 3, 8, SH_);
    R(sx + 24, sy + 9, 3, 9, SH_);
    R(sx + 30, sy + 9, 3, 8, SH_); // legs
    R(sx - 6, sy + 1, 7, 2, SH_);
    R(sx - 9, sy + 3, 4, 5, SH_); // tail
    // the reins, a line from the shadow's head to the rail
    R(X + 22, Y + 4, 1, sy - Y - 8, '#3a2a1a');
    // the rail: two posts and a bar, 1 px ink, three wood tones
    for (const px of [X - 2, X + 30]) {
      R(px - 1, Y - 12, 5, 16, K);
      R(px, Y - 11, 3, 14, WD[1]);
      R(px, Y - 11, 1, 14, WD[2]);
      R(px + 2, Y - 11, 1, 14, WD[0]);
    }
    R(X - 3, Y - 12, 37, 5, K);
    R(X - 2, Y - 11, 35, 3, WD[1]);
    R(X - 2, Y - 11, 35, 1, WD[2]);
    R(X - 2, Y - 9, 35, 1, WD[0]);
  }
  // the poster on the pole: paper, red band, his face in the hat, three lines (each with a pasted correction once answered)
  function poster(X, Y, small, s) {
    const w = small ? 11 : 17,
      h = small ? 14 : 23;
    const x = X - (w >> 1),
      y = Y;
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, '#e8dcb4');
    R(x, y + h - 1, w, 1, '#c8b88e');
    R(x + w - 1, y, 1, h, '#c8b88e');
    R(x, y, w, small ? 3 : 4, '#b8382c');
    R(x, y, w, 1, '#d8584a');
    // the face: a tall black hat, a pale face, a grin; the eyes slide off you now and then, to somebody beside you
    const fx = x + (w >> 1),
      fy = y + (small ? 4 : 5);
    R(fx - 2, fy, 5, 4, K);
    R(fx - 3, fy + 4, 7, 1, K);
    R(fx - 2, fy + 5, 5, small ? 3 : 5, '#f0c8a0');
    if (small) return;
    const look = (frame >> 6) % 3 === 0 ? 0 : -1;
    R(fx - 1 + look, fy + 6, 1, 1, K);
    R(fx + 1 + look, fy + 6, 1, 1, K);
    R(fx - 1, fy + 8, 3, 1, '#8a2a20');
    // three lines of print; an answered line gets a white slip pasted over it, a fable's line goes faint
    CLAIMS.forEach((c, i) => {
      const ly = y + 16 + i * 2;
      if (s && s.done[c.id]) {
        R(x + 1, ly - (i % 2), w - 2, 2, '#ffffff');
        R(x + 2, ly - (i % 2), w - 6, 1, '#4a6ab0');
      } else if (s && s.fable[c.id]) R(x + 2, ly, w - 4, 1, '#a89a7a');
      else for (let k = 0; k < w - 4; k += 3) R(x + 2 + k, ly, 2, 1, K);
    });
  }
  function lampPoster(lx, ly, small) {
    const [X, Y] = scr(lx, ly);
    if (!on(X, Y, 60)) return;
    // on the pole, about head height (the poles are 4.5 m; posters at 1.6 to 2.6 m)
    poster(X, Y - (small ? 24 : 31), small, small ? null : S());
  }
  function cleanSquare() {
    // after: a clean pale square on the post, where anyone could put up a true notice
    const [X, Y] = scr(LAMP.x, LAMP.y);
    if (!on(X, Y, 60)) return;
    // paste residue: a 1 px paper-coloured frame where the poster's edges were, the pole showing through the middle
    const x = X - 9,
      y = Y - 32;
    R(x, y, 19, 1, '#c8b88e');
    R(x, y + 24, 19, 1, '#c8b88e');
    R(x, y, 1, 25, '#c8b88e');
    R(x + 18, y, 1, 25, '#c8b88e');
    R(x + 1, y + 1, 3, 1, '#e8dcb4');
    R(x + 15, y + 23, 3, 1, '#e8dcb4');
  }
  function logAt(i) {
    // a lesser fiction's mark: the frogs' first king, a log, at the pole's foot
    const [X, Y] = scr(LAMP.x - 0.6 + i * 0.45, LAMP.y + 0.35);
    R(X - 1, Y - 1, 12, 6, K);
    R(X, Y, 10, 4, '#6e4c2e');
    R(X, Y, 10, 1, '#946a42');
    R(X + 8, Y, 2, 4, '#c8a878');
    R(X + 9, Y + 1, 1, 2, '#946a42');
  }
  extend('drawTown', function (next) {
    const r = next.apply(this, arguments);
    if (!outside()) return r;
    try {
      const s = S();
      if (!solved()) {
        if (live(claim('noon'))) dirt();
        if (live(claim('hero'))) rail();
        if (live(claim('room'))) tumbleweed();
      }
      // a poster the kid is standing on or above (north of) is drawn with the street, behind the kid
      if (!solved()) posters(true);
    } catch (e) {}
    return r;
  });
  // the kid is on or above a post's row and close enough to overlap its poster
  const kidBy = p => G && G.y <= Math.floor(p.y) && G.y >= Math.floor(p.y) - 2 && Math.abs(G.x + 0.5 - p.x) < 1.2;
  function posters(ground) {
    const s = S();
    if (kidBy(LAMP) === ground) lampPoster(LAMP.x, LAMP.y, false);
    for (let i = 0; i < Math.min(s.made, COPIES.length); i++) if (kidBy(COPIES[i]) === ground) lampPoster(COPIES[i].x, COPIES[i].y, true);
  }
  // otherwise over the night tint, so it reads from the door on a phone after dark
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      const s = S();
      if (!solved()) {
        posters(false);
        CLAIMS.forEach((c, i) => {
          if (s.fable[c.id] && !s.done[c.id]) logAt(i);
        });
      } else cleanSquare();
    } catch (e) {}
  });

  // ---------- facing the poster ----------
  const atLamp = (x, y) => Math.abs(x + 0.5 - LAMP.x) <= 1.5 && (y === 956 || y === 955);
  const copyAt = (x, y) => COPIES.findIndex((c, i) => i < S().made && Math.abs(x + 0.5 - c.x) <= 1 && Math.abs(y - Math.floor(c.y)) <= 1);
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y);
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      if (atLamp(x, y)) return posterMenu();
      // near the post: standing next to it, A finds the poster whichever way the kid faces (unless facing a door)
      const tb = typeof bAt === 'function' ? bAt(x, y) : null;
      const isDoor = tb && tb.door && tb.door[0] === x && tb.door[1] === y;
      if (!isDoor && Math.abs(G.x + 0.5 - LAMP.x) <= 1.6 && G.y >= LAMP.cell[1] - 2 && G.y <= LAMP.cell[1] + 1) return posterMenu();
      if (!solved() && copyAt(x, y) >= 0) return copyLook();
    } catch (e) {}
    return next(x, y);
  });
  // first sight, at the bookstore's door: he is just finishing, and he performs it
  extendMethod(MODES.walk, 'update', function (next) {
    try {
      const s = S();
      if (!s.seen && !DLG && mode === 'walk' && G && !G.inside && !solved()) {
        const fig = BLD[TOWN.fig];
        if (fig && Math.abs(G.x - fig.door[0]) < 7 && Math.abs(G.y - fig.door[1]) < 5) {
          s.seen = 1;
          save();
          // STAND-IN (Christian rewrites)
          say([
            ['', 'A man in a tall hat is smoothing the last corner of a poster onto the traffic-signal pole on the corner, just across Clermont from the bookstore. Paste brush, bucket, a little flourish.'],
            ['THE MAN IN THE TALL HAT', 'Polls close at high noon, friend. Don’t be late. I’d hate for you to miss it.'],
            ['', 'He bows. Not to you: past you, to the bookstore’s window, as if somebody were watching from just behind the glass. Then he’s gone up Clermont.'],
            ['', 'The street in front of the poster has gone to dust. A tumbleweed rolls across Fifth Avenue. At the curb a hitching rail stands where none was, and tied to it is the shadow of a horse, with no horse.'],
          ]);
        }
      }
    } catch (e) {}
    return next.call(this);
  });

  function posterMenu() {
    const s = S();
    if (solved()) return afterMenu();
    if (allAnswered()) return rise();
    const lines = CLAIMS.map(c => ['THE POSTER', (s.done[c.id] ? '(pasted over) ' : s.fable[c.id] ? '(quieted) ' : '') + c.line]);
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'A campaign poster, the old kind: red band, a man in a tall hat, a grin. VOTE FOR YOUR STRANGER. No name, only the face.'],
      ].concat(lines),
      () => {
        const L = CLAIMS.filter(live);
        if (!L.length) return rise();
        ask('Which line?', L.map(c => ({ t: c.label, f: () => lineMenu(c) })).concat([{ t: 'Leave it' }]));
      }
    );
  }
  function lineMenu(c) {
    ask(c.line, [
      { t: 'Paste the truth over it', f: () => tellMenu(c) },
      { t: 'Say something that sounds right', f: () => made(c) },
      { t: 'Tell it a story instead', f: () => fable(c) },
      { t: 'Leave it' },
    ]);
  }
  const held = () => Object.keys(FACTS).filter(id => S().facts[id]);
  function tellMenu(c) {
    const h = held();
    if (!h.length)
      // STAND-IN (Christian rewrites): where to look
      return say([
        ['', 'You don’t know one true thing about this seat. Only what the poster says.'],
        ['', 'The county clerk is in the courthouse, up Clermont. The library has the state’s rules for meetings. The museum keeps how the old village voted.'],
      ]);
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    ask(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () => ask(SRC[k] + ':', h.filter(id => FACTS[id].src === k).map(id => ({ t: FACTS[id].t, f: () => tell(c, id) })).concat([{ t: 'Back', f: () => tellMenu(c) }])),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): what the block does when a line is answered
  const BACK = {
    noon: 'The dust settles, and under it is Fifth Avenue: asphalt, the snow-wet crosswalk, a bus going by. The duel line was only ever scratched in dirt. There is no noon this seat is decided at. The board decides it, at a meeting.',
    room: 'The tumbleweed stops in the gutter, rocks, and blows apart into last fall’s leaves. A back room is only a back room if nobody posts the door. The law posts it.',
    hero: 'The horse’s shadow turns its head, as if it heard a lot of feet on a road. Then it isn’t a horse’s shadow. It’s a crowd’s, long, going up Clermont, and then only the street.',
  };
  function tell(c, id) {
    const s = S(),
      F2 = FACTS[id];
    if (c.right !== id) {
      const why = SLIDE[id] || 'True. It just doesn’t answer that line. The paste won’t take.';
      return say([['', 'You write it on a slip and hold it to the poster: ' + F2.s], ['', why]]);
    }
    s.done[c.id] = id;
    delete s.fable[c.id];
    save();
    if (typeof tone === 'function') [392, 494, 587].forEach((fr, i) => tone(fr, 0.22, 'triangle', 0.025, i * 0.11));
    say([['', 'You paste it over the line: ' + F2.s], ['', BACK[c.id]]], afterAnswer);
  }
  function afterAnswer() {
    const left = CLAIMS.filter(live).length;
    // STAND-IN (Christian rewrites)
    if (left > 0) return say([['', left === 1 ? 'One line of the poster still holds the street.' : left + ' lines of the poster still hold the street.']]);
    say([['', 'Every line is answered. The face on the poster has stopped grinning. It’s peeling at one corner, from the inside, as if someone wants out.']]);
  }
  // a made-up answer: it costs a little. Another poster goes up, and he's a little bigger. (STAND-IN, Christian rewrites)
  const MADE = [
    ['“He’s a plant. Somebody from out of state is paying for all this.”', 'You don’t know that. The poster likes it anyway: a villain behind the villain. Somebody down the block pastes up a smaller one.'],
    ['“If he wins, they’ll close the library. Everybody says so.”', 'Everybody. The poster loves everybody. A second, smaller poster appears down the street.'],
    ['“It’s rigged anyway. They already picked someone.”', 'The grin gets a little wider. Fear does his campaigning for free. Another small poster goes up.'],
  ];
  function made(c) {
    const s = S(),
      M = MADE[s.made % MADE.length],
      room = s.made < COPIES.length;
    if (room) s.made++;
    save();
    say([['', 'You say it like you know it: ' + M[0]], ['', room ? M[1] : 'Every lamp post on the block already has one. He just stands a little taller.'], ['', '(The line is still there. Only something true, or an honest story, will answer it.)']]);
  }
  // a lesser fiction: Aesop's frogs, in the game's own words. It works, for now, and leaves its log.
  function fable(c) {
    const s = S();
    s.fable[c.id] = 1;
    save();
    // STAND-IN (Christian rewrites). Aesop, "The Frogs Who Desired a King", told in the game's own words.
    say(
      [
        ['', 'You tell it the old one: the frogs in the pond who begged the sky for a king. The sky dropped a log in. Too quiet, they said. Send a real one. The sky sent a stork.'],
        ['', 'The line goes quiet. It liked the story; it isn’t sure whose side the story was on. A log lies at the foot of the pole.'],
        ['', '(A story answered it. It didn’t say what’s true. It will come back weaker, not gone.)'],
      ],
      afterAnswer
    );
  }
  function copyLook() {
    // STAND-IN (Christian rewrites)
    say([['', 'A smaller copy of the poster. Same face, eyes turned away. You made this one, a little, by saying what you didn’t know.']]);
  }

  // ---------- the sources: the courthouse, the library, the museum ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the clerk's, the librarian's and the volunteer's words; the facts are sourced
  function clerkSeat() {
    ask('County clerk: The administrator? That seat’s been open a while. What do you want to know?', [
      {
        t: 'Is it elected?',
        f: () =>
          say(
            [
              ['County clerk', 'No. State law, chapter 59, section 18. Here, I’ll read it to you.'],
              ['', '“The county administrator shall be appointed by majority vote of the board.”'],
              ['County clerk', 'Nobody runs for it. Nobody campaigns for it. There’s no ballot with it on. The board picks, by a vote, at a meeting.'],
            ].concat(note(['appoint'])),
            clerkSeat
          ),
      },
      {
        t: 'Who is elected, then?',
        f: () =>
          say(
            [['County clerk', 'The board. Twenty-one supervisors, one from each district, every April, for two years. Them you can vote for.']].concat(note(['april'])),
            clerkSeat
          ),
      },
    ]
      .concat(
        solved()
          ? [
              {
                t: 'Where does the public sit?',
                f: () =>
                  // the World door, after: the real meeting, and a seat in it
                  say([
                    ['County clerk', 'In the chairs at the back of the board room. The agenda goes up ahead of time. Come early if it’s a big one.'],
                    ['County clerk', 'Funny. Somebody left a folding chair out there yesterday, and a hat on it.'],
                  ]),
              },
            ]
          : []
      )
      .concat([{ t: 'That’s all' }]));
  }
  function libMeetings() {
    ask('Librarian: The state’s rules for public meetings? Reference shelf. Which part?', [
      {
        t: 'Notice of meetings',
        f: () =>
          say(
            [
              ['', 'Wisconsin Statutes 19.84. Every meeting of a public body gets public notice: the time, the place, what’s on the agenda.'],
              ['', 'Posted in public places or on the body’s website, “at least 24 hours prior” to the meeting.'],
              ['Librarian', 'And then you just go. Sit at the back. It’s the most boring superpower in the state.'],
            ].concat(note(['notice'])),
            libMeetings
          ),
      },
      {
        t: 'The walking quorum',
        f: () =>
          say(
            [
              ['', 'The attorney general’s open meetings guide: a “walking quorum” is a chain of small private talks among members who agree to act together. It’s against the law.'],
              ['Librarian', 'That one’s a rule for them, mind. Not a door for you.'],
            ].concat(note(['quorum'])),
            libMeetings
          ),
      },
      { t: 'That’s all' },
    ]);
  }
  const page101 = re => {
    try {
      const p = (typeof MUS_PAGES !== 'undefined' ? MUS_PAGES : []).find(q => q.pg === 101 && q.l.some(l => re.test(l)));
      return p ? p.l : null;
    } catch (e) {
      return null;
    }
  };
  function musVillage(cb) {
    ask('Volunteer: Elections in the old village? Page 101 has two good bits.', [
      {
        t: 'The surprise voters, 1879',
        f: () =>
          say(
            [['Volunteer', 'Here it is, in the 1922 History, page 101.']]
              .concat((page101(/SURPRISE/) || ['In the spring of 1879 Antigo’s people camped out on the road the night before the town election, and “won by superior numbers.”']).map(l => ['', l]))
              .concat([['Volunteer', 'Nobody rode in to save them. They walked, and slept in a ditch, and turned up.']])
              .concat(note(['voters'])),
            () => musVillage(cb)
          ),
      },
      {
        t: 'The village in 1878',
        f: () =>
          say(
            [['Volunteer', 'Page 101 again.']]
              .concat((page101(/eighteen people/) || []).map(l => ['', l]))
              .concat(note(['far1878'])),
            () => musVillage(cb)
          ),
      },
      { t: 'Back', f: cb },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o && o.r9a)) {
        if (/^County clerk: Langlade County Clerk/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Is the county administrator elected?', f: clerkSeat, r9a: 1 });
        } else if (/^Librarian: Welcome in/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Public meetings (reference)', f: libMeetings, r9a: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          opts = opts.slice();
          const back = typeof musLookUp === 'function' ? musLookUp : () => {};
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Elections in the old village', f: () => musVillage(back), r9a: 1 });
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- the block acts out a Western, a little: neighbours near the poster (about one in two) ----------
  // STAND-IN (Christian rewrites). Each: the genre's stock line comes out of them first; then their own words; then what they do.
  const NOTICE = [
    ['This town ain’t big enough for— ...Why did I say it like that?', 'Subsidiarity, my mother called it: decide things as close to home as they can be decided. That means us, at the meeting. Not a face on a poster.', 'They write the board’s next meeting on the back of a hand.'],
    ['Somebody oughta ride in and— Huh. Listen to me.', 'Scripture says pray for those in authority. Doesn’t say wait for one to ride in. I’ll pray for whoever the board picks. Even if it’s him.', 'A short prayer, head bowed, right there on the sidewalk; then on down the street.'],
    ['Reckon it’s high noon somewhere. ...It’s not noon.', 'Luther put good government in the daily bread. Bread you have to bake. You don’t win it in a duel.', 'They go and brush the snow off the bench by the bookstore.'],
    ['Draw, stranger— No. No, I’m not doing that.', 'Hillel said don’t separate yourself from the community. A poster that tells you to wait for one man is asking you to.', 'They take a picture of the poster to send to family, then look up when the board meets.'],
    ['This here’s a one-horse— It is not. We have several.', 'The Quran says believers settle their affairs by consulting each other. A board that talks it over in the open is closer to that than a showdown.', 'They look up which district they live in.'],
    ['Reckon I’ll mosey on down to the— Mosey. I have never once moseyed.', 'Marcus Aurelius: what isn’t good for the hive isn’t good for the bee. Somebody still has to go to the hive.', 'They stand at the curb a moment, cold on purpose, then walk up Clermont toward the courthouse.'],
    ['Nobody tells me what— Okay, that one’s just me.', 'Honestly? Fewer offices, smaller county. Why do we need an administrator at all? Ask that at the meeting. That’s my vote.', 'The question goes down on paper, so the nerve doesn’t go first.'],
    ['Folks round here— I’m from Milwaukee.', 'Appointed means I can’t vote for it, and I don’t love that. Some counties elect an executive instead. That’s a real argument. This poster isn’t one.', 'They head up Clermont to ask the clerk how a county decides which kind it has.'],
    ['Get out of town by sundown— Who wrote that? Who wrote that in my mouth?', 'Right speech: is it true, is it kind, is it the time? That poster fails one of three before you get to the face.', 'Someone hands them a flyer. They fold it and don’t pass it on.'],
    ['Wanted: dead or— No. Absolutely not.', 'A promise to save the town is a hypothesis. Test it: who picks, when, where. Then believe it or don’t.', 'They write WHO PICKS? on a slip and stick it to the pole under the poster.'],
    ['Saddle up, pardner— I don’t have a horse. I have a Buick.', 'My granddad sat in the back of every board meeting for thirty years. Never said a word. They all knew he was there.', 'They decide to go to one. Just one. To see.'],
    ['Doesn’t matter who wins. Nothing changes.', 'Nothing changes. ...Unless nobody’s there when they pick. Then something does.', 'Nothing else is said, but they don’t walk away either.'],
  ];
  // only grown-ups speak these lines: the townsperson's own age (the same test the townsfolk sheets use)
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
        if (n && n.tf && !solved() && G && !G.inside && (n.seed || 0) % 2 === 1 && adult(n) && CLAIMS.some(live) && Math.abs(n.x - LAMP.x) < 20 && Math.abs(n.y - LAMP.y) < 10) {
          const L = NOTICE[((n.seed || 0) >> 1) % NOTICE.length];
          const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
          return say([[w || '', L[0]], [w || '', L[1]], ['', L[2]]], () => {
            n.talking = false;
            n.wait = 90;
          });
        }
      } catch (e) {}
      return next(n);
    });
  }
  // in the Fig Tree: a handwritten card on the LOCAL HISTORY shelf, pointing out the door
  if (typeof figTile === 'function' && typeof FIG_SHELVES !== 'undefined') {
    extend('figLook', function (next, x, y) {
      try {
        const f = G.inside && G.inside.f;
        if ((f === 'main' || f === 'up') && figTile(x, y) === 'K' && !solved() && S().seen) {
          const sh = FIG_SHELVES[(x * 7 + y * 3 + (f === 'up' ? 5 : 0)) % FIG_SHELVES.length];
          if (/^LOCAL HISTORY/.test(sh))
            // STAND-IN (Christian rewrites)
            return say([['', sh], ['', 'A handwritten card in front of the spines: “WHO PICKS THE COUNTY ADMINISTRATOR? Not a poster. Ask the county clerk at the courthouse. The library has the meeting rules. The museum has how the old village voted.”']]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- all three lines answered: he peels off the poster ----------
  function rise() {
    // STAND-IN (Christian rewrites)
    say(
      [
        ['', 'The poster’s corner lifts, and lifts, and the man on it steps down off the paper onto the curb: a stranger in a long coat and a tall hat, flat as print, the grin still on.'],
        ['THE STRANGER', 'Every town wants one of me. Somebody from nowhere, who settles it all at noon so nobody has to go to a meeting.'],
        ['THE STRANGER', 'Look at them all watching. ...Not you. Them.'],
        ['', 'He keeps glancing past you, over your shoulder, to somebody you can’t see.'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    // STAND-IN (Christian rewrites). The rule, said before the fight.
    say(
      [
        ['', 'He always plays to someone. The board over him says who, and it changes every turn.'],
        ['', 'PLAYING TO THE STREET: the street is chanting one line of his poster. Answer that line with its true thing (UNDERSTAND). A different true thing just won’t land.'],
        ['', 'PLAYING TO YOU: he’s daring you to draw. Don’t. GUARD, and he flinches. Hitting him is part of his show.'],
      ],
      () =>
        ask('THE STRANGER waits at the duel line.', [
          { t: 'Face him', f: fight },
          { t: 'Not yet', f: () => say([['', 'He tips the hat. He’s got all the time in the world. That’s rather the point of him.']]) },
        ])
    );
  }
  function afterMenu() {
    const s = S();
    const opts = [];
    if (!s.back) opts.push({ t: 'Turn over the torn poster', f: backLook });
    opts.push({
      t: 'Look at the clean square',
      // STAND-IN (Christian rewrites). The World door: a public post, and the real meeting up Clermont.
      f: () => say([['', 'A clean, pale square on the signal pole where the poster was. Anybody could put up a true notice here. Up Clermont, the courthouse tower.']]),
    });
    opts.push({ t: 'Leave it' });
    ask('The signal pole on the corner of Fifth and Clermont.', opts);
  }
  function backLook() {
    const s = S();
    s.back = 1;
    save();
    // STAND-IN (Christian rewrites). The Stories door: the next stage, and his own paper (invented; never the real one).
    say([
      ['', 'A scrap of the poster is still pasted to the back of the pole. On its back, in pencil, a printer’s note:'],
      ['', '“No. 1 of 7. Too soon: they read it. Next time, don’t ask them to vote for anything. A paper of my own. Every front page, whoever they clapped for last.”'],
      ['', 'Under it, smaller, in the same hand, as if added later: “Well played.”'],
      ['', 'You put the scrap in your coat.'],
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, in words.
  function facePeaceful(st) {
    st = st || { n: 0, to: pick() };
    const tgt = st.to;
    const ans = id => {
      const c = claim(id);
      return S().done[id] ? c.cmd : 'THE FROGS’ KING';
    };
    const opts = CLAIMS.map(c => ({
      t: 'Say: ' + ans(c.id),
      f: () => {
        if (tgt !== c.id) return say([['', tgt === 'you' ? 'He draws first. It’s only a finger and a “bang”, but the street laughs with him.' : 'True, but it isn’t what they’re chanting. It doesn’t land.']], () => facePeaceful({ n: st.n, to: pick() }));
        st.n++;
        if (st.n >= 3) return say([['', 'The street hears it. The chant stops.']], integrate);
        return say([['', 'The street hears it. The chant falters. He turns to play to somebody else.']], () => facePeaceful({ n: st.n, to: pick() }));
      },
    })).concat([
      {
        t: 'Don’t draw',
        f: () => {
          if (tgt !== 'you') return say([['', 'You stand still. He doesn’t even look; he’s playing to the street.']], () => facePeaceful({ n: st.n, to: pick() }));
          st.n++;
          if (st.n >= 3) return say([['', 'Nobody draws. He flinches, and the act goes out of him.']], integrate);
          return say([['', 'Nobody draws. He flinches. For a moment the grin isn’t there.']], () => facePeaceful({ n: st.n, to: pick() }));
        },
      },
      { t: 'Not yet', f: () => say([['', 'He tips the hat and steps back onto the paper.']]) },
    ]);
    // STAND-IN (Christian rewrites)
    ask(tgt === 'you' ? 'He’s playing to YOU. Hand on his hip: “Draw.”' : 'He’s playing to THE STREET. They chant: ' + claim(tgt).chant, opts);
  }
  function pick() {
    return Math.random() < 0.35 ? 'you' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
  }

  // ---------- the battle: THE STRANGER ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r9a;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = ASPECTS.truth || 'A TRUE THING';
  for (const c of CLAIMS) {
    if (typeof SKILLS === 'undefined') break;
    SKILLS['r9a_t' + c.id] = { name: c.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r9c: c.id, desc: 'Answer “' + c.chant.replace(/[“”]/g, '') + '” with what is true. Free.' };
  }
  if (typeof SKILLS !== 'undefined')
    SKILLS.r9a_fable = { name: 'THE FROGS’ KING', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 9, anim: 'cast', fx: ['dmg'], r9c: 'fable', desc: 'Aesop, against any line you quieted with it. Half as strong as the truth. Free.' };
  const truthIds = () => {
    const s = S(),
      out = CLAIMS.filter(c => s.done[c.id]).map(c => 'r9a_t' + c.id);
    if (CLAIMS.some(c => s.fable[c.id] && !s.done[c.id])) out.push('r9a_fable');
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
  // STAND-IN (Christian rewrites): every name and line of the foe
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE STRANGER',
      arch: 'THE HERO A TOWN WAITS FOR, SO IT DOESN’T HAVE TO GO',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r9dust',
      kind: 'mind',
      m: { hp: 1.0, mag: 0.7, atk: 0.7 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r9a_0', 'r9a_1', 'r9a_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE STRANGER steps off the paper, flat as print, and squares up at the duel line.', '“Folks are watching. Let’s give ’em a show.”'],
      rule: {
        tell: 'He always plays to someone; the board over him says who, each turn. PLAYING TO THE STREET: answer the line they chant with its true thing (UNDERSTAND). PLAYING TO YOU: don’t draw. GUARD, and he flinches. Hitting him is part of his show.',
      },
      named: 'Not a hero and not a villain: a town’s wish not to have to show up, printed on a stranger.',
      listen: 'Under the drawl, very quietly: “Is anybody actually coming?”',
      freed: 'He takes off the hat. It folds out into a chair.',
    };
    Object.assign(FSKILLS, {
      r9a_0: { name: 'QUICK DRAW', line: 'His hand moves first. It’s only a finger, and “bang”, but it lands.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r9a_1: { name: 'PLAY TO THE CROWD', line: 'He turns to the street with his arms wide, and the chant hits you like weather.', kind: 'mind', power: 5, tgt: 'one', fx: ['dmg'] },
      r9a_big: { name: 'HIGH NOON', line: 'The sun stops overhead. Everybody waits for somebody else to do something.', kind: 'mind', power: 6, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // who he plays to: the street (one of his lines) or you; never the same line twice running
  function roll(u) {
    const prev = u.r9to;
    let t;
    for (let i = 0; i < 6; i++) {
      t = Math.random() < 0.34 ? 'you' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
      if (t !== prev) break;
    }
    u.r9to = t;
  }
  // the rule, in the hit itself (judged against what the board said when the command was chosen)
  if (typeof applyHit === 'function') {
    // what happened is written on the board's second line, not popped over his face; only the engine's numbers pop
    const note_ = (foe, t, col) => {
      foe.r9last = t;
      foe.r9lastC = col;
    };
    // with two or more fighters a wrong command costs a little more: the street hears the mistake and gets louder
    const wrong = foe => {
      if (livingParty().length >= 2) foe.r9loud = (foe.r9loud || 0) + 1;
    };
    extend('applyHit', function (next, a) {
      try {
        if (inMine() && a.u && a.u.side === 'p' && !a.counter) {
          const foe = (a.tgts || []).find(isMine) || (BT.units || []).find(u => isMine(u) && alive(u));
          if (!foe) return next(a);
          const to = a.r9seen != null ? a.r9seen : foe.r9to;
          const sk = a.sk || {};
          const isGuard = sk === SKILLS.guard || sk.name === 'GUARD';
          const duo = livingParty().length >= 2;
          if (isGuard) {
            const r = next(a);
            if (to !== 'you') {
              note_(foe, 'HE ISN’T PLAYING TO YOU', '#8a90a8');
              wrong(foe);
            }
            if (to === 'you' && alive(foe)) {
              // nobody drew: he flinches
              hurt(foe, Math.max(1, Math.round(foe.st.hpMax * 0.12)), a.u, '#e8d27a');
              foe.r9flinch = 1;
              note_(foe, 'NOBODY DREW. HE FLINCHES', '#e8d27a');
              if (alive(foe)) roll(foe);
            }
            return r;
          }
          if (!(a.tgts || []).some(isMine)) return next(a);
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (to === 'you' && (hits || sk.r9c)) {
            // you drew: he gets the duel he wanted, and fires first. A small cost; he doesn't heal.
            hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.12 : 0.08))), foe, '#e87a5a');
            note_(foe, 'YOU DREW. HE FIRED FIRST', '#e87a5a');
            wrong(foe);
            return;
          }
          if (sk.r9c) {
            const ok = sk.r9c === to || (sk.r9c === 'fable' && fableFor().includes(to));
            if (!ok) {
              note_(foe, 'TRUE, BUT NOT THE CHANT', '#8a90a8');
              wrong(foe);
              return;
            }
            const m = a.mult;
            if (foe.r9flinch) a.mult = (a.mult || 1) * 1.5;
            const r = next(a);
            a.mult = m;
            foe.r9flinch = 0;
            foe.r9heard = 1;
            foe.r9loud = Math.max(0, (foe.r9loud || 0) - 1);
            foe.r9right = (foe.r9right || 0) + 1; // one more neighbour turns up behind the party
            note_(foe, 'THE STREET HEARS: ' + sk.name, '#9fc8e8');
            if (alive(foe)) roll(foe);
            return r;
          }
          if (hits) {
            const m = a.mult;
            a.mult = (a.mult || 1) * (duo ? 0.2 : 0.33); // a fight is part of his show
            const r = next(a);
            a.mult = m;
            note_(foe, 'HE PLAYS IT UP', '#e8a05a');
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
        if (f) q.r9seen = f.r9to;
      } catch (e) {}
      return r;
    });
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      u.turn++;
      const big = u.turn % 5 === 0;
      const was = u.r9to;
      // a chant nobody answered gets louder (only passing a whole turn by costs this; one wrong answer doesn't)
      if (was !== 'you' && !u.r9heard) u.r9loud = (u.r9loud || 0) + 1;
      u.r9heard = 0;
      roll(u);
      const loud = u.r9loud || 0;
      if (big) {
        const sk = Object.assign({}, FSKILLS.r9a_big, { power: FSKILLS.r9a_big.power + loud });
        return { u, sk, sid: 'r9a_big', tgts: foeTargets(u, sk) };
      }
      const sid = was === 'you' ? 'r9a_0' : 'r9a_1';
      const sk = Object.assign({}, FSKILLS[sid], { power: FSKILLS[sid].power + (sid === 'r9a_1' ? 2 * loud : 0) });
      if (sid === 'r9a_1' && loud) sk.line = 'Nobody answered the chant, so it’s louder now. It hits you like weather.';
      return { u, sk, sid, tgts: foeTargets(u, sk) };
    });
  }
  function tellText(u) {
    if (u.r9to === 'you') return 'PLAYING TO: YOU  “DRAW!”';
    const c = claim(u.r9to);
    return 'PLAYING TO THE STREET: ' + (c ? c.chant : '?');
  }
  // his turns until HIGH NOON (every fifth of his turns)
  const noonIn = u => 5 - (u.turn % 5);
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        if (!u.r9to) roll(u);
        const [x, y] = foePos(u),
          s = tellText(u);
        ctx.font = SMALL;
        // the board: on the street at his feet, between him and the turn strip, so it never covers his hat or face
        const w = Math.min(SW - 4, Math.ceil(ctx.measureText(s).width) + 10),
          bx = Math.round(Math.max(2, Math.min(SW - w - 2, x - w / 2))),
          by = Math.min(FH - 30, y + 6);
        const you = u.r9to === 'you';
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, you ? '#6a2a1e' : '#2a3a52');
        R(bx, by + 11, w, 1, you ? '#b8382c' : '#4a6ab0');
        txt(s, bx + w / 2, by + 3, you ? '#f8d8a0' : '#c8e0f8', 'center', SMALL);
        // what just happened, and the countdown: top left, above the party, clear of him
        const n = noonIn(u),
          lines = [];
        if (u.r9last) lines.push([u.r9last, u.r9lastC || '#9fc8e8']);
        lines.push([n === 1 ? 'HIGH NOON NEXT: GUARD' : 'HIGH NOON IN ' + n, n === 1 ? '#f8d8a0' : '#c8b88e']);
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
  // folded in: each right answer brings one more neighbour in a winter coat onto the street behind the party, the way
  // the 1879 voters turned up. The game's own townsfolk sheets (winter set), drawn at their own pixel size.
  function voters() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function' || !BT) return;
    const foe = BT.units.find(isMine);
    const n = Math.min(8, (foe && foe.r9right) || 0);
    const sheets = ['winter_m', 'winter_w', 'winter_em', 'winter_ew'].map(id => TFS.find(d => d.id === id)).filter(Boolean);
    if (!sheets.length) return;
    for (let i = 0; i < n; i++) {
      const d = sheets[i % sheets.length];
      tfsDraw({ d, v: (i * 3) % 4 }, 10 + (i >> 1) * 16 + (i % 2) * 8, 134 + (i % 2) * 8, 'right', 0);
    }
  }
  // the backdrop: a dusty main street at high noon, false fronts in silhouette, the duel line, and the neighbours who turn up
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r9dust') return next(kind);
      R(0, 0, SW, FH, '#e8c878');
      for (let i = 0; i < 5; i++) R(0, i * 10, SW, 10, ['#f0d890', '#ecd084', '#e8c878', '#e4c06c', '#e0b862'][i]);
      // the sun, straight overhead
      R(SW / 2 - 9, 6, 18, 18, '#fff0c0');
      R(SW / 2 - 7, 4, 14, 22, '#fff0c0');
      // false fronts: flat silhouettes in two tones, square tops and steps, no signs
      const fronts = [[0, 40, 46], [46, 52, 38], [84, 36, 50], [SW - 150, 48, 44], [SW - 106, 34, 54], [SW - 52, 44, 52]];
      for (const [fx, fy, fw] of fronts) {
        R(fx, 50 + fy - 40, fw, 132 - (50 + fy - 40), '#9a7650');
        R(fx, 50 + fy - 40, fw, 2, '#b89068');
        R(fx + 6, 70 + fy - 40, 8, 12, '#6a4c30');
        R(fx + fw - 16, 70 + fy - 40, 8, 12, '#6a4c30');
      }
      // the street
      R(0, 132, SW, FH - 132, '#b8966a');
      R(0, 132, SW, 2, '#9c7a4e');
      for (let y = 140; y < FH; y += 9) R(0, y, SW, 1, '#9c7a4e');
      // the duel line
      for (let y = 136; y < FH; y += 4) R(SW / 2 - 1, y, 2, 2, '#7a5a36');
      try {
        voters();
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
      { foes: [FOE], bg: 'r9dust', boss: 1, noEscape: 1, r9a: 1 },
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
            ['', 'You come to on the bench by the bookstore. Nothing is lost. He is back on the paper, grinning.'],
            ['', 'Read the board over him. The street chanting a line: answer that line. Playing to you: don’t draw. GUARD.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: the stranger takes a seat ----------
  function integrate() {
    const s = S();
    // STAND-IN (Christian rewrites)
    say(
      [
        ['THE STRANGER', 'Nobody drew. Nobody waited for noon. You just... told them what’s true, and where to sit.'],
        ['THE STRANGER', 'You know what I am? I’m what a town makes when it’s tired. Somebody to ride in, so nobody else has to put their boots on.'],
        ['', 'He takes off the hat. It unfolds, with a creak, into a plain metal folding chair.'],
        ['THE STRANGER', 'They’ve got chairs like this at the back of the board room, I hear. For anybody.'],
        ['', 'He tucks it under his arm and walks up Clermont toward the courthouse, getting less flat with each step, until he is just a man going to a meeting.'],
        ['', 'Across the street, for a second, the man in the tall hat is clapping, slowly, to nobody. Then he stops, as if he had forgotten someone was watching, and is gone.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        const fl = CLAIMS.filter(c => s.fable[c.id] && !s.done[c.id]).length;
        // STAND-IN (Christian rewrites)
        say(
          [['', 'Fifth Avenue is asphalt again. The signal pole is a signal pole. The seat stays empty a while longer, and it will be filled the way the law says: by the board, at a meeting anyone can sit in.']]
            .concat(fl ? [['', 'A log still lies by the pole, where a story stood in for what was true.']] : [])
            .concat([['', 'A scrap of the poster is still stuck to the back of the pole.']])
        );
      }
    );
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 120 x 150 art px at the bosses' FOE_PX, like every still. 1 px #1a1410 outline round every shape, flat 3 tones per
  // material, lit from the upper left, no anti-aliasing, no alpha. Paper #c8b88e / #e8dcb4 / #f6eed6; coat #2a2430 /
  // #463c50 / #64587a; hat #141018 / #2a2430 / #463c50; skin #c89870 / #f0c8a0; grin #8a2a20; red band #8a2a20 / #b8382c /
  // #d8584a; star #b89038 / #e8c060 / #fff0a0. A flat paper man stepping off a torn poster: tall hat, long coat, one hand
  // at the hip, the other thrown open away from the party, to an audience off the edge; eyes turned that way too.
  function paintStranger() {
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
    const PAPER = ['#c8b88e', '#e8dcb4', '#f6eed6'],
      COAT = ['#2a2430', '#463c50', '#64587a'],
      HAT = ['#141018', '#2a2430', '#463c50'],
      RED = ['#8a2a20', '#b8382c', '#d8584a'],
      STAR = ['#b89038', '#e8c060', '#fff0a0'];
    // the torn poster behind him, its lower half still on the pole: paper with a ragged top edge
    for (let y = 92; y < 146; y++)
      for (let x = 8; x < 112; x++) {
        const top = 92 + ((x * 7) % 9) + (x % 13 === 0 ? 4 : 0);
        if (y < top) continue;
        set(x, y, x < 11 ? PAPER[2] : x > 108 || y > 143 ? PAPER[0] : PAPER[1]);
      }
    // three printed lines on the poster, two pasted over with white slips
    for (let i = 0; i < 3; i++) for (let x = 18; x < 102; x += 4) set(x, 122 + i * 6, '#1a1410');
    for (let x = 16; x < 104; x++) {
      set(x, 121, '#ffffff');
      set(x, 122, '#ffffff');
      set(x, 123, '#ffffff');
    }
    for (let x = 20; x < 96; x += 2) set(x, 122, '#4a6ab0');
    // legs and boots, stepping down off the paper
    box(46, 96, 10, 34, COAT);
    box(64, 96, 10, 30, COAT);
    box(42, 128, 16, 7, HAT, 3);
    box(62, 124, 18, 7, HAT, 3);
    // the long coat, flaring
    for (let y = 44; y < 104; y++) {
      const half = 14 + Math.round((y - 44) * 0.22);
      for (let x = 60 - half; x < 60 + half; x++) set(x, y, x < 60 - half + 3 ? COAT[2] : x > 60 + half - 5 ? COAT[0] : COAT[1]);
    }
    // the split at the front of the coat, and a shirt front
    for (let y = 70; y < 104; y++) set(60, y, COAT[0]);
    box(55, 44, 10, 20, PAPER, 1);
    // a red sash, and the star: a ballot box star, not a lawman's badge
    box(46, 66, 28, 5, RED);
    const star = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) if (Math.abs(dx) + Math.abs(dy) <= 4 || (Math.abs(dx) <= 1 && Math.abs(dy) <= 5) || (Math.abs(dy) <= 1 && Math.abs(dx) <= 5)) set(cx + dx, cy + dy, dx + dy < -2 ? STAR[2] : dx + dy > 2 ? STAR[0] : STAR[1]);
    };
    star(48, 54);
    // the arms: one hand on the hip (toward the party), the other thrown open the other way, to an audience off the
    // edge of the fight that the party can't see
    for (let k = 0; k < 18; k++) {
      const x = 43 - Math.round(k * 0.3);
      set(x, 50 + k, COAT[2]);
      set(x - 1, 50 + k, COAT[1]);
      set(x - 2, 50 + k, COAT[1]);
      set(x - 3, 50 + k, COAT[0]);
    }
    box(36, 66, 8, 6, ['#a87850', '#c89870', '#f0c8a0']);
    for (let k = 0; k < 28; k++) {
      const x = 75 + k,
        y = 50 - Math.round(k * 0.45);
      for (let d = 0; d < 5; d++) set(x, y + d, d < 1 ? COAT[2] : d > 3 ? COAT[0] : COAT[1]);
    }
    box(102, 33, 8, 7, ['#a87850', '#c89870', '#f0c8a0']);
    for (let i = 0; i < 4; i++) set(110 + (i % 2), 33 + i * 2, '#c89870'); // open fingers
    // the head: pale, long-jawed, the grin
    box(50, 22, 20, 22, ['#a87850', '#c89870', '#f0c8a0']);
    for (let x = 52; x < 68; x++) set(x, 37, '#8a2a20');
    for (let x = 53; x < 67; x += 2) set(x, 38, '#ffffff');
    set(51, 36, '#8a2a20');
    set(68, 36, '#8a2a20');
    // eyes turned away from the party, to the same unseen audience
    for (const ex of [54, 63]) {
      set(ex, 29, '#ffffff');
      set(ex + 1, 29, '#ffffff');
      set(ex + 2, 29, '#ffffff');
      set(ex + 2, 29, K);
      set(ex + 2, 30, K);
    }
    // the tall hat
    box(48, 2, 24, 18, HAT, 3);
    box(40, 18, 40, 4, HAT, 3);
    box(48, 14, 24, 3, RED);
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
      img.src = paintStranger().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { S, save, CLAIMS, FACTS, KEY: LK, tell: (cid, id) => tell(claim(cid), id), fable: cid => fable(claim(cid)), made: cid => made(claim(cid)), fight, integrate, rise, posterMenu, paintStranger, roll, reset: () => { ST = null; } };
})();
// =====================================================================
//  ART WAITING (no ChatGPT this round). One prompt for THE STRANGER's battle still, in the .md.
// =====================================================================
