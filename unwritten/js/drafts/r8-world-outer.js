'use strict';
// =====================================================================
//  DRAFT r8-world-outer (game bots, round 8, World of Antigo). Hidden: loads only with ?draft=r8-world-outer.
//  "Fifth and Clermont after a snowfall: a December day on the Fig Tree's corner." Code only: no image file is added or
//  changed, and nothing is written to the save. The draft's own state lives in localStorage 'unwritten-draft-r8-world-outer'.
//  It acts only in the snow season (December to mid-March by the real calendar, or &season=snow).
//
//  1. ONE SNOW SET FOR EVERY STREET, SIDEWALK AND LOT IN TOWN (rules in r8-world-outer.md):
//     streets are packed snow with dark wheel ruts in each lane; a plowed windrow runs along every curb, broken at
//     crossings and crosswalks; painted lines (centre dashes, stall lines) are buried and crosswalks show faintly;
//     sidewalk slabs are shovelled and salted; sidewalk lines (OSM walks) keep snow at the edges with a shovelled path
//     down the middle; trails stay white; lots are packed snow with plowed piles; parked cars carry snow on the roof.
//  2. HOW THE TOWN WORKS IN SNOW, from the City of Antigo's own pages (sources in the .md):
//     - a motor grader (the city plows with five graders) works Fifth Avenue both ways and stops for you;
//     - the winter parking ban (Nov 1 - Mar 31, no parking on any city street 2:30 to 7 a.m.; city lots 2:30 to 6 a.m.):
//       in those hours the street cars are gone; cars in the downtown municipal lots behind the 700/800 blocks stay
//       (downtown residents' overnight permits);
//     - a street-department sawhorse marks the 800 block for snow removal (parking banned an hour after marking);
//     - a city worker salts the Fig Tree corner crosswalk and clears the windrow the grader leaves across it;
//     - downtown shopkeepers shovel their own frontage in the morning, each at their own hour; the Fig Tree's is done first.
//  3. PEOPLE WITH PUBLIC ROUTINES going in and out of real doors on the 800 and 700 blocks (a shopper, the mail carrier,
//     shovellers), and the man who used to stand frozen in a parking space east of Clermont is brushing off his car.
//  4. THE DOOR FOR THE STORIES SIDE: the car with nobody in it. In the next stall over, a drift the exact shape of a parked
//     car with no car under it; the grader goes around it, and fine handwriting keeps adding itself to its face.
//     Choice and cost: reading it feeds it (another empty car-shaped drift fills the next stall); calling it in to the
//     street department with the true rule (the 2:30 to 7 a.m. ban, learned from the sawhorse or the man brushing his car)
//     brings the grader now and it clears the stall: reality acts. "2 to 6 a.m." is true only on Second Avenue; "whenever
//     it snows" is a nicer story and feeds it. Hooks: DRAFT_R8A.door.
//  Time of day follows the game's real Antigo clock; add &hour=8 (any 0-24) to preview another hour.
//  ALL TEXT IS A STAND-IN for Christian to rewrite.
// =====================================================================
(function () {
  if (typeof SKY === 'undefined' || SKY.phase !== 'snow') {
    window.DRAFT_R8A = { off: 'not the snow season (add &season=snow)' };
    return;
  }
  const KEY = 'unwritten-draft-r8-world-outer';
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
  const Q = new URLSearchParams(location.search);
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  // &hour= moves the sky too (unless &sun= is given): the sun's real height over Antigo at that hour today
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function') {
    try {
      const n = new Date(),
        y = n.getUTCFullYear(),
        m = n.getUTCMonth(),
        d = n.getUTCDate();
      SKY.sunFix = sunElevation(new Date(Date.UTC(y, m, d, 0, 0) + (HOUR_FIX + 6) * 3600e3)); // Antigo is UTC-6 in winter
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  const hourNow = () => {
    if (HOUR_FIX !== null) return HOUR_FIX;
    try {
      return antigoNow().hr;
    } catch (e) {
      return new Date().getHours();
    }
  };
  const D = (window.DRAFT_R8A = {
    state: st,
    hour: hourNow,
    door: { hooks: [], drawHooks: [], solved: !!st.solved, fed: st.fed | 0 },
  });

  // ------------------------------------------------------------------ the snow set's colours (3 snow tones, ruts, concrete)
  const SN_HI = '#f4f7fa',
    SN_MID = '#dde3ea',
    SN_LO = '#a9b3c0',
    PACKED = '#c6ccd4',
    RUT = '#8d929b',
    CONC = '#bcb9b1',
    CONC_LO = '#a8a49b',
    SALT = '#eceae2',
    INK = '#16161a'; // the cars' own outline
  const now = () => performance.now() / 1000;
  const snowing = () => (typeof wxSnowing === 'function' ? wxSnowing() : 0);

  // ------------------------------------------------------------------ ground textures: sidewalk slabs and lots
  {
    const C = {};
    extend('gtex', function (next, kind, v) {
      if (kind !== 'walk' && kind !== 'asph') return next(kind, v);
      const key = kind + v;
      if (C[key]) return C[key];
      const c = document.createElement('canvas');
      c.width = c.height = 16;
      const g = c.getContext('2d'),
        Fx = (col, x, y, w, h) => {
          g.fillStyle = col;
          g.fillRect(x, y, w, h);
        },
        hh = i => hash(i * 7 + v * 131, i * 13 + kind.length * 17 + 5);
      if (kind === 'walk') {
        // a shovelled, salted slab: the concrete a little darker (wet), its joint lines, salt grains, a few crumbs of snow
        Fx(CONC, 0, 0, 16, 16);
        Fx(CONC_LO, 0, 15, 16, 1);
        Fx(CONC_LO, 15, 0, 1, 16);
        for (let i = 0; i < 5; i++) {
          const q = hh(i);
          Fx(SALT, q % 15, (q >> 4) % 15, 1, 1);
        }
        if (v === 1) Fx(SN_MID, hh(9) % 12, hh(8) % 12, 2, 1);
        if (v === 3) Fx(SN_HI, hh(7) % 13, hh(6) % 13, 1, 1);
      } else {
        // packed snow over asphalt
        Fx(PACKED, 0, 0, 16, 16);
        for (let i = 0; i < 6; i++) {
          const q = hh(i);
          Fx(i % 2 ? '#b8bec8' : SN_MID, q % 16, (q >> 4) % 16, 1, 1);
        }
      }
      return (C[key] = c);
    });
  }

  // ------------------------------------------------------------------ the snow pass over the streets
  // It runs right after the game's own street pass and before the crosswalk paint (by a getter on FURN.CW, which is
  // read first thing after it), so the cars, people, stalls and everything later still draw on top.
  const sx = x => (x - camX) * T,
    sy = y => (y - camY) * T;
  let IN_STREETS = false,
    PAINTED = -1;
  function pathPoly(P) {
    ctx.beginPath();
    P.forEach((p, i) => (i ? ctx.lineTo(sx(p[0]), sy(p[1])) : ctx.moveTo(sx(p[0]), sy(p[1]))));
  }
  function roadQuads(roads) {
    // the union of every visible street's own width: quads per segment plus a disc at each joint (for the clip)
    ctx.beginPath();
    for (const o of roads) {
      const h = (o.w * T) / 2;
      for (let i = 1; i < o.P.length; i++) {
        const a = o.P[i - 1],
          b = o.P[i],
          dx = b[0] - a[0],
          dy = b[1] - a[1],
          L = Math.hypot(dx, dy) || 1,
          nx = (-dy / L) * h,
          ny = (dx / L) * h;
        const P = (u, v) => [Math.round(u), Math.round(v)];
        ctx.moveTo(...P(sx(a[0]) + nx, sy(a[1]) + ny));
        ctx.lineTo(...P(sx(b[0]) + nx, sy(b[1]) + ny));
        ctx.lineTo(...P(sx(b[0]) - nx, sy(b[1]) - ny));
        ctx.lineTo(...P(sx(a[0]) - nx, sy(a[1]) - ny));
        ctx.closePath();
      }
      for (const p of o.P) ctx.rect(Math.round(sx(p[0]) - h), Math.round(sy(p[1]) - h), Math.round(2 * h), Math.round(2 * h));
    }
  }
  function rutsOf(o) {
    // wheel ruts: two per lane, 0.85 m either side of each lane's centre
    const half = o.w * 2; // metres
    const lanes = o.cl === 'service' ? [0] : o.oneway ? (o.lanes > 1 ? [-1.8, 1.8] : [0]) : [-Math.min(2.4, half * 0.45), Math.min(2.4, half * 0.45)];
    // broken into tyre-track segments, each rut on its own rhythm, so they never read as painted lane lines
    let k = 0;
    for (const c of lanes)
      for (const d of [-0.85, 0.85]) {
        ctx.lineDashOffset = (k++ * 37) % 60;
        strokeOffset(o, c + d, RUT, 3, [26, 10, 14, 12]);
      }
    ctx.lineDashOffset = 0;
  }
  function snowPass() {
    const vis = VEC.filter(o => onScreen(o, 4));
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // 1. lots: packed snow, a plowed edge
    for (const k of PARKS)
      if (onScreen(k, 2)) {
        pathPoly(k.P);
        ctx.closePath();
        ctx.fillStyle = PACKED;
        ctx.fill();
        ctx.strokeStyle = SN_MID;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    // 2. sidewalk lines: snow to the edges, a shovelled path down the middle (trails stay white)
    ctx.lineCap = 'butt';
    const walks = vis.filter(o => o.cl === 'path');
    for (const o of walks) strokeLine(o, o.w * T + 4, SN_LO);
    for (const o of walks) strokeLine(o, o.w * T, SN_HI);
    for (const o of walks) if (o.surf !== 'gravel') strokeLine(o, Math.max(4, Math.round(o.w * T * 0.5)), CONC);
    ctx.lineCap = 'round';
    for (const o of vis)
      if (o.cl === 'rail') {
        strokeLine(o, 3 * PM, '#7a6e62');
        strokeLine(o, 2.6 * PM, '#6a4a32', [4, 6]);
        strokeLine(o, 1.6 * PM, '#b4b4bc');
        strokeLine(o, 1.3 * PM, '#7a6e62');
      }
    ctx.setLineDash([]);
    // 3. streets: the windrow straddles every curb (road side from the plow, walk side from the shovels)
    const roads = vis.filter(o => o.cl === 'road' || o.cl === 'major' || o.cl === 'service');
    for (const o of roads) strokeLine(o, o.w * T + 1.9 * PM, SN_LO);
    for (const o of roads) strokeLine(o, o.w * T + 1.6 * PM, SN_MID);
    for (const o of roads) {
      const h = o.w * 2;
      for (const s of [-1, 1]) strokeOffset(o, s * (h + 0.1), SN_HI, Math.round(0.7 * PM));
    }
    // the packed driving surface inside the windrows, and its ruts
    for (const o of roads) strokeLine(o, Math.max(6, o.w * T - 2 * PM), PACKED);
    ctx.lineCap = 'butt';
    for (const o of roads) rutsOf(o);
    ctx.lineCap = 'round';
    // 4. crossings: clipped to the streets themselves, every junction is one packed square (the windrows break there)
    ctx.save();
    roadQuads(roads);
    ctx.clip('nonzero');
    for (const o of roads)
      for (const e of [o.P[0], o.P[o.P.length - 1]]) {
        let r = 0;
        for (const q of roads) {
          if (q === o) continue;
          if (q.P.some(p => Math.abs(p[0] - e[0]) < 0.6 && Math.abs(p[1] - e[1]) < 0.6)) r = Math.max(r, Math.hypot(o.w, q.w) / 2);
        }
        if (!r) continue;
        disc(sx(e[0]), sy(e[1]), r * T + 2, 1, PACKED);
      }
    ctx.restore();
    // 5. a crosswalk's windrow is cut through only where someone shovelled it: downtown the street crew opens every one
    //    (outside downtown the bank runs across the ramp)
    if (typeof FURN !== 'undefined')
      for (const [x, y, h, w] of CW_RAW) {
        if (!DT || x < DT.x0 || x > DT.x1) continue;
        if (x < camX - 4 || x > camX + SW / T + 4 || y < camY - 4 || y > camY + SH / T + 4) continue;
        ctx.save();
        ctx.translate(sx(x), sy(y));
        ctx.rotate(h);
        ctx.fillStyle = PACKED;
        ctx.fillRect(-1.7 * PM, (-w / 2 - 1.2) * PM, 3.4 * PM, (w + 2.4) * PM);
        ctx.restore();
      }
    // 6. plowed piles in each lot (at its north-west corner, set in from the edge)
    for (const k of PARKS)
      if (onScreen(k, 3)) {
        const c = k.pile || (k.pile = pileSpot(k));
        if (c) pile(sx(c[0]), sy(c[1]), c[2]);
      }
    // 7. Fifth Avenue on the grader's beat: fresh snow over the ruts where it hasn't been by for a while (while it snows)
    freshOnFifth();
    drawPrints(false, false);
    ctx.restore();
  }
  function pileSpot(k) {
    const cx = k.P.reduce((s, p) => s + p[0], 0) / k.P.length,
      cy = k.P.reduce((s, p) => s + p[1], 0) / k.P.length;
    let best = null;
    for (const p of k.P) if (!best || p[0] + p[1] < best[0] + best[1]) best = p;
    if (!best) return null;
    const dx = cx - best[0],
      dy = cy - best[1],
      L = Math.hypot(dx, dy) || 1,
      area = (k.x1 - k.x0) * (k.y1 - k.y0);
    if (area < 4) return null;
    const r = Math.min(1.4, 0.5 + area / 120); // tiles
    return [best[0] + (dx / L) * (r + 0.4), best[1] + (dy / L) * (r + 0.4), r];
  }
  function disc(X, Y, rx, k, col) {
    // a pixel-stepped ellipse (2 px rows, whole-pixel edges): no soft edge anywhere
    ctx.fillStyle = col;
    const ry = rx * k,
      cx = Math.round(X),
      cy = Math.round(Y);
    for (let j = -Math.ceil(ry); j < Math.ceil(ry); j += 2) {
      const v = (j + 1) / ry,
        hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - v * v)));
      if (hw > 0) ctx.fillRect(cx - hw, cy + j, 2 * hw, 2);
    }
  }
  function pile(X, Y, r) {
    // a mound in the three snow tones (ground-level, like the windrows), pixel-stepped
    const w = Math.round(r * T);
    disc(X, Y + 2, w + 2, 0.62, SN_LO);
    disc(X, Y, w, 0.62, SN_MID);
    disc(X - w * 0.2, Y - w * 0.62 * 0.3, w * 0.6, 0.52, SN_HI);
  }
  // crosswalk paint shows faintly through the packed snow; stall lines are buried
  const CW_RAW = typeof FURN !== 'undefined' ? FURN.CW : [];
  if (typeof FURN !== 'undefined') {
    Object.defineProperty(FURN, 'CW', {
      configurable: true,
      get() {
        if (IN_STREETS && PAINTED !== frame) {
          PAINTED = frame;
          try {
            snowPass();
          } catch (e) {}
          ctx.fillStyle = CW_SNOW; // the bars show through as one flat faint colour
        }
        return CW_RAW;
      },
    });
  }
  const CW_SNOW = '#d3d8df';
  extend('drawStreets', function (next) {
    IN_STREETS = true;
    try {
      next();
    } finally {
      IN_STREETS = false;
    }
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      try {
        drawGrader();
        drawCornerBits();
      } catch (e) {}
    }
  });
  extend('drawStalls', function (next) {
    if (IN_STREETS) return; // under the snow
    return next();
  });

  // ------------------------------------------------------------------ cars: snow on the roof; the winter parking ban
  const SNOWCAR = {};
  let CAR_SNOW = false;
  extend('carImg', function (next, ci) {
    const im = next(ci);
    if (!CAR_SNOW) return im;
    if (SNOWCAR[ci]) return SNOWCAR[ci];
    const c = document.createElement('canvas');
    c.width = im.width;
    c.height = im.height;
    const g = c.getContext('2d');
    g.drawImage(im, 0, 0);
    const L = im.width - 2,
      W = im.height - 2;
    g.fillStyle = SN_MID;
    g.fillRect(Math.round(L * 0.22), 2, Math.round(L * 0.56), W - 2);
    g.fillStyle = SN_HI;
    g.fillRect(Math.round(L * 0.3), 3, Math.round(L * 0.4), W - 4);
    g.fillRect(Math.round(L * 0.82), 3, Math.round(L * 0.1), W - 4); // the hood
    g.fillRect(3, 3, Math.round(L * 0.1), W - 4); // the trunk
    return (SNOWCAR[ci] = c);
  });
  const banOn = () => {
    const h = hourNow();
    return h >= 2.5 && h < 7;
  };
  const lotBanOn = () => {
    const h = hourNow();
    return h >= 2.5 && h < 6;
  };
  const PERMIT_LOTS = [
    [714, 918, 742, 947],
    [763, 918, 792, 949],
  ]; // the municipal lots behind the 800 and 700 blocks (overnight permits for 700/800-block residents)
  const PARKED_ALL = typeof PARKED !== 'undefined' ? PARKED.slice() : [];
  extend('drawParked', function (next) {
    if (typeof PARKED === 'undefined') return next();
    const sb = banOn(),
      lb = lotBanOn();
    if (sb || lb) {
      PARKED.length = 0;
      for (const p of PARKED_ALL) {
        const x = p[0] / 40,
          y = p[1] / 40,
          t = tAt(Math.floor(x), Math.floor(y));
        const street = t === TL.ROAD || t === TL.MAJOR;
        const permit = PERMIT_LOTS.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);
        if (street ? sb : lb && !permit) continue;
        PARKED.push(p);
      }
    }
    CAR_SNOW = true;
    try {
      return next();
    } finally {
      CAR_SNOW = false;
      if (sb || lb) {
        PARKED.length = 0;
        for (const p of PARKED_ALL) PARKED.push(p);
      }
    }
  });

  // ------------------------------------------------------------------ Fifth Avenue and Clermont: the places
  const FIFTH_Y = 958.75,
    FIFTH_H = 2.425;
  const WALK_N = 955; // the 800/700 blocks' north sidewalk row
  const FEET_N = WALK_N + 0.72;
  const fig = BLD[TOWN.fig];
  const FIG_X = fig && fig.door ? fig.door[0] : 750;
  // the street-department sawhorse at the curb in front of the Fig Tree; the crosswalk landing the grader buries
  const HORSE = { x: FIG_X - 0.5, y: 956.62, cell: [FIG_X - 1, 956] };
  const RIDGE = { cell: [FIG_X, 956], x: FIG_X + 0.45, y: 956.45 };
  // the stalls east of Clermont: the man brushing his car, and the car-shaped drift beside him
  const STALLS = (() => {
    const L =
      typeof STL !== 'undefined'
        ? STL.filter(s => s.y1 > 956 && s.y1 < 957 && s.x1 > 765 && s.x1 < 781).sort((a, b) => a.x1 - b.x1)
        : [];
    const out = [];
    for (let i = 1; i < L.length; i++) {
      const a = L[i - 1],
        b = L[i];
      const ang = Math.atan2(a.y2 - a.y1, a.x2 - a.x1);
      out.push({ x: (a.x1 + a.x2 + b.x1 + b.x2) / 4, y: (a.y1 + a.y2 + b.y1 + b.y2) / 4, a: ang + Math.PI });
    }
    return out;
  })();
  const stallAt = x => {
    let best = null;
    for (const s of STALLS) if (!best || Math.abs(s.x - x) < Math.abs(best.x - x)) best = s;
    return best;
  };
  const FAN_STALL = stallAt(768.75) || { x: 768.75, y: 957.24, a: 1.08 + Math.PI };
  const DRIFT_STALLS = [769.6, 770.5, 771.35, 772.2].map(x => stallAt(x) || { x, y: 957.24, a: 1.08 + Math.PI });
  const driftCount = () => (D.door.solved ? 0 : 1 + Math.min(3, D.door.fed));
  const driftCells = () => DRIFT_STALLS.slice(0, driftCount()).map(s => [Math.floor(s.x), Math.floor(s.y)]);

  // ------------------------------------------------------------------ the grader's beat on Fifth
  const BEAT0 = 700,
    BEAT1 = 806,
    SPEED = 0.021; // tiles a frame: about 5 m/s
  const GR = { x: 772, dir: -1, y: FIFTH_Y - 0.55, wait: 0, call: false, t: 0 };
  const LAST = new Float64Array(BEAT1 - BEAT0 + 2).fill(performance.now() / 1000); // when the grader last passed each tile of the beat
  const laneRow = () => Math.floor(GR.y);
  function graderStep() {
    if (GR.wait > 0) {
      GR.wait--;
      GR.lt = now();
      return;
    }
    const ahead = GR.x + GR.dir * 2.6;
    const kidAhead = G && Math.abs(G.y + 0.5 - GR.y) < 0.9 && (G.x + 0.5 - GR.x) * GR.dir > 0 && Math.abs(G.x + 0.5 - ahead) < 2.4;
    const driftAhead =
      !D.door.solved &&
      GR.dir < 0 &&
      DRIFT_STALLS.slice(0, driftCount()).some(s => Math.abs(s.x - GR.x) < 3) &&
      GR.call;
    const folkAhead = FOLK.some(
      f => f.vis && inHours(f) && Math.abs(f.y - 0.3 - GR.y) < 0.9 && (f.x - GR.x) * GR.dir > 0 && Math.abs(f.x - ahead) < 2.4
    );
    if (kidAhead || folkAhead) {
      GR.lt = now();
      GR.stopped = true;
      return; // stops for you, amber light going
    }
    GR.stopped = false;
    const tn = now(),
      dt = Math.min(0.1, Math.max(0, tn - (GR.lt || tn)));
    GR.lt = tn;
    const was = GR.x;
    GR.x += GR.dir * SPEED * 60 * dt * (GR.call ? 1.6 : 1); // the same speed at any frame rate
    GR.t++;
    const i = Math.round(GR.x) - BEAT0;
    if (i >= 0 && i < LAST.length) LAST[i] = now();
    // the windrow across the Fig Tree's crosswalk landing, each westbound pass
    if (GR.dir < 0 && was >= RIDGE.x && GR.x < RIDGE.x) {
      st.ridge = 1;
      save();
    }
    if (GR.call && driftAhead && GR.x < DRIFT_STALLS[0].x + 0.4) clearDrift();
    if (GR.dir < 0 && GR.x < BEAT0 - 4) {
      GR.dir = 1;
      GR.y = FIFTH_Y + 0.5;
      GR.wait = 600;
    } else if (GR.dir > 0 && GR.x > BEAT1 + 4) {
      GR.dir = -1;
      GR.y = FIFTH_Y - 0.55;
      GR.wait = 900;
    }
  }
  function freshOnFifth() {
    // while it snows, snow settles back into the ruts once the grader has been gone a while, until its next pass
    const k = snowing();
    if (!k) return;
    const t = now();
    const bands = [];
    for (const c of [-2.4, 2.4]) for (const d of [-0.85, 0.85]) bands.push(FIFTH_Y + (c + d) / 4);
    for (let i = 0; i < LAST.length; i++) {
      const x = BEAT0 + i;
      if (x < camX - 2 || x > camX + SW / T + 2) continue;
      const age = (t - LAST[i]) * k;
      if (age < 30) continue;
      ctx.fillStyle = PACKED; // the ruts fill in: one flat step, no lane-line look
      for (const y of bands) ctx.fillRect(Math.floor(sx(x - 0.5)), Math.round(sy(y)) - 2, T + 1, 4);
    }
  }
  // a motor grader from above, in the cars' own style: 1 px outline, flat colours; orange as the game's plow summon
  let GIMG = null;
  function graderImg() {
    if (GIMG) return GIMG;
    const L = Math.round(8.4 * PM),
      W = Math.round(2.5 * PM),
      c = document.createElement('canvas');
    c.width = L + 6;
    c.height = W + 10;
    const g = c.getContext('2d'),
      R = (cl, x, y, w, h) => {
        g.fillStyle = cl;
        g.fillRect(x, y, w, h);
      },
      oy = 5;
    // tyres stick out past the frame: two tandem pairs at the back, one axle in front
    for (const tx of [3, 12, L - 8]) {
      R(INK, tx, oy - 3, 7, W + 6);
      R('#2e2e34', tx + 1, oy - 2, 5, W + 4);
    }
    R(INK, 1, oy, L, W);
    R(INK, 0, oy + 1, L + 2, W - 2);
    R('#e8862a', 1, oy + 1, L, W - 2); // body
    R('#c86a1a', 2, oy + W - 3, L - 2, 2); // its shadow side
    R('#f0a040', 3, oy + 2, Math.round(L * 0.3), 2); // the light along the engine hood
    // the long front frame is narrower: paint the sides back as outline
    R(INK, Math.round(L * 0.42), oy + 1, Math.round(L * 0.48), 3);
    R(INK, Math.round(L * 0.42), oy + W - 4, Math.round(L * 0.48), 3);
    R('#e8862a', Math.round(L * 0.42), oy + 4, Math.round(L * 0.48), W - 8);
    // the cab: windows round a roof
    R(INK, Math.round(L * 0.26), oy + 1, Math.round(L * 0.17), W - 2);
    R('#20262e', Math.round(L * 0.27), oy + 2, Math.round(L * 0.15), W - 4);
    R('#f0a040', Math.round(L * 0.29), oy + 4, Math.round(L * 0.11), W - 8);
    // the moldboard, angled under the middle of the frame
    for (let i = 0; i < W + 6; i++) {
      R(INK, Math.round(L * 0.5) + Math.round(i * 0.55) - 1, oy - 3 + i, 5, 1);
      R(i % 2 ? '#c8ccd4' : '#e0e4ea', Math.round(L * 0.5) + Math.round(i * 0.55), oy - 3 + i, 3, 1);
    }
    return (GIMG = c);
  }
  function drawGrader() {
    if (GR.x < camX - 6 || GR.x > camX + SW / T + 6) return;
    if (FIFTH_Y < camY - 3 || FIFTH_Y > camY + SH / T + 3) return;
    const im = graderImg();
    ctx.save();
    ctx.translate(Math.round(sx(GR.x)), Math.round(sy(GR.y)));
    if (GR.dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(-im.width / 2 + 2, -im.height / 2 + 2, im.width, im.height);
    ctx.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2));
    // the amber beacon on the cab roof
    const on = (frame >> 3) % 2;
    ctx.fillStyle = on ? '#ffc020' : '#805a10';
    ctx.fillRect(-Math.round(im.width / 2) + Math.round(8.4 * PM * 0.33), -2, 3, 3);
    // the windrow it rolls off the blade's trailing end, toward the curb on its right
    ctx.fillStyle = SN_HI;
    ctx.fillRect(-Math.round(im.width * 0.15), Math.round(im.height / 2) - 1, Math.round(im.width * 0.25), 2);
    ctx.restore();
  }

  // ------------------------------------------------------------------ corner bits drawn on the ground layer
  function drawCornerBits() {
    // the windrow across the crosswalk landing
    if (st.ridge) {
      const X = Math.round(sx(RIDGE.x)),
        Y = Math.round(sy(RIDGE.y));
      ctx.fillStyle = SN_LO;
      ctx.fillRect(X - 14, Y - 3, 28, 8);
      ctx.fillStyle = SN_MID;
      ctx.fillRect(X - 13, Y - 4, 26, 7);
      ctx.fillStyle = SN_HI;
      ctx.fillRect(X - 11, Y - 4, 18, 3);
    }
    // salt grains on the corner, once salted
    if (st.salted) {
      ctx.fillStyle = SALT;
      for (let i = 0; i < 40; i++) {
        const q = hash(i * 17 + 3, 991);
        ctx.fillRect(Math.round(sx(FIG_X + 0.05 + (q % 80) / 100)), Math.round(sy(956.4 + ((q >> 7) % 470) / 100)), 1, 1);
      }
    }
  }
  function drawStrip() {
    // unshovelled frontage: fresh snow standing on the visible slab between the shop walls and the curb windrow
    const h = hourNow(),
      y0 = Math.round(955.5 * T),
      y1 = Math.round((FIFTH_Y - FIFTH_H - 0.1) * T);
    for (const c of FRONT) {
      if (c.x < camX - 1 || c.x > camX + SW / T + 1 || h >= c.at) continue;
      const X = c.x * T;
      F(SN_LO, X, y1 - 2, T, 2);
      F(SN_HI, X, y0, T, y1 - y0 - 2);
      const q = hash(c.x, c.y);
      F(SN_MID, X + (q % 24), y0 + 4 + ((q >> 5) % 8), 4, 1);
      F(SN_MID, X + ((q >> 3) % 26), y0 + 2 + ((q >> 9) % 10), 2, 1);
      // the cut edge where the shovel stopped
      const prev = FRONT.find(o => o.x === c.x - 1),
        nxt = FRONT.find(o => o.x === c.x + 1);
      if (!prev || h >= prev.at) F(SN_LO, X, y0, 1, y1 - y0);
      if (!nxt || h >= nxt.at) F(SN_LO, X + T - 1, y0, 1, y1 - y0);
    }
    drawPrints(true, true);
  }
  // downtown frontage on the north side of the 800 and 700 blocks: each shop shovels its own, at its own hour, from its
  // door outward (the Fig Tree's walk is done first, before anyone is about); the corner cells are the city's.
  const FRONT = [];
  const SHOVELS = [];
  (function frontage() {
    for (let x = 714; x <= 792; x++) {
      if (solidM(x, WALK_N)) continue;
      if (x >= 751 && x <= 754) continue; // Clermont
      const b = bAt(x, WALK_N - 1) || bAt(x, WALK_N);
      if (!b || !b.addr || !/5TH AVE$/.test(b.addr)) continue;
      if (b === fig) continue; // shovelled first, before opening: always clear in this draft
      FRONT.push({ x, y: WALK_N, b });
    }
    const byB = new Map();
    for (const c of FRONT) {
      if (!byB.has(c.b)) byB.set(c.b, []);
      byB.get(c.b).push(c);
    }
    for (const [b, L] of byB) {
      const dx = b.door ? b.door[0] : L[0].x;
      L.sort((p, q) => Math.abs(p.x - dx) - Math.abs(q.x - dx));
      const hb = 7 + (hash(b.id * 7 + 3, 41) % 31) / 10; // done by 7:00 to 10:00
      L.forEach((c, i) => (c.at = hb - 0.5 + (0.5 * (i + 1)) / L.length));
      // the locked addresses get no shoveller drawn at their door; their walk still clears
      if (!/^80[28] /.test(b.addr)) SHOVELS.push({ b, L, hb });
    }
  })();

  // ------------------------------------------------------------------ people
  const SHEETS = ['winter_m', 'winter_w', 'winter_em', 'winter_ew'];
  const pickSheet = (id, v) => {
    if (typeof TFS === 'undefined') return null;
    const d = TFS.find(q => q.id === id);
    return d ? { d, v } : null;
  };
  // doors along the north row people use (real doors; the two locked addresses are left alone)
  const DOORS = BLD.filter(
    b => b && b.face === 'S' && b.door && b.door[1] === WALK_N && b.door[0] >= 716 && b.door[0] <= 790 && b.addr && !/^80[28] /.test(b.addr)
  )
    .map(b => ({ x: b.door[0], b }))
    .sort((a, b) => a.x - b.x);
  D.doors = DOORS.map(d => d.b.addr + (d.b.name ? ' ' + d.b.name : ''));
  const FOLK = [];
  const mk = (o, i) =>
    Object.assign({ t: 0, moving: false, dir: 'left', y: FEET_N, aside: 0, n: i, vis: true, talks: 0 }, o);
  // a holiday shopper, door to door; the mail carrier, every door; the city worker at the corner
  FOLK.push(mk({ id: 'shopper', sheet: 'winter_w', v: 1, x: 745.5, hours: [9, 18], route: 'doors', sp: 0.02 }, 0));
  FOLK.push(mk({ id: 'carrier', sheet: 'winter_m', v: 2, x: 760.5, hours: [10, 14], route: 'mail', sp: 0.016, bag: 1 }, 1));
  FOLK.push(mk({ id: 'salter', sheet: 'winter_m', v: 3, x: FIG_X + 0.45, y: 956.3, hours: [6, 16], route: 'salt', sp: 0.012, dir: 'down' }, 2));
  // Sunday mornings: a woman walking up Clermont to church, who stops at the corner with coffee for the city worker
  FOLK.push(mk({ id: 'church', sheet: 'winter_ew', v: 2, x: 758.5, hours: [8.5, 10.5], route: 'church', sp: 0.012, sunday: 1 }, 4));
  FOLK.push(mk({ id: 'shovel', sheet: 'winter_em', v: 0, x: 730.5, hours: [6.5, 10.1], route: 'shovel', sp: 0 }, 3));
  const SUNDAY = (() => {
    try {
      const d = antigoNow().day.split('-').map(Number);
      return new Date(Date.UTC(d[0], d[1] - 1, d[2])).getUTCDay() === 0;
    } catch (e) {
      return false;
    }
  })();
  const inHours = f => {
    const h = hourNow();
    return h >= f.hours[0] && h < f.hours[1] && (!f.sunday || SUNDAY);
  };
  const cellOf = f => [Math.floor(f.x), Math.floor(f.y - 0.05)];
  const folkAt = (x, y) => FOLK.find(f => f.vis && inHours(f) && (([a, c]) => a === x && c === y)(cellOf(f))) || null;
  const kidAt = (x, y) => G && G.x === x && G.y === y;
  function pickDoor(f) {
    const L = DOORS.filter(d => Math.abs(d.x + 0.5 - f.x) > 2 && Math.abs(d.x + 0.5 - f.x) < 18);
    return L.length ? L[hash(f.t + f.n * 31, Math.floor(f.x * 7)) % L.length] : null;
  }
  function walkToward(f, tx) {
    const s = tx > f.x ? 1 : -1;
    f.dir = s > 0 ? 'right' : 'left';
    const nx = f.x + s * f.sp,
      ahead = Math.floor(nx + s * 0.45),
      row = Math.floor(f.y - 0.05);
    const blocked =
      kidAt(ahead, row) || FOLK.some(o => o !== f && o.vis && inHours(o) && Math.abs(o.x - nx) < 0.9 && Math.abs(o.y - f.y) < 0.3 && (o.x - f.x) * s > 0);
    f.moving = !blocked;
    if (!blocked) f.x = Math.abs(tx - nx) < f.sp ? tx : nx;
    if (blocked && kidAt(ahead, row) && f.y === FEET_N && !fixedSolid(Math.floor(f.x), WALK_N + 1)) {
      // step off the curb into the parking lane for a moment and go round you
      f.y = FEET_N + 1;
      f.aside = 140;
    }
    return Math.abs(f.x - tx) < 0.01;
  }
  function stepFolk(f) {
    f.t++;
    if (f.aside && --f.aside <= 0) {
      if (!(G && G.y === WALK_N && Math.abs(G.x + 0.5 - f.x) < 1.2)) f.y = FEET_N;
      else f.aside = 30;
    }
    if (f.route === 'doors' || f.route === 'mail') {
      if (f.pause > 0) {
        f.pause--;
        f.moving = false;
        if (f.route === 'doors' && f.pause === 1) f.vis = true; // back out of the door
        return;
      }
      if (f.route === 'mail') {
        // every door in turn, west to the end of the row, then back east; a short stop facing each door
        f.mdir = f.mdir || 'left';
        if (f.goal == null) {
          const L = DOORS.filter(d => (f.mdir === 'left' ? d.x + 0.5 < f.x - 0.3 : d.x + 0.5 > f.x + 0.3));
          const d = f.mdir === 'left' ? L[L.length - 1] : L[0];
          if (!d) {
            f.mdir = f.mdir === 'left' ? 'right' : 'left';
            return;
          }
          f.goal = d.x + 0.5;
          f.goalB = d.b;
        }
        if (walkToward(f, f.goal)) {
          f.goal = null;
          f.dir = 'up';
          f.pause = 90;
          f.last = f.goalB;
        }
        return;
      }
      // the shopper: out of one door, along the walk, into another
      if (f.goal == null) {
        const d = pickDoor(f);
        if (!d) return;
        f.goal = d.x + 0.5;
        f.goalB = d.b;
      }
      if (walkToward(f, f.goal)) {
        f.goal = null;
        f.dir = 'up';
        f.vis = false; // in the door
        f.inside = f.goalB;
        f.pause = 240 + (hash(f.t, 7) % 300);
      }
      return;
    }
    if (f.route === 'salt') {
      // the corner crosswalk: clear the grader's windrow first, then salt down and back
      f.moving = false;
      if (st.ridge) {
        const wx = Math.floor(RIDGE.x + 1),
          wy = 956;
        if (kidAt(wx, wy)) return; // you're standing where he'd work: he waits
        f.x = RIDGE.x + 1; // beside the ridge, working it from the Clermont side
        f.y = 956.75;
        f.dir = 'left';
        f.work = (f.work || 0) + 1;
        if (f.work > 1500) {
          st.ridge = 0;
          f.work = 0;
          f.cleared = (f.cleared | 0) + 1;
          save();
        }
        return;
      }
      f.work = 0;
      if (f.x !== RIDGE.x) {
        // back to the crosswalk, never onto your cell
        if (kidAt(Math.floor(RIDGE.x), 956)) return;
        f.x = RIDGE.x;
        f.y = 956.4;
      }
      const span = [956.3, 961.0],
        s = f.down === false ? -1 : 1;
      const ny = f.y + s * f.sp;
      if (kidAt(Math.floor(f.x), Math.floor(ny + s * 0.45 - 0.05)) || kidAt(Math.floor(f.x), Math.floor(ny - 0.05))) return;
      f.moving = true;
      f.dir = s > 0 ? 'down' : 'up';
      f.y = ny;
      if (f.y > span[1]) f.down = false;
      if (f.y < span[0]) {
        f.down = true;
        if (!st.salted) {
          st.salted = 1;
          save();
        }
      }
      return;
    }
    if (f.route === 'church') {
      // east along Fifth's north walk to the corner, a stop by the city worker, then north up Clermont out of sight
      const W = [
        [FIG_X + 1.45, FEET_N],
        [FIG_X + 1.45, 943.5],
      ]; // from the 700 block west to the corner, then up Clermont's west walk (past the Fig Tree's door, never through it)
      f.wp = f.wp || 0;
      if (f.pause > 0) {
        f.pause--;
        f.moving = false;
        if (f.pause === 0) {
          st.coffee = 1;
          save();
        }
        return;
      }
      if (f.wp >= W.length) {
        // out of sight up Clermont: start again from the west end of the block a while later
        f.vis = false;
        if (++f.gone > 2400) Object.assign(f, { x: 758.5, y: FEET_N, wp: 0, gone: 0, vis: true });
        return;
      }
      const [tx, ty] = W[f.wp],
        dx = tx - f.x,
        dy = ty - f.y,
        d = Math.hypot(dx, dy);
      const step = Math.min(d, f.sp),
        nx = f.x + (dx / (d || 1)) * step,
        ny = f.y + (dy / (d || 1)) * step;
      if (
        (f.held | 0) < 120 &&
        (kidAt(Math.floor(nx + Math.sign(dx) * 0.45), Math.floor(ny + Math.sign(dy) * 0.45 - 0.05)) || kidAt(Math.floor(nx), Math.floor(ny - 0.05)))
      ) {
        f.held = (f.held | 0) + 1; // waits for you, then slips past
        f.moving = false;
        return;
      }
      f.held = 0;
      f.moving = d > 0.01;
      f.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
      f.x = nx;
      f.y = ny;
      f.gone = 0;
      if (d <= f.sp) {
        f.wp++;
        const sal = FOLK.find(o => o.id === 'salter');
        if (f.wp === 1 && sal && inHours(sal)) {
          f.pause = 150; // the coffee
          f.dir = 'down';
        }
      }
      return;
    }
    if (f.route === 'shovel') {
      // whoever's frontage is being shovelled at this hour; shown working the next slab out from their door
      const h = hourNow();
      const job = SHOVELS.find(s => h >= s.hb - 0.5 && h < s.hb && s.L.some(c => c.x >= camX - 2 && c.x <= camX + SW / T + 2)) ||
        SHOVELS.find(s => h >= s.hb - 0.5 && h < s.hb);
      if (!job) {
        f.vis = false;
        return;
      }
      f.vis = true;
      const c = job.L.find(c => h < c.at) || job.L[job.L.length - 1];
      const dx = job.b.door ? job.b.door[0] : c.x;
      f.x = c.x + 0.5 + (c.x >= dx ? -0.7 : 0.7);
      f.y = FEET_N;
      if (G && G.x === Math.floor(f.x) && G.y === WALK_N) f.y = FEET_N + 1;
      f.dir = c.x >= dx ? 'right' : 'left';
      f.job = job;
      f.moving = false;
    }
  }
  // the man who stood frozen in a parking space east of Clermont: in snow he is brushing off his car
  const FAN = { brush: 0 };
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    fanHook();
    if (!DLG && typeof G !== 'undefined' && G && !G.inside) {
      try {
        graderStep();
        for (const f of FOLK) if (inHours(f)) stepFolk(f);
        if (!banOn()) FAN.brush = Math.min(1, FAN.brush + 1 / 2400);
      } catch (e) {}
    }
    return r;
  });

  // ------------------------------------------------------------------ depth-sorted drawing: people, the sawhorse, cars, the drift
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || !G || G.inside) return v;
    const add = [];
    const inV = (x, y) => x > camX - 2 && x < camX + SW / T + 2 && y > camY - 0.5 && y < camY + SH / T + 3;
    for (const f of FOLK) if (f.vis && inHours(f) && inV(f.x, f.y)) add.push({ k: 'r8', f, x: f.x, y: f.y });
    add.push({ k: 'r8', strip: 1, x: camX + 1, y: 955.52 });
    if (inV(HORSE.x, HORSE.y)) add.push({ k: 'r8', horse: 1, x: HORSE.x, y: HORSE.y });
    if (!banOn() && inV(FAN_STALL.x, FAN_STALL.y)) add.push({ k: 'r8', car: 1, x: FAN_STALL.x, y: FAN_STALL.y + 0.3 });
    DRIFT_STALLS.slice(0, driftCount()).forEach((s, i) => {
      if (inV(s.x, s.y)) add.push({ k: 'r8', drift: i, s, x: s.x, y: s.y + 0.3 });
    });
    if (D.door.solved && D.door._puff > 0 && inV(DRIFT_STALLS[0].x, DRIFT_STALLS[0].y))
      add.push({ k: 'r8', puff: 1, x: DRIFT_STALLS[0].x, y: DRIFT_STALLS[0].y + 0.3 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r8') return next(p);
    try {
      if (p.f) return drawFolk(p.f);
      if (p.strip) return drawStrip();
      if (p.horse) return drawHorse(p);
      if (p.car) return drawFanCar(p);
      if (p.drift != null) return drawDrift(p);
      if (p.puff) return drawPuff(p);
    } catch (e) {}
  });
  const shadowAt = (x, y, w) => {
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, w || 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  function drawFolk(f) {
    const pick = pickSheet(f.sheet, f.v);
    const x = Math.round(f.x * T),
      y = Math.round(f.y * T);
    shadowAt(x, y);
    const working = f.route === 'shovel' || (f.route === 'salt' && st.ridge);
    const fr = f.moving ? (f.t >> 3) & 3 : working ? ((frame >> 4) % 2 ? 1 : 0) : (f.t >> 6) % 7 === 0 ? 3 : 0;
    if (pick) tfsDraw(pick, x, y, f.dir, fr);
    // their tools, code-drawn in the props' style: 1 px ink, flat colours
    if (f.route === 'shovel' || (f.route === 'salt' && st.ridge)) {
      const s = f.dir === 'left' ? -1 : 1,
        up = (frame >> 4) % 2;
      const hx = x + s * 6,
        hy = y - 12 - up * 3;
      F('#1a1410', hx - 1, hy - 1, 2, 12);
      F('#8a5a2a', hx, hy, 1, 10); // the handle
      F('#1a1410', hx + s * 2 - 3, hy + 10, 7, 4);
      F('#9aa2ac', hx + s * 2 - 2, hy + 11, 5, 2); // the blade
      if (up) {
        F(SN_HI, hx + s * 6, hy - 2, 3, 2);
        F(SN_HI, hx + s * 9, hy - 5, 2, 2);
      }
    }
    if (f.route === 'salt' && !st.ridge) {
      // a push spreader: an orange hopper on a wheel
      const s = f.dir === 'up' ? -1 : 1,
        bx = x - 4,
        by = y + s * 6;
      F('#1a1410', bx - 1, by - 7, 10, 8);
      F('#e8862a', bx, by - 6, 8, 6);
      F('#c86a1a', bx, by - 2, 8, 2);
      F('#1a1410', bx + 2, by, 4, 2);
      if (f.moving && (frame >> 2) % 2) F(SALT, bx + ((frame * 3) % 10), by + 3, 1, 1);
    }
    if (f.bag) {
      const s = f.dir === 'left' ? 1 : -1;
      F('#1a1410', x + s * 5 - 3, y - 15, 7, 7);
      F('#5a4a3a', x + s * 5 - 2, y - 14, 5, 5);
    }
  }
  function drawHorse(p) {
    // a street-department sawhorse: two legs, an orange and white striped board (no text), in the props' style
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    shadowAt(x, y + 1, 12);
    for (const lx of [x - 10, x + 8]) {
      F('#1a1410', lx - 1, y - 12, 4, 12);
      F('#d8d4cc', lx, y - 11, 2, 11);
    }
    F('#1a1410', x - 13, y - 16, 27, 7);
    for (let i = 0; i < 25; i++) F(Math.floor((i + 2) / 4) % 2 ? '#e8862a' : '#f4f0e4', x - 12 + i, y - 15, 1, 5);
    F(SN_HI, x - 12, y - 17, 25, 2); // snow on top
    if ((frame >> 4) % 2) F('#ffc020', x + 11, y - 19, 2, 2); // the little amber lamp
  }
  function carSnowImg(a) {
    // one of the game's own cars, with as much snow as is left on it (a: 0 = all of it, 1 = brushed off)
    const im = carImg(3);
    const c = document.createElement('canvas');
    c.width = im.width;
    c.height = im.height;
    const g = c.getContext('2d');
    g.drawImage(im, 0, 0);
    const L = im.width - 2,
      W = im.height - 2,
      left = Math.round((1 - a) * L);
    g.fillStyle = SN_MID;
    g.fillRect(1, 1, left, W);
    g.fillStyle = SN_HI;
    g.fillRect(2, 2, Math.max(0, left - 2), W - 2);
    return c;
  }
  let FAN_IMG = null,
    FAN_K = -1;
  function drawFanCar(p) {
    const k = Math.round(FAN.brush * 12) / 12;
    if (k !== FAN_K) {
      FAN_IMG = carSnowImg(k);
      FAN_K = k;
    }
    ctx.save();
    ctx.translate(Math.round(FAN_STALL.x * T), Math.round(FAN_STALL.y * T));
    ctx.rotate(FAN_STALL.a);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(-FAN_IMG.width / 2 + 2, -FAN_IMG.height / 2 + 2, FAN_IMG.width, FAN_IMG.height);
    ctx.drawImage(FAN_IMG, -Math.round(FAN_IMG.width / 2), -Math.round(FAN_IMG.height / 2));
    ctx.restore();
    // the brush going: a few flakes off the far side
    if (FAN.brush < 1 && (frame >> 3) % 2) {
      F(SN_HI, Math.round(FAN_STALL.x * T) + 10, Math.round(FAN_STALL.y * T) - 6, 2, 2);
      F(SN_HI, Math.round(FAN_STALL.x * T) + 14, Math.round(FAN_STALL.y * T) - 2, 1, 1);
    }
  }
  // the drift: a car's outline in snow with no car in it, and handwriting adding itself across its face
  let DRIFT_IMG = null;
  function driftImg() {
    if (DRIFT_IMG) return DRIFT_IMG;
    const L = Math.round(4.6 * PM),
      W = Math.round(1.9 * PM),
      c = document.createElement('canvas');
    c.width = L + 2;
    c.height = W + 2;
    const g = c.getContext('2d'),
      R = (cl, x, y, w, h) => {
        g.fillStyle = cl;
        g.fillRect(x, y, w, h);
      };
    R(SN_LO, 1, 0, L, W + 2);
    R(SN_LO, 0, 1, L + 2, W);
    R(SN_MID, 1, 1, L, W);
    R(SN_HI, 3, 2, L - 6, 2);
    R(SN_HI, Math.round(L * 0.36), 3, Math.round(L * 0.34), W - 4); // a roof's hump
    R('#c4ccd8', Math.round(L * 0.26), 2, 1, W - 2); // where a windshield would be
    R('#c4ccd8', Math.round(L * 0.72), 2, 1, W - 2);
    return (DRIFT_IMG = c);
  }
  function drawDrift(p) {
    const s = p.s,
      im = driftImg();
    ctx.save();
    ctx.translate(Math.round(s.x * T), Math.round(s.y * T));
    ctx.rotate(s.a);
    ctx.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2));
    if (p.drift === 0) {
      // the writing: a pen line looping along the roof, a little longer each moment, then it starts a new line
      const full = 0.5 + 0.12 * Math.min(4, D.door.fed),
        k = ((frame % 1800) / 1800) * full,
        L = im.width - 8;
      ctx.fillStyle = '#4a5878';
      for (let line = 0; line < 2; line++) {
        const n = Math.floor(L * Math.max(0, Math.min(1, k * 2 - line)));
        for (let i = 0; i < n; i++) {
          const u = -L / 2 + i,
            v = -3 + line * 5 + Math.round(Math.sin(i * 0.9 + line) * 1.4 + (i % 5 === 0 ? -1 : 0));
          ctx.fillRect(Math.round(u), v, 1, 1);
        }
      }
    }
    ctx.restore();
    for (const fn of D.door.drawHooks)
      try {
        fn(Math.round(s.x * T), Math.round(s.y * T), p.drift);
      } catch (e) {}
  }
  function drawPuff(p) {
    D.door._puff--;
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T),
      k = D.door._puff;
    for (let i = 0; i < 10; i++) {
      const q = hash(i * 11, 5);
      F(i % 2 ? SN_HI : SN_MID, x - 16 + (q % 32), y - 10 - ((q >> 5) % 14) - (90 - k) / 6, 2, 2);
    }
  }

  // ------------------------------------------------------------------ your own footprints in the snow (an idea from the rival
  // draft, redrawn in this set's rules): two boot prints a step on packed snow and on unshovelled slabs, never on cleared
  // concrete. New snow fills each one in three flat steps (deep, half-filled, a dimple) over about four minutes, faster
  // while it snows.
  const PRINTS = [];
  const PRINT_TILES = new Set([TL.ROAD, TL.MAJOR, TL.PARKING, TL.PAVED]);
  function frontSnowy(x, y) {
    const c = FRONT.find(o => o.x === x && o.y === y);
    return !!c && hourNow() < c.at;
  }
  function stepPrints(ax, ay, bx, by) {
    const vert = ax === bx;
    for (const [f, side] of [
      [0.3, -1],
      [0.75, 1],
    ]) {
      const x = ax + 0.5 + (bx - ax) * f + (vert ? side * 0.08 : 0),
        y = ay + 0.85 + (by - ay) * f + (vert ? 0 : side * 0.06);
      const cx = Math.floor(x),
        cy = Math.floor(y - 0.35);
      const onFront = frontSnowy(cx, cy);
      if (!onFront && !PRINT_TILES.has(tAt(cx, cy))) continue;
      PRINTS.push({ x, y, vert, t: now(), front: onFront });
    }
    if (PRINTS.length > 600) PRINTS.splice(0, PRINTS.length - 600);
  }
  const fillTime = () => 240 / (1 + 2 * snowing());
  function drawPrints(front, world) {
    const t = now(),
      L = fillTime();
    for (let i = PRINTS.length - 1; i >= 0; i--) {
      const p = PRINTS[i],
        a = (t - p.t) / L;
      if (a >= 1) {
        PRINTS.splice(i, 1);
        continue;
      }
      if (!!p.front !== front) continue;
      if (p.front && !frontSnowy(Math.floor(p.x), Math.floor(p.y - 0.35))) continue; // shovelled away since
      const X = Math.round(world ? p.x * T : sx(p.x)),
        Y = Math.round(world ? p.y * T : sy(p.y));
      if (!world && (X < -8 || X > SW + 8 || Y < -8 || Y > SH + 8)) continue;
      ctx.fillStyle = a < 0.34 ? SN_LO : a < 0.67 ? '#bcc4ce' : '#cfd5dd';
      if (p.vert) ctx.fillRect(X - 1, Y - 2, 3, 4);
      else ctx.fillRect(X - 2, Y - 1, 4, 3);
    }
  }

  // ------------------------------------------------------------------ collision: people, the sawhorse and the drifts are solid
  const solidHere = (x, y) => !!folkAt(x, y) || fixedSolid(x, y);
  const fixedSolid = (x, y) =>
    (x === HORSE.cell[0] && y === HORSE.cell[1]) ||
    (st.ridge && x === RIDGE.cell[0] && y === RIDGE.cell[1]) ||
    driftCells().some(([a, b]) => a === x && b === y);
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && G && !G.inside) {
      const [dx, dy] = DIRS[dir];
      const boxed = () =>
        Object.values(DIRS).every(([a, b]) => (a === dx && b === dy) || solidM(G.x + a, G.y + b) || solidHere(G.x + a, G.y + b));
      const ax = G.x,
        ay = G.y;
      const go = () => {
        const r = next(dir);
        if (r !== false && (G.x !== ax || G.y !== ay)) stepPrints(ax, ay, G.x, G.y);
        return r;
      };
      if (solidHere(G.x + dx, G.y + dy) && !(folkAt(G.x + dx, G.y + dy) && !fixedSolid(G.x + dx, G.y + dy) && boxed())) {
        G.dir = dir;
        const f = folkAt(G.x + dx, G.y + dy);
        if (f && f.route === 'doors' && f.y === FEET_N && !fixedSolid(Math.floor(f.x), WALK_N + 1)) {
          f.y = FEET_N + 1;
          f.aside = 140;
        }
        return false;
      }
      return go();
    }
    return next(dir);
  });

  // ------------------------------------------------------------------ talking and looking (all stand-ins)
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then || (() => (DLG = null)));
  const ask2 = (prompt, opts) => ask(prompt, opts.map(([t, f]) => ({ t, f })));
  const TALK = {
    shopper: [
      "(Stand-in.) The two-hour limit is off downtown from the day after Thanksgiving through New Year's Eve. I'm making the most of it.",
      "(Stand-in.) One for my brother, one for his kids, and one for me that I'm going to say was on sale.",
    ],
    carrier: [
      '(Stand-in.) Every door on the block, every day it\'s open. The walks are better by ten. Before that I go single file.',
      "(Stand-in.) People wave at the grader like it's a parade. Fair enough. It's how I get here.",
    ],
    salter: [
      '(Stand-in.) The city plows with five graders. More than sixty miles of street, six to eight hours, if it quits snowing.',
      '(Stand-in.) The grader leaves a ridge across every crosswalk it passes. I come along behind and open them up. Then salt.',
      '(Stand-in.) Salt and sand for your own walk is free at the Street Shop on West Pierce. Bring a bucket.',
    ],
    church: [
      "(Stand-in.) Service at ten. I leave early so there's time to stop at the corner. He's out here every snow, Sundays too.",
      "(Stand-in.) Pastor says the walk there is part of it. In weather like this I believe him.",
    ],
    shovel: [
      '(Stand-in.) My own walk, and one slab past it. Somebody did ours, the winter my wife was laid up. You keep it going.',
      "(Stand-in.) Snow doesn't care whose door it is. Neither does the shovel.",
    ],
  };
  function folkTalk(f) {
    f.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[G.dir] || f.dir;
    const L = TALK[f.id];
    let line = L[(f.talks | 0) % L.length];
    if (f.id === 'salter' && st.coffee && !st.coffeeSaid) {
      st.coffeeSaid = 1;
      save();
      line = "(Stand-in.) The lady on her way to church brought coffee again. Every Sunday it snows. I never asked her to.";
    } else if (f.id === 'salter' && st.kicked && !st.saltThanks) {
      st.saltThanks = 1;
      line = "(Stand-in.) You opened that crosswalk yourself? Good. The rule's the same for everybody: it's whoever's there.";
    }
    if (f.id === 'carrier' && f.last && f.last.name) line += ' (Stand-in.) Just did ' + f.last.name + '.';
    f.talks = (f.talks | 0) + 1;
    say2([line]);
  }
  function horseLook() {
    st.knowBan = 1;
    save();
    say2([
      "(Stand-in.) An orange-and-white sawhorse from the street department, with a printed card zip-tied to it.",
      '"THIS BLOCK IS MARKED FOR SNOW REMOVAL. No parking one hour after marking." (City of Antigo code, Sec. 38-262(c).)',
      '"WINTER PARKING: Nov. 1 to Mar. 31, no parking on any city street from 2:30 a.m. to 7:00 a.m. City lots: 2:30 to 6:00 a.m." (Sec. 38-274(c), Sec. 38-267(3).)',
      '"$25 ticket. $35 if not paid in 48 hours."',
    ]);
  }
  function ridgeLook() {
    ask2('(Stand-in.) The grader rolled a ridge of snow across the crosswalk landing.', [
      [
        'Kick a path through',
        () => {
          st.ridge = 0;
          st.kicked = (st.kicked | 0) + 1;
          save();
          say2(['(Stand-in.) You stamp a boot-wide path through the ridge. Somebody with a stroller can get across now.']);
        },
      ],
      ['Leave it for the crew', () => (DLG = null)],
    ]);
  }
  // the man brushing his car (the game's Respawn fan): his own lines follow
  extend('npcTalk', function (next, n) {
    if (!n || n.id !== 'respfan' || banOn()) return next(n);
    st.knowBan = 1;
    save();
    const first = !st.fanTalked;
    st.fanTalked = 1;
    save();
    say2(
      first
        ? [
            "(Stand-in.) He's brushing a foot of snow off the car in this stall, roof first, then the glass.",
            '"Had to move it out of here by two-thirty last night. No parking on the street two-thirty to seven, November through March. Then back in at seven."',
            '"That one next to me, though." He points the brush at the stall beside his. "No car under that. It was there when I pulled in. The grader goes right around it."',
          ]
        : ['(Stand-in.) "Two-thirty to seven. Every night till April. You learn it after one ticket."'],
      () => {
        // his own two Respawn lines follow; only the lead-in is changed, so it fits a man at his car in the parking lane
        n.talking = true;
        say(
          [
            ['', '(Stand-in.) He leans the brush on the bumper and takes a handheld game out of his coat pocket.'],
            ['', '"Go down and check out the gaming south of us! Respawn Gaming Lounge, right across the street."'],
            ['', '"The door\'s under the green and yellow awning."'],
          ],
          () => {
            n.talking = false;
            n.wait = 90;
          }
        );
      }
    );
  });
  // dress him for the weather like every townsperson in winter (the game's own winter sheet, in place of his summer look).
  // Installed on the first walking frame, after folks.js adds its own late hook, so this one runs first.
  let FAN_HOOK = false;
  const fanHook = () => {
    if (FAN_HOOK) return;
    FAN_HOOK = true;
    extend('drawNpc', fanDraw);
  };
  function fanDraw(next, p) {
    if (!p || !p.n || p.n.id !== 'respfan') return next(p);
    const pick = pickSheet('winter_m', 0);
    if (!pick) return next(p);
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    shadowAt(x, y);
    const brushing = FAN.brush < 1 && !banOn();
    tfsDraw(pick, x, y, brushing ? 'right' : p.n.dir || 'down', brushing ? ((frame >> 4) % 2 ? 1 : 0) : 0);
    if (brushing) {
      const up = (frame >> 4) % 2;
      F('#1a1410', x + 6, y - 16 - up * 2, 2, 10);
      F('#2a6ab0', x + 7, y - 15 - up * 2, 1, 8);
      F('#1a1410', x + 5, y - 18 - up * 2, 6, 3);
      F('#e0c040', x + 6, y - 17 - up * 2, 4, 1);
    }
  }

  // ------------------------------------------------------------------ the door: the car with nobody in it
  function runHooks(kind) {
    for (const fn of D.door.hooks) {
      try {
        const r = fn(st, kind);
        if (r) return r;
      } catch (e) {}
    }
    return null;
  }
  function driftLook() {
    const h = runHooks('look');
    if (h) return say2(h);
    if (D.door.solved) return;
    const first = !st.seen;
    st.seen = 1;
    save();
    say2(
      first
        ? [
            '(Stand-in.) A drift the exact shape of a parked car: hood, roof, trunk, the dip where the windshield would be. No car under it. Your boot finds only snow.',
            'Across the roof, fine lines run in a slanted hand, as if someone were writing from underneath. While you watch, a word gets one letter longer.',
          ]
        : ['(Stand-in.) The car-shaped drift is still writing.'],
      () =>
        ask2('(Stand-in.) What do you do?', [
          ['Read the writing', readIt],
          ['Call it in to the street department', callIt],
          ['Leave it', () => (DLG = null)],
        ])
    );
  }
  const LINES = [
    '"...and the snow kept everyone inside that winter, by the fire, where the stories are..."',
    '"...no one went out. no one needed to. the town was so much better told..."',
    '"...a car that is not there cannot be towed. a story that is not true cannot be plowed..."',
    '"...park here. stay. the street will wait for you..."',
  ];
  function readIt() {
    const i = Math.min(LINES.length - 1, D.door.fed);
    D.door.fed++;
    st.fed = D.door.fed;
    save();
    say2([
      '(Stand-in.) You lean in and read it.',
      '(Stand-in.) ' + LINES[i],
      D.door.fed <= 3
        ? '(Stand-in.) When you straighten up, the stall to the east has filled in too: one more car shape, one more space nobody can park in or plow.'
        : '(Stand-in.) The writing goes on without you now.',
    ]);
  }
  function callIt() {
    const opts = [];
    if (st.knowBan) opts.push(['2:30 to 7 a.m.', truth]);
    opts.push(['2 to 6 a.m.', () => say2(["(Stand-in.) That's true, just not here: it's the winter rule for the north side of Second Avenue between Clermont and Edison. The dispatcher waits."])]);
    opts.push(['Whenever it snows', nicer]);
    if (!st.knowBan) opts.push(["I don't know yet", () => say2(['(Stand-in.) "Then find out, hon. It\'s posted." There is a sawhorse at the curb by the Fig Tree, and a man brushing off his car right here.'])]);
    say2(
      [
        '(Stand-in.) The street department\'s dispatcher answers on the second ring.',
        '"We can\'t blade a stall with a car in it. If nobody\'s allowed to park there, we\'ll send the grader over. When is every city street empty by law this time of year?"',
      ],
      () => ask2('(Stand-in.) You tell her:', opts)
    );
  }
  function nicer() {
    D.door.fed++;
    st.fed = D.door.fed;
    save();
    say2([
      '(Stand-in.) "Whenever it snows." It sounds right. It sounds like something everybody knows.',
      '"Not in this city," says the dispatcher, and hangs up. Behind you, the writing on the drift speeds up, and another car shape settles into the stall beside it.',
    ]);
  }
  function truth() {
    st.solved = 1;
    save();
    D.door.solved = false; // stays until the grader gets there
    GR.call = true;
    GR.dir = -1;
    GR.y = FIFTH_Y - 0.55;
    GR.x = Math.max(GR.x, Math.min(BEAT1, camX + SW / T + 3));
    if (GR.x < DRIFT_STALLS[0].x + 1) GR.x = Math.min(BEAT1, DRIFT_STALLS[0].x + 14);
    GR.wait = 0;
    say2([
      '(Stand-in.) "Two-thirty to seven," you say. "Nobody can park there. So nobody did."',
      '"That\'s the rule. Grader\'s on Fifth now. Stand clear."',
      '(Stand-in.) Up the street an amber light swings around.',
    ]);
  }
  function clearDrift() {
    D.door.solved = true;
    D.door._puff = 90;
    GR.call = false;
    st.solved = 1;
    save();
    if (typeof G !== 'undefined' && G && Math.abs(G.x - DRIFT_STALLS[0].x) < 12)
      say2([
        '(Stand-in.) The grader swings its blade into the stall and the drift comes apart like any snow: no hood, no roof, nothing underneath but the stall\'s own pavement.',
        'The writing goes into the windrow with the rest of it, and the windrow goes to the snow dump tonight with the rest of that.',
        'Where it stood there is only a parking space, empty and legal, with the lines buried.',
      ]);
  }
  // if you leave before the grader arrives, it still comes
  if (st.solved && !D.door.solved) D.door.solved = true;

  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      if (st.ridge && x === RIDGE.cell[0] && y === RIDGE.cell[1]) return ridgeLook();
      if (x === HORSE.cell[0] && y === HORSE.cell[1]) return horseLook();
      const f = folkAt(x, y);
      if (f) return folkTalk(f);
      if (!D.door.solved && driftCells().some(([a, b]) => a === x && b === y)) return driftLook();
    }
    return next(x, y);
  });
  D.reach = {
    sawhorse: 'from ' + HORSE.cell[0] + ',' + (HORSE.cell[1] - 1) + ' face down',
    drift: driftCells()[0] ? 'cell ' + driftCells()[0].join(',') + ' (from the sidewalk above, face down)' : '',
  };
  D._dbg = { GR, FOLK, FRONT, SHOVELS, STALLS, DRIFT_STALLS, FAN, PRINTS };
})();
