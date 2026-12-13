'use strict';
// =====================================================================
//  DRAFT r2-story-shadow · "Ten Thousand Strong" · Story Weaver Shadow (game bots, round 2, Stories, Dec 13, 2026)
//  Assignment: "The Ghostwriter's first flyers" (working title; the servant never appears). Drift stage 2, the uncanny.
//
//  WHAT IT IS: a free-paper box nobody delivered stands at the curb of Fifth Avenue's 700 block, in front of an alley gap, full to the lid with one
//  flyer. Its headline: TEN THOUSAND STRONG! It says Antigo reached ten thousand people in 1950, the biggest it ever got.
//  Copies are taped round the lamp posts, lie on the sidewalk, blow west past the Fig Tree's door. Three neighbors stand on
//  the sidewalk with a flyer stuck over their faces, and they (and some passers-by) talk only in its headline. One of them is
//  counting toward ten thousand and stops at 9,999, looking at you. The small print at the bottom knows your name.
//  THE UNDO: the kid fixes the number on the flyer with a pencil: five number wheels, typed in by hand, no list to pick
//  from. Only the true count works, and the game never shows it near the box. It is in the town's own sources: the Antigo
//  Public Library's old newspapers (ask the librarian; the Journal of Aug. 24, 1951) and the almanac's PEOPLE OVER TIME
//  page (its leaf is at the old depot on Morse Street). Fix it and the flyers admit what the round number cost: to reach ten
//  thousand they invented ninety-eight people, and turned everyone real into "one of ten thousand". The shadow is filed,
//  not burned: the last sheet rewrites itself as the truth with the hope inside it ("1950: 9,902. We hoped for ten
//  thousand.") and goes up Clermont into the library's 1951 binder, where the librarian finds it later. Every other flyer
//  flies back into the box, the box fades, and the street is plain again for good (nothing is left glowing).
//
//  HOW TO REACH IT: load /unwritten/?draft=r2-story-shadow, NEW GAME, then either
//    EXPLORE TOWN: you start at the Fig Tree's door; flyers blow past it from the east. Walk RIGHT (east) across Clermont,
//      about 10 steps: a man with a flyer over his face, and beside him the purple box at the curb, in front of the alley
//      gap (no storefront behind it). Face it (from the street below or from either side) and press A.
//    THE STORY: leave your room; you come out on Fifth a block east of the store, facing west. Walk left: a woman with a
//      flyer, then the old man, the box and the counting man are on your way to the Fig Tree.
//  Then: the Antigo Public Library is up Clermont (617 Clermont, north of Fifth, door on its east side). Ask the librarian
//  about the old newspapers. Come back, face the box, FIX THE NUMBER.
//
//  ROUND-2 FIXES (after judging): the box moved to the curb in front of an alley gap so no business reads as its source;
//  the librarian's search lists five true topics, only one with the count; a wrong number is happily printed as a fresh
//  flyer that blows down Fifth (Story Weaver Light's idea, folded in), while near misses keep their own answers.
//  DAIMON, THE HINGE (hinted, never stated): the flyer offers a ready-made self ("one of ten thousand"), its small print
//  addresses the player by name and says there is always room for one more, and under the last flyer, on the bare floor of
//  the box, someone has written, erased and rewritten "Whatever you need it to say." (Daimon is the book that only says
//  yes.) The worn-down pencil stub beside it is the servants' tell from villains.md ("they pay a cost").
//
//  RULES KEPT: draft state lives only in localStorage key 'unwritten-draft-r2-story-shadow' (try/catch), tied to the save's
//  own G.started so a NEW GAME starts fresh; nothing is written to G or its keys. No real clock drives it. No servant
//  appears or is named. The papered neighbors are invented, generic, and freed, never fought. No business is touched: the
//  flyers go on lamp posts, the sidewalk and the street, never on a shop window. Every line below is a STAND-IN for Christian.
//  No new image files: the box, the flyers and the faces' paper are canvas-drawn in the house palette with the #1a1410
//  outline and no readable text in the art (the only words are UI text in the close-up).
//
//  FACTS (all from the project docs):
//   - Antigo's census counts: 9,902 in 1950, the city's peak; 8,100 in 2020. (claude/fifth-avenue-history.md, "Peak and
//     plateau", U.S. Census; the same figures are on the game's almanac page PEOPLE OVER TIME, js/core/almanac.js.)
//   - "The official 1950 count, released August 24, 1951, was 98 short of the 10,000 the town had hoped to reach"
//     (ADJ, Aug. 24, 1951, p. 1; claude/fifth-avenue-history.md). The stand-in paraphrases it; nothing is quoted.
//     Computed, not in the docs: Aug. 24, 1951 was a Friday.
//   - The Antigo Public Library keeps Antigo's own papers, 1882-2024, searchable (antigopl.historyarchives.online;
//     claude/fifth-avenue-history.md, sources), at 617 Clermont (ADJ, Nov. 17, 2014, p. 2). So the in-game source is a
//     real one a player can visit.
//   - INFERRED / INVENTED: the flyer, its headline, the box, the 98 "made-up people" and everyone's lines. That some people
//     in 1951 spoke of "coming up short" is invented flavor around the documented 98.
//  OPEN FOR CHRISTIAN: every line; whether the flyers should spread to other blocks later (stage 3); whether the library
//  sheet should feed the pattern codex; whether the hope-line belongs on the real Historical Society walking map.
//  ART WAITING (ChatGPT unavailable this round), one prompt:
//   "Pixel art sprite, 1994 Super Nintendo JRPG in Final Fantasy VI style, single object on flat magenta (#ff00ff)
//    background, 32x48 pixels, crisp 1-pixel dark outline #1a1410, no anti-aliasing, flat 3-tone shading, palette limited
//    to: fig purple #5b2a4a #7a3c62 #3e1c32, paper cream #f4eedc #d8ceb0, chili red #a8281f, lamp gold #e8b23a, steel
//    #4a4a52 #2a2a30. A small curbside free-newspaper vending box on four short legs, seen from the front and slightly above,
//    door window showing a thick stack of paper, the lid propped open by an overflowing fan of loose sheets, one sheet
//    lifting in a breeze. Sheets show only a red bar and grey squiggle lines, absolutely no letters, numbers, logos, words
//    or brand marks anywhere. Feet on one baseline at the bottom row. No shadow, no text, no watermark."
// =====================================================================
const DRAFT_SHADOW = (() => {
  const KEY = 'unwritten-draft-r2-story-shadow';
  const BOX = [761, 956]; // the box's walking cell: the curb, in front of the alley gap between two buildings (no storefront, no door)
  const AREA = [740, 948, 796, 968]; // where the flyers are and where passers-by catch the headline (x0 y0 x1 y1)
  const LIB = [753, 936]; // where the last sheet heads: up Clermont toward 617 Clermont
  const TRUE = 9902;
  const K = '#1a1410'; // the house outline
  const PAPER = '#f4eedc',
    PAPER2 = '#d8ceb0',
    RED = '#a8281f',
    INK = '#6a5a4a';
  // ---------- saved state (only this key; never G) ----------
  const S = {
    game: null, // G.started of the save this belongs to
    seen: 0, // read the flyer at the box
    read: 0, // read the 1951 Journal at the library
    tries: 0, // wrong numbers written
    solved: 0,
    talks: {},
  };
  function load() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && typeof o === 'object') Object.assign(S, o);
    } catch (e) {}
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }
  load();
  // the draft follows the save it was played in: a NEW GAME (a new G.started) starts it over
  function sync() {
    if (typeof G === 'undefined' || !G) return false;
    const id = G.started || 0;
    if (S.game !== id) {
      S.game = id;
      S.seen = S.read = S.tries = S.solved = 0;
      S.talks = {};
      V.left = V.flown = V.hold = 0;
      V.fade = 0;
      save();
    }
    return true;
  }
  // ---------- what's on screen this session (not saved) ----------
  const V = {
    drift: [], // loose sheets blowing west down Fifth
    anim: null, // the sheets flying home after the fix
    fly: null, // the last sheet, going up Clermont
    fade: 0, // the box fading out, frames left
    left: 0, // the freed neighbors have gone on their way
    rustled: false,
    flash: 0, // a flyer on the kid's face
    dial: null, // the pencil and the number wheels
    hold: 0, // the box stays while the flyers have their say
    flown: 0, // the fix is written and the sheets have started home
  };
  V.left = V.flown = S.solved ? 1 : 0; // after a reload a fixed street is just a street
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const standing = () => !S.solved || V.hold || V.fade > 0 || V.anim || V.fly;
  const boxThere = () => !S.solved || V.hold || V.fade > 0 || !!V.anim;
  const inArea = (x, y) => x >= AREA[0] && x < AREA[2] && y >= AREA[1] && y < AREA[3];
  const kidName = () => (G && G.kid && G.kid.name) || 'you';
  const snow = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';

  // ---------- the three papered neighbors (invented, generic) ----------
  const FOLK = [
    { id: 'sh_count', who: 'Man with a flyer', x: 760, y: 955, sheet: ['winter_m', 'townsman'], v: 1 },
    { id: 'sh_errand', who: 'Woman with a flyer', x: 770, y: 955, sheet: ['winter_w', 'townwoman'], v: 2 },
    { id: 'sh_elder', who: 'Old man with a flyer', x: 764, y: 955, sheet: ['winter_em', 'elder_m'], v: 0 },
  ];
  const folkHere = () => outside() && (!S.solved || !V.left);
  function folkAt(x, y) {
    if (!folkHere()) return null;
    return FOLK.find(f => f.x === x && f.y === y) || null;
  }
  // the flyers on the street: on lamp posts (from the town's own props), lying on the walk, in the street
  const GROUND = [
    [747.4, 955.82],
    [752.8, 955.78],
    [757.3, 955.8],
    [766.6, 955.72],
    [775.2, 955.86],
    [760.6, 958.4],
    [770.2, 959.1],
    [764.4, 961.7],
    [779.5, 961.75],
  ];
  let LAMPS = null;
  function lamps() {
    if (LAMPS) return LAMPS;
    LAMPS =
      typeof PROPS !== 'undefined'
        ? PROPS.filter(
            p => p.k === 'lamp' && p.x > AREA[0] + 4 && p.x < AREA[2] - 2 && p.y > 955 && p.y < 962.5
          )
            .filter(p => !FOLK.some(f => Math.abs(p.x - (f.x + 0.5)) < 1.1))
            .map(p => [p.x, p.y])
        : [];
    return LAMPS;
  }

  // ---------- sound: paper, from nowhere ----------
  function rustle(v) {
    if (typeof tone !== 'function') return;
    for (let i = 0; i < 7; i++)
      tone(1800 + ((i * 677) % 1600), 0.018, 'square', (v || 0.006) * (1 - i / 9), i * 0.035 + (i % 2) * 0.01);
  }
  function chord() {
    if (typeof tone !== 'function') return;
    // the papers settling: a soft falling figure that ends on a plain, resolved note
    [784, 659.3, 523.3, 392, 523.3].forEach((f, i) => tone(f, 0.7, 'triangle', 0.022, i * 0.22));
  }

  // ---------- drawing ----------
  const F = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  // one flyer, front on: cream paper, a red headline bar, grey squiggles (never letters)
  function sheet(x, y, w, h, lift) {
    x = Math.round(x);
    y = Math.round(y);
    F(K, x - 1, y - 1, w + 2, h + 2);
    F(PAPER, x, y, w, h);
    F(PAPER2, x, y + h - 1, w, 1);
    F(PAPER2, x + w - 1, y, 1, h);
    if (h >= 6) F(RED, x + 1, y + 1, w - 2, Math.max(1, Math.round(h / 5)));
    for (let r = y + 2 + Math.round(h / 5); r < y + h - 1; r += 2)
      for (let c = x + 1; c < x + w - 2; c += 3) if ((c * 7 + r * 3) % 5) F(INK, c, r, 2, 1);
    if (lift) {
      // a corner lifting in the wind
      F(K, x + w - 3, y - 2, 4, 3);
      F(PAPER2, x + w - 2, y - 1, 2, 2);
    }
  }
  // a tumbling sheet: four flat frames
  function tumble(x, y, ph) {
    const f = Math.floor(ph) % 4,
      w = [9, 7, 3, 7][f],
      h = [7, 8, 8, 6][f];
    sheet(x - w / 2, y - h / 2, w, h, false);
  }
  function drawBox(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    const a = V.fade > 0 ? V.fade / 90 : 1;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 11, 3, 0, 0, 6.29);
    ctx.fill();
    // four short legs
    for (const lx of [-8, -4, 3, 7]) F(K, x + lx, y - 6, 2, 6);
    // the body: fig purple, three flat tones, dark outline
    F(K, x - 10, y - 30, 21, 25);
    F('#5b2a4a', x - 9, y - 29, 19, 23);
    F('#7a3c62', x - 9, y - 29, 19, 2);
    F('#7a3c62', x - 9, y - 29, 2, 23);
    F('#3e1c32', x + 8, y - 27, 2, 21);
    F('#3e1c32', x - 9, y - 8, 19, 2);
    // the door window, full of paper
    F(K, x - 6, y - 25, 13, 12);
    F('#9ab4c4', x - 5, y - 24, 11, 10);
    const solvedEmpty = S.solved && V.flown && !V.anim;
    if (!solvedEmpty) {
      for (let i = 0; i < 4; i++) F(i % 2 ? PAPER2 : PAPER, x - 4, y - 21 + i * 2, 9, 2);
      F(RED, x - 4, y - 23, 9, 1);
    }
    F('#c8dce8', x - 5, y - 24, 2, 10); // glass glint
    F('#e8b23a', x + 5, y - 17, 2, 3); // the brass handle
    // the coin slot plate
    F(K, x - 4, y - 11, 9, 2);
    // the lid, propped open by the overflowing stack
    F(K, x - 11, y - 36, 23, 7);
    F('#7a3c62', x - 10, y - 35, 21, 5);
    F('#5b2a4a', x - 10, y - 31, 21, 1);
    if (!solvedEmpty) {
      // a fan of flyers spilling over the lid
      sheet(x - 9, y - 41, 9, 7, false);
      sheet(x - 1, y - 43, 10, 8, (frame >> 4) % 6 === 0);
      sheet(x + 5, y - 39, 7, 6, false);
    }
    ctx.restore();
  }
  // a papered neighbor: a townsfolk sheet, with the flyer stuck over the face
  function drawFolk(p) {
    const f = p.f,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 7, 2.5, 0, 0, 6.29);
    ctx.fill();
    const freed = S.solved && V.flown && !(V.anim && V.anim.t < FOLK.indexOf(f) * 8 + 2);
    const dir = freed ? f.dir || 'down' : 'down';
    const fr = typeof SPR !== 'undefined' && SPR.idleFrame ? SPR.idleFrame(frame, f.x * 7) : 0;
    let drew = false;
    if (typeof TFS !== 'undefined' && TFS.length && typeof tfsDraw === 'function') {
      const id = snow() ? f.sheet[0] : f.sheet[1],
        d = TFS.find(q => q.id === id) || TFS.find(q => q.id === f.sheet[0]) || TFS.find(q => q.id === f.sheet[1]);
      if (d) {
        tfsDraw({ d, v: f.v }, x, y, dir, fr);
        drew = true;
      }
    }
    if (!drew && typeof SPR !== 'undefined' && SPR.norm)
      SPR.draw(
        SPR.norm({ age: f.id === 'sh_elder' ? 'elder' : 'adult', top: 'coat', c1: '#4a5a8a', c2: '#3a4a6a' }),
        'o',
        x,
        y,
        dir,
        fr
      );
    if (freed) return;
    // the flyer over the face: big, bright, unmistakable, breathing a little with the person under it
    const head = f.id === 'sh_elder' ? 34 : 36,
      bob = fr === 3 ? 1 : 0;
    sheet(x - 7, y - head - 2 + bob, 14, 16, (frame + f.x * 13) % 200 < 12);
  }
  function drawLampFlyer(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    // taped round the pole at shoulder height, one corner fluttering
    sheet(x - 4, y - 30, 9, 11, (frame + x) % 160 < 20);
    F('#c8c0a8', x - 5, y - 28, 1, 2); // tape
    F('#c8c0a8', x + 5, y - 28, 1, 2);
  }
  function drawGround(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    // lying flat: seen from above, a squashed sheet
    F(K, x - 5, y - 4, 11, 6);
    F(PAPER, x - 4, y - 3, 9, 4);
    F(RED, x - 4, y - 3, 9, 1);
    F(INK, x - 3, y - 1, 3, 1);
    F(INK, x + 1, y - 1, 3, 1);
    if ((frame + x) % 240 < 10) F(PAPER2, x + 4, y - 5, 2, 2); // a corner lifts
  }
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside() || !sync()) return v;
    if (S.solved && !standing() && !(folkHere() && !V.left)) return v;
    const vx0 = camX - 2,
      vx1 = camX + SW / T + 2,
      vy0 = camY - 1,
      vy1 = camY + SH / T + 3,
      on = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
    if (vx1 < AREA[0] - 30 || vx0 > AREA[2] + 30) return v;
    const add = [];
    if (boxThere() && on(BOX[0], BOX[1])) add.push({ k: 'shBox', x: BOX[0] + 0.5, y: BOX[1] + 0.55 });
    if (folkHere() && !V.left)
      for (const f of FOLK) if (on(f.x, f.y)) add.push({ k: 'shFolk', f, x: f.x + 0.5, y: f.y + 0.98 });
    if (!S.solved || !V.flown) {
      for (const [x, y] of lamps()) if (on(x, y)) add.push({ k: 'shLamp', x, y: y + 0.01 });
      for (const [x, y] of GROUND) if (on(x, y)) add.push({ k: 'shGround', x, y });
      for (const d of V.drift) if (on(d.x, d.y)) add.push({ k: 'shDrift', x: d.x, y: d.y, d });
    }
    if (V.anim)
      for (const s of V.anim.items) {
        const q = animPos(s, V.anim.t);
        if (q) add.push({ k: 'shDrift', x: q[0], y: q[1], d: { ph: V.anim.t / 5 + s.i, h: q[2] } });
      }
    if (V.fly) add.push({ k: 'shFly', x: V.fly.x, y: V.fly.y + 2, d: V.fly });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    switch (p.k) {
      case 'shBox':
        return drawBox(p);
      case 'shFolk':
        return drawFolk(p);
      case 'shLamp':
        return drawLampFlyer(p);
      case 'shGround':
        return drawGround(p);
      case 'shDrift':
        return tumble(p.x * T, p.y * T - (p.d.h || 10), p.d.ph);
      case 'shFly': {
        // the last sheet, folded small, going up Clermont
        const x = Math.round(p.x * T),
          y = Math.round(p.d.y * T) - 14;
        F(K, x - 4, y - 3, 8, 6);
        F(PAPER, x - 3, y - 2, 6, 4);
        F(PAPER2, x - 3, y, 6, 1);
        return;
      }
    }
    return next(p);
  });
  // at night the paper is whiter than it should be (stage 2: the uncanny). Never after the fix.
  extend('drawNight', function (next, ...a) {
    const r = next(...a);
    if (!outside() || S.solved || typeof SKY === 'undefined' || !(SKY.d > 0.2)) return r;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sc = ctx.canvas.width / SW;
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.2) / 0.4) * 0.5;
    const glow = (x, y, rr) => {
      const sx = (x - camX) * T,
        sy = (y - camY) * T;
      if (sx < -40 || sx > SW + 40 || sy < -40 || sy > SH + 40) return;
      ctx.drawImage(glowImg(rr, 'rgba(240,232,200,A)'), sx - rr, sy - rr);
    };
    if (typeof glowImg === 'function') {
      glow(BOX[0] + 0.5, BOX[1] - 0.1, 26);
      for (const f of FOLK) glow(f.x + 0.5, f.y - 0.2, 14);
      for (const [x, y] of lamps()) glow(x, y - 0.8, 10);
    }
    ctx.restore();
    return r;
  });

  // ---------- solid: the box at the curb, the papered neighbors on the sidewalk, never in front of a door ----------
  extend('solidM', function (next, mx, my) {
    if (typeof G !== 'undefined' && G && !G.inside) {
      if (boxThere() && mx === BOX[0] && my === BOX[1]) return true;
      if (folkAt(mx, my)) return true;
    }
    return next(mx, my);
  });
  extend('npcAt', function (next, x, y) {
    return next(x, y) || folkAt(x, y);
  });

  // ---------- the walk: rustles, drifting sheets, the waking ----------
  function animPos(s, t) {
    const u = (t - s.delay) / s.dur;
    if (u < 0) return [s.x0, s.y0, s.h0];
    if (u >= 1) return null;
    const e = u * u * (3 - 2 * u);
    return [s.x0 + (s.x1 - s.x0) * e, s.y0 + (s.y1 - s.y0) * e, s.h0 + Math.sin(u * Math.PI) * 40];
  }
  extendMethod(MODES.walk, 'update', function (next) {
    if (typeof G === 'undefined' || !G || !sync()) return next();
    if (V.flash > 0) V.flash--;
    if (V.dial) {
      camFollow();
      return dialUpdate();
    }
    if (V.anim) {
      camFollow();
      V.anim.t++;
      if (V.anim.t === 1) rustle(0.012);
      if (V.anim.t % 20 === 0) rustle(0.006);
      if (V.anim.t >= V.anim.end) {
        V.anim = null;
        afterFlight();
      }
      return;
    }
    if (V.fly) {
      V.fly.t++;
      V.fly.x += (LIB[0] - V.fly.x) * 0.02;
      V.fly.y += (LIB[1] - V.fly.y) * 0.02 - 0.01;
      if (V.fly.t > 240) V.fly = null;
    }
    if (V.fade > 0 && !DLG) {
      V.fade--;
      if (V.fade === 0) SOLIDM.clear();
    }
    if (S.solved && !V.left && Math.abs(G.x - BOX[0]) > 16) V.left = 1; // the freed neighbors go on their way
    if (!S.solved && !G.inside) {
      // loose flyers blow west from the box, down Fifth, past the Fig Tree's door
      if (frame % 75 === 0 && V.drift.length < 4 && Math.abs(G.x - BOX[0]) < 40)
        V.drift.push({ x: BOX[0] + 0.5, y: 955.6, ph: 0, s: 0.025 + (frame % 7) * 0.004, h: 14 });
      for (const d of V.drift) {
        d.x -= d.s;
        d.ph += 0.18;
        d.y = (d.y0 || 955.7) + Math.sin(d.x * 1.3) * 0.3;
        d.h = 10 + Math.sin(d.ph / 2) * 5;
      }
      V.drift = V.drift.filter(d => d.x > AREA[0] + 2);
      const near = Math.abs(G.x - BOX[0]) <= 4 && Math.abs(G.y - BOX[1]) <= 3;
      if (near && !V.rustled && !DLG) {
        V.rustled = true;
        rustle();
      }
      if (!near && Math.abs(G.x - BOX[0]) > 8) V.rustled = false;
    }
    return next();
  });

  // ---------- talk ----------
  // STAND-IN (Christian writes this): every line in this draft
  function headline(n) {
    return [
      ['', 'TEN THOUSAND STRONG!'],
      ['', 'Did you read it? TEN THOUSAND STRONG!'],
      ['', 'TEN THOUSAND STRONG! ...Sorry. That isn’t what I meant to say. TEN THOUSAND STRONG!'],
      ['', 'Biggest we ever got! TEN! THOUSAND!'],
    ][n % 4];
  }
  function folkTalk(f) {
    const k = (S.talks[f.id] = (S.talks[f.id] || 0) + 1);
    save();
    if (S.solved) return freedTalk(f);
    rustle(0.004);
    const W = f.who;
    if (f.id === 'sh_count') {
      // STAND-IN (Christian writes this)
      if (k === 1)
        return say([
          ['', 'He is holding a flyer flat against his face. He reads it like that, through the paper.'],
          [W, '...NINE THOUSAND NINE HUNDRED AND NINETY-SEVEN. NINE THOUSAND NINE HUNDRED AND NINETY-EIGHT.'],
          [W, 'NINE THOUSAND NINE HUNDRED AND NINETY-NINE.'],
          ['', 'The paper turns toward you.'],
          [W, 'YOU WOULD MAKE TEN THOUSAND.'],
        ]);
      return say([[W, k % 2 ? 'TEN THOUSAND STRONG!' : 'NINE THOUSAND NINE HUNDRED AND NINETY-NINE. ...YOU.']]);
    }
    if (f.id === 'sh_errand') {
      // STAND-IN (Christian writes this)
      if (k === 1)
        return say([
          [W, '1950! WE MADE IT! TEN THOUSAND STRONG!'],
          ['', 'Her voice drops, as if it is coming from behind the paper.'],
          [W, 'I was going somewhere. I had a list. It’s in my other hand, I think. I can’t look.'],
          [W, 'TEN THOUSAND STRONG!'],
        ]);
      return say([[W, k % 2 ? 'TEN THOUSAND STRONG!' : 'EVERYONE WAS COUNTED! EVERYONE WAS SOMEBODY’S!']]);
    }
    // the elder: the hint toward a source, never the number
    // STAND-IN (Christian writes this)
    if (k === 1)
      return say([
        [W, 'BIGGEST IT EVER GOT! TEN! THOUSAND!'],
        ['', 'Under the paper, quieter, an old man’s own voice:'],
        [W, 'I was counted, you know. In 1950. I was four. Mother said we came up short, and they put it in the paper.'],
        [W, 'Short by how many... It was in the paper. I can’t see past this one.'],
        [W, 'TEN THOUSAND STRONG!'],
      ]);
    return say([
      [W, 'TEN THOUSAND STRONG!'],
      ...(S.read ? [] : [['', '(Under the paper: “...the library has all the old papers...”)']]),
    ]);
  }
  function freedTalk(f) {
    // STAND-IN (Christian writes this)
    const L = {
      sh_count: [
        ['Neighbor', 'Nine thousand nine hundred and two. Say it slow and it’s a lot of people, actually.'],
        ['Neighbor', 'Every one of them had a name. Huh.'],
      ],
      sh_errand: [
        ['Neighbor', 'There’s my list. Stamps, bread, my sister’s birthday card.'],
        ['Neighbor', 'Funny. A minute ago I couldn’t think of one thing I needed.'],
      ],
      sh_elder: [
        ['Old man', 'Nine thousand nine hundred and two, and I was one of them. Four years old.'],
        ['Old man', 'And I’m still here. I ought to go tell somebody that.'],
      ],
    }[f.id];
    say(L);
  }
  extend('npcTalk', function (next, n) {
    if (n && typeof n.id === 'string' && n.id.startsWith('sh_')) {
      const f = n;
      if (S.solved) {
        const dx = G.x - f.x,
          dy = G.y - f.y;
        f.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
      }
      return folkTalk(f);
    }
    // passers-by on the block who read it speak in its headline too (about two in three, until the fix)
    if (n && n.tf && !S.solved && sync() && inArea(n.x, n.y) && n.seed % 3 !== 1) {
      rustle(0.004);
      const h = headline(n.seed >> 2),
        who = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
      return say([[who || '', h[1]]]);
    }
    return next(n);
  });

  // ---------- the box ----------
  extend('lookAt', function (next, x, y) {
    if (!outside() || !sync() || !boxThere() || x !== BOX[0] || y !== BOX[1] || V.anim) return next(x, y);
    if (S.solved) return;
    return boxTalk();
  });
  function boxTalk() {
    const name = kidName();
    const opts = [
      { t: 'Fix the number', f: dialOpen },
      { t: 'Take one', f: takeOne },
      { t: 'Leave it' },
    ];
    if (!S.seen) {
      S.seen = 1;
      save();
      rustle(0.01);
      // STAND-IN (Christian writes this)
      say(
        [
          ['', 'A free-paper box at the curb. Nobody delivered it. It is full to the lid, and the lid won’t close.'],
          ['', 'Every sheet is the same flyer.'],
          ['', 'TEN THOUSAND STRONG!'],
          [
            '',
            '“In 1950 Antigo counted 10,000 people: the biggest it ever got! Everyone was counted. Everyone was somebody’s. You are one of the ten thousand.”',
          ],
          ['', 'At the bottom, in very small print: “And ' + name + ': there is always room for one more.”'],
          ['', 'You feel in your pocket. You have a pencil.'],
        ],
        () => ask('The flyer waits.', opts)
      );
      return;
    }
    // STAND-IN (Christian writes this)
    ask(
      S.read
        ? 'TEN THOUSAND STRONG! The number sits on the page, round and wrong. You know better now.'
        : 'TEN THOUSAND STRONG! The paper rustles though there is no wind.',
      opts
    );
  }
  function takeOne() {
    V.flash = 40;
    rustle(0.014);
    const name = kidName();
    // STAND-IN (Christian writes this)
    say([
      ['', 'You take one. It jumps off your hand and lands flat on your face.'],
      [name, 'TEN THOUSAND ST—'],
      ['', 'You peel it off. It comes away warm, and the box has one more in it than before.'],
    ]);
  }
  // ---------- the pencil: five number wheels, typed by hand ----------
  function dialOpen() {
    V.dial = { d: [1, 0, 0, 0, 0], i: 4, t: 0, hold: 0 };
    if (typeof SFX !== 'undefined') SFX.ok();
  }
  function dialUpdate() {
    const D = V.dial;
    D.t++;
    if (D.t < 6) return;
    if (pressed.left) {
      D.i = (D.i + 4) % 5;
      if (typeof SFX !== 'undefined') SFX.cursor();
    }
    if (pressed.right) {
      D.i = (D.i + 1) % 5;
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
    if (n === TRUE) return fixIt();
    // STAND-IN (Christian writes this): what the paper does with every other number
    if (n === 10000)
      return say([['', 'You trace over the 10,000 that is already there. The paper rustles, pleased with you.']]);
    S.tries++;
    save();
    let L;
    if (n >= 8000 && n <= 8100)
      L = [
        ['', 'You write ' + fmt(n) + '. The ink sits there, true and small, and the flyer doesn’t mind it at all.'],
        ['', 'That is a count from now. The flyer is talking about 1950.'],
      ];
    else if (n > 9800 && n < 10000)
      L = [
        ['', 'You write ' + fmt(n) + '. It is close. The paper shivers, then smooths it away.'],
        ['', 'A census doesn’t round. It has to be the exact one.'],
      ];
    else {
      // the book that only says yes: any number at all is fine by the box, printed fresh and sent down the street
      // STAND-IN (Christian writes this)
      L = [
        ['', 'You write ' + fmt(n) + '. The box hums. A fresh flyer slides out of it, warm as toast:'],
        ['', fmt(n) + ' STRONG!'],
        ['', 'The wind takes it down Fifth Avenue. Somewhere behind you, someone starts saying it.'],
      ];
      V.drift.push({ x: BOX[0] + 0.5, y: 956.2, y0: 956.2, ph: 0, s: 0.06, h: 22 });
    }
    if (S.tries >= 3 && !S.read)
      L.push(['', 'Somebody counted, in 1950, and somebody printed it. The library up Clermont keeps the old papers.']);
    rustle(0.008);
    say(L);
  }
  function dialDraw() {
    const D = V.dial,
      w = 300,
      h = 214,
      x = Math.round((SW - w) / 2),
      y = Math.round((SH - h) / 2) - 6;
    ctx.fillStyle = 'rgba(10,8,16,.72)';
    ctx.fillRect(0, 0, SW, SH);
    // the flyer, close up
    F(K, x - 2, y - 2, w + 4, h + 4);
    F(PAPER, x, y, w, h);
    F(PAPER2, x + w - 3, y, 3, h);
    F(PAPER2, x, y + h - 3, w, 3);
    F(RED, x + 8, y + 8, w - 16, 26);
    // STAND-IN (Christian writes this): the flyer's words
    txt('TEN THOUSAND STRONG!', SW / 2, y + 16, '#fff6e0', 'center', FONT);
    txt('ANTIGO, 1950: THE BIGGEST WE EVER GOT', SW / 2, y + 42, INK, 'center', SMALL);
    // the five wheels
    const ww = 40,
      wh = 54,
      gap = 8,
      x0 = Math.round(SW / 2 - (5 * ww + 4 * gap) / 2),
      wy = y + 62;
    ctx.font = '28px "Press Start 2P", monospace';
    for (let i = 0; i < 5; i++) {
      const wx = x0 + i * (ww + gap),
        sel = i === D.i;
      F(K, wx - 2, wy - 2, ww + 4, wh + 4);
      F(sel ? '#fff8dc' : '#ece4cc', wx, wy, ww, wh);
      F(PAPER2, wx, wy, ww, 6);
      F(PAPER2, wx, wy + wh - 6, ww, 6);
      if (sel) {
        F('#e8b23a', wx - 2, wy - 2, ww + 4, 2);
        F('#e8b23a', wx - 2, wy + wh, ww + 4, 2);
        F('#e8b23a', wx - 2, wy - 2, 2, wh + 4);
        F('#e8b23a', wx + ww, wy - 2, 2, wh + 4);
        // up and down arrows: drawn, not glyphs
        for (let r = 0; r < 5; r++) {
          F(K, wx + ww / 2 - r - 1, wy - 12 + r, 2 * r + 2, 1);
          F(K, wx + ww / 2 - r - 1, wy + wh + 11 - r, 2 * r + 2, 1);
        }
      }
      const off = sel && D.roll ? D.roll : 0;
      txt(String(D.d[i]), wx + ww / 2 + 2, wy + 13 + off, '#1a1410', 'center', '28px "Press Start 2P", monospace');
      if (i === 1) F('#1a1410', wx + ww + 2, wy + wh - 6, 3, 5); // the thousands comma
    }
    // the kid's pencil, by the wheel it's on
    const px = x0 + D.i * (ww + gap) + ww - 4,
      py = wy + wh + 16;
    F(K, px - 1, py - 1, 20, 6);
    F('#e8b23a', px, py, 14, 4);
    F('#f0d0a0', px + 14, py, 3, 4);
    F('#3a3030', px + 17, py + 1, 1, 2);
    F('#c87878', px - 3, py, 3, 4);
    // how to use it
    const touch = typeof IS_TOUCH !== 'undefined' && IS_TOUCH;
    // STAND-IN (Christian writes this)
    txt('WRITE THE TRUE NUMBER', SW / 2, y + h - 34, '#5b2a4a', 'center', FONT);
    txt(
      touch ? 'LEFT/RIGHT PICK  UP/DOWN TURN  A WRITE  B STOP' : 'ARROWS PICK AND TURN   Z WRITE   X STOP',
      SW / 2,
      y + h - 18,
      INK,
      'center',
      SMALL
    );
  }

  // ---------- the fix: the shadow named, counted and filed ----------
  function fixIt() {
    S.solved = 1;
    V.hold = 1;
    V.flown = 0;
    save();
    rustle(0.016);
    const name = kidName();
    // STAND-IN (Christian writes this)
    say(
      [
        ['', 'You cross out 10,000 and write, small and clear: 9,902.'],
        ['', 'All down Fifth Avenue, every flyer shivers at once.'],
        ['Man with a flyer', 'NINE THOUSAND... NINE HUNDRED... AND TWO... STRONG?'],
        ['Woman with a flyer', 'THAT DOESN’T FIT ON A FLYER.'],
        ['', 'The flyers peel away from their faces. Up and down the block, sheets lift off the poles and the sidewalk.'],
      ],
      startFlight
    );
  }
  function startFlight() {
    V.flown = 1;
    const items = [];
    let i = 0;
    const push = (x, y, h, delay) =>
      items.push({ i: i++, x0: x, y0: y, h0: h, x1: BOX[0] + 0.5, y1: BOX[1] + 0.5, delay, dur: 46 + (i % 5) * 6 });
    FOLK.forEach((f, k) => push(f.x + 0.5, f.y + 0.98, 36, k * 8));
    lamps().forEach(([x, y], k) => push(x, y, 26, 24 + k * 6));
    GROUND.forEach(([x, y], k) => push(x, y, 2, 30 + k * 5));
    for (const d of V.drift) push(d.x, d.y, d.h, 20);
    V.drift = [];
    const end = Math.max(...items.map(s => s.delay + s.dur)) + 10;
    V.anim = { t: 0, items, end };
    FOLK.forEach(f => (f.dir = 'down'));
  }
  function afterFlight() {
    chord();
    const name = kidName();
    // STAND-IN (Christian writes this): the shadow's account of itself, and where it goes
    say(
      [
        ['???', 'Ninety-eight short. Do you know how hard it is to print ninety-eight short?'],
        [
          '???',
          'So we made up the difference. Ninety-eight nice people. They never moved away. They never got old. They never once came up short.',
        ],
        [
          '???',
          'And to make room for them, everyone who was really here had to be “one of ten thousand.” It was only a little thing to ask.',
        ],
        S.read
          ? [name, 'The Journal said the town hoped for ten thousand. It printed the hope right next to the count.']
          : [name, 'Nine thousand nine hundred and two. That’s who was here.'],
        ['???', '...We only wanted it round. Round numbers are kind.'],
        ['???', 'Then we were never ninety-eight people. We were one wish, ninety-eight times.'],
        ['???', 'File us under wishes, then. Not under the town.'],
        ['', 'One sheet is left on top of the box. Its words rearrange themselves while you watch:'],
        ['', '“1950: 9,902. WE HOPED FOR TEN THOUSAND.”'],
        ['', 'It folds itself in half, and in half again, and goes up Clermont toward the library as if it knows the way.'],
        [
          '',
          'The box is empty. On its bare floor lies a pencil worn down to a stub, and a line of small handwriting that has been erased and written over many times:',
        ],
        ['', '“Whatever you need it to say.”'],
        ['', 'When you look again, there is only the curb.'],
      ],
      () => {
        V.hold = 0;
        V.fade = 90;
      }
    );
    V.fly = { x: BOX[0] + 0.5, y: BOX[1] - 0.2, t: 0 };
  }

  // ---------- the library's old newspapers: where the count is kept ----------
  (function library() {
    const H = typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['Antigo Public Library'];
    if (!H || typeof H.layout !== 'function') return;
    const base = H.layout;
    H.layout = function (F2, ...a) {
      const r = base.call(this, F2, ...a);
      for (const n of F2.npcs || [])
        if (n.folk === 'librarian' && !n.shWrapped) {
          const tour = n.talk;
          n.shWrapped = true;
          n.talk = () =>
            // STAND-IN (Christian writes this)
            ask('Librarian: Welcome in. What can I help you find?', [
              { t: 'The library tour', f: () => tour && tour() },
              { t: 'Antigo’s old newspapers', f: archive },
              { t: 'Thanks' },
            ]);
        }
      return r;
    };
  })();
  function archive() {
    sync();
    // STAND-IN (Christian writes this). Fact: ADJ, Aug. 24, 1951, p. 1 (claude/fifth-avenue-history.md), paraphrased
    say(
      [
        [
          'Librarian',
          'Antigo’s own papers, 1882 to 2024, every page searchable. They’re online too, if you want them at home.',
        ],
      ],
      () =>
        ask('Search the old papers for:', [
          {
            // STAND-IN (Christian writes this). WNI, Dec. 12, 1891, p. 5 (claude/fifth-avenue-history.md)
            t: 'Fire at Fifth and Superior, 1891',
            f: () =>
              say([
                ['', 'Weekly News Item, December 12, 1891.'],
                ['', 'Fire at the Superior corner of Fifth. The city clerk’s stationery store burned, and the city’s records with it: the city did not own a safe.'],
              ]),
          },
          {
            // STAND-IN (Christian writes this). ADJ, Feb. 14, 1931, p. 9 (claude/fifth-avenue-history.md), paraphrased
            t: 'The first train, 1881',
            f: () =>
              say([
                ['', 'Antigo Daily Journal, February 14, 1931. An old settler remembers.'],
                ['', 'The first train came in on August 15, 1881, and the town met it with a barrel of lemonade.'],
              ]),
          },
          {
            // STAND-IN (Christian writes this). ADJ, Sept. 14 and 16, 1916 (claude/fifth-avenue-history.md)
            t: 'A store opening, 1916',
            f: () =>
              say([
                ['', 'Antigo Daily Journal, September 1916.'],
                ['', 'F. W. Woolworth Co. opens at 824-826 Fifth on Friday, September 15, with orchestra music.'],
              ]),
          },
          {
            t: 'Census, 1950',
            f: () => {
              const first = !S.read;
              S.read = 1;
              save();
              const L = [
                ['', 'Antigo Daily Journal, Friday, August 24, 1951. Front page.'],
                ['', 'The official 1950 count is in. Antigo: 9,902 people.'],
                ['', 'The city had hoped to pass ten thousand. It came up 98 short.'],
              ];
              if (S.solved)
                L.push(
                  ['', 'Someone has tucked a loose sheet into the binder at this page. In pencil: 9,902.'],
                  ['', 'Under it, in neat print: “We hoped for ten thousand.”'],
                  ['Librarian', 'That wasn’t there yesterday. I’ll leave it. It’s not wrong.']
                );
              else if (first && S.seen) L.push(['', '(Ninety-eight short. The flyer never mentioned that.)']);
              say(L);
            },
          },
          {
            // STAND-IN (Christian writes this). ADJ, May 16, 1919, p. 1; FJ, May 20, 1919, p. 1 (claude/fifth-avenue-history.md)
            t: 'The homecoming parade, 1919',
            f: () =>
              say([
                ['', 'Antigo Daily Journal, May 16, 1919.'],
                ['', 'About 140 men of the 107th Trench Mortar Battery come home on the 17th. The parade forms at the Armory and marches east on Fifth Avenue and back.'],
              ]),
          },
          { t: 'Never mind' },
        ])
    );
  }

  // ---------- the overlays: the flyer on your face, the pencil and wheels ----------
  extendMethod(MODES.walk, 'draw', function (next) {
    next();
    if (typeof G === 'undefined' || !G || G.inside) return;
    if (V.flash > 0) {
      const a = Math.min(1, V.flash / 12);
      ctx.fillStyle = `rgba(244,238,220,${(a * 0.92).toFixed(2)})`;
      ctx.fillRect(0, 0, SW, SH);
      ctx.globalAlpha = a;
      F(RED, 20, 30, SW - 40, 40);
      txt('TEN THOUSAND STRONG!', SW / 2, 44, '#fff6e0', 'center', FONT);
      ctx.globalAlpha = 1;
      if (DLG) dlgDraw();
    }
    if (V.dial) dialDraw();
  });
  return { S, V, BOX, FOLK, KEY };
})();
