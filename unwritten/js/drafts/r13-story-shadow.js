'use strict';
// =====================================================================
//  DRAFT r13-story-shadow · "The porch light" (game bots, round 13, Stories, Dec 17, 2026)
//  Christian's queue item 2, the parent archetypes: the Mother and the Father, as a pair. Drift stage 2, the uncanny.
//  EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE; each one carries "(Stand-in.)",
//  which the game strips in view (pubText). THE PORCH LIGHT is a working title; Christian names it.
//
//  WHAT IT IS: in the middle of the crossing of Fifth and Clermont (public roadway between the four corners, in front of no
//  shop), stands a front porch with no house behind it: two steps, white posts, a screen door, a porch light burning
//  at noon. Snow has drifted round it, and footprints cross the snow from every side. They all go up the steps. None
//  come down. Behind the screen door is a kitchen where supper is always on and a young man has sat beside his packed
//  duffel bag for three winters (the Great Mother, care and control at once, fenced with feelings: "I'd be so sad if
//  you went"). Through the front window, the blue glow of a screen and the back of a recliner that never turns round
//  (the Father gone absent and passive; the man who can't say he was wrong).
//  THE UNDO is reality, met in person at two places (each with a true decoy that slides off):
//    · the post office steps: a mother mailing a box to her son at college. What she writes in every box.
//    · the museum (404 Superior): the 1922 History, p. 99: Deleglise began the survey of Antigo on Oct 12, 1878 "with the
//      single assistance of his daughter, Virginia". A father who did the real work, and took his child along.
//  A MADE-UP answer feeds it a little (one more rocking chair on the porch, "for you"; the foe is 5% bigger).
//  A LESSER FICTION (the Grimms' "Rapunzel", 1812) quiets her for now, at a small cost.
//  "Go in, just for a minute" shows the pull from inside, and lets you be the first to come back down the steps.
//  THE FIGHT (THE STORY only): THE PORCH LIGHT turns one face a turn. The same act, staying (GUARD), is right at supper
//  and wrong at the door. Integrated, never destroyed: the father turns the screen off and admits it; the mother gives
//  her blessing and the plate "for the road"; the porch folds away and the footprints go every which way. Out.
//  DOORS: (World) the welcome mat at the curb, and the second beat on the post office steps, where the two cousins mail
//  their boxes; (Stories) a note under the mat in a tall slanting hand, "No. 4 of 7".
//
//  RULES KEPT: draft state only in localStorage 'unwritten-draft-r13-story-shadow', tied to G.started (NEW GAME starts fresh).
//  Never reads the real clock or date; reachable at any hour and season. No business, school, church, the newspaper or
//  the post office is a villain or covered: the porch stands on the public roadway of Fifth; the post office is only
//  where an ordinary person mails a box. No real person: every townsperson is an invented role. No private home named.
//  No new image files: everything is drawn in code on whole pixels, 1 px #1a1410 ink, flat 3 tones.
// =====================================================================
const DRAFT_R13SA = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r13-story-shadow';
  const K = '#1a1410';
  const FOE = 'r13a_porch';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => [l[0], SI(l[1])]), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);

  // where it stands: in the middle of the crossing of Fifth and Clermont (public roadway, between the four corners, in
  // front of no shop and under no shop's label). Three cells wide, two deep. From the Fig Tree's door (750, 955) it is
  // one step down and one to the right.
  const PO = { x: 752.5, y: 958.95, cells: [] };
  for (let x = 751; x <= 753; x++) for (let y = 957; y <= 958; y++) PO.cells.push([x, y]);
  const MAT = { x: 753.5, y: 956.95, cell: [753, 956] }; // after: the welcome mat at the edge of the crossing
  const POST = { x: 763.5, y: 995.9, cell: [763, 995] }; // the post office steps, east of its door (760, 995)
  const POST2 = { x: 764.5, y: 995.9, cell: [764, 995] }; // after: her cousin beside her

  // ---------- the two doors of the house (STAND-IN: Christian rewrites every line) ----------
  const SIDES = {
    her: { id: 'her', label: 'The screen door (her)', right: 'go', cmd: 'GO GET ’EM', board: '“I’D BE SO SAD IF YOU WENT”' },
    him: { id: 'him', label: 'The front window (him)', right: 'help', cmd: 'COME HELP ME', board: '“HE DOESN’T TURN AROUND”' },
  };
  // ---------- what is true, and where it is met ----------
  const FACTS = {
    go: { src: 'post', t: 'What she writes in every box', s: 'A woman on the post office steps, mailing a box to her son at college: wool socks, the good coffee, the bars he likes, and a note. She never writes “come home.” She writes: “Proud of you. Go get ’em.”' },
    miss: { src: 'post', t: 'She misses him every day', s: 'The same woman: she misses him every day. She sits in the truck a minute after she mails the box, and she’s fine by the stop sign.' },
    help: { src: 'mus', t: 'October 12, 1878', s: 'The 1922 History, page 99: Deleglise began his survey of the village of Antigo on October 12, 1878, “with the single assistance of his daughter, Virginia.” He had fought in the Civil War; she was born after he came home. In 1878 it was just the two of them, laying out a town that wasn’t there yet.' },
    cabin: { src: 'mus', t: 'A happy home', s: 'The 1922 History, page 11: “With all its drawbacks the pioneer log cabin was a happy home.” Settlers slept under the trees while a cabin was being rolled up.' },
  };
  const SRC = { post: 'The post office steps', mus: 'The museum' };
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong door
  const SLIDE = {
    miss: 'You tell her the woman on the steps misses her son every day. At the stove, very quietly: “So do I. Every day he’s here, I miss the boy he was.” It’s true, and it’s hers. It just isn’t what opens the door.',
    cabin: 'True, and the chair creaks, content. A happy home is exactly what he thinks he’s keeping, by staying in it.',
  };

  // ---------- draft state: its own key, tied to the save it was played in ----------
  const blank = () => ({ facts: {}, done: {}, fable: 0, made: 0, seen: 0, looked: 0, out: 0, solved: 0, won: 0, lost: 0, note: 0, mat: 0, po: {} });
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
  const herOK = () => !!(S().done.her || S().fable);
  const himOK = () => !!S().done.him;
  const bothOK = () => herOK() && himOK();
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';

  // ---------- drawing (screen space, whole pixels, like the town's own overlays) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const on = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  const box = (x, y, w, h, c) => {
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, c);
  };
  const WOOD = ['#4a2e1c', '#6e4428', '#946038'],
    ROOF = ['#3a3440', '#565062', '#77708a'],
    SNOW = ['#b8c4d4', '#dce4ee', '#f8fbff'],
    SIDING = ['#a89060', '#c8b07a', '#e2cc98'],
    TRIM = ['#b8b2a4', '#dcd8cc', '#f8f6ee'],
    GOLD = ['#a8782a', '#e8c060', '#fff0a0'],
    BLUE = ['#1e2a54', '#3a5294', '#7a9ad8'],
    RUST = ['#6a2a1e', '#9a4430', '#c4664a'],
    OLIVE = ['#3e4a26', '#5a6a36', '#7a8a4e'],
    HAIR = ['#c8a030', '#e8c450', '#f8e488'],
    PRINT = '#a8b4c4';
  // the snow round its foot: a stepped oval, flat tones, no ink (like the town's own snow)
  function apron(X, Y) {
    for (let dy = -10; dy <= 8; dy++) {
      const w = Math.round(Math.sqrt(Math.max(0, 1 - (dy * dy) / 100)) * 66);
      if (w < 2) continue;
      R(X - w, Y + dy, w * 2, 1, dy < -8 ? SNOW[2] : dy > 5 ? SNOW[0] : SNOW[1]);
    }
  }
  // one boot print, pointing along (dx, dy): a 2x3 sole and a 2x2 heel, a whole pixel apart
  function print(X, Y, dx, dy, side) {
    const ax = Math.abs(dx) > Math.abs(dy);
    const px = ax ? 0 : side * 2,
      py = ax ? side * 2 : 0;
    if (ax) {
      const s = dx > 0 ? 1 : -1;
      R(X + px + s * 2, Y + py, 3, 2, PRINT);
      R(X + px - s * 2, Y + py, 2, 2, PRINT);
    } else {
      const s = dy > 0 ? 1 : -1;
      R(X + px, Y + py + s * 2, 2, 3, PRINT);
      R(X + px, Y + py - s * 2, 2, 2, PRINT);
    }
  }
  // footprint trails, in cells: before, from every side to the steps; after, from where the porch stood, outward
  const TRAILS_IN = [
    [[755.6, 956.1], [755.0, 957.0], [754.6, 958.2], [753.8, 959.25], [752.9, 959.25]],
    [[747.2, 956.3], [748.6, 957.0], [749.8, 958.2], [750.6, 959.2], [752.0, 959.25]],
    [[752.6, 961.4], [752.6, 960.6], [752.5, 959.6]],
    [[758.4, 960.6], [757.0, 960.2], [755.6, 959.7], [753.4, 959.35]],
  ];
  const TRAILS_OUT = [
    [[752.5, 958.6], [754.0, 958.4], [756.0, 958.0], [758.0, 957.6], [761.0, 957.4]],
    [[752.2, 958.4], [750.6, 958.0], [748.4, 957.8], [745.8, 957.6]],
    [[752.6, 958.6], [752.8, 959.6], [753.0, 960.8], [753.2, 961.6]],
    [[752.9, 958.0], [754.4, 957.2], [755.4, 956.3]],
  ];
  function trail(pts, step) {
    let side = 1;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i],
        [x1, y1] = pts[i + 1],
        L = Math.hypot(x1 - x0, y1 - y0),
        n = Math.max(1, Math.floor(L / step));
      for (let k = 0; k < n; k++) {
        const q = k / n,
          [X, Y] = scr(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q);
        if (on(X, Y, 10)) print(X, Y, x1 - x0, y1 - y0, side);
        side = -side;
      }
    }
  }
  // the porch: a clapboard wall with a screen door and a window, a porch light, two posts, a shed roof under snow, a
  // deck and two steps. About 100 x 94 px. Whole pixels, 1 px ink, flat 3 tones per material.
  function porch() {
    const [X, Y] = scr(PO.x, PO.y);
    if (!on(X, Y, 130)) return;
    const s = S();
    apron(X, Y - 2);
    // the wall (a slice of a house that isn't there)
    box(X - 46, Y - 80, 92, 52, SIDING[1]);
    for (let y = Y - 77; y < Y - 28; y += 4) R(X - 46, y, 92, 1, SIDING[0]);
    R(X - 46, Y - 80, 92, 1, SIDING[2]);
    // the porch light's pool on the wall: a stepped patch one tone up (never alpha)
    for (let dy = -9; dy <= 9; dy++) {
      const w = Math.round(Math.sqrt(1 - (dy * dy) / 81) * 13);
      R(X - w, Y - 63 + dy, w * 2, 1, SIDING[2]);
    }
    for (let y = Y - 72; y < Y - 54; y += 4) R(X - 9, y, 18, 1, SIDING[1]);
    // the screen door: white frame, warm light behind the mesh, a cross rail, a handle
    box(X - 27, Y - 70, 20, 40, TRIM[2]);
    R(X - 25, Y - 68, 16, 16, GOLD[1]);
    R(X - 25, Y - 50, 16, 18, GOLD[1]);
    R(X - 25, Y - 68, 16, 2, GOLD[0]);
    R(X - 23, Y - 64, 6, 10, GOLD[2]);
    R(X - 23, Y - 48, 6, 12, GOLD[2]);
    R(X - 27, Y - 52, 20, 2, TRIM[1]);
    R(X - 11, Y - 50, 2, 3, '#8a8f98');
    // the porch light, on: a little brass fixture and a bulb
    box(X - 2, Y - 68, 5, 7, GOLD[0]);
    R(X - 1, Y - 66, 3, 4, '#fff8d8');
    R(X - 1, Y - 67, 3, 1, GOLD[1]);
    // the front window: the blue of a screen in a dark room, and the back of a recliner with a head above it
    const fl = (frame >> 5) % 3; // a screen's flicker: whole colours, swapped
    box(X + 9, Y - 68, 28, 22, TRIM[2]);
    R(X + 11, Y - 66, 24, 18, BLUE[fl === 1 ? 1 : 0]);
    R(X + 13, Y - 64, 20, 6, BLUE[fl === 2 ? 2 : 1]);
    R(X + 17, Y - 57, 13, 9, '#2a1e18');
    R(X + 15, Y - 59, 17, 3, '#3a2a20');
    R(X + 21, Y - 62, 5, 4, '#241a14');
    R(X + 22, Y - 63, 3, 1, '#241a14');
    R(X + 22, Y - 66, 1, 22, TRIM[2]);
    R(X + 9, Y - 58, 28, 1, TRIM[1]);
    // the deck: boards, a dark fascia, a lattice skirt, and two steps in the middle
    box(X - 50, Y - 30, 100, 14, WOOD[2]);
    for (let y = Y - 27; y < Y - 16; y += 3) R(X - 50, y, 100, 1, WOOD[1]);
    R(X - 50, Y - 17, 100, 2, WOOD[0]);
    box(X - 50, Y - 15, 100, 7, WOOD[0]);
    for (let x = X - 48; x < X + 49; x += 4) R(x, Y - 14, 1, 5, WOOD[1]);
    box(X - 15, Y - 16, 30, 6, WOOD[2]);
    R(X - 15, Y - 11, 30, 1, WOOD[0]);
    box(X - 15, Y - 8, 30, 6, WOOD[2]);
    R(X - 15, Y - 3, 30, 1, WOOD[0]);
    R(X - 15, Y - 16, 30, 1, SNOW[2]);
    R(X - 15, Y - 8, 30, 1, SNOW[1]);
    // the welcome mat in front of the screen door
    box(X - 27, Y - 29, 20, 4, RUST[1]);
    R(X - 26, Y - 28, 18, 1, RUST[2]);
    // the duffel bag by the door, packed, with snow on it
    box(X + 8, Y - 28, 18, 8, OLIVE[1]);
    R(X + 8, Y - 28, 18, 2, OLIVE[2]);
    R(X + 8, Y - 22, 18, 2, OLIVE[0]);
    R(X + 14, Y - 31, 6, 2, K);
    R(X + 9, Y - 29, 16, 1, SNOW[2]);
    // rocking chairs along the deck's left: one at first, one more for each made-up answer, "for you"
    const n = 1 + Math.min(3, s.made);
    for (let k = 0; k < n; k++) {
      const cx = X - 46 + k * 9;
      box(cx, Y - 42, 6, 11, WOOD[1]);
      R(cx + 1, Y - 41, 1, 9, WOOD[2]);
      box(cx - 1, Y - 30, 8, 1, WOOD[0]);
      R(cx, Y - 42, 6, 1, SNOW[2]);
    }
    // the posts and the roof: white posts, a shed roof in three slate tones, a cap of snow, icicles
    box(X - 49, Y - 82, 4, 66, TRIM[1]);
    R(X - 49, Y - 82, 1, 66, TRIM[2]);
    box(X + 45, Y - 82, 4, 66, TRIM[1]);
    R(X + 45, Y - 82, 1, 66, TRIM[2]);
    box(X - 54, Y - 92, 108, 10, ROOF[1]);
    for (let x = X - 54; x < X + 54; x += 6) R(x, Y - 86, 3, 1, ROOF[0]);
    R(X - 54, Y - 84, 108, 2, ROOF[0]);
    R(X - 54, Y - 92, 108, 3, SNOW[2]);
    R(X - 54, Y - 89, 108, 1, SNOW[1]);
    for (let x = X - 50; x < X + 52; x += 7) R(x, Y - 82, 1, 2 + ((x >> 3) & 1), SNOW[2]);
    // a lesser fiction's mark: a long golden braid hanging down the left post, to the snow
    if (s.fable && !s.done.her) {
      for (let y = Y - 80; y < Y - 4; y += 3) {
        R(X - 52, y, 3, 3, K);
        R(X - 51, y, 1, 2, HAIR[((y >> 1) & 1) + 1]);
      }
      R(X - 53, Y - 5, 5, 3, HAIR[2]);
    }
  }
  // after: only the welcome mat at the curb
  function mat() {
    const [X, Y] = scr(MAT.x, MAT.y);
    if (!on(X, Y, 30)) return;
    box(X - 11, Y - 7, 22, 6, RUST[1]);
    R(X - 10, Y - 6, 20, 1, RUST[2]);
    R(X - 10, Y - 2, 20, 1, RUST[0]);
    if (!S().note) {
      box(X + 5, Y - 9, 5, 3, '#f6eed6'); // a corner of paper under it
    }
  }
  function prints() {
    const s = S();
    if (solved()) {
      TRAILS_OUT.forEach(t => trail(t, 0.32));
      return;
    }
    TRAILS_IN.forEach(t => trail(t, 0.32));
    // your own: the first prints that ever came back down the steps
    if (s.out) trail([[752.3, 959.4], [751.6, 960.4], [751.2, 961.5]], 0.3);
  }
  const kidSouth = () => G && G.y >= 958 && Math.abs(G.x + 0.5 - PO.x) < 3;
  extend('drawTown', function (next) {
    const r = next.apply(this, arguments);
    if (!outside()) return r;
    try {
      if (solved()) {
        prints();
        mat();
      } else if (kidSouth()) {
        porch();
        prints();
      }
      postFolk();
    } catch (e) {}
    return r;
  });
  // drawn over the night tint, so the porch light and the window's glow read after dark
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      if (!kidSouth() && !solved()) {
        porch();
        prints();
      }
    } catch (e) {}
  });
  // its cells (and, after, the mat; and the women on the post office steps) are solid
  const postHere = () => {
    const s = S();
    return { one: !(s.po.a && s.po.b), two: solved() && !s.po.b };
  };
  extend('solidM', function (next, mx, my) {
    try {
      if (typeof G !== 'undefined' && G && !G.inside) {
        if (!solved()) {
          if (PO.cells.some(c => c[0] === mx && c[1] === my)) return true;
        } else if (mx === MAT.cell[0] && my === MAT.cell[1]) return true;
        const p = postHere();
        if (p.one && mx === POST.cell[0] && my === POST.cell[1]) return true;
        if (p.two && mx === POST2.cell[0] && my === POST2.cell[1]) return true;
      }
    } catch (e) {}
    return next(mx, my);
  });
  // the woman on the post office steps (the game's own winter townsfolk sheets), a taped box under her arm; after, her
  // cousin beside her with a box of her own
  function postFolk() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function') return;
    const p = postHere();
    const one = (id, w, v) => {
      const d = TFS.find(q => q.id === id);
      if (!d) return;
      const [X, Y] = scr(w.x, w.y);
      if (!on(X, Y, 40)) return;
      tfsDraw({ d, v }, X, Y, 'down', 0);
      box(X + 4, Y - 15, 8, 6, '#c8a870');
      R(X + 4, Y - 13, 8, 1, '#e8dcb4');
    };
    if (p.one) one('winter_w', POST, 1);
    if (p.two) one('winter_ew', POST2, 1);
  }

  // ---------- traffic: while the porch stands, cars on Fifth stop short of it and wait ----------
  // Car positions are in metres (a cell is 4 m). The zone is the whole crossing, padded by a full cell, so traffic on
  // Fifth and Clermont waits a cell back from the porch.
  const CZ = { x0: 750 * 4 - 4, x1: 755 * 4 + 4, y0: 955 * 4 - 4, y1: 962 * 4 + 4 };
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
          if (!o || o.inz) return false; // spawned or already standing in it: gone (the porch covers it)
          Object.assign(c, o); // it would have driven into the porch: hold it where it was, waiting
          delete c.inz;
          c.v = 0;
          return true;
        });
      } catch (e) {}
      return r;
    });
  }

  // ---------- facing it ----------
  const isPorch = (x, y) => PO.cells.some(c => c[0] === x && c[1] === y);
  const nearPorch = (x, y) => x >= 750 && x <= 754 && y >= 956 && y <= 959;
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y);
      const p = postHere();
      if (p.one && x === POST.cell[0] && y === POST.cell[1]) return solved() && !S().po.a ? postAfter() : postTalk();
      if (p.two && x === POST2.cell[0] && y === POST2.cell[1]) return postAfter();
      if (solved()) {
        if (x === MAT.cell[0] && y === MAT.cell[1]) return matMenu();
        return next(x, y);
      }
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      if (isPorch(x, y)) return porchMenu();
      if (nearPorch(G.x, G.y) && !isPorch(G.x, G.y)) return porchMenu();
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
            ['', 'In the middle of the crossing, where Fifth meets Clermont, stands a front porch. Two steps. White posts. A screen door. A porch light, burning.'],
            ['', 'There is no house behind it.'],
            ['', 'Snow has drifted round it, and across the snow come footprints, from the corner, from up the street, from the far curb. They all go up the steps.'],
            ['', 'None come down.'],
            ['A VOICE BEHIND THE SCREEN DOOR', 'Come in, honey, you’re letting the cold in.'],
          ]);
        }
      }
    } catch (e) {}
    return next.call(this);
  });

  function porchMenu() {
    if (solved()) return matMenu();
    const s = S();
    const opts = [{ t: 'Leave it' }];
    if (bothOK()) opts.push({ t: 'Face the house', f: rise });
    opts.push({ t: 'Look through the screen door', f: lookIn });
    if (!s.done.her) opts.push({ t: SIDES.her.label + (s.fable ? ' (a story, for now)' : ''), f: herMenu });
    if (!s.done.him) opts.push({ t: SIDES.him.label, f: himMenu });
    if (!s.out) opts.push({ t: 'Go in, just for a minute', f: goIn });
    qa(bothOK() ? 'The porch light hums. Everything inside has gone quiet, the way a house goes quiet when it’s listening.' : 'A porch in the road. The light is on.', opts);
  }
  // the still image: the kitchen through the screen door, drawn as a panel above the box
  function lookIn() {
    const s = S();
    s.looked = 1;
    save();
    sa(
      [
        ['', 'Through the mesh: a kitchen, warm as bread. A table with a checked cloth. One place set, a plate under foil, kept warm for somebody.'],
        ['', 'A young man in a jacket sits at the table with his hands folded. By the back door, a duffel bag, packed and zipped, with dust on it.'],
        ['', 'A woman at the stove, her back to you, apron strings in a neat bow. She is humming. The kitchen clock has no hands.'],
        ['', 'Through the doorway to the front room: the blue of a screen, and the back of a big chair. A man’s head, above it. It doesn’t move.'],
        ['THE YOUNG MAN', '(quietly, toward the screen door) Hey. Bag’s been packed since... a while. She’d be so sad, though. You know?'],
      ],
      porchMenu
    );
    DLG.r13 = 'look';
  }
  // the pull, shown from inside: you can be the first one ever to come back down the steps
  function goIn() {
    sa(
      [
        ['', 'You open the screen door. Warm air: onions and butter, a radio low somewhere.'],
        ['THE WOMAN AT THE STOVE', 'There you are. Sit, sit. I made too much. I always make too much.'],
        ['', 'A plate lands in front of you. It is exactly what you would have wanted, if anybody had asked.'],
        ['', 'At the end of the table the young man gives you a small nod, like somebody in a waiting room.'],
      ],
      stayOrGo
    );
    DLG.r13 = 'look';
  }
  function stayOrGo(longer) {
    qa(longer ? 'The plate is full again. It keeps being full.' : 'It’s very good. It’s very warm in here.', [
      {
        t: 'Thank her, and go',
        f: () => {
          const s = S();
          s.out = 1;
          save();
          sa([
            ['', 'You say thank you, and that it was good, and that you have to go.'],
            ['THE WOMAN AT THE STOVE', 'Oh. Already? I’d be so sad...'],
            ['', 'You go anyway, gently, the way you close a door on somebody sleeping.'],
            ['', 'On the steps behind you, in the snow, a set of footprints comes down. Yours. The first.'],
            ['', 'Through the screen, the young man is looking at them.'],
          ]);
        },
      },
      {
        t: 'Stay a little longer',
        f: () =>
          sa(
            [
              ['', 'You stay a little longer. Then a little longer. Nobody hurries you. Nobody ever would.'],
              ['', 'When you look up, the young man is watching you, and shaking his head, very slightly.'],
            ],
            () => stayOrGo(1)
          ),
      },
    ]);
  }
  // STAND-IN (Christian rewrites): her, at the screen door
  function herMenu() {
    const s = S();
    sa(
      [
        ['THE WOMAN AT THE STOVE', '(without turning round) Is that you, honey? Come in. There’s a plate.'],
        ['THE WOMAN AT THE STOVE', 'Everybody always leaves. His sister’s out west. Eleven years. Eleven years.'],
        ['THE WOMAN AT THE STOVE', 'He can go whenever he wants. I’d just be so sad, that’s all. I’d be so sad.'],
      ],
      () =>
        qa('What do you say through the screen?', [
          { t: 'Leave it' },
          { t: 'Something true', f: () => tellMenu('her') },
          { t: 'Something that sounds right', f: () => made('her') },
          { t: s.fable ? 'Tell her the story again' : 'Tell her a story instead', f: fable },
        ])
    );
  }
  // STAND-IN (Christian rewrites): him, through the front window
  function himMenu() {
    sa(
      [
        ['', 'You knock on the front window. The man in the chair doesn’t turn round. The screen talks to itself, low.'],
        ['THE MAN IN THE CHAIR', 'Ask your mother.'],
        ['', 'That’s all. Whatever the question was going to be.'],
      ],
      () =>
        qa('What do you say through the glass?', [
          { t: 'Leave it' },
          { t: 'Something true', f: () => tellMenu('him') },
          { t: 'Something that sounds right', f: () => made('him') },
        ])
    );
  }
  const held = () => Object.keys(FACTS).filter(id => S().facts[id]);
  function tellMenu(side) {
    const h = held();
    if (!h.length)
      return sa([
        ['', 'You don’t know one true thing to say. Only that it’s warm, and that nobody comes back down.'],
        ['', 'Somebody is always on the post office steps this time of year, mailing a box. And the historical society’s museum on Superior keeps the town’s oldest pages.'],
      ]);
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    qa(
      'Which of your notes?',
      [{ t: 'Never mind' }].concat(
        srcs.map(k => ({
          t: SRC[k],
          f: () => qa(SRC[k] + ':', [{ t: 'Back', f: () => tellMenu(side) }].concat(h.filter(id => FACTS[id].src === k).map(id => ({ t: FACTS[id].t, f: () => tell(side, id) })))),
        }))
      )
    );
  }
  // STAND-IN (Christian rewrites): what happens when a side is answered
  const BACK = {
    her: [
      ['', 'You tell the screen door what a woman on the post office steps writes in every box she sends her boy: “Proud of you. Go get ’em.”'],
      ['', 'At the stove, the spoon stops.'],
      ['THE WOMAN AT THE STOVE', '(smaller) I used to say that. At the bus stop. Kindergarten. He had a lunchbox with a dinosaur on it.'],
      ['THE WOMAN AT THE STOVE', '...When did I stop saying it?'],
      ['', 'The porch light flickers, once.'],
    ],
    him: [
      ['', 'You tell the back of the chair about October 1878: a man who’d come home from the Civil War years before, and the daughter born after he did, alone in the woods, laying out a town that wasn’t there yet. The only help he had was his kid.'],
      ['', 'The blue light wavers. A hand comes up over the arm of the chair, finds the remote, and turns the sound down. Not off. Down.'],
      ['THE MAN IN THE CHAIR', 'Kid can’t even drive in snow. Whose fault is that.'],
      ['', 'It isn’t a question. It’s the first thing he’s said that wasn’t to the screen.'],
    ],
  };
  function tell(side, id) {
    const s = S(),
      F2 = FACTS[id];
    if (SIDES[side].right !== id) {
      const why = SLIDE[id] || 'True. It just isn’t what this door needs.';
      return sa([['', 'You say it: ' + F2.s], ['', why]]);
    }
    s.done[side] = id;
    if (side === 'her') s.fable = 0;
    save();
    if (typeof tone === 'function') [330, 392, 494].forEach((fr, i) => tone(fr, 0.22, 'triangle', 0.025, i * 0.11));
    sa(BACK[side], afterAnswer);
  }
  function afterAnswer() {
    if (!bothOK()) return sa([['', herOK() ? 'Through the window, the blue light. The chair hasn’t turned round.' : 'Behind the screen door, the humming has started again.']]);
    sa([['', 'The humming stops. The screen goes quiet. The whole porch seems to lean, very slightly, toward you.']]);
  }
  // a made-up answer feeds it: whatever you say, it turns into one more chair on the porch, for you
  const MADE = [
    ['“You’re an adult. Just tell her you’re going.”', 'From inside, warmly: “Of course he’s an adult, honey. Adults eat supper.” Another rocking chair appears on the porch, a blanket folded on the seat. For you.'],
    ['“He’s just tired. Dads are like that.”', 'The chair creaks, satisfied. The sound goes up a notch. Another rocking chair joins the others on the porch.'],
    ['“Every family’s like this. Nothing to be done.”', 'The porch light glows warmer. A fourth chair. Nobody is sitting in any of them yet.'],
  ];
  function made(side) {
    const s = S(),
      M = MADE[s.made % MADE.length],
      room = s.made < 3;
    if (room) s.made++;
    save();
    sa([['', 'You say it like you know it: ' + M[0]], ['', room ? M[1] : 'No new chair this time. The ones there seem to move a little closer together.']]);
  }
  // a lesser fiction: the Grimms' "Rapunzel" (1812), told in the game's own words
  function fable() {
    const s = S();
    s.fable = 1;
    save();
    sa(
      [
        ['', 'You tell her the old one: the woman who wanted a child so badly that when she had one, she kept her in a tower with no door, and came and went by the girl’s long hair, and called it keeping her safe.'],
        ['', 'And how the girl got out anyway, in the end, the way children do. And how sad it was, and how it was the only way the story could go on.'],
        ['', 'The humming at the stove falters. She isn’t sure whose side that story was on. A long golden braid has come down the porch post to the snow.'],
        ['', '(A story answered her. It didn’t say what’s true. It will come back weaker, not gone.)'],
      ],
      afterAnswer
    );
  }

  // ---------- the sources: the post office steps, the museum ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You keep it with you: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): a mother on the post office steps, mailing a box to her son at college
  function postTalk() {
    qa('A woman on the post office steps with a taped-up box under her arm, getting her breath: Oh! Hi. Don’t mind me. I do this every couple weeks.', [
      { t: 'That’s all' },
      {
        t: 'Who’s it for?',
        f: () =>
          sa(
            [
              ['A woman with a box', 'My son. Second year at Stevens Point. Wool socks, the good coffee, a pan of the bars he likes. And a note.'],
              ['A woman with a box', 'I never write “come home.” I write: “Proud of you. Go get ’em.” Every box. Same thing.'],
            ].concat(note(['go'])),
            postTalk
          ),
      },
      {
        t: 'Do you miss him?',
        f: () => sa([['A woman with a box', 'Every day. I sit in the truck a minute after I mail it.'], ['A woman with a box', 'I’m fine by the stop sign. Mostly by the stop sign.']].concat(note(['miss'])), postTalk),
      },
      {
        t: 'Why not ask him to come home?',
        f: () =>
          sa(
            [
              ['A woman with a box', 'Because I want him to have somewhere to come home from.'],
              ['A woman with a box', 'He’ll come at Easter. He’ll want to. That’s the whole difference.'],
            ],
            postTalk
          ),
      },
      {
        t: 'Have you seen the porch on Fifth?',
        f: () =>
          sa(
            [
              ['A woman with a box', 'The one in the road. Yes.'],
              ['A woman with a box', 'My cousin’s boy went up those steps three winters ago. Just for supper, he said. He’d packed his bag that morning.'],
              ['A woman with a box', 'I keep meaning to go knock. I don’t know what I’d say to her. Same thing I’d say to me, I suppose.'],
            ],
            postTalk
          ),
      },
    ]);
  }
  // STAND-IN (Christian rewrites): the volunteer's words; pages 99 and 11 are the 1922 History's own text (already in the game)
  const musPage = re => (typeof MUS_PAGES !== 'undefined' ? MUS_PAGES.find(p => p.l.some(l => re.test(l))) : null);
  function musFathers(cb) {
    qa('Volunteer: Fathers and children? The 1922 History has a page or two. Which?', [
      { t: 'Back', f: cb },
      {
        t: 'Who laid out the town',
        f: () => {
          const p = musPage(/daughter, Virginia/);
          sa(
            [['Volunteer', 'Page ' + ((p && p.pg) || 99) + '.']]
              .concat(((p && p.l) || []).map(l => ['', l]))
              .concat([
                ['Volunteer', 'October 1878. She was born after he came home from the Civil War. Just him and the girl in the woods, staking out streets that weren’t there yet. I always picture a compass and a chain. The book doesn’t say.'],
                ['Volunteer', 'His cabin’s out back. Built that same year. You can look in the window.'],
              ])
              .concat(note(['help'])),
            () => musFathers(cb)
          );
        },
      },
      {
        t: 'Pioneer homes',
        f: () => {
          const p = musPage(/happy home/);
          sa(
            [['Volunteer', 'Page ' + ((p && p.pg) || 11) + '.']]
              .concat(((p && p.l) || []).map(l => ['', l]))
              .concat([['Volunteer', 'They rolled up a cabin and slept under the trees till it was done. A happy home. That’s the book’s word.']])
              .concat(note(['cabin'])),
            () => musFathers(cb)
          );
        },
      },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o && o.r13a) && /^Volunteer: What would you like to look up\?/.test(prompt)) {
        opts = opts.slice();
        const back = typeof musLookUp === 'function' ? musLookUp : () => {};
        opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Fathers and children', f: () => musFathers(back), r13a: 1 });
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- neighbours near the porch: its pull in their mouths first, then their own words, then what they do ----------
  // STAND-IN (Christian rewrites). Every adult or elder townsperson within 20 cells, while it stands. Kids keep their own lines.
  // the porch's own slogans, heard faintly up the street; it never speaks through anybody
  const SLOGANS = ['Come home, honey. I’d be so sad.', 'There’s a plate kept warm for you.', 'Why go? Everything you need is here.', 'The light’s on. It’s always on.'];
  const NOTICE = [
    ['The Small Catechism: honour them, serve, obey, hold them in love and esteem. It doesn’t say never leave. My dad’s in Elcho. I owe him a visit, not my whole life.', 'They take out their phone and call him, right there on the corner.'],
    ['Luke two. He stayed behind in the temple at twelve, about his Father’s business, and his mother looked three days. Then she “kept all these sayings in her heart.” She let him go and kept it.', 'They button their coat and walk on toward Superior.'],
    ['The rabbis asked what honour is. You feed them, you clothe them, you help them in and out. It’s in the hands. Not in the not-leaving.', 'They head for their father’s place to shovel his walk.'],
    ['A man asked the Prophet, peace be upon him, should he go off to fight. “Do you have a mother?” “Yes.” “Then stay with her, for Paradise is at her feet.” I’m taking mine to her appointment Thursday. That staying, I choose.', 'They write THURSDAY on the back of their hand.'],
    ['The Analects go on: “If he does go abroad, he must have a fixed place to which he goes.” So go. But tell them where.', 'They text their mother the address of the job site in Wausau.'],
    ['My son’s on his mission. Two years. We talk on his P-day, Mondays. I wouldn’t keep him one day of it.', 'They smile at nothing, and go on to the post office.'],
    ['Seneca, sent into exile, wrote to his own mother to comfort her for missing him. The one who left did the comforting.', 'They decide to write a letter tonight. On paper.'],
    ['The Sigalovada: parents train a child for a trade and, in due time, hand over what they have. In due time. Not never.', 'They stand quiet a breath, then walk on.'],
    ['I moved back at twenty-six to save for a down payment. Paid rent, did dishes, left at twenty-nine. That’s not that house. That house doesn’t let you pay rent.', 'They laugh, once, and keep going.'],
    ['My mother-in-law lives with us. Her choice and ours, said out loud, every year. That’s a home, not a porch in the road.', 'They head home with a bag of groceries for her.'],
    ['Rent’s what it is, and wages are what they are. Don’t sneer at the kid in the basement. Ask if anybody’s holding the door shut.', 'They look at the porch a long while, arms folded.'],
    ['My old man never once said he was wrong. Not once. I said it to my boy last week. About the truck. Hardest thing I ever said. He looked at me like I’d grown a second head. Then he helped me fix it.', 'They go to find their son.'],
    ['What’s wrong with a mother who wants her kids home? Nobody visits anybody anymore. ...Fine. I’ll visit mine Sunday. Then I’ll come home.', 'They go, a little less sure, glancing back at the light.'],
    ['In our House the children don’t just inherit the Index. They test what we wrote and add their own results. A child kept at home never writes a page.', 'They go home to help their daughter write her first entry, the one that disagrees with them.'],
    ['Mom kept the porch light on every night. For years. Till she couldn’t. I leave mine on sometimes. Then I turn it off, and I go to bed.', 'They stand a moment longer, then walk home slowly.'],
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
        if (n && n.tf && !solved() && G && !G.inside && adult(n) && Math.abs(n.x - PO.x) < 20 && Math.abs(n.y - PO.y) < 12) {
          const L = NOTICE[((n.seed || 0) >> 1) % NOTICE.length];
          const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
          return sa([['FROM THE PORCH, FAINTLY', SLOGANS[((n.seed || 0) >> 3) % SLOGANS.length]], [w || '', L[0]], ['', L[1]]], () => {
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
          if (/^LOCAL HISTORY/.test(sh)) return sa([['', sh], ['', 'A card in front of the spines, in pencil: “Fathers: the museum on Superior, the 1922 History, page 99. Mothers: ask anybody mailing a box.”']]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- both answered: the house turns to face you ----------
  function rise() {
    sa(
      [
        ['', 'The porch light flares. The screen door swings open by itself, and the warmth comes out onto the steps like a person.'],
        ['THE PORCH LIGHT', 'Everybody leaves. Everybody always leaves. Somebody has to keep the light on.'],
        ['THE PORCH LIGHT', 'Stay. I’ll be whatever you need. Forever.'],
      ],
      () =>
        rpg()
          ? offer()
          : sa(
              [['', 'The house turns one face to you at a time. “SO SAD IF YOU WENT”: give her the words. “SUPPER’S ON”: sit and eat. “HE DOESN’T TURN AROUND”: ask him to help. Staying is right at supper, and wrong at the door.']],
              () => facePeaceful()
            )
    );
  }
  function offer() {
    sa(
      [
        ['', 'Each turn the house turns one face to you. The board under it says which. Read it every time.'],
        ['', '“I’D BE SO SAD IF YOU WENT”: a fence made of feelings. Give her back the words she lost (UNDERSTAND). Staying (GUARD) feeds it; slamming the door (STRIKE) only makes her hold on tighter.'],
        ['', '“SUPPER’S ON”: a real meal, given freely. Sit and eat: GUARD. Pushing the plate away hurts you.'],
        ['', '“HE DOESN’T TURN AROUND”: ask him to come and help (UNDERSTAND). Sitting down beside him (GUARD) is only one more back to the room.'],
      ],
      () =>
        qa('THE PORCH LIGHT holds the door open.', [
          { t: 'Not yet', f: () => sa([['', 'From inside: “Take your time, honey. Take all the time in the world.”']]) },
          { t: 'Go in', f: fight },
        ])
    );
  }
  // after: the mat at the curb (the World door), and what's under it (the Stories door)
  function matMenu() {
    const s = S();
    const opts = [{ t: 'Leave it' }];
    opts.push({
      t: 'Read the mat',
      f: () =>
        sa([
          ['', 'A welcome mat, lying at the edge of the crossing where the porch stood. On the back somebody has written in marker:'],
          ['', '“Supper’s at six. Door’s open. You can leave whenever.”'],
        ]),
    });
    if (!s.note) opts.push({ t: 'Lift the mat', f: kefkaNote });
    qa('The crossing of Fifth and Clermont.', opts);
  }
  function kefkaNote() {
    const s = S();
    s.note = 1;
    save();
    // the Stories door: the vacant county administrator's seat, and the Kefka figure's hand (invented, unnamed)
    sa([
      ['', 'Under the mat, a folded card, dry, as if the snow had kept off it on purpose.'],
      ['', 'In pencil, in a tall slanting hand: “No. 4 of 7. Keep them home, and nobody comes to the meeting. Next: bring the meeting into their living rooms, so nobody ever has to get out of the chair.”'],
      ['', 'You put it in your coat.'],
    ]);
  }
  // the second beat, on the post office steps (STAND-IN, Christian rewrites): the two cousins with their boxes
  function postAfter() {
    const s = S();
    const opts = [{ t: 'Leave it' }];
    if (!s.po.b)
      opts.push({
        t: 'The woman from the stove',
        f: () => {
          s.po.b = 1;
          save();
          sa([
            ['THE WOMAN FROM THE STOVE', 'His first box. Socks. I didn’t know which coffee, so she told me.'],
            ['THE WOMAN FROM THE STOVE', 'I wrote “Proud of you.” Then I sat in the truck twenty minutes. She sat with me.'],
            ['THE WOMAN FROM THE STOVE', 'And this one goes out west. His sister. Eleven years, and I never once sent her a box. Just called to tell her the house was too quiet.'],
            ['THE WOMAN FROM THE STOVE', 'I’m not going to say that this time.'],
            ['', 'She goes in to mail them, both boxes held against her coat.'],
          ]);
        },
      });
    if (!s.po.a)
      opts.push({
        t: 'Her cousin',
        f: () => {
          s.po.a = 1;
          save();
          sa([
            ['A woman with a box', 'You’re the one who told her what I write in the boxes?'],
            ['', 'She looks at you a while.'],
            ['A woman with a box', 'Good.'],
            ['A woman with a box', 'Well. I’m freezing. Go on home, kid. Somebody’s got supper on.'],
            ['', 'She goes in.'],
          ]);
        },
      });
    if (opts.length === 1) return;
    qa('Two women on the post office steps, each with a box. One of them is the woman from the stove, without the apron.', opts);
  }

  // EXPLORE TOWN: no battles. The same rule, in words.
  const FACES = ['fence', 'supper', 'chair'];
  const FACE_TXT = { fence: '“I’D BE SO SAD IF YOU WENT”', supper: '“SUPPER’S ON”', chair: '“HE DOESN’T TURN AROUND”' };
  function facePeaceful(st) {
    st = st || { n: 0, to: pick() };
    const tgt = st.to,
      s = S();
    const goName = s.done.her ? SIDES.her.cmd : 'RAPUNZEL';
    const step = ok => {
      if (!ok) return;
      st.n++;
      if (st.n >= 3) return sa([['', 'The house goes still. The humming stops. Nobody is holding the door any more.']], integrate);
      sa([['', 'That face turns away. Another turns toward you.']], () => facePeaceful({ n: st.n, to: pick(tgt) }));
    };
    qa('The house turns to you: ' + FACE_TXT[tgt], [
      { t: 'Not yet', f: () => sa([['', '“Take your time, honey.”']]) },
      { t: 'Say: ' + goName, f: () => (tgt === 'fence' ? step(1) : sa([['', tgt === 'supper' ? 'You pushed the plate away to say it. She only fed you.' : 'True, but not what he needed to hear.']], () => facePeaceful({ n: st.n, to: pick(tgt) }))) },
      { t: 'Say: ' + SIDES.him.cmd, f: () => (tgt === 'chair' ? step(1) : sa([['', tgt === 'supper' ? 'You pushed the plate away to say it. She only fed you.' : 'True, but not what she needed to hear.']], () => facePeaceful({ n: st.n, to: pick(tgt) }))) },
      { t: 'Sit and eat', f: () => (tgt === 'supper' ? step(1) : sa([['', tgt === 'fence' ? 'You stayed. She’s so glad. The light glows warmer.' : 'You sat down beside him. Nobody said anything.']], () => facePeaceful({ n: st.n, to: pick(tgt) }))) },
    ]);
  }
  function pick(prev) {
    let t;
    for (let i = 0; i < 6; i++) {
      const r = Math.random();
      t = r < 0.3 ? 'supper' : r < 0.65 ? 'fence' : 'chair';
      if (t !== prev) break;
    }
    return t;
  }

  // ---------- the battle: THE PORCH LIGHT ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r13a;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = ASPECTS.truth || 'A TRUE THING';
  if (typeof SKILLS !== 'undefined') {
    SKILLS.r13a_go = { name: SIDES.her.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r13d: 'fence', desc: 'What a mother on the post office steps writes in every box. For the fence of feelings. Free.' };
    SKILLS.r13a_help = { name: SIDES.him.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r13d: 'chair', desc: 'October 12, 1878: a father and his daughter, laying out a town. For the chair that never turns. Free.' };
    SKILLS.r13a_fable = { name: 'RAPUNZEL', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 9, anim: 'cast', fx: ['dmg'], r13d: 'fence', r13f: 1, desc: 'The Grimms, against the fence, if you quieted her with it. Half as strong as the truth. Free.' };
  }
  const truthIds = () => {
    const s = S(),
      out = [];
    if (s.done.her) out.push('r13a_go');
    else if (s.fable) out.push('r13a_fable');
    if (s.done.him) out.push('r13a_help');
    return out;
  };
  if (typeof memberSkills === 'function') {
    extend('memberSkills', function (next, id, menu) {
      const out = next(id, menu);
      try {
        if (inMine() && (!menu || menu === 'und')) for (const t of truthIds().reverse()) if (!out.includes(t)) out.unshift(t);
      } catch (e) {}
      return out;
    });
  }
  const RULE_TELL = 'One face a turn; the board says which. SO SAD IF YOU WENT: give her the words (UNDERSTAND). SUPPER’S ON: sit and eat (GUARD). HE DOESN’T TURN: ask him to help (UNDERSTAND).';
  // STAND-IN (Christian rewrites): every battle line below (intro, named, listen, freed, the four moves' names and lines,
  // the RULE line and the board's notes). The battle screen doesn't strip "(Stand-in.)", so they are marked here and in
  // the sheet instead of in the text.
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE PORCH LIGHT',
      arch: 'THE GREAT MOTHER, KEEPING; AND THE CHAIR',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r13akit',
      kind: 'mind',
      m: { hp: 1.0, mag: 0.7, atk: 0.7 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r13a_0', 'r13a_1', 'r13a_2', 'r13a_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE PORCH LIGHT fills the doorway, arms wide, a covered dish in one hand and the light in the other. Behind her, small, the back of a chair.', '“Stay. I’ll be whatever you need.”'],
      rule: { tell: RULE_TELL },
      named: 'Not a monster: care and control grown into one thing, and a father who stopped turning round.',
      listen: 'Under the humming, very quietly: “What if nobody comes back?”',
      freed: 'The light clicks off. Somebody inside says, “Get your coat.”',
    };
    Object.assign(FSKILLS, {
      r13a_0: { name: 'I’D BE SO SAD', line: 'Not a word against you. Only how sad she’d be. It weighs more than a word would.', kind: 'mind', power: 5, tgt: 'one', fx: ['dmg'] },
      r13a_1: { name: 'SUPPER WENT COLD', line: 'Nobody sat down. She scrapes the plate into the bin and doesn’t say anything.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r13a_2: { name: 'THE BACK OF THE CHAIR', line: 'You waited for him to say something. The screen said something instead.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r13a_big: { name: 'THE LIGHT LEFT ON', line: 'All night, every night, the porch light burns for all of you. Nobody can sleep for being waited for.', kind: 'mind', power: 6, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // which face it turns: the fence, supper, or the chair; never the same one twice running
  function roll(u) {
    u.r13to = pick(u.r13to);
  }
  if (typeof applyHit === 'function') {
    const note_ = (foe, t, col) => {
      foe.r13last = t;
      foe.r13lastC = col;
    };
    // with two or more fighters a wrong command costs a little more: her hold tightens
    const wrong = foe => {
      if (livingParty().length >= 2) foe.r13long = (foe.r13long || 0) + 1;
    };
    extend('applyHit', function (next, a) {
      try {
        if (inMine() && a.u && a.u.side === 'p' && !a.counter) {
          const foe = (a.tgts || []).find(isMine) || (BT.units || []).find(u => isMine(u) && alive(u));
          if (!foe) return next(a);
          const to = a.r13seen != null ? a.r13seen : foe.r13to;
          const sk = a.sk || {};
          const isGuard = sk === SKILLS.guard || sk.name === 'GUARD';
          const duo = livingParty().length >= 2;
          if (isGuard) {
            const r = next(a);
            if (to === 'fence' || to === 'chair') {
              // staying where you're kept feeds it: her hold grows, and the house mends a little
              note_(foe, to === 'fence' ? 'YOU STAYED. SHE’S SO GLAD' : 'YOU SAT DOWN BESIDE HIM. NOBODY SPOKE', '#8a90a8');
              foe.r13long = (foe.r13long || 0) + 1;
              if (alive(foe)) healUnit(foe, Math.max(1, Math.round(foe.st.hpMax * 0.05)));
            } else if (alive(foe)) {
              // supper, eaten: real comfort, given freely, and it was enough (once per supper, however many sit down)
              healUnit(a.u, Math.max(2, Math.round(a.u.st.hpMax * 0.1)));
              if (foe.r13ateT !== foe.turn) {
                foe.r13ateT = foe.turn;
                hurt(foe, Math.max(1, Math.round(foe.st.hpMax * 0.1)), a.u, '#e8d27a');
              }
              foe.r13fed = 1;
              foe.r13heard = 1; // supper was answered; the face it rolls next isn't counted as left unanswered
              note_(foe, 'YOU SAT AND ATE. IT WAS GOOD', '#e8d27a');
              if (alive(foe)) roll(foe);
            }
            return r;
          }
          if (!(a.tgts || []).some(isMine)) return next(a);
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (to === 'supper' && (hits || sk.r13d)) {
            hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.12 : 0.08))), foe, '#e87a5a');
            note_(foe, 'YOU PUSHED THE PLATE AWAY', '#e87a5a');
            wrong(foe);
            return;
          }
          if (sk.r13d) {
            if (sk.r13d !== to) {
              note_(foe, 'TRUE, BUT NOT FOR THIS DOOR', '#8a90a8');
              foe.r13long = (foe.r13long || 0) + 1;
              wrong(foe);
              return;
            }
            const m = a.mult;
            if (foe.r13fed) a.mult = (a.mult || 1) * 1.5;
            const r = next(a);
            a.mult = m;
            foe.r13fed = 0;
            foe.r13heard = 1;
            foe.r13long = Math.max(0, (foe.r13long || 0) - 1);
            foe.r13right = (foe.r13right || 0) + 1; // one more place at the long table is cleared
            note_(foe, to === 'fence' ? 'SHE HEARS IT: ' + sk.name : 'THE CHAIR CREAKS: ' + sk.name, '#9fc8e8');
            if (alive(foe)) roll(foe);
            return r;
          }
          if (hits) {
            const m = a.mult;
            a.mult = (a.mult || 1) * (duo ? 0.2 : 0.33);
            const r = next(a);
            a.mult = m;
            note_(foe, to === 'fence' ? 'YOU SLAMMED THE DOOR. SHE HOLDS TIGHTER' : 'YOU SHOUTED AT HIS BACK. THE SOUND WENT UP', '#e8a05a');
            foe.r13long = (foe.r13long || 0) + 1;
            return r;
          }
        }
      } catch (e) {}
      return next(a);
    });
  }
  // the board a fighter reads is frozen when their command menu opens, drawn that way while it stays open, and the
  // command is judged against it (so a face rolled mid-choice can't turn a right answer into a wrong one)
  const foeNow = () => (BT && BT.units ? BT.units.find(u => isMine(u) && alive(u)) : null);
  if (typeof btMenuOpen === 'function') {
    extend('btMenuOpen', function (next, u) {
      const r = next(u);
      try {
        const f = inMine() && foeNow();
        if (f && BT.menu) {
          if (!f.r13to) roll(f);
          BT.menu.r13 = f.r13to;
        }
      } catch (e) {}
      return r;
    });
  }
  if (typeof btCommit === 'function') {
    extend('btCommit', function (next, tgts) {
      const seen = inMine() && BT.menu ? BT.menu.r13 : null;
      const r = next(tgts);
      try {
        const q = inMine() && BT.queue[BT.queue.length - 1];
        const f = q && foeNow();
        if (f) q.r13seen = seen || f.r13to;
      } catch (e) {}
      return r;
    });
  }
  // THE LIGHT LEFT ON hits everyone only when her hold has grown (two or more), and the top-left line warns a turn ahead
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      u.turn++;
      const was = u.r13to;
      // a fence or a chair nobody answered for a whole turn: her hold grows (only letting a turn pass costs this)
      if (was !== 'supper' && !u.r13heard) u.r13long = (u.r13long || 0) + 1;
      u.r13heard = 0;
      const fed = u.r13fed;
      roll(u);
      const lg = u.r13long || 0;
      if (u.r13warn) {
        u.r13warn = 0;
        const sk = Object.assign({}, FSKILLS.r13a_big, { power: FSKILLS.r13a_big.power + lg });
        return { u, sk, sid: 'r13a_big', tgts: foeTargets(u, sk) };
      }
      if (lg >= 2) u.r13warn = 1;
      if (was === 'supper') {
        const sk = Object.assign({}, FSKILLS.r13a_1, fed ? { power: 1, line: 'She only wanted you to eat. You did.' } : livingParty().length >= 2 ? { tgt: 'all', power: 6 + lg, line: 'Nobody sat down, so supper went cold for all of you.' } : {});
        return { u, sk, sid: 'r13a_1', tgts: foeTargets(u, sk) };
      }
      const base = was === 'chair' ? FSKILLS.r13a_2 : FSKILLS.r13a_0;
      const sk = Object.assign({}, base, { power: base.power + 2 * lg });
      if (lg >= 2) sk.line = 'Her hold tightens. The light burns brighter in every window you can’t see.';
      return { u, sk, sid: was === 'chair' ? 'r13a_2' : 'r13a_0', tgts: foeTargets(u, sk) };
    });
  }
  const shown = u => (BT && BT.menu && BT.menu.r13) || u.r13to;
  // STAND-IN (Christian rewrites): the board's three faces
  function boardText(u) {
    if (shown(u) === 'supper') return 'SUPPER’S ON';
    if (shown(u) === 'chair') return 'HE DOESN’T TURN AROUND';
    return 'I’D BE SO SAD IF YOU WENT';
  }
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        if (!u.r13to) roll(u);
        const [x, y] = foePos(u),
          s = boardText(u);
        ctx.font = SMALL;
        const w = Math.min(SW - 4, Math.ceil(ctx.measureText(s).width) + 10),
          bx = Math.round(Math.max(2, Math.min(SW - w - 2, x - w / 2))),
          by = Math.min(FH - 30, y + 10); // a little below her feet, clear of the chair
        const sup = shown(u) === 'supper',
          ch = shown(u) === 'chair';
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, sup ? '#2e4a2a' : ch ? '#1e2a54' : '#5a2a2a');
        R(bx, by + 11, w, 1, sup ? '#8ac070' : ch ? '#7a9ad8' : '#e0907a');
        txt(s, bx + w / 2, by + 3, sup ? '#e0f8c8' : ch ? '#d8e4ff' : '#ffe0d4', 'center', SMALL);
        const lines = [];
        if (u.r13last) lines.push([u.r13last, u.r13lastC || '#9fc8e8']);
        if (u.r13warn) lines.push(['THE LIGHT BRIGHTENS: NEXT TURN HITS ALL', '#f8d8a0']);
        lines.forEach(([t, col], k) => {
          const w2 = Math.min(SW - 8, Math.ceil(ctx.measureText(t).width) + 8),
            ly = 40 + k * 13;
          R(3, ly - 1, w2 + 2, 12, K);
          R(4, ly, w2, 10, '#1e2230');
          txt(t, 4 + w2 / 2, ly + 2, col, 'center', SMALL);
        });
      } catch (e) {}
    });
  }
  // the backdrop: a kitchen at night. Wallpaper in flat stripes, a window that is always night, a lamp, and a long table
  // with a place set for everyone; each right answer clears one place. Whole pixels, flat tones.
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r13akit') return next(kind);
      R(0, 0, SW, 128, SIDING[1]);
      for (let x = 0; x < SW; x += 12) R(x, 0, 4, 128, SIDING[2]);
      R(0, 0, SW, 6, SIDING[0]);
      // the window: always night
      const wx = 24,
        wy = 22;
      box(wx, wy, 48, 40, TRIM[2]);
      R(wx + 2, wy + 2, 44, 36, '#141c36');
      R(wx + 2, wy + 30, 44, 8, SNOW[0]);
      R(wx + 24, wy, 1, 40, TRIM[2]);
      R(wx, wy + 20, 48, 1, TRIM[2]);
      // the clock with no hands
      const cx = SW - 48,
        cy = 34;
      for (let dy = -8; dy <= 8; dy++)
        for (let dx = -8; dx <= 8; dx++) {
          const d = dx * dx + dy * dy;
          if (d <= 64) R(cx + dx, cy + dy, 1, 1, d > 49 ? K : d > 36 ? TRIM[0] : TRIM[2]);
        }
      // the lamp
      R(Math.floor(SW / 2), 0, 1, 14, K);
      box(Math.floor(SW / 2) - 8, 14, 16, 6, GOLD[1]);
      R(Math.floor(SW / 2) - 8, 14, 16, 2, GOLD[2]);
      // the floor and the long table
      R(0, 128, SW, FH - 128, WOOD[1]);
      for (let y = 134; y < FH; y += 8) R(0, y, SW, 1, WOOD[0]);
      R(0, 108, SW, 1, K);
      R(0, 109, SW, 16, '#e8dcc8');
      for (let x = 0; x < SW; x += 8) R(x, 109 + ((x >> 3) & 1) * 8, 8, 8, '#c4473a');
      R(0, 125, SW, 3, '#9a2c22');
      R(0, 128, SW, 1, K);
      const foe = BT && BT.units ? BT.units.find(isMine) : null;
      const gone = Math.min(8, (foe && foe.r13right) || 0);
      for (let i = 0; i < 8; i++) {
        if (i < gone) continue;
        const px = Math.round(((i + 0.5) * SW) / 8);
        box(px - 7, 111, 14, 5, TRIM[2]);
        R(px - 4, 112, 8, 3, '#b8c0c8');
        R(px - 4, 112, 8, 1, '#e0e4e8');
      }
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    // made-up answers and a lesser fiction cost a little: 5% each, at most 30% in all
    const extra = Math.min(0.3, s.made * 0.05 + (s.fable && !s.done.her ? 0.05 : 0));
    FOES[FOE].m.hp = 1.0 * (1 + extra);
    battleStart(
      { foes: [FOE], bg: 'r13akit', boss: 1, noEscape: 1, r13a: 1 },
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
            ['', 'You come to on the bench by the bookstore with a foil-covered plate in your lap, still warm. Nothing is lost.'],
            ['', 'Read the board. SO SAD IF YOU WENT: give her the words. SUPPER’S ON: sit and eat. HE DOESN’T TURN AROUND: ask him to help.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: nobody is holding the door ----------
  function integrate() {
    const s = S();
    sa(
      [
        ['THE PORCH LIGHT', 'You ate my supper. And you kept leaving. Every time, you left.'],
        ['THE PORCH LIGHT', 'Nobody ever did both.'],
        ['', 'In the front room the chair turns round. A man gets up out of it, slowly, like a man getting out of cold water. He looks at the screen for a moment, and switches it off.'],
        ['THE MAN FROM THE CHAIR', 'I should’ve taught him to drive in snow five winters ago. That’s on me. Not him. Not her.'],
        ['THE MAN FROM THE CHAIR', 'Get your coat, bud. I’ll drive you. We’ll go slow.'],
        ['', 'The young man stands up. He lifts the dusty duffel bag. At the screen door he stops.'],
        ['THE YOUNG MAN', 'Ma. I’d be sad too, you know. I’m going anyway.'],
        ['', 'She stands there with the spoon. For a long moment nothing happens at all.'],
        ['THE WOMAN AT THE STOVE', 'I’d be sadder if you didn’t.'],
        ['', 'She takes the plate out from under the foil, wraps it twice, and pushes it into his bag. “For the road.” She doesn’t say come home. She says: “Call me when you get there. Then call me when you’ve got something to tell me.”'],
        ['THE WOMAN AT THE STOVE', '(to nobody in particular) Tuesday’s bowling. I quit when he was born. ...Maybe they need a sub.'],
        ['', 'Then she looks past him, at you.'],
        ['THE WOMAN AT THE STOVE', 'And you. Somebody’s wondering where you are. Go on.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        sa(
          [['', 'The porch light clicks off. The porch folds up board by board, steps last, until there is only the crossing, a welcome mat at its edge, and footprints in the snow going every which way. Out.']].concat(
            s.fable && !s.done.her ? [['', 'A long golden braid lies coiled in the snow by the mat, where a story stood in for what was true.']] : []
          )
        );
      }
    );
  }

  // ---------- the still image through the screen door: a kitchen, drawn as a panel above the box (screen px) ----------
  extend('dlgDraw', function (next, ...a) {
    try {
      if (DLG && DLG.r13 === 'look') drawKitchen();
    } catch (e) {}
    return next(...a);
  });
  function drawKitchen() {
    const W = Math.min(184, SW - 12),
      H = 104,
      x0 = Math.round((SW - W) / 2),
      y0 = Math.max(6, Math.round((SH - 64 - H) / 2) - 2);
    R(x0 - 3, y0 - 3, W + 6, H + 6, K);
    R(x0 - 2, y0 - 2, W + 4, H + 4, TRIM[2]);
    R(x0 - 1, y0 - 1, W + 2, H + 2, K);
    const P = (x, y, w, h, c) => {
      const xa = Math.max(x0, x0 + x),
        ya = Math.max(y0, y0 + y),
        xb = Math.min(x0 + W, x0 + x + w),
        yb = Math.min(y0 + H, y0 + y + h);
      if (xb > xa && yb > ya) R(xa, ya, xb - xa, yb - ya, c);
    };
    const PB = (x, y, w, h, c) => {
      P(x - 1, y - 1, w + 2, h + 2, K);
      P(x, y, w, h, c);
    };
    // the wall and the floor
    P(0, 0, W, 74, SIDING[1]);
    for (let x = 0; x < W; x += 10) P(x, 0, 3, 74, SIDING[2]);
    P(0, 74, W, H - 74, WOOD[1]);
    for (let y = 78; y < H; y += 6) P(0, y, W, 1, WOOD[0]);
    P(0, 73, W, 1, K);
    // the window over the sink, always night
    PB(8, 10, 28, 24, TRIM[2]);
    P(10, 12, 24, 20, '#141c36');
    P(10, 27, 24, 5, SNOW[0]);
    P(21, 10, 1, 24, TRIM[2]);
    // the clock with no hands
    const cx = 76,
      cy = 16;
    for (let dy = -6; dy <= 6; dy++)
      for (let dx = -6; dx <= 6; dx++) {
        const d = dx * dx + dy * dy;
        if (d <= 36) P(cx + dx, cy + dy, 1, 1, d > 25 ? K : d > 16 ? TRIM[0] : TRIM[2]);
      }
    // the doorway to the front room: dark, a screen's blue light, the back of the chair, a head above it
    const fl = (frame >> 5) % 3;
    PB(W - 52, 8, 44, 66, '#1a1622');
    P(W - 48, 18, 14, 10, BLUE[fl === 1 ? 2 : 1]);
    P(W - 47, 19, 12, 3, BLUE[2]);
    P(W - 34, 40, 22, 34, '#3a2a20');
    P(W - 32, 42, 18, 30, '#4a3628');
    P(W - 34, 36, 22, 6, '#2a1e18');
    P(W - 28, 28, 9, 9, '#5a4a40');
    P(W - 27, 28, 7, 2, '#7a6a5a');
    // the stove and the woman at it, her back to you: grey bun, a dress, apron strings in a bow
    PB(W - 96, 40, 30, 34, '#c8ccd0');
    P(W - 96, 40, 30, 4, '#e8eaec');
    P(W - 92, 50, 8, 6, '#8a8f98');
    P(W - 80, 50, 8, 6, '#8a8f98');
    PB(W - 90, 18, 18, 42, '#7a3a4a');
    P(W - 90, 18, 4, 42, '#9a4a5a');
    P(W - 88, 10, 14, 9, '#b8b0a8');
    P(W - 84, 8, 6, 4, '#d8d0c8');
    P(W - 86, 38, 10, 2, TRIM[2]);
    P(W - 88, 40, 4, 3, TRIM[2]);
    P(W - 78, 40, 4, 3, TRIM[2]);
    P(W - 74, 28, 8, 3, '#e0b898'); // her arm, stirring
    // the table: a checked cloth, one plate under foil, a paperback face down
    PB(36, 56, 64, 6, '#e8dcc8');
    for (let x = 36; x < 100; x += 6) P(x, 56 + ((x / 6) & 1) * 3, 6, 3, '#c4473a');
    P(40, 62, 4, 12, WOOD[0]);
    P(92, 62, 4, 12, WOOD[0]);
    PB(58, 52, 16, 4, '#b8c0c8');
    P(60, 51, 12, 2, '#e0e4e8');
    PB(80, 53, 8, 3, '#2e6a8a');
    // the young man at the far side of the table, facing you: hair, face, a green jacket, hands folded
    PB(44, 24, 12, 11, '#e2b48e');
    P(44, 22, 12, 4, '#4a2e1c');
    P(47, 29, 2, 2, '#2a1e18');
    P(52, 29, 2, 2, '#2a1e18');
    PB(40, 36, 20, 20, '#2e5a3e');
    P(40, 36, 4, 20, '#4a7a52');
    P(46, 48, 8, 4, '#e2b48e');
    // the duffel bag by the back door, dust on it
    PB(6, 60, 26, 12, OLIVE[1]);
    P(6, 60, 26, 3, OLIVE[2]);
    P(14, 57, 10, 2, K);
    for (let i = 0; i < 6; i++) P(8 + i * 4, 61 + (i & 1), 1, 1, '#b8b0a0');
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 120 x 150 art px at the bosses' FOE_PX, like every still. 1 px #1a1410 outline round every shape, flat 3 tones per
  // material, lit from the upper left, no anti-aliasing, no alpha. Facing right (toward the party), then mirrored: a
  // woman as tall as a house, rising out of a porch: grey hair in a bun, eyes shut, smiling; a dress, an apron that is a
  // screen door glowing gold; arms wide, a covered dish in one hand, the porch light held up in the other. At her foot,
  // small, a recliner seen from behind, facing away, the blue of a screen in front of it.
  function paintPorch() {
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
    const DRESS = ['#5a2a3a', '#7a3a4a', '#9a4a5a'],
      SKIN = ['#c8966e', '#e2b48e', '#f4d0ae'],
      GREY = ['#8a8480', '#b8b0a8', '#d8d0c8'];
    // the porch deck and steps at the bottom
    fill(6, 136, 108, 8, WOOD[2]);
    for (let x = 6; x < 114; x += 9) fill(x, 136, 1, 8, WOOD[1]);
    fill(6, 143, 108, 3, WOOD[0]);
    fill(40, 146, 40, 4, WOOD[1]);
    // the skirt, flaring to the deck
    for (let y = 84; y < 136; y++) {
      const half = 16 + Math.round((y - 84) * 0.42);
      for (let x = 56 - half; x < 56 + half; x++) set(x, y, x < 56 - half + 4 ? DRESS[2] : x > 56 + half - 5 ? DRESS[0] : DRESS[1]);
    }
    // the apron: a screen door, white frame, gold light behind the mesh
    fill(44, 70, 24, 62, TRIM[1]);
    fill(46, 72, 20, 26, GOLD[1]);
    fill(46, 100, 20, 30, GOLD[1]);
    fill(48, 74, 7, 20, GOLD[2]);
    fill(48, 102, 7, 24, GOLD[2]);
    fill(44, 97, 24, 3, TRIM[2]);
    fill(62, 110, 2, 3, '#8a8f98');
    // apron strings at the waist
    fill(36, 68, 40, 3, TRIM[2]);
    // the body
    for (let y = 44; y < 86; y++) for (let x = 40; x < 72; x++) set(x, y, x < 44 ? DRESS[2] : x > 68 ? DRESS[0] : DRESS[1]);
    fill(48, 44, 16, 4, TRIM[2]); // a collar
    // the head: round, eyes shut and smiling, a grey bun
    for (let dy = -13; dy <= 13; dy++)
      for (let dx = -12; dx <= 12; dx++) {
        const d = (dx * dx) / 144 + (dy * dy) / 169;
        if (d > 1) continue;
        set(56 + dx, 28 + dy, dx + dy < -8 ? SKIN[2] : dx + dy > 10 ? SKIN[0] : SKIN[1]);
      }
    for (let dy = -7; dy <= 7; dy++)
      for (let dx = -8; dx <= 8; dx++) if ((dx * dx) / 64 + (dy * dy) / 49 <= 1) set(54 + dx, 9 + dy, dx + dy < -4 ? GREY[2] : dx + dy > 6 ? GREY[0] : GREY[1]);
    for (let x = 44; x < 69; x++) for (let y = 15; y < 20; y++) set(x, y, (x + y) % 5 === 0 ? GREY[0] : GREY[1]);
    for (const ex of [50, 61]) {
      set(ex - 1, 28, '#3a2a2a');
      set(ex, 29, '#3a2a2a');
      set(ex + 1, 29, '#3a2a2a');
      set(ex + 2, 28, '#3a2a2a');
    }
    for (let x = 52; x < 61; x++) set(x, 35 + (x === 52 || x === 60 ? -1 : 0), '#a85a4a');
    set(47, 32, '#e8a898');
    set(64, 32, '#e8a898');
    // the arm toward the party: out and up, holding the porch light high
    for (let k = 0; k < 30; k++) fill(70 + k, 50 - Math.round(k * 0.9), 6, 6, k < 4 ? DRESS[1] : SKIN[1]);
    fill(98, 20, 8, 8, SKIN[2]);
    fill(97, 6, 10, 4, GOLD[0]);
    fill(98, 10, 8, 10, '#fff8d8');
    fill(99, 11, 3, 7, '#ffffff');
    fill(100, 2, 4, 4, GOLD[1]);
    // the other arm: out and down, holding a covered dish, steam in whole-pixel puffs
    for (let k = 0; k < 26; k++) fill(40 - k, 52 + Math.round(k * 0.5), 6, 6, k < 4 ? DRESS[1] : SKIN[1]);
    fill(4, 60, 22, 6, '#b8c0c8');
    fill(6, 56, 18, 4, '#e0e4e8');
    fill(13, 54, 4, 2, '#8a8f98');
    for (const [sx, sy] of [[10, 46], [14, 40], [10, 34], [18, 48], [20, 42]]) fill(sx, sy, 3, 3, SNOW[2]);
    // at her foot, small: the chair, seen from behind, facing away from the party, a screen glowing beyond it
    fill(8, 112, 14, 14, BLUE[1]);
    fill(9, 113, 12, 4, BLUE[2]);
    fill(24, 108, 20, 26, '#3a2a20');
    fill(24, 108, 20, 4, '#4a3628');
    fill(44, 118, 4, 14, '#2a1e18');
    fill(29, 101, 9, 8, '#5a4a40');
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
      img.src = paintPorch().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { S, save, FACTS, KEY: LK, tell, made, fable, fight, integrate, rise, porchMenu, paintPorch, roll, note, postTalk, reset: () => { ST = null; } };
})();
