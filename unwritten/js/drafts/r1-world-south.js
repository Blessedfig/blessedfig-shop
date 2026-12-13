'use strict';
// =====================================================================
//  DRAFT r1-world-south (game bots, round 1, World of Antigo, World Builder South). Hidden: loads only with ?draft=r1-world-south.
//  "The Fig Tree's block of Fifth Avenue on a December Saturday": the 800 block, north side, from the Fig Tree (800) west
//  to the Hill Building (836). Daily life and small play: a bell ringer you can spell at the kettle, a shopkeeper shoveling
//  the walk (grab the spare shovel and help), a kid with a sled and a dog who lost a mitten, a beagle loose on the block and
//  his owner at the Clermont corner, a parent running a Saturday list door to door. Wreaths, lamp-post wreaths, string
//  lights, curb snowbanks, everybody's breath in the cold. Second talks get a different line; real history from the docs.
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN (you start at the Fig Tree's door) or THE STORY (walk out of your room, then
//  west along Fifth). Stand on the sidewalk in front of the Fig Tree and walk west (left) along the shops: everyone is on
//  this block. Talk to the beagle's owner at the corner, find the red mitten in the snowbank at the west end, ring the bell.
//  Active in the snow season (the game's real-calendar winter, Dec to mid-March); the Christmas dressing and the bell
//  ringer show from Nov 25 to Jan 6. To preview another month add &season=snow.
//
//  The door for a Stories draft: DRAFT_SOUTH.door. Ring the kettle bell nine times and the ninth ring comes back, lower,
//  from up Clermont, where the 1900 city hall stood (the 1899 "nine slow taps" curfew bell, proposed; whether it passed is
//  open). At stage 1 it is an echo off the brick. At stage 2 it could ring when nobody rang it.
//
//  Saves: nothing here writes to G or storage. All state is in DRAFT_SOUTH (memory only) and resets on reload.
// =====================================================================
const DRAFT_SOUTH = (() => {
  const S = {
    on: false,
    xmas: false,
    talks: {},
    mitten: 0, // 0 in the snowbank, 1 carried, 2 back on the kid
    treat: 0, // 0 none, 1 carried, 2 given to the beagle
    dog: 'loose', // loose, follow, home
    shovel: 0, // 0 on the wall, 1 carried, 2 back with the shoveler
    snow: new Set(), // unshoveled sidewalk tiles, "x,y"
    rung: 0,
    ring: null,
    puffs: [],
    trail: [],
    lastG: null,
    door: {
      what: 'the ninth ring of the kettle bell comes back lower, from up Clermont (the 1899 nine-slow-taps bell, proposed)',
      heard: false,
      from: [757, 937], // 617 Clermont: the 1900 city hall's address, the library's today
      ring: null,
    },
  };
  // ---------- when: the game's own real-calendar season (SKY.phase), never the drift ----------
  function active() {
    return typeof SKY !== 'undefined' && SKY.phase === 'snow';
  }
  function xmas() {
    if (/[?&]season=snow\b/.test(location.search)) return true;
    const d = new Date(),
      m = d.getMonth(),
      day = d.getDate();
    return (m === 10 && day >= 25) || m === 11 || (m === 0 && day <= 6);
  }
  S.on = active();
  S.xmas = xmas();
  // the north side of the 800 block: door tiles from the town data
  const BLOCK_X0 = 715,
    BLOCK_X1 = 752,
    BLOCK =
      typeof BLD !== 'undefined'
        ? BLD.filter(b => b && /^8[0-3]\d 5TH AVE$/.test(b.addr || '') && b.pyMax > 955 && b.pyMax < 956)
        : [];
  const doorName = x => {
    const b = BLOCK.find(q => q.door && q.door[0] === x);
    return b ? b.name || titleCase(b.addr) : '';
  };
  for (let x = 733; x <= 742; x++) S.snow.add(x + ',955'); // the sidewalk is one 4 m row (955); 956 is the parking lane

  // ---------- the people ----------
  const look = L => SPR.norm(L);
  const LOOKS = {
    ringer: look({
      age: 'elder',
      build: 2,
      skin: '#e2b48e',
      hair: '#c8c4bc',
      hs: 'short',
      beard: 1,
      top: 'coat',
      c1: '#2a3a5a',
      c2: '#c83a3a',
      neck: 'scarf',
      pc: '#3a3a44',
      hat: 'beanie',
      hc: '#c83a3a',
      mitts: '#2a2a30',
    }),
    shoveler: look({
      age: 'adult',
      build: 2,
      skin: '#d9a77c',
      hair: '#6a4a2a',
      hs: 'short',
      beard: 1,
      top: 'coat',
      c1: '#a8642a',
      c2: '#5a3a24',
      pc: '#4a4a52',
      hat: 'beanie',
      hc: '#f08a30',
      mitts: '#5a4a3a',
      sh: '#5a3a24',
    }),
    kid: look({
      age: 'kid',
      skin: '#f2d0b0',
      hair: '#8a5a2a',
      hs: 'messy',
      top: 'coat',
      c1: '#3a8ad8',
      c2: '#e8c030',
      pc: '#2a3a5a',
      hat: 'beanie',
      hc: '#e84a3a',
      blush: 1,
    }),
    kidM: look({
      age: 'kid',
      skin: '#f2d0b0',
      hair: '#8a5a2a',
      hs: 'messy',
      top: 'coat',
      c1: '#3a8ad8',
      c2: '#e8c030',
      pc: '#2a3a5a',
      hat: 'beanie',
      hc: '#e84a3a',
      blush: 1,
      mitts: '#e84a3a',
    }),
    errand: look({
      age: 'adult',
      build: 0,
      skin: '#a8714e',
      hair: '#2a1e18',
      hs: 'bun',
      top: 'coat',
      c1: '#5a2a4a',
      c2: '#e8e4dc',
      neck: 'scarf',
      pc: '#26262c',
      bag: 'side',
      bc: '#9a6a3a',
      mitts: '#e8e4dc',
    }),
    owner: look({
      age: 'elder',
      build: 1,
      skin: '#ecc19c',
      hair: '#e8e4dc',
      hs: 'bald',
      gl: 1,
      top: 'coat',
      c1: '#4a5a8a',
      c2: '#3a5a8a',
      pc: '#5a5040',
      hat: 'cap',
      hc: '#2a4a3a',
      aid: 'cane',
    }),
  };
  const P0 = { t: 0, mx: 0, my: 0, talking: false, hidden: 0, stuck: 0, wait: 30 };
  const NPC = [
    Object.assign(
      {
        id: 'ds_ringer',
        who: 'Bell Ringer',
        x: 727,
        y: 955,
        hx: 727,
        hy: 955,
        seed: 11,
        look: 'ringer',
        dir: 'down',
      },
      P0
    ),
    Object.assign(
      {
        id: 'ds_shoveler',
        who: 'Shoveler',
        x: 743,
        y: 955,
        hx: 743,
        hy: 955,
        seed: 23,
        look: 'shoveler',
        dir: 'left',
        work: 0,
      },
      P0
    ),
    Object.assign(
      {
        id: 'ds_kid',
        who: 'Sled Kid',
        x: 745,
        y: 955,
        hx: 745,
        hy: 955,
        seed: 37,
        look: 'kid',
        dir: 'left',
        route: [744, 730],
        leg: 1,
      },
      P0
    ),
    Object.assign(
      {
        id: 'ds_errand',
        who: 'Errand Runner',
        x: 748,
        y: 955,
        hx: 748,
        hy: 955,
        seed: 41,
        look: 'errand',
        dir: 'left',
        stops: [741, 728, 725, 747, 750],
        stop: 0,
      },
      P0
    ),
    Object.assign(
      {
        id: 'ds_owner',
        who: 'Dog Owner',
        x: 752,
        y: 955,
        hx: 752,
        hy: 955, // the corner, one east of the Fig Tree's door cells (749-751 open the door, so he could not be talked to)
        seed: 53,
        look: 'owner',
        dir: 'left',
      },
      P0
    ),
    Object.assign(
      { id: 'ds_biscuit', who: 'Biscuit', dog: 1, x: 739, y: 955, hx: 739, hy: 955, seed: 67, dir: 'left' },
      P0
    ),
  ];
  const byId = id => NPC.find(n => n.id === id);
  const present = n => S.on && !n.hidden && (n.id !== 'ds_ringer' || S.xmas) && !(n.dog && S.dog !== 'loose');
  S.npc = NPC;

  // ---------- collision: townsfolk see us, we see them ----------
  const tfAt0 = typeof tfAt === 'function' ? tfAt : () => null;
  function dsAt(x, y) {
    if (!S.on || typeof G === 'undefined' || !G || G.inside) return null;
    return NPC.find(n => present(n) && n.x === x && n.y === y) || null;
  }
  if (typeof tfAt === 'function')
    extend('tfAt', function (next, x, y) {
      return next(x, y) || dsAt(x, y);
    });
  else
    extend('npcAt', function (next, x, y) {
      return next(x, y) || dsAt(x, y);
    });
  function freeFor(n, x, y) {
    if (solidM(x, y)) return false;
    if (G && G.x === x && G.y === y) return false;
    if (tfAt0(x, y)) return false;
    if (typeof NPCS !== 'undefined' && NPCS.some(m => m.x === x && m.y === y)) return false;
    return !NPC.some(m => m !== n && present(m) && m.x === x && m.y === y);
  }
  // the beagle keeps off the spare shovel's tile while it leans there (else he stands on it and hides it)
  const onShovel = (n, x, y) => n.dog && S.shovel === 0 && S.snow.size && x === SHOVEL[0] && y === SHOVEL[1];
  function step(n, dx, dy) {
    const nx = n.x + dx,
      ny = n.y + dy;
    if (!freeFor(n, nx, ny) || onShovel(n, nx, ny)) return false;
    n.x = nx;
    n.y = ny;
    n.mx = -dx;
    n.my = -dy;
    n.t = 1;
    n.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
    return true;
  }
  // walk toward (tx, ty) along the sidewalk; sidestep to the other lane if someone is in the way a while
  function walkTo(n, tx, ty) {
    if (n.x === tx && n.y === ty) return true;
    const dx = Math.sign(tx - n.x),
      dy = Math.sign(ty - n.y);
    if (dy && step(n, 0, dy)) return ((n.stuck = 0), false); // back onto the sidewalk as soon as it's clear
    if (dx && step(n, dx, 0)) return ((n.stuck = 0), false);
    if (++n.stuck > 3) {
      const ly = n.y === 955 ? 956 : 955;
      if (step(n, 0, ly - n.y)) n.stuck = 0;
    }
    n.wait = 20;
    return false;
  }
  // yield: a walker beside you on the one-tile sidewalk steps into the parking lane (or back) to let you by
  function giveWay(n) {
    if (n.dog || n.id === 'ds_owner' || n.id === 'ds_ringer' || !G) return false;
    if (Math.abs(G.x - n.x) + Math.abs(G.y - n.y) !== 1) return false;
    const oy = n.y === 955 ? 1 : -1;
    if (step(n, 0, oy) || step(n, Math.sign(n.x - G.x) || 1, 0) || step(n, 0, -oy)) {
      n.wait = 50;
      n.stuck = 0;
      return true;
    }
    return false;
  }
  const near = (n, r) => G && Math.abs(G.x - n.x) + Math.abs(G.y - n.y) <= r;

  // ---------- the routines ----------
  function think(n) {
    if (n.t > 0) {
      n.t -= n.dog ? 1 / 10 : 1 / 16;
      if (n.t <= 0) n.t = n.mx = n.my = 0;
      return;
    }
    if (n.talking) return;
    if (n.hidden) {
      // inside a shop on an errand; comes back out when the doorway is clear
      if (--n.hidden <= 0) n.hidden = freeFor(n, n.x, n.y) ? 0 : 30;
      if (!n.hidden) n.dir = 'down';
      return;
    }
    if (n.wait-- > 0) return;
    if (giveWay(n)) return;
    const onScreen = Math.abs(n.x - G.x) < 14 && Math.abs(n.y - G.y) < 10;
    switch (n.id) {
      case 'ds_ringer':
        n.wait = 60;
        return;
      case 'ds_owner':
        n.dir = hash(frame, 5) % 3 ? 'left' : 'up';
        n.wait = 90;
        return;
      case 'ds_shoveler': {
        // works west along the stretch, one shovel-width at a time, while someone is around to see it
        const left = [...S.snow].map(k => +k.split(',')[0]);
        if (!left.length) {
          if (n.x !== 743 || n.y !== 955) walkTo(n, 743, 955);
          else n.dir = 'left';
          n.wait = 30;
          return;
        }
        const tx = Math.max(...left);
        if (n.x !== tx || n.y !== 955) return void walkTo(n, tx, 955);
        n.dir = 'left';
        if (!onScreen) return void (n.wait = 30);
        n.work = (n.work || 0) + 1;
        n.wait = 50;
        if (n.work >= 5) {
          n.work = 0;
          clearTile(tx, 955);
        }
        return;
      }
      case 'ds_kid': {
        const tx = n.route[n.leg];
        if (n.x === tx) {
          n.leg = 1 - n.leg;
          n.wait = 120 + (hash(frame, n.seed) % 120);
          n.dir = 'down';
          return;
        }
        if (near(n, 1)) return void (n.wait = 40);
        walkTo(n, tx, 955);
        n.wait = 4;
        return;
      }
      case 'ds_errand': {
        // the Saturday list: walk to a shop door, go in, come out, on to the next
        const dx0 = n.stops[n.stop];
        if (n.y === 955 && n.x === dx0) {
          if (n.dir !== 'up') return void ((n.dir = 'up'), (n.wait = 20)); // a look in the window, then in
          n.hidden = 240 + (hash(frame, n.seed) % 180);
          n.stop = (n.stop + 1) % n.stops.length;
          n.wait = 10;
          return;
        }
        walkTo(n, dx0, 955);
        n.wait = 2;
        return;
      }
      case 'ds_biscuit': {
        // a loose beagle: noses along the doorways, and keeps just out of reach unless you have a treat
        n.wait = 14 + (hash(frame, n.seed) % 30);
        if (S.dog !== 'loose') return;
        const d = Math.abs(G.x - n.x) + Math.abs(G.y - n.y);
        if (d <= 2 && S.treat !== 1) {
          const ax = Math.sign(n.x - G.x) || (hash(frame, 3) % 2 ? 1 : -1);
          const tries = [
            [ax, 0],
            [0, n.y === 955 ? 1 : -1],
            [-ax, 0],
          ];
          for (const [a, b] of tries) {
            const nx = n.x + a;
            if (nx < 734 || nx > 747 || n.y + b < 955 || n.y + b > 956) continue;
            if (step(n, a, b)) break;
          }
          n.wait = 6;
          return;
        }
        if (d <= 2) {
          n.dir = G.x < n.x ? 'left' : 'right';
          return;
        }
        const ds = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ][hash(frame + n.seed, n.x) % 4];
        const nx = n.x + ds[0],
          ny = n.y + ds[1];
        if (nx < 734 || nx > 747 || ny < 955 || ny > 956 || (ny === 956 && hash(frame, 9) % 3)) return; // mostly the sidewalk
        step(n, ds[0], ds[1]);
        return;
      }
    }
  }
  function clearTile(x, y) {
    const k = x + ',' + y;
    if (!S.snow.delete(k)) return false;
    for (let i = 0; i < 5; i++)
      S.puffs.push({
        x: (x + 0.3 + Math.random() * 0.4) * T,
        y: (y + 0.9) * T,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -1.2 - Math.random(),
        life: 24,
        snow: 1,
      });
    return true;
  }

  // ---------- the beagle at your heels ----------
  function followUpdate() {
    const b = byId('ds_biscuit');
    if (S.dog !== 'follow') return;
    const last = S.trail[0];
    if (b.t > 0) {
      b.t -= 1 / 8;
      if (b.t <= 0) b.t = b.mx = b.my = 0;
    } else if (
      last &&
      (last[0] !== b.x || last[1] !== b.y) &&
      !(last[0] === G.x && last[1] === G.y) &&
      !onShovel(b, last[0], last[1])
    ) {
      const dx = last[0] - b.x,
        dy = last[1] - b.y;
      if (Math.abs(dx) + Math.abs(dy) === 1) {
        b.x = last[0];
        b.y = last[1];
        b.mx = -dx;
        b.my = -dy;
        b.t = 1;
        b.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      } else {
        b.x = last[0];
        b.y = last[1];
      }
    }
    const o = byId('ds_owner');
    if (!DLG && Math.abs(G.x - o.x) + Math.abs(G.y - o.y) <= 2) reunite();
  }

  // ---------- each frame ----------
  function update() {
    S.on = active();
    if (!S.on || typeof G === 'undefined' || !G || G.inside || mode !== 'walk') return;
    // where the player stepped: the dog's trail, the spare shovel's work
    const here = G.x + ',' + G.y;
    if (S.lastG !== here) {
      if (S.lastG) {
        const [lx, ly] = S.lastG.split(',').map(Number);
        S.trail.unshift([lx, ly]);
        S.trail.length = Math.min(S.trail.length, 4);
      }
      S.lastG = here;
      if (S.shovel === 1 && clearTile(G.x, G.y)) {
        if (typeof tone === 'function') tone(320 + (hash(G.x, G.y) % 5) * 30, 0.05, 'triangle', 0.025);
        if (!S.snow.size) shovelDone();
      }
    }
    for (const n of NPC) if (present(n) || n.hidden) think(n);
    followUpdate();
    // idle bell: the ringer rings now and then while you're on the block
    const r = byId('ds_ringer');
    if (
      S.xmas &&
      !S.ring &&
      !r.talking &&
      frame % 150 === 0 &&
      Math.abs(G.x - r.x) < 7 &&
      Math.abs(G.y - r.y) < 5
    )
      ding(0.012);
    for (const p of S.puffs) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.life--;
    }
    S.puffs = S.puffs.filter(p => p.life > 0);
  }
  extend('npcUpdate', function (next) {
    next();
    try {
      update();
    } catch (e) {
      if (typeof loopErr === 'function') loopErr(e);
    }
  });
  function ding(v, delay) {
    if (typeof tone !== 'function') return;
    tone(1568, 0.35, 'triangle', v, delay || 0);
    tone(2349, 0.18, 'sine', v * 0.5, delay || 0);
  }

  // ---------- talk ----------
  // the greeting follows the game's own sky: night when it's dark, else the hour
  const dark = () => typeof SKY !== 'undefined' && (SKY.d || 0) > 0.35;
  function greet() {
    if (dark()) return 'Evening!'; // STAND-IN (Christian writes this)
    const h = new Date().getHours();
    return h < 12 && !(typeof SKY !== 'undefined' && SKY.mode === 'day' && h >= 12)
      ? 'Morning!'
      : 'Afternoon!'; // STAND-IN (Christian writes this)
  }
  const SAY = (who, lines, then) =>
    say(
      lines.map(l => [who, l]),
      then
    );
  function nth(id) {
    const k = S.talks[id] || 0;
    S.talks[id] = k + 1;
    return k;
  }
  function talk(n) {
    n.talking = true;
    const dx = G.x - n.x,
      dy = G.y - n.y;
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    const back = () => {
      n.talking = false;
      n.wait = 60;
    };
    const k = nth(n.id);
    switch (n.id) {
      case 'ds_ringer': {
        // STAND-IN (Christian writes this)
        const first = [
          'Merry Christmas! Cold enough for you?',
          "Every ring's just a hello, really. Folks wave back even when their pockets are empty.",
        ];
        // STAND-IN (Christian writes this)
        const again = [
          [
            'That store behind me was the five-and-ten. It opened on a Friday in September of 1916, with an orchestra playing.',
            'It closed in 1992. Seventy-six Christmases on this block.',
          ],
          ["My hands are fine. It's my feet that want to go home."],
          ['The trick is to ring it like you mean it, then let it ring itself.'],
        ];
        const lines = k === 0 ? first : again[(k - 1) % again.length];
        return SAY(n.who, lines, () => {
          back();
          // STAND-IN (Christian writes this)
          ask(
            S.rung
              ? 'Take another turn at the bell?'
              : 'Want to take a turn at the bell? Two hands are warmer than one.',
            [
              { t: 'RING IT', f: () => ringStart(n) },
              { t: 'NOT NOW', f: () => {} },
            ]
          );
        });
      }
      case 'ds_shoveler': {
        if (S.shovel === 2 || !S.snow.size) {
          // STAND-IN (Christian writes this)
          const done = [
            ['Clean down to the concrete. Thanks for the help.'],
            [
              'In 1922 the city paved Fifth with asphalt over concrete, Lincoln to Superior. Same walk to shovel since.',
            ],
            ["It'll snow again by Tuesday. It always does."],
          ];
          return SAY(n.who, done[k % done.length], back);
        }
        // STAND-IN (Christian writes this)
        const lines = [
          [
            greet() + ' Fresh four inches overnight. I took this stretch, from the antique shop down to 820.',
            "There's a spare shovel leaning on the wall there, if you're the helping kind.",
          ],
          [
            'The very first thing the city council ever passed, in 1885, set how wide the board sidewalks had to be.',
            'Board sidewalks! Somebody shoveled those too.',
          ],
          ["Everybody stops to talk. That's why shoveling Fifth takes all morning.", 'Not that I mind.'],
        ][k % 3];
        return SAY(n.who, lines, back);
      }
      case 'ds_kid': {
        if (S.mitten === 1) {
          S.mitten = 2;
          S.treat = 1;
          n.look = 'kidM';
          if (typeof SFX !== 'undefined') SFX.ok();
          // STAND-IN (Christian writes this)
          return SAY(
            n.who,
            [
              "My mitten! It's frozen stiff. Thanks!",
              'Here, take some of these. Dog treats. I always have some for Pepper. You never know when you meet a dog.',
            ],
            () => {
              say([['', 'You got a handful of dog treats.']], back); // STAND-IN (Christian writes this)
            }
          );
        }
        if (S.mitten === 0) {
          // STAND-IN (Christian writes this)
          const lines = [
            [
              "I lost my mitten. The red one. Mom's gonna say that's the third pair.",
              'I was jumping in the snowbanks, way down by the far end of the block.',
            ],
            ['Pepper looked for it too. Pepper can only find treats.'],
          ][k % 2];
          return SAY(n.who, lines, back);
        }
        // STAND-IN (Christian writes this)
        const after = [
          ["Pepper, sit! ...She knows sit. She just doesn't do it."],
          [
            "Grandma says the store with the bell lady in front was the dime store from 1916 until 1992. That's practically forever.",
          ],
          [
            "After Mom's done we're going sledding. Pepper rides on the sled. She doesn't know she's not supposed to.",
          ],
        ][k % 3];
        return SAY(n.who, after, back);
      }
      case 'ds_errand': {
        const next = doorName(n.stops[n.stop]);
        // STAND-IN (Christian writes this)
        const lines = [
          [
            'Saturday list: tape, something for the neighbors, and a book for my dad.',
            "He wants the railroad one. The roundhouse came to Antigo in 1887 and he's never gotten over it.",
          ],
          [
            'The Palace across the street opened on Christmas Day, 1913. Seven hundred seats.',
            "My grandpa saw his first movie there. Couldn't tell you what it was. He just remembered the dark.",
          ],
          [next ? 'Next stop: ' + next + '.' : 'Almost done.', 'Then home, then shoveling our own walk.'],
        ][k % 3];
        return SAY(n.who, lines, back);
      }
      case 'ds_owner': {
        if (S.dog === 'home') {
          // STAND-IN (Christian writes this)
          const lines = [
            [
              "This corner's been a lot of things. The bookstore was a drugstore for near sixty years. Olk Drug, from 1925.",
              'And in 1900 a merchant tore down the wooden store here and put up brick. Still standing.',
            ],
            [
              'December 3rd, 1910, a Saturday, the department store at 836 had its grand opening.',
              'They had to lock the doors four times so the clerks could catch up.',
            ],
            ['Biscuit says thank you. Well. He says "more treats."'],
          ][k % 3];
          return SAY(n.who, lines, back);
        }
        // STAND-IN (Christian writes this)
        const lines = [
          [
            'Biscuit! BISCUIT! ...Oh, sorry. My beagle slipped his collar by the bench.',
            "He's somewhere on this block with his nose in every doorway. He won't come for me. He'd come for a treat, and I'm out.",
          ],
          [
            'He does this every Saturday in December. Too many good smells on Fifth.',
            'Kids always have treats. Kids with dogs, anyway.',
          ],
        ][k % 2];
        return SAY(n.who, lines, back);
      }
      case 'ds_biscuit': {
        if (S.treat === 1) {
          S.treat = 2;
          S.dog = 'follow';
          S.trail.length = 0;
          n.talking = false;
          if (typeof SFX !== 'undefined') SFX.ok();
          // STAND-IN (Christian writes this)
          return say([
            [
              '',
              'You hold out a treat. Biscuit sits, perfectly, like he has never done anything wrong in his life.',
            ],
            ['', 'He trots at your heels now.'],
          ]);
        }
        // STAND-IN (Christian writes this)
        const lines = [
          'Biscuit sniffs your empty hand, sneezes, and trots off.',
          'A beagle with snow on his nose. He looks at your hands, then at you, then at your hands.',
        ];
        return say([['', lines[k % 2]]], back);
      }
    }
    back();
  }
  function reunite() {
    const o = byId('ds_owner'),
      b = byId('ds_biscuit');
    S.dog = 'home';
    o.talking = true;
    if (typeof SFX !== 'undefined' && SFX.free) SFX.free();
    // STAND-IN (Christian writes this)
    say(
      [
        [o.who, 'Biscuit! You rascal. Where have you been?'],
        ['', "Biscuit leans his whole weight against the old man's boots."],
        [o.who, "Thank you. Truly. He's the best company on this street, and he knows it."],
        [o.who, "Here, I'll keep him on a short leash the rest of the day."],
      ],
      () => {
        o.talking = false;
        S.talks.ds_owner = 0;
      }
    );
    b.x = o.x;
    b.y = o.y;
  }
  extend('tryMove', function (next, dir) {
    if (S.on && G && !G.inside && DIRS[dir]) {
      const [dx, dy] = DIRS[dir],
        n = dsAt(G.x + dx, G.y + dy);
      if (n) {
        G.dir = dir;
        if (!n.talking && n.t === 0) giveWay(n);
        return false; // talk only on A, never on a bump
      }
    }
    return next(dir);
  });
  extend('npcTalk', function (next, n) {
    if (n && n.id && String(n.id).startsWith('ds_')) return talk(n);
    return next(n);
  });
  extend('lookAt', function (next, x, y) {
    if (S.on && G && !G.inside) {
      if (S.mitten === 0 && x === MITTEN[0] && y === MITTEN[1]) {
        S.mitten = 1;
        if (typeof SFX !== 'undefined') SFX.ok();
        // STAND-IN (Christian writes this)
        return say([
          "A red mitten, half buried in the snowbank and frozen stiff. A kid's size.",
          'You put it in your pocket.',
        ]);
      }
      if (S.shovel === 0 && S.snow.size && x === SHOVEL[0] && y === SHOVEL[1]) {
        // STAND-IN (Christian writes this)
        say(['A spare shovel, leaning on the wall. The handle is worn smooth where hands go.']);
        DLG.then = () =>
          ask('Take the shovel?', [
            {
              t: 'TAKE IT',
              f: () => {
                S.shovel = 1;
                clearTile(G.x, G.y);
                // STAND-IN (Christian writes this)
                say(['Walk over the snowy stretch to clear it.']);
              },
            },
            { t: 'LEAVE IT', f: () => {} },
          ]);
        return;
      }
    }
    return next(x, y);
  });
  function shovelDone() {
    const n = byId('ds_shoveler');
    S.shovel = 2;
    if (typeof SFX !== 'undefined' && SFX.level) SFX.level();
    // STAND-IN (Christian writes this)
    say([
      [n.who, 'Look at that! Clean down to the concrete' + (dark() ? ', even in the dark.' : '.')],
      [n.who, "I'll take that shovel back. Go warm your hands."],
    ]);
  }

  // ---------- the bell: a turn at the kettle ----------
  function ringStart(n) {
    S.ring = { n: 0, swing: 0, ringer: n, t: 0 };
  }
  function ringEnd() {
    const R0 = S.ring;
    S.ring = null;
    if (!R0) return;
    if (!R0.n) return say([[R0.ringer.who, 'Changed your mind? The bell will wait.']]); // STAND-IN (Christian writes this)
    S.rung += R0.n;
    const who = R0.ringer.who;
    if (R0.n >= 9) {
      // STAND-IN (Christian writes this)
      say([
        [who, 'Hear that? The ninth one came back lower. From up Clermont.'],
        [who, 'Sound bounces off the brick, I suppose.'],
        [
          who,
          'In 1899 the council talked about ringing the city fire bell, "nine slow taps," at nine every night, for a curfew. City hall stood up Clermont then, where the library is now.',
        ],
        [who, 'Whether they ever rang it, nobody I know can say.'],
      ]);
    } else {
      // STAND-IN (Christian writes this)
      say([
        [
          who,
          R0.n > 4 ? "You've got a good wrist for it. People looked up." : 'Every ring counts. Thank you.',
        ],
      ]);
    }
  }
  extendMethod(MODES.walk, 'update', function (next) {
    if (!S.ring || DLG) return next();
    npcUpdate();
    camFollow();
    const R0 = S.ring;
    if (R0.swing > 0) R0.swing--;
    R0.t++;
    if (pressed.a && R0.t > 6) {
      R0.n++;
      R0.swing = 14;
      ding(0.03);
      // the block looks up
      for (const m of NPC)
        if (present(m) && !m.dog && m.t === 0 && m !== R0.ringer)
          m.dir = m.x < R0.ringer.x ? 'right' : 'left';
      if (R0.n === 9) {
        // the door: the ninth ring answers from up Clermont, lower and late
        S.door.heard = true;
        if (typeof tone === 'function') {
          tone(784, 0.9, 'triangle', 0.018, 0.55);
          tone(1175, 0.5, 'sine', 0.008, 0.55);
        }
        R0.echo = 70;
      }
    }
    if (R0.echo) R0.echo--;
    if ((pressed.b && R0.t > 20) || R0.n >= 12) ringEnd();
  });
  S.door.ring = () => {
    if (typeof tone === 'function') tone(784, 0.9, 'triangle', 0.018, 0);
  };

  // ---------- drawing ----------
  const MITTEN = [721, 956],
    SHOVEL = [735, 955];
  const r = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const OUTC = '#1c1620';
  const LAMPS =
    typeof PROPS !== 'undefined'
      ? PROPS.filter(p => p.k === 'lamp' && p.x > BLOCK_X0 && p.x < BLOCK_X1 && p.y > 956 && p.y < 956.5)
      : [];
  const BANKS = [
    [715.6, 722.6],
    [723.9, 729.2],
    [730.3, 735.2],
    [736, 741.2],
    [742, 746.9],
  ];
  // sorted, depth-correct props for our people and street things
  extend('visibleProps', function (next) {
    const v = next();
    if (!S.on || mode !== 'walk' || !G || G.inside) return v;
    if (camX > BLOCK_X1 + 4 || camX + SW / T < BLOCK_X0 - 4 || camY > 960 || camY + SH / T < 950) return v;
    const add = [];
    for (const n of NPC) {
      if (!present(n) && !(n.dog && S.dog === 'follow')) continue;
      if (n.hidden) continue;
      add.push({ k: 'dsN', n, x: n.x + n.mx * n.t + 0.5, y: n.y + n.my * n.t + 1 });
    }
    for (const [a, b] of BANKS) add.push({ k: 'dsBank', a, b, x: (a + b) / 2, y: 956.42 });
    if (S.mitten === 0) add.push({ k: 'dsMitten', x: MITTEN[0] + 0.5, y: 956.46 });
    if (S.shovel === 0 && S.snow.size) add.push({ k: 'dsShovel', x: SHOVEL[0] + 0.5, y: 955.56 });
    if (S.xmas) for (const l of LAMPS) add.push({ k: 'dsLampW', x: l.x, y: l.y + 0.01 });
    return v.concat(add).sort((a, b) => a.y - b.y);
  });
  extend('drawProp', function (next, p) {
    if (p.k === 'dsN') return drawNpc(p);
    if (p.k === 'dsBank') return drawBank(p);
    if (p.k === 'dsMitten') return drawMitten(p);
    if (p.k === 'dsShovel') return drawLeaningShovel(p.x * T, p.y * T);
    if (p.k === 'dsLampW') return drawWreath(Math.round(p.x * T), Math.round(p.y * T) - 19, 3);
    return next(p);
  });
  function drawNpc(p) {
    const n = p.n,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    const moving = n.t > 0,
      fr = n.t > 0.3 ? ((n.x + n.y) & 1 ? 1 : 2) : n.t > 0 ? 0 : SPR.idleFrame(frame, n.seed);
    if (n.dog) {
      const left = n.dir === 'left' || (n.dir !== 'right' && n.seed & 1);
      ctx.fillStyle = 'rgba(0,0,0,.25)';
      ctx.beginPath();
      ctx.ellipse(x, y - 1, 7, 2, 0, 0, 6.29);
      ctx.fill();
      SPR.dog('#c88a3a', '#5e3c20', x, y, left, frame, moving || (S.dog === 'loose' && frame % 40 < 20));
      breath(x + (left ? -8 : 8), y - 9, n.seed, left ? -1 : 1, 0.6);
      return;
    }
    const L = LOOKS[n.look],
      kid = L.age === 'kid';
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, kid ? 5 : 7, 2.5, 0, 0, 6.29);
    ctx.fill();
    const side = n.dir === 'left' ? -1 : n.dir === 'right' ? 1 : 0;
    if (n.id === 'ds_kid') drawSledAndPepper(n, x, y, side);
    if (n.id === 'ds_ringer' && S.xmas) drawKettle(x - 13, y);
    if (n.id === 'ds_owner' && S.dog === 'home') {
      SPR.dog('#c88a3a', '#5e3c20', x - 13, y, true, frame, false);
      tfLeash(x - 6, y - 11, x - 16, y - 7);
    }
    SPR.draw(L, 'o', x, y, n.dir || 'down', fr);
    if (n.id === 'ds_shoveler') drawHeldShovel(x, y, n);
    if (n.id === 'ds_ringer' && S.xmas)
      drawHandBell(
        x + 6,
        y - 14,
        S.ring && S.ring.ringer === n ? S.ring.swing : frame % 150 < 16 ? 16 - (frame % 150) : 0
      );
    const mouthY = y - (kid ? 17 : L.age === 'elder' ? 22 : 23);
    breath(
      x + side * 4,
      mouthY,
      n.seed,
      side || (n.seed & 1 ? 1 : -1),
      n.id === 'ds_shoveler' && S.snow.size ? 1.6 : 1
    );
  }
  // a puff of breath in the cold, every few seconds, rising and fading
  function breath(x, y, seed, dir, rate) {
    const per = Math.round(150 / (rate || 1)),
      ph = (frame + seed * 37) % per;
    if (ph > 36) return;
    const a = 1 - ph / 36,
      up = ph / 6,
      out = (ph / 5) * dir,
      s = ph < 10 ? 2 : ph < 22 ? 3 : 4;
    ctx.fillStyle = `rgba(238,243,250,${(a * 0.85).toFixed(2)})`;
    ctx.fillRect(Math.round(x + out), Math.round(y - up), s, s - 1);
    if (ph > 8) ctx.fillRect(Math.round(x + out - dir * 2), Math.round(y - up + 1), s - 1, 1);
  }
  function drawBank(p) {
    const x0 = Math.round(p.a * T),
      x1 = Math.round(p.b * T),
      by = Math.round(p.y * T);
    for (let x = x0; x < x1; x++) {
      const e = Math.min(x - x0, x1 - 1 - x),
        lump = Math.round(Math.sin(x / 5 + (hash(x >> 4, 77) % 7)) * 1.5 + 1.5), // plow-thrown lumps
        h = Math.min(9, 2 + e, 5 + lump);
      r(OUTC, x, by - h - 1, 1, 1);
      r('#f6f8fb', x, by - h, 1, 1);
      r(h > 3 ? '#e4eaf2' : '#ccd6e2', x, by - h + 1, 1, Math.max(1, h - 2));
      r('#a9b6c8', x, by - 1, 1, 1);
      if (hash(x, 91) % 23 === 0) r('#8a7a6a', x, by - 2, 1, 1); // a little road grit
    }
  }
  function drawMitten(p) {
    const x = Math.round(p.x * T) - 2,
      y = Math.round(p.y * T) - 6;
    r(OUTC, x - 1, y - 1, 6, 5);
    r('#c83a3a', x, y, 4, 3);
    r('#e86a5a', x, y, 2, 1);
    r(OUTC, x + 4, y - 3, 2, 3);
    r('#c83a3a', x + 4, y - 2, 1, 1); // the thumb
    r('#f6f8fb', x - 1, y + 2, 7, 2); // snow over its cuff
    if (frame % 120 < 14) {
      const k = frame % 120 < 7 ? 1 : 2;
      r('#ffffff', x + 6, y - 4 - k, 1, 1 + 2 * k);
      r('#ffffff', x + 5 - k, y - 3, 1 + 2 * k, 1);
    }
  }
  function drawLeaningShovel(wx, wy) {
    const x = Math.round(wx),
      y = Math.round(wy);
    for (let i = 0; i < 16; i++) r(i < 2 ? OUTC : '#8a5e34', x - 3 + (i >> 2), y - 22 + i, 1, 1); // the handle
    r(OUTC, x - 4, y - 24, 4, 2);
    r('#2a2224', x - 3, y - 24, 2, 1); // the grip
    r(OUTC, x - 1, y - 7, 8, 8);
    r('#9aa4b0', x, y - 6, 6, 6);
    r('#c8d0da', x, y - 6, 2, 6);
    r('#6a7480', x + 5, y - 6, 1, 6);
  }
  function drawHeldShovel(x, y, n) {
    // held low in front: a scoop and a toss now and then
    const left = n.dir !== 'right',
      s = left ? -1 : 1,
      scoop = S.snow.size && n.t === 0 && n.x <= 742 && n.x >= 733 && frame % 50 < 10;
    const bx = x + s * 10,
      by = y - (scoop ? 5 : 2);
    for (let i = 0; i < 9; i++) r('#8a5e34', x + s * (2 + i), y - 13 + i + (scoop ? -1 : 0), 1, 1);
    r(OUTC, bx - 3, by - 3, 7, 5);
    r('#9aa4b0', bx - 2, by - 2, 5, 3);
    if (S.snow.size && n.x <= 742) r('#f6f8fb', bx - 2, by - 3, 5, 1);
    if (scoop && frame % 50 === 9)
      for (let i = 0; i < 4; i++)
        S.puffs.push({
          x: bx,
          y: by - 4,
          vx: s * (0.8 + Math.random()) * -0.2 + (Math.random() - 0.5),
          vy: -1.6 - Math.random(),
          life: 22,
          snow: 1,
        });
  }
  function drawKettle(x, y) {
    // the red kettle on its tripod
    r(OUTC, x - 6, y - 2, 1, 2);
    r(OUTC, x + 5, y - 2, 1, 2);
    for (let i = 0; i < 12; i++) {
      r('#3a3a44', x - 6 + (i >> 1), y - 2 - i, 1, 1);
      r('#3a3a44', x + 5 - (i >> 1), y - 2 - i, 1, 1);
    }
    r('#3a3a44', x, y - 22, 1, 10);
    r(OUTC, x - 6, y - 21, 13, 10);
    r('#c8323a', x - 5, y - 20, 11, 8);
    r('#e8645a', x - 4, y - 19, 2, 6);
    r('#8a1e26', x + 4, y - 20, 1, 8);
    r('#5a141a', x - 5, y - 20, 11, 1);
    r('#2a2224', x - 3, y - 21, 7, 1); // the slot
  }
  function drawHandBell(x, y, swing) {
    const k = swing > 10 ? -3 : swing > 4 ? 2 : 0;
    r(OUTC, x - 2 + k, y - 5, 5, 6);
    r('#e8c030', x - 1 + k, y - 4, 3, 4);
    r('#fff0a0', x - 1 + k, y - 4, 1, 2);
    r('#2a2224', x + k, y - 7, 1, 2); // the handle
    if (swing > 6) {
      r('#fff0a0', x + 4 + k, y - 8, 1, 1);
      r('#fff0a0', x - 5 + k, y - 7, 1, 1);
    }
  }
  function drawSledAndPepper(n, x, y, side) {
    // a red sled on a rope behind, and Pepper the dog alongside
    const back = side || -1;
    const sx = x - back * 15,
      sy = y;
    for (let i = 0; i < 6; i++) r('#5a4a3a', x - back * (3 + i), y - 8 + (i >> 1), 1, 1); // the rope
    r(OUTC, sx - 6, sy - 6, 13, 5);
    r('#c8323a', sx - 5, sy - 5, 11, 3);
    r('#e8645a', sx - 5, sy - 5, 11, 1);
    r('#3a3a44', sx - 6, sy - 1, 13, 1);
    r('#3a3a44', sx + back * 7, sy - 3, 1, 2); // the curl of the runner
    // Pepper, a dark dog (the town's one dog sheet, darkened where the browser can), trots a step ahead
    const px = side ? x + side * 15 : x - 14,
      left = side ? side < 0 : false;
    ctx.save();
    try {
      ctx.filter = 'brightness(0.42) saturate(0.5)';
    } catch (e) {}
    SPR.dog('#3a3434', '#1e1c1c', px, y + 1, left, frame + 9, n.t > 0);
    ctx.restore();
  }
  function drawWreath(cx, cy, rad) {
    // a pixel wreath with a red bow
    for (let a = 0; a < 24; a++) {
      const t = (a / 24) * 6.283,
        px = Math.round(cx + Math.cos(t) * rad),
        py = Math.round(cy + Math.sin(t) * rad);
      r(a % 3 ? '#2f6a3a' : '#4a8a4a', px, py, 1, 1);
    }
    r('#1e4a2a', cx - rad, cy, 1, 1);
    r('#1e4a2a', cx + rad, cy, 1, 1);
    r('#c8323a', cx - 1, cy + rad - 1, 3, 2);
    r('#e8645a', cx - 1, cy + rad - 1, 1, 1);
    r('#8a1e26', cx - 1, cy + rad + 1, 1, 2);
    r('#8a1e26', cx + 1, cy + rad + 1, 1, 2);
  }
  // the storefronts: a wreath on every door, string lights along the sign band, brighter at dusk
  const LIGHT_C = ['#e84a3a', '#3ab06a', '#e8c030', '#3a8ad8', '#f4f2ee'];
  extend('drawBuilding', function (next, b) {
    next(b);
    if (!S.on || !S.xmas || mode !== 'walk' || !BLOCK.includes(b)) return;
    const base = Math.round(b.pyMax * T),
      x0 = Math.round(b.pxMin * T) + 2,
      x1 = Math.round(b.pxMax * T) - 2,
      ly = base - 27,
      night = typeof SKY !== 'undefined' ? SKY.d || 0 : 0;
    // lights
    for (let x = x0, i = 0; x < x1; x += 2, i++)
      r('#2a3a2a', x, ly + Math.round(Math.sin((((x - x0) % 20) / 20) * Math.PI) * 2), 2, 1);
    for (let x = x0 + 2, i = 0; x < x1 - 1; x += 5, i++) {
      const sag = Math.round(Math.sin((((x - x0) % 20) / 20) * Math.PI) * 2),
        on = hash(i + b.id, frame >> 5) % 7 !== 0;
      const c = LIGHT_C[(i + b.id) % LIGHT_C.length];
      if (night > 0.3 && on) {
        ctx.globalAlpha = 0.25 * night;
        r(c, x - 1, ly + sag, 4, 4);
        ctx.globalAlpha = 1;
      }
      r(on ? c : '#4a4a52', x, ly + sag + 1, 2, 2);
    }
    if (b.door) drawWreath(Math.round((b.door[0] + 0.5) * T), base - 15, 4);
  });
  // the sidewalk still under snow, until it's shoveled
  extend('drawTown', function (next) {
    next();
    if (!S.on || mode !== 'walk' || !G || G.inside || !S.snow.size) return;
    const ox = -Math.round(camX * T),
      oy = -Math.round(camY * T);
    for (const k of S.snow) {
      const [tx, ty] = k.split(',').map(Number);
      const x = tx * T + ox,
        y0 = Math.round(955.5 * T) + oy,
        y1 = Math.round(956.2 * T) + oy;
      if (x > SW || x + T < 0 || y1 < 0 || y0 > SH) continue;
      r('#eef2f7', x, y0, T, y1 - y0);
      for (let i = 0; i < 6; i++) {
        const h = hash(tx * 7 + i, ty * 13);
        r('#d6dee9', x + (h % T), y0 + ((h >> 5) % Math.max(1, y1 - y0)), 3, 1);
      }
      // ragged edges where it meets cleared concrete
      if (!S.snow.has(tx + 1 + ',' + ty))
        for (let yy = y0; yy < y1; yy += 2)
          r('#c9d3df', x + T - (hash(tx, yy) % 3), yy, 1 + (hash(yy, tx) % 2), 2);
      if (!S.snow.has(tx - 1 + ',' + ty))
        for (let yy = y0; yy < y1; yy += 2) r('#c9d3df', x + (hash(yy, tx) % 3), yy, 1, 2);
      if (G.x === tx && G.y === ty) continue;
    }
  });
  // breath for the player, the shovel in your hands, snow tossed, and the bell overlay
  extend('drawKid', function (next, kid, px, py, dir, moving, ts, noShadow) {
    const out = next(kid, px, py, dir, moving, ts, noShadow);
    if (!S.on || mode !== 'walk' || !G || G.inside || ts !== T) return out;
    const side = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    if (S.shovel === 1) {
      const sx = px + T / 2 + (side || 1) * 11,
        sy = py + T - 3;
      for (let i = 0; i < 10; i++) r('#8a5e34', px + T / 2 + (side || 1) * (2 + i), py + T - 15 + i, 1, 1);
      r(OUTC, sx - 3, sy - 4, 7, 5);
      r('#9aa4b0', sx - 2, sy - 3, 5, 3);
    }
    if (!noShadow) breath(px + T / 2 + side * 4, py + T - 26, 5, side || 1, 1);
    return out;
  });
  extendMethod(MODES.walk, 'draw', function (next) {
    next();
    if (!S.on || !G || G.inside) return;
    if (S.puffs.length) {
      const ox = -Math.round(camX * T),
        oy = -Math.round(camY * T);
      for (const p of S.puffs) {
        ctx.globalAlpha = Math.min(1, p.life / 12);
        r('#f6f8fb', p.x + ox, p.y + oy, 2, 2);
      }
      ctx.globalAlpha = 1;
    }
    // after dark the string lights shine through the night shade
    const night = typeof SKY !== 'undefined' ? SKY.d || 0 : 0;
    if (S.xmas && night > 0.15 && camY < 958 && camY + SH / T > 952) {
      const ox = -Math.round(camX * T),
        oy = -Math.round(camY * T);
      for (const b of BLOCK) {
        const x0 = Math.round(b.pxMin * T) + 2 + ox,
          x1 = Math.round(b.pxMax * T) - 2 + ox,
          ly = Math.round(b.pyMax * T) - 27 + oy;
        if (x1 < 0 || x0 > SW) continue;
        for (let x = x0 + 2, i = 0; x < x1 - 1; x += 5, i++) {
          if (hash(i + b.id, frame >> 5) % 7 === 0) continue;
          const sag = Math.round(Math.sin((((x - x0) % 20) / 20) * Math.PI) * 2),
            c = LIGHT_C[(i + b.id) % LIGHT_C.length];
          ctx.globalAlpha = 0.18 * night;
          r(c, x - 2, ly + sag - 1, 6, 6);
          ctx.globalAlpha = Math.min(1, 0.5 + night * 0.5);
          r(c, x, ly + sag + 1, 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    }
    if (S.ring) {
      const R0 = S.ring;
      win(SW / 2 - 92, SH - 50, 184, 40);
      // STAND-IN (Christian writes this)
      txt(R0.n ? 'RING THE BELL' : 'PRESS A TO RING THE BELL', SW / 2, SH - 44, '#ffd860', 'center', SMALL);
      txt(
        (typeof IS_TOUCH !== 'undefined' && IS_TOUCH ? 'A: RING   B: DONE' : 'Z: RING   X: DONE') +
          '   ' +
          R0.n +
          '/12',
        SW / 2,
        SH - 32,
        '#fff',
        'center',
        SMALL
      );
      for (let i = 0; i < 12; i++) r(i < R0.n ? '#e8c030' : '#3a3a52', SW / 2 - 60 + i * 10, SH - 20, 7, 3);
      if (R0.echo) {
        ctx.globalAlpha = Math.min(1, R0.echo / 30);
        // STAND-IN (Christian writes this)
        txt('...dong.', SW - 60, 40 + (70 - R0.echo) / 7, '#c8c8e0', 'center', SMALL);
        ctx.globalAlpha = 1;
      }
    }
  });
  // everybody in town breathes in the cold, not only this block
  if (typeof drawTf === 'function')
    extend('drawTf', function (next, p) {
      next(p);
      if (!S.on) return;
      const n = p.n,
        L = n._lk;
      if (!L) return;
      const side =
        n.t > 0 ? (n.mx > 0 ? -1 : n.mx < 0 ? 1 : 0) : n._d === 'left' ? -1 : n._d === 'right' ? 1 : 0;
      breath(
        Math.round(p.x * T) + side * 4,
        Math.round(p.y * T) - (L.age === 'kid' ? 18 : 24),
        n.seed,
        side || 1,
        0.7
      );
    });
  return S;
})();
