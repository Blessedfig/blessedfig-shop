'use strict';
// =====================================================================
//  DRAFT r18-story-b · "The Do-Over" (game bots, round 18, Stories, Dec 20, 2026)
//  A servant of Daimon: the reload, the rewind, the undo. Every run on the hill can be taken back before it finishes, so
//  no choice ever has to stay made (the puer aeternus, the eternal youth who never commits). Drift stage 2 (uncanny).
//  Hidden: loads only with ?draft=r18-story-b.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r18-story-b.md. THE DO-OVER is a working title.
//
//  1. THE PLACE (real, public). The sled hill at Railway Activity Park, off First Avenue (built of snow the first winter,
//     then of dirt: 350 dump-truck loads; a gentle side to the east, a steep side to the west; railings up the paths;
//     lit from dusk to 8:30 pm). Placed where the 2017 county lidar in the game's own terrain shows the mound.
//  2. THE WRONGNESS (shown, never used on the player). A slow blue light turns at the top of the hill, like a lamp
//     left on with nobody holding it. Runs go down the hill and, just before the bottom, reel back up to the top, their
//     tracks un-making behind them. The snow on a crowded hill stays untracked, like a new file. The player's own run is
//     never taken back: it is the only track on the hill that stays. The game's save is never read for it or written.
//  3. THE UNDO: three true things, found in person, each beside a true decoy:
//       THE WIPEOUT: go down the hill yourself, once, and wipe out (decoy: "there's always another run", the lights);
//       THE JUMP: kick the worn patch where everybody climbs: frozen dirt; the first hill was snow and melted, so they
//         built it of dirt (decoy: "it was only snow, the first year");
//       THE SHOUT: a father who comes after Shabbat: Maimonides on turning, and what he does next (decoy: "he forgot").
//     A made-up answer ("Say it didn't count") costs a little; Peter Pan's barred window (1906) quiets a file at half.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). BEFORE the push: PUSH OFF. AFTER it happened: LET IT STAND.
//     REWIND only feeds it. A truth you never went and got tells you where it is and ends the turn kindly. Then it has
//     only him left: the boy at the top who has gone a hundred times and never once. LEAVE is first and always works.
//  5. INTEGRATED: he goes once, crooked, and wipes out at the bottom, with his brother there to see it; the track stays.
//     The light settles into the hill's own light, which goes off at 8:30. You can stand next to him at the top, saying
//     nothing, and he hears his brother's yell himself. DOORS: window.DRAFT_R18_STORY_B (World: the hill, the track, the
//     lights; Daimon: an unnumbered slip in a tall slanting hand).
//  RULES KEPT: never saves while it runs; party, bag and levels put back; draft state only in localStorage
//  'unwritten-draft-r18-story-b', tied to G.started. No counts, totals or ranks. No image files: all art is code on
//  whole pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R18B = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r18-story-b',
    LK = 'unwritten-draft-r18-story-b',
    K = '#1a1410',
    MODE = 'r18b';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', SI(l)] : [l[0], SI(l[1])])), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);
  const Q = new URLSearchParams(location.search);
  const D = { err: '' };
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const any = a => a[Math.floor(Math.random() * a.length)];
  const rpg = () => typeof isRPG === 'function' && isRPG();

  // ================================================================== GEOMETRY (walking cells)
  // The mound in the game's own terrain (2017 county lidar hillshade): top near 681, 817; the gentle side runs east, the
  // steep side west. The exact runs and railings are placed, not surveyed (see the .md).
  const GLOW = [681, 816]; // the turning light at the top
  const SLED = [683, 817]; // a red plastic sled somebody left at the top (your own run)
  const DIRT = [677, 816]; // where everybody climbs the steep side, the snow worn through
  const POLE = [685, 815]; // the hill's light (lit dusk to 8:30)
  const RAILS = [
    [679, 812, 679, 815],
    [686, 812, 686, 814],
  ]; // the railings up the paths, drawn only
  const RUNS = {
    e: { from: [683.5, 817.6], to: [690.5, 820.4], end: [690, 820], dir: 'right' }, // the gentle side
    w: { from: [679.5, 817.6], to: [674.5, 818.8], end: [674, 818], dir: 'left' }, // the steep side
  };
  const LAND = { x: 683, y: 818, dir: 'up' }; // the PLACES ride, under the flag: just below the top, facing the red sled
  const HAND = { place: 'the sled hill at Railway Activity Park, off First Avenue, Antigo', x: 683, y: 818, dir: 'up' };
  const near = (x, y) => x >= 660 && x <= 706 && y >= 798 && y <= 842;
  const PARK = [668, 808, 696, 828]; // the town's wanderers give the hill room while the draft is on
  const CUE = { name: 'A girl dragging a sled home', at: [746, 955], dir: 'right', sh: ['winter_c', 'child_b', 3], tint: ['#1e4a4a', '#2e6a68', '#4a8e88'] };
  const nearF = (x, y) => x >= 736 && x <= 770 && y >= 946 && y <= 966;
  const eq = (a, x, y) => a[0] === x && a[1] === y;

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, found: {}, decoy: {}, heard: {}, undone: {}, made: 0, stood: 0, runs: {}, solved: 0, slip: 0, lost: 0, left: 0, look: 0, after: 0 });
  let ST = null;
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
  function S() {
    const id = saveId();
    if (!(ST && (!id || ST.sid === id))) {
      let s = null;
      try {
        s = JSON.parse(localStorage.getItem(LK) || 'null');
      } catch (e) {}
      if (!s || typeof s !== 'object') s = {};
      if (id && s.sid !== id) s = { sid: id };
      for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
      ST = s;
    }
    return ST;
  }
  function save() {
    if (RUN.temp || RUN.sim) return;
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }

  // ================================================================== THE CLOCK (people only; the light never waits on it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  // a preview hour also sets the sky, roughly, for this draft's flag only (unless &sun= is given): dark before 7:30 and
  // after 4:30 in December
  try {
    if (HOUR_FIX !== null && !Q.has('sun') && typeof SKY !== 'undefined') SKY.sunFix = HOUR_FIX < 7.4 || HOUR_FIX > 16.6 ? -14 : HOUR_FIX < 8 || HOUR_FIX > 16 ? 2 : 16;
  } catch (e) {}
  function hr() {
    if (HOUR_FIX !== null) return HOUR_FIX;
    try {
      return antigoNow().hr;
    } catch (e) {
      const d = new Date();
      return d.getHours() + d.getMinutes() / 60;
    }
  }
  function today() {
    // the day of the week and whether school is out (weekends; Dec 21 to Jan 1; June to August); &day= previews it
    const q = (Q.get('day') || '').toLowerCase().slice(0, 3);
    const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    let dow, mo, dd;
    try {
      const n = antigoNow().day.split('-').map(Number);
      const d = new Date(Date.UTC(n[0], n[1] - 1, n[2]));
      dow = d.getUTCDay();
      mo = n[1];
      dd = n[2];
    } catch (e) {
      const d = new Date();
      dow = d.getDay();
      mo = d.getMonth() + 1;
      dd = d.getDate();
    }
    if (names.includes(q)) dow = names.indexOf(q);
    const breakDay = (mo === 12 && dd >= 21) || (mo === 1 && dd <= 1) || (mo >= 6 && mo <= 8);
    return { dow, out: dow === 0 || dow === 6 || breakDay, sat: dow === 6, sun: dow === 0 };
  }
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : typeof SKY !== 'undefined' && SKY.phase === 'snow');
  // the hill's lights: dusk to 8:30 pm (the Chamber's sledding page)
  const LIT = () => hr() >= 16.4 && hr() < 20.5;
  const dark = () => hr() < 7.5 || hr() >= 16.5;
  // families on the hill: from 9 on days off, from 3:15 on school days, until the lights go off at 8:30
  const sledTime = () => hr() >= (today().out ? 9 : 15.25) && hr() < 20.5;

  // ================================================================== THE FILES (what the light holds; STAND-IN)
  // Each file is somebody on the hill whose run keeps reeling back. Each has one true thing found in person, and one true
  // decoy that feeds it.
  /* STAND-IN */
  const FILES = {
    wipe: {
      cap: 'THE WIPEOUT',
      who: 'wg',
      look: ['FILE: THE WIPEOUT. A girl in a purple snowsuit, the steep side, going fast. At the bottom, the snowbank.', 'Every time, just before the snowbank, it stops, and reels back to the top. She never has to have hit it.'],
      truth: {
        key: 'run',
        opt: 'Your own run, still there',
        ok: ['You tell her you went down that hill yourself, and wiped out at the bottom. You show her: your track is still there, crooked, all the way down.', 'She looks at it for a long time.', 'The light can’t reel that one back. It shows something else.'],
      },
      decoy: { key: 'lights', opt: 'There’s always another run', bad: ['It’s true. The lights stay on till eight-thirty.', 'The light likes that one. Her sled reels back up the hill, smooth as anything.'] },
      where: 'You haven’t been down the hill yourself yet. There’s a red sled somebody left at the top.',
    },
    jump: {
      cap: 'THE JUMP',
      who: 'jb',
      look: ['FILE: THE JUMP. A boy at the bottom of the steep side, building a snow jump. It’s crooked.', 'Every time it’s almost done, it goes flat again, and he starts over.'],
      truth: {
        key: 'dirt',
        opt: 'The dirt under the hill',
        ok: ['You tell him what’s under the snow: dirt, frozen hard. The first winter this hill was only snow, and it melted. So they built it again out of dirt.', 'He kicks the bottom of his crooked jump. It holds.', 'The light shows something else.'],
      },
      // a second true thing for the same file: the posts a woman by the railing dug by hand (folded in from the rival)
      truth2: {
        key: 'posts',
        opt: 'The posts somebody dug by hand',
        ok: ['You tell him about the woman by the railing: a whole morning picking rocks out of this hill, then two post holes, by hand. The posts don’t move.', 'He kicks the bottom of his crooked jump. It holds.', 'The light shows something else.'],
      },
      decoy: { key: 'snow', opt: 'It was only snow, the first year', bad: ['It’s true. The first hill was snow, and it melted in the spring.', 'Start over, then. His jump goes flat again.'] },
      where: 'Where everybody climbs the steep side, the snow is worn through to something dark. Somebody could kick it. And there’s a woman by the railing who knows those posts.',
    },
    shout: {
      cap: 'THE SHOUT',
      who: 'sd',
      look: ['FILE: THE SHOUT. A father at the bottom of the gentle side, mid-yell: LEAN LEFT! His boy in the fence.', 'It reels back to the top of the run. The boy goes again. The father yells again.'],
      truth: {
        key: 'turn',
        opt: 'Not back. The same spot, next time.',
        ok: ['You tell him what the other father said: you don’t get to go back to it. You’ll be in the same spot again some other day, and that’s the one that counts.', 'He doesn’t say anything. He walks over to his boy.', 'The light shows something else.'],
      },
      decoy: { key: 'forgot', opt: 'His boy already forgot', bad: ['It’s true. His boy said so.', 'Then it doesn’t count. The run reels back to the top, and the father yells again.'] },
      where: 'There’s a father who comes with his daughter. Saturdays, after Shabbat is out; other days, afternoons.',
    },
  };
  const FILE_IDS = ['wipe', 'jump', 'shout'];
  const FABLE = {
    opt: 'Tell the one about the boy who wouldn’t grow up',
    ok: [
      'You tell the old one about the boy who flew out his window to play forever, and stayed away so long that when he flew home, the window was barred, and another little boy was asleep in his bed.',
      'The light dims a little. Something in it is still flying.',
    ],
  };
  const FAKE = {
    opt: 'Say it didn’t count',
    bad: ['You say it didn’t count. That’s just what the light says.', 'One more run on the hill reels back up.'],
  };

  // ================================================================== THE HILL'S PEOPLE (invented, unnamed; STAND-IN)
  // sh: [winter sheet, other seasons sheet, variant]; t: when they are here. Caught ones (file) loop until answered.
  /* STAND-IN */
  const P = {
    pu: {
      name: 'A boy at the top with a sled',
      at: [682, 816],
      dir: 'right',
      sh: ['runner_cool', 'runner_cool', 0],
      tint: ['#1e3a2a', '#2e5a3e', '#4a7e58'],
      t: 'always',
      first: ['Hang on. Not that one. Again.'],
      second: ['I’ve been up here since lunch. I haven’t gone once. I’ve gone like a hundred times.', 'Every time I push off, I can already see how it goes wrong. So I just… go back.'],
      after: ['Hang on.'],
      night: ['It’s easier at night. Nobody’s watching me not go.'],
    },
    br: {
      name: 'His little brother',
      at: [689, 819],
      dir: 'left',
      sh: ['winter_c', 'child_b', 2],
      t: 'sled',
      first: ['He said he’d take me down the big side. He said that at lunch.'],
      second: ['He keeps almost going. Then he’s back at the top again. I watched him do it like fifty times. It’s kind of cool. It’s kind of not.'],
      after: ['Still waiting.'],
    },
    wg: {
      name: 'A girl in a purple snowsuit',
      at: [680, 817],
      dir: 'left',
      sh: ['winter_c', 'child_b', 0],
      tint: ['#4a2a6a', '#6a3e8e', '#8e5eb0'],
      t: 'sled',
      file: 'wipe',
      first: ['I almost made it to the bottom. Then I didn’t. Then I’m back at the top. That keeps happening.'],
      second: ['I went into the snowbank face first. Everybody saw.', 'Now it keeps going back, so I don’t have to have done it.'],
      after: ['Shh. I’m going again.'],
      free: ['I wiped out again! On purpose this time! Kind of!', 'Your track’s still there. Mine’s next to it now.'],
    },
    jb: {
      name: 'A boy building a jump',
      at: [672, 819],
      dir: 'right',
      sh: ['winter_c', 'child_b', 2],
      t: 'sled',
      file: 'jump',
      first: ['Not right yet.'],
      second: ['I’ve built it like twenty times. Every time it’s almost right, it goes flat again.', 'Snow’s good for that. You can always start over.'],
      after: ['Not right yet.'],
      free: ['It’s crooked. I hit it anyway. I went sideways. Did you see?'],
    },
    sd: {
      name: 'A father at the bottom of the gentle side',
      at: [687, 822],
      dir: 'up',
      sh: ['winter_m', 'townsman', 3],
      tint: ['#4a2a1e', '#6a3e2a', '#8e5a3e'],
      t: 'sled',
      file: 'shout',
      first: ['I yelled at him. Last run. He went into the fence and I yelled LEAN LEFT so loud the whole hill heard.', 'If I could just go back to the top of that run.'],
      second: ['And then it does go back. And I tell myself I won’t yell. And he goes, and I yell.'],
      after: ['Here he comes again.'],
      free: ['We’re going home after this one. Hot dogs. He gets to put the ketchup on mine. That’s the deal.'],
    },
    sn: {
      name: 'His boy, with a snowy hat',
      at: [684, 818],
      dir: 'up',
      sh: ['winter_c', 'child_b', 3],
      t: 'sled',
      first: ['He yelled? I forgot.'],
      second: ['I like the fence. The fence is bouncy.'],
      after: ['Again! Again!'],
    },
    jf: {
      name: 'A father with his daughter',
      at: [677, 815],
      dir: 'down',
      sh: ['winter_m', 'townsman', 0],
      t: 'jf',
      first: ['She wants the steep side. I want the steep side. Her mother wants neither of us on the steep side.'],
      firstSat: ['Shabbat’s out. First run of the week.'],
      second: [
        'Last time she went down that side, I yelled at her the whole way. Lean back, lean back. She cried at the bottom.',
        'Maimonides says the real turning isn’t going back. It’s when you’re standing in the same spot again, able to do the same thing, and this time you do it different.',
        'He sets her sled at the top of the steep side. This time he says “Lean back” once, quietly, and lets go.',
      ],
      after: ['She leaned back. Mostly.'],
    },
    lf: {
      name: 'A farmer pulling his granddaughter',
      at: [686, 813],
      dir: 'up',
      sh: ['winter_em', 'farmer', 0],
      t: 'lf',
      firstSun: ['Church at eight, hill at ten. Same as my dad did with me.', 'First winter, this hill was just snow. City pushed it up out of snow. Melted in March.'],
      first: ['First winter, this hill was just snow. City pushed it up out of snow. Melted in March.'],
      second: [
        'So the next year they hauled in dirt. Three hundred fifty dump-truck loads. I read that and drove past twice to look at it.',
        'He pulls her sled up the path by the rope and doesn’t look back to check she’s still on. “She’ll holler.”',
      ],
      after: ['She hollered. She’s on.'],
    },
    mm: {
      name: 'A mother with a laughing boy',
      at: [690, 822],
      dir: 'left',
      sh: ['winter_w', 'townwoman', 1],
      tint: ['#1e3a5a', '#2e5480', '#4a74a4'],
      t: 'day',
      first: ['He steered right into me. Twice. I think on purpose.'],
      second: [
        'The Prophet, peace be upon him, said: when something happens, don’t say “if only I had done it some other way.” Say: God decreed it, and what He willed, He did. “If only” opens a door you don’t want open.',
        'She tips her boy back onto his sled, brushes off his back, and points him up the hill. “Qadarallah. Go again.”',
      ],
      after: ['Up he goes.'],
    },
    hg: {
      name: 'A grandmother at the top',
      at: [679, 814],
      dir: 'down',
      sh: ['winter_ew', 'elder_w', 1],
      tint: ['#6a2a1e', '#8e3e2a', '#b05a3e'],
      t: 'day',
      first: ['Next! Who’s next. Sit down, hold on.'],
      second: [
        'My grandson calls me Nani. Nani is the one who pushes.',
        'She gives the next sled a push and is already turning for the one after it. She doesn’t watch where it lands.',
      ],
      after: ['Next!'],
    },
    cw: {
      name: 'A woman with a saucer',
      at: [684, 814],
      dir: 'down',
      sh: ['winter_ew', 'elder_w', 2],
      t: 'cw',
      first: ['I haven’t been down a hill since nineteen-seventy-something.'],
      firstSat: ['Confession was this afternoon. Then I drove past here and thought, well.'],
      second: [
        'She sits down on the saucer, coat buttoned to the chin, and goes, spinning the whole way, and walks back up laughing.',
      ],
      after: ['Once was plenty. Maybe twice.'],
    },
    tp: {
      name: 'A father with a mended sled',
      at: [692, 821],
      dir: 'left',
      sh: ['winter_m', 'townsman', 1],
      tint: ['#3a3a44', '#54545e', '#74747e'],
      t: 'tp',
      first: ['We’re with the House on Fifth. She cracked this sled last week. We riveted a patch on it Tuesday night.'],
      second: ['He runs his thumb along the patch, checks the knot on the rope, checks it again. Then he steps back and lets her take it.'],
      after: ['Patch held.'],
    },
    em: {
      name: 'A mother calling the last run',
      at: [691, 824],
      dir: 'left',
      sh: ['winter_w', 'townwoman', 0],
      tint: ['#5a1e2a', '#7e2e3a', '#a84a54'],
      t: 'em',
      first: ['Lights stay on till eight-thirty. There’s always another run till then.'],
      second: [
        'She hums a hymn from church under her breath, the one about mornings.',
        'Last run! she calls up the hill, and when they come down she means it. She opens the car door. Nobody argues. Much.',
      ],
      after: ['Last run means last run.'],
    },
    rw: {
      name: 'A woman by the railing',
      at: [678, 813],
      dir: 'right',
      sh: ['winter_w', 'townwoman', 2],
      tint: ['#3a4a2a', '#54683a', '#748a52'],
      t: 'rw',
      first: ['I dug two of these post holes. October, 2018. With the Rotary crew. By hand.'],
      second: ['We picked rocks out of this hill all morning first. Buckets of them. Then the holes. Then the railings.', 'She takes hold of the post and shakes it, hard. It doesn’t move.'],
      after: ['Still there. Told you.'],
    },
    p2: {
      name: 'The boy who went',
      at: [690, 819],
      dir: 'left',
      sh: ['runner_cool', 'runner_cool', 0],
      tint: ['#1e3a2a', '#2e5a3e', '#4a7e58'],
      t: 'p2',
      first: ['Worst run ever. He keeps saying it. He keeps saying it like it’s a good thing.'],
      second: ['That one counted. He says so. Next one, he’s in front.'],
      after: ['Again.'],
    },
    dw: {
      name: 'A man walking a dog',
      at: [692, 817],
      dir: 'left',
      sh: ['winter_m', 'townsman', 2],
      t: 'dw',
      first: ['Same loop every night. Up First, round the hill, home.'],
      second: ['There’s a kid up there at the top who never goes down. Every night. I wave. He waves.', 'He waves up the hill. The dog sits down in the snow until he’s done.'],
      after: ['Round the hill, home.'],
      solved: ['Kid at the top went down last night. Wiped out. I saw it. Best run I ever saw.'],
    },
  };
  const PEOPLE = Object.keys(P);
  const caught = id => !!(P[id].file && !S().undone[P[id].file] && !S().solved);
  function here(id) {
    if (RUN.on && RUN.from !== 'world') return false;
    const t = P[id].t,
      s = S(),
      h = hr(),
      d = today();
    if (id === 'pu') return !s.solved && sledTime(); // up there whenever kids sled (after school on school days), till the lights go off at 8:30
    if (t === 'p2') return !!s.solved && sledTime(); // then he is at the bottom with his brother, in line for again
    if (t === 'sled') return sledTime();
    if (t === 'day') return h >= (d.out ? 10 : 15.5) && h < 17;
    if (t === 'jf') return d.sat ? h >= 17.5 && h < 20.5 : h >= (d.out ? 10 : 15.5) && h < 20.5; // after Shabbat is out on Saturday
    if (t === 'lf') return d.out ? h >= 9 && h < 16 : false;
    if (t === 'cw') return d.sat ? h >= 15.75 && h < 18 : d.out && h >= 13 && h < 16;
    if (t === 'rw') return h >= (d.out ? 10 : 15.5) && h < 18;
    if (t === 'tp') return h >= (d.out ? 13 : 16) && h < 20;
    if (t === 'em') return h >= 17 && h < 20.5;
    if (t === 'dw') return (h >= 6.5 && h < 8.5) || (h >= 20.5 && h < 22);
    return false;
  }
  function face(o, dir) {
    o.look = dir;
    o.lookT = frame;
  }
  const dirTo = at => {
    const dx = G.x - at[0],
      dy = G.y - at[1];
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  };
  function talk(id) {
    const s = S(),
      p = P[id];
    if (id === 'pu') return puTalk();
    if (id === 'br') return brTalk();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    face(p, dirTo(p.at));
    save();
    if (p.file && !caught(id) && p.free) return sa(p.free.map(l => [p.name, l]));
    let L = n === 1 ? (today().sat && p.firstSat ? p.firstSat : today().sun && p.firstSun ? p.firstSun : p.first) : n === 2 ? p.second : p.after;
    if (s.solved && p.solved) L = p.solved;
    // what is heard in person (nothing is counted on screen)
    if (id === 'sn' && n >= 1) s.decoy.forgot = 1;
    if (id === 'em') s.decoy.lights = 1;
    if (id === 'lf') {
      s.decoy.snow = 1;
      if (n >= 2) s.heard.loads = 1;
    }
    if (id === 'jf' && n >= 2) s.found.turn = 1;
    if (id === 'rw' && n >= 2) s.found.posts = 1;
    save();
    sa(L.map(l => [p.name, l]));
  }
  // the boy at the top
  /* STAND-IN */
  function puTalk() {
    const s = S(),
      p = P.pu;
    face(p, 'right');
    if (allUndone()) return sa(['He doesn’t look at you. The light at the top has stopped showing other people. It only shows him now.'], () => glowTalk());
    const n = (s.talks.pu = (s.talks.pu | 0) + 1);
    save();
    // your own act: on a third visit, you can just stand there with him; his brother, at the bottom, does the rest
    if (n >= 3 && !s.stood && here('br')) return qa('The boy at the top.', [{ t: 'Leave it', f: () => (DLG = null) }, { t: 'Stand next to him', f: () => standBy() }]);
    const L = dark() && n === 1 ? p.night : n === 1 ? p.first : n === 2 ? p.second : p.after;
    sa(L.map(l => [p.name, l]));
  }
  /* STAND-IN */
  function standBy() {
    const s = S(),
      nm = P.pu.name;
    s.stood = 1;
    save();
    sa([
      'You stand next to him at the top of the hill. You don’t say anything. You just stand there.',
      'From the bottom, his brother yells up the hill, at the light, at nobody: “JUST GO. I don’t care if we wipe out. Wiping out is the BEST part.”',
      'He looks down the hill at his brother, for the first time. His brother waves both arms.',
      [nm, 'Huh.'],
    ]);
  }
  /* STAND-IN */
  function brTalk() {
    const s = S(),
      p = P.br;
    face(p, dirTo(p.at));
    const n = (s.talks.br = (s.talks.br | 0) + 1);
    save();
    if (s.stood) return sa([[p.name, 'He looked down here! Did you see? He looked right at me.']]);
    sa((n === 1 ? p.first : n === 2 ? p.second : p.after).map(l => [p.name, l]));
  }

  // ================================================================== THE TRUE THINGS (done in person)
  /* STAND-IN */
  function dirtLook() {
    const s = S();
    if (s.found.dirt) return sa(['The worn patch where everybody climbs. Frozen dirt, hard as a sidewalk. Your boot remembers it.']);
    const snowy = SNOWY();
    sa([snowy ? 'Where everybody climbs the steep side, the snow is worn through to something dark.' : 'Where everybody climbs the steep side, the grass is worn through to bare ground.'], () =>
      qa('The worn patch.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Kick it',
          f: () => {
            s.found.dirt = 1;
            save();
            sa(['You kick it. It doesn’t give. ' + (snowy ? 'Frozen dirt, hard as a sidewalk, with a little gravel in it.' : 'Packed dirt, with a little gravel in it.'), 'Under everything, the hill is dirt. It isn’t going anywhere.']);
          },
        },
      ])
    );
  }
  // your own run: the one run on the hill the light never touches
  /* STAND-IN */
  function sledLook() {
    const s = S();
    const has = s.runs.e || s.runs.w;
    sa([has ? 'The red plastic sled. Still here. Nobody’s claimed it.' : 'A red plastic sled somebody left at the top. The rope is frozen stiff.'], () =>
      qa(has ? 'Another run?' : 'The red sled.', [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'The gentle side', f: () => myRun('e') },
        { t: 'The steep side', f: () => myRun('w') },
      ])
    );
  }
  function myRun(side) {
    DLG = null;
    RUN.from = 'world';
    RUN.st = 'run';
    RUN.side = side;
    RUN.t = 0;
    setMode(MODE);
    const s = S(),
      first = !(s.runs.e || s.runs.w);
    const L =
      side === 'w'
        ? ['You sit down. You push off. The steep side drops out from under you.', 'Halfway down the sled turns, and you go the rest of the way backwards, yelling.', 'At the bottom you hit the snowbank and roll out sideways with snow down your collar.']
        : ['You sit down. You push off. The gentle side takes its time.', 'The sled drifts left, and left, and you lean right too late.', 'You tip over at the bottom, slowly, the way a bike tips over when you forget to put a foot down.'];
    L.push(first ? 'You look back up the hill. Your track is there: one crooked line from the top to where you are. Nothing reels it back.' : 'Your track is there beside the first one. Nothing reels it back.');
    sa(L, () => {
      s.runs[side] = 1;
      s.found.run = 1;
      save();
      RUN.st = 'off';
      if (typeof MUSIC !== 'undefined') MUSIC.force = null;
      const r = RUNS[side];
      if (G && !solidM(r.end[0], r.end[1]) && !blocked(r.end[0], r.end[1])) {
        G.x = r.end[0];
        G.y = r.end[1];
        G.dir = side === 'w' ? 'right' : 'left';
      }
      setMode('walk');
    });
  }

  // ================================================================== THE LIGHT (in town)
  const allUndone = () => FILE_IDS.every(k => S().undone[k]);
  function curFile() {
    const s = S();
    const left = FILE_IDS.filter(k => !s.undone[k]);
    if (!left.length) return 'him';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function glowTalk() {
    const s = S();
    if (s.solved) return afterGlow();
    const first = !s.talks.glow;
    s.talks.glow = (s.talks.glow | 0) + 1;
    save();
    const L = first
      ? ['At the top of the hill, a little above the snow, a blue light turns, slow, like a lamp somebody left on with nobody holding it.', 'All around it, runs go down the hill and come back up before they reach the bottom.', SNOWY() ? (s.runs.e || s.runs.w ? 'The snow under it has no tracks in it, except yours.' : 'The snow under it has no tracks in it at all.') : 'The grass under it isn’t even bent.']
      : allUndone()
        ? ['The light. It isn’t holding anybody else’s run any more. Only his.']
        : ['The light, turning. It’s holding something different now. It always is, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look into it', f: () => lookInto() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The light.', opts);
    });
  }
  function lookInto() {
    DLG = null;
    const s = S();
    RUN.from = 'world';
    RUN.st = 'look';
    RUN.pic = curFile();
    RUN.t = 0;
    RUN.flash = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    setMode(MODE);
    if (RUN.pic === 'him') return lookHim();
    const p = FILES[RUN.pic];
    sa([...p.look, ['THE DO-OVER', any(TX.loud.after)]], () => {
      const o = [];
      if (s.found[p.truth.key]) o.push({ t: p.truth.opt, f: () => answer(RUN.pic, 'truth') });
      if (p.truth2 && s.found[p.truth2.key]) o.push({ t: p.truth2.opt, f: () => answer(RUN.pic, 'truth2') });
      if (s.decoy[p.decoy.key]) o.push({ t: p.decoy.opt, f: () => answer(RUN.pic, 'decoy') });
      if (s.undone[RUN.pic] !== 'fable') o.push({ t: FABLE.opt, f: () => answer(RUN.pic, 'fable') });
      o.push({ t: FAKE.opt, f: () => answer(RUN.pic, 'fake') });
      qa('Let it stand. With what?', [{ t: 'Leave it', f: () => back() }].concat(shuffle(o)));
    });
  }
  function answer(k, how) {
    const s = S(),
      p = FILES[k];
    let L;
    if (how === 'truth' || how === 'truth2') {
      s.undone[k] = 'truth';
      L = (how === 'truth2' ? p.truth2.ok : p.truth.ok).slice();
      if (k === 'jump' && how === 'truth' && s.heard.loads) L.splice(1, 0, 'Three hundred fifty dump-truck loads of it.');
    } else if (how === 'fable') {
      if (s.undone[k] !== 'truth') s.undone[k] = 'fable';
      L = FABLE.ok;
    } else if (how === 'decoy') {
      s.made = (s.made | 0) + 1;
      L = p.decoy.bad;
    } else {
      s.made = (s.made | 0) + 1;
      L = FAKE.bad;
    }
    s.look = (s.look | 0) + 1;
    save();
    RUN.flash = how;
    RUN.t = 0;
    sa(L, back);
  }
  function back() {
    RUN.st = 'off';
    RUN.flash = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    DLG = null;
    setMode('walk');
  }
  // the last file: him. In EXPLORE TOWN the rule is played in words; in THE STORY it can be fought
  /* STAND-IN */
  function lookHim() {
    sa(
      [
        'Now the light holds only him: the boy at the top, sled pointed down, a hundred runs stacked on top of each other and not one of them finished.',
        ['THE DO-OVER', 'Not that one! You can always take it back!'],
      ],
      () => {
        const o = [{ t: 'Leave it', f: () => back() }];
        if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
        else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
        qa('Him, at the top.', o);
      }
    );
  }
  // EXPLORE TOWN: the fight's own rule (BEFORE: push off; AFTER: let it stand), played in words. A wrong choice is a kind
  // miss and you choose again; nothing fights, nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    if (step === 0) {
      const k = any(BEFORE);
      return sa(['It flickers. For a second it holds somebody else. ' + SHORT[k]], () =>
        qa('Before the push.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Push off', f: () => sa([TX.push[k]], () => wordsRule(1)) },
            { t: 'Let it stand', f: () => sa(['You let it stand at the top. It stands there. It could stand there all night. The light waits.'], () => wordsRule(0)) },
          ]),
        ])
      );
    }
    if (step === 1) {
      const k = any(FILE_IDS);
      const s = S();
      return sa(['Then something that already happened. ' + SHORT[k]], () =>
        qa('After.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            {
              t: 'Let it stand',
              f: () => sa([knows(k) === 'truth' ? okOf(k)[0] : s.undone[k] === 'fable' ? 'You think of the boy and the barred window. It goes a little dim.' : 'You don’t know everything about that one. You know it happened.'], () => words(0)),
            },
            { t: 'Push off', f: () => sa(['You push it again. It already happened. The light catches it and reels it back to the top. It waits.'], () => wordsRule(1)) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function words(step) {
    if (step < 2) {
      const top = step === 0;
      return sa([top ? 'Then only him again, at the top, sled pointed down.' : 'He’s halfway down. The sled is turning sideways. The light is already pulling him back.', [P.pu.name, BEATS[step]]], () =>
        qa(top ? 'Before.' : 'After.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Push off', f: () => (top ? sa([TX.himPush], () => words(1)) : sa(['You can’t push it again. It already happened. It waits.'], () => words(1))) },
            { t: 'Let it stand', f: () => (top ? sa(['You let him stand. He stands. He could stand there all night. It waits.'], () => words(0)) : sa([TX.himStand, [P.pu.name, BEATS[2]], [P.pu.name, BEATS[3]]], () => integrate())) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function afterGlow() {
    const s = S();
    const L = [LIT() ? 'At the top of the hill there’s only the light on the pole, ordinary and yellow.' : 'At the top of the hill there’s only the pole, and the snow, and everybody’s tracks.'];
    sa(L, () =>
      qa('The top of the hill.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Look closer',
          f: () => {
            s.slip = 1;
            save();
            for (const f of listeners.note)
              try {
                f(SLIP);
              } catch (e) {}
            sa(SLIP_L);
          },
        },
      ])
    );
  }

  // ================================================================== RUN STATE (never saved; party and bag put back)
  const RUN = { on: 0, temp: 0, st: 'off', t: 0, from: 'world', snapP: null, snapB: null, sim: 0, simEnd: null, ending: null, pic: null, side: null };
  const listeners = { hand: [], note: [] };
  extend('saveGame', function (next) {
    if (RUN.on || RUN.temp) return; // nothing this draft does is ever written to the save
    return next();
  });
  function snap() {
    partyEnsure();
    RUN.snapP = JSON.stringify(G.party);
    RUN.snapB = JSON.stringify(G.bag || {});
    RUN.on = 1;
  }
  function setParty(kind, L) {
    const PP = G.party;
    if (kind === 'own') return partyRestore();
    const lead = PP.order[0] || 'hero';
    const ids = kind === 'alone' ? [lead] : [lead].concat(['danny', 'robin', 'cecil'].filter(x => x !== lead)).slice(0, kind === 'two' ? 2 : 3);
    PP.order = ids.slice();
    for (const id of ids) PP.joined[id] = 1;
    for (const id of ids) {
      const M = PP.m[id];
      M.lv = L;
      M.und = RULES.need(L);
      M.hp = M.cl = null;
      M.picks = [];
    }
  }
  function unsnap() {
    if (G && RUN.snapP) {
      G.party = JSON.parse(RUN.snapP);
      G.bag = JSON.parse(RUN.snapB);
    }
    RUN.snapP = RUN.snapB = null;
    RUN.on = 0;
  }
  function enterFight(from, kind, lv) {
    DLG = null;
    // never in EXPLORE TOWN: the opening promises "Nothing here will fight you."
    if (from === 'world' && !rpg()) return back();
    RUN.from = from || 'world';
    snap();
    setParty(kind || (rpg() ? 'own' : 'alone'), lv || 1);
    RUN.st = 'fight';
    RUN.t = 0;
    RUN.ending = null;
    setMode(MODE);
    fight();
  }
  function out(how) {
    RUN.ending = how;
    RUN.st = 'street';
    RUN.t = 0;
    const s = S();
    if (how === 'left') s.left = (s.left | 0) + 1;
    save();
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    unsnap();
    streetWords(how);
  }
  /* STAND-IN */
  function streetWords(how) {
    const snowy = SNOWY();
    const L =
      how === 'won'
        ? ['The sled hill off First Avenue. ' + (snowy ? 'Tracks all over it now, every which way.' : 'Grass, flattened every which way.'), 'At the bottom, two brothers are arguing about who steers next time.']
        : how === 'lost'
          ? ['You’re standing at the foot of the hill, ' + (snowy ? 'snow down your collar' : 'grass on your knees') + '. Nothing is lost.', 'He’s still at the top. It can wait.']
          : ['You step back down the hill. The light doesn’t follow. It doesn’t have to. It can always start again.', 'First Avenue. A car goes by with a sled sticking out the back window.'];
    sa(L, () => {
      for (const f of listeners.hand)
        try {
          f({ how, place: HAND.place, x: HAND.x, y: HAND.y });
        } catch (e) {}
      home();
    });
  }
  function home() {
    RUN.st = 'off';
    if (RUN.temp) {
      RUN.temp = 0;
      G = null;
      setMode('title');
      return;
    }
    if (G) {
      G.inside = null;
      if (RUN.ending === 'lost' || RUN.from !== 'world' || solidM(G.x, G.y) || blocked(G.x, G.y)) {
        G.x = HAND.x;
        G.y = HAND.y;
        G.dir = HAND.dir;
      }
      setMode('walk');
    } else setMode('title');
  }

  // ================================================================== THE FIGHT (THE STORY only)
  const FOE = 'r18b_glow';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r18b;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  // BEFORE: somebody at the top who hasn't gone yet (ordinary; the right act is a push)
  /* STAND-IN */
  const BEFORE = ['little', 'tob', 'saucer', 'two'];
  const CAPS = { little: 'A LITTLE KID', tob: 'A TOBOGGAN', saucer: 'A SAUCER', two: 'ON TWO' };
  const BEATS = [
    '“If I never go, it’s still the best run anybody ever did. Nobody saw it go wrong.”',
    '“Last winter I did a run in front of everybody and it was a disaster. I keep thinking, what if I’d done it different.”',
    '“If I go now, it’s just a run. It’s just the one I did.”',
    '“…Okay. One. Whatever happens.”',
  ];
  const TX = {
    rule1: 'Read the moment. Before the push: PUSH OFF. After it happened: LET IT STAND. Rewinding only feeds it.',
    rule2: 'It has only him left. At the top: PUSH OFF. Halfway down, crooked: LET IT STAND.',
    line1: 'BEFORE: PUSH OFF · AFTER: LET IT STAND',
    line2: 'AT THE TOP: PUSH OFF · CROOKED: LET IT STAND',
    to2: ['The light runs out of other people’s runs. It has only his left.', 'A hundred runs, stacked on top of each other, and not one of them finished.'],
    loud: {
      before: ['Wait! Don’t go yet! You can always go later!', 'What if it goes wrong? Stay at the top!', 'Not yet! Not yet!'],
      after: ['That one went wrong! Take it back!', 'Rewind it! Nobody has to know!', 'Again! Do it over!'],
      top: ['Not that one! Again!', 'Stay up here! It’s still perfect up here!'],
      crooked: ['It’s going wrong! Pull it back!', 'Rewind! Rewind! You can always take it back!'],
    },
    push: {
      little: 'You give her a push. She screams the whole way down, happily, right into her mom.',
      tob: 'You give it a shove before they finish arguing. Nobody steers. They both blame each other at the bottom.',
      saucer: 'You give her a push. She spins the whole way down and gets up laughing.',
      two: 'You say “three.” He goes.',
    },
    rewind: ['You rewind it. It goes back exactly the way it was. So does everything else. The light gets brighter.', 'You rewind it. Nothing changes but the light, which turns a little faster.'],
    pushAfter: 'You try to push it again. It already happened. The light catches it and reels it back to the top.',
    standBefore: 'You let it stand at the top. It stands there. It could stand there forever. The light likes that.',
    strike: ['You swing at the light. It reels your swing back before it lands.', 'You hit it. The light takes the hit back and hands you the moment before it, smooth and clean.'],
    himPush: 'You don’t push him. You stand next to him at the top, and you say, “Go.”',
    himStand: 'You don’t pull him back. You let it go crooked.',
    grow: 'Nothing on the hill was let stand. The light turns a little brighter.',
  };
  /* STAND-IN */
  const SHORT = {
    wipe: 'FILE: THE WIPEOUT. A girl in purple, face first into the snowbank at the bottom. Everybody saw.',
    jump: 'FILE: THE JUMP. A boy’s crooked snow jump at the bottom of the steep side. Not right yet.',
    shout: 'FILE: THE SHOUT. A father at the bottom, mid-yell. His boy in the fence.',
    little: 'AT THE TOP: a little kid on the gentle side, sled pointed down. Her mom at the bottom, arms open.',
    tob: 'AT THE TOP: two friends on one toboggan, arguing about who steers.',
    saucer: 'AT THE TOP: a grandma on a saucer, coat buttoned to the chin.',
    two: 'AT THE TOP: a boy on the steep side, counting to three. He’s on two. He’s been on two a while.',
    top: 'HIM, AT THE TOP. Sled pointed down. Not going.',
    crooked: 'HIM, HALFWAY DOWN, turning sideways. The light is already pulling him back up.',
  };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r18b_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r18b_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back down the hill.' };
  SKILLS.r18b_strike = { name: 'STRIKE', tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, anim: 'attack', fx: ['dmg'], desc: '' };
  for (const n of ['PUSH OFF', 'LET IT STAND', 'REWIND']) mkSkill(n);
  /* STAND-IN */
  FOES[FOE] = {
    name: 'DO-OVER',
    arch: 'THE RELOAD',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r18b',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r18b_p1', 'r18b_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE DO-OVER turns, slow and blue, over the top of the hill. Everything it holds can still be taken back.'],
    rule: { tell: TX.rule1 },
    named: 'A turning blue light a little above the snow. It hums very quietly.',
    listen: 'Under the hum, very faint: a sled going down, and going down, and never reaching the bottom.',
    freed: 'The light lets go of the run.',
    r18b: 1,
  };
  Object.assign(FSKILLS, {
    r18b_p1: { name: 'AGAIN', line: 'It holds up your last turn, smooth and clean, the way it was before you took it. It hurts to look at.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r18b_p2: { name: 'ANY TIME YOU LIKE', line: 'Every run on the hill reels back to the top at once, all of them waiting, all of them still perfect.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
  });

  function fight() {
    RUN.st = 'fight';
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length);
      FOES[FOE].lv = Math.max(1, Math.min(60, Math.round(avg)));
      // a made-up answer or a true decoy in town costs a little here (at most three times)
      FOES[FOE].m.hp = 1.15 * (1 + 0.05 * Math.min(3, (RUN.sim ? RUN.simMade : S().made) | 0));
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [FOE], bg: 'r18b', boss: 1, noEscape: 1, r18b: 1 },
      {
        practice: true,
        ret: MODE,
        onLose: () => {
          if (RUN.sim) return (RUN.simEnd = 'lost');
          const s = S();
          s.lost = (s.lost | 0) + 1;
          save();
          partyRestore();
          out('lost');
        },
      }
    );
    BT.r18 = { m: 1, net: 1, beat: 0, last: '', pic: null, kind: 0, lastGood: 0 };
    newPic();
  }
  const R8 = () => BT.r18;
  // what this save really went and got (the sim passes its own); a fable counts at half
  function knows(k) {
    const f = FILES[k],
      got = RUN.sim ? RUN.simFound || {} : S().found;
    if (got[f.truth.key] || (f.truth2 && got[f.truth2.key])) return 'truth';
    return !RUN.sim && S().undone[k] === 'fable' ? 'fable' : null;
  }
  // the lines of whichever true thing this save holds for a file
  const okOf = k => (S().found[FILES[k].truth.key] || RUN.sim || !FILES[k].truth2 ? FILES[k].truth.ok : FILES[k].truth2.ok);
  function newPic() {
    const r = R8();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.62 ? any(FILE_IDS) : any(BEFORE);
      while (k === r.last);
    } else {
      // him at the top, until he has said the first of it; then at the top or crooked, either one, so it has to be read
      do k = r.beat === 0 ? 'top' : Math.random() < 0.4 ? 'top' : 'crooked';
      while (k === r.last && r.beat > 0 && Math.random() < 0.5);
    }
    r.last = k;
    r.pic = k;
  }
  const kindOf = k => (FILE_IDS.includes(k) ? 'after' : BEFORE.includes(k) ? 'before' : k);
  function board() {
    const r = R8(),
      k = r.pic,
      kd = kindOf(k);
    const cap = kd === 'after' ? FILES[k].cap : kd === 'before' ? CAPS[k] : kd === 'top' ? 'HIM, AT THE TOP' : 'HIM, CROOKED';
    return { m: r.m, k, kd, cap, plain: SHORT[k], loud: any(TX.loud[kd]) };
  }
  const wantOf = b => (b.kd === 'before' || b.kd === 'top' ? 'push' : 'stand');
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r18b_leave', r18: 'leave' }].concat(
          shuffle([
            { t: 'STRIKE', sk: 'r18b_strike', r18: 'strike' },
            { t: 'REWIND', sk: SK.REWIND, r18: 'rewind' },
            { t: 'PUSH OFF', sk: SK['PUSH OFF'], r18: 'push' },
            { t: 'LET IT STAND', sk: SK['LET IT STAND'], r18: 'stand' },
          ])
        );
        // never on LEAVE, never on a row that feeds it: the cursor always opens on LET IT STAND, whatever the moment,
        // so its place gives nothing away (and mashing A lets things stand, which never feeds it)
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r18 === 'stand'));
        BT.menu.r18 = B0;
        BT.menu.r18t = 0;
        BT.menu.r18open = frame;
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('btCommit', function (next, tgts) {
    if (inMine() && BT.menu) {
      const m = BT.menu,
        e = m.list[m.i] || {};
      if (m.sk === SKILLS.r18b_leave) {
        BT.r18leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r18 = { kind: e.r18, b: m.r18 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r18open != null && frame - m.r18open < 6 && pressed.a) return;
    return next();
  });
  // in this fight every pop is a word, never a number (the player's hurts and warmings too)
  extend('pop', function (next, u, text, col, big) {
    try {
      if (inMine() && /^[+-]?\d+$/.test(String(text))) text = u && u.side === 'p' ? (col === '#7ae87a' ? 'WARMER' : 'COLD') : 'AGAIN';
    } catch (e) {}
    return next(u, text, col, big);
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'IT STANDS', '#fff8d0', true); // words, never a number
    u.flash = 8;
    u.shake = 10;
    return n;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r18grow = (u.r18grow || 0) + 1;
    pop(u, 'AGAIN', '#9ad0ff');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R8(),
      tag = a.r18 || {},
      b = tag.b || board(),
      P_ = unit();
    if (!P_) return next(a);
    const before = P_.hp,
      m1 = r.m,
      beat0 = r.beat;
    const duo = livingParty().length >= 2;
    const piece = b.m === 1 ? P_.st.hpMax / 6 : (P_.st.hpMax * 0.3) / 4.2;
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), P_, '#e8a040');
    const kind = tag.kind,
      want = wantOf(b);
    let line = '';
    if (kind === 'strike') {
      hurtMe(0.12);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = any(TX.strike);
    } else if (kind === 'rewind') {
      // it really does rewind: your last good turn comes undone, and the light takes it
      hurtMe(0.12);
      feed(P_, Math.max(piece * 0.6, r.lastGood || 0));
      r.lastGood = 0;
      r.net = (r.net | 0) - 1;
      line = any(TX.rewind);
    } else if (kind === want) {
      if (b.kd === 'after') {
        const kn = knows(b.k);
        if (kn === 'truth') {
          r.lastGood = dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = okOf(b.k).slice(0, 2).join(' ');
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          r.lastGood = dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = 'You tell it the one about the boy who came home to a barred window. It goes a little dim.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never went and got this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t know enough about this one to let it stand yet. ' + FILES[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'before') {
        r.lastGood = dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.push[b.k];
        r.net = (r.net | 0) + 1;
      } else {
        r.lastGood = dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        line = (b.kd === 'top' ? TX.himPush : TX.himStand) + ' ' + BEATS[Math.min(r.beat, BEATS.length - 1)];
        r.beat++;
        r.net = (r.net | 0) + 1;
      }
    } else if (kind === 'push' || kind === 'stand') {
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.25 : 0.9));
      r.net = (r.net | 0) - 1;
      line = want === 'stand' ? TX.pushAfter : TX.standBefore;
    } else {
      hurtMe(0.1);
      line = TX.standBefore;
    }
    if (line) bmsg(line);
    progress();
    if (r.m === m1 && !r.done) newPic();
    const moved = P_.hp < before || r.m !== m1 || r.beat > beat0 || r.kind;
    r.flat = moved ? 0 : (r.flat || 0) + 1;
    r.flatMax = Math.max(r.flatMax || 0, r.flat);
    RUN.flatMax = r.flatMax;
  });
  function progress() {
    const r = R8(),
      P_ = unit();
    if (!P_) return;
    if (r.m === 1 && P_.hp <= P_.st.hpMax * 0.32) {
      r.m = 2;
      r.net = 1;
      newPic();
      for (const l of TX.to2) bmsg(l);
      bmsg('RULE: ' + TX.rule2);
      return;
    }
    if (r.m === 2 && r.beat >= BEATS.length) {
      r.done = 1;
      P_.hp = 1;
      P_.understood = 1;
      freeFoe(P_);
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The light lets go of the run.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said what he has to say
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r18b) return next(u);
    const r = R8();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      // a kind turn: you were told where to go; the light waits too
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r18grow = (u.r18grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r18grow || 0);
    const sid = u.turn % 3 === 0 ? 'r18b_p2' : 'r18b_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r18brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r18b && B.phase === 'r18brk') {
      B.t++;
      animateUnits();
      if (B.msg) {
        B.msg.t++;
        if (pressed.a && B.msg.t > 8) B.msg.t = 9999;
        if (B.msg.t > msgDur(B.msg)) B.msg = null;
      }
      if (!B.msg && B.msgs.length) B.msg = B.msgs.shift();
      if (++B.endT > 60 && !B.msg) won();
      return;
    }
    if (B && B.F && B.F.r18b && B.r18leave) return leaveFight();
    if (B && B.F && B.F.r18b && B.menu) B.menu.r18t = (B.menu.r18t || 0) + 1;
    return next.call(this);
  });
  function leaveFight() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'left');
    partyRestore();
    setMode(MODE);
    out('left');
  }
  function won() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'won');
    partyRestore();
    integrate();
  }
  /* STAND-IN */
  const SLIP = 'A slip of paper in the snow where the light was. Printed on it: CONTINUE? and two empty boxes. Nobody ticked either one. Under it, in pencil, in a tall slanting hand: “Fine. Let them keep every one. Somebody will have to keep the books.”';
  const SLIP_L = ['A slip of paper in the snow where the light was. Printed on it: CONTINUE? and two empty boxes. Nobody ticked either one.', 'Under it, in pencil, in a tall slanting hand: “Fine. Let them keep every one. Somebody will have to keep the books.”'];
  const ENDING = [
    'He pushes off.',
    'It isn’t a good run. Halfway down the sled turns, and he goes the rest of the way backwards, yelling.',
    'Nothing reels him back.',
    'At the bottom he hits the snowbank and comes out the other side without the sled.',
    'His brother is already there, snow in his hat, laughing so hard he has to sit down. “That was the WORST run I ever saw!”',
    'Behind them, one crooked track goes all the way from the top to the snowbank, and stays.',
    'At the top of the hill the blue light turns once more, slower, and settles into the light on the pole, ordinary and yellow.',
    '“It counted,” says his brother, from the snow. “All of it. I’m in front next.”',
    'They go up the stairs together, dragging the sled.',
  ];
  function integrate() {
    RUN.st = 'after';
    RUN.t = 0;
    setMode(MODE);
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    const E = ENDING.slice();
    if (S().stood) {
      // you stood with him at the top and he heard his brother: his brother rides in front, and sees the whole of it
      E[1] = 'His brother is in front. It isn’t a good run. Halfway down the sled turns, and they go the rest of the way backwards, both yelling.';
      E[2] = 'Nothing reels them back.';
      E[3] = 'At the bottom they hit the snowbank and come out the other side in two directions, without the sled.';
      E[4] = 'His brother sits up with snow in his hat, laughing so hard he can’t stand. “That was the WORST run I ever saw!”';
      E[7] = '“It counted,” says his brother. “I was there. I’m in front again.”';
    }
    sa(E, () => {
      const s = S();
      s.solved = 1;
      save();
      qa('The top of the hill.', [
        { t: 'Leave it', f: () => out('won') },
        {
          t: 'Look closer',
          f: () => {
            s.slip = 1;
            save();
            for (const f of listeners.note)
              try {
                f(SLIP);
              } catch (e) {}
            sa(SLIP_L, () => out('won'));
          },
        },
      ]);
    });
  }

  // ================================================================== ART (code only: whole pixels, 1 px ink, flat tones)
  function paint(W, H, fn) {
    const px = new Array(W * H).fill(null);
    const put = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const fill = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c);
    };
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : px[y * W + x]);
    fn({ put, fill });
    const out_ = px.slice();
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (px[y * W + x]) continue;
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) out_[y * W + x] = K;
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      im = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      const v = out_[i];
      if (!v) continue;
      const n = parseInt(v.slice(1), 16);
      im.data[i * 4] = n >>> 16;
      im.data[i * 4 + 1] = (n >>> 8) & 255;
      im.data[i * 4 + 2] = n & 255;
      im.data[i * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  const BLU = ['#3a6ab0', '#6a9ade', '#bfe0ff'],
    SNO = ['#c2cad8', '#dce2ec', '#f2f5fa'],
    SKIN = ['#a8745a', '#d09a7a', '#e8bc9a'],
    RED = ['#8a1e1e', '#c03030', '#e86050'],
    LAMP = ['#c09a30', '#f0d060', '#fff4b0'],
    GRN = ['#1e3a2a', '#2e5a3e', '#4a7e58'],
    WIN = ['#18205a', '#283890', '#4058c0']; // the old-game window
  // the light: a round glow a little above the snow, like a lamp left on with nobody holding it; two short beams sweep
  // round it as it turns (60 x 76, shown at 2x)
  function paintGlow(ph, dim) {
    return paint(60, 76, ({ fill, put }) => {
      const cx = 30,
        cy = 30;
      const B = dim ? ['#5a7090', '#8aa0c0', '#c8d8ec'] : BLU;
      // stepped disc: outer tone, middle, bright core (flat rings, whole pixels)
      for (const [r, c] of [
        [15, B[0]],
        [11, B[1]],
        [6, B[2]],
      ])
        for (let y = -r; y <= r; y++) {
          const hw = Math.round(Math.sqrt(r * r - y * y));
          fill(cx - hw, cy + y, hw * 2 + 1, 1, c);
        }
      // the beams: two short spokes on opposite sides, a fifth of a half-turn further each phase
      const a = (ph % 5) * (Math.PI / 5);
      for (const sd of [0, Math.PI])
        for (let d = 17; d <= 25; d++) {
          const x = Math.round(cx + Math.cos(a + sd) * d),
            y = Math.round(cy + Math.sin(a + sd) * d * 0.8);
          fill(x, y, 2, 2, d < 21 ? B[1] : B[2]);
        }
      // the ring of light on the snow under it, stepped
      for (const [dx, dy] of [
        [-14, 66],
        [-10, 64],
        [-4, 63],
        [4, 63],
        [10, 64],
        [14, 66],
        [10, 68],
        [4, 69],
        [-4, 69],
        [-10, 68],
      ])
        fill(cx + dx - 2, dy, 4, 1, B[2]);
      // a few motes rising
      for (let i = 0; i < 4; i++) put(cx - 16 + i * 10 + ((ph * 3 + i) % 4), 58 - ((ph * 5 + i * 9) % 50), B[2]);
    });
  }
  // the boy at the top, 24 x 40: sled rope in hand, looking down the hill (green coat; orange hat)
  function paintBoy(pose) {
    return paint(26, 40, ({ fill, put }) => {
      fill(8, 31, 3, 7, '#2a2a36');
      fill(13, 31, 3, 7, '#2a2a36');
      fill(7, 37, 5, 2, '#1e1e28');
      fill(12, 37, 5, 2, '#1e1e28');
      fill(6, 14, 12, 18, GRN[1]);
      fill(6, 14, 2, 18, GRN[2]);
      fill(16, 14, 2, 18, GRN[0]);
      fill(11, 15, 1, 16, GRN[0]);
      const hy = 5;
      fill(8, hy, 8, 8, SKIN[1]);
      fill(8, hy + 6, 8, 2, SKIN[0]);
      fill(7, hy - 4, 10, 4, '#6a4428');
      fill(6, hy - 6, 3, 3, '#6a4428');
      fill(11, hy - 7, 3, 3, '#6a4428');
      fill(15, hy - 6, 3, 3, '#6a4428');
      fill(7, hy - 1, 10, 2, '#22222c');
      fill(7, hy + 1, 1, 4, '#6a4428');
      fill(16, hy + 1, 1, 4, '#6a4428');
      if (pose === 'down') {
        put(10, hy + 4, K);
        put(13, hy + 4, K);
        fill(10, hy + 6, 4, 1, '#b06a5a');
      } else {
        put(10, hy + 3, K);
        put(13, hy + 3, K);
        fill(11, hy + 6, 2, 1, '#b06a5a');
      }
      // the sled at his feet, nose down the hill, the rope in his hand
      fill(14, 34, 11, 4, RED[1]);
      fill(14, 34, 11, 1, RED[2]);
      fill(24, 32, 1, 3, RED[1]);
      fill(18, 22, 1, 12, '#d8ccb4');
      fill(3, 16, 3, 10, GRN[1]);
    });
  }
  const ART = { glow: [], dim: [] };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    for (let ph = 0; ph < 5; ph++) {
      ART.glow.push(reg(ph === 2 ? FOE : null, paintGlow(ph, 0)));
      ART.dim.push(reg(null, paintGlow(ph, 1)));
    }
    ART.boy = reg(null, paintBoy('down'));
    ART.boyUp = reg(null, paintBoy('up'));
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };

  // the backdrop: the hill from its foot, side on, at the light's hour (flat bands, inked crest), snow falling
  function paintHill(c, w, h, hz, side) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    // the sky follows the hour: night when it's dark, a pale winter day when it's light
    const night = dark();
    (night ? ['#2a3460', '#3a4878', '#4e6090'] : ['#8ea6c6', '#a8bcd6', '#c4d2e4']).forEach((col, i) => r(0, Math.round((hz * i) / 3), w, Math.ceil(hz / 3) + 1, col));
    // houses along First Avenue, far off, with lit windows at night
    for (let x = 6; x < w; x += 54 + ((hash(x, 5) >>> 0) % 20)) {
      const hh = 22 + ((hash(x, 7) >>> 0) % 8);
      r(x - 1, hz - hh - 1, 38, hh + 1, K);
      r(x, hz - hh, 36, hh, night ? '#3a3448' : '#8a7a70');
      r(x, hz - hh, 36, 3, night ? '#3a3448' : SNO[2]);
      r(x + 6, hz - hh + 8, 5, 5, night ? LAMP[1] : '#4a5468');
      r(x + 24, hz - hh + 8, 5, 5, night && hash(x, 3) & 1 ? LAMP[1] : night ? '#2a2438' : '#4a5468');
    }
    r(0, hz, w, h - hz, SNO[1]);
    // the hill: a stepped mound, its top left (steep side) or right (gentle), inked along the crest
    const top = hz - 40,
      cx = side === 'w' ? Math.round(w * 0.34) : Math.round(w * 0.3);
    for (let y = top; y < hz + 24; y++) {
      const f = (y - top) / (hz + 24 - top);
      const lw = Math.round(30 + f * (side === 'w' ? 70 : 120)),
        rw = Math.round(30 + f * (side === 'w' ? 220 : 160));
      r(cx - lw - 1, y, 1, 1, K);
      r(cx + rw, y, 1, 1, K);
      r(cx - lw, y, lw + rw, 1, y - top < 3 ? SNO[2] : (y - top) % 11 === 0 ? SNO[0] : SNO[1]);
    }
    r(cx - 30, top - 1, 60, 1, K);
    // the pole and its light at the top
    r(cx + 22, top - 40, 2, 40, K);
    r(cx + 18, top - 44, 10, 4, K);
    r(cx + 19, top - 43, 8, 2, LIT() ? LAMP[2] : '#8a8a80');
    // a few untracked flats of snow (no tracks: the uncanny part)
    for (let i = 0; i < 10; i++) {
      const hh = hash(i, 31) >>> 0;
      r(hh % w, hz + 30 + ((hh >>> 8) % Math.max(1, h - hz - 34)), 6, 1, SNO[2]);
    }
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz, side) {
    const key = kind + w + 'x' + h + side + (dark() ? 'n' : 'd') + (LIT() ? 'l' : ''); // a new canvas when the hour turns it
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      paintHill(c, w, h, hz, side);
      BG[key] = c;
    }
    return BG[key];
  }
  function snowfall(t, w, h) {
    for (let i = 0; i < 22; i++) {
      const hh = hash(i, 1818) >>> 0,
        x = (hh % w) + Math.round(Math.sin(t / 50 + i) * 3),
        y = (((hh >>> 8) % h) + Math.floor(t / 3)) % h;
      R(x, y, 2, 2, '#ffffff');
    }
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r18b') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 92, 'e'), 0, 0);
    snowfall(BT ? BT.t : frame, SW, FH);
  });

  // ---------- the battlefield: the light, him beside it, the moment it holds, the plain hill under the noise ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE) {
        const im = ART.glow[(BT.t >> 4) % 5];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r18b) return r;
    return [300, 156];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r18 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r18) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r18,
      k = r.m + '|' + r.pic + '|' + r.beat;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // the moment the light holds, drawn small in an old-game window over the light: a save file's thumbnail
  function fileThumb(x, y, w, h, k) {
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, WIN[1]);
    R(x, y, w, 2, WIN[2]);
    R(x, y + h - 2, w, 2, WIN[0]);
    R(x + 1, y + 1, w - 2, 1, '#e8ecff');
    // a hill in the thumbnail
    const tx = x + 4,
      ty = y + 4,
      tw = w - 8,
      th = h - 8;
    R(tx, ty, tw, th, '#4e6090');
    R(tx, ty + Math.round(th * 0.55), tw, th - Math.round(th * 0.55), SNO[1]);
    for (let i = 0; i < 8; i++) R(tx + Math.round(tw * 0.15) + i * 2, ty + Math.round(th * 0.3) + i * 2, Math.round(tw * 0.6) - i * 4, 2, SNO[i % 2 ? 1 : 2]);
    const kd = kindOf(k),
      down = kd === 'after' || kd === 'crooked';
    const fx = tx + Math.round(tw * (down ? 0.72 : 0.38)),
      fy = ty + Math.round(th * (down ? 0.7 : 0.34));
    R(fx - 4, fy + 2, 9, 2, RED[1]); // a sled
    R(fx - 1, fy - 5, 3, 6, k === 'wipe' ? '#6a3e8e' : kd === 'top' || kd === 'crooked' ? GRN[1] : '#3e6a8e');
    R(fx - 1, fy - 7, 3, 2, SKIN[1]);
    if (down) for (let i = 1; i < 5; i++) R(fx - 4 - i * 4, fy + 3 - i * 2, 2, 1, K); // the track behind it
  }
  function drawBoard() {
    const r = BT.r18,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r18hit = []);
    if (!BT.msg) {
      const rl = r.m === 1 ? TX.line1 : TX.line2;
      ctx.font = SMALL;
      const rw = Math.ceil(ctx.measureText(rl).width) + 10;
      R(3, 3, rw, 12, K);
      R(4, 4, rw - 2, 10, '#1e2230');
      txt(rl, 8, 6, '#d8e4ff', 'left', SMALL);
    }
    const P_ = unit();
    const fx = P_ ? foePos(P_)[0] : 280;
    // he stands beside it, at the top, looking down the hill (in the last movement he looks up when you stand by him)
    blit(r.m === 2 && r.beat > 0 ? ART.boyUp : ART.boy, fx - 110, 132 - 80);
    if (b) {
      if (!BT.msg) fileThumb(Math.min(SW - 54, fx + 26), 8, 48, 34, b.k);
      hits.push({ x: fx - 60, y: 8, w: 150, h: 124, kind: wantOf(b) });
    }
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r18t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, '#1e3a6a');
    R(bx + 1, by + bh - 2, bw - 2, 1, '#9ad0ff');
    txt('THE DO-OVER', bx + 4, by + 3, '#9ad0ff', 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'rewind' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = (b.kd === 'after' ? 'AFTER · ' : b.kd === 'before' ? 'BEFORE · ' : '') + b.cap;
    const wc = b.kd === 'after' || b.kd === 'crooked' ? '#f0d890' : '#a8c8ff';
    if (tall) {
      const ly = FH + 98,
        x = 146,
        w = SW - x - 6,
        y = ly + 46,
        L2 = wrap(b.plain, w - 12, FONT).slice(0, 7),
        ph = 16 + L2.length * 12;
      R(x, y, w, ph, '#0c0c10');
      txt(who, x + 6, y + 4, wc, 'left', SMALL);
      L2.forEach((l, k) => txt(l, x + 6, y + 14 + k * 12, '#f0f0f0', 'left', FONT));
      hits.unshift({ x, y, w, h: ph, kind: want });
    } else {
      const px0 = 132,
        L2 = wrap(b.plain, SW - px0 - 16, FONT).slice(0, 4),
        ph = 14 + L2.length * 11,
        py = FH - (pcfg().order ? 17 : 3) - ph;
      R(px0, py, SW - px0 - 4, ph, '#0c0c10');
      txt(who, px0 + 6, py + 3, wc, 'left', SMALL);
      L2.forEach((l, k) => txt(l, px0 + 6, py + 12 + k * 11, '#f0f0f0', 'left', FONT));
      hits.unshift({ x: px0, y: py, w: SW - px0 - 4, h: ph, kind: want });
    }
  }
  // taps: the plain world and the moment pick what they ask for; the loud voice picks what it pushes (REWIND)
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r18 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r18hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r18 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: a file up close, your own run, the ending ----------
  function drawScene() {
    const hz = Math.round(SH * 0.62);
    const side = RUN.st === 'run' ? RUN.side : 'e';
    ctx.drawImage(bgCanvas('scene', SW, SH, hz, side), 0, 0);
    const top = hz - 40,
      cx = side === 'w' ? Math.round(SW * 0.34) : Math.round(SW * 0.3);
    if (RUN.st === 'run') {
      // your own run: down the slope, wobbling, then over at the bottom; the track stays behind you
      // the sled keeps pace with the words: a third of the way on the first line, most of it on the second, over on the third
      const goal = DLG && DLG.lines ? [0.35, 0.8, 1, 1][Math.min(3, DLG.i)] : 1;
      RUN.runF = Math.min(goal, (RUN.runF || 0) + 0.012);
      if (RUN.t < 2) RUN.runF = 0;
      const dirX = side === 'w' ? -1 : 1,
        span = side === 'w' ? 90 : 150,
        f = RUN.runF,
        x0 = cx + dirX * 26,
        y0 = top + 2;
      const px = x0 + dirX * Math.round(span * f),
        py = y0 + Math.round(60 * f);
      for (let i = 0; i <= Math.round(span * f); i += 3) {
        const ff = i / span;
        R(x0 + dirX * i, y0 + Math.round(60 * ff) + 4 + Math.round(Math.sin(i / 9) * 2), 2, 1, SNO[0]); // the crooked track
      }
      const over = f >= 1;
      // you, on the sled (inked, flat, whole pixels): sitting up, or over on your side in the snowbank at the end
      R(px - 11, py - 1, 22, over ? 8 : 6, K);
      R(px - 10, py, 20, over ? 6 : 4, RED[1]);
      R(px - 10, py, 20, 1, RED[2]);
      if (!over) {
        R(px - 5, py - 17, 10, 17, K);
        R(px - 4, py - 16, 8, 10, '#3e6a8e');
        R(px - 4, py - 6, 8, 5, '#2a2a36');
        R(px - 3, py - 22, 7, 7, K);
        R(px - 2, py - 21, 5, 5, SKIN[1]);
      } else {
        const ox = px + dirX * 16;
        R(ox - 10, py - 3, 20, 10, K);
        R(ox - 9, py - 2, 12, 8, '#3e6a8e');
        R(ox + (dirX > 0 ? 3 : -9), py - 2, 6, 6, SKIN[1]);
        R(ox - 12, py + 4, 24, 4, SNO[2]); // the snowbank over your legs
      }
      snowfall(RUN.t, SW, SH);
      return;
    }
    const gl = S().solved || RUN.st === 'after' ? null : ART.glow[(RUN.t >> 4) % 5];
    if (RUN.st === 'look') {
      blit(gl || ART.glow[2], cx - 74, top - 132);
      // the file it holds, in an old-game window
      const k = RUN.flash === 'truth' ? null : RUN.pic;
      if (k) {
        const tx = Math.min(SW - 100, cx + 90);
        fileThumb(tx, 10, 92, 64, k);
        txt(k === 'him' ? 'HIM' : (FILES[k] && FILES[k].cap) || '', tx + 4, 12, '#ffffff', 'left', SMALL);
      }
      if (RUN.pic === 'him' || !S().solved) blit(ART.boy, cx + 6, top - 78);
    } else if (RUN.st === 'after') {
      const i = DLG && DLG.lines && DLG.lines[0] && /^He pushes off/.test(DLG.lines[0][1]) ? DLG.i : 99;
      if (i < 6) blit(ART.glow[(RUN.t >> 4) % 5], cx - 74, top - 132);
      // the crooked track, all the way down, once he has gone
      if (i >= 1) sceneTrack(cx, top);
      if (i === 0) blit(ART.boy, cx + 6, top - 78);
      if (i >= 4) {
        // the two of them at the snowbank, snow to the knees
        const bx = cx + 196,
          by = top + 84;
        const kidD = pick('winter_c'),
          himD = tinted(pick('runner_cool'), GRN);
        if (himD && typeof tfsDraw === 'function') tfsDraw({ d: himD, v: 0 }, bx, by, 'down', 0);
        if (kidD && typeof tfsDraw === 'function') tfsDraw({ d: kidD, v: 2 }, bx + 22, by, 'down', 0);
        R(bx - 20, by - 12, 58, 1, K);
        R(bx - 20, by - 11, 58, 13, SNO[2]);
        R(bx - 20, by - 11, 58, 2, '#ffffff');
      }
    } else {
      blit(gl || ART.dim[2], cx - 74, top - 132);
    }
    snowfall(RUN.t, SW, SH);
  }
  // one crooked track from the top of the hill to the snowbank, side on (two runner lines, flat, whole pixels)
  function sceneTrack(cx, top) {
    for (let x = 0; x < 170; x += 2) {
      const y = top + 4 + Math.round(x * 0.45) + Math.round(Math.sin(x / 9) * 3);
      R(cx + 26 + x, y, 2, 1, '#8e98ac');
      R(cx + 26 + x, y + 3, 2, 1, '#8e98ac');
    }
  }
  function drawStreet() {
    const hz = Math.round(SH * 0.62);
    ctx.drawImage(bgCanvas('street', SW, SH, hz, 'e'), 0, 0);
    const top = hz - 40,
      cx = Math.round(SW * 0.3);
    if (RUN.ending === 'won') sceneTrack(cx, top);
    else blit(ART.glow[(RUN.t >> 4) % 5], cx - 74, top - 132);
    snowfall(RUN.t, SW, SH);
  }
  MODES[MODE] = {
    enter() {
      RUN.t = 0;
    },
    update() {
      RUN.t++;
      if (DLG) dlgUpdate();
      if (DLG || mode !== MODE) return;
      // B closed a menu without a choice: the gentlest way out, never a dead end
      if (RUN.st === 'look') return back();
      if (RUN.st === 'run') return back();
      if (RUN.st === 'fight') return RUN.on ? out('left') : setMode('title');
      if (RUN.st === 'after') return out('won');
      if (RUN.st === 'street') return home();
      back();
    },
    draw() {
      try {
        if (RUN.st === 'street') drawStreet();
        else drawScene();
      } catch (e) {
        note(e);
        R(0, 0, SW, SH, '#0c0a14');
      }
      if (DLG) dlgDraw();
    },
  };

  // ================================================================== THE PLACE IN TOWN (world art and walking)
  const pick = id => (typeof TFS !== 'undefined' && TFS.find(q => q.id === id)) || null;
  const X = c => Math.round(c * T);
  // a run, drawn: two runner lines from a to b, a little crooked (flat tone, whole pixels)
  function track(a, b, f, col, wob) {
    const ax = X(a[0]),
      ay = X(a[1]),
      bx = X(b[0]),
      by = X(b[1]);
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 2));
    for (let i = 0; i <= Math.round(n * f); i++) {
      const t = i / n,
        w = wob ? Math.round(Math.sin(t * 9 + wob) * 3) : 0;
      const x = Math.round(ax + (bx - ax) * t),
        y = Math.round(ay + (by - ay) * t) + w;
      F(col, x - 3, y, 2, 2);
      F(col, x + 3, y, 2, 2);
    }
  }
  // the reels: a run that goes down and, just before the bottom, rewinds back to the top (its track un-making)
  const REELS = {
    wg: { from: [680.5, 818], to: [675.2, 818.2], dir: 'left', sh: 'winter_c', v: 0, tint: ['#4a2a6a', '#6a3e8e', '#8e5eb0'], off: 0, at: [680, 817] },
    sn: { from: [684.5, 819], to: [688.6, 823.2], dir: 'right', sh: 'winter_c', v: 3, off: 140, at: [684, 818] },
    pu: { from: [682.5, 817], to: [686.5, 819], dir: 'right', sh: 'runner_cool', any: 1, v: 2, tint: ['#1e3a2a', '#2e5a3e', '#4a7e58'], off: 60, short: 1, at: [682, 816] },
    x1: { from: [683.6, 816.2], to: [691.0, 818.4], dir: 'right', sh: 'winter_c', v: 1, off: 220 },
    x2: { from: [679.6, 816.4], to: [673.4, 817.0], dir: 'left', sh: 'winter_c', v: 2, off: 30 },
    x3: { from: [682.6, 818.6], to: [686.2, 823.6], dir: 'down', sh: 'winter_c', v: 0, off: 180 },
  };
  function reelPhase(off, short) {
    // 0..1 how far down; going down for 150 frames, a beat at the stop, then reeled back fast, a beat at the top
    const t = (frame + off) % 280,
      stop = short ? 0.45 : 0.86;
    if (t < 150) return (t / 150) * stop;
    if (t < 166) return stop;
    if (t < 206) return stop * (1 - (t - 166) / 40);
    return 0;
  }
  function drawReel(id) {
    const r = REELS[id];
    // a held run rests at the top while you stand right beside its rider (so they can be spoken to)
    const close = r.at && typeof G !== 'undefined' && G && Math.abs(G.x - r.at[0]) + Math.abs(G.y - r.at[1]) <= 1;
    const f = close ? 0 : reelPhase(r.off, r.short);
    const x = r.from[0] + (r.to[0] - r.from[0]) * f,
      y = r.from[1] + (r.to[1] - r.from[1]) * f;
    if (SNOWY()) track(r.from, [x, y], 1, SNO[0], 0); // the track exists only as far as the sled, and un-makes with it
    const px = X(x),
      py = X(y);
    if (f > 0) {
      F(K, px - 9, py - 4, 18, 6); // the sled, ridden
      F(RED[1], px - 8, py - 3, 16, 4);
      F(RED[2], px - 8, py - 3, 16, 1);
    } else {
      // at the top, waiting: the sled on the snow beside them, nose down the hill, the rope in a hand
      const sx = r.dir === 'left' ? px - 26 : px + 10;
      F(K, sx, py - 7, 16, 7);
      F(RED[1], sx + 1, py - 6, 14, 5);
      F(RED[2], sx + 1, py - 6, 14, 1);
      for (let i = 0; i < 4; i++) F('#d8ccb4', r.dir === 'left' ? px - 7 - i : px + 6 + i, py - 14 + i * 2, 1, 2);
    }
    let d = pick(SNOWY() || r.any ? r.sh : 'child_b') || pick(r.sh);
    if (r.tint) d = tinted(d, r.tint);
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: r.tint ? 0 : r.v }, px, py - 2, r.dir, 0);
  }
  // who rides a reel right now: the boy at the top, the girl in purple while her file is held, and the boy in the fence
  // while his father's is
  const reeling = id => (id === 'pu' ? !S().solved : id === 'wg' ? caught('wg') : id === 'sn' ? caught('sd') : false);
  // what the player's own runs and, after, everybody's left on the hill
  function drawTracks() {
    const s = S();
    if (!SNOWY()) return;
    if (s.runs.e) track(RUNS.e.from, RUNS.e.to, 1, SNO[0], 1.3);
    if (s.runs.w) track(RUNS.w.from, RUNS.w.to, 1, SNO[0], 2.1);
    if (s.solved) {
      for (const k of Object.keys(REELS)) {
        const r = REELS[k];
        track(r.from, r.to, 1, SNO[0], (hash(k.length, 3) % 7) / 2);
      }
      track([682.6, 816.8], [690.6, 821.4], 1, '#a8b2c4', 0.7); // his: one crooked line to the snowbank
    }
  }
  // the worn patch where everybody climbs, the railings, the pole, the spare sled, the jump
  function drawThings() {
    const s = S(),
      snowy = SNOWY();
    // the worn patch: dark, stepped, inked
    const dx = X(DIRT[0]),
      dy = X(DIRT[1]);
    const dc = snowy ? ['#4a3a2c', '#5a4634', '#7a6248'] : ['#5a4a2e', '#6a5a3a', '#8a7a52'];
    for (const [ox, oy, w] of [
      [12, 8, 8],
      [8, 10, 16],
      [6, 12, 20],
      [7, 14, 18],
      [10, 16, 12],
      [14, 18, 6],
    ])
      F(dc[1], dx + ox, dy + oy, w, 2);
    F(dc[2], dx + 10, dy + 11, 6, 1);
    F(dc[0], dx + 9, dy + 17, 10, 1);
    if (s.found.dirt) F(dc[0], dx + 17, dy + 12, 3, 3); // where you kicked it
    // the railings up the paths (posts and a rail)
    for (const [x0, y0, x1, y1] of RAILS) {
      const xa = X(x0 + 0.85),
        ya = X(y0),
        yb = X(y1 + 1);
      F(K, xa - 1, ya - 1, 4, yb - ya + 2);
      F('#8a8a90', xa, ya, 2, yb - ya);
      for (let y = ya + 4; y < yb; y += 16) {
        F(K, xa - 3, y - 1, 8, 4);
        F('#6a6a70', xa - 2, y, 6, 2);
      }
    }
    // the light pole at the top
    const lx = X(POLE[0] + 0.5),
      ly = X(POLE[1] + 1);
    F(K, lx - 2, ly - 70, 4, 70);
    F('#5a5a62', lx - 1, ly - 69, 2, 68);
    F(K, lx - 6, ly - 74, 12, 6);
    F(LIT() || s.solved ? LAMP[2] : '#8a8a80', lx - 5, ly - 73, 10, 4);
    // the spare sled at the top
    const sx = X(SLED[0]),
      sy = X(SLED[1]);
    F(K, sx + 4, sy + 16, 24, 9);
    F(RED[1], sx + 5, sy + 17, 22, 7);
    F(RED[2], sx + 5, sy + 17, 22, 2);
    F('#d8ccb4', sx + 26, sy + 14, 4, 2);
    // the boy's jump at the bottom of the steep side: built up and knocked flat while it holds his file
    const jx = X(673),
      jy = X(819);
    const hJ = caught('jb') ? Math.min(5, (frame >> 5) % 8) : 5;
    if (hJ > 0 && snowy) {
      // a wedge in steps, tall end away from the hill (west), as the boy built it
      for (let i = 0; i < hJ; i++) {
        const w = 6 + i * 5;
        F(K, jx + 30 - w - 1, jy + 24 - i * 3 - 1, w + 2, 4);
        F(i === hJ - 1 ? SNO[2] : SNO[1], jx + 30 - w, jy + 24 - i * 3, w, 3);
      }
      F(SNO[0], jx + 30 - (6 + (hJ - 1) * 5), jy + 27, 6 + (hJ - 1) * 5, 1);
    }
  }
  // the light at the top: a round glow over a stepped ring (world size), lit even at night
  function drawWorldGlow() {
    const s = S();
    if (s.solved) return;
    const x = X(GLOW[0] + 0.5),
      y = X(GLOW[1] + 1),
      ph = (frame >> 4) % 5,
      bob = (frame >> 5) % 2;
    // the ring on the snow
    F(K, x - 15, y - 6, 30, 4);
    F(BLU[2], x - 14, y - 5, 28, 2);
    F(BLU[1], x - 10, y - 3, 20, 1);
    // a round glow a little above the snow: stepped rings, inked, and two short beams that turn
    const cy = y - 34 - bob;
    for (const [r, c] of [
      [11, K],
      [10, BLU[0]],
      [7, BLU[1]],
      [4, BLU[2]],
    ])
      for (let yy = -r; yy <= r; yy += 2) {
        const hw = Math.round(Math.sqrt(r * r - yy * yy) / 2) * 2;
        F(c, x - hw, cy + yy, hw * 2, 2);
      }
    const a = ph * (Math.PI / 5);
    for (const sd of [0, Math.PI])
      for (let d = 13; d <= 21; d += 2) {
        const bx = Math.round((x + Math.cos(a + sd) * d) / 2) * 2,
          by = Math.round((cy + Math.sin(a + sd) * d * 0.8) / 2) * 2;
        F(K, bx - 1, by - 1, 4, 4);
        F(d < 17 ? BLU[1] : BLU[2], bx, by, 2, 2);
      }
  }
  // the people the light holds wear their own coats; the game's own sheets recoloured in code (no image files)
  const TINT = new Map();
  function tinted(d, pal) {
    if (!d || !d.im || !d.im.width) return d;
    const key = pal.join();
    if (!TINT.has(d)) TINT.set(d, {});
    const cache = TINT.get(d);
    if (cache[key]) return cache[key];
    try {
      const c = document.createElement('canvas');
      c.width = d.im.width;
      c.height = d.im.height;
      const g = c.getContext('2d');
      g.drawImage(d.im, 0, 0);
      const Dd = g.getImageData(0, 0, c.width, c.height),
        q = Dd.data;
      const tones = pal.map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
      // the coat only: in each cell of the sheet, recolour only the band between the shoulders and the hips
      const W_ = c.width,
        cw = d.cw || Math.round(W_ / 4),
        ch = d.ch || Math.round(c.height / 4);
      const ext = {};
      for (let y = 0; y < c.height; y++)
        for (let x = 0; x < W_; x++) {
          if (!q[(y * W_ + x) * 4 + 3]) continue;
          const key = Math.floor(x / cw) + ',' + Math.floor(y / ch);
          const e = ext[key] || (ext[key] = [y, y]);
          if (y < e[0]) e[0] = y;
          if (y > e[1]) e[1] = y;
        }
      for (let i = 0; i < q.length; i += 4) {
        if (!q[i + 3]) continue;
        const px_ = (i / 4) % W_,
          py_ = Math.floor(i / 4 / W_),
          e = ext[Math.floor(px_ / cw) + ',' + Math.floor(py_ / ch)];
        if (!e) continue;
        const f = (py_ - e[0]) / Math.max(1, e[1] - e[0]);
        if (f < 0.48 || f > 0.8) continue;
        const r = q[i],
          gg = q[i + 1],
          b = q[i + 2],
          mx = Math.max(r, gg, b);
        if (mx < 50) continue; // ink and dark trousers stay
        const skin = r > gg && gg > b && r - b > 40 && r - b < 130 && r > 150 && r - gg > 24;
        if (skin) continue;
        if (r >= gg && gg >= b && r - b > 24 && mx < 175) continue; // hair, boots and gloves stay their own
        const lum = (r * 3 + gg * 6 + b) / 10;
        const t = tones[lum < 90 ? 0 : 1];
        q[i] = t[0];
        q[i + 1] = t[1];
        q[i + 2] = t[2];
      }
      g.putImageData(Dd, 0, 0);
      const o = Object.assign({}, d, { im: c, var: {} });
      cache[key] = o;
      return o;
    } catch (e) {
      note(e);
      cache[key] = d;
      return d;
    }
  }
  function drawPerson(id, at, dir0, sh, look) {
    const x = Math.round((at[0] + 0.5) * T),
      y = Math.round((at[1] + 1) * T);
    let d = pick(SNOWY() ? sh[0] : sh[1]) || pick(sh[0]);
    const d0 = d;
    if (look && look.tint) d = tinted(d, look.tint);
    // a recoloured sheet is final: the game's variant hue-turn would turn its colours to other colours
    const vv = d !== d0 ? 0 : sh[2];
    F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const o = look || {};
    const dir = o.lookT != null && frame - o.lookT < 240 ? o.look : dir0;
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: vv }, x, y, dir, 0);
    const kid = (v, dx, dy, dd, fr) => {
      const c = pick(SNOWY() ? 'winter_c' : 'child_b');
      if (c && typeof tfsDraw === 'function') tfsDraw({ d: c, v }, x + dx, y + dy, dd, fr || 0);
    };
    if (id === 'br' || id === 'wg' || id === 'jb' || id === 'sn') {
      // their sleds on the snow beside them, the rope in a hand
      const sxx = x + 10;
      F(K, sxx, y - 7, 16, 7);
      F(id === 'wg' ? '#3e6a8e' : RED[1], sxx + 1, y - 6, 14, 5);
      F(id === 'wg' ? '#6a9ade' : RED[2], sxx + 1, y - 6, 14, 1);
      for (let i = 0; i < 4; i++) F('#d8ccb4', x + 6 + i, y - 14 + i * 2, 1, 2);
    }
    if (id === 'jf') kid(1, -16, 0, 'down');
    if (id === 'tp') {
      kid(2, 16, 0, 'left'); // his daughter
      // the mended sled on the snow between them: a riveted grey patch across the crack
      F(K, x - 2, y - 7, 18, 7);
      F(RED[1], x - 1, y - 6, 16, 5);
      F(RED[2], x - 1, y - 6, 16, 1);
      F(K, x + 4, y - 7, 6, 7);
      F('#8a8a90', x + 5, y - 6, 4, 5);
      F(K, x + 6, y - 5, 1, 1);
      F(K, x + 6, y - 3, 1, 1);
    }
    if (id === 'lf') {
      F(K, x - 6, y + 4, 22, 9); // the sled on its rope, his granddaughter on it
      F('#a86a3a', x - 5, y + 5, 20, 7);
      kid(0, 4, 10, 'up');
    }
    if (id === 'mm') kid(2, -16, 2, 'right', (frame >> 5) % 2);
    if (id === 'cw') {
      F(K, x + 6, y - 8, 14, 6); // the saucer
      F('#3a7ac0', x + 7, y - 7, 12, 4);
    }
    if (id === 'dw') {
      F(K, x - 18, y - 8, 12, 7); // the dog
      F('#6a4a2a', x - 17, y - 7, 10, 5);
      F('#6a4a2a', x - 19, y - 10, 4, 4);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
      const cx = camX + SW / T / 2,
        cy = camY + SH / T / 2;
      const add = [];
      if (near(cx, cy)) {
        add.push({ k: 'r18b', ground: 1, x: 672, y: 810 }); // under everything else
        add.push({ k: 'r18b', things: 1, x: 672, y: 811 });
        add.push({ k: 'r18b', glow: 1, x: GLOW[0] + 0.5, y: GLOW[1] + 1 });
        const s = S();
        for (const id of PEOPLE) {
          if (!here(id)) continue;
          // the ones the light holds ride their run, which reels back, instead of standing; the boy at the top too
          if (reeling(id)) {
            add.push({ k: 'r18b', reel: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1.05 });
            continue;
          }
          add.push({ k: 'r18b', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
        }
        // a made-up answer: one more run on the hill reels back up (at most three)
        if (sledTime() && !s.solved) for (let i = 0; i < Math.min(3, s.made | 0); i++) add.push({ k: 'r18b', reel: 'x' + (i + 1), x: 680, y: 818 });
      }
      if (nearF(cx, cy) && cueHere()) add.push({ k: 'r18b', cue: 1, x: CUE.at[0] + 0.5, y: CUE.at[1] + 1 });
      if (!add.length) return v;
      return v.concat(add).sort((a, b) => (a.ground ? -1 : b.ground ? 1 : a.things ? -1 : b.things ? 1 : a.y - b.y));
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r18b') return next(p);
    try {
      if (p.ground) return drawTracks();
      if (p.things) return drawThings();
      if (p.glow) return drawWorldGlow();
      if (p.reel) return drawReel(p.reel);
      if (p.who) return drawPerson(p.who, P[p.who].at, P[p.who].dir, P[p.who].sh, P[p.who]);
      if (p.cue) {
        drawPerson(null, CUE.at, CUE.dir, CUE.sh, CUE);
        const x = Math.round((CUE.at[0] + 0.5) * T),
          y = Math.round((CUE.at[1] + 1) * T);
        F(K, x - 22, y - 8, 16, 7); // her sled, on its rope
        F(RED[1], x - 21, y - 7, 14, 5);
        return;
      }
    } catch (e) {
      note(e);
    }
  });
  // the cue from the main walk, under the flag only: a girl dragging a sled home past the Fig Tree
  const cueHere = () => hr() >= 9 && hr() < 20.75 && !(RUN.on && RUN.from !== 'world');
  /* STAND-IN */
  function cueTalk() {
    const s = S();
    face(CUE, dirTo(CUE.at));
    const n = (s.talks.cue = (s.talks.cue | 0) + 1);
    save();
    const L = s.solved
      ? ['The hill off First? It’s normal now. Tracks everywhere. Somebody wiped out SO bad last night.', 'I wasn’t there. My cousin was. He says it was the best wipeout ever.']
      : n === 1
        ? ['I was at the sled hill off First Avenue. Past the courthouse, up by the skate park.', 'It’s weird today. People go down and then they’re back at the top. Like, without walking.']
        : n === 2
          ? ['There’s a light at the top. Blue. My run went back once. I didn’t even ask it to.', 'So I came home.']
          : ['Go look if you want. Go down once. Mine stayed, the time I went down on purpose.'];
    sa(L.map(l => [CUE.name, l]));
  }
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  const cueAt = (x, y) => cueHere() && x === CUE.at[0] && y === CUE.at[1];
  function blocked(x, y) {
    return !!(personAt(x, y) || (!S().solved && eq(GLOW, x, y)) || eq(SLED, x, y) || eq(POLE, x, y) || cueAt(x, y));
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      try {
        if (near(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (eq(GLOW, x, y)) return glowTalk();
          if (eq(SLED, x, y)) return sledLook();
          if (eq(DIRT, x, y)) return dirtLook();
          if (eq(POLE, x, y)) return sa([LIT() ? 'The hill’s light. It stays on till eight-thirty.' : hr() >= 20.5 || hr() < 7.5 ? 'The hill’s light, off for the night.' : 'The hill’s light. It comes on at dusk.']);
        }
        if (nearF(G.x, G.y) && cueAt(x, y)) return cueTalk();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && (near(G.x, G.y) || nearF(G.x, G.y))) {
      const [dx, dy] = DIRS[dir];
      if (blocked(G.x + dx, G.y + dy)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= PARK[0] && n.x <= PARK[2] && n.y >= PARK[1] && n.y <= PARK[3]) return false;
      return next(n);
    });
  // the PLACES ride, under the flag only: land at the foot of the gentle side, facing up the hill to the light
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (p && p.name === 'Railway Activity Park' && G && !solidM(LAND.x, LAND.y) && !blocked(LAND.x, LAND.y)) {
          G.x = LAND.x;
          G.y = LAND.y;
          G.dir = LAND.dir;
        }
      } catch (e) {
        note(e);
      }
      return r;
    });

  // the place banner: the hill is in Railway Activity Park, but the skate pad's name is the nearest point on the map, so
  // the game named the hill "Optimist Skate Park". Under the flag only, standing on the hill names the park it is in
  // (the save's visited list is only read).
  if (typeof mapplusTick === 'function')
    extend('mapplusTick', function (next) {
      const r = next();
      try {
        const NM = 'Railway Activity Park';
        if (G && !G.inside && G.x >= 670 && G.x <= 693 && G.y >= 810 && G.y <= 825 && LAST_PLACE !== NM) {
          // read only: the save's own record of places visited is never written by this draft
          const first = !(G.visited && G.visited[NM]);
          LAST_PLACE = NM;
          BANNER = { t: NM, sub: first ? 'NEW PLACE · a real spot in Antigo' : '', col: typeof PCAT !== 'undefined' && PCAT.park ? PCAT.park[0] : '#fff', f: 0, big: 1 };
        }
      } catch (e) {
        note(e);
      }
      return r;
    });

  // after dark the light at the top doesn't take the night: it is drawn again over the night tint; so is the hill's own
  // lamp while it's lit (dusk to 8:30)
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    try {
      if (typeof G === 'undefined' || !G || G.inside || RUN.on) return;
      if (!(typeof SKY !== 'undefined' && SKY.elev != null && SKY.elev < -2)) return;
      if (!near(camX + SW / T / 2, camY + SH / T / 2)) return;
      ctx.save();
      ctx.translate(-Math.round(camX * T), -Math.round(camY * T));
      if (LIT()) {
        const lx = X(POLE[0] + 0.5),
          ly = X(POLE[1] + 1);
        // the pool it throws on the top of the hill: three stepped rings of the same warm tone, like the game's own
        // light around the kid at night
        for (const [rw, rh, a] of [
          [150, 70, 0.1],
          [110, 52, 0.1],
          [70, 34, 0.12],
        ]) {
          ctx.fillStyle = 'rgba(255,236,170,' + a + ')';
          for (let yy = -rh; yy < rh; yy += 4) {
            const ww = Math.round(rw * Math.sqrt(1 - (yy / rh) * (yy / rh)) / 4) * 4;
            ctx.fillRect(lx - 40 - ww, ly + 10 + yy, ww * 2, 4);
          }
        }
        F(K, lx - 6, ly - 74, 12, 6);
        F(LAMP[2], lx - 5, ly - 73, 10, 4);
      }
      drawWorldGlow();
      ctx.restore();
    } catch (e) {
      note(e);
    }
  });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'THE DO-OVER';
  function testStart() {
    const has = !!loadGame();
    const opts = [
      { t: 'Back', f: () => setMode('title') },
      { t: 'Alone, level 1', f: () => go('alone') },
      { t: 'Two, level 1', f: () => go('two') },
    ];
    if (has) opts.push({ t: 'My own party, as it is', f: () => go('own') });
    RUN.st = 'fight';
    setMode(MODE);
    ask('(Test) The do-over, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
    function go(kind) {
      let g = loadGame();
      RUN.temp = g ? 0 : 1;
      if (!g) {
        g = newGame({ g: 'girl', name: 'Wren' }, false);
        g.story = 1;
      }
      G = g;
      enterFight('title', kind, 1);
    }
  }
  extendMethod(MODES.title, 'enter', function (next) {
    const r = next.call(this);
    if (this.opts && !this.opts.includes(OPT)) this.opts.splice(Math.max(0, this.opts.indexOf('NEW GAME')) + 1, 0, OPT);
    return r;
  });
  extendMethod(MODES.title, 'update', function (next) {
    if (!this.confirm && pressed.a && this.opts && this.opts[this.sel] === OPT) return testStart();
    return next.call(this);
  });

  // ================================================================== THE DOORS (window.DRAFT_R18_STORY_B)
  function simFight(policy, kind, lv, maxF, found, made) {
    const keepG = G,
      keepMode = mode;
    RUN.sim = 1;
    RUN.simEnd = null;
    RUN.flatMax = 0;
    RUN.simFound = found || null;
    RUN.simMade = made || 0;
    let g = newGame({ g: 'girl', name: 'Wren' }, false);
    g.story = 1;
    G = g;
    partyEnsure();
    setParty(kind, lv);
    const cfg = G.party.cfg || (G.party.cfg = Object.assign({}, PARTY_CFG));
    cfg.challenge = 'medium';
    cfg.timing = 'off';
    let frames = 0,
      acts = { right: 0, wrong: 0 },
      n = 0;
    try {
      fight();
      while (!RUN.simEnd && frames < (maxF || 80000)) {
        frames++;
        frame++;
        for (const k in pressed) delete pressed[k];
        const B = BT;
        if (!B) break;
        if (B.phase === 'lose') {
          RUN.simEnd = 'lost';
          break;
        }
        const m = B.menu;
        const ready = m && m.lvl === 'cmd' && m.r18 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r18open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r18,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r18 !== want));
            else i = m.list.findIndex(x => x.r18 === want);
          } else if (policy === 'strike') i = m.list.findIndex(x => x.r18 === 'strike');
          else if (policy === 'rewind') i = m.list.findIndex(x => x.r18 === 'rewind');
          else if (policy === 'push') i = m.list.findIndex(x => x.r18 === 'push');
          else if (policy === 'stand') i = m.list.findIndex(x => x.r18 === 'stand');
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          m.i = i;
          if (m.list[i].r18 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r18 ? BT.r18.m : null, flat: RUN.flatMax };
    BT = null;
    RUN.sim = 0;
    RUN.on = 0;
    G = keepG;
    for (const k in pressed) delete pressed[k];
    if (keepMode && MODES[keepMode]) mode = keepMode;
    return res;
  }
  Object.assign(D, {
    id: ID,
    state: () => ({ on: RUN.on, st: RUN.st, solved: !!S().solved, found: Object.assign({}, S().found), undone: Object.assign({}, S().undone), made: S().made | 0, runs: Object.assign({}, S().runs), stood: !!S().stood, slip: !!S().slip }),
    world: {
      place: 'the sled hill at Railway Activity Park, off First Avenue (built of snow the first winter, then of dirt)',
      glow: GLOW.slice(),
      sled: SLED.slice(),
      dirt: DIRT.slice(),
      land: Object.assign({}, LAND),
      handBack: Object.assign({}, HAND),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
      // the hill's own light: on from dusk to 8:30 pm; the World side can hang an evening on it
      lit: () => LIT(),
      lightsOff: 20.5,
      // the player's own runs stay; after the solve everybody's tracks stay, and his crooked one to the snowbank
      tracks: () => ({ mine: Object.assign({}, S().runs), his: !!S().solved }),
      solved: () => !!S().solved,
    },
    daimon: {
      note: SLIP,
      series: 'unnumbered',
      onRead(f) {
        if (typeof f === 'function') listeners.note.push(f);
      },
    },
    start(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G || !rpg()) return false; // never from EXPLORE TOWN
      enterFight('world', o.party || 'own', o.lv || 1);
      return true;
    },
    _test: { tinted, RUN, P, S, FILES, SHORT, wordsRule, words, standBy, cueTalk, CUE, talk, glowTalk, lookInto, dirtLook, sledLook, myRun, enterFight, fight, simFight, board, GLOW, SLED, DIRT, LAND, here, integrate, caught, hr, today },
  });
  window.DRAFT_R18_STORY_B = D;
  return D;
})();
