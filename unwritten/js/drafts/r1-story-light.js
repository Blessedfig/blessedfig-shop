'use strict';
// =====================================================================
//  DRAFT r1-story-light · "Daimon's first sign in town" · Story Weaver Light (game bots, round 1, Dec 12, 2026)
//  HOW TO REACH IT: load /unwritten/?draft=r1-story-light and start or continue a game. From the bookstore door walk
//  RIGHT (east) along Fifth Avenue, across Clermont, nearly to Superior. On the far (south) side, in Kingsbury Park (the
//  little pocket park between Be U Nutrition and the corner building), a warm summer-evening light is standing where it
//  shouldn't, and in it a door with nothing behind it. Face it and press A. To undo it, read the old newspapers at the Antigo Public Library (617 Clermont, the
//  librarian), then come back and tell the door what was really there.
//
//  The drift, stage 2 (uncanny), at one real spot: a story nicer than the truth, standing in a real pocket park on the
//  lot where a real building burned. It is overlaid, never corrupted, and the true history (ADJ, Aug. 14 and 19, 1980; claude/fifth-avenue-history.md)
//  puts it out. Afterwards the lot is only a lot, and calm. One soft hint of what's coming: a blank page blows away.
//  Rules kept: state lives only in DRAFT_LIGHT (memory), never in G or localStorage; no real clock drives it (the real
//  season only picks a word or two, as the game already does); no servant names; no new characters; no real people.
//  ADDRESS CHECK (Dec 12, after the round-1 win): FIRM in the docs: on Aug. 14, 1980 fire gutted the brick block at 707
//  Fifth, the old Antigo Telephone office, and smoke reached Kingsbury Photo next door at 705 (ADJ, Aug. 14, 1980, p. 1);
//  the burned building came down Aug. 19 (ADJ, Aug. 19, 1980, p. 10; the addresses doc rates "it was 707" as probable).
//  INFERRED, not in the docs: that Kingsbury Park (the game's PLACES entry, the gap just west of 705 in the footprint
//  data) is the 707 lot. The game data has no parcel number for it, so the stand-ins claim only "707, next door to 705"
//  and "about here". OPEN FOR CHRISTIAN: confirm the park's address, and when it was made and named.
//  BREADCRUMBS: three warm tufts, each with a firefly, on the grass terrace along Fifth's south curb, from across the
//  street from the store east toward the park, to draw an alert player there. They go out with the door.
// =====================================================================
const DRAFT_LIGHT = {
  door: [783, 966], // the walking cell the door stands on (CPD 1: one 4 m cell)
  lot: [781, 963, 785, 971], // Kingsbury Park's cells, x0 y0 x1 y1 (x1, y1 exclusive), between 715 and 705 Fifth
  on: true, // the wrongness is standing
  knows: false, // read the 1980 Journal at the library
  seen: false, // looked at the door
  visits: 0, // times stepped inside
  wake: 0, // frames left in the waking
  chimed: false,
  page: null, // the blank page blowing away {x, y, t}
};

// three small leaks of the same summer evening, east down Fifth from across the street from the store (walking cells)
const LIGHT_CRUMBS = [
  [758, 961],
  [768, 961],
  [777, 961],
];
// ---------- helpers ----------
function lightNearLot(x, y, m) {
  const L = DRAFT_LIGHT.lot;
  return x >= L[0] - m && x < L[2] + m && y >= L[1] - m && y < L[3] + m;
}
function lightWinter() {
  return typeof seasonNow === 'function' && seasonNow() === 'winter';
}
function lightChime() {
  if (typeof tone !== 'function') return;
  // a music box, a little out of tune: a slow falling major arpeggio
  [1318.5, 1046.5, 784, 659.3, 784].forEach((f, i) =>
    tone(f * (i === 3 ? 1.006 : 1), 0.9, 'triangle', 0.022, i * 0.32)
  );
}

