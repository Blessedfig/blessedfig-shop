'use strict';
// =====================================================================
//  DRAFT r7-world-inner (game bots, round 7, World of Antigo, World Builder Inner (formerly South)). Hidden: loads only with
//  ?draft=r7-world-inner. "The Palace block's south side on a December evening." Code only: no image file is added or
//  changed, nothing is written to the save. State for the door lives in localStorage 'unwritten-draft-r7-world-inner'.
//
//  THE PROBLEM (testers, round 7 survey): the camera looks north, so the shops on the SOUTH side of Fifth (their fronts face
//  north) showed only their roofs, lifted by their wall height right over the sidewalk and the parking lane. No faces, no
//  sidewalk; the roof sat where you walk, so "stepping onto a roof walked you into the shop"; the Palace's PALACE sign and
//  marquee hung over the roadway; the shop labels sat on the marquee.
//
//  THE RULE THIS DRAFT ADDS (the whole set: every north-facing front on the south side of Fifth, Edison to Superior, the
//  700 and 800 blocks, 22 fronts): THE SOUTH ROW FOLDS UP TO FACE THE STREET.
//   1. Each front is drawn as a storefront face standing on the CURB LINE of its own sidewalk (Fifth's centre line from the
//      OpenStreetMap data, plus half its width), at its real width, x position and wall height, with its door at the real
//      door's x. It is painted by the SAME code that paints the north row and the front cards (wallDetails, the same
//      survey colours, windows, awnings, sign bands), with the north row's finish: eave shadow, base line, inked wall ends,
//      and the roof's dark parapet edge with its light line. Nothing new in pixel size, palette or outline.
//   2. The sidewalk between that face and the real front wall is left open: snow-white concrete you can see and walk,
//      exactly as on the north side (people and the kid stand in front of the faces, never on them).
//   3. Behind the sidewalk the real building keeps its real footprint, collision and back wall. Only the part of its roof
//      that used to hang over the street is cut away (the cutaway convention), and the cut gets the parapet's ink line.
//   4. Doors: walk UP into a shop's face from the sidewalk and you go in (new), or walk DOWN into its real doorway as
//      before. A doorway mark sits on the cut line at each real door.
//   5. Signs live on their own building: the Palace's marquee hangs over its doors and the PALACE sign stands on the
//      marquee and rises above the parapet. Labels sit above each face, and the Palace's label keeps clear of its sign.
//   Lighting, both rows of the two blocks alike: after dusk, display windows light up through the game's own window light
//   (some stay dark, fewer late at night), and lit windows throw a faint warm spill onto their sidewalk. Snow season:
//   shovelled snowbanks along both curbs, broken at every door.
//
//  EVENING LIFE: a short line at the Palace (three people in the game's winter sheets, facing the doors, each worth
//  talking to twice) and two people walking the south sidewalk of the 800 block. They are solid, like all townsfolk.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): THE FOURTH SHADOW. At the end of the Palace line there is one shadow
//  too many on the snow, long and patient, with nobody standing in it. Face it and press A. Reading the lot's own record
//  (sourced: the 1891 fire that burned the city's records in the city clerk's store; the Palace bought that lot in 1913 and opened
//  on Christmas Day 1913 with 700 seats) and naming the true number pulls the shadow back into the marquee light: reality
//  acts. A true number from another place does nothing ("true, just not here"); a nicer story feeds it.
//  Hooks: DRAFT_SOUTH_R7.door.hooks (fn(state, 'look') -> lines replaces the look), .owner (a name for whoever it is),
//  .drawHooks (fn(x, y, len) draws over it in world px), .len (0..1.6, how long it lies), .solved (false re-opens it).
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN (or THE STORY). You start at the Fig Tree; walk left (west) along Fifth and cross
//  to the south side. The Palace is at 823, two blocks of fronts west of the Fig Tree's corner. Add &sun=-6 for evening.
//  ALL TEXT IS A STAND-IN for Christian to rewrite.
// =====================================================================
(function () {
  const KEY = 'unwritten-draft-r7-world-inner';
  const st = (() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || 'null') || {};
    } catch (e) {
      return {};
    }
  })();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch (e) {}
  };
  const D = (window.DRAFT_SOUTH_R7 = {
    door: { hooks: [], drawHooks: [], owner: '', len: st.solved ? 0 : 1 + Math.min(0.6, (st.fed | 0) * 0.2), solved: !!st.solved },
    state: st,
    row: [],
    north: [],
  });
  const INK = '#1c1618'; // the game's own building ink (buildings.js), so the faces match the north row exactly

  // ------------------------------------------------------------------ where Fifth Avenue's south curb is
  const AVE = (typeof VEC !== 'undefined' ? VEC : []).find(
    v => v.cl === 'major' && v.name === '5th Avenue' && v.x0 <= 716 && v.x1 >= 790
  );
  const MID = AVE ? AVE.P[0][1] : 958.75,
    HALF = AVE ? AVE.w / 2 : 2.425,
    CURB_S = MID + HALF, // tiles
    CURB_N = MID - HALF;
  const EDISON = 714.25,
    SUPERIOR = 792; // the two blocks run between these centre lines
  const ADDR = /^([78])\d\d 5TH AVE$/;
  const odd = b => +b.addr.slice(0, 3) % 2 === 1;
  // the south row: every north-facing front whose wall stands on Fifth's south sidewalk, Edison to Superior
  const ROW = BLD.filter(
    b =>
      b &&
      b.face === 'N' &&
      b.addr &&
      ADDR.test(b.addr) &&
      odd(b) &&
      b.pyMin > CURB_S &&
      b.pyMin < CURB_S + 1.8 &&
      b.pxMin >= EDISON &&
      b.pxMax <= SUPERIOR &&
      b.type !== 'house'
  );
  // the north row of the same two blocks (for the evening light, so both sides light alike)
  const NROW = BLD.filter(
    b =>
      b &&
      b.face === 'S' &&
      b.addr &&
      ADDR.test(b.addr) &&
      !odd(b) &&
      b.pyMax < CURB_N &&
      b.pyMax > CURB_N - 1.8 &&
      b.pxMin >= EDISON - 0.5 &&
      b.pxMax <= SUPERIOR + 0.5
  );
  D.row = ROW.map(b => b.addr + (b.name ? ' ' + b.name : ''));
  D.north = NROW.map(b => b.addr);
  const PAL = typeof PALACE !== 'undefined' ? PALACE : null;

  for (const b of ROW) {
    const s = bstyle(b),
      fy = b.pyMin;
    // the front wall's own x range (the outline's points on the front line)
    const front = b.poly.filter(p => Math.abs(p[1] - fy) < 0.35).map(p => p[0]);
    const x0 = front.length >= 2 ? Math.min(...front) : b.pxMin,
      x1 = front.length >= 2 ? Math.max(...front) : b.pxMax;
    const doorRow = b.door ? Math.floor(doorM(b)[1]) : Math.floor(fy);
    b._r7 = {
      xl: Math.round(x0 * T),
      xr: Math.round(x1 * T),
      by: Math.round(CURB_S * T), // the face stands on the curb line
      F: Math.round(fy * T), // the real front wall (the cut line)
      doorX: b.door ? Math.round((b.door[0] + 0.5) * T) : null,
      doorRow, // the real door's walking cell (solid)
      walkRow: doorRow - 1, // the sidewalk cell in front of it
      upRow: doorRow - 2, // the cell the face is drawn over: walk up into it to go in
      cx0: Math.ceil(x0),
      cx1: Math.floor(x1 - 0.01),
      h: s.h,
    };
  }
  for (const b of NROW) b._r7n = 1;
  // stand-ins for the folded faces in the depth order: each sorts at the curb line, so people on the sidewalk stand in front
  // of it and anyone out in the street behind it (and the face turns see-through over the kid, like any building)
  const FACES = ROW.map((b, i) => ({
    id: -7000 - i,
    _face: b,
    pxMin: b._r7.xl / T,
    pxMax: b._r7.xr / T,
    pyMin: CURB_S,
    pyMax: CURB_S,
    poly: [],
    style: { h: b._r7.h + (b === PAL ? 9.5 * PM + 3.1 * PM : 0) },
  }));

  // ------------------------------------------------------------------ evening life: the Palace line and two walkers
  const ON_WALK = CURB_S + 0.56; // feet on the sidewalk (tiles)
  const palDoor = PAL && PAL.door ? PAL.door[0] + 0.5 : 730.5;
  const QUEUE = [
    { id: 'q1', sheet: 'winter_ew', x: palDoor + 1.9, dir: 'left', lens: 'faith' },
    { id: 'q2', sheet: 'winter_m', x: palDoor + 2.8, dir: 'left', lens: 'market' },
    { id: 'q3', sheet: 'winter_w', x: palDoor + 3.7, dir: 'left', lens: 'stoic' },
  ];
  const SHADOW_X = palDoor + 4.6; // the fourth shadow, at the end of the line
  const WALKERS = [
    { id: 'w1', sheet: 'winter_em', x: 742.2, xa: 736.2, xb: 748.6, dir: 'right', sp: 0.018 },
    { id: 'w2', sheet: 'winter_w', v: 2, x: 745.6, xa: 737.2, xb: 749.2, dir: 'left', sp: 0.022 },
  ];
  const FOLK = QUEUE.concat(WALKERS).map((f, i) => Object.assign(f, { y: ON_WALK, n: i, t: 0, moving: false }));
  const cellOf = f => [Math.floor(f.x), Math.floor(f.y - 0.05)];
  const folkAt = (x, y) => FOLK.find(f => (([a, c]) => a === x && c === y)(cellOf(f))) || null;
  const shadowCell = () => [Math.floor(SHADOW_X), Math.floor(ON_WALK - 0.05)];
  const sheet = f => {
    if (typeof TFS === 'undefined' || !TFS.length) return null;
    const winter = typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : true;
    const id = winter ? f.sheet : { winter_ew: 'elder_w', winter_em: 'elder_m', winter_m: 'townsman', winter_w: 'townwoman' }[f.sheet];
    const d = TFS.find(q => q.id === id);
    return d ? { d, v: f.v != null ? f.v : f.n % 4 } : null;
  };
  // the walkers stroll their stretch of sidewalk and wait for the kid (and each other) rather than walk through anyone
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (!DLG && typeof G !== 'undefined' && G)
      for (const f of WALKERS) {
        if (f.aside) {
          // stepped aside: wait in the parking lane, then step back up once the sidewalk beside is clear
          f.moving = false;
          f.t++;
          if (--f.aside <= 0) {
            if (G.y === Math.floor(ON_WALK - 0.05) && Math.abs(G.x + 0.5 - f.x) < 1.2) f.aside = 20;
            else {
              f.aside = 0;
              f.y = ON_WALK;
            }
          }
          continue;
        }
        const s = f.dir === 'right' ? 1 : -1,
          nx = f.x + s * f.sp,
          ahead = Math.floor(nx + s * 0.45),
          row = Math.floor(f.y - 0.05);
        const blocked =
          (G.x === ahead && G.y === row) ||
          FOLK.some(o => o !== f && Math.abs(o.x - nx) < 0.9 && Math.abs(o.y - f.y) < 0.3 && (o.x - f.x) * s > 0);
        f.moving = !blocked;
        if (!blocked) f.x = nx;
        f.t++;
        if (f.x > f.xb) f.dir = 'left';
        if (f.x < f.xa) f.dir = 'right';
      }
    return r;
  });
  const FOLKOBJ = FOLK.map((f, i) => ({
    id: -7100 - i,
    _folk: f,
    pxMin: f.x,
    pxMax: f.x,
    pyMin: f.y,
    pyMax: f.y,
    poly: [],
    style: { h: 0 },
  }));

  // ------------------------------------------------------------------ putting them in the depth order (walk mode only)
  let ACTIVE = false;
  extend('drawBuildingsWith', function (next, ...a) {
    ACTIVE = mode === 'walk';
    try {
      return next(...a);
    } finally {
      ACTIVE = false;
    }
  });
  extend('visibleBuildings', function (next) {
    const L = next();
    if (!ACTIVE) return L;
    const vx0 = camX - 3,
      vx1 = camX + SW / T + 3,
      vy0 = camY - 1,
      vy1 = camY + SH / T + 6;
    for (const o of FACES) if (o.pxMax > vx0 && o.pxMin < vx1 && CURB_S > vy0 && CURB_S < vy1) L.push(o);
    for (const o of FOLKOBJ) {
      const f = o._folk;
      o.pxMin = o.pxMax = f.x;
      if (f.x > vx0 && f.x < vx1 && f.y > vy0 && f.y < vy1) L.push(o);
    }
    return L;
  });

  // ------------------------------------------------------------------ drawing
  let LIGHT = null; // while a front of the two blocks is painted: [foot y, spill depth] in world px
  const WIN7 = []; // display windows painted this frame: [device rect, device spill rect]
  extend('F', function (next, c, x, y, w, h) {
    next(c, x, y, w, h);
    if (LIGHT && c === '#1e2a3e' && SKY.d > 0.15 && w > 2 && h > 2) {
      // a shop window: lit through the game's own window light, and its spill on the sidewalk below
      const t = ctx.getTransform(),
        X = Math.round(x),
        W = Math.round(w);
      SKY.lit.push([t.a * X + t.e, t.d * Math.round(y) + t.f, t.a * W, t.d * Math.round(h)]);
      WIN7.push([
        [t.a * X + t.e, t.d * Math.round(y) + t.f],
        [t.a * (X - 2) + t.e, t.d * LIGHT[0] + t.f, t.a * (W + 4), t.d * LIGHT[1]],
      ]);
    }
  });
  extend('drawNight', function (next) {
    next();
    const d = SKY.d;
    if (d > 0.15 && WIN7.length) {
      const sc = ctx.canvas.width / SW;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, (d - 0.15) / 0.4);
      for (const [[x, y], s] of WIN7) {
        const q = hash(Math.round(x / sc + camX * T), Math.round(y / sc + camY * T)) % 100; // the same test that lit the window
        if (q >= (SKY.late ? 18 : 62)) continue;
        ctx.fillStyle = 'rgba(255,200,120,.08)';
        ctx.fillRect(s[0], s[1], s[2], s[3]);
        ctx.fillStyle = 'rgba(255,214,150,.07)';
        ctx.fillRect(s[0] + s[2] * 0.15, s[1], s[2] * 0.7, s[3] * 0.45);
      }
      ctx.restore();
    }
    WIN7.length = 0;
  });

  // snowbanks along a curb: shovelled into a low bank in pixel runs, broken at each door (snow season only)
  function snowbank(x0, x1, y, up, gaps) {
    const top = '#f2f6fa',
      mid = '#dfe7ef',
      low = '#b8c6d4';
    for (let x = Math.round(x0); x < x1; x += 2) {
      if (x < VIEW[0] - 4 || x > VIEW[2] + 4) continue;
      if (gaps.some(g => Math.abs(x + 1 - g) < 10)) continue;
      const hb = 2 + (hash(x >> 2, 77) % 3) + (hash(x >> 3, 5) % 2);
      const yt = up ? y - hb : y;
      F(top, x, yt, 2, 1);
      F(mid, x, yt + 1, 2, hb - 1);
      F(low, x, up ? y - 1 : y + hb - 1, 2, 1);
    }
  }

  function drawFace(b, o) {
    const s = bstyle(b),
      R7 = b._r7,
      h = R7.h,
      xl = R7.xl,
      xr = R7.xr,
      by = R7.by,
      W = xr - xl,
      m = v => v * PM;
    if (b === PAL) drawShadows4(); // the line's shadows lie on the sidewalk in front of this face
    if (xr < VIEW[0] - 80 || xl > VIEW[2] + 80) return;
    LIGHT = [by, R7.F - by];
    try {
      // the roof seen above the parapet, then the face: the north row's own pieces, in the north row's order
      const rc = s.roofCol || '#6a6a70';
      F(rc, xl, by - h - m(1.0), W, m(1.0));
      F(shade(rc, -0.12), xl, by - h - m(1.0), W, 2);
      ctx.fillStyle = pat(s.mat, s.wall);
      ctx.fillRect(xl, by - h, W, h);
      if (b === PAL) palaceFace(b, s, xl, xr, by, h);
      else wallDetails(b, s, xl, xr, by, R7.doorX);
      // FF6 finish (as drawBuilding): a shadow under the eaves, a dark base line, dark outlines on the wall's ends
      F('rgba(0,0,0,.28)', xl, by - h, W, Math.max(2, PM * 0.75));
      F('rgba(0,0,0,.45)', xl, by - 2, W, 3);
      F(INK, xl - 1, by - h, 2, h);
      F(INK, xr - 1, by - h, 2, h);
      // the parapet edge the north row gets from its roof outline: a heavy dark line with the roof's light line in it
      F(INK, xl - 1, by - h - 3, W + 2, 6);
      F(shade(rc, s.parapet ? 0.35 : 0.15), xl, by - h - 1, W, 2);
      F(INK, xl - 1, by - h - m(1.0) - 1, W + 2, 2);
    } finally {
      LIGHT = null;
    }
    // the sidewalk in front: a snowbank at the curb, open at every door
    if (SNOW) snowbank(xl, xr, by + 1, false, R7.doorX != null ? [R7.doorX] : []);
  }

  // the Palace's face: brick, the doors in the middle under the marquee, a poster case each side, the PALACE sign standing on
  // the marquee and rising past the parapet. Colours and the two titles are palace.js's own (its in-game marquee and card).
  const PAL_GLOW_OK = typeof PAL_GLOW !== 'undefined';
  function palaceFace(b, s, xl, xr, by, h) {
    const m = v => v * PM,
      W = xr - xl,
      cx = Math.round((xl + xr) / 2),
      dx = b._r7.doorX != null ? b._r7.doorX : cx;
    F('#7a3a2a', xl, by - h, W, 4);
    F('#c8b48a', xl, by - h + 4, W, 2);
    for (const wx of [xl + Math.round(W * 0.1), cx - 26]) { // both west of the PALACE sign, which stands east of centre
      F('#e8e4dc', wx - 2, by - h + 12, 24, 20);
      F('#2a3a52', wx, by - h + 14, 20, 16); // upstairs windows: the game's own glass, so they light after dark
      F('#6c8cb0', wx, by - h + 14, 20, 2);
    }
    // the doors
    F(INK, dx - 23, by - 21, 46, 21);
    F('#3a2a22', dx - 22, by - 20, 44, 20);
    for (let i = 0; i < 3; i++) {
      F('#9ab8d0', dx - 20 + i * 14, by - 18, 12, 18);
      F('#c8a050', dx - 12 + i * 14, by - 10, 2, 3);
    }
    F('#b4b0a6', dx - 24, by, 48, 3);
    // a one-sheet in a case on each side
    PX = 0;
    PY = 0;
    for (const [px, k] of [
      [dx - 44, 'trip'],
      [dx + 28, 'gtr'],
    ]) {
      F('#c8a050', px - 2, by - 26, 20, 24);
      palPoster(k, px, by - 24, 16, 20);
    }
    // the marquee over the doors
    const mw = Math.min(W - 4, Math.round(12 * PM)),
      mh = Math.round(3.1 * PM),
      mx = cx - Math.round(mw / 2),
      my = by - m(3.0) - mh;
    F(INK, mx - 3, my - 3, mw + 6, mh + 6);
    F('#8e1620', mx - 2, my - 2, mw + 4, mh + 4);
    F('#f2efe4', mx + 2, my + 2, mw - 4, mh - 4);
    const on = (frame >> 3) % 3;
    for (let i = 0; i < mw; i += 4) {
      F((i >> 2) % 3 === on ? '#fff2a8' : '#c8a050', mx + i, my - 2, 2, 2);
      F((i >> 2) % 3 === (on + 1) % 3 ? '#fff2a8' : '#c8a050', mx + i, my + mh, 2, 2);
    }
    palWord('A TRIP TO THE MOON', cx, my + 4, INK, 1);
    palWord('THE GREAT TRAIN ROBBERY', cx, my + 13, '#8e1620', 1);
    // the letters that fell: their slots on the board stand empty
    const nf = fallen();
    if (nf >= 1) gap('A TRIP TO THE MOON', 15, cx, my + 4);
    if (nf >= 2) gap('THE GREAT TRAIN ROBBERY', 22, cx, my + 13);
    F('rgba(0,0,0,.25)', mx - 3, my + mh + 3, mw + 6, 2); // its shadow on the wall
    // the PALACE sign, standing on the marquee
    const vx = Math.round(cx + 3.4 * PM),
      vw = Math.round(2.2 * PM),
      vh = Math.round(9.5 * PM),
      vy = my - 2 - vh;
    F(INK, vx - 2, vy - 2, vw + 4, vh + 4);
    F('#a01c24', vx, vy, vw, vh);
    F('#c8a050', vx + 1, vy + 1, vw - 2, 1);
    F('#c8a050', vx + 1, vy + vh - 2, vw - 2, 1);
    'PALACE'.split('').forEach((ch, i) => palWord(ch, vx + vw / 2, vy + 5 + i * 12, '#f8efd8', 2));
    for (let j = 3; j < vh - 2; j += 5) {
      F(((j / 5) | 0) % 2 === (frame >> 4) % 2 ? '#fff2a8' : '#c8a050', vx - 1, vy + j, 1, 2);
      F(((j / 5) | 0) % 2 !== (frame >> 4) % 2 ? '#fff2a8' : '#c8a050', vx + vw, vy + j, 1, 2);
    }
    if (PAL_GLOW_OK && SKY.d > 0.15) {
      const t = ctx.getTransform();
      PAL_GLOW.push(
        [t.a * (mx - 4) + t.e, t.d * (my - 4) + t.f, t.a * (mw + 8), t.d * (mh + 8)],
        [t.a * (vx - 3) + t.e, t.d * (vy - 3) + t.f, t.a * (vw + 6), t.d * (vh + 6)]
      );
    }
    PAL_FACE = { mx, my, mw, mh, vx, vy, vw, vh, f: frame };
  }
  let PAL_FACE = null;
  // how many marquee letters lie in the snow: one (the O of MOON) until the true number puts it back; a nicer story drops another
  const fallen = () => (D.door.solved ? 0 : 1 + Math.min(1, st.fed | 0));
  function gap(s, idx, cx, y) {
    // blank one letter's slot, measured the way palWord sets the line
    let w = -1;
    for (const ch of s) w += (PAL_GLYPH[ch] || PAL_GLYPH[' '])[0].length + 1;
    let x = cx - Math.round(w / 2);
    for (let i = 0; i < idx; i++) x += (PAL_GLYPH[s[i]] || PAL_GLYPH[' '])[0].length + 1;
    F('#f2efe4', x, y, (PAL_GLYPH[s[idx]] || PAL_GLYPH[' '])[0].length, 5);
  }
  const LETTERS = [
    { ch: 'O', x: palDoor + 5.55, ink: INK },
    { ch: 'Y', x: palDoor + 6.15, ink: '#8e1620' },
  ];
  const letterAt = (x, y) => {
    const n = fallen();
    return n && y === Math.floor(ON_WALK - 0.05) && LETTERS.slice(0, n).some(L => Math.floor(L.x) === x);
  };
  function drawLetters() {
    // a changeable marquee letter lying face up in the snow: a cream card, inked edge, its letter, a rim of snow on top
    const n = fallen(),
      y = Math.round(ON_WALK * T) + 2;
    for (let i = 0; i < n; i++) {
      const L = LETTERS[i],
        x = Math.round(L.x * T) - 4 + i * 2,
        yy = y + i * 3;
      F('rgba(10,14,24,.22)', x + 1, yy + 1, 9, 9);
      F(INK, x - 1, yy - 1, 10, 10);
      F('#f2efe4', x, yy, 8, 8);
      palWord(L.ch, x + 4, yy + 2, L.ink, 1);
      F('#f2f6fa', x - 1, yy - 2, 10, 2);
      F('#c8d6e4', x + 1 + ((frame >> 5) % 3 === i ? 4 : 0), yy - 2, 3, 1);
    }
  }
  function letterLook() {
    const two = fallen() > 1;
    say2(
      [
        two
          ? '(Stand-in.) Two marquee letters in the snow now, an O and a Y. Up on the board, MOON and ROBBERY each have a hole in them.'
          : "(Stand-in.) A marquee letter lies in the snow by the line: an O. Up on the board, the moon is missing its O. It's too high to put back by hand.",
      ],
      () =>
        ask2('(Stand-in.) What do you do?', [
          ["Read the lot's own record", recordLook],
          ['Leave it', () => (DLG = null)],
        ])
    );
  }

  // the line's shadows on the snow, thrown toward the building by the marquee lights; and the fourth one
  function drawShadows4() {
    const ev = SKY.d > 0.15,
      y0 = Math.round(ON_WALK * T) - 1,
      tone = ev ? 'rgba(10,14,24,.34)' : 'rgba(10,14,24,.18)';
    const longShadow = (x, len, who) => {
      // a standing figure's shadow, lying back along the sidewalk from the feet: feet, legs, coat, shoulders, head
      const L = Math.max(4, Math.round((ev ? 14 : 7) * len)),
        X = Math.round(x);
      ctx.fillStyle = tone;
      for (let i = 0; i < L; i++) {
        const f = i / L,
          hw = f < 0.12 ? 3 : f < 0.45 ? 2 + (i & 1) : f < 0.78 ? 4 : f < 0.84 ? 2 : 3;
        ctx.fillRect(X - hw + Math.round(f * 2), y0 + i, hw * 2, 1);
      }
      if (who && D.door.drawHooks.length)
        for (const fn of D.door.drawHooks)
          try {
            fn(X, y0, len);
          } catch (e) {}
    };
    for (const f of QUEUE) longShadow(f.x * T, 1, false);
    const k = D.door.solved ? Math.max(0, (D.door._fold || 0) - 1 / 60) : D.door.len;
    if (D.door.solved && D.door._fold) D.door._fold = k;
    if (k > 0.02) longShadow(SHADOW_X * T, k, true);
    drawLetters();
  }

  function drawFolk(f) {
    const pick = sheet(f);
    if (!pick) return;
    const x = Math.round(f.x * T),
      y = Math.round(f.y * T);
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 8, 2.5, 0, 0, 6.29);
    ctx.fill();
    const fr = f.moving ? ((f.t >> 3) & 3) : (f.t >> 6) % 7 === 0 ? 3 : 0;
    if (!f.moving && QUEUE.includes(f)) f.t++;
    tfsDraw(pick, x, y, f.dir, fr);
  }

  // ------------------------------------------------------------------ the buildings themselves
  extend('drawBuilding', function (next, b) {
    if (b && b._face) return drawFace(b._face, b);
    if (b && b._folk) return drawFolk(b._folk);
    if (b && b._r7) {
      const R7 = b._r7;
      // the cutaway: nothing of this building is drawn north of its real front wall any more
      const keepA = ctx.globalAlpha;
      if (keepA < 1 && PLAYER_BOX) {
        const sy0 = R7.F + VIEW_OY,
          sy1 = b.pyMax * T + VIEW_OY;
        if (!(PLAYER_BOX[1] + PLAYER_BOX[3] > sy0 && PLAYER_BOX[1] < sy1)) ctx.globalAlpha = 1; // it no longer covers the kid
      }
      const g0 = PAL_GLOW_OK ? PAL_GLOW.length : 0;
      ctx.save();
      ctx.beginPath();
      ctx.rect(VIEW[0] - 200, R7.F, VIEW[2] - VIEW[0] + 400, 6000);
      ctx.clip();
      try {
        next(b);
      } finally {
        ctx.restore();
      }
      if (PAL_GLOW_OK) PAL_GLOW.length = g0; // the old marquee's glow, which hung over the street
      // the cut edge: the parapet's ink line and its light line, so the roof reads as starting behind the sidewalk
      const s = bstyle(b);
      F(INK, R7.xl - 1, R7.F, R7.xr - R7.xl + 2, 2);
      F(shade(s.roofCol || '#6a6a70', 0.35), R7.xl, R7.F + 2, R7.xr - R7.xl, 1);
      ctx.globalAlpha = keepA;
      return;
    }
    if (b && b._r7n) {
      const fy = Math.round(b.pyMax * T);
      LIGHT = [fy, Math.round(CURB_N * T) - fy];
      try {
        next(b);
      } finally {
        LIGHT = null;
      }
      if (SNOW) {
        const doorX = b.door ? Math.round((b.door[0] + 0.5) * T) : null;
        snowbank(b.pxMin * T, b.pxMax * T, Math.round(CURB_N * T) - 1, true, doorX != null ? [doorX] : []);
      }
      return;
    }
    return next(b);
  });
  // the doorway mark at each real door, on the cut line (was: a step at the far edge of the roof)
  extend('drawDoorStep', function (next, b) {
    if (!b || !b._r7) return next(b);
    if (!b.door) return;
    const x = b._r7.doorX,
      y = b._r7.F;
    F(INK, x - PM * 0.7 - 1, y, PM * 1.4 + 2, 5);
    F('#4a2e1a', x - PM * 0.7, y + 1, PM * 1.4, 3);
    F('#b4b0a6', x - PM * 0.8, y - 3, PM * 1.6, 3);
  });

  // labels: above each face (not on the roof that is gone). The Palace's own label is set by hand, after the others,
  // where it is whole and clear of its sign: over the sign's top, else beside it, else above the sign at the screen's edge
  extend('drawTownLabels', function (next, cx, cy) {
    if (mode !== 'walk') return next(cx, cy);
    const kept = [];
    for (const b of ROW) {
      kept.push([b, b.pyMin, b.door]);
      b.pyMin = CURB_S;
      if (b === PAL) b.door = null; // the core pass skips it
    }
    // a neighbour's label never sits on the Palace's face (its sign and marquee): it moves to its own side
    if (PAL && PAL._r7) {
      ctx.font = SMALL;
      const pl = PAL._r7.xl / T,
        pr = PAL._r7.xr / T;
      for (const [b, , d] of kept) {
        if (b === PAL || !d || !b.name) continue;
        const half = (ctx.measureText(b.name).width + 6) / 2 / T,
          c = d[0] + 0.5;
        let nc = null;
        if (c < pl + 0.5 && c + half > pl - 0.06) nc = pl - 0.06 - half;
        else if (c > pr - 0.5 && c - half < pr + 0.06) nc = pr + 0.06 + half;
        if (nc == null) continue;
        // pushed against the screen's edge it would slide back onto the Palace: then it waits until you walk nearer
        const sx = (nc - camX) * T;
        b.door = sx - half * T < 2 || sx + half * T > SW - 2 ? null : [nc - 0.5, d[1]];
      }
    }
    try {
      return next(cx, cy);
    } finally {
      for (const [b, y, d] of kept) {
        b.pyMin = y;
        b.door = d;
      }
      if (PAL && PAL.name && PAL_FACE && PAL_FACE.f === frame) palaceLabel();
    }
  });
  function palaceLabel() {
    const P = PAL_FACE,
      name = PAL.name;
    ctx.font = SMALL;
    const w = Math.ceil(ctx.measureText(name).width) + 6,
      bx0 = P.vx + VIEW_OX,
      bx1 = P.vx + P.vw + VIEW_OX,
      by0 = P.vy + VIEW_OY,
      top = 22; // below the "what you're facing" box
    if (bx1 < -40 || bx0 > SW + 40) return;
    let x, y;
    if (by0 - 13 >= top) {
      x = (bx0 + bx1) / 2 - w / 2;
      y = by0 - 13;
    } else if (bx1 + 4 + w <= SW - 2) {
      x = bx1 + 4;
      y = Math.max(top, Math.round(by0 + P.vh * 0.45)); // beside the sign, below the screen-top banners
    } else if (bx0 - 4 - w >= 2) {
      x = bx0 - 4 - w;
      y = Math.max(top, Math.round(by0 + P.vh * 0.45)); // beside the sign, below the screen-top banners
    } else {
      x = (bx0 + bx1) / 2 - w / 2;
      y = top;
    }
    x = Math.round(Math.max(2, Math.min(SW - w - 2, x)));
    // the arrival banner sits top-centre for a few seconds and already names the place: the label waits until it has gone
    if (typeof BANNER !== 'undefined' && BANNER && BANNER.f < 170 && y < 56 && x + w > SW / 2 - 110 && x < SW / 2 + 110) return;
    y = Math.round(Math.min(SH - 22, y));
    R(x, y - 1, w, 9, 'rgba(10,12,30,.72)');
    txt(name, x + w / 2, y, '#f0e8c8', 'center', SMALL);
  }

  // ------------------------------------------------------------------ doors, people and the shadow
  const faceAtUp = (x, y) => ROW.find(b => b._r7.upRow === y && x >= b._r7.cx0 && x <= b._r7.cx1) || null;
  extend('doorEnter', function (next, x, y) {
    const r = next(x, y);
    if (r) return r;
    const b = faceAtUp(x, y);
    // walking up into the face goes in by the real door, and only in the door's own column
    return b && b.door && x === Math.floor(b.door[0]) ? next(x, b._r7.doorRow) : null;
  });
  extend('tryMove', function (next, dir) {
    const [dx, dy] = DIRS[dir];
    const f = folkAt(G.x + dx, G.y + dy);
    if (f) {
      G.dir = dir;
      // solid, like every townsperson; a walker you push into steps off the curb for a moment and lets you by
      if (WALKERS.includes(f) && !f.aside) {
        f.aside = 150;
        f.y = ON_WALK - 1;
      }
      return false;
    }
    return next(dir);
  });
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);
  const ask2 = (prompt, opts) => ask(prompt, opts.map(([t, f]) => ({ t, f })));
  const TALK = {
    // each in its own voice; all stand-ins
    q1: [
      '(Stand-in.) We came to a picture here every Christmas, after church. Then you walk home and the whole street is lit.',
      '(Stand-in.) My husband used to say the best part was coming out. You go in for the story and come out to the snow.',
    ],
    q2: [
      "(Stand-in.) Two hours where nobody can reach me. You can't buy that anywhere else in town.",
      "(Stand-in.) My daughter says it's all just stories somebody sells you. I told her most things are. I'd rather pick mine.",
    ],
    q3: [
      "(Stand-in.) I like a story that ends. You walk out the door and you're back on Fifth Avenue.",
      "(Stand-in.) If the picture's bad, that's fine too. The walk home is real either way.",
    ],
    w1: [
      "(Stand-in.) Evening. Mind the ice by the curb. They salted, but it's still coming down.",
      '(Stand-in.) Fifth used to be busier at night. Still is, a little, this time of year.',
    ],
    w2: [
      "(Stand-in.) Last-minute shopping. Don't tell anyone.",
      "(Stand-in.) My sister says she doesn't want anything this year. That means she wants something.",
    ],
  };
  function folkTalk(f) {
    f.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[G.dir] || f.dir;
    const k = (st['talk_' + f.id] | 0) % 2;
    st['talk_' + f.id] = (st['talk_' + f.id] | 0) + 1;
    save();
    say2([TALK[f.id][k]], () => {
      if (QUEUE.includes(f)) f.dir = 'left';
      DLG = null;
    });
  }
  function shadowLook() {
    for (const fn of D.door.hooks) {
      try {
        const r = fn(st, 'look');
        if (r) return say2(r);
      } catch (e) {}
    }
    if (D.door.solved) {
      return say2([
        '(Stand-in.) Three people in the line, three shadows on the snow. The marquee lights run their circle and the snow keeps coming.',
      ]);
    }
    const first = !st.seen;
    st.seen = 1;
    save();
    const intro = first
      ? [
          "(Stand-in.) At the end of the line, under the marquee lights, there's one more shadow on the snow.",
          "It lies back toward the building the way the others do, long and patient, the way a person's shadow waits in a line. Nobody is standing in it.",
        ]
      : ['(Stand-in.) The extra shadow is still waiting at the end of the line.' + (D.door.owner ? ' It seems to be ' + D.door.owner + "'s." : '')];
    say2(intro, () =>
      ask2('(Stand-in.) What do you do?', [
        ['Count the line', () => say2(['(Stand-in.) Three people in coats. Four shadows on the snow.'], () => (DLG = null))],
        ["Read the lot's own record", recordLook],
        ['Leave it', () => (DLG = null)],
      ])
    );
  }
  function recordLook() {
    st.read = 1;
    save();
    say2(
      [
        '(Stand-in. From the Antigo papers, in the Fifth Avenue history notes.)',
        "This lot belonged to the city clerk. In 1891 a fire took his book and stationery store, and the city's records burned in it: the city did not own a safe (Weekly News Item, Dec. 12, 1891).",
        "In May 1913 the Palace's manager bought the clerk's lot for the town's first modern picture house (Antigo Daily Journal, May 17, 1913).",
        'The new Palace opened on Christmas Day, 1913 (Journal, Dec. 20, 1913; News Item, Dec. 26, 1913).',
      ],
      () =>
        ask2('(Stand-in.) How many seats did it open with?', [
          ['700', truth],
          ['1,100', () => say2(["(Stand-in.) That's the Opera House down at 1016, from 1904. True, just not here. The shadow doesn't move."], () => (DLG = null))],
          ['Room for everyone', fed],
        ])
    );
  }
  function truth() {
    st.solved = 1;
    save();
    D.door._fold = D.door.len;
    D.door.solved = true;
    say2(
      [
        '(Stand-in.) Seven hundred. You say it out loud, to nobody in particular.',
        'The fourth shadow draws back under the marquee lights, shorter and shorter, until it is only the shadow of the marquee\'s edge on the snow. Three people, three shadows.',
        'When you look up, the board reads whole again: A TRIP TO THE MOON. The letters in the snow are gone, as if someone with a long pole had been by.',
      ],
      () => (DLG = null)
    );
  }
  function fed() {
    st.fed = (st.fed | 0) + 1;
    save();
    D.door.len = Math.min(1.6, D.door.len + 0.2);
    say2(
      [
        '(Stand-in.) The shadow seems to like that. It lies a little longer on the snow.',
        st.fed === 1 ? 'Somewhere above you a letter lets go of the marquee and lands in the snow: a Y.' : '',
      ].filter(Boolean),
      () => (DLG = null)
    );
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G) {
      const f = folkAt(x, y);
      if (f) return folkTalk(f);
      const [sx, sy] = shadowCell();
      if (x === sx && y === sy && !(G.x === sx && G.y === sy)) return shadowLook();
      const L = letterAt(x, y);
      if (L) return letterLook();
      const b = faceAtUp(x, y);
      if (b && !doorEnter(x, y)) {
        // facing a shop's face away from its door: its name and front card, never the way in
        const head = b.name ? b.name.toUpperCase() : 'A STOREFRONT',
          addr = b.addr ? ' · ' + b.addr.replace(/\b(\w)(\w*)/g, (m, a, r) => a + r.toLowerCase()) : '';
        say2([head + addr, b.door ? '(Stand-in.) The door is a few steps along.' : '(Stand-in.) No way in from this side.']);
        if (DLG) DLG.card = b;
        return;
      }
    }
    return next(x, y);
  });
})();
