'use strict';
// =====================================================================
//  DRAFT r6-world-north (game bots, round 6, World of Antigo, World Builder North). Hidden: loads only with
//  ?draft=r6-world-north. "Fifth Avenue, one winter look": a code-only restyle of WHOLE SETS so the town in snow reads as
//  one crisp 1994 pixel-art winter town, day and night. No image file is touched; nothing is written to the save.
//
//  THE SETS (every member of each set, all over town, not only Fifth):
//   1. BUILDING INK. Every roof (flat, parapet, pitched, hip, gambrel, dormers) and every wall corner is outlined with ONE
//      crisp 1 px #1a1410 line, set pixel by pixel on whole-pixel corners (was: 4-6 px soft #1c1618 on flat roofs, 3 px on
//      pitched, 2 px on wall corners, and no line at the foot of the wall). Inside the ink, roofs keep their own 3 tones:
//      parapet = 2 px cap in the roof's light tone + a 1 px shadow ring on the inner top and left sides (the sun is upper
//      left); flat roof without parapet = 1 px light ring; pitched = 1 px light ring and a 2 px ridge cap. Every wall gets
//      a 1 px ink foot line. Filled arcs and ovals on buildings (roof units, awning scallops, arched windows) are drawn as
//      pixel discs. Building ink inside buildings drawn with F('#1c1618') becomes #1a1410.
//   2. BARE TREES (all of them, in every bare phase: bare, snow, spring; evergreens in those phases follow set 3): redrawn as pixel art from the same seed and the same size as
//      the old smooth ones: a 3-tone bark trunk and limbs with a 1 px ink outline, 1 px twigs without outline (no haze, no
//      fractional line widths), and 1 px of snow on the top of each limb.
//   3. EVERGREENS IN SNOW (all of them): redrawn tier by tier on whole pixels: 1 px ink edge, 3 greens lit from the upper
//      left, and snow lying on the slopes and on the lip of each tier (was: diagonal (x+y)%7 stripes).
//   4. GROUND SHADOWS of townsfolk, animals, birds, trees and props (every small oval shadow): one crisp pixel oval in one
//      tone, rgba(12,16,10,.26), the tone of the buildings' own shadows. The kid's shadow is left alone (its own proposal).
//   Winter layers, same rules: icicles (1 px wide, 3 tones) under the eaves of pitched roofs; snow on every awning
//   (scallop tops and wall-awning top edges); vapour puffs from about two in three flat-roof heating units on snow days.
//   The canvas wrappers sit on ctx only while MODES.walk.draw runs (the town), never in rooms, battles or menus.
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN (or THE STORY). Step out of the Fig Tree onto Fifth Avenue. In the real
//  calendar the snow season runs Dec to mid-March; to preview any day add &season=snow (and &sun=30 for day, &sun=-18 for
//  night). Kingsbury Park, east of the Fig Tree past the library, has the trees.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): DRAFT_NORTH_R6.door. One roof on Fifth was missed. 737 Fifth Avenue,
//  across from the bank corner, keeps the OLD soft heavy ink, and at its corner the line does not stop: it lifts off the
//  parapet and runs out over the roof snow in loops, like a pen that kept going after the sentence ended. Face its wall
//  from the sidewalk and press A. Reading the block's own record (the town's map tables and the paper) pulls the loops
//  back toward the corner (reality is the weapon; stage 1, reversible). A Stories draft can push fn(state, 'look') onto
//  DRAFT_NORTH_R6.door.hooks (non-null line arrays show instead), set DRAFT_NORTH_R6.door.text = 'SOME WORDS' to have the
//  pen write those words over the snow, or set .tail (0..1.6) for how far the line has run.
//
//  STATE: localStorage 'unwritten-draft-r6-world-north' (try/catch). Without the flag nothing here loads.
//  ALL TEXT IS A STAND-IN for Christian to rewrite.
// =====================================================================
(function () {
  const KEY = 'unwritten-draft-r6-world-north';
  const INK = '#1a1410',
    OLDINK = '#1c1618',
    SHADOW = 'rgba(12,16,10,0.26)';
  const SNOWY = typeof SNOW !== 'undefined' && SNOW;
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
  const D = (window.DRAFT_NORTH_R6 = {
    door: { addr: '737 5TH AVE', hooks: [], text: '', tail: st.read ? 0.45 : 1 },
    state: st,
  });

  // ------------------------------------------------------------------ pixel primitives (world px, whole pixels)
  const nativeFillRect = CanvasRenderingContext2D.prototype.fillRect;
  const FR = (x, y, w, h) => nativeFillRect.call(ctx, x, y, w, h);
  function pxLine(x0, y0, x1, y1, w) {
    x0 |= 0;
    y0 |= 0;
    x1 |= 0;
    y1 |= 0;
    w = w || 1;
    const dx = x1 - x0,
      dy = y1 - y0,
      ax = Math.abs(dx),
      ay = Math.abs(dy);
    if (!ay) return FR(Math.min(x0, x1), y0, ax + 1, w);
    if (!ax) return FR(x0, Math.min(y0, y1), w, ay + 1);
    if (ax >= ay) {
      let rs = x0,
        ry = y0;
      for (let i = 1; i <= ax + 1; i++) {
        const x = x0 + Math.sign(dx) * i,
          y = i <= ax ? Math.round(y0 + (dy * i) / ax) : null;
        if (y !== ry) {
          const xe = x - Math.sign(dx);
          FR(Math.min(rs, xe), ry, Math.abs(xe - rs) + 1, w);
          rs = x;
          ry = y;
        }
      }
    } else {
      let rs = y0,
        rx = x0;
      for (let i = 1; i <= ay + 1; i++) {
        const y = y0 + Math.sign(dy) * i,
          x = i <= ay ? Math.round(x0 + (dx * i) / ay) : null;
        if (x !== rx) {
          const ye = y - Math.sign(dy);
          FR(rx, Math.min(rs, ye), w, Math.abs(ye - rs) + 1);
          rs = y;
          rx = x;
        }
      }
    }
  }
  // clip a segment to a box (Liang-Barsky), so a ridge drawn 4000 px long costs only what is on screen
  function clipSeg(x0, y0, x1, y1, B) {
    let t0 = 0,
      t1 = 1;
    const dx = x1 - x0,
      dy = y1 - y0;
    const p = [-dx, dx, -dy, dy],
      q = [x0 - B[0], B[2] - x0, y0 - B[1], B[3] - y0];
    for (let i = 0; i < 4; i++) {
      if (!p[i]) {
        if (q[i] < 0) return null;
        continue;
      }
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
    return [x0 + dx * t0, y0 + dy * t0, x0 + dx * t1, y0 + dy * t1];
  }
  const viewBox = () => {
    const v = typeof VIEW !== 'undefined' ? VIEW : [0, 0, SW, SH];
    return [v[0] - 8, v[1] - 8, v[2] + 8, v[3] + 8];
  };
  function pxPolyline(pts, closed, w) {
    const B = viewBox(),
      n = pts.length;
    for (let i = 0; i < n - (closed ? 0 : 1); i++) {
      const a = pts[i],
        b = pts[(i + 1) % n],
        c = clipSeg(a[0], a[1], b[0], b[1], B);
      if (c) pxLine(Math.floor(c[0]), Math.floor(c[1]), Math.floor(c[2]), Math.floor(c[3]), w);
    }
  }
  // ring k of a closed polygon: the line k whole pixels inside its edge (k = 0 is the ink on the edge's inner pixel)
  function pxRing(pts, k, filt) {
    const n = pts.length;
    if (n < 3) return;
    let A = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        q = pts[(i + 1) % n];
      A += p[0] * q[1] - q[0] * p[1];
    }
    const N = [];
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        q = pts[(i + 1) % n],
        ex = q[0] - p[0],
        ey = q[1] - p[1],
        L = Math.hypot(ex, ey) || 1;
      N.push(A > 0 ? [-ey / L, ex / L] : [ey / L, -ex / L]);
    }
    const d = k + 0.5,
      V = [];
    for (let i = 0; i < n; i++) {
      const a = N[(i + n - 1) % n],
        b = N[i],
        dot = a[0] * b[0] + a[1] * b[1],
        m = Math.min(3, 1 / Math.max(0.34, 1 + dot));
      V.push([pts[i][0] + (a[0] + b[0]) * m * d, pts[i][1] + (a[1] + b[1]) * m * d]);
    }
    const B = viewBox();
    for (let i = 0; i < n; i++) {
      if (filt && !filt(N[i])) continue;
      const a = V[i],
        b = V[(i + 1) % n],
        c = clipSeg(a[0], a[1], b[0], b[1], B);
      if (c) pxLine(Math.floor(c[0]), Math.floor(c[1]), Math.floor(c[2]), Math.floor(c[3]), 1);
    }
  }
  // a pixel oval (or the upper half of one), row by row
  function pxOval(cx, cy, rx, ry, half, cap) {
    rx = Math.max(0.5, rx);
    ry = Math.max(0.5, ry);
    const n = Math.max(1, Math.round(2 * ry)),
      top = Math.round(cy - ry),
      X = Math.round(cx);
    for (let i = 0; i < n; i++) {
      const yc = -ry + ((i + 0.5) * 2 * ry) / n;
      if (half && yc > 0) break;
      const hw = Math.max(1, Math.round(rx * Math.sqrt(Math.max(0, 1 - (yc / ry) ** 2))));
      if (cap && i < cap[1]) {
        const keep = ctx.fillStyle;
        ctx.fillStyle = cap[0];
        FR(X - hw, top + i, hw * 2, 1);
        ctx.fillStyle = keep;
      } else FR(X - hw, top + i, hw * 2, 1);
    }
  }
  function pxArcStroke(cx, cy, r, a0, a1, w) {
    const seen = new Set(),
      step = 0.5 / Math.max(1, r);
    let span = a1 - a0;
    if (span <= 0) span += Math.PI * 2;
    for (let t = 0; t <= span + 1e-6; t += step) {
      const a = a0 + t,
        x = Math.floor(cx + Math.cos(a) * r),
        y = Math.floor(cy + Math.sin(a) * r),
        k = x * 65536 + y;
      if (seen.has(k)) continue;
      seen.add(k);
      FR(x - (w >> 1), y - (w >> 1), w, w);
    }
  }

  // ------------------------------------------------------------------ the path recorder (this draft only)
  // The game draws with the 2D context's path calls. With the flag on, the draft keeps a copy of the current path so a
  // stroke or a small fill can be set on whole pixels instead. While a building is drawn, its corners are rounded to
  // whole pixels first, so the fills meet the ink without a soft edge.
  let INB = null, // the building being drawn
    LASTINK = -1;
  const P = { segs: [], cur: null, shapes: [], curve: false, id: 0 };
  const raw = {},
    W = {}; // the wrappers; they sit on ctx only while the town is drawn (MODES.walk.draw), never in rooms, battles or menus
  const KEYS = ['beginPath', 'moveTo', 'lineTo', 'closePath', 'arc', 'ellipse', 'rect', 'quadraticCurveTo', 'bezierCurveTo', 'arcTo', 'fill', 'stroke', 'fillRect'];
  for (const k of KEYS) raw[k] = CanvasRenderingContext2D.prototype[k].bind(ctx);
  W.beginPath = function () {
    P.segs = [];
    P.cur = null;
    P.shapes = [];
    P.curve = false;
    P.other = false;
    P.id++;
    raw.beginPath();
  };
  W.moveTo = function (x, y) {
    if (INB) {
      x = Math.round(x);
      y = Math.round(y);
    }
    P.cur = { pts: [[x, y]], closed: false };
    P.segs.push(P.cur);
    raw.moveTo(x, y);
  };
  W.lineTo = function (x, y) {
    if (INB) {
      x = Math.round(x);
      y = Math.round(y);
    }
    if (!P.cur) {
      P.cur = { pts: [], closed: false };
      P.segs.push(P.cur);
    }
    P.cur.pts.push([x, y]);
    raw.lineTo(x, y);
  };
  W.closePath = function () {
    if (P.cur) P.cur.closed = true;
    P.cur = null;
    raw.closePath();
  };
  W.arc = function (x, y, r, a0, a1, ccw) {
    P.shapes.push({ x, y, rx: r, ry: r, rot: 0, a0, a1, ccw: !!ccw });
    P.curve = true;
    raw.arc(x, y, r, a0, a1, ccw);
  };
  W.ellipse = function (x, y, rx, ry, rot, a0, a1, ccw) {
    P.shapes.push({ x, y, rx, ry, rot, a0, a1, ccw: !!ccw });
    P.curve = true;
    raw.ellipse(x, y, rx, ry, rot, a0, a1, ccw);
  };
  for (const k of ['rect', 'quadraticCurveTo', 'bezierCurveTo', 'arcTo'])
    W[k] = function (...a) {
      P.curve = true;
      P.other = true;
      raw[k](...a);
    };
  const RGBA = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/;
  const fullTurn = e => !e.rot && Math.abs(e.a1 - e.a0) >= 6.2;
  const upperHalf = e =>
    !e.rot && !e.ccw && Math.abs(e.a0 - Math.PI) < 0.01 && (Math.abs(e.a1) < 0.01 || Math.abs(e.a1 - 2 * Math.PI) < 0.01);
  W.fill = function (...a) {
    if (!a.length && !P.other && P.segs.length === 0 && P.shapes.length === 1) {
      const e = P.shapes[0],
        fs = ctx.fillStyle;
      if (typeof fs === 'string' && fullTurn(e)) {
        const m = RGBA.exec(fs);
        // a ground shadow: a dark, see-through oval (townsfolk, birds, animals, trees, boulders ...)
        if (m && +m[4] < 0.45 && +m[1] < 60 && +m[2] < 60 && +m[3] < 60 && e.ry <= Math.max(6, e.rx * 0.6)) {
          const bareTree = +m[4] < 0.12; // bare branches: only the trunk's own small shadow
          ctx.fillStyle = SHADOW;
          const rx = bareTree ? Math.max(3, e.rx * 0.2) : e.rx;
          pxOval(e.x, e.y, rx, bareTree ? Math.max(1, Math.min(rx * 0.5, e.ry * 0.6)) : e.ry); // flat, never a hole

          return;
        }
        if (INB) return pxOval(e.x, e.y, e.rx + 0.5, e.ry + 0.5);
      }
      if (INB && typeof fs === 'string' && upperHalf(e) && Math.abs(e.rx - e.ry) < 0.01)
        return pxOval(e.x, e.y, e.rx, e.ry, true, SNOWY && isAwning(fs) ? ['#eef3f8', 2] : null); // awning scallops: snow on their tops
    }
    const r = raw.fill(...a);
    // a wall awning (the sloped strip over a storefront window): snow along its top edge
    if (SNOWY && INB && !a.length && !P.curve && P.segs.length === 1 && P.segs[0].pts.length >= 3 && isAwning(ctx.fillStyle)) {
      const pts = P.segs[0].pts,
        y0 = Math.min(...pts.map(p => p[1])),
        top = pts.filter(p => p[1] === y0).map(p => p[0]),
        x0 = Math.min(...top),
        x1 = Math.max(...top),
        keep = ctx.fillStyle;
      if (x1 - x0 > 2) {
        ctx.fillStyle = '#eef3f8';
        FR(x0, y0, x1 - x0, 2);
        ctx.fillStyle = '#b8c8d8';
        for (let x = x0 + 1; x < x1 - 1; x += 3) FR(x, y0 + 2, 1 + (hash(x, y0) & 1), 1);
        ctx.fillStyle = keep;
      }
    }
    return r;
  };
  function isAwning(fs) {
    const s = INB && bstyle(INB);
    return !!(s && s.awning && typeof fs === 'string' && fs === String(s.awning).toLowerCase());
  }
  // the old 3 px soft band at the foot of each wall (buildings.js): the 1 px ink foot line replaces it
  W.fillRect = function (x, y, w, h) {
    if (INB && h === 3 && ctx.fillStyle === 'rgba(0, 0, 0, 0.45)') return;
    return raw.fillRect(x, y, w, h);
  };
  extendMethod(MODES.walk, 'draw', function (next, ...a) {
    for (const k of KEYS) ctx[k] = W[k];
    try {
      return next.apply(this, a);
    } finally {
      for (const k of KEYS) delete ctx[k]; // back to the browser's own methods
    }
  });
  W.stroke = function (...a) {
    if (!INB || a.length || P.other) return raw.stroke(...a);
    const ss = ctx.strokeStyle,
      lw = ctx.lineWidth;
    if (P.curve) {
      if (P.segs.length <= 1 && P.shapes.length === 1 && !P.shapes[0].rot && P.shapes[0].rx === P.shapes[0].ry) {
        const e = P.shapes[0];
        ctx.fillStyle = ss;
        return pxArcStroke(e.x, e.y, e.rx, e.a0, e.a1, Math.max(1, Math.min(3, Math.round(lw))));
      }
      return raw.stroke(...a);
    }
    const keep = ctx.fillStyle;
    if (ss === OLDINK) {
      // the building ink: one pixel, everywhere
      ctx.fillStyle = INK;
      for (const s of P.segs) {
        if (s.closed && s.pts.length >= 3) pxRing(s.pts, 0);
        else if (s.pts.length >= 2) pxPolyline(s.pts, s.closed, 1);
      }
      LASTINK = P.id;
    } else if (LASTINK === P.id) {
      // the roof's own light ring just inside the ink (a parapet's cap is two pixels, then its shadow on the roof)
      const n = Math.max(1, Math.min(2, Math.round(lw)));
      ctx.fillStyle = ss;
      for (const s of P.segs) if (s.closed && s.pts.length >= 3) for (let k = 1; k <= n; k++) pxRing(s.pts, k);
      if (n >= 2 && INB.style && INB.style.roofCol) {
        ctx.fillStyle = shade(INB.style.roofCol, -0.3);
        for (const s of P.segs)
          if (s.closed && s.pts.length >= 3) pxRing(s.pts, n + 1, N => N[1] > 0.6 || N[0] > 0.6);
      }
    } else {
      // ridge caps, gambrel breaks, trims: whole-pixel lines, one or two pixels wide
      ctx.fillStyle = ss;
      const w = lw >= 2.5 ? 2 : 1;
      for (const s of P.segs) if (s.pts.length >= 2) pxPolyline(s.pts, s.closed, w);
    }
    ctx.fillStyle = keep;
  };

  // ------------------------------------------------------------------ the buildings
  let DOORB = null;
  const doorB = () =>
    DOORB !== null ? DOORB : (DOORB = (typeof BLD !== 'undefined' && BLD.find(b => b && b.addr === D.door.addr)) || false);
  extend('F', function (next, c, x, y, w, h) {
    return next(INB && c === OLDINK ? INK : c, x, y, w, h);
  });
  extend('drawBuilding', function (next, b) {
    const db = doorB();
    if (db && b === db) {
      next(b); // the one roof nobody re-inked: the old soft heavy line, as it was
      return drawTail(b);
    }
    INB = b;
    LASTINK = -1;
    try {
      next(b);
      afterBuilding(b);
    } finally {
      INB = null;
    }
  });
  function inPoly(P, x, y) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++)
      if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
    return c;
  }
  function afterBuilding(b) {
    const s = bstyle(b),
      h = s.h,
      L = b.poly.map(p => [Math.round(p[0] * T), Math.round(p[1] * T)]);
    let A = 0;
    for (let i = 0; i < L.length; i++) {
      const p = L[i],
        q = L[(i + 1) % L.length];
      A += p[0] * q[1] - q[0] * p[1];
    }
    const ccw = A > 0;
    const keep = ctx.fillStyle;
    ctx.fillStyle = INK;
    // the foot of every wall we can see: one pixel of ink
    for (let i = 0; i < L.length; i++) {
      const a = L[i],
        q = L[(i + 1) % L.length],
        ex = q[0] - a[0],
        ey = q[1] - a[1],
        len = Math.hypot(ex, ey);
      if (len < 1) continue;
      const ny = (ccw ? -ex : ex) / len;
      if (ny > 0.05) {
        const c = clipSeg(a[0], a[1] - 1, q[0], q[1] - 1, viewBox());
        if (c) pxLine(Math.floor(c[0]), Math.floor(c[1]), Math.floor(c[2]), Math.floor(c[3]), 1);
      }
    }
    if (SNOWY) {
      const RP = L.map(p => [p[0], p[1] - h]);
      // icicles under the eaves of pitched roofs: 1 px wide, ice-white, pale blue, blue-grey at the tip
      if (s.roof && s.roof !== 'flat') {
        for (let i = 0; i < RP.length; i++) {
          const a = RP[i],
            q = RP[(i + 1) % RP.length],
            ex = q[0] - a[0],
            ey = q[1] - a[1],
            len = Math.hypot(ex, ey);
          if (len < 8 || Math.abs(ey) > len * 0.2) continue;
          const ny = (ccw ? -ex : ex) / len;
          if (ny < 0.7) continue; // only the eave that faces us
          const x0 = Math.min(a[0], q[0]) + 3,
            x1 = Math.max(a[0], q[0]) - 3;
          for (let x = x0; x < x1; x++) {
            const hq = hash(x * 7 + b.id, 31) % 11;
            if (hq > 3) continue;
            const y = Math.round(a[1] + ((x - a[0]) / (ex || 1)) * ey),
              n = 1 + (hash(x, b.id) % 4);
            ctx.fillStyle = '#f2f6fa';
            FR(x, y, 1, 1);
            if (n > 1) {
              ctx.fillStyle = '#c4d6e6';
              FR(x, y + 1, 1, n - 1);
            }
            ctx.fillStyle = '#8aa2b8';
            FR(x, y + n, 1, 1);
          }
        }
      }
    }
    // vapour from about two in three flat-roof heating units on a snow day: small 3-tone pixel puffs with 1 px ink
    if (SNOWY && s.roof === 'flat') {
      const RPf = b.poly.map(p => [p[0] * T, p[1] * T - h]),
        xs = RPf.map(p => p[0]),
        ys = RPf.map(p => p[1]),
        bx0 = Math.min(...xs),
        by0 = Math.min(...ys),
        bw = Math.max(...xs) - bx0,
        bh = Math.max(...ys) - by0,
        units = Math.min(6, Math.floor(b.area / 160)),
        uw = Math.max(6, 2 * PM),
        now = performance.now() / 1000;
      for (let i = 0; i < units; i++) {
        if (hash(b.id, i + 77) % 3 === 0) continue;
        const q = hash(b.id, i + 9),
          ux = bx0 + 12 + (q % Math.max(1, bw - 56)),
          uy = by0 + 12 + ((q >> 7) % Math.max(1, bh - 40)),
          fx = Math.round(ux + uw / 2),
          fy = Math.round(uy);
        // the game clips its units to the roof outline; a unit outside the outline isn't drawn, so it doesn't breathe
        if (!inPoly(RPf, ux, uy) || !inPoly(RPf, ux + uw, uy + Math.max(5, 1.4 * PM)) || !inPoly(RPf, fx, fy - 1)) continue;
        for (let k = 0; k < 2; k++) {
          const t = (now * 0.45 + (q % 100) / 100 + k * 0.5) % 1,
            r = t < 0.7 ? 1.5 + t * 2.5 : 3.2 - (t - 0.7) * 5,
            px = fx + Math.round(t * 5),
            py = fy - 2 - Math.round(t * 10);
          if (r < 1) continue;
          ctx.fillStyle = INK;
          pxOval(px, py, r + 1, r + 1);
          ctx.fillStyle = '#c4ced8';
          pxOval(px, py, r, r);
          ctx.fillStyle = '#e6ecf2';
          pxOval(px - 0.5, py - 0.5, Math.max(0.5, r - 1), Math.max(0.5, r - 1));
          if (r >= 2) {
            ctx.fillStyle = '#ffffff';
            FR(Math.round(px - r * 0.5), Math.round(py - r * 0.5), 1, 1);
          }
        }
      }
    }
    ctx.fillStyle = keep;
  }

  // ------------------------------------------------------------------ the door: the line that kept going (smooth, on purpose)
  function drawTail(b) {
    const h = bstyle(b).h,
      RP = b.poly.map(p => [p[0] * T, p[1] * T - h]);
    let c = RP[0];
    for (const p of RP) if (p[0] - p[1] > c[0] - c[1]) c = p; // the corner toward the bank (north-east)
    const k = Math.max(0, Math.min(1.6, +D.door.tail || 0)),
      x0 = c[0] - 3,
      y0 = c[1] + 3;
    ctx.save();
    ctx.strokeStyle = OLDINK;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    // a looped hand (a stretched cycloid): it writes westward over the roof snow
    const T1 = 4 + k * 22;
    let px = x0,
      py = y0;
    for (let t = 0; t <= T1; t += 0.12) {
      const sx = x0 - (2.1 * t - 4.6 * Math.sin(t)),
        sy = y0 + 9 - 5.2 * Math.cos(t) - 3.6 + Math.sin(t * 0.21) * 3;
      ctx.lineTo(sx, sy);
      px = sx;
      py = sy;
    }
    ctx.stroke();
    ctx.fillStyle = OLDINK;
    ctx.beginPath();
    ctx.ellipse(px - 1.5, py + 0.5, 2.1, 1.5, -0.4, 0, 6.29);
    ctx.globalAlpha *= 0.9;
    raw.fill(); // the blot where the pen rested (kept soft: this is the one thing in town not set on the grid)
    if (D.door.text) {
      ctx.globalAlpha = 0.8;
      ctx.font = 'italic 9px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(String(D.door.text).slice(0, 40), x0 - 6, y0 + 30);
    }
    ctx.restore();
  }
  const ask2 = (prompt, opts) => ask(prompt, opts.map(([t, f]) => ({ t, f })));
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);
  function doorLook(goIn) {
    for (const f of D.door.hooks) {
      try {
        const r = f(st, 'look');
        if (r) return say2(r);
      } catch (e) {}
    }
    const first = !st.seen;
    st.seen = 1;
    save();
    const intro = first
      ? [
          '(Stand-in.) Every roof on Fifth has its edge drawn the same way: one clean dark line, set down pixel by pixel.',
          "Not this one. 737's edge is heavy and soft, like ink that soaked into the paper.",
          "At the corner the line doesn't stop. It lifts off the parapet and runs out across the snow in loops, the way a pen keeps going after the sentence is over.",
        ]
      : st.read
        ? ['(Stand-in.) The soft line is still there, shorter now, curled up near the corner.']
        : ['(Stand-in.) The soft line is still running out over the snow on the roof.'];
    say2(intro, () =>
      ask2('(Stand-in.) What do you do?', [
        ["Read the block's own record", recordLook],
        ['What is it, though?', readings],
        ['Go inside', () => {
          DLG = null;
          goIn();
        }],
        ['Leave it', () => (DLG = null)],
      ])
    );
  }
  function recordLook() {
    const wasRead = st.read;
    st.read = 1;
    save();
    D.door.tail = Math.min(D.door.tail, 0.45);
    say2(
      [
        "(Stand-in. From the town's fire-insurance map tables and the Antigo Daily Journal.)",
        "737 Fifth: a hardware store on the 1889 map and in 1904. Gents' furnishings in 1909. A confectionery in 1919. All brick, two stories.",
        "Up at the Clermont corner the Odd Fellows had their hall upstairs. From 1916 to 1918 a congregation held its Sunday services in that hall (Journal, Sept. 30, 1916).",
        'In 1996 a pharmacy was here, so the corner still kept a drugstore (Journal, Nov. 4, 1996).',
        wasRead
          ? 'The line stays where it was: curled up by the corner.'
          : 'When you look up again, the loops have pulled back toward the corner. Not gone. Shorter, as if they were waiting to see whether anyone here knew what the building had been.',
      ],
      () => (DLG = null)
    );
  }
  function readings() {
    ask2('(Stand-in.) What is it?', [
      [
        'A slip of the pen. Nothing more.',
        () => say2(['Maybe. Most things are what they look like. Whatever it is, the walk still needs shoveling, and that much is yours to do.']),
      ],
      [
        "Somebody's hand is in it.",
        () => say2(['Maybe. The old word for it is discernment: test a sign before you trust it, and look at what it bears.']),
      ],
      [
        'Everything here is drawn. This is just drawn differently.',
        () => say2(["Maybe. Then the question is who's holding the pen, and whether you would know."]),
      ],
    ]);
  }
  extend('lookAt', function (next, x, y) {
    const db = doorB();
    if (db && typeof bldgAtM === 'function' && bldgAtM(x, y) === db && !(x === G.x && y === G.y)) {
      // after the first look the shop's own entrance (the door cell) goes straight inside; the cells beside it keep the look
      const entrance = db.door && Math.abs(x + 0.5 - doorM(db)[0]) < 0.6;
      if (st.seen && entrance) return next(x, y);
      return doorLook(() => next(x, y));
    }
    return next(x, y);
  });

  // ------------------------------------------------------------------ the trees (snow season): pixel art, same seed, same size
  const BAREPH = typeof PH !== 'undefined' && /^(bare|snow|spring)$/.test(PH);
  if (BAREPH && typeof treeImgSized === 'function') {
    const prev = treeImgSized,
      CACHE = {};
    const BARK = ['#7a6048', '#54402e', '#3a2a1e'],
      TWIG = '#4a3a2c',
      SNOWC = ['#f2f6fa', '#c8d6e4', '#9cb0c4'],
      PINE = ['#3a7442', '#245030', '#163420'];
    const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    const paint = (W, H, colAt) => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = c.getContext('2d'),
        im = g.createImageData(W, H),
        d = im.data,
        memo = {};
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const col = colAt(x, y);
          if (!col) continue;
          const v = memo[col] || (memo[col] = hex(col)),
            o = (y * W + x) * 4;
          d[o] = v[0];
          d[o + 1] = v[1];
          d[o + 2] = v[2];
          d[o + 3] = 255;
        }
      g.putImageData(im, 0, 0);
      // copy onto a fresh canvas that is only ever drawn from, so the browser keeps it on the GPU
      const c2 = document.createElement('canvas');
      c2.width = W;
      c2.height = H;
      c2.getContext('2d').drawImage(c, 0, 0);
      return c2;
    };
    function bareTree(v, rm, hm) {
      const rb = Math.max(1.5, Math.round(rm * 2) / 2),
        hb = Math.max(4, Math.round(Math.min(hm, 30) / 2) * 2),
        r = Math.round(rb * PM * 0.92),
        trunk = Math.max(PM * 1.2, (hb - 2 * rb) * PM * 0.75),
        W = r * 2 + 8,
        H = Math.round(r * 2 + trunk + 6),
        cx = Math.floor(W / 2),
        cy = r + 4;
      const M = new Uint8Array(W * H); // 1 twig, 2 limb, 3 trunk
      const put = (x, y, k) => {
        if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return;
        const i = y * W + x;
        if (M[i] < k) M[i] = k;
      };
      const tw = Math.max(3, Math.round(r * 0.13));
      const ty0 = Math.round(cy + r * 0.3);
      for (let y = ty0; y < H - 2; y++) for (let x = cx - (tw >> 1); x < cx - (tw >> 1) + tw; x++) put(x, y, 3);
      const seg = (x0, y0, x1, y1, w, k) => {
        const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
        for (let i = 0; i <= n; i++) {
          const x = Math.round(x0 + ((x1 - x0) * i) / n),
            y = Math.round(y0 + ((y1 - y0) * i) / n);
          for (let a = 0; a < w; a++) for (let b2 = 0; b2 < w; b2++) put(x - (w >> 1) + a, y - (w >> 1) + b2, k);
        }
      };
      const br = (x, y, a, len, w, depth) => {
        const x2 = x + Math.cos(a) * len,
          y2 = y + Math.sin(a) * len,
          wi = Math.max(1, Math.round(w));
        seg(x, y, x2, y2, wi, wi >= 2 ? 2 : 1);
        if (depth > 0) {
          const q = hash(Math.round(x2 * 7 + v), Math.round(y2 * 3 + rb));
          br(x2, y2, a - 0.45 - (q % 20) / 100, len * 0.68, w * 0.62, depth - 1);
          br(x2, y2, a + 0.42 + (q % 17) / 100, len * 0.66, w * 0.6, depth - 1);
        }
      };
      br(cx, ty0 + 2, -Math.PI / 2, cy + r * 0.35 - ty0 - 2 + r * 0.55, tw, 0); // the trunk runs on up as the main stem
      br(cx, cy + r * 0.35, -Math.PI / 2, r * 0.55, Math.max(2, tw * 0.8), 5);
      const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : M[y * W + x]);
      return paint(W, H, (x, y) => {
        const m = at(x, y);
        if (!m) return at(x - 1, y) >= 2 || at(x + 1, y) >= 2 || at(x, y - 1) >= 2 || at(x, y + 1) >= 2 ? INK : null;
        if (m === 1) return TWIG;
        if (SNOWY && at(x, y - 1) < 2 && m === 2) return SNOWC[hash(x, y + v) % 5 ? 0 : 1]; // snow lies on the top of each limb
        if (at(x - 1, y) < 2) return BARK[0]; // lit from the upper left
        if (at(x + 1, y) < 2) return BARK[2];
        return BARK[1];
      });
    }
    function pine(v, rm, hm) {
      const rb = Math.max(1.5, Math.round(rm * 2) / 2),
        hb = Math.max(4, Math.round(Math.min(hm, 30) / 2) * 2),
        w = Math.round(Math.max(1.6, rb) * 2 * PM * 0.9),
        h = Math.round(Math.max(hb * 0.85, rb * 2.4) * PM * 0.8),
        W = w + 6,
        H = h + 14,
        cx = W / 2;
      const C = new Array(W * H).fill(null);
      const set = (x, y, c) => {
        if (x >= 0 && y >= 0 && x < W && y < H) C[y * W + x] = c;
      };
      // trunk with ink
      const tx = Math.round(cx) - 3;
      for (let y = h - 6; y < h + 8; y++)
        for (let x = tx - 1; x <= tx + 6; x++)
          set(x, y, x === tx - 1 || x === tx + 6 || y === h + 7 ? INK : x < tx + 2 ? BARK[0] : x < tx + 4 ? BARK[1] : BARK[2]);
      const tiers = Math.max(3, Math.min(7, Math.round(hb / 4)));
      for (let t = 0; t < tiers; t++) {
        const y0 = Math.round(4 + t * (h / (tiers + 1))),
          y1 = Math.round(y0 + h / 2.4),
          hw = (w / 2) * (0.35 + (t * 0.65) / (tiers - 1));
        for (let y = y0; y <= y1; y++) {
          const f = (y - y0) / Math.max(1, y1 - y0),
            half = Math.max(0, Math.round(hw * f + 1)),
            xl = Math.round(cx - half),
            xr = Math.round(cx + half) - 1;
          for (let x = xl; x <= xr; x++) {
            let c;
            if (x === xl || x === xr || y === y1 || y === y0) c = INK;
            else {
              const u = (x - xl) / Math.max(1, xr - xl);
              c = u < 0.38 ? PINE[0] : u < 0.78 ? PINE[1] : PINE[2];
              if (y === y1 - 1) c = PINE[2]; // the shade under the lip
              if (SNOWY) {
                const lump = hash(y * 3 + t, v + 11) % 5; // snow on the slopes lies in clumps, not as a second outline
                if ((x === xl + 1 || (x === xl + 2 && y > y0 + 2)) && lump) c = SNOWC[0];
                else if (x === xl + 3 && lump === 1 && y > y0 + 4) c = SNOWC[1];
                else if (x === xr - 1 && lump > 2) c = SNOWC[1];
                else if (y === y1 - 2 || y === y1 - 3) c = (x + t) % 4 === 0 ? SNOWC[1] : SNOWC[0];
                else if (y === y1 - 4 && hash(x, t + v) % 3 === 0) c = SNOWC[0];
                else if (hash(x * 5 + v, y * 3 + t) % 41 === 0) c = SNOWC[0];
              }
            }
            set(x, y, c);
          }
        }
      }
      return paint(W, H, (x, y) => C[y * W + x]);
    }
    treeImgSized = function (ev, v, rm, hm) {
      const rb = Math.max(1.5, Math.round(rm * 2) / 2),
        hb = Math.max(4, Math.round(Math.min(hm, 30) / 2) * 2),
        key = (ev ? 'E' : 'D') + v + '_' + rb + '_' + hb;
      return CACHE[key] || (CACHE[key] = ev ? pine(v, rm, hm) : bareTree(v, rm, hm));
    };
    treeImgSized.summer = prev.summer;
  }
})();