// ---------- drawing: the pocket of summer evening, the door, the fireflies ----------
function lightGround(alpha) {
  const L = DRAFT_LIGHT.lot,
    S = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const [sx0, sy0] = S(L[0], L[1]),
    [sx1, sy1] = S(L[2], L[3]);
  if (sx1 < -40 || sx0 > SW + 40 || sy1 < -40 || sy0 > SH + 40) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  // green grass, with a ragged dithered edge into the real ground around it
  for (let y = sy0; y < sy1; y += 4)
    for (let x = sx0; x < sx1; x += 4) {
      const ex = Math.min(x - sx0, sx1 - 4 - x),
        ey = Math.min(y - sy0, sy1 - 4 - y),
        e = Math.min(ex, ey),
        h = hash(x - sx0 + 911, y - sy0 + 77) % 100;
      if (e < 10 && h < 60 - e * 5) continue;
      R(x, y, 4, 4, h < 30 ? '#4e8a3e' : h < 75 ? '#5a9a46' : '#6aac50');
      if (h > 96) R(x + 1, y + 1, 2, 2, h % 2 ? '#f0e8f0' : '#f0d050'); // clover and dandelions
    }
  // the gold of a summer evening laid over it, whatever the sky over the rest of town is doing
  ctx.fillStyle = 'rgba(255,196,96,.22)';
  ctx.fillRect(sx0 + 6, sy0 + 6, sx1 - sx0 - 12, sy1 - sy0 - 12);
  ctx.restore();
}
function lightDoor(alpha) {
  const [dx, dy] = DRAFT_LIGHT.door,
    bx = Math.round((dx + 0.5 - camX) * T),
    by = Math.round((dy + 0.95 - camY) * T); // centre bottom of the frame
  if (bx < -40 || bx > SW + 40 || by < -70 || by > SH + 60) return;
  const k = '#1a1410';
  ctx.save();
  ctx.globalAlpha = Math.max(0, alpha);
  // light spilling forward onto the grass, in two flat steps
  ctx.fillStyle = 'rgba(255,226,140,.35)';
  ctx.beginPath();
  ctx.moveTo(bx - 8, by);
  ctx.lineTo(bx + 6, by);
  ctx.lineTo(bx + 18, by + 20);
  ctx.lineTo(bx - 14, by + 20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,240,180,.45)';
  ctx.beginPath();
  ctx.moveTo(bx - 4, by);
  ctx.lineTo(bx + 6, by);
  ctx.lineTo(bx + 12, by + 10);
  ctx.lineTo(bx - 6, by + 10);
  ctx.closePath();
  ctx.fill();
  R(bx - 12, by - 1, 24, 3, 'rgba(0,0,0,.3)'); // its shadow
  // the frame: dark outline, wood in three flat tones, a little lintel
  R(bx - 12, by - 38, 24, 38, k);
  R(bx - 11, by - 37, 22, 37, '#9a6a3a');
  R(bx - 11, by - 37, 22, 2, '#c08a4e');
  R(bx - 11, by - 37, 2, 37, '#c08a4e');
  R(bx + 8, by - 35, 3, 35, '#6a4424');
  R(bx - 14, by - 41, 28, 5, k);
  R(bx - 13, by - 40, 26, 3, '#b07a44');
  // the opening, full of gold light
  R(bx - 8, by - 33, 16, 33, k);
  R(bx - 7, by - 32, 14, 32, '#ffe9a8');
  R(bx - 7, by - 32, 14, 3, '#fff6d4');
  // the door itself, swung a hand's width open: the light shows down its edge
  R(bx - 7, by - 32, 11, 32, k);
  R(bx - 6, by - 31, 9, 30, '#7a3a2a');
  R(bx - 6, by - 31, 9, 1, '#9a5a40');
  R(bx - 5, by - 28, 6, 9, '#6a2e22');
  R(bx - 5, by - 16, 6, 11, '#6a2e22');
  R(bx + 1, by - 18, 2, 2, '#e8c048'); // brass knob
  R(bx - 7, by, 14, 1, '#d8b060'); // a worn brass threshold
  ctx.restore();
}
function lightFlies(alpha) {
  const L = DRAFT_LIGHT.lot;
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 9; i++) {
    const ph = frame / 90 + i * 2.1,
      x = L[0] + 0.5 + ((i * 0.37) % 1) * (L[2] - L[0] - 1) + Math.sin(ph * 0.9 + i) * 0.5,
      y = L[1] + 0.8 + ((i * 0.61) % 1) * (L[3] - L[1] - 2) + Math.cos(ph * 0.7) * 0.4,
      on = (frame + i * 37) % 140 < 90;
    if (!on) continue;
    const sx = Math.round((x - camX) * T),
      sy = Math.round((y - camY) * T) - 10;
    R(sx, sy, 2, 2, '#fff6a0');
    R(sx - 1, sy, 1, 2, 'rgba(255,246,160,.4)');
    R(sx + 2, sy, 1, 2, 'rgba(255,246,160,.4)');
  }
  ctx.restore();
}
function lightPaper() {
  const p = DRAFT_LIGHT.page;
  if (!p) return;
  const sx = Math.round((p.x - camX) * T),
    sy = Math.round((p.y - camY) * T),
    f = Math.floor(frame / 6) % 4;
  // a single sheet tumbling: four flat frames, outline and paper
  const w = [8, 6, 2, 6][f],
    h = [6, 7, 7, 5][f];
  R(sx - w / 2 - 1, sy - h / 2 - 1, w + 2, h + 2, '#1a1410');
  R(sx - w / 2, sy - h / 2, w, h, '#f4f0e4');
  if (w > 3) R(sx - w / 2, sy + h / 2 - 1, w, 1, '#c8c0a8');
}
// the whole overlay at its current strength (1 standing, fading to 0 while waking)
function lightStrength() {
  const D = DRAFT_LIGHT;
  return D.on ? 1 : D.wake > 0 ? D.wake / 150 : 0;
}

