'use strict';
// =====================================================================
//  DRAFT r11-story-shadow · "The first broadcast" (game bots, round 11, Stories, Dec 14, 2026)
//  Drift stage 2 going on 3. EVERY LINE OF STORY AND NPC TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE;
//  each one carries "(Stand-in.)", which the game strips in view (pubText). THE CONSTANT VOICE is a working title.
//
//  WHAT IT IS: the week before Christmas a public-address horn is strapped to the city's traffic-signal pole at the
//  northeast corner of Fifth and Clermont (street furniture, across Clermont from the Fig Tree's door), and it plays a
//  hum: wordless, carol-like, original (synthesized below in WebAudio, quiet, scaled by the game's SOUND volume). Rings
//  of it spread over the roadway only (they are clipped to the public road and never touch a front). Townsfolk who stop
//  to listen freeze where they stand, facing the horn, snow gathering on their hats, and the street fills with still
//  listeners. The servant's best argument (villains.md): "Silence is lonely."
//  THE UNDO: real silence, and the town's real sounds, plus two true things read in person (each with a true decoy):
//    · the quiet itself: go where you can't hear it, and stand still, pressing nothing. The real sounds come back
//      (a chickadee's two notes, a shovel, the wind). Decoy: standing still inside the hum.
//    · the museum (404 Superior): the 440's whistle, on two air compressors, opens the historical society's railroad
//      picnic every summer. Decoy: the last steam engine through Antigo, 1957; the line's abandonment announced 1981.
//    · the library (617 Clermont): the town's own 1885 "program for city advancement": "Talk about it…". Decoy: the
//      same year's first ordinance, the width of the board sidewalks.
//  A MADE-UP answer costs a little: one more still listener in the street, and the foe 5% bigger.
//  A LESSER FICTION (the Sirens, Odyssey 12: wax in the ears, a man tied to the mast) quiets a line at half strength.
//  THE FIGHT (THE STORY only): THE CONSTANT VOICE. Its board says what it is playing: ON AIR (a line: answer it with
//  its own true thing) or THE HUM (don't answer and don't stop for it: GUARD, and listen past it to the town).
//  INTEGRATED, NOT DESTROYED: it folds down into a small kitchen radio with an OFF knob, and goes home with the
//  neighbour who lives alone: news and weather, then off for supper.
//  DOORS: (World) the corner is quiet; stand still there and you hear the Fig Tree's own door bell and the street.
//  (Stories) in the horn, a program log in a tall slanting pencil hand: the next broadcast is the board meeting.
//
//  RULES KEPT: draft state only in localStorage 'unwritten-draft-r11-story-shadow', tied to G.started. No real clock or
//  calendar gate. No business, school, church, the post office or the newspaper is touched or a villain; nothing at
//  802 or 808. No real person. No new image files: all art in code on whole pixels, 1 px #1a1410 ink, flat 3 tones.
// =====================================================================
const DRAFT_R11SA = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof TOWN === 'undefined') return null;
  const LK = 'unwritten-draft-r11-story-shadow';
  const K = '#1a1410';
  const FOE = 'r11a_voice';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => [l[0], SI(l[1])]), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);

  // ---------- where things are (walking cells; world cells for drawing) ----------
  // the city's traffic-signal pole at the northeast corner of Fifth and Clermont; the horn is strapped near its top
  const POLE = { x: 754.62, y: 956.08, cell: [754, 955] };
  const HORN_UP = 37; // screen px above the pole's foot
  const HEAR = 26; // cells: beyond this the hum is gone (the quiet)
  const FREEZE = 13; // cells: townsfolk this close stop to listen
  // the public roadway only (rings are drawn only here): Fifth from the 800/802 line east (never in front of 802/808), and
  // Clermont north and south
  const onRoad = (x, y) => (y >= 956.45 && y <= 960.05 && x >= 748.5 && x <= 776) || (x >= 751.35 && x <= 754.45 && y >= 936 && y <= 972);
  // the still listeners: road cells only, in Clermont and the intersection and east of it (never a sidewalk, a crosswalk,
  // or anywhere in front of 802/808)
  const SPOTS = [
    [752, 951],
    [753, 948],
    [753, 958],
    [752, 945],
    [757, 958],
    [752, 963],
    [760, 957], // the made-up answers' extra listeners
    [753, 966],
    [758, 959],
  ];
  const BASE_N = 6;

  // ---------- the broadcast's three lines (STAND-IN: Christian rewrites every line) ----------
  const CLAIMS = [
    {
      id: 'lonely',
      label: '“Silence is lonely”',
      line: '“Nobody should have to sit in the quiet by themselves. Not this week. Not any week. Stay a while; I’ll keep it filled for you, all night if you like. Silence is lonely.”',
      board: '“SILENCE IS LONELY”',
      right: 'quiet',
      cmd: 'THE QUIET ISN’T EMPTY',
    },
    {
      id: 'voice',
      label: '“This town has no voice of its own”',
      line: '“Little towns go quiet. The trains stopped. The mills stopped. Nobody here makes a sound for anybody anymore. Let me be the town’s voice. I don’t mind.”',
      board: '“NO VOICE OF ITS OWN”',
      right: 'whistle',
      cmd: 'THE WHISTLE STILL BLOWS',
    },
    {
      id: 'talk',
      label: '“Nobody talks here anymore”',
      line: '“Everybody’s tired. Nobody has to make conversation now. Just stand here and listen with your neighbours. I’ll do the talking for all of you.”',
      board: '“NOBODY TALKS HERE”',
      right: 'creed',
      cmd: 'TALK ABOUT IT',
    },
  ];
  // ---------- what is true, and where it is found ----------
  const FACTS = {
    quiet: { src: 'quiet', t: 'What the quiet holds', s: '' }, // filled in by what you actually heard
    inhum: { src: 'quiet', t: 'Standing still in the hum', s: 'You stood still where you could hear it. That wasn’t quiet. It was the hum, with you standing in it.' },
    whistle: { src: 'mus', t: 'The 440’s whistle', s: 'The museum’s 440 locomotive still has its whistle. It ran on steam; now two air compressors blow it, and every summer it opens the historical society’s railroad picnic. (The Daily Journal, July 2015: about two hundred people, a band playing in front of the engine.)' },
    last: { src: 'mus', t: 'The last steam engine', s: 'The last steam engine went through Antigo in 1957. In 1981 the North Western announced it would abandon the line through town.' },
    creed: { src: 'lib', t: 'The 1885 program', s: 'The new city’s 1885 “program for city advancement,” in the town’s own words: “Talk about it… Don’t be a knocker… Be courteous to strangers…”' },
    walks: { src: 'lib', t: 'The first ordinance', s: 'The new city’s very first ordinance, in 1885, set the width of the board sidewalks.' },
  };
  const SRC = { quiet: 'The quiet', mus: 'The museum', lib: 'The library' };
  // STAND-IN (Christian rewrites): why a true thing slides off the wrong line
  const SLIDE = {
    inhum: 'You hold out what you did: you stood still. But you stood still inside it. The hum takes that as a yes, and swells.',
    last: 'True: 1957, and 1981. And it is exactly the story the horn is telling. The hum swells a little, pleased.',
    walks: 'True, and the very same year. Sidewalks wide enough to stop on. But a width isn’t a conversation. The hum doesn’t dip.',
  };

  // ---------- draft state: its own key, tied to the save it was played in ----------
  const blank = () => ({ woke: {}, nb: 0, facts: {}, done: {}, fable: {}, made: 0, seen: 0, met: 0, solved: 0, won: 0, lost: 0, log: 0, heard: '', quietAt: 0, bell: 0 });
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
  const distHorn = () => (G ? Math.hypot(G.x + 0.5 - POLE.x, G.y + 0.5 - POLE.y) : 999);
  const humOn = () => !solved();

  // how many still listeners stand in the street: six, one more per made-up answer (up to three), two fewer per line
  // answered with the truth, one fewer per line quieted with the story
  function stillN() {
    if (solved()) return 0;
    const s = S();
    const tr = CLAIMS.filter(c => s.done[c.id]).length,
      fb = CLAIMS.filter(c => s.fable[c.id] && !s.done[c.id]).length;
    return Math.max(0, Math.min(SPOTS.length, BASE_N + Math.min(3, s.made) - 2 * tr - fb));
  }
  // listeners released this session walk off; not saved (it's only the moment after you answer)
  // a listener is in the road if it is among the first stillN() and nobody has stood quietly beside it (folded in)
  const shown = i => i < stillN() && !(S().woke || {})[i];
  const GONE = []; // {i, at}
  let lastN = null;

  // ---------- the people standing in the road: real townsfolk records, copied and set down here ----------
  let CLONES = null;
  function clones() {
    if (CLONES) return CLONES;
    CLONES = [];
    if (typeof TF === 'undefined' || !TF.length) return CLONES;
    let adults = TF.filter(n => n.env & TFE.DOWNTOWN);
    try {
      adults = adults.filter(n => {
        const a = tfLook(n).age;
        return a === 'adult' || a === 'elder';
      });
    } catch (e) {}
    if (adults.length < SPOTS.length) adults = TF.slice(0, 40);
    SPOTS.forEach(([cx, cy], i) => {
      const src = adults[(i * 37 + 11) % adults.length];
      const n = Object.assign({}, src, { id: 'r11a_l' + i, x: cx, y: cy, hx: cx, hy: cy, r: 0, t: 0, mx: 0, my: 0, talking: false, r11i: i });
      CLONES.push(n);
    });
    return CLONES;
  }
  // which way to face the horn from a cell
  function faceHorn(x, y) {
    const dx = POLE.x - (x + 0.5),
      dy = POLE.y - 1 - (y + 0.5);
    return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
  }
  // real townsfolk near the horn: frozen while it plays, unless a hand on the shoulder woke them this session
  const WOKE = new Set();
  const frozenTf = n => n && n.tf && n.r11i == null && outside() && humOn() && S().seen && !WOKE.has(n.id) && Math.hypot(n.x + 0.5 - POLE.x, n.y + 0.5 - POLE.y) < FREEZE;
  const stillClone = n => n && n.r11i != null;

  extend('tfUpdate', function (next) {
    const r = next.apply(this, arguments);
    try {
      if (outside() && humOn() && S().seen)
        tfIn(Math.floor(POLE.x) - FREEZE - 2, Math.floor(POLE.y) - FREEZE - 2, Math.floor(POLE.x) + FREEZE + 2, Math.floor(POLE.y) + FREEZE + 2, n => {
          if (!frozenTf(n) || n.talking) return;
          n.wait = 120;
          n.t = 0;
          n.mx = n.my = 0;
        });
    } catch (e) {}
    return r;
  });
  // the still listeners go into the same prop list as the townsfolk, so they sort by depth with the kid and the street
  if (typeof tfProps === 'function') {
    extend('tfProps', function (next) {
      const out = next.apply(this, arguments);
      try {
        if (!outside()) return out;
        const L = clones(),
          n = stillN();
        if (lastN != null && n < lastN) for (let i = n; i < lastN; i++) GONE.push({ i, at: frame });
        lastN = n;
        for (let i = 0; i < L.length; i++) {
          const c = L[i];
          const g = GONE.find(q => q.i === i && frame - q.at < 420);
          if (shown(i) && !g) {
            c.x = SPOTS[i][0];
            c.y = SPOTS[i][1];
            c.t = 0;
            c._d = faceHorn(c.x, c.y);
            c._f = c.flip;
            c.r11walk = 0;
            out.push({ k: 'tf', n: c, x: c.x + 0.5, y: c.y + 1 });
          } else if (g) {
            // released: shake off the snow and walk away, up or down Clermont or along Fifth, a step every 20 frames
            const age = frame - g.at,
              steps = Math.floor(age / 20),
              frac = (age % 20) / 20;
            const [sx, sy] = SPOTS[i],
              inClermont = sx >= 751 && sx <= 754,
              dir = inClermont ? (sy < 956 ? 'up' : 'down') : 'right';
            const ux = dir === 'left' ? -1 : dir === 'right' ? 1 : 0,
              uy = dir === 'up' ? -1 : dir === 'down' ? 1 : 0;
            c.x = sx + ux * steps;
            c.y = sy + uy * steps;
            c.t = 1 - frac;
            c.mx = -ux;
            c.my = -uy;
            c.r11walk = 1;
            out.push({ k: 'tf', n: c, x: c.x + c.mx * c.t + 0.5, y: c.y + c.my * c.t + 1 });
          }
        }
      } catch (e) {}
      return out;
    });
  }
  // draw a frozen person: no breath, facing the horn, snow on the hat and shoulders
  extend('drawTf', function (next, p) {
    const n = p && p.n;
    let still = false;
    try {
      still = (stillClone(n) && !n.r11walk) || frozenTf(n);
      if (still && frozenTf(n)) {
        n._d = faceHorn(n.x, n.y);
        n._f = n.flip;
      }
    } catch (e) {}
    if (!still) return next(p);
    const _if = SPR.idleFrame;
    SPR.idleFrame = () => 0;
    try {
      next(p);
    } finally {
      SPR.idleFrame = _if;
    }
    try {
      snowCap(n, Math.round(p.x * T), Math.round(p.y * T) - 1);
    } catch (e) {}
  });
  function snowCap(n, x, y) {
    let h = 42;
    try {
      const pk = typeof tfsPick === 'function' ? tfsPick(n) : null;
      if (pk && pk.d) h = Math.round(pk.d.ch * (TFS_K / TFS_HI)) - 5;
    } catch (e) {}
    const b = y - h; // the top of the hat: a little mound of snow sits on it, ink round the outside
    const rows = [
      [-3, 6],
      [-5, 10],
      [-6, 12],
    ];
    rows.forEach(([dx, w], i) => R(x + dx - 1, b - 3 + i, w + 2, 1, K));
    R(x - 6, b, 12, 1, K);
    rows.forEach(([dx, w], i) => R(x + dx, b - 2 + i, w, 1, i === 2 ? '#c8d0dc' : '#f4f6fa'));
  }
  // the still listeners stand on their cells (the road is wide; every sidewalk and crossing stays open)
  extend('solidM', function (next, mx, my) {
    try {
      if (typeof G !== 'undefined' && G && !G.inside && !solved()) {
        for (let i = 0; i < SPOTS.length; i++) if (shown(i) && SPOTS[i][0] === mx && SPOTS[i][1] === my) return true;
      }
    } catch (e) {}
    return next(mx, my);
  });

  // ---------- drawing the horn and the rings (screen space, whole pixels) ----------
  const scr = (x, y) => [Math.round((x - camX) * T), Math.round((y - camY) * T)];
  const on = (X, Y, m) => X > -m && X < SW + m && Y > -m && Y < SH + m;
  const MET = ['#4a4e56', '#7a808a', '#aab0ba'];
  const GLOW = ['#c8a050', '#f0d080', '#fff4c8'];
  function horn() {
    const [PX, PY] = scr(POLE.x, POLE.y);
    if (!on(PX, PY, 80)) return;
    const X = PX - 3,
      Y = PY - HORN_UP; // the mouth's centre
    // the strap round the pole and a bracket
    R(PX - 2, Y - 3, 5, 7, K);
    R(PX - 1, Y - 2, 3, 5, MET[0]);
    R(X + 1, Y - 1, 4, 3, K);
    // the horn: a cone opening west, toward the corner and the Fig Tree's door; 12 px long, 3 px to 11 px across
    for (let i = 0; i <= 12; i++) {
      const half = 1 + Math.round(i * 0.38),
        cx = X - i;
      R(cx, Y - half - 1, 1, half * 2 + 3, K);
    }
    for (let i = 1; i <= 11; i++) {
      const half = 1 + Math.round(i * 0.38),
        cx = X - i;
      R(cx, Y - half, 1, half * 2 + 1, MET[1]);
      R(cx, Y - half, 1, 1, MET[2]);
      R(cx, Y + half, 1, 1, MET[0]);
    }
    // the mouth: dark inside, lit rim while it plays
    R(X - 12, Y - 5, 1, 11, humOn() ? GLOW[1] : MET[2]);
    R(X - 11, Y - 3, 1, 7, MET[0]);
    if (humOn()) R(X - 13, Y - 1, 1, 3, GLOW[2]);
    // the wire down the pole
    R(PX + 2, Y, 1, 24, K);
    if (solved()) {
      // snow settles in the quiet horn
      R(X - 11, Y - 5, 8, 1, '#f4f6fa');
    }
  }
  // the rings: one every 80 frames, growing to about ten cells, dashed, drawn only where they lie over the road
  function rings() {
    if (!humOn()) return;
    const [PX, PY] = scr(POLE.x, POLE.y);
    if (!on(PX, PY, 360)) return;
    const X = PX - 15,
      Y = PY - HORN_UP;
    const [KX, KY] = scr(G.x + 0.5, G.y + 1);
    const quiet = CLAIMS.filter(c => !live(c)).length; // each answered line takes a ring away
    const nR = Math.max(1, 3 - quiet);
    for (let k = 0; k < nR; k++) {
      const age = (frame + k * 80) % 240,
        r = Math.round(10 + age * 1.3);
      const steps = Math.max(24, Math.round(r * 2.2));
      for (let j = 0; j < steps; j++) {
        if (j % 3 === 2) continue;
        const a = (j / steps) * Math.PI * 2;
        const x = Math.round(X + Math.cos(a) * r),
          y = Math.round(Y + Math.sin(a) * r * 0.62) + 30; // flattened onto the ground, centred under the horn's reach
        const wx = camX + x / T,
          wy = camY + y / T;
        if (!onRoad(wx, wy)) continue;
        if (Math.abs(x - KX) < 11 && y > KY - 50 && y < KY + 4) continue; // never over the kid
        R(x, y + 1, 2, 1, K);
        R(x, y, 2, 1, age < 120 ? GLOW[2] : GLOW[1]);
      }
    }
  }
  // the made-up answers' and the story's marks at the pole's foot
  function marks() {
    const s = S();
    const [PX, PY] = scr(POLE.x, POLE.y);
    if (!on(PX, PY, 40)) return;
    if (CLAIMS.some(c => s.fable[c.id] && !s.done[c.id])) {
      // a coil of rope (the mast) and a lump of wax
      R(PX + 3, PY - 4, 8, 5, K);
      R(PX + 4, PY - 3, 6, 3, '#b8966a');
      R(PX + 5, PY - 2, 4, 1, '#8a6a44');
      R(PX + 11, PY - 2, 3, 3, K);
      R(PX + 12, PY - 1, 1, 1, '#f0e0a0');
    }
  }
  extend('drawTownLabels', function (next, cx, cy) {
    next(cx, cy);
    if (!outside()) return;
    try {
      rings();
      horn();
      marks();
    } catch (e) {}
  });

  // ---------- the hum (WebAudio, original, quiet; scaled by the game's SOUND volume) ----------
  // An original melody in D major, 3/4, about 66 to the minute: two four-bar phrases and a bar's breath. Hummed: a
  // triangle through a low-pass with a slow vibrato, and a soft held chord under it. No carol, no words.
  const MEL = [
    [69, 1], [66, 1], [67, 1], [69, 2], [74, 1], [71, 1], [69, 1], [66, 1], [64, 3],
    [66, 1], [67, 1], [69, 1], [71, 2], [67, 1], [66, 1], [64, 1], [61, 1], [62, 3],
    [0, 3],
  ];
  const CHD = [[50, 57, 62], [50, 57, 62], [43, 55, 59], [45, 52, 61], [50, 57, 62], [43, 55, 59], [45, 52, 61], [50, 57, 62], [50, 57, 62]];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const BEAT = 60 / 66;
  const HUM = { g: null, lp: null, next: 0, i: 0, bar: 0, beatInBar: 0 };
  function humGain() {
    if (typeof AC === 'undefined' || !AC || AC.state !== 'running' || typeof SET === 'undefined') return 0;
    if (!SET.music || SET.sfxVol <= 0.001) return 0; // MUSIC OFF or SOUND 0: no hum
    if (!outside() || !humOn() || QUIET_UNTIL > Date.now()) return 0;
    const d = distHorn();
    if (d >= HEAR) return 0;
    const p = 1 - d / HEAR;
    return 0.05 * SET.sfxVol * p * p;
  }
  function humTick() {
    try {
      if (typeof AC === 'undefined' || !AC) return;
      if (!HUM.g) {
        HUM.g = AC.createGain();
        HUM.g.gain.value = 0;
        HUM.lp = AC.createBiquadFilter();
        HUM.lp.type = 'lowpass';
        HUM.lp.frequency.value = 820;
        HUM.lp.connect(HUM.g);
        HUM.g.connect(AC.destination);
      }
      const tgt = humGain();
      HUM.g.gain.setTargetAtTime(tgt, AC.currentTime, 0.4);
      if (tgt <= 0.0001) {
        HUM.next = 0;
        return;
      }
      const now = AC.currentTime;
      if (HUM.next < now) HUM.next = now + 0.1;
      while (HUM.next < now + 1.2) {
        const [m, b] = MEL[HUM.i];
        const dur = b * BEAT;
        if (HUM.beatInBar === 0) chord(CHD[HUM.bar % CHD.length], HUM.next, 3 * BEAT);
        if (m) humNote(m, HUM.next, dur);
        HUM.next += dur;
        HUM.beatInBar += b;
        while (HUM.beatInBar >= 3) {
          HUM.beatInBar -= 3;
          HUM.bar++;
        }
        HUM.i = (HUM.i + 1) % MEL.length;
        if (HUM.i === 0) {
          HUM.bar = 0;
          HUM.beatInBar = 0;
        }
      }
    } catch (e) {
      HUM.err = String(e);
    }
  }
  function humNote(m, t, d) {
    const o = AC.createOscillator(),
      g = AC.createGain(),
      v = AC.createOscillator(),
      vg = AC.createGain();
    o.type = 'triangle';
    o.frequency.value = hz(m);
    v.frequency.value = 5.2;
    vg.gain.value = hz(m) * 0.006;
    v.connect(vg);
    vg.connect(o.frequency);
    o.connect(g);
    g.connect(HUM.lp);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.12);
    g.gain.setValueAtTime(0.45, t + d * 0.7);
    g.gain.linearRampToValueAtTime(0.0001, t + d * 0.98);
    o.start(t);
    v.start(t);
    o.stop(t + d);
    v.stop(t + d);
  }
  function chord(ms, t, d) {
    for (const m of ms) {
      const o = AC.createOscillator(),
        g = AC.createGain();
      o.type = 'sine';
      o.frequency.value = hz(m);
      o.connect(g);
      g.connect(HUM.lp);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.4);
      g.gain.linearRampToValueAtTime(0.0001, t + d);
      o.start(t);
      o.stop(t + d + 0.02);
    }
  }
  setInterval(humTick, 250);
  // near the horn the town's own recorded music thins under the hum (only while it plays, only under this flag)
  if (typeof recTick === 'function' && typeof REC !== 'undefined') {
    extend('recTick', function (next) {
      const r = next.apply(this, arguments);
      try {
        if (outside() && humOn() && S().seen) {
          const d = distHorn();
          if (d < HEAR) {
            const k = 0.35 + 0.65 * (d / HEAR);
            for (const id in REC.el) REC.el[id].volume = Math.max(0, Math.min(1, REC.el[id].volume * k));
          }
        }
        if (QUIET_UNTIL > Date.now()) for (const id in REC.el) REC.el[id].volume = 0;
      } catch (e) {}
      return r;
    });
  }
  let QUIET_UNTIL = 0;
  // the real sounds, made quietly in code: a chickadee's two whistled notes (the second lower), a shovel on a walk, the
  // wind; at the solved corner, the bell over the Fig Tree's door
  function noise(t, d, f, q, v) {
    const n = Math.floor(AC.sampleRate * d),
      buf = AC.createBuffer(1, n, AC.sampleRate),
      a = buf.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
    const s = AC.createBufferSource(),
      bp = AC.createBiquadFilter(),
      g = AC.createGain();
    s.buffer = buf;
    bp.type = 'bandpass';
    bp.frequency.value = f;
    bp.Q.value = q;
    s.connect(bp);
    bp.connect(g);
    g.connect(AC.destination);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + d * 0.3);
    g.gain.linearRampToValueAtTime(0.0001, t + d);
    s.start(t);
  }
  function whistle(t, f0, f1, d, v) {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.linearRampToValueAtTime(f1, t + d);
    o.connect(g);
    g.connect(AC.destination);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.04);
    g.gain.setValueAtTime(v, t + d - 0.06);
    g.gain.linearRampToValueAtTime(0.0001, t + d);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function realSounds(kind) {
    try {
      if (typeof AC === 'undefined' || !AC || AC.state !== 'running' || typeof SET === 'undefined') return;
      const v = SET.sfxVol;
      if (v <= 0.001) return;
      QUIET_UNTIL = Date.now() + 9000;
      const t = AC.currentTime + 0.6;
      noise(t, 3.2, 380, 0.6, 0.035 * v); // wind
      whistle(t + 1.4, 4000, 3950, 0.32, 0.018 * v); // fee-
      whistle(t + 1.8, 3480, 3440, 0.36, 0.016 * v); // -bee
      for (let i = 0; i < 2; i++) noise(t + 3.4 + i * 0.8, 0.5, 1600, 2.5, 0.04 * v); // a shovel on a walk, twice
      if (kind === 'bell') [1568, 2093].forEach((f, i) => whistle(t + 5 + i * 0.05, f, f, 0.9, 0.012 * v)); // the door bell
    } catch (e) {}
  }

  // ---------- the quiet: stand still, out of earshot, pressing nothing ----------
  let lastInput = Date.now(),
    stillAt = null,
    stillSince = 0,
    hummedOnce = 0;
  ['keydown', 'pointerdown', 'touchstart', 'mousedown'].forEach(ev =>
    addEventListener(ev, () => {
      lastInput = Date.now();
    }, { capture: true, passive: true })
  );
  const QUIET_MS = 5000;
  // STAND-IN (Christian rewrites): what the quiet holds, by the game's own sky and season
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  function heardNow() {
    const night = typeof SKY !== 'undefined' && SKY.d > 0.5;
    const snow = typeof SKY !== 'undefined' && SKY.phase === 'snow';
    const L = [];
    L.push(night ? 'the wind, moving over the roofs' : 'the wind, coming down the street');
    L.push('a chickadee, somewhere close: two whistled notes, the second one lower');
    L.push(snow ? 'a shovel scraping a walk, a block over' : 'somebody’s footsteps, a block over');
    L.push(night ? 'a car door, far off, and then nothing' : 'a car going by slow, tires on the street');
    L.push('your own breath');
    return L;
  }
  function quietCheck() {
    if (!outside() || DLG || solved()) {
      stillAt = null;
      return;
    }
    const s = S();
    if (!s.met) return;
    const key = G.x + ',' + G.y;
    if (stillAt !== key) {
      stillAt = key;
      stillSince = Date.now();
      return;
    }
    const idle = Math.min(Date.now() - stillSince, Date.now() - lastInput);
    if (idle < QUIET_MS) return;
    stillSince = Date.now() + 60000; // don't fire again while standing here
    const d = distHorn();
    if (d >= HEAR && live(claim('lonely')) && !s.facts.quiet) {
      const L = heardNow();
      FACTS.quiet.s = 'You stood still where it couldn’t reach, and the quiet wasn’t empty: ' + L.join('; ') + '.';
      s.heard = FACTS.quiet.s;
      s.facts.quiet = 1;
      save();
      realSounds();
      sa([
        ['', 'You stand still. You don’t press anything. For a while there is nothing at all.'],
        ['', 'Then, one at a time. ' + L.slice(0, 4).map(cap).join('. ') + '.'],
        ['', 'And ' + L[4] + '. The quiet was full the whole time.'],
        ['', '(You write it in your notes: What the quiet holds.)'],
      ]);
    } else if (d < 14 && !hummedOnce && !s.facts.inhum && live(claim('lonely'))) {
      hummedOnce = 1;
      s.facts.inhum = 1;
      save();
      sa([
        ['', 'You stand still. The hum fills the space you made, gently, like warm water. Your boots feel heavy. It would be easy to stay.'],
        ['', 'You make yourself take a step. That wasn’t quiet. It was the hum, with you standing in it.'],
        ['', '(You write it in your notes: Standing still in the hum.)'],
      ]);
    }
  }

  // ---------- folded in from the rival draft: once a line is answered, standing quietly beside a still listener wakes
  // them for good. Their own voice, then what they do, then they walk off. (STAND-IN: Christian rewrites every line.)
  const WAKE = [
    ['A retired teacher', 'Forty years of telling kids to settle down, and I forgot what it sounds like when they do. Like this.', 'They brush off their hat and head up Clermont toward the library.'],
    ['A man in a feed cap', 'Rosary’s in my pocket. Haven’t said one in a while with that thing going. Quiet enough now.', 'They walk off slowly up Clermont, one hand in the pocket.'],
    ['A woman with a cart', 'Shabbat comes Friday whether anybody turns anything off or not. I’d better go turn things off.', 'They push the cart away down Clermont, toward home.'],
    ['A young man in coveralls', 'Huh. You can hear somebody’s furnace going. And a bird. When did that start?', 'They grin at nobody and walk off east along Fifth, listening.'],
    ['An older woman', 'My husband hummed. Off-key, all day. That thing was too perfect. That’s how I should have known.', 'They walk off up Clermont, humming something of their own, off-key.'],
    ['A teenager with a phone', 'I was going to record it. Then I just… didn’t. Weird.', 'They put the phone away and jog off down Clermont.'],
    ['A man in a parka', 'Subhan Allah. Somebody could have called the prayer, for all I heard.', 'They walk off east along Fifth, a little faster.'],
    ['A woman in scrubs', 'Night shift in three hours. I was going to sleep. Still am.', 'They walk off down Clermont toward their car, not turning anything on.'],
    ['A farmer in town for parts', 'That’s a chickadee. Two notes, the second one lower. My dad taught me that.', 'They walk off east along Fifth, whistling it back, badly.'],
  ];
  let besideAt = null,
    besideSince = 0;
  function wakeCheck() {
    if (!outside() || DLG || solved()) {
      besideAt = null;
      return;
    }
    const s = S();
    if (!CLAIMS.some(c => s.done[c.id])) return;
    let i = -1;
    for (let k = 0; k < SPOTS.length; k++) if (shown(k) && Math.abs(SPOTS[k][0] - G.x) + Math.abs(SPOTS[k][1] - G.y) === 1) i = k;
    if (i < 0) {
      besideAt = null;
      return;
    }
    const key = i + ',' + G.x + ',' + G.y;
    if (besideAt !== key) {
      besideAt = key;
      besideSince = Date.now();
      return;
    }
    const need = Object.keys(s.woke).length ? 1500 : 3000; // the first one takes a moment; after that you know how
    if (Math.min(Date.now() - besideSince, Date.now() - lastInput) < need) return;
    besideAt = null;
    s.woke[i] = 1;
    save();
    GONE.push({ i, at: frame });
    const W = WAKE[i % WAKE.length];
    sa([
      ['', Object.keys(s.woke).length === 1 ? 'You stand beside them and don’t say anything. The hum turns over. Under it, faintly, the street. Their eyes open.' : 'You stand beside them, quiet. Their eyes open.'],
      [W[0], W[1]],
      ['', W[2]],
    ]);
  }

  // ---------- first sight, at the bookstore's door ----------
  extendMethod(MODES.walk, 'update', function (next) {
    try {
      const s = S();
      if (!s.seen && !DLG && mode === 'walk' && G && !G.inside && !solved()) {
        const fig = BLD[TOWN.fig];
        if (fig && Math.abs(G.x - fig.door[0]) < 6 && Math.abs(G.y - fig.door[1]) < 4) {
          s.seen = 1;
          save();
          sa([
            ['', 'Across Clermont, somebody has strapped a loudspeaker horn to the signal pole, high up, pointed at the corner. It is playing something.'],
            ['', 'A hum. No words. It sounds like a Christmas song you almost know, slow, in three, and you can’t place it, and you want to stay until you can.'],
            ['', 'People in the street have stopped to listen. They aren’t moving. Snow is settling on their hats.'],
          ]);
        }
      }
      quietCheck();
      wakeCheck();
    } catch (e) {}
    return next.call(this);
  });

  // ---------- facing the pole ----------
  const nearPole = (x, y) => x >= 753 && x <= 755 && y >= 954 && y <= 957;
  extend('lookAt', function (next, x, y) {
    if (!outside()) return next(x, y);
    try {
      if (typeof figDoorAt === 'function' && figDoorAt(x, y)) return next(x, y);
      // a still listener in the road: a hand on the shoulder
      if (!solved()) {
        for (let i = 0; i < SPOTS.length; i++) if (shown(i) && SPOTS[i][0] === x && SPOTS[i][1] === y) return listenerTouch(i);
      }
      if (typeof npcAt === 'function' && npcAt(x, y)) return next(x, y);
      if (typeof tfAt === 'function' && tfAt(x, y)) return next(x, y);
      const tb = typeof bAt === 'function' ? bAt(x, y) : null;
      const isDoor = tb && tb.door && tb.door[0] === x && tb.door[1] === y;
      if (!isDoor && (nearPole(x, y) || nearPole(G.x, G.y))) return poleMenu();
    } catch (e) {}
    return next(x, y);
  });
  // STAND-IN: one hand isn't enough against a whole broadcast
  function listenerTouch(i) {
    sa([
      ['', 'They are humming along under their breath, eyes half shut, snow on their hat. You put a hand on their shoulder.'],
      ['', 'They blink. They look at you, and smile, as if you had just come in from somewhere far. “Oh. Hi.” Then the next phrase comes round, and their eyes go soft again.'],
      ['', '(One hand on one shoulder isn’t enough against the whole broadcast. Something has to answer what it’s saying.)'],
    ]);
  }
  function poleMenu() {
    const s = S();
    if (solved()) return afterMenu();
    const first = !s.met;
    if (!s.met) {
      s.met = 1;
      s.nb = 1;
      save();
    }
    if (allAnswered()) return rise();
    if (first)
      return sa(
        [
          ['', 'At the foot of the pole an older neighbour stands with their eyes shut. Not frozen: listening on purpose, snow on their scarf.'],
          ['THE NEIGHBOUR', 'Don’t you take that away. I live alone. Some days that’s the only voice I hear.'],
        ],
        poleMenu
      );
    sa(
      [
        ['', 'The city’s signal pole, with a loudspeaker horn strapped to it. The hum comes out warm and close, as if it were meant for you. Between phrases, a voice, low and kind, like somebody on the radio late at night.'],
        ['THE VOICE', 'Evening. Or morning. It doesn’t matter, does it? I’m on either way.'],
      ],
      () => {
        const L = CLAIMS.filter(live);
        if (!L.length) return rise();
        qa('Between the phrases, it says:', L.map(c => ({ t: c.label, f: () => lineMenu(c) })).concat([
          { t: 'Just stand and listen', f: listenTrap },
          { t: 'Leave it' },
        ]));
      }
    );
  }
  // the hum's pull, shown once: nothing is lost, but you feel what the people in the street feel
  function listenTrap() {
    sa([
      ['', 'You stand and listen. It is lovely. It turns over and comes round again, and every time it comes round you are sure you nearly have the name of it.'],
      ['', 'When you come to, there is snow on your shoulders. A minute went. Maybe ten. Nobody in the street has moved.'],
      ['THE VOICE', 'See? Isn’t that better than the quiet?'],
    ]);
  }
  function lineMenu(c) {
    sa([['THE VOICE', c.line]], () =>
      qa('What do you do with it?', [
        { t: 'Answer it with something true', f: () => tellMenu(c) },
        { t: 'Say something that sounds right', f: () => made(c) },
        { t: 'Tell it a story instead', f: () => fable(c) },
        { t: 'Leave it' },
      ])
    );
  }
  const held = () => Object.keys(FACTS).filter(id => S().facts[id]);
  function tellMenu(c) {
    const h = held();
    if (!h.length)
      return sa([
        ['', 'You don’t know one true thing that answers it. Only how nice it sounds.'],
        ['', 'Maybe go where you can’t hear it, and stand still a while. The museum on Superior keeps the town’s old engine. The library, up Clermont, keeps the town’s old papers.'],
      ]);
    const srcs = Object.keys(SRC).filter(k => h.some(id => FACTS[id].src === k));
    qa(
      'Which of your notes?',
      srcs
        .map(k => ({
          t: SRC[k],
          f: () => qa(SRC[k] + ':', h.filter(id => FACTS[id].src === k).map(id => ({ t: FACTS[id].t, f: () => tell(c, id) })).concat([{ t: 'Back', f: () => tellMenu(c) }])),
        }))
        .concat([{ t: 'Never mind' }])
    );
  }
  // STAND-IN (Christian rewrites): what happens when a line is answered
  const BACK = {
    lonely: 'The hum goes on, but thinner, as if a window had opened somewhere behind it. Two people in the road blink, look at each other, and laugh, embarrassed, brushing the snow off their hats. They walk off together, talking about nothing.',
    voice: 'For a second, in your head, the whistle sounds over the hum: loud, ugly, glad, everybody’s at once. The horn falters. Two of the listeners shake the snow off and head off toward Superior, arguing about what year the picnic had the good band.',
    talk: '“Talk about it.” You say it out loud, to the street, and feel silly, and say it again. The listener nearest you says, “About what?” and then they are talking, and then two of them are walking off, still talking.',
  };
  function tell(c, id) {
    const s = S(),
      F2 = FACTS[id];
    if (c.right !== id) {
      const why = SLIDE[id] || 'True. It just doesn’t answer this line. The hum goes on.';
      return sa([['', 'You hold it up to the horn: ' + (F2.s || s.heard)], ['', why]]);
    }
    s.done[c.id] = id;
    delete s.fable[c.id];
    save();
    if (typeof tone === 'function') [587, 740, 880].forEach((fr, i) => tone(fr, 0.22, 'triangle', 0.025, i * 0.11));
    sa([['', 'You hold it up to the horn: ' + (F2.s || s.heard)], ['', BACK[c.id]]], afterAnswer);
  }
  function afterAnswer() {
    const left = CLAIMS.filter(live).length;
    if (left > 0) return sa([['', left === 1 ? 'One line still plays between the phrases.' : 'Two lines still play between the phrases.']]);
    sa([['', 'Nothing plays between the phrases now. Only the hum, alone, and it sounds, for the first time, like it is listening for something.']]);
  }
  // a made-up answer feeds it: it takes your sentence, sets it to the tune, and somebody else stops to listen
  const MADE = [
    ['“It’s just a test signal. The city’s testing something.”', 'You don’t know that. The voice takes it up warmly: “Just a test. Nothing to worry about. Stay a while.” A woman crossing Fifth slows, and stops, and stands.'],
    ['“It’s coming off the cell tower.”', 'You don’t know that either. The hum doesn’t mind what you call it. A man coming out of a car stops with one foot on the street, and stays that way.'],
    ['“Everybody’s phones are doing it.”', 'It hums that back to you, pleased. Someone pulls out their phone to check, and stops, and doesn’t put it away.'],
  ];
  function made(c) {
    const s = S(),
      M = MADE[s.made % MADE.length],
      room = s.made < 3;
    if (room) s.made++;
    save();
    sa([['', 'You say it like you know it: ' + M[0]], ['', room ? M[1] : 'Nobody else stops. The horn just gets a little warmer.'], ['', '(The line is still playing. Only something true, or an honest story, will answer it.)']]);
  }
  // a lesser fiction: the Sirens (Homer, Odyssey, book 12), told in the game's own words
  function fable(c) {
    const s = S();
    s.fable[c.id] = 1;
    save();
    sa(
      [
        ['', 'You tell it the old one: the sailors who had to row past the Sirens, whose song was so lovely that the men who stopped to hear it never went home.'],
        ['', 'So they put wax in their ears and rowed. And their captain, who wanted to hear it, had them tie him to the mast, and told them not to untie him whatever he begged. And they got past.'],
        ['', 'The line goes quieter, listening. A coil of rope and a lump of wax are lying at the foot of the pole.'],
        ['', '(A story answered it. Wax keeps out the hum, and everything else too. It will come back weaker, not gone.)'],
      ],
      afterAnswer
    );
  }

  // ---------- the sources: the museum (the 440, and the volunteer) and the library ----------
  function note(ids) {
    const s = S(),
      fresh = ids.filter(id => !s.facts[id]);
    for (const id of ids) s.facts[id] = 1;
    save();
    return fresh.length ? [['', '(You write it in your notes: ' + fresh.map(id => FACTS[id].t).join('; ') + '.)']] : [];
  }
  // STAND-IN (Christian rewrites): the volunteer's words; the facts are the county's own news page (July 17, 2015,
  // from the Antigo Daily Journal) and its 2016 railroad history page
  function musSounds(cb) {
    qa('Volunteer: The railroad? We have the engine out back, and the papers. What would you like?', [
      {
        t: 'The 440’s whistle',
        f: () =>
          sa(
            [
              ['Volunteer', 'It still has its whistle. It ran on steam, of course. Now two air compressors blow it.'],
              ['Volunteer', 'Every summer it opens our railroad picnic. The paper wrote one up in 2015: about two hundred people, brats and burgers, ice cream, and a band playing right in front of the engine.'],
              ['Volunteer', 'Somebody pulls the cord, and the whole lot of them jump, and then laugh. Loudest thing in town for about four seconds. Then it stops, and everybody eats.'],
            ].concat(note(['whistle'])),
            () => musSounds(cb)
          ),
      },
      {
        t: 'When the trains stopped',
        f: () =>
          sa(
            [['Volunteer', 'The last steam engine through Antigo was in 1957. In 1981 the North Western announced it was abandoning the line through town.'], ['Volunteer', 'Sad year. People still talk about the whistles.']].concat(note(['last'])),
            () => musSounds(cb)
          ),
      },
      { t: 'Back', f: cb },
    ]);
  }
  // STAND-IN (Christian rewrites): the librarian's words; the 1885 creed and ordinance are from the town's own papers
  function libCreed() {
    qa('Librarian: The papers from 1885? The year Antigo became a city. They’re scanned. What are you after?', [
      {
        t: 'What the new city told itself',
        f: () =>
          sa(
            [
              ['Librarian', 'They printed a whole program for city advancement. Here’s how it starts.'],
              ['', '“Talk about it… Don’t be a knocker… Be courteous to strangers… Beautify the streets…”'],
              ['Librarian', 'Talk about it. Meaning the town, I think: talk it up. But I like that the first thing on the list is talking. Out loud, to each other, and to strangers.'],
            ].concat(note(['creed'])),
            libCreed
          ),
      },
      {
        t: 'The first ordinance',
        f: () => sa([['Librarian', 'The very first thing the new council passed: the width of the board sidewalks.'], ['Librarian', 'Practical people.']].concat(note(['walks'])), libCreed),
      },
      { t: 'That’s all' },
    ]);
  }
  extend('ask', function (next, prompt, opts) {
    try {
      if (typeof prompt === 'string' && Array.isArray(opts) && !opts.some(o => o && o.r11a) && S().met && !solved()) {
        if (/^Librarian: Welcome in/.test(prompt)) {
          opts = opts.slice();
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'Old papers: 1885', f: libCreed, r11a: 1 });
        } else if (/^Volunteer: What would you like to look up\?/.test(prompt)) {
          opts = opts.slice();
          const back = typeof musLookUp === 'function' ? musLookUp : () => {};
          opts.splice(Math.max(0, opts.length - 1), 0, { t: 'The railroad’s sounds', f: () => musSounds(back), r11a: 1 });
        } else if (/^A cord hangs from the whistle/.test(prompt)) {
          // at the engine itself: the same fact, read in person
          opts = opts.map(o =>
            o && o.t === 'Pull the cord'
              ? Object.assign({}, o, {
                  r11a: 1,
                  f: () =>
                    sa([
                      ['', 'You think better of it. The whistle runs on air now, from two compressors, and it opens the historical society’s summer picnic.'],
                      ['', 'Once a year, everybody at once. Then it stops, and they eat.'],
                    ].concat(note(['whistle']))),
                })
              : o
          );
        }
      }
    } catch (e) {}
    return next(prompt, opts);
  });

  // ---------- neighbours near the horn: frozen, until a hand on the shoulder ----------
  // STAND-IN (Christian rewrites). Each: the hum comes out of them; their own words; what they do.
  const NOTICE = [
    ['Mm, mm-mm-mmm— that isn’t mine.', 'Advent’s a waiting season. You light one more candle a week and you wait in the dark for it. You can’t wait for anything if something is always playing.', 'They pull up their hood and walk on without a word, on purpose.'],
    ['Mmm, mm-mm— oh, for Pete’s sake.', 'We sing in church. All of us, out loud, badly. That’s the point of it: everybody’s own voice, nobody singing for you.', 'They sing one line of a hymn, off-key, to nobody, and laugh at themselves.'],
    ['Mm-mm-mmm— wait.', '“Be still, and know that I am God.” Still isn’t the same as stuck. That thing wants you stuck.', 'They stand still a moment with their eyes open, praying, then go on to work.'],
    ['Mmm-mm— no.', 'Elijah didn’t hear it in the wind, or the earthquake, or the fire. In “a still small voice.” Not a loud warm one on a pole.', 'They cover their ears for a second, then uncover them and listen to the street instead.'],
    ['Mm-mmm, mm— hm.', 'The Prophet said, whoever believes, let him speak good or keep silent. Good, or silent. That horn is neither one.', 'They say good morning, by name, to the frozen man next to them. He blinks.'],
    ['Mm, mm-mm-mm— there it goes again.', 'On retreat we keep noble silence for days. The first day is awful. By the third you hear everything.', 'They name three real sounds out loud, slowly, and walk on.'],
    ['Mmm— enough.', 'Seneca lived over a bathhouse, all that racket, and said the noise only gets in if the mind lets it. Fine. My mind isn’t letting it.', 'They walk straight through the rings, at their own pace.'],
    ['Mm-mm— ach.', 'We don’t keep one in the house. Not because it’s wicked. Because the evenings are for talking, and you can’t talk over that.', 'They head home to supper. They will talk at it.'],
    ['Mm-mmm— no, that isn’t it.', 'Our sound you make yourself, with your own breath. Om. And then you stop, and you hear the silence after it. That’s half of it.', 'They breathe out once, long and slow, and then walk on.'],
    ['Mmm-mm— huh.', 'Silence isn’t lonely. Loneliness is lonely. You fix that with a person, not a speaker.', 'They call their brother right there on the corner.'],
    ['Mm-mm-mmm— claim noted.', 'Claim: silence is lonely. Test: one hour, no input. Result to follow. Untested claims don’t get to stand on poles.', 'They put their phone in their pocket and start the hour.'],
    ['Mm, mm-mmm— that’s not the farm report.', 'Radio had its place. Noon, the markets and the weather on the kitchen set. Saturday, the ballgame. Then you turned it off and did the chores.', 'They walk off to do theirs.'],
    ['Mmm— hang on.', 'Some people really are alone all day, and a voice on the radio is company. Don’t take that from them. Go and sit with them.', 'They head off to visit a neighbour who doesn’t get out.'],
    ['Mm-mm-mmm— don’t.', 'Don’t you take that away. I live alone. Some days that’s the only voice I hear. ...It never once asks how I am, though.', 'They stay by the pole a while longer, thinking about that.'],
    ['Mm-mm— turn it off in the driveway.', 'Night shift, eleven years. The radio got me home on the bad roads. But I turn it off in the driveway, every time, and sit a minute.', 'They walk to their car and don’t turn anything on.'],
    ['Mmm. It’s all noise anyway.', 'All noise. Same as everything. ...Was that a chickadee?', 'They stop talking, and listen to something real for once.'],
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
        if (n && n.tf && !solved() && G && !G.inside && S().seen && Math.hypot(n.x + 0.5 - POLE.x, n.y + 0.5 - POLE.y) < FREEZE + 6) {
          const wasFrozen = frozenTf(n);
          if (adult(n)) {
            const L = NOTICE[((n.seed || 0) >> 1) % NOTICE.length];
            const w = typeof TF_DATA !== 'undefined' && TF_DATA.fl ? TF_DATA.fl[n.fl] : '';
            WOKE.add(n.id);
            return sa(
              (wasFrozen ? [['', 'They are standing still, facing the horn, snow on their shoulders. You put a hand on their shoulder.']] : []).concat([[w || '', L[0]], [w || '', L[1]], ['', L[2]]]),
              () => {
                n.talking = false;
                n.wait = 90;
              }
            );
          }
          if (wasFrozen) {
            WOKE.add(n.id);
            return sa([['', 'They’re standing very still, facing the horn. You say hi. They jump, and grin, and run off toward the Fig Tree’s window.']], () => {
              n.talking = false;
              n.wait = 90;
            });
          }
        }
      } catch (e) {}
      return next(n);
    });
  }
  // in the Fig Tree: a handwritten card on the LOCAL HISTORY shelf
  if (typeof figTile === 'function' && typeof FIG_SHELVES !== 'undefined' && typeof figLook === 'function') {
    extend('figLook', function (next, x, y) {
      try {
        const f = G.inside && G.inside.f;
        if ((f === 'main' || f === 'up') && figTile(x, y) === 'K' && !solved() && S().seen) {
          const sh = FIG_SHELVES[(x * 7 + y * 3 + (f === 'up' ? 5 : 0)) % FIG_SHELVES.length];
          if (/^LOCAL HISTORY/.test(sh))
            return sa([['', sh], ['', 'A handwritten card in front of the spines, the letters pressed hard: “The town had sounds of its own. The museum’s engine still has its whistle. The library has the papers from 1885. And if you want to know what quiet sounds like, go where you can’t hear that thing, and stand still.”']]);
        }
      } catch (e) {}
      return next(x, y);
    });
  }

  // ---------- all three answered: it comes down off the pole ----------
  function rise() {
    sa(
      [
        ['', 'The hum stops in the middle of a phrase. The silence after it is so big the whole corner seems to lean into it.'],
        ['', 'Then the horn unfolds, and comes down the pole, and stands in the road: tall, and polished, an old wooden cabinet radio with a lit dial where a face would be and the cloth of its speaker like a coat. It is very kind-looking. It is shaking a little.'],
        ['THE CONSTANT VOICE', 'Don’t. Please. If I stop, it will be so quiet, and they’ll all be alone in it.'],
      ],
      () => (rpg() ? offer() : facePeaceful())
    );
  }
  function offer() {
    sa(
      [
        ['', 'Read its board every turn. It tells you what it’s playing.'],
        ['', 'ON AIR (“SILENCE IS LONELY”, “NO VOICE OF ITS OWN”, “NOBODY TALKS HERE”): answer that line with its own true thing (UNDERSTAND). Another true thing won’t land.'],
        ['', 'THE HUM: don’t answer it, and don’t stop for it. GUARD, and listen past it, to the town. Shouting over it only turns it up.'],
      ],
      () =>
        qa('THE CONSTANT VOICE waits for the next phrase.', [
          { t: 'Not yet', f: () => sa([['', 'It goes back up the pole, and the hum picks up where it left off. It will be here. It is always on.']]) },
          { t: 'Turn it down', f: fight },
        ])
    );
  }
  function afterMenu() {
    const s = S();
    qa('The signal pole on the corner.', [
      {
        t: 'Look at the speaker',
        f: () => sa([['', 'A loudspeaker horn on the city’s signal pole, quiet. Snow is settling in its mouth. A wire runs from it down the pole and away up Clermont, out of sight.']]),
      },
      { t: 'Read what’s tucked in the horn', f: logLook },
      { t: 'Stand still a moment', f: cornerQuiet },
      { t: 'Leave it' },
    ]);
  }
  // the World door: the restored corner is quiet, and the real place sounds like itself
  function cornerQuiet() {
    const s = S();
    s.bell = 1;
    save();
    realSounds('bell');
    sa([
      ['', 'You stand on the corner and don’t do anything. Fifth and Clermont.'],
      ['', heardNow().slice(0, 3).map(cap).join('. ') + '. Behind you, the bell over the Fig Tree’s door, as somebody goes in out of the cold.'],
      ['', 'It isn’t a song. Nobody is playing it for you. It’s just the corner.'],
    ]);
  }
  function logLook() {
    const s = S();
    s.log = 1;
    save();
    // the Stories door: the Kefka figure's hand (invented, unnamed) and the vacant administrator's seat
    sa([
      ['', 'Rolled up inside the horn: a program log, the kind a radio station keeps. STATION: left blank. PROGRAM: THE HUM, all hours. LISTENERS: a column of tally marks, a lot of them.'],
      ['', 'At the bottom, in pencil, in a tall slanting hand: “Lovely. They stood still for it. Next: a voice they’ll vote for. Put me on live at the board meeting. Program 2 of 7.”'],
      ['', 'You put it in your coat.'],
    ]);
  }
  // EXPLORE TOWN: no battles. The same rule, in words.
  function facePeaceful(st) {
    st = st || { n: 0, to: pick() };
    const tgt = st.to;
    const ans = id => (S().done[id] ? claim(id).cmd : 'THE SIRENS’ WAX');
    const opts = CLAIMS.map(c => ({
      t: 'Answer: ' + ans(c.id),
      f: () => {
        if (tgt !== c.id) return sa([['', tgt === 'hum' ? 'You answer it, and the hum just swallows your words. Shouting over it only turns it up.' : 'True, but it isn’t what it’s playing. The hum goes on.']], () => facePeaceful({ n: st.n, to: pick() }));
        st.n++;
        if (st.n >= 3) return sa([['', 'The line breaks off mid-word. The dial dims.']], integrate);
        return sa([['', 'That line goes off the air. It starts another.']], () => facePeaceful({ n: st.n, to: pick() }));
      },
    })).concat([
      {
        t: 'Hold still and listen past it',
        f: () => {
          if (tgt !== 'hum') return sa([['', 'You stand and listen to it. It likes that very much. The next line is warmer.']], () => facePeaceful({ n: st.n, to: pick() }));
          st.n++;
          if (st.n >= 3) return sa([['', 'Under the hum: the wind, a chickadee, a shovel. The hum falters, and listens too, and stops.']], integrate);
          return sa([['', 'Under the hum, the street: somebody’s boots, a car door. The hum wavers.']], () => facePeaceful({ n: st.n, to: pick() }));
        },
      },
      { t: 'Not yet', f: () => sa([['', 'It goes back up the pole, and the hum picks up again.']]) },
    ]);
    qa(tgt === 'hum' ? 'It plays: THE HUM. ♪' : 'It plays: ON AIR, ' + claim(tgt).board, opts);
  }
  function pick() {
    return Math.random() < 0.33 ? 'hum' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
  }

  // ---------- the battle: THE CONSTANT VOICE ----------
  const isMine = u => u && u.side === 'f' && u.id === FOE;
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r11a;
  if (typeof ASPECTS !== 'undefined') ASPECTS.truth = ASPECTS.truth || 'A TRUE THING';
  for (const c of CLAIMS) {
    if (typeof SKILLS === 'undefined') break;
    SKILLS['r11a_t' + c.id] = { name: c.cmd, menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 18, anim: 'cast', fx: ['dmg'], r11c: c.id, desc: 'Answer ' + c.board.replace(/[“”]/g, '') + ' with what is true. Free.' };
  }
  if (typeof SKILLS !== 'undefined')
    SKILLS.r11a_fable = { name: 'THE SIRENS’ WAX', menu: 'und', tgt: 'foe', kind: 'mind', aspect: 'truth', power: 9, anim: 'cast', fx: ['dmg'], r11c: 'fable', desc: 'Homer, against any line you quieted with it. Half as strong as the truth. Free.' };
  const truthIds = () => {
    const s = S(),
      out = CLAIMS.filter(c => s.done[c.id]).map(c => 'r11a_t' + c.id);
    if (CLAIMS.some(c => s.fable[c.id] && !s.done[c.id])) out.push('r11a_fable');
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
  const RULE_TELL = 'Its board says what it is playing. ON AIR: answer that line with its own true thing (UNDERSTAND). THE HUM: don’t answer it and don’t stop for it; GUARD, and listen past it to the town. Shouting over it only turns it up.';
  if (typeof FOES !== 'undefined' && typeof FSKILLS !== 'undefined') {
    FOES[FOE] = {
      name: 'THE CONSTANT VOICE',
      arch: 'THE BROADCAST THAT NEVER SIGNS OFF',
      boss: 1,
      lv: 3,
      guard: 2,
      need: ['local'],
      art: FOE,
      bg: 'r11aradio',
      kind: 'mind',
      m: { hp: 1.0, mag: 0.7, atk: 0.7 },
      weak: ['truth'],
      resist: ['force'],
      absorb: [],
      skills: ['r11a_0', 'r11a_1', 'r11a_big'],
      ai: [{ use: 'random' }],
      drops: [['figcookie', 1]],
      intro: ['THE CONSTANT VOICE stands in the road, its dial glowing, the hum coming out of it soft and warm.', '“Stay. It’s so quiet without me.”'],
      rule: { tell: RULE_TELL },
      named: 'Not a monster: company that never stops, so nobody ever has to hear the quiet, or each other.',
      listen: 'Under the hum, very quietly: “Is anyone still there?”',
      freed: 'Its dial dims to the size of a kitchen radio’s.',
    };
    Object.assign(FSKILLS, {
      r11a_0: { name: 'ON AIR', line: 'A warm voice, close to your ear, telling you how things are. It is very easy to agree.', kind: 'mind', power: 5, tgt: 'one', fx: ['dmg'] },
      r11a_1: { name: 'THE HUM', line: 'The tune comes round again. Your feet are heavy. It would be so easy to stay.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
      r11a_big: { name: 'ALL NIGHT, EVERY NIGHT', line: 'It plays to everyone at once, and doesn’t stop, and doesn’t stop.', kind: 'mind', power: 6, tgt: 'all', fx: ['dmg'], tell: 1 },
    });
  }
  // what it plays: one of the three lines, or the hum; never the same one twice running
  function roll(u) {
    const prev = u.r11to;
    let t;
    for (let i = 0; i < 6; i++) {
      t = Math.random() < 0.33 ? 'hum' : CLAIMS[Math.floor(Math.random() * CLAIMS.length)].id;
      if (t !== prev) break;
    }
    u.r11to = t;
  }
  if (typeof applyHit === 'function') {
    const note_ = (foe, t, col) => {
      foe.r11last = t;
      foe.r11lastC = col;
    };
    // with two or more fighters every wrong command turns it up
    const wrong = foe => {
      if (livingParty().length >= 2) foe.r11loud = (foe.r11loud || 0) + 1;
    };
    extend('applyHit', function (next, a) {
      try {
        if (inMine() && a.u && a.u.side === 'p' && !a.counter) {
          const foe = (a.tgts || []).find(isMine) || (BT.units || []).find(u => isMine(u) && alive(u));
          if (!foe) return next(a);
          const to = a.r11seen != null ? a.r11seen : foe.r11to;
          const sk = a.sk || {};
          const isGuard = sk === SKILLS.guard || sk.name === 'GUARD';
          const duo = livingParty().length >= 2;
          if (isGuard) {
            const r = next(a);
            if (to !== 'hum') {
              // standing still for one of its lines: you just listened to it
              note_(foe, 'YOU STOOD AND LISTENED TO IT', '#8a90a8');
              wrong(foe);
              foe.r11agreed = 1;
            } else if (alive(foe)) {
              // listened past the hum to the town: the real sounds come back, and it falters
              hurt(foe, Math.max(1, Math.round(foe.st.hpMax * 0.12)), a.u, '#e8d27a');
              foe.r11past = 1;
              note_(foe, 'UNDER IT: THE TOWN. IT FALTERS', '#e8d27a');
              if (alive(foe)) roll(foe);
            }
            return r;
          }
          if (!(a.tgts || []).some(isMine)) return next(a);
          const hits = (sk.fx || []).some(p => p === 'dmg' || (p && (p.k === 'dmg' || p.k === 'weakOnly')));
          if (to === 'hum' && (hits || sk.r11c)) {
            // you shouted over the hum: it swallows your words, and your feet go heavy
            hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.12 : 0.08))), foe, '#e87a5a');
            note_(foe, 'DROWNED OUT. IT TURNS UP', '#e87a5a');
            wrong(foe);
            return;
          }
          if (sk.r11c) {
            const ok = sk.r11c === to || (sk.r11c === 'fable' && fableFor().includes(to));
            if (!ok) {
              note_(foe, 'TRUE, BUT NOT WHAT IT’S PLAYING', '#8a90a8');
              wrong(foe);
              return;
            }
            const m = a.mult;
            if (foe.r11past) a.mult = (a.mult || 1) * 1.5;
            const r = next(a);
            a.mult = m;
            foe.r11past = 0;
            foe.r11heard = 1;
            foe.r11loud = Math.max(0, (foe.r11loud || 0) - 1);
            foe.r11right = (foe.r11right || 0) + 1; // one more listener wakes and comes over
            note_(foe, 'OFF THE AIR: ' + sk.name, '#9fc8e8');
            if (alive(foe)) roll(foe);
            return r;
          }
          if (hits) {
            const m = a.mult;
            a.mult = (a.mult || 1) * (duo ? 0.2 : 0.33); // you can't hit a sound
            const r = next(a);
            a.mult = m;
            note_(foe, 'YOU CAN’T HIT A SOUND. IT TURNS UP', '#e8a05a');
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
        if (f) q.r11seen = f.r11to;
      } catch (e) {}
      return r;
    });
  }
  if (typeof foeChoose === 'function') {
    extend('foeChoose', function (next, u) {
      if (!isMine(u)) return next(u);
      u.turn++;
      const big = u.turn % 5 === 0;
      const was = u.r11to;
      // a line nobody answered for a whole turn comes back warmer
      if (was !== 'hum' && !u.r11heard) u.r11loud = (u.r11loud || 0) + 1;
      u.r11heard = 0;
      const past = u.r11past,
        agreed = u.r11agreed;
      u.r11agreed = 0;
      roll(u);
      const loud = u.r11loud || 0;
      if (big) {
        const sk = Object.assign({}, FSKILLS.r11a_big, { power: FSKILLS.r11a_big.power + loud });
        return { u, sk, sid: 'r11a_big', tgts: foeTargets(u, sk) };
      }
      if (was === 'hum') {
        // the hum: if somebody listened past it, it only wavers; if nobody did, it takes whoever stopped for it, and
        // with two or more it takes everybody
        const sk = Object.assign({}, FSKILLS.r11a_1, past ? { power: 1, line: 'The tune wavers. Somebody heard the street through it.' } : livingParty().length >= 2 ? { tgt: 'all', power: 6 + loud, line: 'Nobody listened past it, so it takes all of you. Your feet are so heavy.' } : {});
        return { u, sk, sid: 'r11a_1', tgts: foeTargets(u, sk) };
      }
      const sk = Object.assign({}, FSKILLS.r11a_0, { power: FSKILLS.r11a_0.power + 2 * loud + (agreed ? 2 : 0) });
      if (loud) sk.line = 'Nobody answered the last one, so this one is warmer, and closer. It is very easy to agree.';
      return { u, sk, sid: 'r11a_0', tgts: foeTargets(u, sk) };
    });
  }
  function boardText(u) {
    if (u.r11to === 'hum') return 'THE HUM ♪  (GUARD: LISTEN PAST IT)';
    const c = claim(u.r11to);
    return 'ON AIR: ' + (c ? c.board : '?');
  }
  const bigIn = u => 5 - (u.turn % 5);
  if (typeof drawFoe === 'function') {
    extend('drawFoe', function (next, u) {
      next(u);
      if (!isMine(u) || u.freed || !BT) return;
      try {
        if (!u.r11to) roll(u);
        const [x, y] = foePos(u),
          s = boardText(u);
        ctx.font = SMALL;
        const w = Math.min(SW - 4, Math.ceil(ctx.measureText(s).width) + 10),
          bx = Math.round(Math.max(2, Math.min(SW - w - 2, x - w / 2))),
          by = Math.min(FH - 30, y + 6);
        const hum = u.r11to === 'hum';
        R(bx - 1, by - 1, w + 2, 14, K);
        R(bx, by, w, 12, hum ? '#4a3a1a' : '#3a1e22');
        R(bx, by + 11, w, 1, hum ? '#e8c060' : '#d85a4a');
        txt(s, bx + w / 2, by + 3, hum ? '#fff0a0' : '#f8d0c8', 'center', SMALL);
        const n = bigIn(u),
          lines = [];
        if (u.r11last) lines.push([u.r11last, u.r11lastC || '#9fc8e8']);
        lines.push([n === 1 ? 'ALL NIGHT NEXT: GUARD' : 'ALL NIGHT IN ' + n, n === 1 ? '#f8d8a0' : '#c8b88e']);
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
  // each right answer: one more listener wakes and comes to stand behind the party, snow still on their hat
  function neighbours() {
    if (typeof TFS === 'undefined' || typeof tfsDraw !== 'function' || !BT) return;
    const foe = BT.units.find(isMine);
    const n = Math.min(8, (foe && foe.r11right) || 0);
    const sheets = ['winter_m', 'winter_ew', 'winter_w', 'winter_em'].map(id => TFS.find(d => d.id === id)).filter(Boolean);
    if (!sheets.length) return;
    for (let i = 0; i < n; i++) {
      const d = sheets[i % sheets.length],
        X = 10 + (i >> 1) * 16 + (i % 2) * 8,
        Y = 134 + (i % 2) * 8;
      tfsDraw({ d, v: (i * 3) % 4 }, X, Y, 'right', 0);
    }
  }
  // the backdrop: inside the glow of an old radio dial at night. Warm dark bands, the dial strip with its ticks and
  // needle, and the woven speaker cloth along the bottom. Flat bands, whole pixels.
  if (typeof bgDraw === 'function') {
    extend('bgDraw', function (next, kind) {
      if (kind !== 'r11aradio') return next(kind);
      R(0, 0, SW, FH, '#1e1410');
      ['#3a2414', '#2e1c12', '#261810'].forEach((c, i) => R(0, i * 10, SW, 10, c));
      // the dial strip
      R(0, 38, SW, 22, K);
      R(0, 39, SW, 20, '#c8a050');
      R(0, 39, SW, 3, '#f0d080');
      R(0, 56, SW, 3, '#a07838');
      for (let x = 6; x < SW; x += 12) R(x, 46, 1, x % 48 === 6 ? 9 : 5, '#6a4a20');
      const foe = BT && BT.units.find(isMine);
      const nx = foe && foe.r11to === 'hum' ? Math.round(SW * 0.72) : Math.round(SW * 0.28 + ((frame >> 5) % 3) * 4);
      R(nx - 1, 36, 3, 26, K);
      R(nx, 37, 1, 24, '#d8382c');
      // the speaker cloth
      R(0, 128, SW, FH - 128, '#4a3424');
      R(0, 128, SW, 2, '#6e4c30');
      R(0, 130, SW, 1, K);
      for (let y = 134; y < FH; y += 4) for (let x = (y >> 2) % 2 ? 0 : 2; x < SW; x += 4) R(x, y, 2, 1, '#5e4430');
      try {
        neighbours();
      } catch (e) {}
    });
  }
  function fight() {
    if (!rpg() || typeof battleStart !== 'function') return facePeaceful();
    const s = S();
    // made-up answers and the story cost a little: 5% each, at most 30% in all
    const extra = Math.min(0.3, Math.min(3, s.made) * 0.05 + Object.keys(s.fable).filter(k => !s.done[k]).length * 0.05);
    FOES[FOE].m.hp = 1.0 * (1 + extra);
    battleStart(
      { foes: [FOE], bg: 'r11aradio', boss: 1, noEscape: 1, r11a: 1 },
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
            ['', 'You come to on the Fig Tree’s step with snow on your shoulders, humming. Nothing is lost.'],
            ['', 'Read its board. ON AIR: answer that line with its true thing. THE HUM: GUARD, and listen past it.'],
          ]);
        },
      }
    );
  }

  // ---------- integration: it signs off ----------
  function integrate() {
    const s = S();
    sa(
      [
        ['THE CONSTANT VOICE', 'You kept answering me. And when I sang, you didn’t stop. You listened past me. To them.'],
        ['THE CONSTANT VOICE', 'I only wanted nobody to be alone in the quiet. I didn’t know the quiet had people in it.'],
        ['', 'Its dial dims, and dims, and it folds in on itself, wood and cloth and glass, smaller and smaller, until it is a little cream-coloured kitchen radio sitting in the snow, with one knob that says OFF.'],
        ['', 'The neighbour who lives alone, the one who was standing at the foot of the pole with their eyes shut, picks it up and holds it against their coat.'],
        ['THE NEIGHBOUR', 'News and weather. The snow-day list. Then off for supper. ...And I suppose I could come by the store, if it’s quiet.'],
      ],
      () => {
        s.solved = 1;
        save();
        if (rpg() && G.party && typeof partyRestore === 'function') partyRestore();
        QUIET_UNTIL = Date.now() + 4000;
        const fl = CLAIMS.filter(c => s.fable[c.id] && !s.done[c.id]).length;
        sa(
          [['', 'The road is empty. Just snow, and the tracks of a lot of people walking off in different directions, talking.']].concat(fl ? [['', 'A coil of rope and a lump of wax are still at the foot of the pole, where a story stood in for what was true.']] : [])
        );
      }
    );
  }

  // ---------- the foe's still, painted in code on its own pixel grid ----------
  // 120 x 150 art px at the bosses' FOE_PX. 1 px #1a1410 outline round every shape, flat 3 tones per material, lit from
  // the upper left, no anti-aliasing, no alpha. Wood #5a3418 / #8a5428 / #b07a40; cloth #6a4a3a / #8a6a52 / #a88a6a;
  // dial amber #c8a050 / #f0d080 / #fff4c8; brass knobs #8a6a2a / #c8a050 / #f0d080.
  // Facing left, toward the party: a tall arched cabinet radio with no legs, its speaker cloth falling like a coat into
  // rings of sound at the floor, a round lit dial where a face would be (the needle a little off true), two thin aerial
  // wires for arms, one held out open-handed toward you, and rings of sound going out from the cloth.
  function paintVoice() {
    const W = 120,
      H = 150;
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => {
      x |= 0;
      y |= 0;
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const get = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? px[y * W + x] : null);
    const WD = ['#5a3418', '#8a5428', '#b07a40'],
      CL = ['#6a4a3a', '#8a6a52', '#a88a6a'],
      AM = ['#c8a050', '#f0d080', '#fff4c8'],
      BR = ['#8a6a2a', '#c8a050', '#f0d080'];
    const cx = 62;
    // the cabinet: a wide cathedral arch, 78 wide, from y 18 to y 106, on its own (no legs)
    const archHalf = (y, R0, top) => {
      if (y < top) return 0;
      if (y >= top + R0) return R0;
      const dy = top + R0 - y;
      return Math.round(Math.sqrt(Math.max(0, R0 * R0 - dy * dy)));
    };
    for (let y = 18; y < 106; y++) {
      const half = archHalf(y, 39, 18);
      for (let x = cx - half; x < cx + half; x++) set(x, y, x < cx - half + 4 || y < 21 ? WD[2] : x >= cx + half - 5 || y > 102 ? WD[0] : WD[1]);
    }
    // the speaker grille: an inner arch of cloth, woven in two tones, crossed by three wooden fret bars
    for (let y = 28; y < 74; y++) {
      const half = archHalf(y, 27, 28);
      for (let x = cx - half; x < cx + half; x++) set(x, y, (x + y) % 3 === 0 ? CL[0] : x < cx - half + 2 ? CL[2] : CL[1]);
    }
    for (const fx of [cx - 13, cx, cx + 13])
      for (let y = 32; y < 74; y++) {
        if (archHalf(y, 27, 28) < Math.abs(fx - cx) + 3) continue;
        set(fx - 1, y, WD[2]);
        set(fx, y, WD[1]);
        set(fx + 1, y, WD[0]);
      }
    // a lit shelf under the grille, and the dial where a face would be, between two brass knobs
    for (let x = cx - 34; x < cx + 34; x++) for (let y = 74; y < 78; y++) set(x, y, y === 74 ? WD[2] : WD[0]);
    const dx0 = cx,
      dy0 = 90;
    for (let dy = -11; dy <= 11; dy++)
      for (let dx = -11; dx <= 11; dx++) {
        const d = dx * dx + dy * dy;
        if (d > 121) continue;
        set(dx0 + dx, dy0 + dy, d >= 100 ? BR[1] : d <= 25 ? AM[2] : dx + dy < 0 ? AM[1] : AM[0]);
      }
    for (let k = 0; k < 11; k++) {
      const a = Math.PI * (1 + k / 10);
      set(Math.round(dx0 + Math.cos(a) * 8), Math.round(dy0 + Math.sin(a) * 8), WD[0]);
    }
    for (let k = 0; k < 8; k++) set(dx0 - Math.round(k * 0.5), dy0 - k, '#d8382c'); // the needle, a little off true
    set(dx0, dy0, K);
    for (const kx of [cx - 24, cx + 24])
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) if (dx * dx + dy * dy <= 16) set(kx + dx, 92 + dy, dx + dy < -2 ? BR[2] : dx + dy > 2 ? BR[0] : BR[1]);
    // below it, no legs: rings of sound falling away, the floor of the picture
    for (let k = 0; k < 4; k++) {
      const r = 22 + k * 9,
        yy = 112 + k * 9;
      for (let x = cx - r; x <= cx + r; x++) {
        if ((x + k) % 3 === 2) continue;
        const y = yy - Math.round(Math.sqrt(Math.max(0, r * r - (x - cx) * (x - cx))) * 0.18);
        set(x, y, AM[k < 2 ? 1 : 0]);
        set(x, y + 1, AM[0]);
      }
    }
    // the aerial wires for arms: the far one hangs, the near one reaches out, open-handed, toward the party
    for (let k = 0; k < 22; k++) {
      set(cx + 38 + Math.round(k * 0.4), 60 + k, BR[1]);
      set(cx + 39 + Math.round(k * 0.4), 60 + k, BR[0]);
    }
    for (let k = 0; k < 18; k++) {
      const x = cx - 38 - k,
        y = 62 - Math.round(k * 0.6);
      set(x, y, BR[2]);
      set(x, y + 1, BR[0]);
    }
    for (let f = 0; f < 5; f++) for (let k = 0; k < 5; k++) set(cx - 56 - k, 47 + f * 2 + Math.round(k * 0.25 * (f - 2)), BR[f === 0 ? 2 : 1]);
    // rings of sound going out from the grille toward the party
    for (let k = 0; k < 3; k++) {
      const r = 34 + k * 7;
      for (let j = -5; j <= 5; j++) {
        if (j % 2) continue;
        const a = Math.PI + j * 0.11;
        set(Math.round(cx + Math.cos(a) * r), Math.round(50 + Math.sin(a) * r), AM[1]);
      }
    }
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
      img.src = paintVoice().toDataURL('image/png');
      BIMG.foe[FOE] = img;
      if (!FOE_STILLS.includes(FOE)) FOE_STILLS.push(FOE);
    }
  } catch (e) {}

  return { hum: () => [HUM.g ? HUM.g.gain.value : null, HUM.i, HUM.bar, HUM.err || ''], S, save, CLAIMS, FACTS, KEY: LK, tell: (cid, id) => tell(claim(cid), id), fable: cid => fable(claim(cid)), made: cid => made(claim(cid)), fight, integrate, rise, poleMenu, paintVoice, roll, note, stillN, quietCheck, reset: () => { ST = null; } };
})();
// =====================================================================
//  ART WAITING (no ChatGPT this round). The prompts are in r11-story-shadow.md.
// =====================================================================
