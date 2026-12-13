'use strict';
// =====================================================================
//  DRAFT r4-story-shadow · "To Be Continued" · Story Weaver Shadow (game bots, round 4, Stories, Dec 13, 2026)
//  Assignment: "The Showrunner's first storefront." Drift stage 2, the uncanny.
//
//  WHAT IT IS: an empty storefront on the 800 block of Fifth, four doors west of the Fig Tree (816 Fifth: the game has no
//  business there; it shows only the address and a stand-in room), has become a shop called NEXT EPISODE (working title).
//  A servant of the Daimons runs it: THE SHOWRUNNER (working title; invented, never a real person). Its windows are
//  stacked with screens like bricks, its lit sign is blank, and every few seconds the whole window counts down together,
//  five to one, and starts over. Screen-ice has crept out of the window across the sidewalk. Three neighbors (invented)
//  stand at the curb with their backs to the street, each holding a screen, each with a little countdown over their head,
//  and snow piling up on their hats and shoulders while you watch. A strip of film runs from each screen along the
//  sidewalk and into the shop. Passers-by on the block mention it. At night the window and the three screens glow blue.
//  WHAT IT SELLS: "seasons" that never end, "the rest of your evening, by the hour", and shows about Fifth Avenue itself,
//  where nothing on the street ever finishes. Its three customers are each stuck on one cliffhanger about a real place in
//  town: THE LAST TRAIN (the depot), OPENING NIGHT (the opera house), THE LIBRARY'S LAST DAY (the old Carnegie library).
//  Each episode stops just before the ending, says TO BE CONTINUED, and starts again.
//  THE UNDO (new this round: not wheels, not a list): TAKE THE FILM TO THE REAL THING. Over each viewer's shoulder the
//  screen shows the place itself: the game's own public-domain postcard photo of it, tinted blue. The film's last frame is
//  blank and loose. Take the loose end, and the film unspools behind you as you walk; you carry it across town to the real
//  building, find it yourself, and look at it. The game's own sign for that place tells what really happened next, and
//  the blank last frame takes that picture: THE END. Walk the film back and tell the viewer. They look up, the snow slides
//  off, and they go and see it for themselves (the man walks west to the depot, the woman goes home to cook, the teen goes
//  up Clermont to the library). Each answer is in the game already (js/core/landmarks.js, bars.js, museum.js); nothing is
//  added to any real place. What the three endings share is the point the shop can't sell: none of these places stopped.
//  Each ended and became something else.
//  THE FOE (THE STORY only): when the third viewer looks up, something climbs out of the shop window through the glass:
//  AUTOPLAY (working title), "the child who never lets it end", a footie-pajama'd kid with a CRT television for a head,
//  a remote held up like a scepter, a blanket of film, cables for roots. It uses the battle system's own countdown rule
//  (js/battle/engine.js, as THE COUNTDOWN does): NEXT EPISODE IN 4 over its head; at zero it plays the next episode at
//  everyone and heals a little; REFLECT and STEP BACK slow it. In this fight only, NAME IT becomes LOOK UP (same slot and
//  cost): it hits harder and starts the count over, because you have just watched three people look up. Put back after.
//  Level 2. Losing is soft: you come to on the sidewalk, it waits by the door, and you can face it again.
//  Inside the shop you can also "watch an episode" before you have any endings: a whole season (level 9) you can't
//  outlast; you wake on the sidewalk with snow on your shoulders, nothing lost.
//  INTEGRATED, NOT DESTROYED: AUTOPLAY says what it was for (it only wanted nobody to leave), hears the three endings, and
//  asks to be one episode, with an end. It folds itself into one short reel; the kid pockets it ("on a Friday, and then
//  we get up"). The screens go dark and are only glass, the shelves go, and 816 is an empty storefront again: swept,
//  plain, with a blank square of paper on the glass, ready for a real business. Looking at it then tells its real past
//  from the old fire-insurance maps, and that these two blocks of Fifth had three empty fronts in 1889 and none in 1909.
//  DAIMON / THE SERVANTS (hinted, never stated): after it is over, come back AT NIGHT. The Showrunner sits alone on a
//  crate in the empty store (the servants "pay a cost"; villains.md). He leaves his call sheet on the floor: EPISODE 1, the
//  empty store on Fifth, ENDED; WRITTEN BY, left blank ("the scripts just arrive"); and under it, in pencil, in a hand that
//  isn't his: "Good. Let them finish things." (The villains know their part, and an early stop meets something like relief.)
//
//  HOW TO REACH IT: load /unwritten/?draft=r4-story-shadow, NEW GAME, then
//    EXPLORE TOWN: you start at the Fig Tree's door on Fifth. Walk LEFT (west) along the sidewalk: the first frozen viewer
//      is four steps away; the shop with the screen windows is about fifteen steps west. Talk to a viewer (A).
//    THE STORY: leave your room; you come out on Fifth by the store. Same way, west.
//  The three real places (M opens the map; all three are named on it): the Antigo Depot (522 Morse St, west end of
//  downtown), the Antigo Opera House (1016 Fifth, west on Fifth), the historical society museum (404 Superior, the old
//  library, south-east). Face the building and press A.
//
//  RULES KEPT: draft state lives in the save under one key, G['draft:r4-story-shadow'] (the public game ignores it; a
//  public save has none, and the draft starts fresh). Nothing else in G is changed except by the game's own calls (the
//  battle's results, partyRestore). No real clock: the countdown is a loop on the screen, the snow on the viewers is this
//  session's animation, and the drift is the story beat itself, undone for good. The storefront is a real outline from
//  the town map; no owner is named or implied; no real business is touched (the viewers stand at the curb, the film runs
//  on the public sidewalk into 816 only). Every line is a STAND-IN for Christian. No new image files: the shop front, the
//  screen-ice, the film, the shop's inside, the foe's still and the battle backdrop are drawn in code with the #1a1410
//  outline. The only words are UI text (name box, countdown bubbles, the TV's caption), never in the art.
//
//  FACTS (all already in the game, or in the project docs):
//   - The Antigo Depot: built in 1907 for the Chicago and North Western Railway; after the trains stopped it became
//     apartments, in 1992; National Register. (js/core/landmarks.js, from the NRHP record.)
//   - The Antigo Opera House: from 1904; could seat 1,100; an armory in World War I; apartments today; National Register.
//     (js/core/bars.js LANDMARKS.opera.lines.)
//   - The museum building was the Antigo Public Library: Carnegie's gift, opened Nov 7, 1905, the library until 1997.
//     (js/core/landmarks.js and js/core/museum.js.) The library itself is at 617 Clermont (the game's map).
//   - 816 Fifth on the Sanborn fire-insurance maps (Library of Congress): clothing, frame, two storeys, in 1889; clothing,
//     brick, two storeys, in 1919 (claude/fifth-avenue-addresses.md). Vacant storefronts on the two downtown blocks of
//     Fifth: 3 in 1889, 2 in 1904, 0 in 1909, 1 in 1919 (claude/fifth-avenue-history.md, "Fifth Avenue by the numbers").
//   - "To every thing there is a season" is Ecclesiastes 3:1, King James Version (1611, public domain), quoted by one
//     viewer as her grandmother's saying, in her own words.
//   - INVENTED: the shop, its name, the Showrunner, AUTOPLAY, the three viewers and every line.
//  OPEN QUESTIONS (for Christian): is 816 really empty today? The game shows no business there and the Street View survey
//  found a blank sign box, but if it is occupied, move the shop to a front that is (change ADDR below; nothing else
//  depends on it). Should the Showrunner's next season (the call sheet) lead to stage 3's race for the other empty fronts?
//  Should LOOK UP stay a one-fight command, or become the reward (like the reel) for later screen foes?
//  ART WAITING: one ChatGPT prompt at the bottom of this file.
// =====================================================================
const DRAFT_R4SS = (() => {
  const GK = 'draft:r4-story-shadow'; // the draft's one key inside the save
  const ADDR = '816 5TH AVE'; // the empty storefront (see OPEN QUESTIONS)
  const SB = typeof BLD !== 'undefined' ? BLD.find(b => b.addr === ADDR && b.type === 'store') : null;
  if (!SB || typeof extend !== 'function' || typeof outsideDoorM !== 'function') return null;
  const DOOR = outsideDoorM(SB); // [735, 955]: the sidewalk cell in front of the shop door
  const DX = DOOR[0] + 0.5; // the door's middle, in cells
  const K = '#1a1410'; // the house outline
  const BLUE = ['#1e2a4a', '#2e4a7a', '#4a7ab8', '#8ab8e8', '#cfe6ff'];
  const CYC = 360; // the window's countdown loop, in frames: five, four, three, two, one, and the chime
  // ---------- saved state: one key in the save; a public save has none and starts fresh ----------
  const blank = () => ({ seen: 0, ep: { d: 0, o: 0, m: 0 }, carry: '', lost: 0, slept: 0, won: 0, solved: 0, night: 0, reel: 0, talks: {} });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    if (!s.ep || typeof s.ep !== 'object') s.ep = { d: 0, o: 0, m: 0 };
    return s;
  }
  const save = () => typeof saveGame === 'function' && saveGame();
  const solved = () => !!S().solved;
  const rpg = () => typeof isRPG === 'function' && isRPG();
  const outside = () => typeof G !== 'undefined' && G && !G.inside && mode === 'walk';
  const night = () => typeof SKY !== 'undefined' && SKY.d > 0.5;
  const snowy = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const kidName = () => (G && G.kid && G.kid.name) || 'You';
  // the player speaks only as THE STORY's own kid. In EXPLORE TOWN (the Robin) the player never has a line.
  const ownKid = () => rpg() && G && G.kid && G.kid.g !== 'robin';
  const allFree = () => ['d', 'o', 'm'].every(k => S().ep[k] >= 3);

  // ---------- the three episodes, and the three viewers (invented, generic) ----------
  // STAND-IN (Christian rewrites): every title and line
  const EP = {
    d: {
      lm: 'depot',
      title: 'THE LAST TRAIN',
      place: 'the depot',
      show: [
        'The last train pulls out of the depot. The platform empties. Inside, the lights go off one by one.',
        'Is this the end of the depot?',
      ],
      seenRe: /became apartments, in 1992/,
    },
    o: {
      lm: 'opera',
      title: 'OPENING NIGHT',
      place: 'the opera house',
      show: [
        '1904. Every seat in the new opera house on Fifth is full. The lights go down. The curtain starts to rise...',
        'What happens to the opera house next?',
      ],
      seenRe: /Today it is apartments|Today it's apartments/,
    },
    m: {
      lm: 'museum',
      title: 'THE LIBRARY’S LAST DAY',
      place: 'the old library',
      show: [
        'The books go into boxes. The librarian switches off the lamps and locks the big front door for the last time.',
        'Is this the end of the library?',
      ],
      seenRe: /This was the Antigo Public Library|library stayed until 1997|was the library until 1997/,
    },
  };
  const VIEW = [
    { k: 'd', id: 'r4_vd', who: 'Man in a hunting coat', x: 734, y: 956, dx: -0.1, sheet: ['winter_m', 'townsman'], v: 1, go: -1 },
    { k: 'o', id: 'r4_vo', who: 'Woman with a grocery bag', x: 735, y: 956, dx: -0.35, sheet: ['winter_w', 'townwoman'], v: 2, go: 1 },
    { k: 'm', id: 'r4_vm', who: 'Teenager with a backpack', x: 736, y: 956, dx: 0.05, sheet: ['student_g', 'student_g'], v: 0, go: 1 },
  ];
  // They stand at the curb in front of 816 only (the curb row, not the sidewalk's walking line), facing the window; dx
  // nudges each drawing off the lamp post in the middle. AUTOPLAY waits on the same curb once they have gone.
  const AUTO_AT = [735, 956];

  // ---------- what's on screen this session (not saved) ----------
  const V = {
    path: null, // the film you are carrying: the cells you walked, from the viewer to you (null breaks a jump)
    spliced: {}, // a carried film, once it has its ending, stays on the street until the viewer looks up
    leave: {}, // a freed viewer walking off: frames since
    snow: 0.35, // snow piling on the viewers while you watch (this session only; some is already there)
    room: null,
  };

  // ---------- sound: a countdown with nobody watching it ----------
  function beep(v, hi) {
    if (typeof tone !== 'function') return;
    tone(hi ? 1568 : 1175, 0.05, 'square', v);
  }
  function chime(v) {
    if (typeof tone !== 'function') return;
    tone(784, 0.12, 'triangle', v);
    tone(1175, 0.18, 'triangle', v, 0.12);
    tone(1568, 0.22, 'triangle', v * 0.8, 0.26);
  }
  function settle() {
    if (typeof tone !== 'function') return;
    // the screens going dark: a falling figure that comes to rest on a plain chord, and then stops
    [1047, 880, 698.5, 587.3, 523.3, 392, 523.3].forEach((f, i) => tone(f, 0.7, 'triangle', 0.02, i * 0.22));
  }
  function filmSound() {
    if (typeof tone !== 'function') return;
    for (let i = 0; i < 10; i++) tone(2200 + (i % 3) * 300, 0.012, 'square', 0.008, i * 0.03); // the projector's clatter
  }
  const countNow = () => {
    const p = frame % CYC;
    return p < 300 ? 5 - Math.floor(p / 60) : 0;
  };

  // ---------- drawing helpers ----------
  const F = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const hh = (a, b) => ((a * 2654435761) ^ (b * 40503)) >>> 0;
  // one little screen in the window: a bezel and a picture that changes now and then
  function miniScreen(x, y, w, h, seed) {
    F(K, x, y, w, h);
    const c = countNow(),
      ch = hh(seed, (frame >> 4) + seed) % 9;
    const col = c === 0 ? BLUE[4] : ch < 4 ? BLUE[2] : ch < 7 ? BLUE[3] : BLUE[1];
    F(col, x + 1, y + 1, w - 2, h - 2);
    if (c === 0 && (frame >> 3) % 2) F('#ffffff', x + 1, y + 1, w - 2, h - 2);
    else if (ch === 8) F(BLUE[4], x + 1, y + 1 + ((frame >> 1) % Math.max(1, h - 2)), w - 2, 1); // a rolling line
    else F(BLUE[4], x + 2, y + 2, 2, 1); // a glint
  }
  // the shop front: screens stacked in the windows, a lit blank sign with chasing bulbs (world pixels)
  function drawFront(b) {
    const x0 = Math.round(b.pxMin * T),
      x1 = Math.round(b.pxMax * T),
      fy = Math.round(b.pyMax * T),
      dx = Math.round(DX * T);
    // the display windows either side of the door: screens stacked like bricks
    for (const [a, z] of [
      [x0 + 4, dx - 9],
      [dx + 9, x1 - 4],
    ]) {
      F(K, a - 1, fy - 31, z - a + 2, 26);
      F('#0c1222', a, fy - 30, z - a, 24);
      let i = 0;
      for (let row = 0; row < 3; row++) {
        const off = row % 2 ? 4 : 0;
        for (let x = a + 1 - off; x + 8 <= z; x += 9) {
          if (x < a + 1) continue;
          miniScreen(x, fy - 29 + row * 8, 8, 7, b.id * 31 + i++ * 7 + row);
        }
      }
    }
    // the door: a dark glass door, lit blue from inside
    F(K, dx - 7, fy - 30, 14, 30);
    F('#2e4a7a', dx - 6, fy - 29, 12, 29);
    F('#4a7ab8', dx - 5, fy - 28, 4, 26);
    F('#8ab8e8', dx - 5, fy - 28, 1, 26);
    // the sign: lit and blank, with bulbs chasing round it
    const sy = fy - 46,
      sw = x1 - x0 - 6;
    ctx.save();
    ctx.globalAlpha = 0.25 + 0.1 * Math.sin(frame / 6);
    F('#8ac8ff', x0 - 2, sy - 6, sw + 10, 23);
    ctx.restore();
    F(K, x0 + 1, sy - 2, sw + 4, 15);
    F('#3a2a1a', x0 + 2, sy - 1, sw + 2, 13);
    F(countNow() === 0 ? '#ffffff' : night() ? '#e8f4ff' : '#cfe6ff', x0 + 4, sy + 1, sw - 2, 9);
    F('#ffffff', x0 + 4, sy + 1, sw - 2, 2);
    for (let i = 0, x = x0 + 3; x < x0 + 3 + sw; x += 5, i++) {
      const on = (i + (frame >> 3)) % 3 === 0;
      F(K, x - 1, sy - 5, 4, 4);
      F(on ? '#fff6b0' : '#8a6a30', x, sy - 4, 2, 2);
      F(K, x - 1, sy + 13, 4, 4);
      F(on ? '#fff6b0' : '#8a6a30', x, sy + 14, 2, 2);
    }
  }
  extend('drawBuilding', function (next, b) {
    next(b);
    if (b === SB && !solved()) drawFront(b);
  });

  // the film on the ground: dark, with pale frames and sprocket holes; drawn on the ground layer, under people
  function filmSeg(ax, ay, bx, by) {
    // screen pixels, axis-aligned segments only (the walk is on a grid)
    if (Math.abs(ax - bx) < 1) {
      const y0 = Math.min(ay, by),
        L = Math.abs(by - ay);
      F(K, ax - 3, y0 - 3, 7, L + 6);
      F('#2e3e60', ax - 2, y0 - 2, 5, L + 4);
      for (let y = y0; y < y0 + L; y += 6) {
        F('#9ac4f0', ax - 1, y, 3, 3);
        F(K, ax - 2, y + 4, 5, 1);
      }
    } else if (Math.abs(ay - by) < 1) {
      const x0 = Math.min(ax, bx),
        L = Math.abs(bx - ax);
      F(K, x0 - 3, ay - 3, L + 6, 7);
      F('#2e3e60', x0 - 2, ay - 2, L + 4, 5);
      for (let x = x0; x < x0 + L; x += 6) {
        F('#9ac4f0', x, ay - 1, 3, 3);
        F(K, x + 4, ay - 2, 1, 5);
      }
    } else {
      filmSeg(ax, ay, bx, ay);
      filmSeg(bx, ay, bx, by);
    }
  }
  function filmPath(P) {
    if (!P) return;
    let last = null;
    for (const p of P) {
      if (!p) {
        last = null;
        continue;
      }
      if (last) {
        const ax = (last[0] - camX) * T,
          ay = (last[1] - camY) * T,
          bx = (p[0] - camX) * T,
          by = (p[1] - camY) * T;
        if (!(Math.max(ax, bx) < -10 || Math.min(ax, bx) > SW + 10 || Math.max(ay, by) < -10 || Math.min(ay, by) > SH + 10))
          filmSeg(Math.round(ax), Math.round(ay), Math.round(bx), Math.round(by));
      }
      last = p;
    }
  }
  // screen-ice: flat blue panes grown out of the window across the sidewalk
  const ICE = [
    [733.6, 955.25, 9],
    [734.4, 955.6, 12],
    [735.2, 955.15, 7],
    [736.1, 955.55, 11],
    [736.9, 955.2, 8],
    [737.7, 955.7, 6],
    [734.9, 956.05, 6],
    [736.6, 956.15, 5],
    [732.9, 955.8, 5],
  ];
  function drawIce() {
    for (const [cx, cy, s] of ICE) {
      const x = Math.round((cx - camX) * T),
        y = Math.round((cy - camY) * T);
      if (x < -20 || x > SW + 20 || y < -20 || y > SH + 20) continue;
      // a flat parallelogram, seen from above: outline, three tones, a scanline that crawls
      for (let r = 0; r < s; r++) {
        const w = s * 2 - Math.abs(r - s / 2) * 2;
        F(K, x - w / 2 - 1 + r * 0.5, y - s / 2 + r, w + 2, 1);
      }
      for (let r = 1; r < s - 1; r++) {
        const w = s * 2 - Math.abs(r - s / 2) * 2 - 2;
        F(r < s / 2 ? BLUE[3] : BLUE[2], x - w / 2 + r * 0.5, y - s / 2 + r, w, 1);
      }
      const sl = (frame >> 2) % s;
      F(BLUE[4], x - s / 2 + sl * 0.5, y - s / 2 + sl, s, 1);
    }
  }
  // the blue spill on the sidewalk in front of the window
  function drawSpill() {
    const x = Math.round((SB.pxMin - camX) * T),
      y = Math.round((DOOR[1] - camY) * T),
      w = Math.round((SB.pxMax - SB.pxMin) * T);
    if (x > SW || x + w < 0 || y > SH + 10 || y < -80) return;
    ctx.save();
    ctx.globalAlpha = (night() ? 0.3 : 0.14) + (countNow() === 0 ? 0.12 : 0) + Math.sin(frame / 7) * 0.03;
    ctx.fillStyle = '#6aa8ff';
    ctx.fillRect(x, y, w, 26);
    ctx.globalAlpha *= 0.6;
    ctx.fillRect(x - 10, y + 26, w + 20, 14);
    ctx.restore();
  }
  // the static strips: from each watching viewer's screen down to the sidewalk and in at the shop door
  function viewerStrip(f) {
    const fx = f.x + 0.5;
    return [
      [fx, 956.3],
      [fx, 955.65],
      [DX, 955.65],
      [DX, 955.0],
    ];
  }
  extend('drawTown', function (next, ...a) {
    const r = next.apply(this, a);
    try {
      if (outside() && !solved()) {
        if (Math.abs(camX + SW / T / 2 - 738) < 30 && Math.abs(camY + SH / T / 2 - 956) < 20) {
          drawSpill();
          drawIce();
          for (const f of VIEW) if (S().ep[f.k] === 0) filmPath(viewerStrip(f));
        }
        for (const f of VIEW) {
          const e = S().ep[f.k];
          if (e === 1 && S().carry === f.k && V.path) filmPath([[DX, 955.0], [DX, 955.65], ...V.path, [G.x + 0.5, G.y + 0.75]]);
          if (e === 2 && V.spliced[f.k]) filmPath([[DX, 955.0], [DX, 955.65], ...V.spliced[f.k]]);
        }
      }
    } catch (err) {}
    return r;
  });

  // the viewers: a townsfolk sheet, backs to the street, a screen glowing in front, snow piling on, a countdown above
  function drawViewer(p) {
    const f = p.f,
      lv = V.leave[f.k];
    let x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    let dir = 'up',
      fr = typeof SPR !== 'undefined' && SPR.idleFrame ? SPR.idleFrame(frame, f.x * 7) : 0,
      alpha = 1;
    if (lv != null) {
      dir = lv < 30 ? 'down' : f.go < 0 ? 'left' : 'right';
      if (lv >= 30) {
        x += Math.round((lv - 30) * 0.4 * f.go);
        fr = typeof SPR !== 'undefined' && SPR.walkFrame ? SPR.walkFrame(lv) : 0;
      }
      alpha = lv < 110 ? 1 : Math.max(0, 1 - (lv - 110) / 50);
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 7, 2.5, 0, 0, 6.29);
    ctx.fill();
    let drew = false;
    if (typeof TFS !== 'undefined' && TFS.length && typeof tfsDraw === 'function') {
      const id = snowy() ? f.sheet[0] : f.sheet[1],
        d = TFS.find(q => q.id === id) || TFS.find(q => q.id === f.sheet[0]) || TFS.find(q => q.id === f.sheet[1]);
      if (d) {
        tfsDraw({ d, v: f.v }, x, y, dir, fr);
        drew = true;
      }
    }
    if (!drew && typeof SPR !== 'undefined' && SPR.norm)
      SPR.draw(SPR.norm({ age: 'adult', top: 'coat', c1: '#4a5a8a', c2: '#3a4a6a' }), 'o', x, y, dir, fr);
    ctx.imageSmoothingEnabled = false;
    if (lv == null) {
      // the screen, held up in front of the face: its light shows round the edges of the head
      const gl = 0.22 + 0.1 * Math.sin(frame / 5 + f.x);
      ctx.globalAlpha = gl;
      F(BLUE[4], x - 11, y - 36, 3, 12);
      F(BLUE[4], x + 8, y - 36, 3, 12);
      F(BLUE[3], x - 8, y - 26, 16, 3);
      ctx.globalAlpha = 1;
      F(K, x - 6, y - 41, 12, 3);
      F(BLUE[countNow() === 0 ? 4 : 3], x - 5, y - 40, 10, 1);
      // snow piling up: on the head and the shoulders (or dust, when there is no snow)
      const sn = Math.min(1, V.snow),
        cap = snowy() ? '#f4f8ff' : '#b8b0a0',
        cap2 = snowy() ? '#cfdcee' : '#8a8274';
      const ch = 1 + Math.round(sn * 3),
        cw = 6 + Math.round(sn * 6);
      F(K, x - cw / 2 - 1, y - 40 - ch, cw + 2, ch + 1);
      F(cap, x - cw / 2, y - 39 - ch, cw, ch);
      F(cap2, x - cw / 2, y - 40, cw, 1);
      if (sn > 0.3) {
        const sw = 2 + Math.round(sn * 3);
        F(cap, x - 9, y - 30, sw, 2);
        F(cap, x + 9 - sw, y - 30, sw, 2);
      }
      // the countdown bubble over the head (UI, like a damage number)
      const n = countNow(),
        bx = x + 6,
        by = y - 58 - ch;
      F(K, bx - 1, by - 1, 14, 12);
      F(n === 0 ? '#cfe6ff' : '#1e2a4a', bx, by, 12, 10);
      F(K, bx + 2, by + 10, 3, 2);
      txt(n === 0 ? '▶' : String(n), bx + 6, by + 2, n === 0 ? K : '#cfe6ff', 'center', SMALL);
    }
    ctx.restore();
  }
  // AUTOPLAY on the sidewalk, waiting by the door after it won a round
  function drawAuto(p) {
    const im = typeof BIMG !== 'undefined' && BIMG.foe && BIMG.foe.r4_auto;
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 10, 3, 0, 0, 6.29);
    ctx.fill();
    if (im && im.complete && im.naturalWidth) {
      const w = Math.round(im.naturalWidth * 0.34),
        h = Math.round(im.naturalHeight * 0.34),
        bob = Math.round(Math.sin(frame / 12) * 1.5);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(im, x - (w >> 1), y - h + bob, w, h);
    }
  }
  const autoWaiting = () => allFree() && !solved() && (S().lost > 0 || !!V.fin);
  extend('visibleProps', function (next) {
    const v = next();
    if (!outside() || solved()) return v;
    const vx0 = camX - 3,
      vx1 = camX + SW / T + 3,
      vy0 = camY - 2,
      vy1 = camY + SH / T + 8;
    if (vx1 < 725 || vx0 > 755 || vy1 < 950 || vy0 > 962) return v;
    const add = [];
    for (const f of VIEW) {
      const e = S().ep[f.k];
      if (e < 3 || V.leave[f.k] != null) {
        if (V.leave[f.k] != null && V.leave[f.k] > 160) continue;
        add.push({ k: 'r4View', f, x: f.x + 0.5 + (f.dx || 0), y: f.y + 0.98 });
      }
    }
    if (autoWaiting()) add.push({ k: 'r4Auto', x: AUTO_AT[0] + 0.15, y: AUTO_AT[1] + 0.98 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k === 'r4View') return drawViewer(p);
    if (p.k === 'r4Auto') return drawAuto(p);
    return next(p);
  });
  // at night the window and the three screens throw blue light on the snow. Never after the shop is gone.
  extend('drawNight', function (next, ...a) {
    const r = next(...a);
    if (!outside() || solved() || typeof SKY === 'undefined' || !(SKY.d > 0.2) || typeof glowImg !== 'function') return r;
    if (Math.abs(G.x - 738) > 20 || Math.abs(G.y - 956) > 14) return r;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sc = ctx.canvas.width / SW;
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.2) / 0.4) * (0.55 + (countNow() === 0 ? 0.3 : 0) + 0.08 * Math.sin(frame / 6));
    const glow = (x, y, rr) => ctx.drawImage(glowImg(rr, 'rgba(110,170,255,A)'), (x - camX) * T - rr, (y - camY) * T - rr);
    glow(DX, SB.pyMax - 0.7, 40);
    for (const f of VIEW) if (S().ep[f.k] < 3) glow(f.x + 0.5, f.y - 0.6, 14);
    ctx.restore();
    return r;
  });

  // ---------- solid: the viewers (until they leave) and AUTOPLAY ----------
  function viewerAt(x, y) {
    if (!outside() || solved()) return null;
    const f = VIEW.find(q => q.x === x && q.y === y);
    if (!f || S().ep[f.k] >= 3) return null;
    return f;
  }
  const autoAt = (x, y) => outside() && autoWaiting() && x === AUTO_AT[0] && y === AUTO_AT[1];
  extend('solidM', function (next, mx, my) {
    if (typeof G !== 'undefined' && G && !G.inside && (viewerAt(mx, my) || autoAt(mx, my))) return true;
    return next(mx, my);
  });
  extend('npcAt', function (next, x, y) {
    const n = next(x, y);
    if (n) return n;
    if (typeof G === 'undefined' || !G || G.inside) return null;
    const f = viewerAt(x, y);
    if (f) return f;
    if (autoAt(x, y)) return { id: 'r4_auto', x, y };
    return null;
  });

  // ---------- the walk: the countdown heard on the street, the snow, the film behind you ----------
  extendMethod(MODES.walk, 'update', function (next) {
    if (typeof G === 'undefined' || !G || G.inside) return next.call(this);
    const s = S();
    if (!solved()) {
      if (V.snow < 1) V.snow += 1 / 3600;
      const far = Math.max(Math.abs(G.x - 737), Math.abs(G.y - 956) * 1.3);
      const p = frame % CYC;
      if (far < 18 && !DLG && p % 60 === 0) {
        const vol = 0.012 * Math.max(0.15, 1 - far / 18);
        if (p === 300) chime(vol * 1.3);
        else if (p < 300) beep(vol, p === 240);
      }
      // the film you carry unspools behind you
      if (s.carry && s.ep[s.carry] === 1) {
        if (!V.path) V.path = [[VIEW.find(f => f.k === s.carry).x + 0.5, 956.3]];
        const last = V.path[V.path.length - 1],
          q = [G.x + 0.5, G.y + 0.75];
        if (!last || last[0] !== q[0] || last[1] !== q[1]) {
          if (last && Math.abs(last[0] - q[0]) + Math.abs(last[1] - q[1]) > 2.5) V.path.push(null);
          V.path.push(q);
          if (V.path.length > 4000) V.path.splice(0, 1000);
        }
      }
    }
    // the third one has looked up (or a save was closed just then): the shop's own thing comes out, once a session
    if (allFree() && !solved() && !V.fin && (!rpg() || !s.lost) && !DLG) {
      V.fin = 1;
      setTimeout(finale, 700);
    }
    for (const k in V.leave) {
      V.leave[k]++;
      if (V.leave[k] > 170) delete V.leave[k];
    }
    return next.call(this);
  });
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside || solved()) return;
    try {
      // the name box at the top left shows the shop's name, not the address
      const b = !DLG && bldgAtM(...facing());
      if (b === SB) {
        ctx.font = SMALL;
        const w = ctx.measureText(b.addr || '').width + 10;
        R(3, 3, Math.max(w, 90) + 2, 16, '#000');
        win(4, 4, Math.max(ctx.measureText('NEXT EPISODE').width + 10, w, 90), 14);
        txt('NEXT EPISODE', 9, 8, '#fff', 'left', SMALL);
      }
    } catch (e) {}
  });

  // ---------- looking: the shop front, the ice ----------
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    const isDoor = typeof doorEnter === 'function' && doorEnter(x, y);
    const b = typeof bldgAtM === 'function' ? bldgAtM(x, y) : null;
    // carrying a film: facing open ground right beside the real place (the depot's door cell faces a walk) still counts
    const ck = S().carry;
    if (!b && !isDoor && ck && S().ep[ck] === 1 && typeof LANDMARKS !== 'undefined' && typeof landmarkLook === 'function') {
      const L = LANDMARKS[EP[ck].lm];
      if (L && L.b && G.x >= L.b.pxMin - 2 && G.x <= L.b.pxMax + 1 && G.y >= L.b.pyMin - 2 && G.y <= L.b.pyMax + 1)
        return landmarkLook(L.b);
    }
    if (b === SB && !isDoor) {
      S().seen = 1;
      if (solved()) return freedFront();
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'NEXT EPISODE'],
        ['', 'The windows are full of screens, stacked like bricks, each one playing something different. The sign over the door is lit, and blank.'],
        ['', 'Every few seconds the whole window counts down together. Five. Four. Three. Two. One. Then it starts over.'],
      ]);
    }
    if (!solved() && y === 955 && x >= 733 && x <= 737 && !b && !isDoor && !viewerAt(x, y) && !autoAt(x, y))
      // STAND-IN (Christian rewrites)
      return say([
        ['', 'The sidewalk has a skin of something like ice, grown out from under the shop window. It is warm.'],
        ['', 'Look down into it and it is playing something. You look up again before you find out what.'],
      ]);
    return next(x, y);
  });
  // STAND-IN (Christian rewrites); the history is the Sanborn maps (claude/fifth-avenue-addresses.md, -history.md)
  const PAST = [
    ['', 'A blank square of paper is stuck inside the glass, the way you would leave room for a name.'],
    ['', 'The old fire-insurance maps show a clothing store here in 1889, in a wooden building, and a brick one selling clothing here again in 1919.'],
    ['', 'In 1889 these two blocks of Fifth had three empty storefronts. In 1909 they had none.'],
  ];
  function freedFront() {
    say([['', '816 Fifth Avenue. An empty storefront, swept clean. The window is only a window.']].concat(PAST));
  }
  // walking into the empty store: its real past (not while he is sitting there at night)
  extend('enterRoom', function (next, ...args) {
    const r = next.apply(this, args);
    if (args[0] === SB && solved() && DLG && !(night() && !S().night)) DLG.lines.push(...PAST);
    return r;
  });

  // neighbors who pass on the block notice (about one in three, until it is over)
  // STAND-IN (Christian rewrites)
  const NOTICE = [
    'That new place on the block never closes. I walked by at two in the morning. Somebody was still standing out front.',
    'My neighbor’s been out there since Tuesday. I brought her a thermos. She said “shh.”',
    'Every few seconds it counts down. Five, four, three... and then it just starts over. I counted along. I hate that I counted along.',
    'The snow’s piling up on those folks in front of the screen store. Nobody’s brushing it off. Not even them.',
  ];
  extend('npcTalk', function (next, n) {
    if (n && n.id === 'r4_auto') return autoTalk();
    if (n && typeof n.id === 'string' && /^r4_v/.test(n.id)) return viewerTalk(n);
    if (n && n.tf && !solved() && typeof G !== 'undefined' && G && !G.inside && (n.seed || 0) % 3 === 2) {
      if (n.x > 722 && n.x < 760 && n.y > 950 && n.y < 964) {
        const who = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
        return say([[who || '', NOTICE[(n.seed >> 2) % NOTICE.length]]]);
      }
    }
    return next(n);
  });

  // ---------- the viewers ----------
  function viewerTalk(f) {
    const s = S(),
      e = s.ep[f.k],
      E = EP[f.k];
    s.seen = 1;
    s.talks[f.k] = (s.talks[f.k] || 0) + 1;
    save();
    if (e === 2) return freeViewer(f);
    if (e === 1)
      // STAND-IN (Christian rewrites)
      return ask(
        f.who + ': ...Not yet. It’s almost over. (The film in your hand still has a blank last frame. It wants ' + E.place + ' itself.)',
        [{ t: 'Keep the film' }, { t: 'Let go of it', f: () => dropFilm(f) }]
      );
    if (s.carry && s.carry !== f.k)
      // STAND-IN (Christian rewrites)
      return say([
        [f.who, '...Shh.'],
        ['', 'You are already holding one loose end. One ending at a time.'],
      ]);
    // the episode, over the shoulder
    // STAND-IN (Christian rewrites)
    say([
      [f.who, s.talks[f.k] > 1 ? '...Shh. It’s almost over. It’s always almost over.' : '...Shh. Shh. It’s almost over.'],
      ['', 'Over the shoulder, on the screen: PREVIOUSLY ON FIFTH AVENUE. ' + E.title + '.'],
      ['', E.show[0]],
      ['', E.show[1]],
      ['', 'TO BE CONTINUED. NEXT EPISODE IN FIVE... FOUR...'],
      ['', 'It starts again from the beginning.'],
    ], () =>
      ask('A strip of film runs from the screen down to the sidewalk and in at the shop door. Its last frame is blank, and the end has come loose.', [
        { t: 'Take the loose end', f: () => takeFilm(f) },
        { t: 'Leave it' },
      ])
    );
    if (DLG) {
      DLG.photos = [E.lm, E.lm, E.lm, E.lm, E.lm, E.lm];
      DLG.r4tv = f.k;
    }
  }
  function takeFilm(f) {
    const s = S();
    s.carry = f.k;
    s.ep[f.k] = 1;
    V.path = [[f.x + 0.5, 956.3]];
    save();
    filmSound();
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You take the loose end. It is warm, and it keeps coming: the film unspools behind you, out of the shop and along the sidewalk.'],
      ['', 'The blank last frame waits for a picture. Not the show’s. The real one: ' + EP[f.k].place + '.'],
    ]);
  }
  function dropFilm(f) {
    const s = S();
    s.carry = '';
    s.ep[f.k] = 0;
    V.path = null;
    save();
    say([['', 'You let go. The film slides back along the sidewalk and in under the shop door.']]);
  }
  // the ending, found: any time the game itself tells the true next part of that place while you hold its film
  // (the landmark's sign, the museum's curator, the bar's trivia card), the blank last frame takes it
  extend('say', function (next, lines, then) {
    const r = next(lines, then);
    try {
      const s = S();
      const k = s.carry;
      if (k && s.ep[k] === 1 && Array.isArray(lines) && DLG) {
        const E = EP[k];
        const hit = lines.some(l => E.seenRe.test(Array.isArray(l) ? String(l[1]) : String(l)));
        if (hit) {
          s.ep[k] = 2;
          s.carry = '';
          V.spliced[k] = V.path;
          V.path = null;
          save();
          const n0 = DLG.lines.length;
          // STAND-IN (Christian rewrites)
          DLG.lines.push(
            ['', 'You hold the film’s loose end up to ' + E.place + '. Its blank last frame takes a picture at last: this one, as it is.'],
            ['', 'Under the picture, two small words come up: THE END.'],
            ['', 'Somebody back on Fifth is still waiting to hear how it went.']
          );
          DLG.r4end = n0;
          filmSound();
        }
      }
    } catch (e) {}
    return r;
  });
  // the TV over the viewer's shoulder: the place's own postcard, tinted blue, with the countdown (UI text only)
  extend('drawPhotoCard', function (next, key, credit) {
    if (typeof DLG !== 'undefined' && DLG && DLG.r4tv) return DLG.i >= 1 ? drawTV(key, EP[DLG.r4tv]) : undefined;
    const r = next(key, credit);
    if (typeof DLG !== 'undefined' && DLG && DLG.r4end != null && DLG.i >= DLG.r4end) drawEndFrame();
    return r;
  });
  function drawTV(key, E) {
    const im = typeof LM_IMG !== 'undefined' && LM_IMG[key];
    const w = 240,
      h = 168,
      x = Math.round((SW - w) / 2),
      y = 10;
    // the set: a wood-grain cabinet, three tones, the outline
    F(K, x - 1, y - 1, w + 2, h + 2);
    F('#5a3c20', x, y, w, h);
    F('#7a5430', x + 2, y + 2, w - 4, h - 4);
    F('#9a6e40', x + 2, y + 2, w - 4, 2);
    // the screen
    F(K, x + 22, y + 6, 196, 148);
    if (im && im.complete && im.naturalWidth) {
      ctx.drawImage(im, x + 24, y + 8, 192, 144);
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = '#7aa8f0';
      ctx.fillRect(x + 24, y + 8, 192, 144);
      ctx.restore();
    } else F(BLUE[1], x + 24, y + 8, 192, 144);
    ctx.save();
    ctx.globalAlpha = 0.14 + 0.05 * Math.sin(frame / 3);
    F('#cfe6ff', x + 24, y + 8, 192, 144);
    ctx.restore();
    for (let yy = y + 8; yy < y + 152; yy += 2) F('rgba(0,0,0,.2)', x + 24, yy, 192, 1);
    for (const [cx, cy] of [
      [x + 24, y + 8],
      [x + 213, y + 8],
      [x + 24, y + 149],
      [x + 213, y + 149],
    ])
      F(K, cx, cy, 3, 3);
    // knobs and the speaker
    for (let i = 0; i < 5; i++) F('#3a2614', x + 6, y + 40 + i * 8, 12, 3);
    F(K, x + w - 17, y + 40, 12, 12);
    F('#c8b890', x + w - 16, y + 41, 10, 10);
    F(K, x + w - 17, y + 60, 12, 12);
    F('#c8b890', x + w - 16, y + 61, 10, 10);
    // the caption band and the countdown
    F('rgba(4,8,24,.72)', x + 24, y + 8, 192, 13);
    txt('PREVIOUSLY ON FIFTH AVENUE', x + 120, y + 11, '#cfe6ff', 'center', SMALL);
    F('rgba(4,8,24,.72)', x + 24, y + 137, 192, 15);
    const n = countNow();
    if (n > 0) txt(E.title + ' · NEXT IN ' + n, x + 120, y + 141, '#ffffff', 'center', SMALL);
    else if ((frame >> 3) % 2) txt('TO BE CONTINUED', x + 120, y + 141, '#fff6b0', 'center', SMALL);
  }
  function drawEndFrame() {
    // the real postcard, now in a film frame: sprocket strips at the sides, and THE END along the bottom
    const w = 240,
      x = Math.round((SW - w) / 2),
      y = 10;
    for (const sx of [x + 10, x + 218]) {
      F(K, sx, y + 6, 12, 148);
      for (let yy = y + 10; yy < y + 150; yy += 9) F('#d8ceb0', sx + 3, yy, 6, 5);
    }
    F('rgba(0,0,0,.72)', x + 24, y + 134, 192, 16);
    txt('THE END', x + 120, y + 138, '#ffffff', 'center', FONT);
  }

  // freeing a viewer: tell them how it ended; they look up, and go see it
  // STAND-IN (Christian rewrites): every line
  const FREE = {
    d: f => [
      ownKid()
        ? [kidName(), 'The depot didn’t stay dark. After the trains stopped, it became apartments. In 1992. People live there now.']
        : ['', 'You hold up the film. Its last frame shows the depot as it is: brick, the windows lit, curtains in them. Apartments, since 1992.'],
      [f.who, '...Apartments.'],
      ['', 'He looks up from the screen. The snow on his hat slides off all at once.'],
      [f.who, 'I’ve been standing here waiting for the last train to come back. It came back as people’s kitchens.'],
      [f.who, 'Built in 1907, that depot. I’m going to walk out to Morse Street and see which windows are lit.'],
    ],
    o: f => [
      ownKid()
        ? [kidName(), 'After opening night it kept going. Eleven hundred seats. In World War One it was an armory. It’s apartments now, right on Fifth.']
        : ['', 'You hold up the film. Its last frame shows the opera house as it is: red brick, white trim, people’s windows. An armory once. Apartments now.'],
      [f.who, 'An armory. ...And then homes.'],
      ['', 'She looks up. The snow slides off her shoulders and into the grocery bag.'],
      [f.who, 'My grandmother used to say, “To every thing there is a season.” I thought she meant the weather.'],
      [f.who, 'She meant you’re allowed to be done with a thing. These groceries have been in this bag since... I’m going home to cook.'],
    ],
    m: f => [
      ownKid()
        ? [kidName(), 'The library didn’t end. It moved up Clermont. The old building’s the county museum now, over on Superior. Both of them are open.']
        : ['', 'You hold up the film. Its last frame shows the old library as it is: the county museum now, lamps on. The library moved up Clermont.'],
      [f.who, 'Both? So the ending was... two things.'],
      ['', 'The teenager looks up. Snow falls off the backpack in a sheet.'],
      [f.who, 'I just like knowing how stuff turns out. The show never tells you. That’s the whole trick, isn’t it.'],
      [f.who, 'I’m going to the library. The real one. Up Clermont.'],
    ],
  };
  function freeViewer(f) {
    const s = S();
    say(FREE[f.k](f), () => {
      s.ep[f.k] = 3;
      delete V.spliced[f.k];
      V.leave[f.k] = 0;
      save();
      settleOne();
    });
  }
  function settleOne() {
    if (typeof tone !== 'function') return;
    [659.3, 523.3, 392].forEach((fq, i) => tone(fq, 0.5, 'triangle', 0.018, i * 0.2));
  }

  // ---------- the third one looks up: the shop's own thing comes out of the window ----------
  function finale() {
    if (solved() || !allFree()) return;
    if (DLG || mode !== 'walk') return setTimeout(finale, 400);
    chime(0.03);
    // STAND-IN (Christian rewrites)
    const L = [
      ['', 'In the shop window, every screen counts down together. Five. Four. Three. Two. One.'],
      ['', 'Nothing plays. There is nobody left in line to play it for.'],
      ['', 'Something climbs out through the glass, as if the glass were water: a kid in footie pajamas with a television for a head.'],
    ];
    if (rpg())
      say(
        L.concat([
          ['???', 'NO NO NO. ONE MORE. JUST ONE MORE. YOU CAN’T STOP NOW, NOT WHEN IT’S GETTING G—'],
        ]),
        () =>
          ask('AUTOPLAY plants itself on the curb by the door, remote held high. It will wait. It is very good at waiting.', [
            { t: 'Face it', f: () => fight(false) },
            { t: 'Not yet' },
          ])
      );
    else
      say(
        L.concat([
          ['', 'It looks at the empty curb, and at the three strips of film lying slack on the snow, and at you.'],
          ['', 'It sits down on the curb, the way a kid does when the TV is turned off.'],
        ]),
        integrate
      );
  }
  function autoTalk() {
    if (!rpg()) return integrate();
    // STAND-IN (Christian rewrites)
    ask('AUTOPLAY sits by the shop door, its screen counting down to nothing. “Again? AGAIN?”', [
      { t: 'Face it', f: () => fight(false) },
      { t: 'Not yet' },
    ]);
  }

  // ---------- the battle: AUTOPLAY ----------
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    // STAND-IN (Christian rewrites): every name and line of the foe
    const common = {
      name: 'AUTOPLAY',
      arch: 'THE CHILD WHO NEVER LETS IT END',
      boss: 1,
      need: ['classics'],
      art: 'r4_auto',
      bg: 'r4set',
      kind: 'mind',
      skills: ['r4a_0', 'r4a_1', 'r4a_2', 'r4a_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      named: 'A story that never ends isn’t generous. It just never lets you get up.',
      listen: 'Under the countdown: it’s afraid that when the show ends, everybody leaves and it’s alone in the dark.',
      freed: 'The countdown stops at a number and stays there. It is only a screen. It was only ever a screen.',
    };
    FOES.r4_auto = Object.assign({}, common, {
      lv: 2,
      guard: 3,
      m: { hp: 0.7, mag: 0.75, atk: 0.75 }, // a first storefront: a fresh LV1 kid who uses UNDERSTAND wins it reliably
      weak: ['reflect', 'step', 'question'],
      resist: ['force'],
      intro: [
        'The screens in the window light up behind it. AUTOPLAY raises its remote like a scepter.',
        '“NEXT EPISODE! IT STARTS BY ITSELF! YOU DON’T HAVE TO DO ANYTHING!”',
      ],
      rule: { countdown: 5, tell: 'NEXT EPISODE IN 5. At zero it plays one at you. REFLECT and STEP BACK slow it. LOOK UP starts it over.' },
    });
    FOES.r4_auto_big = Object.assign({}, common, {
      lv: 9,
      guard: 9,
      weak: [],
      resist: ['force', 'question'],
      intro: ['The whole season starts at once. Every screen in the shop is the same screen, and it is very big.', 'You can’t see where it ends.'],
      rule: { countdown: 2, tell: 'A whole season, back to back. You can’t outlast it. Something real might end it.' },
    });
    Object.assign(FSKILLS, {
      r4a_0: {
        name: 'PREVIOUSLY ON...',
        line: 'AUTOPLAY: “Previously on: you, sitting very still. It was GREAT.”',
        kind: 'mind',
        power: 5,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'fogged', ch: 0.15 }],
      },
      r4a_1: {
        name: 'CLIFFHANGER',
        line: 'AUTOPLAY: “Wait wait wait. You HAVE to see what happens.”',
        kind: 'mind',
        power: 5,
        tgt: 'one',
        fx: ['dmg', { k: 'status', id: 'hooked', ch: 0.15 }],
      },
      r4a_2: {
        name: 'SKIP INTRO',
        line: 'AUTOPLAY skips the part where you get ready.',
        kind: 'phys',
        power: 6,
        tgt: 'one',
        fx: ['dmg'],
      },
      r4a_big: {
        name: 'NEXT EPISODE',
        line: 'AUTOPLAY: “IT’S STARTING! IT’S STARTING! DON’T GET UP!”',
        kind: 'mind',
        power: 8,
        tgt: 'all',
        fx: ['dmg', { k: 'heal', p: 3, to: 'self' }],
        tell: 1,
      },
    });
  }
  // its size on the field: a kid-sized thing with its head (and its countdown) in view; the whole season is bigger
  extend('foeArt', function (next, u) {
    const A = next(u);
    if (!A || !u || !/^r4_auto/.test(u.id)) return A;
    const k = u.id === 'r4_auto_big' ? 1.05 : 0.78;
    return Object.assign({}, A, { w: Math.round(A.w * k), h: Math.round(A.h * k) });
  });
  // LOOK UP: in the fight after the three endings, NAME IT is replaced by looking up from the screen. Same slot, same
  // Clarity; it hits harder and starts the countdown over. It exists only in that fight and is put back after.
  if (typeof FX !== 'undefined')
    FX.r4up = function (c) {
      const t = c.t;
      if (!t || t.side !== 'f' || !t.f || !t.f.rule || !t.f.rule.countdown || t.freed) return;
      t.counter = t.f.rule.countdown;
      if (typeof pop === 'function') pop(t, 'IT STARTS OVER', '#cfe6ff');
    };
  let NAME0 = null;
  function lookOn() {
    if (typeof SKILLS === 'undefined' || !SKILLS.nameit || NAME0) return;
    NAME0 = SKILLS.nameit;
    // STAND-IN (Christian rewrites)
    SKILLS.nameit = Object.assign({}, NAME0, {
      name: 'LOOK UP',
      power: 24,
      fx: NAME0.fx.concat([{ k: 'r4up' }, { k: 'clarity', n: 1, to: 'self' }]),
      desc: 'Look up from the screen. Hits hard, starts its count over, +1 Clarity. Ends DREAD.',
    });
  }
  function lookOff() {
    if (NAME0 && typeof SKILLS !== 'undefined') SKILLS.nameit = NAME0;
    NAME0 = null;
  }
  function fight(big) {
    if (!rpg() || typeof battleStart !== 'function') return;
    const s = S();
    if (!big && allFree()) lookOn();
    else lookOff();
    const back = mode === 'inside' ? 'inside' : 'walk';
    say(
      [
        [
          '',
          big
            ? 'You sit down on the floor in front of the big screen. It starts by itself. The next one starts by itself...'
            : 'You step between the shop door and the empty curb. The screens in the window turn to watch.',
        ],
      ],
      () =>
        battleStart(
          { foes: [big ? 'r4_auto_big' : 'r4_auto'], bg: 'r4set', boss: 1, noEscape: big ? 0 : 1 },
          {
            ret: back,
            noSkip: 1,
            onEnd: lookOff,
            onWin: () => {
              s.won = 1;
              save();
              integrate();
            },
            onLose: () => {
              if (big) s.slept = (s.slept || 0) + 1;
              else s.lost++;
              save();
              if (big) {
                // wake on the sidewalk, snow on your shoulders: nothing lost
                if (G.inside) {
                  G.inside = null;
                  G.x = DOOR[0];
                  G.y = DOOR[1] + 1;
                  G.dir = 'up';
                  setMode('walk');
                }
                V.snow = Math.max(V.snow, 0.8);
              }
              // STAND-IN (Christian rewrites)
              say(
                big
                  ? [
                      ['', 'You come to on the sidewalk outside, facing the window. There is snow on your shoulders. Nothing lost but the hour.'],
                      ['', 'You couldn’t say what happened in any of it.'],
                    ]
                  : [
                      ['', 'It plays the next one, and the next. You come to on the sidewalk by the door. Nothing lost.'],
                      ['', '(AUTOPLAY waits by the door. Rest, then face it again. LOOK UP starts its count over.)'],
                    ]
              );
            },
          }
        )
    );
  }
  // the backdrop: a wall of screens in the dark, and the floor shining blue under them
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r4set') return next(kind);
    const gr = ctx.createLinearGradient(0, 0, 0, FH);
    gr.addColorStop(0, '#06080f');
    gr.addColorStop(1, '#141c34');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, SW, FH);
    const n = countNow();
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 12; i++) {
        const x = 6 + i * 31 + (row % 2) * 12,
          y = 10 + row * 26;
        if (x > SW - 26) continue;
        R(x - 1, y - 1, 26, 21, K);
        R(x, y, 24, 19, '#3a2a1a');
        const h = hash(i + row * 13, (BT.t >> 4) + i);
        const col = n === 0 ? BLUE[4] : h % 5 === 0 ? BLUE[3] : h % 3 === 0 ? BLUE[1] : BLUE[2];
        R(x + 2, y + 2, 18, 15, col);
        R(x + 21, y + 4, 2, 2, '#c8b890');
        if (h % 7 === 0) R(x + 2, y + 2 + ((BT.t >> 1) % 15), 18, 1, BLUE[4]);
      }
    R(0, 116, SW, FH - 116, '#0e1426');
    R(0, 116, SW, 2, BLUE[1]);
    // the floor: their light, smeared on it
    for (let i = 0; i < 20; i++) {
      const h = hash(i, 91),
        x = h % SW,
        y = 122 + ((h >> 5) % (FH - 128));
      R(x, y, 10 + (h % 14), 2, i % 3 ? '#1e2a4a' : '#2e4a7a');
    }
    // film unspooling across the floor
    for (let x = 0; x < SW; x += 6) {
      const y = 150 + Math.round(Math.sin(x / 40 + BT.t / 40) * 6);
      R(x, y, 6, 5, K);
      R(x + 1, y + 1, 3, 3, '#9ac4f0');
    }
  });

  // ---------- integration: the shadow heard, kept, and made one episode ----------
  function integrate() {
    const s = S(),
      name = kidName();
    settle();
    // STAND-IN (Christian rewrites): what it was for, and where it goes
    const L = [
      ['AUTOPLAY', '...You turned them around. All three of them. They looked UP.'],
      ['AUTOPLAY', 'I only wanted it never to end. When a show ends, everybody gets up and goes home, and the room goes dark, and it’s just me.'],
      ['AUTOPLAY', 'So I took the ends off. Everything stays almost over. Everybody stays.'],
      ownKid()
        ? [name, 'They didn’t go home because it ended. They went to see how it turned out. The depot’s homes. The opera house was an armory. The library’s two places now.']
        : ['', 'You think of the three last frames. Each place ended, and kept going as something else.'],
      ['AUTOPLAY', '...So an ending isn’t the lights going off. It’s the part where you get to go see.'],
      ['AUTOPLAY', 'Then make me one episode. Just one. With a beginning and a middle and an end. I’ll be good. I’ll be really, really good.'],
      ['', 'The television-headed kid folds up, smaller and smaller, into one short reel of film. On its last frame, two words: THE END.'],
      ownKid() ? [name, 'One episode. On a Friday. And then we get up.'] : ['', 'You put the reel in your pocket. It’s light. It’s finished.'],
      ['', 'In the window the screens go dark, one at a time, and then they are only glass. The shelves are only shelves, and then not even that.'],
      ['', 'The ice on the sidewalk is water. The sign over the door is just a sign board, blank and unlit, waiting for somebody’s name.'],
    ];
    say(L, () => {
      // if this ended inside the shop (a won season), step out onto the sidewalk before the shop is rebuilt empty
      if (G.inside && G.inside.f === 'room' + SB.id) {
        G.inside = null;
        G.x = DOOR[0];
        G.y = DOOR[1] + 1;
        G.dir = 'up';
        setMode('walk');
      }
      s.solved = 1;
      s.reel = 1;
      s.carry = '';
      V.path = null;
      V.spliced = {};
      for (const k of Object.keys(V.leave)) delete V.leave[k];
      // the shop's inside is built again from now on: an empty store
      try {
        delete FIG_FLOORS['room' + SB.id];
        delete ROOMS['room' + SB.id];
      } catch (e) {}
      if (rpg() && typeof partyRestore === 'function') partyRestore();
      save();
    });
  }

  // ---------- inside: the shop (and later the empty store) ----------
  if (typeof FOLKS !== 'undefined')
    FOLKS.r4_runner = {
      skin: '#e8b890',
      hair: '#2a2420',
      shirt: '#5a2a6a',
      shirt2: '#2a1a3a',
      pants: '#2a2a30',
      shoes: '#1a1a1a',
      glasses: 1,
      look: { age: 'adult', top: 'polo', hs: 'short' },
    };
  if (typeof ROOM_STYLE !== 'undefined')
    ROOM_STYLE.r4shop = [
      ['carpet', '#1c2238', '#2e3a5e'],
      ['#2a2a3a', '#4a7ab8'],
    ];
  if (typeof KIND_ZONE !== 'undefined') KIND_ZONE.r4shop = 'SHOP FLOOR';
  if (typeof TFS_IN !== 'undefined') TFS_IN.r4_runner = 'townsman'; // a plain townsman's sheet indoors until his own art is drawn
  const TV = 'ʘ', // a wall of televisions
    BIG = 'Ɐ', // the big screen at the back
    SHELF = 'ǁ', // shelves of boxed seasons
    STAND = 'ȸ'; // display stands of the same
  const R4T = new Set([TV, BIG, SHELF, STAND]);
  if (typeof ROOM_HOOK !== 'undefined')
    ROOM_HOOK[ADDR] = {
      kind: 'shop',
      get title() {
        return solved() ? '816 FIFTH AVE' : 'NEXT EPISODE';
      },
      // STAND-IN (Christian rewrites)
      get line() {
        if (!solved())
          return 'NEXT EPISODE. Every screen in the place is playing, and no two are on the same show. It smells like warm dust and popcorn.';
        if (night() && !S().night) return '816 Fifth Avenue, empty and dark. Someone is standing in the dark by the empty window.';
        return '816 Fifth Avenue. Empty. Swept. Somebody could start something here.';
      },
      zone: () => (solved() ? 'EMPTY STORE' : null),
      layout: (Fm, c) => {
        Fm.r4 = 1;
        V.room = Fm;
        const { fx0, fx1, fy0, fy1 } = c;
        if (solved()) {
          // an empty store: everything out, floor swept
          for (let v = 0; v < Fm.H; v++)
            for (let u = 0; u < Fm.W; u++) if (!'WOe D'.includes(Fm.R[v][u])) Fm.R[v][u] = '.';
          Fm.npcs = [];
          // the Showrunner, alone at night, once: no 'N' on the floor, so the cell is free whenever he isn't there
          Fm.npcs.push({
            x: fx1 - 1,
            y: fy0 + 3,
            folk: 'r4_runner',
            name: 'The Showrunner',
            talk: () => runnerNight(),
            when: () => night() && !S().night,
          });
          return;
        }
        // the stand-in shop, turned into his: dark carpet, shelves of boxed seasons, a wall of televisions, display stands
        Fm.kind = 'r4shop';
        for (let v = 0; v < Fm.H; v++)
          for (let u = 0; u < Fm.W; u++) {
            const t = Fm.R[v][u];
            if (t === 'K') Fm.R[v][u] = v === fy0 ? TV : SHELF;
            else if (t === 'G') Fm.R[v][u] = STAND;
            else if (t === 'P') Fm.R[v][u] = '.';
          }
        const mid = (fx0 + fx1) >> 1;
        for (let u = Math.max(fx0 + 1, mid - 1); u <= Math.min(fx1 - 1, mid + 2); u++) Fm.R[fy0][u] = BIG;
        // the clerk's place behind the counter is his
        const clerk = Fm.npcs.find(n => n.folk === 'clerk');
        Fm.npcs = Fm.npcs.filter(n => n.folk !== 'clerk');
        if (clerk) {
          Fm.R[clerk.y][clerk.x] = '.';
          hookNpc(Fm, 'r4_runner', clerk.x, clerk.y, () => runnerTalk(), 'The Showrunner');
        }
      },
      look: (Fm, x, y, t) => {
        if (solved()) {
          if (S().night && x === Fm.box.fx1 - 1 && y === Fm.box.fy0 + 3) {
            callSheet();
            return true;
          }
          return false;
        }
        // STAND-IN (Christian rewrites)
        const L = {
          [TV]: ['A wall of televisions, each playing the middle of something. None of them is at the beginning. None of them is near the end.'],
          [BIG]: [
            'The big screen at the back. It is counting down: ' + (countNow() || 'now') + '.',
            'Something on the other side of it is pressed right up against the glass, waiting for its cue.',
          ],
          [SHELF]: [
            [
              'Boxed seasons, glowing through the cardboard. The price tag says: THE REST OF YOUR EVENING.',
              'A shelf of boxes, every one already playing. The tag says: PREVIOUSLY-ON, SOLD BY THE POUND.',
              'Shows about Fifth Avenue. The street on the box looks like this one, but nothing on it ever finishes.',
            ][(x + y) % 3],
          ],
          [STAND]: ['A display stand of remote controls. Every one of them has one button. It says NEXT.'],
        }[t];
        if (!L) return false;
        say(L.map(s => ['', s]));
        return true;
      },
    };
  function runnerTalk() {
    const s = S();
    s.talks.r = (s.talks.r || 0) + 1;
    save();
    // STAND-IN (Christian rewrites)
    const opts = [
      {
        t: 'What do you sell?',
        f: () =>
          say([
            ['The Showrunner', 'Seasons. Whole ones. You open the box and it’s already playing. You never have to find your place.'],
            ['The Showrunner', 'The rest of your evening, by the hour. Previously-on, by the pound. And the good ones: Fifth Avenue, with a soundtrack.'],
            ['The Showrunner', 'Nothing in here ends. That’s the product.'],
          ]),
      },
      {
        t: 'Why?',
        f: () =>
          say([
            ['The Showrunner', 'Life is boring. I’m saving them from it.'],
            ['The Showrunner', 'Out there it snows, and you shovel it, and it snows again. In here it snows when it looks nice.'],
            ['', 'He stops, as if he’d meant to say something else.'],
            ['The Showrunner', '...Don’t stand in my line too long, kid. The snow piles up on you.'],
          ]),
      },
      { t: 'Watch an episode', f: watchOne },
      { t: 'Leave' },
    ];
    ask(
      s.talks.r > 1
        ? 'The Showrunner: Back already? Of course you are. Nobody ever really leaves.'
        : 'The Showrunner: Welcome in! First episode’s free. Every episode’s free, really. You just never get to the last one.',
      opts
    );
  }
  function watchOne() {
    if (rpg()) return fight(true);
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You sit down on the floor in front of the big screen. It starts by itself. The next one starts by itself.'],
      ['', 'When you look up, the snow on the shoulders of the three people outside is deeper. You couldn’t say what happened in any of it.'],
    ]);
    V.snow = Math.max(V.snow, 0.8);
  }
  function runnerNight() {
    const s = S();
    // STAND-IN (Christian rewrites)
    say(
      [
        ['The Showrunner', 'Oh. It’s you. ...Cancelled after one episode. That has to be some kind of record.'],
        ['The Showrunner', 'Life is boring, you know. I’m saving them from it.'],
        ['', 'He says it the way you say a line you have said too many times.'],
        ['The Showrunner', '...No. That’s my line. I don’t know whose it is anymore. The scripts just arrive. Typed. No name on them.'],
        ['The Showrunner', 'You’d think, in a town with a bookstore, somebody would sign their work.'],
        ['', 'He sets something down on the floor where he was standing, and goes out the door into the snow without looking back.'],
      ],
      () => {
        s.night = 1;
        save();
      }
    );
  }
  function callSheet() {
    // STAND-IN (Christian rewrites)
    say([
      ['', 'A call sheet, the kind a TV crew hands out. EPISODE 1: THE EMPTY STORE ON FIFTH. STATUS: ENDED.'],
      ['', 'WRITTEN BY: and then a blank line. Nobody filled it in.'],
      ['', 'Under it, in pencil, in a hand that isn’t his: “Good. Let them finish things.”'],
      ['', 'At the bottom: SEASON 2. The rest of the page is empty.'],
    ]);
  }
  // his things, drawn in the house palette
  extend('roomProp', function (next, Fm, t, x, y) {
    if (!R4T.has(t)) return next(Fm, t, x, y);
    if (!Fm || !Fm.r4 || solved()) return;
    const X = QX + x * 24,
      Y = QY + y * 24;
    const n = countNow();
    if (t === TV) {
      F(K, X + 1, Y + 1, 22, 20);
      F('#5a3c20', X + 2, Y + 2, 20, 18);
      const h = hh(x * 7 + y, frame >> 4);
      F(n === 0 ? BLUE[4] : h % 3 === 0 ? BLUE[3] : BLUE[2], X + 4, Y + 4, 14, 12);
      F('#c8b890', X + 19, Y + 6, 2, 2);
      F(K, X + 6, Y + 21, 2, 3);
      F(K, X + 16, Y + 21, 2, 3);
    } else if (t === BIG) {
      // draw the whole big screen once, from its left-most cell
      if (Fm.R[y] && Fm.R[y][x - 1] === BIG) return;
      let w = 1;
      while (Fm.R[y][x + w] === BIG) w++;
      const W = w * 24;
      F(K, X, Y - 8, W, 32);
      F('#2a2a30', X + 1, Y - 7, W - 2, 30);
      F(n === 0 ? BLUE[4] : BLUE[2], X + 4, Y - 4, W - 8, 22);
      for (let yy = Y - 4; yy < Y + 18; yy += 2) F('rgba(0,0,0,.18)', X + 4, yy, W - 8, 1);
      // a shape pressed up against the glass from the other side: a boxy head, two lit eyes
      F(BLUE[1], X + W / 2 - 9, Y - 2, 18, 15);
      F('#ffffff', X + W / 2 - 5, Y + 3, 3, 3);
      F('#ffffff', X + W / 2 + 3, Y + 3, 3, 3);
      F(BLUE[1], X + W / 2 - 8, Y - 9, 1, 7);
      F(BLUE[1], X + W / 2 + 7, Y - 9, 1, 7);
      txt(n ? String(n) : '▶', X + W - 12, Y + 10, '#ffffff', 'center', SMALL);
    } else if (t === SHELF) {
      F(K, X + 1, Y, 22, 24);
      F('#4a3420', X + 2, Y + 1, 20, 22);
      for (let r = 0; r < 3; r++) {
        F('#2a1c10', X + 2, Y + 7 + r * 7, 20, 1);
        for (let i = 0; i < 4; i++) {
          const h = hh(x * 31 + y * 7 + r, i);
          F(K, X + 3 + i * 5, Y + 2 + r * 7, 4, 5);
          F(['#cfe6ff', '#8ab8e8', '#4a7ab8', '#8ab8e8', '#e8a848'][h % 5], X + 4 + i * 5, Y + 3 + r * 7, 2, 3);
        }
      }
    } else if (t === STAND) {
      F(K, X + 3, Y + 6, 18, 16);
      F('#6a4a2a', X + 4, Y + 7, 16, 14);
      F('#8a6a40', X + 4, Y + 7, 16, 2);
      for (let i = 0; i < 3; i++) {
        F(K, X + 5 + i * 5, Y + 2, 4, 8);
        F('#2a2a30', X + 6 + i * 5, Y + 3, 2, 6);
        F('#c84a3a', X + 6 + i * 5, Y + 4, 2, 1);
      }
    }
  });
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    const r = next(Fm, t, x, y);
    if (Fm && Fm.r4 && !solved() && typeof qp === 'function') {
      // the screens' light moving over the carpet
      const h = hh(x * 13 + y, (frame >> 5) + x);
      if (h % 5 === 0) qp('rgba(110,170,255,.14)', x * 24, y * 24, 24, 24);
    }
    if (Fm && Fm.r4 && solved() && S().night && Fm.box && x === Fm.box.fx1 - 1 && y === Fm.box.fy0 + 3 && typeof qp === 'function') {
      // the call sheet, left on the floor where he stood
      qp(K, x * 24 + 5, y * 24 + 7, 14, 11);
      qp('#f4eedc', x * 24 + 6, y * 24 + 8, 12, 9);
      for (let i = 0; i < 3; i++) qp('#a89e80', x * 24 + 8, y * 24 + 10 + i * 2, 8, 1);
    }
    return r;
  });
  extend('roomPaint', function (next, Fm, ...a) {
    const r = next(Fm, ...a);
    if (!Fm || !Fm.r4) return r;
    if (!solved()) {
      ctx.save();
      ctx.globalAlpha = 0.08 + (countNow() === 0 ? 0.1 : 0) + 0.03 * Math.sin(frame / 4);
      ctx.fillStyle = '#6aa8ff';
      ctx.fillRect(0, 0, SW, SH);
      ctx.restore();
    } else if (Fm.box) {
      // after dark the empty store is dark: only the street lamps through the window
      if (night()) {
        ctx.save();
        ctx.fillStyle = 'rgba(6,8,22,.5)';
        ctx.fillRect(0, 0, SW, SH);
        ctx.restore();
      }
    }
    return r;
  });

  // ---------- the foe's still: drawn in code, pixel-snapped to a palette, outlined in #1a1410 ----------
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
    // cables for roots, spreading over the floor
    for (const [ax, bx] of [
      [62, 14],
      [70, 40],
      [80, 112],
      [88, 138],
      [74, 96],
    ]) {
      x.strokeStyle = '#2a2a30';
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(ax, 176);
      x.quadraticCurveTo((ax + bx) / 2, 192, bx, 186);
      x.stroke();
      rect('#5a606c', bx - 3, 183, 6, 5);
    }
    // the pajama feet and legs: light blue, three tones
    ell('#5a8ac8', 60, 176, 11, 6);
    ell('#5a8ac8', 90, 176, 11, 6);
    poly('#3a5a9a', [50, 140, 72, 140, 70, 176, 50, 176]);
    poly('#5a8ac8', [52, 140, 68, 140, 67, 172, 52, 172]);
    poly('#3a5a9a', [78, 140, 100, 140, 100, 176, 80, 176]);
    poly('#5a8ac8', [80, 140, 96, 140, 97, 172, 82, 172]);
    rect('#8ab8e8', 54, 142, 4, 28);
    rect('#8ab8e8', 82, 142, 4, 28);
    // the body: pajamas with a pattern of little stars
    poly('#3a5a9a', [44, 92, 106, 92, 104, 144, 46, 144]);
    poly('#5a8ac8', [46, 94, 100, 94, 98, 142, 48, 142]);
    for (let i = 0; i < 6; i++) rect('#cfe6ff', 52 + (i % 3) * 16, 100 + Math.floor(i / 3) * 20, 3, 3);
    // the blanket made of film, round the shoulders and trailing to one side
    poly('#2a2a30', [36, 90, 112, 90, 128, 150, 118, 156, 100, 112, 50, 112, 30, 160, 22, 152]);
    for (let i = 0; i < 9; i++) {
      rect('#cfe6ff', 40 + i * 8, 95, 5, 5);
      rect('#8ab8e8', 40 + i * 8, 104, 5, 4);
    }
    for (let i = 0; i < 5; i++) {
      rect('#8ab8e8', 31 - i * 1 + i * 0, 118 + i * 8, 4, 4);
      rect('#8ab8e8', 114 + i * 2, 118 + i * 7, 4, 4);
    }
    // the arm, holding up the remote like a scepter
    poly('#3a5a9a', [104, 96, 116, 92, 130, 58, 120, 54]);
    ell('#e8b48a', 126, 54, 6, 6);
    poly('#1a1a20', [120, 50, 132, 50, 134, 18, 122, 18]);
    rect('#2a2a30', 123, 20, 9, 28);
    rect('#c84a3a', 126, 24, 4, 4);
    rect('#cfe6ff', 125, 32, 2, 2);
    rect('#cfe6ff', 129, 32, 2, 2);
    rect('#cfe6ff', 125, 37, 2, 2);
    rect('#cfe6ff', 129, 37, 2, 2);
    // the other arm, hanging, holding the end of the film
    poly('#3a5a9a', [40, 98, 50, 98, 42, 132, 32, 130]);
    ell('#e8b48a', 36, 134, 6, 6);
    // the head: a big old television, wood cabinet, much too big for the body
    poly('#3a2614', [22, 20, 128, 20, 124, 92, 26, 92]);
    poly('#5a3c20', [25, 23, 125, 23, 121, 89, 29, 89]);
    rect('#7a5430', 27, 24, 96, 4);
    // the screen: glowing, rounded, with the countdown ring in it
    rect('#1e2a4a', 34, 30, 70, 52);
    rect('#4a7ab8', 36, 32, 66, 48);
    rect('#8ab8e8', 38, 34, 62, 44);
    x.strokeStyle = '#cfe6ff';
    x.lineWidth = 5;
    x.beginPath();
    x.arc(69, 56, 15, -Math.PI / 2, Math.PI);
    x.stroke();
    // two lit eyes in the ring, and a grin
    rect('#ffffff', 61, 50, 5, 5);
    rect('#ffffff', 73, 50, 5, 5);
    rect('#1e2a4a', 63, 63, 13, 3);
    rect('#1e2a4a', 61, 61, 2, 2);
    rect('#1e2a4a', 76, 61, 2, 2);
    for (let yy = 34; yy < 78; yy += 3) rect('#4a7ab8', 38, yy, 62, 1);
    // the knobs and the speaker grille
    ell('#c8b890', 112, 40, 5, 5);
    ell('#c8b890', 112, 56, 5, 5);
    for (let i = 0; i < 4; i++) rect('#3a2614', 107, 66 + i * 4, 10, 2);
    // rabbit-ear antennae
    x.strokeStyle = '#9aa0ac';
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(66, 20);
    x.lineTo(40, 2);
    x.moveTo(80, 20);
    x.lineTo(106, 4);
    x.stroke();
    ell('#e4e8f0', 40, 3, 3, 3);
    ell('#e4e8f0', 106, 5, 3, 3);
    // snap to the palette: hard alpha, nearest colour, then the 1 px outline round everything
    const PAL = [
      '#1a1410', '#3a2614', '#5a3c20', '#7a5430', '#c8b890', '#1e2a4a', '#3a5a9a', '#4a7ab8', '#5a8ac8',
      '#8ab8e8', '#cfe6ff', '#ffffff', '#2a2a30', '#1a1a20', '#5a606c', '#9aa0ac', '#e4e8f0', '#e8b48a', '#c84a3a',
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
        if ((xx > 0 && op[i - 1]) || (xx < W - 1 && op[i + 1]) || (yy > 0 && op[i - W]) || (yy < H - 1 && op[i + W])) {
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
    BIMG.foe.r4_auto = im;
    if (!FOE_STILLS.includes('r4_auto')) FOE_STILLS.push('r4_auto');
  })();

  return { S, V, SB, VIEW, EP, KEY: GK, finale, integrate };
})();
// =====================================================================
//  ART WAITING (ChatGPT was not reachable this round). One prompt, for AUTOPLAY's battle still:
//   "Pixel art enemy sprite, 1994 Super Nintendo JRPG in the style of Final Fantasy VI's monster stills, single figure on a
//    flat magenta (#ff00ff) background, exactly 150x196 pixels, crisp 1-pixel dark outline #1a1410 around every shape, no
//    anti-aliasing, flat 3-tone shading, palette limited to: wood cabinet #3a2614 #5a3c20 #7a5430, knob cream #c8b890,
//    screen blues #1e2a4a #4a7ab8 #8ab8e8 #cfe6ff, pajama blues #3a5a9a #5a8ac8, film black #2a2a30, steel #5a606c #9aa0ac
//    #e4e8f0, skin #e8b48a, one red #c84a3a. A small child in footie pajamas whose head is a huge old 1970s wood-cabinet
//    television set, far too big for the body, with rabbit-ear antennae; the glowing screen-face shows two square white eyes
//    and a wide grin inside a three-quarter countdown ring of light. One arm holds a plain black remote control straight up
//    like a scepter; a blanket made of a long strip of movie film (dark with pale square frames and sprocket holes) is
//    wrapped round its shoulders and trails to one side; black cables spread from its feet across the floor like roots.
//    Excited, leaning forward, not menacing. Feet on one baseline. Absolutely no letters, numbers, words, logos or brand
//    marks anywhere (the remote has no labels). Not any existing character. No shadow under the figure, no text, no
//    watermark."
// =====================================================================