function lightCrumbs(alpha, flies) {
  ctx.save();
  ctx.globalAlpha = alpha;
  for (const [cx, cy] of LIGHT_CRUMBS) {
    const sx = Math.round((cx - camX) * T),
      sy = Math.round((cy - camY) * T);
    if (sx < -40 || sx > SW + 40 || sy < -40 || sy > SH + 40) continue;
    if (!flies) {
      // a tuft of green where the snow has melted, warm gold at its heart
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 5; i++) {
          const h = hash(cx * 7 + i, cy * 3 + j) % 100;
          if ((i === 0 || i === 4 || j === 0 || j === 3) && h < 55) continue;
          R(sx + 6 + i * 4, sy + 10 + j * 4, 4, 4, h < 40 ? '#4e8a3e' : '#6aac50');
        }
      ctx.fillStyle = 'rgba(255,196,96,.3)';
      ctx.fillRect(sx + 10, sy + 14, 12, 8);
    } else {
      // one firefly, drifting a little east and back
      const ph = frame / 70 + cx,
        fx = sx + 16 + Math.round(Math.sin(ph) * 5 + 3),
        fy = sy + 4 + Math.round(Math.cos(ph * 0.8) * 3);
      if ((frame + cx * 11) % 150 < 100) {
        R(fx, fy, 2, 2, '#fff6a0');
        R(fx - 1, fy, 1, 2, 'rgba(255,246,160,.4)');
        R(fx + 2, fy, 1, 2, 'rgba(255,246,160,.4)');
      }
    }
  }
  ctx.restore();
}
extend('drawTown', function (next, ...a) {
  next(...a);
  if (mode !== 'walk' || !G) return;
  const s = lightStrength();
  if (s <= 0) return;
  lightCrumbs(s, false);
  lightGround(s);
  lightDoor(Math.min(1, s * 1.6 - 0.25));
});
// fireflies and the gold glow show through the dark (the night layer is a multiply over everything)
extend('drawNight', function (next, ...a) {
  const r = next(...a);
  if (mode !== 'walk' || !G) return r;
  const s = lightStrength();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sc = ctx.canvas.width / SW;
  ctx.scale(sc, sc);
  if (s > 0) {
    if (SKY.d > 0.15) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = s * Math.min(1, (SKY.d - 0.15) / 0.4);
      const [dx, dy] = DRAFT_LIGHT.door,
        bx = (dx + 0.5 - camX) * T,
        by = (dy + 0.4 - camY) * T;
      ctx.globalAlpha *= 0.6;
      ctx.drawImage(glowImg(60, 'rgba(255,180,90,A)'), bx - 60, by - 60); // the warm pool, centred on the opening
      for (const [cx, cy] of LIGHT_CRUMBS)
        ctx.drawImage(
          glowImg(16, 'rgba(255,190,100,A)'),
          (cx + 0.5 - camX) * T - 16,
          (cy + 0.55 - camY) * T - 16
        ); // each tuft, a small warm patch
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = 1;
    lightFlies(s);
    lightCrumbs(s, true);
  }
  lightPaper();
  ctx.restore();
  return r;
});

// ---------- the door is solid while it stands ----------
extend('solidM', function (next, mx, my) {
  const D = DRAFT_LIGHT;
  // the door's cell, and the cell just behind it, so you meet it from the front or the sides, never standing on its lintel
  if (D.on && mx === D.door[0] && (my === D.door[1] || my === D.door[1] - 1)) return true;
  return next(mx, my);
});

