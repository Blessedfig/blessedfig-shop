'use strict';
// =====================================================================
//  DRAFT r12-story-shadow · "The calendar of days that never come" (game bots, round 12, Stories, Dec 14, 2026)
//  Drift stage 2, the uncanny. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE;
//  each one carries "(Stand-in.)", which the game strips in view (pubText). ANY DAY NOW is a working title for the
//  servant of Daimon; Christian names it.
//
//  WHAT IT IS: the town's own calendar (core/townevents.js) is empty after the cook-off and parade of Dec 2. Something
//  has filled the gap. In the middle of the crossing of Fifth and Clermont (the public roadway, in front of no shop)
//  stands a tall wooden Advent calendar nobody set up, with thirty-five little doors: more days than December has.
//  The doors open by themselves, one after another, and just before the last one they all snap shut and it starts
//  again. That is the trick, and the game names it: a countdown that resets, so you keep looking. Behind three of its
//  doors are days that never come: THE LONG LIGHT (Dec 21, the sun up past supper, the 100th lantern walk nobody
//  organised), THE EIGHTH SUNDAY OF ADVENT (every candle at once, a perfect Christmas, no more waiting), and FOUNDERS'
//  NIGHT (Dec 24, "the 145th anniversary of the night the first train came in"). Neighbours have set lawn chairs out
//  on the crossing to save their spots, and are putting off the real season to wait for these.
//  The shadow under it: what the fiction gives people is something to look forward to in the dark; the fear under it
//  is that the real December (short days, an empty chair at the table, a town with nothing on after Dec 2) is not
//  enough. Met and integrated, not destroyed: the longing is good when it waits for a day that comes.
//  THE UNDO is reality, read in person at three places (each with a true decoy that slides off):
//    · the library (617 Clermont): NOAA's solar calculator for Antigo: Dec 21, 2026 is the SHORTEST day.
//    · someone with a parish bulletin on Clermont by the library: Advent is four Sundays (Nov 29 to Dec 20, 2026).
//    · the museum (404 Superior): the first train came on Aug 15, 1881, and was met with a barrel of lemonade.
//  A MADE-UP answer feeds it a little (one more door grows on its side; the foe is 5% bigger).
//  A LESSER FICTION (Andersen's "The Fir-Tree", 1844) quiets a door for now, at a small cost.
//  THE FIGHT (THE STORY only): ANY DAY NOW, whose board says which door it opened. A DAY THAT ISN'T is answered by its
//  own true thing; TODAY (a plain real day) is lived, GUARD: don't wait for anything. Its countdown never reaches zero.
//  DOORS: (World) the saved chairs folded and stacked on the corner with a note for whoever organises a real winter
//  evening; (Stories) the thirty-fifth door, the one it never opened, and a pencil note in a tall slanting hand.
//
//  RULES KEPT: draft state only in localStorage 'unwritten-draft-r12-story-shadow', tied to G.started (NEW GAME starts fresh).
//  It never reads the real clock or the real date: its doors open on the game's frame counter and the story's state,
//  so nothing rewards coming back on a real day, and nothing counts down a real day. No business, school, church,
//  newspaper or the post office is a villain or covered by the effect: everything stands on the public roadway of the
//  crossing. No real person: every neighbour, the librarian and the volunteer are invented roles. No new image files:
//  everything is drawn in code on whole pixels, 1 px #1a1410 ink, flat 3 tones.
// =====================================================================
const DRAFT_R12SA = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r12-story-shadow';
  const K = '#1a1410';
  const FOE = 'r12a_any';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => [l[0], SI(l[1])]), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);

  // where it stands: the middle of the crossing of Fifth and Clermont (public roadway). Clermont runs x 750-754; Fifth
  // runs rows 955-961. The calendar takes two road cells; the saved chairs sit across the crossing's south edge.
  const TW = { x: 753.0, y: 958.95, cells: [[752, 958], [753, 958]] };
  const CHAIRS = [751.5, 752.5, 753.5, 754.5].map(x => ({ x, y: 959.75, cell: [Math.floor(x), 959] }));
  const STACK = { x: 751.5, y: 959.75, cell: [751, 959] }; // after: the chairs folded and stacked, at the crossing's corner
  const LADY = { x: 753.5, y: 940.9, cell: [753, 940] }; // on Clermont's sidewalk beside the library, south of its door

  // ---------- the three days behind its doors (STAND-IN: Christian rewrites every line) ----------
  const DAYS = [
    {
      id: 'light',
      label: 'Door 21: THE LONG LIGHT',
      line: '“Monday, December 21: THE LONG LIGHT. This year the sun stays up past supper. The 100th Lantern Walk, dusk to dawn, right here. Bring nothing. It’s all arranged.”',
      board: '“THE LONG LIGHT”',
      right: 'solstice',
      cmd: 'THE SHORTEST DAY',
      door: 20,
      want: 'light, in the dark of the year',
    },
    {
      id: 'sunday',
      label: 'Door 27: THE EIGHTH SUNDAY OF ADVENT',
      line: '“Sunday, December 27: THE EIGHTH SUNDAY OF ADVENT. Every candle lit at once. Christmas, perfect at last, everybody home. No more waiting.”',
      board: '“THE EIGHTH SUNDAY”',
      right: 'four',
      cmd: 'FOUR SUNDAYS',
      door: 26,
      want: 'a Christmas with nobody missing',
    },
    {
      id: 'found',
      label: 'Door 24: FOUNDERS’ NIGHT',
      line: '“Thursday, December 24: FOUNDERS’ NIGHT, the 145th. The night the first train came in. The whole town on Fifth till dawn. Leave your car on the street to save your spot.”',
      board: '“FOUNDERS’ NIGHT”',
      right: 'train',
      cmd: 'LEMONADE IN AUGUST',
      door: 23,
      want: 'to belong to a town that celebrates itself',
    },
  ];
  // ---------- what is true, and where it is read ----------
  const FACTS = {
    solstice: { src: 'lib', t: 'The shortest day', s: 'Worked out with NOAA’s solar calculator for Antigo: Monday, December 21, 2026 is the shortest day of the year. Sunrise about 7:32, sunset about 4:17. Eight hours and forty-five minutes of light. Then the days lengthen, a few seconds at first.' },
    sunset: { src: 'lib', t: 'The earliest sunset', s: 'The same calculator: the earliest sunset was back on December 9, about 4:14. The evenings have been a little longer every day since. The mornings stay dark till about January 2.' },
    four: { src: 'bul', t: 'Four Sundays of Advent', s: 'The parish bulletin: Advent is four Sundays. This year November 29, December 6, 13 and 20. One more candle each week. Christmas Eve is Thursday the 24th.' },
    rose: { src: 'bul', t: 'The rose candle', s: 'The bulletin: the third Sunday is Gaudete, “Rejoice”, and its candle is rose, not purple.' },
    train: { src: 'mus', t: 'When the first train came', s: 'The 1922 History, page 26: the first train pulled into Antigo on August 15, 1881. It was a temperance village, so the women set out a great barrel of lemonade, and the feast was sandwiches.' },
    city: { src: 'mus', t: 'When Antigo became a city', s: 'A framed bird’s-eye print at the museum: Antigo in 1886, “one year after incorporation as a city.”' },
  };
  const SRC = { lib: 'The library', bul: 'The parish bulletin', mus: 'The museum' };
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong door
  const SLIDE = {
    sunset: 'True, and it sounds like good news: the evenings are already lengthening. The door likes that very much. Its gold gets brighter. It wanted you to hope a little harder.',
    rose: 'True, and lovely. But a rose candle is still one candle on one Sunday. It doesn’t say how many Sundays there are. The door stays open.',
    city: 'True, and a real date. But a city charter isn’t a night anybody stayed up for. The door doesn’t even blink.',
  };

  // ---------- draft state: its own key, tied to the save it was played in ----------
  const blank = () => ({ facts: {}, done: {}, fable: {}, made: 0, seen: 0, solved: 0, won: 0, lost: 0, last: 0, small: 0, notes: 0, pencil: '' });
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
  const answered = d => !!(S().done[d.id] || S().fable[d.id]);
  const live = d => !solved() && !answered(d);
  const allAnswered = () => DAYS.every(answered);
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const day = id => DAYS.find(d => d.id === id);

  // ---------- drawing (screen space, whole pixels, like the town's own overlays) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const on = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  const WOOD = ['#4a2e1c', '#6e4428', '#946038'],
    ROOF = ['#6a1e18', '#9a2c22', '#c4473a'],
    SNOW = ['#b8c4d4', '#dce4ee', '#f8fbff'],
    PAPER = ['#c8b88e', '#e8dcb4', '#f6eed6'],
    GOLD = ['#a8782a', '#e8c060', '#fff0a0'],
    FIR = ['#1e4a2e', '#2e6a3e', '#4a8a52'],
    FACE = ['#d8b898', '#f0d8bc', '#fbeedd'];
  // how many doors stand open right now: they open one by one, about every two seconds, from 21 to 34, and then all
  // snap shut back to 21 and begin again. It never reaches 35. (The game's frame counter, never the real clock.)
  const openNow = () => 21 + ((frame >> 7) % 14);
  const snapping = () => openNow() === 34 && (frame & 127) > 96;
  // the calendar: a tall wooden house with a red roof under snow, a round window at the top with a face in it, and a
  // grid of thirty-five little doors, five across and seven down. About 44 x 92 px, all on whole pixels.
  function tower(lit) {
    const [X, Y] = scr(TW.x, TW.y);
    if (!on(X, Y, 120)) return;
    const s = S(),
      gone = solved();
    if (gone) return;
    const shake = snapping() ? ((frame >> 1) & 1) : 0;
    const x0 = X - 21 + shake;
    // the plinth, sitting in the snow on the road
    R(X - 25, Y - 7, 50, 7, K);
    R(X - 24, Y - 6, 48, 5, WOOD[0]);
    R(X - 24, Y - 6, 48, 1, WOOD[1]);
    R(X - 26, Y - 2, 52, 2, SNOW[1]);
    // made-up answers grow extra doors on its right side (up to three)
    for (let k = 0; k < Math.min(3, s.made); k++) {
      const ex = x0 + 42,
        ey = Y - 50 + k * 10;
      R(ex, ey, 9, 9, K);
      R(ex + 1, ey + 1, 7, 7, lit ? GOLD[1] : WOOD[2]);
      R(ex + 3, ey + 3, 3, 3, lit ? GOLD[2] : GOLD[1]);
    }
    // the body
    R(x0 - 1, Y - 76, 44, 70, K);
    R(x0, Y - 75, 42, 68, WOOD[1]);
    R(x0, Y - 75, 2, 68, WOOD[2]);
    R(x0 + 39, Y - 75, 3, 68, WOOD[0]);
    // the roof: a stepped gable in three reds under a cap of snow
    for (let k = 0; k < 9; k++) {
      const half = 25 - k * 3,
        ry = Y - 78 - k * 2;
      if (half < 2) break;
      R(X + shake - half - 1, ry - 1, half * 2 + 2, 4, K);
      R(X + shake - half, ry, half * 2, 2, k < 2 ? ROOF[0] : k < 5 ? ROOF[1] : ROOF[2]);
      if (k >= 5) R(X + shake - half, ry, half * 2, 1, SNOW[2]);
    }
    R(X + shake - 25, Y - 78, 50, 1, SNOW[1]);
    // the round window with the face in it (stepped circle, flat tones): looking up, hopeful
    const wx = X + shake,
      wy = Y - 66;
    for (let dy = -6; dy <= 6; dy++)
      for (let dx = -7; dx <= 7; dx++) {
        const d = dx * dx + dy * dy * 1.3;
        if (d > 50) continue;
        R(wx + dx, wy + dy, 1, 1, d > 34 ? K : d > 22 ? FACE[0] : dx + dy < -2 ? FACE[2] : FACE[1]);
      }
    R(wx - 3, wy - 2, 1, 2, '#3a2a2a');
    R(wx + 2, wy - 2, 1, 2, '#3a2a2a');
    R(wx - 1, wy + 2, 3, 1, '#a85a4a');
    // the doors: five across, seven down, numbered (in the story) 1 to 35 from the top left. Open ones glow.
    const n = openNow();
    for (let i = 0; i < 35; i++) {
      const c = i % 5,
        r = (i / 5) | 0,
        dx = x0 + 4 + c * 7,
        dy = Y - 57 + r * 7;
      R(dx, dy, 7, 7, K);
      const ev = DAYS.find(d => d.door === i);
      if (ev && (s.done[ev.id] || s.fable[ev.id])) {
        // answered: a slip of plain paper pasted over it (true), or a fir sprig tucked in (a story)
        R(dx + 1, dy + 1, 5, 5, s.done[ev.id] ? PAPER[2] : FIR[1]);
        if (s.done[ev.id]) R(dx + 2, dy + 3, 3, 1, PAPER[0]);
        else R(dx + 3, dy + 1, 1, 5, FIR[2]);
        continue;
      }
      if (i === 34) {
        // the thirty-fifth door: it never opens. A gold keyhole; it rattles just before everything snaps shut.
        R(dx + 1, dy + 1, 5, 5, WOOD[0]);
        R(dx + 3, dy + 2, 1, 2, GOLD[1]);
        continue;
      }
      const open = i < n && !(snapping() && i >= 21);
      if (open) {
        R(dx + 1, dy + 1, 5, 5, lit ? GOLD[1] : GOLD[0]);
        R(dx + 2, dy + 2, 3, 3, lit ? GOLD[2] : GOLD[1]);
        if (ev) R(dx + 3, dy + 3, 1, 1, '#ffffff');
      } else {
        R(dx + 1, dy + 1, 5, 5, WOOD[2]);
        R(dx + 4, dy + 3, 1, 1, WOOD[0]);
      }
    }
    // a lesser fiction's mark: a small fir in the snow at its foot
    if (DAYS.some(d => s.fable[d.id] && !s.done[d.id])) {
      const fx = X - 30,
        fy = Y - 1;
      R(fx - 5, fy - 13, 11, 13, K);
      for (let k = 0; k < 4; k++) R(fx - 1 - k, fy - 12 + k * 3, 3 + k * 2, 3, FIR[k % 2 ? 1 : 2]);
      R(fx, fy - 2, 1, 2, WOOD[0]);
    }
  }
  // a paper day flutters out of the newest open door and drifts down onto the crossing, a whole pixel at a time;
  // it never leaves the crossing
  function leaves() {
    if (solved()) return;
    const [X, Y] = scr(TW.x, TW.y);
    if (!on(X, Y, 120)) return;
    const t = frame & 127;
    if (t > 90 || snapping()) return;
    const i = openNow() - 1,
      c = i % 5,
      r = (i / 5) | 0;
    const sx = X - 21 + 4 + c * 7 + 3,
      sy = Y - 57 + r * 7 + 3;
    const q = t / 90,
      lx = sx + Math.round(q * 26 + Math.sin(q * 9) * 4),
      ly = sy + Math.round(q * (Y + 18 - sy));
    R(lx - 1, ly - 1, 6, 7, K);
    R(lx, ly, 4, 5, PAPER[2]);
    R(lx, ly, 4, 1, ROOF[1]);
  }
  // a folding lawn chair, seen from behind (they face the calendar), snow on the seat
  function chair(cx, cy, k) {
    const [X, Y] = scr(cx, cy);
    if (!on(X, Y, 30)) return;
    const web = k % 2 ? ['#2e6a4a', '#4a8a62'] : ['#2a4a7a', '#4a6ab0'];
    R(X - 7, Y - 18, 14, 13, K);
    R(X - 6, Y - 17, 12, 11, '#c0c4cc');
    for (let j = 0; j < 4; j++) R(X - 5, Y - 16 + j * 3, 10, 2, j % 2 ? web[0] : web[1]);
    R(X - 6, Y - 17, 12, 1, SNOW[2]);
    R(X - 7, Y - 6, 2, 6, K);
    R(X + 5, Y - 6, 2, 6, K);
    R(X - 6, Y - 5, 1, 4, '#8a8f98');
    R(X + 6, Y - 5, 1, 4, '#8a8f98');
    R(X - 8, Y - 1, 16, 1, SNOW[0]);
  }
  // after: the chairs folded and stacked at the crossing's corner, a card tucked in the top one
  function stack() {
    const [X, Y] = scr(STACK.x, STACK.y);
    if (!on(X, Y, 30)) return;
    for (let j = 0; j < 4; j++) {
      R(X - 8, Y - 4 - j * 3, 16, 4, K);
      R(X - 7, Y - 3 - j * 3, 14, 2, j % 2 ? '#2e6a4a' : '#2a4a7a');
      R(X - 7, Y - 3 - j * 3, 14, 1, '#c0c4cc');
    }
    R(X - 2, Y - 19, 7, 6, K);
    R(X - 1, Y - 18, 5, 4, PAPER[2]);
    // a story that stood in for the truth: the small fir stays at the curb
    const s = S();
    if (DAYS.some(d => s.fable[d.id] && !s.done[d.id])) {
      const fx = X - 14,
        fy = Y;
      R(fx - 5, fy - 13, 11, 13, K);
      for (let k = 0; k < 4; k++) R(fx - 1 - k, fy - 12 + k * 3, 3 + k * 2, 3, FIR[k % 2 ? 1 : 2]);
      R(fx, fy - 2, 1, 2, WOOD[0]);
    }
  }
  // the neighbours saving their spots: two of them stand by the chairs, facing the calendar, a thermos in one hand
  function savers() {
    if (solved() || typeof TFS === 'undefined' || typeof tfsDraw !== 'function') return;
    [
      ['winter_m', 751.5, 960.95, 0],
      ['winter_ew', 754.5, 960.95, 2],
    ].forEach(([id, wx, wy, v]) => {
      const d = TFS.find(q => q.id === id);
      if (!d) return;
      if (G && Math.abs(G.x + 0.5 - wx) < 0.8 && Math.abs(G.y + 0.5 - wy) < 0.8) return;
      const [X, Y] = scr(wx, wy);
      if (!on(X, Y, 40)) return;
      tfsDraw({ d, v }, X, Y, 'up', 0);
    });
  }
  // the someone with a bulletin, by the library (the game's own winter townsfolk sheet)
  function lady() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function') return;
    const d = TFS.find(q => q.id === 'winter_w');
    if (!d) return;
    const [X, Y] = scr(LADY.x, LADY.y);
    if (!on(X, Y, 40)) return;
    tfsDraw({ d, v: 1 }, X, Y, 'left', 0);
    R(X - 9, Y - 17, 6, 8, K);
    R(X - 8, Y - 16, 4, 6, PAPER[2]);
  }
  const kidSouth = () => G && G.y >= 959 && Math.abs(G.x + 0.5 - TW.x) < 3;
  extend('drawTown', function (next) {
    const r = next.apply(this, arguments);
    if (!outside()) return r;
    try {
      if (solved()) stack();
      else {
        if (kidSouth()) {
          tower(true);
          CHAIRS.forEach((c, k) => chair(c.x, c.y, k));
          savers();
        }
      }
      lady();
    } catch (e) {}
    return r;
  });
  // the calendar and its paper days are drawn over the night tint, so the lit doors read after dark
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      if (!kidSouth() && !solved()) {
        tower(true);
        CHAIRS.forEach((c, k) => chair(c.x, c.y, k));
        savers();
      }
      leaves();
    } catch (e) {}
  });
  // its cells, the chairs and the bulletin's neighbour are solid (so no one stands inside them)
  extend('solidM', function (next, mx, my) {
    try {
      if (typeof G !== 'undefined' && G && !G.inside) {
        if (mx === LADY.cell[0] && my === LADY.cell[1]) return true;
        if (!solved()) {
          if (TW.cells.some(c => c[0] === mx && c[1] === my)) return true;
          if (CHAIRS.some(c => c.cell[0] === mx && c.cell[1] === my)) return true;
        } else if (mx === STACK.cell[0] && my === STACK.cell[1]) return true;
      }
    } catch (e) {}
    return next(mx, my);
  });

  // ---------- traffic: while the calendar stands, cars stop short of it and wait (nothing drives under or behind it) ----------
  // Car positions are in metres (a cell is 4 m). The zone is the whole crossing, where the calendar, its chairs and the
  // people waiting stand, padded by about half a car: traffic on Fifth and Clermont waits at the edge of it.
  const CZ = { x0: 751 * 4 - 2, x1: 755 * 4 + 2, y0: 955.5 * 4, y1: 961 * 4 };
  const inZone = c => c.x > CZ.x0 && c.x < CZ.x1 && c.y > CZ.y0 && c.y < CZ.y1;
  if (typeof lifeCars === 'function' && typeof LIFE !== 'undefined') {
    extend('lifeCars', function (next, dt) {
      const stand = outside() && !solved();
      const was = stand ? new Map(LIFE.cars.map(c => [c, { r: c.r, i: c.i, dir: c.dir, s: c.s, off: c.off, vmax: c.vmax, x: c.x, y: c.y, h: c.h, len: c.len, inz: inZone(c) }])) : null;
      const r = next(dt);
      if (!stand) return r;
      try {
        LIFE.cars = LIFE.cars.filter(c => {
          const o = was.get(c);
          if (!inZone(c)) return true;
          if (!o || o.inz) return false; // spawned or already standing in it: gone (never in view, the calendar covers it)
          Object.assign(c, o); // it would have driven into the calendar: hold it where it was, waiting
          delete c.inz;
          c.v = 0;
          return true;
        });
      } catch (e) {}
      return r;
    });
  }

  // ---------- facing it ----------
  const nearTower = (x, y) => x >= 751 && x <= 754 && y >= 957 && y <= 959;
  const isTowerCell = (x, y) => TW.cells.some(c => c[0] === x && c[1] === y) || CHAIRS.some(c => c.cell[0] === x && c.cell[1] === y);
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y);
      if (x === LADY.cell[0] && y === LADY.cell[1]) return bulletinTalk();
      if (solved()) {
        if (x === STACK.cell[0] && y === STACK.cell[1]) return afterMenu();
        return next(x, y);
      }
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      if (isTowerCell(x, y)) return CHAIRS.some(c => c.cell[0] === x && c.cell[1] === y) ? chairLook() : towerMenu();
      // standing right beside the calendar, A finds it whichever way the kid faces
      if (nearTower(G.x, G.y) && !isTowerCell(G.x, G.y)) return towerMenu();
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
            ['', 'In the middle of the crossing, where Fifth meets Clermont, stands a wooden Advent calendar taller than a man. A red roof under snow. A round window at the top with a face in it, looking up.'],
            ['', 'Its little doors are opening by themselves, one after another, each with a soft click and a glow. A paper day flutters out of each one and settles on the road.'],
            ['', 'Across the crossing, somebody has set out lawn chairs to save their spots. Snow on the seats. Two neighbours stand beside them with a thermos, facing it, waiting.'],
            ['', 'You count the doors without meaning to. Thirty-five. December has thirty-one days.'],
          ]);
        }
      }
    } catch (e) {}
    return next.call(this);
  });

  function chairLook() {
    sa([
      ['', 'A folding lawn chair on the crossing, snow on the seat. A strip of tape on the back says whose spot it is. Somebody has been saving it for days.'],
      ['', 'The calendar is just up from here. Face it to read its doors.'],
    ]);
  }
  function towerMenu() {
    if (solved()) return afterMenu();
    const s = S(),
      open = DAYS.filter(d => !s.done[d.id]);
    if (!open.length) return rise();
    const menu = () =>
      qa(
        allAnswered() ? 'Every big door is quiet. A story is standing in for the truth behind some of them. Which door?' : 'Which door?',
        open
          .map(d => ({ t: d.label + (s.fable[d.id] ? ' (a story, for now)' : ''), f: () => dayMenu(d) }))
          .concat(allAnswered() ? [{ t: 'Face it now', f: rise }] : [])
          .concat([{ t: 'Watch it count', f: watchIt }, { t: 'Leave it' }])
      );
    if (allAnswered()) return menu();
    sa(
      [
        ['', 'A wooden Advent calendar in the middle of the road. Up close the doors are numbered in gold, 1 to 35. Behind each open one is a paper day, and on each paper day, an event.'],
        ['', 'Most are small and lovely: a sleigh ride, a cocoa table, a choir. Three are big, and they’re the ones everybody on the corner is talking about.'],
      ],
      menu
    );
  }
  // the trick, named and shown (never used on the player): a countdown that resets
  function watchIt() {
    const s = S(),
      first = !s.small;
    s.small = 1;
    save();
    sa(
      [
        ['', 'You stand and watch. Click: door 29. Click: 30. 31. The neighbours by the chairs lean forward. 32. 33. 34.'],
        ['', 'The thirty-fifth door rattles. And every door from 21 up snaps shut at once, and door 21 clicks open again, glowing, brand new.'],
        ['', 'Nobody on the corner seems to notice it started over. They only notice it’s almost here.'],
      ].concat(
        first
          ? [
              ['', 'Down at the foot, in small gold letters: “Check back soon! Something wonderful is always just behind the next door.”'],
              ['', 'The people who make games and apps have a name for this: a countdown that resets. It never reaches zero, so you never stop checking. It runs on nothing but your looking.'],
            ]
          : [['', 'Door 21 again. Almost.']]
      ),
      towerMenu
    );
  }
  function dayMenu(d) {
    sa([['', d.label + ', behind its door:'], ['THE PAPER DAY', d.line]], () =>
      qa('What do you do with it?', [
        { t: 'Answer it with something true', f: () => tellMenu(d) },
        { t: 'Say something that sounds right', f: () => made(d) },
        { t: 'Tell it a story instead', f: () => fable(d) },
        { t: 'Leave it' },
      ])
    );
  }
  const held = () => Object.keys(FACTS).filter(id => S().facts[id]);
  function tellMenu(d) {
    const h = held();
    if (!h.length)
      return sa([
        ['', 'You don’t know one true thing about that day. Only how good it sounds.'],
        ['', 'The library is just up Clermont, and someone stands outside it every week with Sunday’s bulletin. The historical society’s museum on Superior keeps the town’s real dates.'],
      ]);
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    qa(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () => qa(SRC[k] + ':', h.filter(id => FACTS[id].src === k).map(id => ({ t: FACTS[id].t, f: () => tell(d, id) })).concat([{ t: 'Back', f: () => tellMenu(d) }])),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): what happens when a door is answered. Someone gets up from their chair and goes to
  // do the real thing the made-up day was standing in for.
  const BACK = {
    light: 'The gold behind door 21 goes out like a lamp. A man by the chairs folds his up. “Shortest day. Right. I was going to wait till it was light to fix my mother’s porch step.” He looks at the sky. “It’s light now. Sort of.” He goes.',
    sunday: 'Door 27 swings shut and stays shut. A woman with a thermos stands a long moment. “Nobody’s missing on a day that doesn’t come. That’s why I wanted it.” Then: “The twentieth. Four candles. I’ll set his place anyway.” She takes her chair home.',
    found: 'Door 24 goes dark, and the paper day curls up like a dry leaf. Someone laughs. “Lemonade. In August. Grandpa would’ve told me that.” She goes to move her car off Fifth before the plows come at night.',
  };
  function tell(d, id) {
    const s = S(),
      F2 = FACTS[id];
    if (d.right !== id) {
      const why = SLIDE[id] || 'True. It just doesn’t answer this day. The door stays open.';
      return sa([['', 'You hold it up to the paper day: ' + F2.s], ['', why]]);
    }
    s.done[d.id] = id;
    delete s.fable[d.id];
    save();
    if (typeof tone === 'function') [330, 392, 494].forEach((fr, i) => tone(fr, 0.22, 'triangle', 0.025, i * 0.11));
    sa([['', 'You hold it up to the paper day: ' + F2.s], ['', BACK[d.id]]], afterAnswer);
  }
  function afterAnswer() {
    const left = DAYS.filter(live).length;
    if (left > 0) return sa([['', left === 1 ? 'One big day is still glowing behind its door.' : 'Two big days are still glowing behind their doors.']]);
    sa([['', 'The doors stop clicking. In the round window at the top, the face stops looking up, and looks down, at you.']]);
  }
  // a made-up answer feeds it: whatever you say, it turns into one more day to wait for
  const MADE = [
    ['“It’s just a marketing thing some company put up.”', 'A new little door pushes out of its side, already glowing: “WHO PUT ME HERE? FIND OUT ON THE 30TH!” Now people are waiting for that too.'],
    ['“People these days just can’t wait for anything.”', 'Another door grows out of its side: “THE DAY EVERYONE LEARNS PATIENCE.” Someone by the chairs writes it on their hand.'],
    ['“Christmas is ruined anyway. Who cares.”', 'A third door: “THE DAY IT GETS FIXED.” It glows the brightest of all.'],
  ];
  function made(d) {
    const s = S(),
      M = MADE[s.made % MADE.length],
      room = s.made < 3;
    if (room) s.made++;
    save();
    sa([['', 'You say it like you know it: ' + M[0]], ['', room ? M[1] : 'No new door this time. The ones it has glow a little warmer.'], ['', '(The paper day is still there. Only something true, or an honest story, will answer it.)']]);
  }
  // a lesser fiction: Hans Christian Andersen's "The Fir-Tree" (1844), told in the game's own words
  function fable(d) {
    const s = S();
    s.fable[d.id] = 1;
    save();
    sa(
      [
        ['', 'You tell it the old one: the little fir in the forest that couldn’t enjoy the sun or the wind or the hares jumping over it, because it was always waiting to be taller, to be chosen, to go somewhere grand.'],
        ['', 'Then it was chosen, and dressed in candles, and it was so busy waiting for the next evening to be even better that it hardly felt the one it had. In the attic, afterwards, it remembered the forest, and understood.'],
        ['', 'The door goes quiet. It isn’t sure whose side the story was on. A little fir has come up out of the snow at the calendar’s foot.'],
        ['', '(A story answered it. It didn’t say what’s true. It will come back weaker, not gone.)'],
      ],
      afterAnswer
    );
  }

  // ---------- the sources: the library, the bulletin, the museum ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the librarian's words; the times are computed with NOAA's solar method for Antigo
  function libSun() {
    qa('Librarian: The sun in December? We can work it out on NOAA’s solar calculator, for Antigo. It’s public, anybody can. Which day?', [
      {
        t: 'The shortest day',
        f: () =>
          sa(
            [
              ['Librarian', 'Here. Monday, December 21. Sunrise about 7:32, sunset about 4:17. Eight hours and forty-five minutes. The least light of the whole year.'],
              ['Librarian', 'The solstice itself is at 2:50 that afternoon. After that it turns. A few seconds more light a day at first. By New Year’s, four minutes.'],
              ['Librarian', 'I always go out and look at it on the twenty-first. Four seventeen. Then I know.'],
            ].concat(note(['solstice'])),
            libSun
          ),
      },
      {
        t: 'The earliest sunset',
        f: () =>
          sa(
            [
              ['Librarian', 'People think it’s the twenty-first. It isn’t. Earliest sunset was December 9, about 4:14. The evenings have been getting longer for a week.'],
              ['Librarian', 'The mornings keep getting darker, though, till about January 2. The sun isn’t in a hurry either way.'],
            ].concat(note(['sunset'])),
            libSun
          ),
      },
      { t: 'That’s all' },
    ]);
  }
  // STAND-IN (Christian rewrites): the volunteer's words; page 26 is the 1922 History's own text (already in the game)
  function musDays(cb) {
    qa('Volunteer: Anniversaries? People ask for those around Christmas. Which one?', [
      {
        t: 'When the first train came',
        f: () =>
          sa(
            [['Volunteer', 'The 1922 History, page 26.']]
              .concat(((typeof MUS_PAGES !== 'undefined' && MUS_PAGES[7] && MUS_PAGES[7].l) || []).map(l => ['', l]))
              .concat([['Volunteer', 'August. Lemonade and sandwiches in the summer heat. Nobody stayed up all night for it, as far as the book says. It was a temperance village.']])
              .concat(note(['train'])),
            () => musDays(cb)
          ),
      },
      {
        t: 'When Antigo became a city',
        f: () =>
          sa(
            [['Volunteer', 'See that bird’s-eye print on the wall? “Antigo in 1886, one year after incorporation as a city.” So, 1885.'], ['Volunteer', 'A charter’s a real date. Nobody throws a parade for paperwork, mind.']].concat(note(['city'])),
            () => musDays(cb)
          ),
      },
      { t: 'Back', f: cb },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o && o.r12a)) {
        if (/^Librarian: Welcome in/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Reference: the sun in December', f: libSun, r12a: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          opts = opts.slice();
          const back = typeof musLookUp === 'function' ? musLookUp : () => {};
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Anniversaries', f: () => musDays(back), r12a: 1 });
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });
  // STAND-IN (Christian rewrites): someone with Sunday's bulletin, on the sidewalk by the library. The parish is not
  // named; the practice is Advent's own (the wreath, four Sundays), and the reading is the King James text of Romans 13,
  // the old first-Sunday-of-Advent epistle, public domain.
  function bulletinTalk() {
    qa('Someone with a folded parish bulletin, reading it in the cold: Oh! Hello. Sunday’s bulletin. I never get to it on Sunday.', [
      {
        t: 'How many Sundays of Advent?',
        f: () =>
          sa(
            [
              ['Someone with a bulletin', 'Four. Always four. This year: November 29, December 6, 13 and 20. The fourth candle on the 20th. Then Christmas Eve’s a Thursday.'],
              ['', 'At the top of the page, the old reading for the first Sunday: “And that, knowing the time, that now it is high time to awake out of sleep … The night is far spent, the day is at hand.”'],
              ['Someone with a bulletin', 'One more candle a week. You wait, but it comes. That’s the whole point of waiting.'],
              ['Someone with a bulletin', 'Catholic or Lutheran, we’ve both got four candles on the wreath. My sister’s church does it too. Nobody’s got eight.'],
            ].concat(note(['four'])),
            bulletinTalk
          ),
      },
      {
        t: 'Why is one candle pink?',
        f: () => sa([['Someone with a bulletin', 'Rose, Father says, not pink. The third Sunday, Gaudete. It means “rejoice.” Halfway there, cheer up.']].concat(note(['rose'])), bulletinTalk),
      },
      {
        t: 'Have you seen the calendar on the corner?',
        f: () =>
          sa(
            [
              ['Someone with a bulletin', 'The tall one in the road? My neighbour’s been sitting by it for days. Says she’s waiting for the Eighth Sunday.'],
              ['Someone with a bulletin', 'I didn’t have the heart. Her husband passed in March. A day that never comes can’t have anybody missing from it.'],
            ],
            bulletinTalk
          ),
      },
      { t: 'That’s all' },
    ]);
  }

  // ---------- neighbours near the calendar: its voice comes out of them first, then their own (everyone grown nearby) ----------
  // STAND-IN (Christian rewrites). Each: the calendar's promise in their mouth; their own words; what they do.
  const NOTICE = [
    ['Only a few more sleeps till the Eighth Sunday— there isn’t one, is there.', 'Advent is four Sundays. One more candle each week, and you wait for something that really comes. The waiting is the prayer.', 'They go to check the wreath at home still has its fourth candle, unlit, for Sunday.'],
    ['Can’t wait for the Everything Service— that’s not in any hymnal I know.', 'Romans 13 on the first Sunday: “now it is high time to awake out of sleep.” Awake. Not dreaming ahead.', 'They take their chair off the crossing and lean it on their shoulder.'],
    ['I’m saving my yes for the Lantern Walk— my yes?', 'Let your yes be yes. I told my sister I’d drive her to her appointment Thursday. That’s a real day. That one gets the yes.', 'They write THURSDAY on the back of their hand in pen.'],
    ['Counting down to the Long Light— we have our own eight nights of real light.', 'At Hanukkah it’s one more candle each night, eight nights, and every night happens. You don’t count down to a miracle. You light the one you’ve got.', 'They tuck their scarf in and walk home, not looking back at the doors.'],
    ['The calendar says the festival starts— calendars say all sorts of things.', 'Our months begin when somebody actually goes out and sees the new moon. You check the sky, not the paper. A calendar that never looks up…', 'They look up, for a long moment, at the real sky over Clermont.'],
    ['Founders’ Night, all night long— we’re in bed by nine.', 'We keep Second Christmas on the twenty-sixth. A day for visiting. A real twenty-sixth. Nobody needs half of one.', 'They start counting which neighbours they’ll visit on the 26th, on their fingers.'],
    ['I’ll start living properly once the Long Light— hm.', 'Seneca to his friend: “Hold every hour in your grasp… While we are postponing, life speeds by.” He wrote that two thousand years ago, about people like me.', 'They go and get the shovel and do the walk now.'],
    ['Leave the car on Fifth all night to save a spot— no, I won’t.', 'Winter parking ban, November to March: no car on any city street from 2:30 to 7 in the morning. My father plowed for the city. A car left on Fifth, the plow buries it.', 'They head for their car, keys out, to move it before dark.'],
    ['Sign me up for the Lantern Walk— wait, who’s running it? Nobody?', 'People here have asked for years for something to do in winter that isn’t a bar. A made-up festival is what you get when nobody organises the real one.', 'They write their phone number on a card: “Real winter evening. Who’s in?”'],
    ['So many more doors— I’ve been counting doors instead of days.', 'This is the only December I get this year. I’d rather have it than a perfect one.', 'They phone their brother, right there on the corner.'],
    ['The Eighth Sunday is confirmed— confirmed by whom?', 'A promise that never comes due can’t be tested. That’s not hope; it’s an unfalsifiable claim. Hope names a date and shows up.', 'They write “TEST: DEC 21, 4:17 P.M. WATCH THE SUN.” on a card and pocket it.'],
    ['Only a few more sleeps till— till what?', 'Some of us keep Bodhi Day on December 8. One man under one tree, waking up. Not later. There.', 'They stand very still in the snow for a breath, then walk on.'],
    ['Don’t take my festival away. It’s dark at four.', 'I need something to look forward to. You don’t know what January’s like in my house. ...Fine. The shortest day, then. At 4:17 I’ll come stand right here and watch it go, and know it’s coming back.', 'They fold their chair, slowly, and keep it under their arm. Partly convinced.'],
    ['Nothing’s coming anyway.', 'Nothing’s coming. ...Except the twenty-first comes. And after it the light. That’s not nothing. I guess.', 'They stay and watch the doors not open, arms folded, a little less sure.'],
    ['Christmas will be perfect this year, perf— it won’t. Dad’s chair.', 'That’s why I liked the Eighth Sunday. Nobody’s missing on a day that doesn’t come.', 'They go home to set the real table anyway, his place included.'],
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
        if (n && n.tf && !solved() && G && !G.inside && adult(n) && DAYS.some(live) && Math.abs(n.x - TW.x) < 20 && Math.abs(n.y - TW.y) < 12) {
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
            return sa([['', sh], ['', 'A handwritten card in front of the spines, in pencil: “Real dates: the museum on Superior (the 1922 History). The sun: ask at the library, they’ll look it up. Sundays: ask anybody with a bulletin.”']]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- all three days answered: the face in the window looks down ----------
  function rise() {
    sa(
      [
        ['', 'The roof creaks. The calendar leans down over you, and the face in the round window smiles, so hopefully it hurts.'],
        ['ANY DAY NOW', 'You took my three best days. Those were for them. It’s so dark here at four o’clock. Somebody had to give them something to look forward to.'],
        ['ANY DAY NOW', 'It’s almost here, you know. Whatever you’re waiting for. Just one more door.'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    sa(
      [
        ['', 'It opens one door every turn. The board under it says which. Read it every time.'],
        ['', 'A DAY THAT ISN’T (“THE LONG LIGHT”, “THE EIGHTH SUNDAY”, “FOUNDERS’ NIGHT”): say what’s true about it (UNDERSTAND). Another true thing won’t land. Waiting for it (GUARD) only makes it want you more.'],
        ['', 'TODAY: a plain real day behind the door. Don’t wait, don’t argue: live it. GUARD. Hitting it only tears off a page, and tomorrow’s is underneath.'],
        ['', 'Its countdown at the top never reaches zero. When it says NOT YET, everyone feels it.'],
      ],
      () =>
        qa('ANY DAY NOW holds open a door.', [
          { t: 'Not yet', f: () => sa([['', 'The face in the window brightens. “Not yet! Of course. Soon.” That’s rather the trouble with it.']]) },
          { t: 'Answer it', f: fight },
        ])
    );
  }
  function afterMenu() {
    const s = S();
    const opts = [];
    if (!s.pencil) opts.push({ t: 'Pencil a real day onto the card', f: pencil });
    if (!s.last) opts.push({ t: 'Open the thirty-fifth door', f: lastDoor });
    opts.push({
      t: 'Read the card in the chairs',
      // the World door: the saved chairs, folded and stacked, for whoever organises a real winter evening
      f: () =>
        sa([
          ['', 'The lawn chairs, folded and stacked at the corner of the crossing. Tucked into the top one, a card in several hands:'],
          ['', '“For the real one. Whoever gets it together, the chairs are here. —The people who were waiting.” Under it, a phone number, and in another hand: “Dec 21, 4:17, this corner. Watching the sun go. Bring a thermos.”'],
        ].concat(s.pencil && PENCIL[s.pencil] ? [['', 'And at the bottom, in your own pencil: “' + PENCIL[s.pencil][1] + '”']] : [])),
    });
    opts.push({ t: 'Leave it' });
    qa('The corner of Fifth and Clermont.', opts);
  }
  // the World door, folded in: the player adds one real day of their own to the card (STAND-IN, Christian rewrites)
  const PENCIL = {
    sun: ['The shortest day’s sunset', 'Dec 21, 4:17. Here. I’ll bring a second thermos.', 'Somebody has already drawn a little sun next to it by the time you look again.'],
    call: ['A call you’ve been meaning to make', 'Call them. Not when it’s perfect. This week.', 'You don’t write who. You know who.'],
    walk: ['Shovelling next door’s walk', 'Next snow: the walk next door, before they’re up.', 'Under it, in a shaky hand: “I’ll do the other side.”'],
  };
  function pencil() {
    qa(
      'A stub of pencil is tied to the chairs with string. What real day do you put down?',
      Object.keys(PENCIL)
        .map(k => ({
          t: PENCIL[k][0],
          f: () => {
            const s = S();
            s.pencil = k;
            save();
            sa([['', 'You write it small, at the bottom of the card: “' + PENCIL[k][1] + '”'], ['', PENCIL[k][2]], ['', 'It isn’t a countdown. It’s just a day, and it’s coming.']]);
          },
        }))
        .concat([{ t: 'Not now' }])
    );
  }
  function lastDoor() {
    const s = S();
    s.last = 1;
    save();
    // the Stories door: the vacant county administrator's seat, and the Kefka figure's hand (invented, unnamed)
    sa([
      ['', 'In the snow by the chairs lies the thirty-fifth door, small, with its gold keyhole. It came off when the calendar folded. You open it.'],
      ['', 'Behind it, a paper day: “December 32: THE SEAT IS FILLED. A wonderful day for the county! No need to attend.”'],
      ['', 'On the back, in pencil, in a tall slanting hand: “No. 3 of 7. They’ll wait for any day I give them, and miss the one that’s real. Next: give them a date for the board’s meeting. Any date but the true one.”'],
      ['', 'You put it in your coat. The real meetings get posted. Anybody can read the notice.'],
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, in words.
  function facePeaceful(st) {
    st = st || { n: 0, to: pick() };
    const tgt = st.to;
    const ans = id => (S().done[id] ? day(id).cmd : 'THE FIR TREE');
    const opts = DAYS.map(d => ({
      t: 'Say: ' + ans(d.id),
      f: () => {
        if (tgt !== d.id) return sa([['', tgt === 'today' ? 'Behind that door was only today. You argued with it, and it went by while you did.' : 'True, but not about this day. The door stays open.']], () => facePeaceful({ n: st.n, to: pick() }));
        st.n++;
        if (st.n >= 3) return sa([['', 'The paper day goes blank in your hand. The doors stop clicking.']], integrate);
        return sa([['', 'That door swings shut. Another one clicks open.']], () => facePeaceful({ n: st.n, to: pick() }));
      },
    })).concat([
      {
        t: 'Don’t wait: live it',
        f: () => {
          if (tgt !== 'today') return sa([['', 'You stand and wait for it. It glows warmer. That door has you now.']], () => facePeaceful({ n: st.n, to: pick() }));
          st.n++;
          if (st.n >= 3) return sa([['', 'You go and do the plain thing behind the door. When you come back, the face in the window is watching you, and it isn’t waiting any more.']], integrate);
          return sa([['', 'You do the plain thing behind the door. The face in the window looks surprised, then something like relieved.']], () => facePeaceful({ n: st.n, to: pick() }));
        },
      },
      { t: 'Not yet', f: () => sa([['', 'It brightens. “Soon!”']]) },
    ]);
    qa(tgt === 'today' ? 'It opens a door: TODAY. ' + todayText() : 'It opens a door: ' + day(tgt).board, opts);
  }
  const TODAYS = ['THE WALK NEEDS SHOVELLING', 'SUPPER AT SIX', 'SOMEBODY AT THE DOOR', 'A LETTER TO ANSWER', 'THE DOG WANTS OUT'];
  const todayText = () => TODAYS[(frame >> 5) % TODAYS.length];
  function pick() {
    return Math.random() < 0.3 ? 'today' : DAYS[Math.floor(Math.random() * DAYS.length)].id;
  }

  // ---------- the battle: ANY DAY NOW ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r12a;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = ASPECTS.truth || 'A TRUE THING';
  for (const d of DAYS) {
    if (typeof SKILLS === 'undefined') break;
    SKILLS['r12a_t' + d.id] = { name: d.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r12d: d.id, desc: 'Answer ' + d.board.replace(/[“”]/g, '') + ' with what is true. Free.' };
  }
  if (typeof SKILLS !== 'undefined')
    SKILLS.r12a_fable = { name: 'THE FIR TREE', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 9, anim: 'cast', fx: ['dmg'], r12d: 'fable', desc: 'Andersen, against any day you quieted with it. Half as strong as the truth. Free.' };
  const truthIds = () => {
    const s = S(),
      out = DAYS.filter(d => s.done[d.id]).map(d => 'r12a_t' + d.id);
    if (DAYS.some(d => s.fable[d.id] && !s.done[d.id])) out.push('r12a_fable');
    return out;
  };
  const fableFor = () => DAYS.filter(d => S().fable[d.id] && !S().done[d.id]).map(d => d.id);
  if (typeof memberSkills === 'function') {
    extend('memberSkills', function (next, id, menu) {
      const out = next(id, menu);
      try {
        if (inMine() && (!menu || menu === 'und')) for (const t of truthIds().reverse()) if (!out.includes(t)) out.unshift(t);
      } catch (e) {}
      return out;
    });
  }
  const RULE_TELL = 'It opens one door a turn; the board says which. A DAY THAT ISN’T: say its true thing (UNDERSTAND); waiting for it feeds it. TODAY: don’t wait, live it: GUARD. Tearing off pages does little.';
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'ANY DAY NOW',
      arch: 'THE CALENDAR OF DAYS THAT NEVER COME',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r12acal',
      kind: 'mind',
      m: { hp: 1.0, mag: 0.7, atk: 0.7 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r12a_0', 'r12a_1', 'r12a_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['ANY DAY NOW leans down out of the crossing, its little doors clicking, the face in its window bright with hope.', '“It’s almost here. Just one more door.”'],
      rule: { tell: RULE_TELL },
      named: 'Not a monster: the wish for something to look forward to in the dark, cut loose from any real day.',
      listen: 'Under the clicking, very quietly: “What if the real one isn’t enough?”',
      freed: 'The doors stop. The face in the window looks at today.',
    };
    Object.assign(FSKILLS, {
      r12a_0: { name: 'ANY DAY NOW', line: 'A day that isn’t glows behind its door, close enough to touch. Today goes pale beside it.', kind: 'mind', power: 5, tgt: 'one', fx: ['dmg'] },
      r12a_1: { name: 'TODAY SLIPPED BY', line: 'You waited through it. The walk didn’t get shovelled; supper went cold.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r12a_big: { name: 'NOT YET!', line: 'Every door snaps shut at once and the countdown starts again. Everyone was so sure it was here.', kind: 'mind', power: 6, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // which door it opens: one of the three days that never come, or TODAY; never the same one twice running
  function roll(u) {
    const prev = u.r12to;
    let t;
    for (let i = 0; i < 6; i++) {
      t = Math.random() < 0.3 ? 'today' : DAYS[Math.floor(Math.random() * DAYS.length)].id;
      if (t !== prev) break;
    }
    u.r12to = t;
    if (t === 'today') u.r12today = TODAYS[Math.floor(Math.random() * TODAYS.length)];
  }
  if (typeof applyHit === 'function') {
    const note_ = (foe, t, col) => {
      foe.r12last = t;
      foe.r12lastC = col;
    };
    // with two or more fighters a wrong command costs a little more: its longing grows
    const wrong = foe => {
      if (livingParty().length >= 2) foe.r12long = (foe.r12long || 0) + 1;
    };
    extend('applyHit', function (next, a) {
      try {
        if (inMine() && a.u && a.u.side === 'p' && !a.counter) {
          const foe = (a.tgts || []).find(isMine) || (BT.units || []).find(u => isMine(u) && alive(u));
          if (!foe) return next(a);
          const to = a.r12seen != null ? a.r12seen : foe.r12to;
          const sk = a.sk || {};
          const isGuard = sk === SKILLS.guard || sk.name === 'GUARD';
          const duo = livingParty().length >= 2;
          if (isGuard) {
            const r = next(a);
            if (to !== 'today') {
              // waiting for a day that isn't: it wants you more
              note_(foe, 'YOU WAITED FOR A DAY THAT ISN’T', '#8a90a8');
              foe.r12long = (foe.r12long || 0) + 1;
            } else if (alive(foe)) {
              // lived today: the plain day was real, and it was enough
              healUnit(a.u, Math.max(2, Math.round(a.u.st.hpMax * 0.1)));
              hurt(foe, Math.max(1, Math.round(foe.st.hpMax * 0.12)), a.u, '#e8d27a');
              foe.r12lived = 1;
              note_(foe, 'YOU LIVED IT: ' + (foe.r12today || 'TODAY'), '#e8d27a');
              if (alive(foe)) roll(foe);
            }
            return r;
          }
          if (!(a.tgts || []).some(isMine)) return next(a);
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (to === 'today' && (hits || sk.r12d)) {
            // you argued with a plain real day, and it went by while you did
            hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.12 : 0.08))), foe, '#e87a5a');
            note_(foe, 'YOU ARGUED WITH TODAY. IT WENT BY', '#e87a5a');
            wrong(foe);
            return;
          }
          if (sk.r12d) {
            const ok = sk.r12d === to || (sk.r12d === 'fable' && fableFor().includes(to));
            if (!ok) {
              note_(foe, 'TRUE, BUT NOT ABOUT THIS DAY', '#8a90a8');
              wrong(foe);
              return;
            }
            const m = a.mult;
            if (foe.r12lived) a.mult = (a.mult || 1) * 1.5;
            const r = next(a);
            a.mult = m;
            foe.r12lived = 0;
            foe.r12heard = 1;
            foe.r12long = Math.max(0, (foe.r12long || 0) - 1);
            foe.r12right = (foe.r12right || 0) + 1; // one more neighbour folds a chair and stands behind you
            note_(foe, 'THE DOOR SWINGS SHUT: ' + sk.name, '#9fc8e8');
            if (alive(foe)) roll(foe);
            return r;
          }
          if (hits) {
            const m = a.mult;
            a.mult = (a.mult || 1) * (duo ? 0.2 : 0.33); // tearing off a page: tomorrow's is underneath
            const r = next(a);
            a.mult = m;
            note_(foe, 'A PAGE TORN OFF. ANOTHER UNDER IT', '#e8a05a');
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
        if (f) q.r12seen = f.r12to;
      } catch (e) {}
      return r;
    });
  }
  // the countdown: every fifth turn NOT YET! hits everyone, and the top-left line warns a turn ahead
  const cdIn = u => 5 - (u.turn % 5);
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      u.turn++;
      const big = u.turn % 5 === 0;
      const was = u.r12to;
      // a day that isn't, that nobody answered for a whole turn, glows warmer (only letting a turn pass costs this)
      if (was !== 'today' && !u.r12heard) u.r12long = (u.r12long || 0) + 1;
      u.r12heard = 0;
      const lived = u.r12lived;
      roll(u);
      const lg = u.r12long || 0;
      if (big) {
        const sk = Object.assign({}, FSKILLS.r12a_big, { power: FSKILLS.r12a_big.power + lg });
        return { u, sk, sid: 'r12a_big', tgts: foeTargets(u, sk) };
      }
      if (was === 'today') {
        // today, lived: it only opens another door. Today, not lived: it slipped by (everyone's, with two or more)
        const sk = Object.assign({}, FSKILLS.r12a_1, lived ? { power: 1, line: 'It only opens another door. Today already happened.' } : livingParty().length >= 2 ? { tgt: 'all', power: 6 + lg, line: 'Nobody lived it, so today slipped by for all of you.' } : {});
        return { u, sk, sid: 'r12a_1', tgts: foeTargets(u, sk) };
      }
      const sk = Object.assign({}, FSKILLS.r12a_0, { power: FSKILLS.r12a_0.power + 2 * lg });
      if (lg) sk.line = 'It wants you more now. The day that isn’t glows so close you can almost hear the music.';
      return { u, sk, sid: 'r12a_0', tgts: foeTargets(u, sk) };
    });
  }
  function boardText(u) {
    if (u.r12to === 'today') return 'TODAY: ' + (u.r12today || 'SUPPER AT SIX');
    const d = day(u.r12to);
    return 'A DAY THAT ISN’T: ' + (d ? d.board : '?');
  }
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        if (!u.r12to) roll(u);
        const [x, y] = foePos(u),
          s = boardText(u);
        ctx.font = SMALL;
        const w = Math.min(SW - 4, Math.ceil(ctx.measureText(s).width) + 10),
          bx = Math.round(Math.max(2, Math.min(SW - w - 2, x - w / 2))),
          by = Math.min(FH - 30, y + 6);
        const today = u.r12to === 'today';
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, today ? '#2e4a2a' : '#4a2a4a');
        R(bx, by + 11, w, 1, today ? '#8ac070' : '#c07ac0');
        txt(s, bx + w / 2, by + 3, today ? '#e0f8c8' : '#f8d8f8', 'center', SMALL);
        const n = cdIn(u),
          lines = [];
        if (u.r12last) lines.push([u.r12last, u.r12lastC || '#9fc8e8']);
        lines.push([n === 1 ? 'NOT YET! NEXT TURN HITS ALL' : 'THE DAY IN ' + n, n === 1 ? '#f8d8a0' : '#c8b88e']);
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
  // each right answer: one more neighbour from the chairs comes to stand behind the party, chair folded under an arm
  function neighbours() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function' || !BT) return;
    const foe = BT.units.find(isMine);
    const n = Math.min(8, (foe && foe.r12right) || 0);
    const sheets = ['winter_w', 'winter_em', 'winter_m', 'winter_ew'].map(id => TFS.find(d => d.id === id)).filter(Boolean);
    if (!sheets.length) return;
    for (let i = 0; i < n; i++) {
      const d = sheets[i % sheets.length],
        X = 10 + (i >> 1) * 16 + (i % 2) * 8,
        Y = 134 + (i % 2) * 8;
      tfsDraw({ d, v: (i * 3) % 4 }, X, Y, 'right', 0);
      R(X + 3, Y - 14, 3, 10, K);
      R(X + 4, Y - 13, 1, 8, '#c0c4cc');
    }
  }
  // the backdrop: a December night over a giant wall calendar. Deep blue sky in flat bands, a grid of squares, the ones
  // past the 31st glowing gold, and a band of snow at the bottom. Whole pixels, flat tones.
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r12acal') return next(kind);
      ['#0e1428', '#141c36', '#1a2444'].forEach((c, i) => R(0, i * 44, SW, 44, c));
      const cw = Math.floor((SW - 20) / 7),
        ch = 16,
        gx = Math.floor((SW - cw * 7) / 2),
        gy = 22;
      for (let i = 0; i < 35; i++) {
        const c = i % 7,
          r = (i / 7) | 0,
          x = gx + c * cw,
          y = gy + r * ch;
        R(x, y, cw - 1, ch - 1, '#2a3458');
        R(x, y, cw - 1, 1, '#3a4870');
        if (i >= 31) {
          R(x + 2, y + 2, cw - 5, ch - 5, '#a8782a');
          R(x + 3, y + 3, cw - 7, ch - 7, '#e8c060');
        }
      }
      R(0, 128, SW, FH - 128, SNOW[1]);
      R(0, 128, SW, 2, SNOW[2]);
      R(0, 130, SW, 1, SNOW[0]);
      for (let y = 140; y < FH; y += 10) R(0, y, SW, 1, SNOW[0]);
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
      { foes: [FOE], bg: 'r12acal', boss: 1, noEscape: 1, r12a: 1 },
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
            ['', 'You come to on the bench by the bookstore. Somebody has put a paper day in your lap: “TOMORROW!” Nothing is lost.'],
            ['', 'Read the board. A day that isn’t: say its true thing. TODAY: don’t wait for anything, live it. GUARD.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: it stops counting ----------
  function integrate() {
    const s = S();
    sa(
      [
        ['ANY DAY NOW', 'You kept closing my doors. And then you kept doing the plain thing behind the other ones. Shovelling. Supper.'],
        ['ANY DAY NOW', 'I only wanted them to have something to look forward to. It’s so dark here. I didn’t understand that the twentieth was coming anyway. And the twenty-first. That they were enough.'],
        ['', 'The doors close, all thirty-five, and stay closed. The gold goes out of them, and they’re only painted wood.'],
        ['ANY DAY NOW', 'May I stay? Somewhere small. I could count down to real ones. Four Sundays. Twenty-four doors. Not one more.'],
        ['', 'It folds, door by door, roof and all, smaller and smaller, until it is an ordinary paper Advent calendar, twenty-four doors, the kind a child opens one of each morning. A woman from the chairs picks it up and takes it home for her grandson.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        const fl = DAYS.filter(d => s.fable[d.id] && !s.done[d.id]).length;
        sa(
          [['', 'The crossing is just a crossing again. The neighbours have folded their chairs and stacked them at the corner, with a card. Something small lies in the snow beside them: one little door, with a gold keyhole.']].concat(fl ? [['', 'A small fir stands in the snow at the curb, where a story stood in for what was true.']] : [])
        );
      }
    );
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 120 x 150 art px at the bosses' FOE_PX, like every still. 1 px #1a1410 outline round every shape, flat 3 tones per
  // material, lit from the upper left, no anti-aliasing, no alpha. Wood #4a2e1c / #6e4428 / #946038; roof #6a1e18 /
  // #9a2c22 / #c4473a; snow #b8c4d4 / #dce4ee / #f8fbff; gold #a8782a / #e8c060 / #fff0a0; porcelain #d8b898 / #f0d8bc
  // / #fbeedd; paper chain red #9a2c22 / green #2e6a3e. Facing right, toward the party: a tall wooden Advent-calendar
  // house leaning forward, a snowy gable roof, a round window at the top with a hopeful porcelain face looking up, a grid
  // of little doors (some open and glowing, the last one with a gold keyhole), two arms of paper chain (the kind
  // children tear a link off each day), one holding out a gold key, the other a lantern; no legs: it stands on a heap of
  // torn-off calendar pages.
  function paintAny() {
    const W = 120,
      H = 150;
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => {
      x |= 0;
      y |= 0;
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const get = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? px[y * W + x] : null);
    const fill = (x0, y0, w, h, c) => {
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) set(x, y, c);
    };
    // the heap of torn pages at the bottom: cream sheets, each with a red top strip, staggered
    const pages = [[30, 128], [46, 132], [62, 130], [78, 134], [38, 138], [56, 140], [72, 142], [24, 140], [86, 140]];
    for (const [x, y] of pages) {
      fill(x, y, 16, 10, PAPER[1]);
      fill(x, y, 2, 10, PAPER[2]);
      fill(x + 13, y, 3, 10, PAPER[0]);
      fill(x, y, 16, 2, ROOF[1]);
      fill(x + 4, y + 5, 7, 1, PAPER[0]);
    }
    // the body: a tall wooden house, from y 40 to 130, x 34 to 86
    for (let y = 40; y < 130; y++) for (let x = 34; x < 86; x++) set(x, y, x < 37 ? WOOD[2] : x > 82 ? WOOD[0] : WOOD[1]);
    // the roof: a stepped gable from y 14 to 40, snow on its top half
    for (let k = 0; k < 13; k++) {
      const half = 30 - k * 2,
        y = 38 - k * 2;
      for (let yy = y; yy < y + 2; yy++) for (let x = 60 - half; x < 60 + half; x++) set(x, yy, k > 6 ? SNOW[k > 9 ? 2 : 1] : k < 2 ? ROOF[0] : x < 60 - half + 4 ? ROOF[2] : ROOF[1]);
    }
    for (let x = 30; x < 90; x++) if (x % 5 === 0) set(x, 40, SNOW[2]); // icicle dots under the eave
    // the round window and the face, looking up, hopeful
    for (let dy = -10; dy <= 10; dy++)
      for (let dx = -10; dx <= 10; dx++) {
        const d = dx * dx + dy * dy;
        if (d > 100) continue;
        set(60 + dx, 52 + dy, d > 81 ? WOOD[0] : d > 64 ? GOLD[1] : dx + dy < -4 ? FACE[2] : dx + dy > 6 ? FACE[0] : FACE[1]);
      }
    for (const ex of [55, 63]) {
      set(ex, 49, '#3a2a2a');
      set(ex + 1, 49, '#3a2a2a');
      set(ex, 48, '#ffffff');
    }
    for (let x = 57; x < 64; x++) set(x, 57 + (x === 57 || x === 63 ? -1 : 0), '#a85a4a');
    set(54, 54, '#e8a898');
    set(65, 54, '#e8a898');
    // the doors: five across, six down, from y 66 to 126; some open and glowing, the last with a gold keyhole
    for (let i = 0; i < 30; i++) {
      const c = i % 5,
        r = (i / 5) | 0,
        x = 38 + c * 9,
        y = 66 + r * 10;
      fill(x, y, 8, 9, K);
      const open = i < 22 && i % 4 !== 3;
      if (i === 29) {
        fill(x + 1, y + 1, 6, 7, WOOD[0]);
        set(x + 3, y + 3, GOLD[1]);
        set(x + 4, y + 3, GOLD[1]);
        set(x + 3, y + 4, GOLD[0]);
      } else if (open) {
        fill(x + 1, y + 1, 6, 7, GOLD[1]);
        fill(x + 2, y + 2, 4, 4, GOLD[2]);
        fill(x + 1, y + 1, 1, 7, GOLD[0]);
      } else {
        fill(x + 1, y + 1, 6, 7, WOOD[2]);
        fill(x + 5, y + 4, 1, 1, WOOD[0]);
      }
    }
    // the arms: paper chains, alternating red and green links, three tones each
    const link = (x, y, col) => {
      const P = col ? FIR : ROOF;
      fill(x, y, 6, 4, P[1]);
      fill(x, y, 6, 1, P[2]);
      fill(x + 1, y + 1, 4, 2, null);
      fill(x, y + 3, 6, 1, P[0]);
    };
    // front arm (toward the party): out and up, holding a gold key
    for (let k = 0; k < 6; k++) link(86 + k * 5, 78 - k * 3, k % 2);
    fill(112, 58, 6, 6, FACE[1]);
    fill(112, 58, 2, 6, FACE[2]); // the hand
    for (let k = 0; k < 6; k++) set(114, 52 - k, GOLD[1]);
    fill(112, 44, 5, 4, GOLD[1]);
    fill(113, 45, 3, 2, null);
    set(115, 49, GOLD[0]);
    set(115, 50, GOLD[0]); // the key's bit
    // back arm: down and out to the left, holding a lantern
    for (let k = 0; k < 5; k++) link(28 - k * 4, 80 + k * 4, (k + 1) % 2);
    fill(6, 98, 6, 6, FACE[1]);
    fill(4, 104, 10, 12, WOOD[0]);
    fill(5, 105, 8, 10, GOLD[2]);
    fill(6, 106, 4, 6, '#ffffff');
    fill(5, 105, 1, 10, GOLD[1]);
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
      img.src = paintAny().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { S, save, DAYS, FACTS, KEY: LK, tell: (did, id) => tell(day(did), id), fable: did => fable(day(did)), made: did => made(day(did)), fight, integrate, rise, towerMenu, paintAny, roll, note, reset: () => { ST = null; } };
})();
// =====================================================================
//  ART WAITING (no ChatGPT this round). The prompts are in r12-story-shadow.md.
// =====================================================================