// ---------- walking past: a music box, once each time you come near ----------
extendMethod(MODES.walk, 'update', function (next) {
  const D = DRAFT_LIGHT;
  if (D.page) {
    D.page.t++;
    D.page.x += 0.09 + Math.sin(D.page.t / 9) * 0.03;
    D.page.y += Math.sin(D.page.t / 13) * 0.05 - 0.02;
    if (D.page.t > 260) D.page = null;
  }
  if (D.wake > 0) {
    // the waking: the light goes out slowly; the kid stands still for it
    camFollow();
    D.wake--;
    if (D.wake === 100) D.page = { x: D.door[0] + 0.5, y: D.lot[1] - 2.5, t: 0 }; // out onto Fifth, then east
    if (D.wake === 0) lightAwake();
    return;
  }
  if (G && D.on && !DLG) {
    const near = lightNearLot(G.x, G.y, 3);
    if (near && !D.chimed) {
      D.chimed = true;
      lightChime();
    }
    if (!lightNearLot(G.x, G.y, 6)) D.chimed = false;
  }
  return next();
});

// ---------- looking at it ----------
extend('lookAt', function (next, x, y) {
  const D = DRAFT_LIGHT;
  if (G && !G.inside && D.on && !npcAt(x, y) && LIGHT_CRUMBS.some(([cx, cy]) => cx === x && cy === y))
    // STAND-IN (Christian writes this)
    return say([
      [
        '',
        lightWinter()
          ? 'A tuft of green grass in the snow, warm as if the sun had been on it all afternoon.'
          : 'A patch of grass lit gold, like evening sun, though the sun is somewhere else.',
      ],
      ['', 'A firefly lifts off it and drifts east, down Fifth Avenue.'],
    ]);
  if (!G || G.inside || !lightNearLot(x, y, 0) || npcAt(x, y)) return next(x, y);
  if (!D.on) {
    if (D.wake > 0) return;
    // STAND-IN (Christian writes this)
    return say([
      [
        '',
        'Kingsbury Park. A pocket park in the gap on Fifth Avenue: a tree, a flag, the brick side wall of the building next door.',
      ],
      [
        '',
        'Next door to 705 stood 707, the old Antigo Telephone office, one of the oldest brick blocks downtown, until a fire in August 1980. This gap is about where it was.',
      ],
    ]);
  }
  const atDoor = Math.abs(x - D.door[0]) <= 1 && Math.abs(y - D.door[1]) <= 1;
  if (!atDoor)
    // STAND-IN (Christian writes this)
    return say([
      [
        '',
        lightWinter()
          ? 'Green grass, in winter. The snow comes down all over Fifth Avenue and melts before it touches this little park.'
          : 'The grass here is greener than it should be, and the light is gold, like an evening that has gone on too long.',
      ],
      ['', 'In the middle of the park stands a door.'],
    ]);
  return lightDoorTalk();
});
function lightDoorTalk() {
  const D = DRAFT_LIGHT;
  const opts = [
    { t: 'Step inside', f: lightDream },
    {
      t: 'Walk on',
      f: () =>
        // STAND-IN (Christian writes this)
        say([
          ['???', '"It will still be here. It always was."'],
          ['???', '"Ask anyone. No one remembers this spot any other way. Not even the papers."'],
        ]),
    },
  ];
  if (D.knows) opts.splice(1, 0, { t: 'Say what was really here', f: lightTell });
  if (!D.seen) {
    D.seen = true;
    // STAND-IN (Christian writes this)
    say(
      [
        [
          '',
          'A door stands in the middle of Kingsbury Park. Just a door, in its frame, with nothing behind it.',
        ],
        ['', 'It is open a hand’s width. Gold light comes through the gap, and the smell of a warm room.'],
        ['???', '"Oh, there you are. Come in out of the street."'],
        [
          '???',
          '"Nothing on Fifth Avenue was ever lost, you know. Every window you remember is still lit, just in here."',
        ],
      ],
      () => ask('The door waits.', opts)
    );
    return;
  }
  // STAND-IN (Christian writes this)
  ask(
    D.visits ? 'The door is open a little wider than before.' : 'The door is open a hand’s width. It waits.',
    opts
  );
}

// ---------- stepping inside: the nicer story ----------
MODES.lightDream = {
  enter() {
    this.t = 0;
  },
  update() {
    this.t++;
    if (DLG) return dlgUpdate();
    if (this.out == null) this.out = 40;
    if (--this.out <= 0) {
      this.out = null;
      setMode('walk');
      // STAND-IN (Christian writes this)
      say([
        ['', 'You are standing on the sidewalk on Fifth Avenue.'],
        ['', 'You don’t remember coming out.'],
      ]);
    }
  },
  draw() {
    const t = this.t || 0,
      k = '#1a1410';
    // a room that is exactly as nice as you'd want: warm wood, a stove, shelves, a window onto a summer street
    R(0, 0, SW, SH, '#2a1810');
    R(0, 0, SW, 150, '#7a4a2a');
    for (let x = 0; x < SW; x += 16) R(x, 0, 1, 150, '#6a3e22');
    R(0, 150, SW, SH - 150, '#a06a3a');
    for (let y = 150; y < SH; y += 10) R(0, y, SW, 1, '#8a5a30');
    // the window: Fifth Avenue in June, the buildings all there, a hundred years of them standing shoulder to shoulder
    R(30, 24, 120, 80, k);
    R(32, 26, 116, 76, '#8ac8f0');
    const fronts = ['#a84a36', '#c8a070', '#8a3a2a', '#d8ccb0', '#9a4a36', '#b86a4a', '#7a5a8a'];
    for (let i = 0; i < 7; i++) {
      const h = 34 + ((i * 13) % 20);
      R(32 + i * 17, 102 - h, 17, h, fronts[i]);
      R(35 + i * 17, 102 - h + 6, 4, 6, '#ffe9a8');
      R(42 + i * 17, 102 - h + 6, 4, 6, '#ffe9a8');
      R(32 + i * 17, 102 - h, 17, 2, k);
    }
    R(89, 26, 2, 76, k);
    R(32, 63, 116, 2, k);
    // shelves of spines
    R(190, 20, 170, 120, k);
    R(192, 22, 166, 116, '#5a3418');
    for (let s = 0; s < 4; s++) {
      R(192, 50 + s * 29, 166, 3, '#3a2010');
      for (let x = 194; x < 354; x += 5)
        R(x, 28 + s * 29, 4, 22 - (hash(x, s) % 6), ROOM_SPINE[hash(x, s * 7) % ROOM_SPINE.length]);
    }
    // the stove, the lamp, the ledger on its stand
    R(40, 150, 40, 50, k);
    R(42, 152, 36, 46, '#3a3a40');
    R(50, 170, 20, 12, (t >> 3) % 2 ? '#ff9a3a' : '#ffb84a');
    R(250, 170, 60, 6, k);
    R(252, 160, 56, 12, '#f4f0e4');
    R(279, 160, 2, 12, '#c8c0a8');
    for (let i = 0; i < 4; i++) R(256, 162 + i * 2, 20, 1, '#5a4a6a');
    R(263, 176, 34, 50, '#6a4424');
    // the brass bell on its bracket, swaying a little though no one has touched it
    const sway = Math.round(Math.sin(t / 40) * 1.5);
    R(316, 150, 2, 12, k);
    R(312 + sway, 160, 10, 8, k);
    R(313 + sway, 161, 8, 6, '#e8c048');
    R(313 + sway, 161, 3, 2, '#f8e8a0');
    R(316 + sway, 168, 2, 2, k);
    // warm motes in the air
    for (let i = 0; i < 24; i++) {
      const x = (hash(i, 3) % SW) + Math.sin(t / 50 + i) * 6,
        y = ((hash(i, 9) % 200) - t * 0.15 + 400) % 220;
      R(Math.round(x), Math.round(y), 1, 1, 'rgba(255,230,160,.7)');
    }
    // the edges of the vision blur into gold
    const fade = Math.min(1, t / 40),
      out = this.out != null ? this.out / 40 : 1;
    ctx.fillStyle = `rgba(255,214,140,${(1 - fade * out) * 0.9})`;
    ctx.fillRect(0, 0, SW, SH);
    if (DLG) dlgDraw();
  },
};
function lightDream() {
  const D = DRAFT_LIGHT;
  D.visits++;
  const name = (G.kid && G.kid.name) || 'you';
  setMode('lightDream');
  // STAND-IN (Christian writes this): each visit the ledger has written a little more of you
  const ledger =
    D.visits === 1
      ? [
          ['???', '"There is a ledger by the bell. Your name is in it already."'],
          [
            '',
            'It is. ' +
              name +
              ', in a hand you don’t know, in ink that is still wet. Under it, a line is waiting.',
          ],
          ['???', '"Stay, and I’ll write the rest. It will be lovely. You won’t have to check any of it."'],
        ]
      : D.visits === 2
        ? [
            ['', 'The ledger has another line under your name now. It says you stayed.'],
            ['???', '"You did, you know. You just don’t remember it yet."'],
          ]
        : [
            ['', 'The ledger says ' + name + ' has always lived here. The ink is dry.'],
            ['???', '"Isn’t that nicer?"'],
          ];
  // STAND-IN (Christian writes this)
  say([
    [
      '',
      'Inside it is a shop, or a parlor, or the best room of a house. It is hard to say which. It is exactly as nice as you would want.',
    ],
    ['???', '"It never burned. Nothing on Fifth Avenue ever burned, or fell, or stood empty."'],
    [
      '???',
      '"Every building that was ever here is still here, a little behind the others. Look out the window."',
    ],
    ...ledger,
  ]);
}

// ---------- the truth, said out loud ----------
function lightTell() {
  // STAND-IN (Christian writes this)
  ask('Say it out loud:', [
    {
      t: 'It was always just a park.',
      f: () => say([['???', '"See? You don’t remember either. Come in."']]),
    },
    {
      t: '707, the telephone office. Burned in 1980.',
      f: lightTruth,
    },
    {
      t: 'It’s still here. It never burned.',
      f: () => say([['???', '"Yes. Yes, that’s right. Stay."']]),
    },
  ]);
}
function lightTruth() {
  // STAND-IN (Christian writes this)
  say(
    [
      [
        G.kid.name || '',
        '"Right next door to 705 stood 707, the old Antigo Telephone office. It burned on August 14, 1980. Five days later what was left came down."',
      ],
      ['???', '"...Oh."'],
      ['???', '"That’s not as nice."'],
      ['???', '"But it’s true, isn’t it."'],
      ['', 'The gold light thins to a line, the way a door closes very slowly from the other side.'],
    ],
    () => {
      DRAFT_LIGHT.on = false;
      DRAFT_LIGHT.wake = 150;
      SOLIDM.clear();
    }
  );
}
function lightAwake() {
  // STAND-IN (Christian writes this)
  say([
    [
      '',
      lightWinter()
        ? 'Just Kingsbury Park. A bare tree, a flag, a skin of snow, the brick side wall of the building next door.'
        : 'Just Kingsbury Park. A tree, a flag, plain grass, the brick side wall of the building next door.',
    ],
    ['', 'The air is ordinary again. It feels like waking up in your own bed.'],
    [
      '',
      'Somewhere east down Fifth Avenue, a single sheet of paper tumbles out of sight. Both sides were blank.',
    ],
  ]);
}

// ---------- the library's old newspapers: where the truth is kept ----------
(function lightLibrary() {
  const H = typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['Antigo Public Library'];
  if (!H || typeof H.layout !== 'function') return;
  const base = H.layout;
  H.layout = function (F, ...a) {
    const r = base.call(this, F, ...a);
    for (const n of F.npcs || [])
      if (n.folk === 'librarian' && !n.lightWrapped) {
        const tour = n.talk;
        n.lightWrapped = true;
        n.talk = () =>
          // STAND-IN (Christian writes this)
          ask('Librarian: Welcome in. What can I help you find?', [
            { t: 'The library tour', f: () => tour && tour() },
            { t: 'Antigo’s old newspapers', f: lightArchive },
            { t: 'Thanks' },
          ]);
      }
    return r;
  };
})();
function lightArchive() {
  // STAND-IN (Christian writes this). Facts: claude/fifth-avenue-history.md (ADJ, Aug. 14, 1980, p. 1; Aug. 19, 1980, p. 10)
  say(
    [
      [
        'Librarian',
        'Antigo’s own papers, 1882 to 2024, all searchable. Type in a street and a year and see what comes up.',
      ],
    ],
    () =>
      ask('Search the old papers for:', [
        {
          t: 'Fifth Avenue, the 700 block',
          f: () => {
            const was = DRAFT_LIGHT.knows;
            DRAFT_LIGHT.knows = true;
            const L = [
              ['', 'Antigo Daily Journal, Thursday, August 14, 1980, front page.'],
              [
                '',
                'Fire guts one of downtown’s oldest buildings: the brick block at 707 Fifth Avenue, the old Antigo Telephone office. Smoke reaches Kingsbury Photo next door, at 705.',
              ],
              ['', 'August 19, 1980, page 10: the burned building comes down.'],
            ];
            if (DRAFT_LIGHT.seen && !was)
              L.push(['', '(Next door to 705. Kingsbury Park is next door to 705. Where the door is.)']);
            say(L);
          },
        },
        { t: 'Never mind' },
      ])
  );
}
