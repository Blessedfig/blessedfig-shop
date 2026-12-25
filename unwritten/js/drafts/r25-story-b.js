'use strict';
// =====================================================================
//  DRAFT r25-story-b · "Today Only" (game bots, round 25, Stories, Dec 24, 2026)
//  Heart theme 3, the menu that follows whims: a shop that changes with every season and mood and never settles into
//  what works. A servant of Daimon at a real public place in December. Drift stage 2 (uncanny). Hidden: loads only
//  with ?draft=r25-story-b.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r25-story-b.md. TODAY ONLY and THE MENU THAT CHANGES are working titles.
//
//  1. THE PLACE (real, public). Robin's Roost Park, the little triangle of snow where Fourth Avenue bends into Superior
//     Street, a block north of Fifth (the game's own PLACES entry). December days, 1 to 24, ten in the morning to a
//     quarter to four. No real business is in it: the shop is a drift thing that stands on the park's snow.
//  2. THE WRONGNESS. A little wooden hut that wasn't there yesterday, with a striped awning whose colours never hold, and
//     a chalkboard sign on the sidewalk whose chalk rubs itself out and draws something new every few seconds: a cup, a
//     candle, a sun, a pair of sunglasses. Behind the counter, a young man in a brand-new apron. He made cocoa this
//     morning, his own, and sold eleven cups. Then a man said "Cocoa again?" and the board changed. It hasn't stopped.
//  3. THE UNDO: three true things, each beside a true decoy that feeds it:
//       THEY'RE BORED OF IT: count the cups yourself, at the counter (fifty in the sleeve, thirty-nine left)
//         (decoy: "a man said 'Cocoa again?'");
//       IT'S THE WRONG SEASON: read the almanac's WHEN BOOKSTORES SELL page yourself (December, about 1.55 times an
//         average month; February the quietest, about 0.80): the season is real, and it's written down
//         (decoy: "summer brings the visitor money up north", true, from the almanac's Northwoods page);
//       SOMETHING NEW WILL FIX IT: the farmer carrying potatoes to the pantry from the same ground his great-grandfather
//         broke (decoy: "new things get looked at").
//     A made-up answer ("Say everybody loves it") costs a little; Aesop's miller and his donkey quiets one at half.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). A MOOD: CITE SOURCE (what really sold). A CUSTOMER: SERVE.
//     CHANGE IT only feeds it. Then it has only him: WHAT HE LOVES MAKING: KEEP IT. WHAT HE'S AFRAID OF: OWN IT. LEAVE is
//     first and always works; the cursor opens on SERVE, which is right for a customer and wrong for everything else.
//  5. INTEGRATED: he says both halves out loud and keeps both. He writes HOT COCOA once, in his own hand, and doesn't
//     change it. The retired shopkeeper who has been watching from across Superior crosses, buys one cup, writes the date
//     and the tally on a page from her pocket notebook, and folds his fingers round the pencil: "Every day."
//  RULES KEPT: never saves while it runs; party, bag and levels put back; never moves the player; draft state only in
//  localStorage 'unwritten-draft-r25-story-b', tied to G.started. No counts, totals, ranks or real-clock hooks. No image
//  files: all art is code on whole pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R25B = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r25-story-b',
    LK = 'unwritten-draft-r25-story-b',
    K = '#1a1410',
    MODE = 'r25b',
    NAME = "Robin's Roost Park";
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

  // ================================================================== GEOMETRY (walking cells, 4 m each)
  // Robin's Roost Park is the game's own little triangle between Superior Street (x 791-794) and Fourth Avenue as it
  // bends south-east. The public PLACES ride lands at 798, 923 facing down. Fixed after judging (r25): under the flag,
  // on the days and hours the hut stands, the ride instead lands on the snow in front of his counter, at 799, 925,
  // facing up, so the first A talks to him (LAND, and the rideTo extension below). Without the flag, or with no hut,
  // the game's own landing is untouched. Everything here stands on open snow the game already has; no cell changes
  // whether it can be walked (the hut and the sign only block a step).
  const HUT = [799, 923, 800, 924]; // x0, y0, x1, y1 (inclusive): the hut's four cells; its front faces south
  const COUNTER = [799, 924]; // he stands at the counter's left window
  const CUPS = [800, 924]; // the counter's right end: the sleeve of cups and the trash can beside it
  const SIGN = [797, 924]; // the chalkboard sign on the snow by the sidewalk, facing south
  const inHut = (x, y) => x >= HUT[0] && x <= HUT[2] && y >= HUT[1] && y <= HUT[3];
  const LAND = { x: 799, y: 925, dir: 'up' }; // in front of the counter's left window, facing him
  const LAND2 = { x: 798, y: 924, dir: 'right' }; // if that cell is ever taken: beside the counter, facing him
  const HAND = { place: "Robin's Roost Park, at Superior Street and Fourth Avenue, Antigo", x: 798, y: 923, dir: 'down' };
  const near = (x, y) => x >= 780 && x <= 816 && y >= 908 && y <= 940;
  const PARK = [786, 915, 810, 931]; // the town's wanderers give the little park room while the scene is on
  const CUE = { name: 'A man with a paper cup', at: [752, 956], dir: 'left', sh: ['winter_m', 'townsman', 2], tint: ['#4a3a20', '#6a5430', '#8e7446'] };
  const nearF = (x, y) => x >= 738 && x <= 770 && y >= 946 && y <= 966;
  const eq = (a, x, y) => a[0] === x && a[1] === y;

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, found: {}, decoy: {}, undone: {}, made: 0, solved: 0, slip: 0, lost: 0, left: 0, look: 0, read: {} });
  let ST = null;
  let READ_ANON = {}; // almanac pages read with no game loaded (from the title): counted for this sitting only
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

  // ================================================================== THE CLOCK (December days; no countdown, no hook)
  // &date=YYYY-MM-DD previews a day and &hour= an hour, for this draft's flag only. Nothing in the game says when it is.
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DATE_FIX = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('date') || '') ? Q.get('date') : null;
  // a preview hour also sets the sky, roughly (unless &sun= is given): sunset in Antigo in late December is about 4:20
  try {
    if (HOUR_FIX !== null && !Q.has('sun') && typeof SKY !== 'undefined') SKY.sunFix = HOUR_FIX < 7.4 || HOUR_FIX > 17 ? -14 : HOUR_FIX < 8 || HOUR_FIX > 16.1 ? 2 : 22;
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
  function day() {
    if (DATE_FIX) return DATE_FIX;
    try {
      return antigoNow().day;
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }
  // December 1 to 24: the shopping days. Christmas Day and after, the park is the game's own.
  const dec = () => {
    const d = day();
    return d.slice(5, 7) === '12' && +d.slice(8, 10) <= 24;
  };
  const eve = () => day().slice(5) === '12-24';
  const wkday = () => {
    try {
      return new Date(day() + 'T12:00:00').getDay();
    } catch (e) {
      return 3;
    }
  };
  const dark = () => hr() < 7.5 || hr() >= 16.6;
  const dusk = () => hr() >= 15.9 && hr() < 16.6;
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : true);

  // ================================================================== THE HELD PULLS (what the board holds out; STAND-IN)
  // Three held pulls, each with one true thing that answers it and one true decoy that feeds it.
  /* STAND-IN */
  const HELD = {
    bored: {
      cap: 'THEY’RE BORED OF IT',
      look: ['The chalk on the board rubs itself out. Where the cup was, it draws a face, yawning.', '“They’re bored of it,” it says, in his voice. “Everybody’s had cocoa. Change it before they say so.”'],
      truth: {
        key: 'cups',
        opt: 'The cups you counted',
        ok: ['You tell it what you counted at the counter: a sleeve of fifty cups, thirty-nine left. Eleven in the trash can, each with a brown ring in the bottom. Nobody was bored of it. They drank it.', 'The yawning face smears into grey.'],
      },
      decoy: { key: 'again', opt: '“Cocoa again?”', bad: ['It’s true. A man said it, this morning, out loud.', 'The board writes it up in big letters, COCOA AGAIN?, and underlines it twice.'] },
      where: 'You haven’t looked at his counter yet. The cups are at the right end of it. Count them yourself.',
    },
    season: {
      cap: 'IT’S THE WRONG SEASON',
      look: ['The chalk draws a sun, a big one, with lines coming off it, and a pair of sunglasses under it.', '“Cocoa’s a winter thing,” it says. “Get ahead of it. Everybody else is behind.”'],
      truth: {
        key: 'books',
        opt: 'The almanac page you read',
        ok: ['You tell it what you read in the almanac, from the Census: across the country, December is the busiest month bookstores have, about one and a half times an ordinary month. February is the quietest.', 'Seasons are real. They’re just written down. It’s December. You sell December in December.', 'The chalk sun goes thin and runs.'],
      },
      decoy: { key: 'summer', opt: 'Summer brings the money', bad: ['It’s true. Up north, summer brings about half of what visitors spend all year.', 'The board draws a second sun. Then sunscreen. Then a beach ball.'] },
      where: 'There’s a page about the months in the almanac. The woman across Superior told you where to read it. Read it yourself.',
    },
    fresh: {
      cap: 'SOMETHING NEW WILL FIX IT',
      look: ['The chalk draws a star, and then a different star, and then a star with a bow on it.', '“Something new,” it says. “Then they’ll come. Something new will fix it.”'],
      truth: {
        key: 'ground',
        opt: 'The farmer’s potatoes',
        ok: ['You tell it about the farmer on the sidewalk, carrying a sack to the pantry: the same ground his great-grandfather broke, the same crop, every year. Nobody in town is bored of potatoes.', 'The star with the bow loses its bow, and then its points.'],
      },
      decoy: { key: 'looked', opt: 'New things get looked at', bad: ['It’s true. Anything new gets looked at.', '“See?” says the board, and draws something new. Everyone looks. Nobody buys it.'] },
      where: 'There’s a farmer on the Superior sidewalk with a sack on his shoulder. Ask him what he grows.',
    },
  };
  const HELD_IDS = ['bored', 'season', 'fresh'];
  /* STAND-IN */
  const FABLE = {
    opt: 'Tell the one about the donkey',
    ok: [
      'You tell the old one about the miller and his son taking their donkey to market. Folks laughed that nobody rode it, so the boy got on; then the father; then both; then they carried the donkey, and it fell off a bridge into the river.',
      'They pleased every passer-by, and lost the donkey.',
      'The board goes a little dim. Something in it still wants to please the next one.',
    ],
  };
  const FAKE = {
    opt: 'Say everybody loves it',
    bad: ['You say everybody loves it. That isn’t what you saw. The board knows it isn’t.', 'Over the hut, the awning changes colour again, faster.'],
  };

  // ================================================================== THE PEOPLE (invented, unnamed; STAND-IN)
  // sh: [winter sheet, other seasons sheet, variant]; t: when they are here (December days only).
  /* STAND-IN */
  const P = {
    yo: {
      name: 'A young man in a new apron',
      at: COUNTER.slice(),
      dir: 'down',
      sh: ['winter_m', 'townsman', 1],
      tint: ['#2a4a6a', '#3a6a90', '#5a8ab4'],
      t: 'him',
    },
    rs: {
      name: 'A woman keeping her walk',
      at: [790, 923],
      dir: 'right',
      sh: ['winter_ew', 'elder_w', 0],
      tint: ['#4a2a3a', '#6a3a52', '#8e5470'],
      t: 'rs',
      first: ['I keep the walk in front of my building. Thirty-one years I kept a shop, and you never stop keeping a walk.', 'She knocks the snow off the shovel against the curb.', 'You learn to watch a window from across the street, too. Up close you only see your own face in the glass.'],
      second: [
        'He sold eleven cocoas before ten o’clock. I counted from here. Then a man said “Cocoa again?” and that board went and changed itself.',
        'Don’t ask him what sold. He’ll tell you what it felt like. Count his cups.',
      ],
      third: [
        'My first year, I changed my window for every face that walked by. A frown was a verdict. A glance was a promise.',
        'I read an old Rule once, for monks, fifteen hundred years old. It had a word for monks who wandered from house to house, staying wherever suited them that week. It didn’t mean it kindly.',
      ],
      fourth: [
        'There’s an almanac at the bookstore on Fifth. They let you read it at the counter. A page on when shops sell, month by month, from the Census.',
        'Go read it yourself. Don’t take my word for it, and don’t take that board’s.',
      ],
      after: ['I’m only keeping the walk. It isn’t my shop.'],
      solved: ['Every day. That’s the whole secret, and nobody believes it’s the whole secret.'],
    },
    gp: {
      name: 'A grandpa with shopping bags',
      at: [795, 924],
      dir: 'right',
      sh: ['winter_em', 'elder_m', 1],
      tint: ['#3a4a2a', '#52683a', '#748e54'],
      t: 'gp',
      first: ['She wants cocoa. She saw the cup on the board from the corner. By the time we crossed, it was candles.'],
      second: [
        '“To every thing there is a season, and a time to every purpose under the heaven.” Ecclesiastes. My confirmation verse. Pastor picked it for me in 1962. I thought it was boring.',
        'It isn’t saying change everything every minute. It’s saying there’s a right time. Cocoa in December. Lilacs in May.',
      ],
      after: ['We’ll wait a minute. She doesn’t give up on cocoa.'],
      solved: ['Two cocoas. She says it’s the best one she ever had. She says that every time. She means it every time.'],
    },
    gl: {
      name: 'His granddaughter',
      at: [796, 925],
      dir: 'up',
      sh: ['winter_c', 'child_b', 2],
      t: 'gp',
      first: ['I want cocoa. I always want cocoa.'],
      second: ['It keeps changing! It was a cup. Then a candle. Then a sun. Who wants a SUN? It’s December.'],
      after: ['I’m still going to want cocoa when it comes back.'],
      solved: ['It’s got salt in it. It’s good with salt in it.'],
    },
    fm: {
      name: 'A farmer with a sack on his shoulder',
      at: [795, 926],
      dir: 'up',
      sh: ['winter_em', 'farmer', 0],
      tint: ['#5a3a1e', '#7a5430', '#a07446'],
      t: 'fm',
      first: ['Potatoes. Fifty pounds, for the food pantry. I bring a sack most weeks, all winter.', 'He shifts the sack to the other shoulder without putting it down.'],
      second: [
        'Antigo silt loam. State soil, since 1983. My great-grandfather broke that ground. His people came over from Bohemia.',
        'Every few years somebody tells me to try something else in it. I grow potatoes. Nobody in this town ever got bored of potatoes.',
      ],
      after: ['I don’t like to keep them waiting at the pantry. Folks are counting on it.'],
      solved: ['Kid finally picked something, I see. Good. Now he has to do it a thousand times.'],
    },
    sm: {
      name: 'A man in a snowmobile jacket',
      at: [802, 924],
      dir: 'left',
      sh: ['winter_m', 'worker', 0],
      tint: ['#1e2a3a', '#2a3a52', '#a83a2a'],
      t: 'sm',
      first: ['Waiting on a part. Belt for the sled. Trails don’t open till the county says so. Last winter that was New Year’s Day.'],
      second: [
        'You want money up here, it’s summer. Summer brings about half of what visitors spend all year up north. Everybody knows that.',
        'He looks at the hut. “Course, it’s December.”',
      ],
      after: ['Five hundred miles of trail in this county, and every mile a club keeps up. Somebody’s out grooming them on their own time.'],
      solved: ['Cocoa. Huh. That’s about right, for December.'],
    },
    tn: {
      name: 'A teenager waiting for a ride',
      at: [797, 922],
      dir: 'down',
      sh: ['winter_m', 'student_g', 2],
      tint: ['#4a1e3a', '#6a2a54', '#8e4470'],
      t: 'tn',
      first: ['My ride’s late. That board’s been weird all morning. I filmed it changing. Nobody believes me.'],
      second: ['Anything new gets looked at. That’s just how it works.'],
      third: [
        'I changed my whole page three times this month. New picture, new name, new everything.',
        'Nobody noticed any of them. I think I was waiting for somebody to notice.',
      ],
      after: ['Still no ride.'],
      solved: ['The board stopped. I didn’t film it. I just watched it stop.'],
    },
    mc: {
      name: 'A mail carrier',
      at: [795, 922],
      dir: 'down',
      sh: ['winter_w', 'courier', 1],
      tint: ['#1e2a4a', '#2a3a68', '#4a5a8e'],
      t: 'mc',
      first: ['Same route nineteen years. Every house gets the same thing. Their own mail.'],
      second: [
        'There’s a line carved over the big post office in New York. Some old Greek wrote it about the king’s messengers. Neither snow nor rain nor heat nor gloom of night, and so on.',
        '“The swift completion of their appointed rounds.” Appointed. Not whatever I feel like that day.',
      ],
      after: ['Three more blocks, and then I get to be warm.'],
      solved: ['Bought one on my way back. Good. Same tomorrow, I hope.'],
    },
  };
  const PEOPLE = Object.keys(P);
  function here(id) {
    if (!dec()) return false;
    if (RUN.on && RUN.from !== 'world') return false;
    const t = P[id].t,
      h = hr(),
      w = wkday();
    if (t === 'him') return h >= 10 && h < 15.75; // the hut stands from ten until a quarter to four (after the solve he's there with his thermos)
    // nobody stands still in the cold for long: each is out for as long as their errand takes
    if (t === 'rs') return (h >= 10 && h < 12.5) || (h >= 13.5 && h < 15.5); // keeping the walk in front of her building; in for lunch
    // fixed after judging (r25): nobody stands an hour and a half on one sidewalk in December. The grandpa and the girl
    // pass twice: on the way to their errands (10:55 to 11:10), and back for the cocoa (11:40 to 11:55).
    if (t === 'gp') return (h >= 10.9167 && h < 11.1667) || (h >= 11.6667 && h < 11.9167);
    if (t === 'sm') return h >= 10.5 && h < 11.75; // waiting on a part
    if (t === 'tn') return h >= 11 && h < 11.75; // waiting on a ride that's late
    if (t === 'fm') return w >= 1 && w <= 5 && h >= 10 && h < 11.5; // weekday mornings, on his way to the pantry
    // fixed after judging (r25): the carrier passes on the route, ten minutes on this block, not three quarters of an hour
    // (10:55 to 11:05; on the Eve 10:25 to 10:35). No mail on Sundays.
    if (t === 'mc') return w >= 1 && w <= 6 && (eve() ? h >= 10.4167 && h < 10.5834 : h >= 10.9167 && h < 11.0834);
    return false;
  }
  const hutOn = () => here('yo') && !S().solved;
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
    if (id === 'yo') return yoTalk();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    face(p, dirTo(p.at));
    let L = n === 1 ? p.first : n === 2 ? p.second : n === 3 && p.third ? p.third : n === 4 && p.fourth ? p.fourth : p.after;
    if (s.solved && p.solved) L = p.solved;
    // what is heard in person (nothing is counted on screen)
    if (id === 'fm' && n >= 2) s.found.ground = 1;
    if (id === 'sm' && n >= 2) s.decoy.summer = 1;
    if (id === 'tn' && n >= 2) s.decoy.looked = 1;
    save();
    sa(L.map(l => (/^[A-Z“]/.test(l) && !/^(She|He|His) /.test(l) ? [p.name, l] : l)));
  }
  // him, at the counter
  /* STAND-IN */
  const YO = [
    ['Hi! Hi. Welcome. We have, um.', 'He looks up at the sign on the sidewalk to see what they have. It’s changing while he looks.', 'It was just here this morning. This hut. With an apron on a hook. I’ve wanted a shop since I was twelve.'],
    ['First thing on the board was HOT COCOA. My own. Milk, not water, and a pinch of salt. I brought it in the big thermos.', 'Then a guy goes, “Cocoa again?” And the board just… changed. So I went with it.'],
    ['Since then it’s been iced tea. Candles. Beef sticks. Sunscreen. Phone cases, for about a minute.', 'Nobody’s bought anything since the cocoa. But that just means I haven’t found the right thing yet. Right?'],
  ];
  function yoTalk() {
    const s = S(),
      p = P.yo;
    face(p, 'down');
    if (s.solved)
      return sa([[p.name, any(['Thirteen yesterday. I wrote every one down.', 'I’m going to look for a little spot for spring. I’ll read what sold first. Then I’ll see.', 'Milk, not water. Pinch of salt. Want one?'])]]);
    if (allUndone()) return sa(['He isn’t looking at the sign any more. He’s looking at the big thermos on the counter, with both hands round it.'], () => signTalk());
    const n = (s.talks.yo = (s.talks.yo | 0) + 1);
    if (n >= 2) s.decoy.again = 1;
    save();
    const L = YO[Math.min(n, YO.length) - 1].map(l => (/^(He|It’s changing) /.test(l) ? l : [p.name, l]));
    sa(L, () => {
      if (n < 2) return;
      qa('The sign on the sidewalk.', [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Read it with him', f: () => signTalk() },
      ]);
    });
  }

  // ================================================================== YOUR OWN LOOKING (count the cups at the counter)
  /* STAND-IN */
  function cupsLook() {
    const s = S();
    const first = !s.found.cups;
    s.found.cups = 1;
    save();
    sa(
      first
        ? ['The right end of the counter. A sleeve of paper cups, the kind that come fifty to a plastic tube. The tube says fifty.', 'You count what’s left. You count again, to be sure: thirty-nine.', 'In the trash can beside the hut, eleven paper cups, each with a brown ring in the bottom. Somebody drank every one.']
        : ['Thirty-nine cups in the sleeve. Eleven in the trash can, drunk to the bottom. You counted them yourself.']
    );
  }

  // ================================================================== THE SIGN (in town)
  const allUndone = () => HELD_IDS.every(k => S().undone[k]);
  function curHeld() {
    const s = S();
    const left = HELD_IDS.filter(k => !s.undone[k]);
    if (!left.length) return 'him';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function signTalk() {
    const s = S();
    if (!hutOn()) return afterSign();
    const first = !s.talks.sign;
    s.talks.sign = (s.talks.sign | 0) + 1;
    save();
    const L = first
      ? ['A chalkboard sign on the snow, the folding kind shops put out on a sidewalk.', 'While you watch, the chalk rubs itself out from the middle, and draws something new. A cup. A candle. A sun. A cup again, smaller.', 'Up over the hut, the stripes on the awning change colour every time it does.']
      : allUndone()
        ? ['The sign. The chalk isn’t drawing anything new now. It only draws him, at the counter, looking up at the sign.']
        : ['The sign, rubbing itself out again. It’s showing something different. It always is, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Read it', f: () => lookInto() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The sign.', opts);
    });
  }
  // what this save really found; the almanac page counts if read in this save, or in this sitting from the title
  const found = k => !!(S().found[k] || (k === 'books' && READ_ANON.books));
  function lookInto() {
    DLG = null;
    const s = S();
    RUN.from = 'world';
    RUN.st = 'look';
    RUN.pic = curHeld();
    RUN.t = 0;
    RUN.flash = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    setMode(MODE);
    if (RUN.pic === 'him') return lookHim();
    const p = HELD[RUN.pic];
    sa([...p.look, ['TODAY ONLY', any(TX.loud.mood)]], () => {
      const o = [];
      if (found(p.truth.key)) o.push({ t: p.truth.opt, f: () => answer(RUN.pic, 'truth') });
      if (s.decoy[p.decoy.key]) o.push({ t: p.decoy.opt, f: () => answer(RUN.pic, 'decoy') });
      if (s.undone[RUN.pic] !== 'fable') o.push({ t: FABLE.opt, f: () => answer(RUN.pic, 'fable') });
      o.push({ t: FAKE.opt, f: () => answer(RUN.pic, 'fake') });
      qa('Answer it. With what?', [{ t: 'Leave it', f: () => back() }].concat(shuffle(o)));
    });
  }
  function answer(k, how) {
    const s = S(),
      p = HELD[k];
    let L;
    if (how === 'truth') {
      s.undone[k] = 'truth';
      L = p.truth.ok;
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
  // the last of it: him. In EXPLORE TOWN the rule is played in words; in THE STORY it can be fought
  /* STAND-IN */
  function lookHim() {
    sa(
      [
        'Now the sign shows only him: the young man at the counter, in chalk, looking up at a sign, which shows him looking up at a sign.',
        ['TODAY ONLY', 'One more change. Just one. The next thing will be the thing.'],
      ],
      () => {
        const o = [{ t: 'Leave it', f: () => back() }];
        if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
        else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
        qa('Him, at the counter.', o);
      }
    );
  }
  // EXPLORE TOWN: the fight's own rule played in words. A wrong choice is a kind miss and you choose again; nothing
  // fights, nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    if (step === 0) {
      const k = any(MOODS);
      return sa(['The chalk rubs itself out and holds up a feeling. ' + SHORT[k]], () =>
        qa('A mood.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Cite what sold', f: () => sa([TX.cite[k]], () => wordsRule(1)) },
            { t: 'Serve', f: () => sa([TX.serveMood + ' It waits.'], () => wordsRule(0)) },
          ]),
        ])
      );
    }
    if (step === 1) {
      const k = any(CUSTS);
      return sa(['Then somebody real, at the counter. ' + SHORT[k]], () =>
        qa('A customer.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Serve', f: () => sa([TX.serve[k]], () => words(0)) },
            { t: 'Cite what sold', f: () => sa([TX.citeCust + ' It waits.'], () => wordsRule(1)) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function words(step) {
    // what he loves, then what he's afraid of, then the second of each; then both, out loud
    const seq = ['love', 'fear', 'love', 'fear'];
    if (step >= seq.length) return integrate();
    const kd = seq[step],
      line = kd === 'love' ? LOVES[step >> 1] : FEARS[step >> 1];
    return sa([step === 0 ? 'Then the sign has nothing left to show but him.' : kd === 'love' ? 'He looks at the thermos.' : 'He won’t look at you.', [P.yo.name, line]], () =>
      qa(kd === 'love' ? 'What he loves making.' : 'What he’s afraid of.', [
        { t: 'Leave it', f: () => back() },
        ...shuffle([
          { t: 'Keep it', f: () => (kd === 'love' ? sa([TX.himKeep], () => words(step + 1)) : sa([TX.keepOnFear + ' It waits.'], () => words(step))) },
          { t: 'Own it', f: () => (kd === 'fear' ? sa([TX.himOwn], () => words(step + 1)) : sa([TX.ownOnLove + ' It waits.'], () => words(step))) },
          { t: 'Change it', f: () => sa([TX.changeM2 + ' It waits.'], () => words(step)) },
        ]),
      ])
    );
  }
  /* STAND-IN */
  function afterSign() {
    const s = S();
    const L = [s.solved ? 'The little park. Snow, the pine, the bend in Fourth Avenue. No hut, no sign. A square of trodden snow where they stood.' : 'The little park, and the snow.'];
    if (!s.solved) return sa(L);
    sa(L, () =>
      qa('The little park.', [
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
  const RUN = { on: 0, temp: 0, st: 'off', t: 0, from: 'world', snapP: null, snapB: null, sim: 0, simEnd: null, ending: null, pic: null };
  const listeners = { hand: [], note: [] };
  extend('saveGame', function (next) {
    if (RUN.on || RUN.temp) return; // nothing this draft does is ever written to the save
    return next();
  });
  function snap() {
    partyEnsure();
    RUN.snapP = JSON.stringify(G.party);
    RUN.snapB = JSON.stringify(G.bag || {});
    RUN.snapXY = [G.x, G.y, G.dir];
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
    // the player is never moved: wherever you stood when it began is where you stand after
    if (G && RUN.snapXY) [G.x, G.y, G.dir] = RUN.snapXY;
    RUN.snapP = RUN.snapB = RUN.snapXY = null;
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
    const L =
      how === 'won'
        ? [NAME + '. ' + (dark() ? 'Snow under the streetlight, and the pine.' : 'Snow, the pine, and a square of trodden snow where a hut stood.'), 'Down Superior, Fifth Avenue is busy with people carrying things home. You can go too.']
        : how === 'lost'
          ? ['You’re standing in the snow where you were. Somebody has put a paper cup in your hands. Cocoa, with salt in it. It’s still hot. Nothing is lost.', 'The sign is still changing. It can wait.']
          : ['You step back onto the sidewalk. The sign doesn’t follow. It doesn’t have to.', 'Behind you, the chalk squeaks, and draws something new.'];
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
    if (RUN.temp || RUN.from === 'title') {
      // the testers' door: back to the title, and the save on the device is exactly as it was
      RUN.temp = 0;
      G = null;
      setMode('title');
      return;
    }
    if (G) {
      G.inside = null;
      setMode('walk');
    } else setMode('title');
  }

  // ================================================================== THE FIGHT (THE STORY only)
  const FOE = 'r25b_menu';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r25b;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  // ordinary moods (the right act is to cite what really sold), and real customers at the counter (serve them)
  /* STAND-IN */
  const MOODS = ['frown', 'quiet', 'glance'];
  const CUSTS = ['two', 'carrier', 'teen', 'cold'];
  const CAPS = { frown: 'A FROWN', quiet: 'A QUIET MINUTE', glance: 'A GLANCE', two: 'AT THE COUNTER', carrier: 'AT THE COUNTER', teen: 'AT THE COUNTER', cold: 'AT THE COUNTER' };
  /* STAND-IN */
  const LOVES = ['“Milk, not water. A pinch of salt. You stir it till it coats the spoon. I like making it. I like it a lot.”', '“And handing it over. Somebody’s hands are cold, and then they’re not. That’s the whole thing.”'];
  const FEARS = [
    '“If I only sell cocoa, I’m just the cocoa guy. Forever. That’s all I’d ever be.”',
    '“And if they say no to the cocoa, they’re saying no to me. So I change it first. Before they can.”',
  ];
  /* STAND-IN */
  const TX = {
    rule1: 'Read the moment. A MOOD: CITE SOURCE, what really sold. A CUSTOMER: SERVE THEM. Changing it only feeds it.',
    rule2: 'It has only him left. WHAT HE LOVES MAKING: KEEP IT. WHAT HE’S AFRAID OF: OWN IT. Changing it only covers it up.',
    line1: 'A MOOD: CITE SOURCE · A CUSTOMER: SERVE',
    line2: 'HIS LOVE: KEEP IT · HIS FEAR: OWN IT',
    to2: ['The sign runs out of things to draw. There’s nothing on it now but him, in chalk, at the counter.', 'It has only him left: what he loves making, and what he’s afraid of.'],
    loud: {
      mood: ['Change it! Before they say no!', 'They’re bored! Something new!', 'Quick, while they’re looking!'],
      cust: ['Don’t sell them THAT. Sell them something new!', 'Ask what else they want! Ask! Ask!', 'They only think they want cocoa.'],
      love: ['Anybody can make cocoa! Be something more!', 'That’s small! Think bigger! Change it!'],
      fear: ['Cover that up! Write something over it!', 'Change the subject! Change the sign!'],
    },
    cite: {
      frown: 'A woman frowned at the board. You say what sold: eleven cups by ten o’clock. A frown isn’t a sale, and it isn’t a no. It was cold. People frown in the cold.',
      quiet: 'Nobody’s come by in ten minutes. You say what sold this morning, and that it’s the middle of a weekday afternoon. Quiet is an hour, not a verdict.',
      glance: 'A man looked at the board and kept walking. You say what sold. He wasn’t going to buy anything; he was going to the bank. That’s allowed.',
    },
    serve: {
      two: 'The girl and her grandpa. “Two cocoas, please.” You pour two, and the steam goes straight up in the cold. She holds hers with both mittens.',
      carrier: 'The mail carrier, with a dollar out. “Is there still cocoa?” There is. She drinks half of it standing there, and goes on.',
      teen: 'The teenager, without looking up from his phone. “Do you still have the cocoa?” You do. He looks up.',
      cold: 'A man with his collar up, stamping his feet. “Anything hot?” Cocoa. He says it’s exactly what he wanted, and he sounds surprised.',
    },
    serveMood: 'You pour a cup for the feeling. There’s nobody to hand it to. The feeling walked on.',
    citeCust: 'You read the customer the morning’s numbers. She nods politely. She wanted cocoa.',
    notYet: 'That isn’t for now. Somebody’s standing right in front of you.',
    change: ['You wipe the board and write something new. ICED TEA. It looks great. Nobody wants it.', 'You change it. The chalk squeaks, delighted, and the awning goes another colour.'],
    changeM2: 'You change the subject. The sign changes with you, and what he said goes under the new words.',
    keepOnFear: 'You tell him to keep it. He looks at you like you’re crazy. Keeping a fear isn’t the same as saying it.',
    ownOnLove: 'There’s nothing to be afraid of in that one. He looks at you, puzzled.',
    m2Wrong: 'He isn’t a customer right now, and there’s no number for this part.',
    himKeep: 'You don’t say anything clever. You say, “Keep that.”',
    himOwn: 'You don’t argue him out of it. You say, “Yeah. That’s scary. That’s true too.”',
    grow: 'Nothing real was answered this turn. The sign rubs itself out and draws something bigger.',
  };
  /* STAND-IN */
  const SHORT = {
    frown: 'A FROWN. A woman walking by frowned at the board.',
    quiet: 'A QUIET MINUTE. Nobody’s come by for ten minutes.',
    glance: 'A GLANCE. A man looked at the board and kept walking.',
    bored: 'THEY’RE BORED OF IT. A face in chalk, yawning.',
    season: 'IT’S THE WRONG SEASON. A chalk sun and sunglasses.',
    fresh: 'SOMETHING NEW WILL FIX IT. A star, and a different star.',
    two: 'AT THE COUNTER: the girl and her grandpa, holding up two fingers.',
    carrier: 'AT THE COUNTER: the mail carrier, with a dollar out.',
    teen: 'AT THE COUNTER: the teenager, asking if there’s still cocoa.',
    cold: 'AT THE COUNTER: a man stamping his feet. “Anything hot?”',
    love: 'HIM. What he loves making. He’s looking at the thermos.',
    fear: 'HIM. What he’s afraid of. He won’t look at you.',
  };
  /* STAND-IN */
  const PLAIN = { love: 'He’s looking at the thermos, saying what he loves.', fear: 'He won’t look at you. It’s the thing he’s afraid of.' };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r25b_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r25b_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back onto the sidewalk.' };
  for (const n of ['CITE SOURCE', 'SERVE', 'KEEP IT', 'OWN IT', 'CHANGE IT']) mkSkill(n);
  /* STAND-IN */
  FOES[FOE] = {
    name: 'TODAY ONLY',
    arch: 'THE MENU THAT CHANGES',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r25b',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r25b_p1', 'r25b_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['TODAY ONLY unfolds on the snow, as tall as the hut. The chalk rubs itself out and draws something new.'],
    rule: { tell: TX.rule1 },
    named: 'A chalkboard sign the height of a door. Whatever it says, it has just stopped saying it.',
    listen: 'Under the squeak of the chalk, very faint: what about this? what about this? what about this?',
    freed: 'The sign lets go of him.',
    r25b: 1,
  };
  Object.assign(FSKILLS, {
    r25b_p1: { name: 'WHAT ABOUT THIS?', line: 'It draws exactly the thing you almost wanted. You reach. It rubs it out.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r25b_p2: { name: 'NEW! NEW! NEW!', line: 'Every window on the block goes a new colour at once, all of them asking.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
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
      { foes: [FOE], bg: 'r25b', boss: 1, noEscape: 1, r25b: 1 },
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
    BT.r25 = { m: 1, net: 1, love: 0, fear: 0, last: '', pic: null, kind: 0 };
    newPic();
  }
  const R3 = () => BT.r25;
  // what this save really found (the sim passes its own); a fable counts at half
  function knows(k) {
    const got = RUN.sim ? RUN.simFound || {} : null;
    if (got ? got[HELD[k].truth.key] : found(HELD[k].truth.key)) return 'truth';
    return !RUN.sim && S().undone[k] === 'fable' ? 'fable' : null;
  }
  function newPic() {
    const r = R3();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.5 ? (Math.random() < 0.5 ? any(MOODS) : any(HELD_IDS)) : any(CUSTS);
      while (k === r.last);
    } else {
      // what he loves or what he's afraid of; the one still owed comes more often, so it has to be read
      const needLove = r.love < LOVES.length,
        needFear = r.fear < FEARS.length;
      const pFear = needFear && !needLove ? 0.75 : needLove && !needFear ? 0.25 : 0.5;
      k = Math.random() < pFear ? 'fear' : 'love';
      if (k === r.last && Math.random() < 0.4) k = k === 'love' ? 'fear' : 'love';
    }
    r.last = k;
    r.pic = k;
  }
  const kindOf = k => (MOODS.includes(k) || HELD_IDS.includes(k) ? 'mood' : CUSTS.includes(k) ? 'cust' : k);
  function board() {
    const r = R3(),
      k = r.pic,
      kd = kindOf(k);
    const cap = HELD[k] ? 'HELD · ' + HELD[k].cap : kd === 'love' ? 'WHAT HE LOVES MAKING' : kd === 'fear' ? 'WHAT HE’S AFRAID OF' : CAPS[k];
    const plain = HELD[k] ? SHORT[k].replace(/^[^.]*\. /, '') : kd === 'love' || kd === 'fear' ? PLAIN[kd] : SHORT[k].replace(/^[A-Z ’]+(\. |: )/, '');
    return { m: r.m, k, kd, cap, plain: plain.charAt(0).toUpperCase() + plain.slice(1), loud: any(TX.loud[kd]) };
  }
  const wantOf = b => (b.kd === 'mood' ? 'cite' : b.kd === 'cust' ? 'serve' : b.kd === 'love' ? 'keep' : 'own');
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r25b_leave', r25: 'leave' }].concat(
          shuffle([
            { t: 'CITE SOURCE', sk: SK['CITE SOURCE'], r25: 'cite' },
            { t: 'SERVE', sk: SK.SERVE, r25: 'serve' },
            { t: 'KEEP IT', sk: SK['KEEP IT'], r25: 'keep' },
            { t: 'OWN IT', sk: SK['OWN IT'], r25: 'own' },
            { t: 'CHANGE IT', sk: SK['CHANGE IT'], r25: 'change' },
          ])
        );
        // never on LEAVE: the cursor always opens on SERVE, whatever the moment, so its place gives nothing away (right
        // for a customer, wrong for a mood, and in the last movement only a way of treating him like a customer)
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r25 === 'serve'));
        BT.menu.r25 = B0;
        BT.menu.r25t = 0;
        BT.menu.r25open = frame;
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
      if (m.sk === SKILLS.r25b_leave) {
        BT.r25leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r25 = { kind: e.r25, b: m.r25 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r25open != null && frame - m.r25open < 6 && pressed.a) return;
    return next();
  });
  // in this fight every pop is a word, never a number (the player's hurts and warmings too)
  extend('pop', function (next, u, text, col, big) {
    try {
      if (inMine() && /^[+-]?\d+$/.test(String(text))) text = u && u.side === 'p' ? (col === '#7ae87a' ? 'WARMER' : 'COLD') : 'NEW!';
    } catch (e) {}
    return next(u, text, col, big);
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'SOLD', '#fff8d0', true); // words, never a number
    u.flash = 8;
    u.shake = 10;
    return n;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r25grow = (u.r25grow || 0) + 1;
    pop(u, 'NEW!', '#ffd0f0');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R3(),
      tag = a.r25 || {},
      b = tag.b || board(),
      P_ = unit();
    if (!P_) return next(a);
    const before = P_.hp,
      m1 = r.m,
      beats0 = r.love + r.fear;
    const duo = livingParty().length >= 2;
    const piece = b.m === 1 ? P_.st.hpMax / 6 : (P_.st.hpMax * 0.3) / 4.2;
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), P_, '#e8a040');
    const kind = tag.kind,
      want = wantOf(b);
    let line = '';
    if (kind === 'change') {
      hurtMe(0.12);
      feed(P_, piece * (b.kd === 'fear' ? 1.1 : 0.8));
      r.net = (r.net | 0) - 1;
      line = b.m === 2 ? TX.changeM2 : any(TX.change);
    } else if (kind === want) {
      if (HELD[b.k]) {
        const kn = knows(b.k);
        if (kn === 'truth') {
          dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = HELD[b.k].truth.ok[0];
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = 'You tell it the one about the miller and the donkey, and everybody he tried to please. It goes a little dim.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never found what answers this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t have an answer for that one yet. ' + HELD[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'mood') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.cite[b.k];
        r.net = (r.net | 0) + 1;
      } else if (b.kd === 'cust') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.serve[b.k];
        r.net = (r.net | 0) + 1;
      } else {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        if (b.kd === 'love') line = TX.himKeep + ' ' + LOVES[Math.min(r.love++, LOVES.length - 1)];
        else line = TX.himOwn + ' ' + FEARS[Math.min(r.fear++, FEARS.length - 1)];
        r.net = (r.net | 0) + 1;
      }
    } else if (b.m === 1) {
      // the first movement's wrong answers: serving a feeling, or reading a customer the numbers
      if (kind === 'serve' || kind === 'cite') {
        hurtMe(0.16);
        feed(P_, piece * (duo ? 1.3 : 1.0));
        r.net = (r.net | 0) - 1;
        line = kind === 'serve' ? TX.serveMood : TX.citeCust;
      } else {
        hurtMe(0.1);
        line = TX.notYet;
      }
    } else {
      // the last movement's wrong answers: treating him as a customer or a number, keeping a fear unsaid, fearing a love
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.3 : 1.0));
      r.net = (r.net | 0) - 1;
      line = kind === 'keep' ? TX.keepOnFear : kind === 'own' ? TX.ownOnLove : TX.m2Wrong;
    }
    if (line) bmsg(line);
    progress();
    if (r.m === m1 && !r.done) newPic();
    const moved = P_.hp < before || r.m !== m1 || r.love + r.fear > beats0 || r.kind;
    r.flat = moved ? 0 : (r.flat || 0) + 1;
    r.flatMax = Math.max(r.flatMax || 0, r.flat);
    RUN.flatMax = r.flatMax;
  });
  function progress() {
    const r = R3(),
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
    if (r.m === 2 && r.love >= LOVES.length && r.fear >= FEARS.length) {
      r.done = 1;
      P_.hp = 1;
      P_.understood = 1;
      freeFoe(P_);
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The sign lets go of him.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said both halves
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r25b) return next(u);
    const r = R3();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      // a kind turn: you were told where to look; the sign waits too
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r25grow = (u.r25grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r25grow || 0);
    const sid = u.turn % 3 === 0 ? 'r25b_p2' : 'r25b_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r25bbrk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r25b && B.phase === 'r25bbrk') {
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
    if (B && B.F && B.F.r25b && B.r25leave) return leaveFight();
    if (B && B.F && B.F.r25b && B.menu) B.menu.r25t = (B.menu.r25t || 0) + 1;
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
  const SLIP = 'Under the pine, half in the snow, a square of cardboard with chalk on it: SOMETHING NEW TOMORROW. Under that, in pencil, in a tall slanting hand: “Fine. Keep your cocoa. Somebody always wants a change.”';
  const SLIP_L = ['Under the pine, half in the snow, a square of cardboard with chalk on it: SOMETHING NEW TOMORROW.', 'Under that, in pencil, in a tall slanting hand: “Fine. Keep your cocoa. Somebody always wants a change.”'];
  /* STAND-IN */
  function endingLines() {
    const s = S(),
      E = [
        'He laughs, once, a little shaky.',
        '“Both,” he says. “I love making it, and I’m scared it’s all I’ve got. Okay. Both.”',
        'The sign goes still. The chalk on it runs together into grey, like chalk in the rain.',
        'He comes round the counter, wipes the board clean with his sleeve, and writes on it, slowly, in his own hand: HOT COCOA.',
        'He looks at it a long time, and doesn’t change it.',
        'Then, down in the bottom corner, small, he chalks one snowflake. “Whatever I’m in love with that week goes on the corner,” he says. “The cocoa stays.”',
        'The hut around him goes thin, like a picture of a hut, and then it’s only the park: the pine, the snow, and him, with his own big thermos in his arms and a sleeve of paper cups under one elbow.',
        'Across Superior, the woman who keeps the walk leans her shovel by her door, looks both ways and crosses. She holds out a dollar. “One cocoa.”',
        'He pours it. She tastes it. “Salt,” she says. “Good.”',
        'She takes a stub of pencil and a little notebook out of her coat, tears out a page, and writes the date at the top. Under it: COCOA, and eleven little marks. Then a twelfth, for hers.',
        'She folds his fingers round the pencil. “Every day,” she says. “Write down what sold. Read it before you change a thing.”',
        'Then she goes back across Superior with her cup, and doesn’t look back to see if he does it.',
      ];
    if (here('gl')) E.push('The girl is already there, holding up two fingers. He pours two, and makes two marks.');
    else E.push('Somebody stamping their feet on the sidewalk says, “Is that cocoa?” He pours one, and makes a mark.');
    E.push('The little park is only the little park. The sign is a square of cardboard under his arm, and it says what it said.');
    return E;
  }
  function integrate() {
    RUN.st = 'after';
    RUN.t = 0;
    RUN.end = endingLines();
    setMode(MODE);
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    sa(RUN.end, () => {
      const s = S();
      s.solved = 1;
      save();
      if (RUN.from === 'title') return out('won');
      qa('The little park.', [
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
  const BRD = ['#1e2a24', '#2a3a32', '#36483e'], // the chalkboard
    CHK = ['#a8b0a8', '#d0d6cc', '#f2f4ee'], // chalk
    WOOD = ['#5a3c20', '#7e5a32', '#a87e4a'],
    SNO = ['#c2cad8', '#dce2ec', '#f2f5fa'],
    SKIN = ['#a8745a', '#d09a7a', '#e8bc9a'],
    JKT = ['#2a4a6a', '#3a6a90', '#5a8ab4'], // his jacket
    APR = ['#c8c0b0', '#e4ded2', '#f8f4ec'], // the new apron, still creased
    HAIR = ['#2a1e16', '#3e2c1e', '#5a4030'],
    PLUM = ['#4a2a3a', '#6a3a52', '#8e5470'], // her long coat
    GREY = ['#8a8a8a', '#b4b4b0', '#dcdcd6'],
    BRICK = ['#7a3424', '#9a4630', '#b86448'],
    STEEL = ['#6a7480', '#9aa4b0', '#d0d8e0'],
    COCOA = ['#4a2a18', '#6a3e22', '#8e5a32'];
  // the awning's stripes never hold: one palette per drawing on the sign
  const AWN = [
    ['#a83a2a', '#f0e8d8'],
    ['#2a6a9a', '#f0f0e0'],
    ['#e8a020', '#3a2a5a'],
    ['#3a8a4a', '#f8e8f0'],
    ['#c84a9a', '#e8f8f0'],
  ];
  // the drawing in chalk, by phase: 0 a cup with steam, 1 a candle, 2 a sun, 3 sunglasses, 4 a star with a bow
  function chalkDoodle(put, fill, x, y, s, ph, col) {
    const c = col || CHK[2];
    const ln = (x0, y0, x1, y1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0;
      for (let i = 0; i <= n; i++) put(x0 + ((x1 - x0) * i) / (n || 1), y0 + ((y1 - y0) * i) / (n || 1), c);
    };
    const S_ = v => Math.round(v * s);
    if (ph === 0) {
      ln(x + S_(2), y + S_(6), x + S_(2), y + S_(14));
      ln(x + S_(12), y + S_(6), x + S_(12), y + S_(14));
      ln(x + S_(2), y + S_(14), x + S_(12), y + S_(14));
      ln(x + S_(1), y + S_(6), x + S_(13), y + S_(6));
      ln(x + S_(13), y + S_(8), x + S_(15), y + S_(9));
      ln(x + S_(15), y + S_(9), x + S_(13), y + S_(12));
      for (const dx of [4, 7, 10]) {
        put(x + S_(dx), y + S_(4), c);
        put(x + S_(dx) + 1, y + S_(2), c);
        put(x + S_(dx), y, c);
      }
    } else if (ph === 1) {
      ln(x + S_(5), y + S_(6), x + S_(5), y + S_(15));
      ln(x + S_(10), y + S_(6), x + S_(10), y + S_(15));
      ln(x + S_(5), y + S_(6), x + S_(10), y + S_(6));
      ln(x + S_(3), y + S_(15), x + S_(12), y + S_(15));
      ln(x + S_(7), y + S_(5), x + S_(7), y + S_(3));
      ln(x + S_(7), y + S_(3), x + S_(9), y + S_(1));
      ln(x + S_(9), y + S_(1), x + S_(8), y + S_(4));
    } else if (ph === 2 || ph === 3) {
      const cx = x + S_(8),
        cy = y + S_(7),
        r = S_(4);
      for (let a = 0; a < 32; a++) put(cx + Math.round(Math.cos((a / 32) * 6.283) * r), cy + Math.round(Math.sin((a / 32) * 6.283) * r), c);
      if (ph === 2) for (let a = 0; a < 8; a++) ln(cx + Math.cos((a / 8) * 6.283) * (r + 2), cy + Math.sin((a / 8) * 6.283) * (r + 2), cx + Math.cos((a / 8) * 6.283) * (r + S_(3)), cy + Math.sin((a / 8) * 6.283) * (r + S_(3)));
      else {
        fill(cx - S_(5), cy - 1, S_(4), S_(2) + 1, c);
        fill(cx + S_(1), cy - 1, S_(4), S_(2) + 1, c);
        ln(cx - S_(1), cy, cx + S_(1), cy);
      }
    } else {
      const cx = x + S_(8),
        cy = y + S_(8);
      for (let a = 0; a < 5; a++) {
        const a0 = (a / 5) * 6.283 - 1.571,
          a1 = ((a + 2) / 5) * 6.283 - 1.571;
        ln(cx + Math.cos(a0) * S_(6), cy + Math.sin(a0) * S_(6), cx + Math.cos(a1) * S_(6), cy + Math.sin(a1) * S_(6));
      }
      ln(cx - S_(3), cy - S_(8), cx, cy - S_(6));
      ln(cx + S_(3), cy - S_(8), cx, cy - S_(6));
    }
  }
  // the sign: a sidewalk chalkboard grown as tall as a door (56 x 80, shown at 2x). ph picks the drawing; dim greys it.
  function paintSign(ph, dim) {
    return paint(56, 80, ({ put, fill }) => {
      const w = dim ? [GREY[0], GREY[1], GREY[1]] : WOOD;
      // the two legs of the A-frame, splayed
      for (let j = 0; j < 12; j++) {
        fill(6 - (j >> 2), 66 + j, 3, 1, w[0]);
        fill(47 + (j >> 2), 66 + j, 3, 1, w[0]);
      }
      fill(4, 2, 48, 66, w[1]);
      fill(4, 2, 48, 2, w[2]);
      fill(4, 2, 2, 66, w[2]);
      fill(8, 6, 40, 58, dim ? '#3a4040' : BRD[1]);
      fill(8, 6, 40, 2, dim ? '#4a5050' : BRD[2]);
      // a smear of old chalk, never quite gone
      for (let i = 0; i < 14; i++) put(10 + ((i * 7) % 36), 9 + ((i * 11) % 50), dim ? '#5a6060' : BRD[2]);
      // a scribbled heading, wavy lines (never letters)
      const cc = dim ? GREY[1] : CHK[2];
      for (let i = 0; i < 28; i++) put(14 + i, 11 + Math.round(Math.sin(i * 0.9 + ph) * 1.2), cc);
      for (let i = 0; i < 18; i++) put(19 + i, 15 + Math.round(Math.sin(i * 1.1 + ph * 2) * 1), dim ? GREY[0] : CHK[1]);
      chalkDoodle(put, fill, 14, 22, 1.7, ph % 5, cc);
      // two lines of chalk under the drawing, and a price-ish dot
      fill(13, 54, 22, 1, dim ? GREY[0] : CHK[1]);
      fill(13, 58, 14, 1, dim ? GREY[0] : CHK[1]);
      fill(40, 56, 3, 3, cc);
      // the chalk ledge, and a stub of chalk on it
      fill(6, 63, 44, 3, w[0]);
      fill(30, 62, 5, 2, CHK[2]);
    });
  }
  // him, 26 x 42: about twenty-four, dark hair, a blue jacket too thin for December, a brand-new apron.
  // 'busy': head up at the sign, chalk hand raised. 'still': both hands round the thermos.
  function paintMan(pose) {
    return paint(26, 42, ({ put, fill }) => {
      fill(9, 2, 9, 3, HAIR[1]);
      fill(8, 4, 11, 4, HAIR[1]);
      fill(9, 5, 9, 8, SKIN[1]);
      fill(9, 5, 9, 1, HAIR[0]);
      fill(15, 7, 2, 2, SKIN[0]);
      put(11, 8, K);
      put(15, 8, K);
      if (pose === 'busy') {
        put(11, 7, K); // eyes up at the sign
        put(15, 7, K);
      }
      fill(12, 11, 3, 1, SKIN[0]);
      fill(8, 13, 11, 3, '#a8342a'); // a scarf
      fill(6, 15, 15, 16, JKT[1]);
      fill(6, 15, 2, 16, JKT[0]);
      fill(19, 15, 2, 16, JKT[2]);
      fill(9, 16, 9, 18, APR[1]); // the apron, with its fold lines still in it
      fill(9, 21, 9, 1, APR[0]);
      fill(9, 27, 9, 1, APR[0]);
      fill(13, 16, 1, 18, APR[2]);
      if (pose === 'busy') {
        fill(20, 6, 3, 10, JKT[1]); // an arm up, chalk in the hand
        fill(20, 4, 3, 3, SKIN[1]);
        fill(21, 2, 2, 2, CHK[2]);
        fill(3, 16, 3, 12, JKT[0]);
        fill(3, 27, 3, 2, SKIN[1]);
      } else {
        // both hands round a big steel thermos, held against the apron
        fill(9, 22, 9, 12, STEEL[1]);
        fill(9, 22, 9, 2, STEEL[2]);
        fill(9, 22, 1, 12, STEEL[0]);
        fill(11, 20, 5, 2, '#2a2a2a');
        fill(6, 25, 4, 3, SKIN[1]);
        fill(17, 25, 4, 3, SKIN[1]);
      }
      fill(8, 31, 4, 9, '#2a2a34');
      fill(15, 31, 4, 9, '#2a2a34');
      fill(7, 39, 6, 3, '#3a2a1e');
      fill(14, 39, 6, 3, '#3a2a1e');
    });
  }
  // her, 24 x 42: about seventy, grey hair under a knit hat, a long plum coat, a paper cup of cocoa
  function paintWoman() {
    return paint(24, 42, ({ put, fill }) => {
      fill(7, 1, 10, 4, '#2a4a3a'); // knit hat
      fill(7, 4, 10, 2, GREY[1]);
      fill(8, 5, 8, 8, SKIN[1]);
      put(10, 8, K);
      put(14, 8, K);
      fill(11, 11, 3, 1, SKIN[0]);
      fill(5, 13, 14, 25, PLUM[1]);
      fill(5, 13, 2, 25, PLUM[0]);
      fill(17, 13, 2, 25, PLUM[2]);
      fill(11, 14, 1, 23, PLUM[0]);
      fill(15, 22, 5, 6, '#f2efe6'); // the paper cup
      fill(15, 22, 5, 1, COCOA[1]);
      fill(14, 26, 3, 3, SKIN[1]);
      fill(7, 37, 4, 3, '#2a2a2a');
      fill(13, 37, 4, 3, '#2a2a2a');
    });
  }
  const ART = { sign: [], dim: [] };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    for (let ph = 0; ph < 5; ph++) {
      ART.sign.push(reg(ph === 0 ? FOE : null, paintSign(ph, 0)));
      ART.dim.push(reg(null, paintSign(ph, 1)));
    }
    ART.man = reg(null, paintMan('busy'));
    ART.manStill = reg(null, paintMan('still'));
    ART.woman = reg(null, paintWoman());
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };
  const skyCols = () => (dark() ? ['#141c3a', '#1e2a50', '#2a3a68'] : dusk() ? ['#3a4a80', '#a06a8a', '#f0a070'] : ['#9aa8bc', '#b4c0d0', '#ccd6e2']);
  // the phase the chalk is on right now (it changes every couple of seconds)
  const chalkPh = t => ((t / 110) | 0) % 5;

  // the backdrop: from the Superior sidewalk, looking east into the little park: the brick backs of Fifth Avenue
  // behind, the pine, the hut on the snow (flat bands, inked edges)
  function paintPark(c, w, h, hz, hut) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    const sky = skyCols();
    r(0, 0, w, hz * 0.45, sky[0]);
    r(0, hz * 0.45, w, hz * 0.35, sky[1]);
    r(0, hz * 0.8, w, hz * 0.2, sky[2]);
    // the brick buildings behind the park, two storeys, flat roofs with snow, windows in rows
    const bw = Math.max(90, Math.round(w / 5));
    for (let i = 0, x = -12; x < w; i++, x += bw + 6) {
      const top = hz - 66 - (i % 3) * 12;
      r(x - 1, top - 1, bw + 2, hz - top + 1, K);
      r(x, top, bw, hz - top, BRICK[i % 2 ? 0 : 1]);
      r(x, top, bw, 4, SNO[2]);
      r(x, top + 4, bw, 2, BRICK[2]);
      for (let wy = top + 14; wy < hz - 14; wy += 22)
        for (let wx = x + 10; wx < x + bw - 16; wx += 24) {
          r(wx - 1, wy - 1, 14, 16, K);
          r(wx, wy, 12, 14, dark() ? '#f0c860' : '#5a6a80');
          r(wx, wy, 12, 2, '#c8d0dc');
        }
    }
    // the snowy park, and the sidewalk along the front
    r(0, hz, w, h - hz, SNO[1]);
    r(0, hz, w, 3, SNO[0]);
    for (let i = 0; i < 70; i++) r((i * 97) % w, hz + 6 + ((i * 53) % (h - hz - 10)), 2, 1, SNO[2]);
    r(0, h - 30, w, 30, '#b8b4aa');
    r(0, h - 30, w, 2, K);
    for (let x = 0; x < w; x += 46) r(x, h - 30, 1, 30, '#9a968c');
    // the pine, on the right
    const px = Math.round(w * 0.84),
      pb = hz + 30;
    r(px - 3, pb - 10, 6, 12, WOOD[0]);
    for (let i = 0; i < 6; i++) {
      const ww = 14 + i * 9,
        yy = pb - 18 - (5 - i) * 13;
      r(px - ww / 2 - 1, yy - 1, ww + 2, 16, K);
      r(px - ww / 2, yy, ww, 14, '#2a5a3a');
      r(px - ww / 2, yy, ww, 3, SNO[2]);
    }
    if (hut) {
      // the hut, back by the pine: plank walls, the striped awning (drawn red and cream here; it never holds)
      const hx = Math.round(w * 0.62),
        hb = hz + 22,
        hw = 70,
        hh = 58;
      r(hx - 1, hb - hh - 1, hw + 2, hh + 2, K);
      r(hx, hb - hh, hw, hh, WOOD[1]);
      for (let x = hx + 6; x < hx + hw; x += 8) r(x, hb - hh, 1, hh, WOOD[0]);
      r(hx + 6, hb - hh + 18, hw - 12, 18, '#2a1e16');
      r(hx + 4, hb - hh + 36, hw - 8, 4, WOOD[2]);
      for (let i = 0; i < 7; i++) r(hx - 4 + i * 11, hb - hh - 4, 11, 12, i % 2 ? '#f0e8d8' : '#a83a2a');
      r(hx - 5, hb - hh - 5, hw + 10, 1, K);
      r(hx - 5, hb - hh + 8, hw + 10, 1, K);
    }
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz) {
    const key = kind + w + 'x' + h + (dark() ? 'n' : dusk() ? 'k' : 'd');
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      paintPark(c, w, h, hz, kind !== 'empty');
      BG[key] = c;
    }
    return BG[key];
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r25b') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 92), 0, 0);
  });

  // ---------- the battlefield: the sign, him beside it, what it holds up, the plain park under the noise ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE) {
        const im = ART.sign[chalkPh(BT.t)];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r25b) return r;
    return [300, 156];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r25 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r25) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r25,
      k = r.m + '|' + r.pic + '|' + r.love + '|' + r.fear;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // what the sign holds up, small: a mood is a little chalkboard with a chalk face on it; a customer is the real
  // street in a plain frame, with a mitten and a cup, or a dollar
  function thumb(x, y, w, h, k) {
    const kd = kindOf(k);
    R(x - 1, y - 1, w + 2, h + 2, K);
    if (kd === 'mood') {
      R(x, y, w, h, WOOD[1]);
      R(x + 2, y + 2, w - 4, h - 4, BRD[1]);
      const cx = x + w / 2,
        cy = y + h / 2;
      const c = CHK[2];
      if (k === 'season') {
        for (let a = 0; a < 16; a++) R(cx + Math.round(Math.cos((a / 16) * 6.283) * 7), cy + Math.round(Math.sin((a / 16) * 6.283) * 7), 1, 1, c);
        for (let a = 0; a < 8; a++) R(cx + Math.round(Math.cos((a / 8) * 6.283) * 10), cy + Math.round(Math.sin((a / 8) * 6.283) * 10), 2, 2, c);
      } else if (k === 'fresh') {
        R(cx - 1, cy - 8, 2, 16, c);
        R(cx - 8, cy - 1, 16, 2, c);
        R(cx - 5, cy - 5, 2, 2, c);
        R(cx + 3, cy + 3, 2, 2, c);
        R(cx + 3, cy - 5, 2, 2, c);
        R(cx - 5, cy + 3, 2, 2, c);
      } else if (k === 'quiet') {
        for (let a = 0; a < 16; a++) R(cx + Math.round(Math.cos((a / 16) * 6.283) * 8), cy + Math.round(Math.sin((a / 16) * 6.283) * 8), 1, 1, c);
        R(cx, cy - 6, 1, 7, c);
        R(cx, cy, 5, 1, c);
      } else {
        // a chalk face: frowning, glancing away, or yawning
        for (let a = 0; a < 20; a++) R(cx + Math.round(Math.cos((a / 20) * 6.283) * 9), cy + Math.round(Math.sin((a / 20) * 6.283) * 9), 1, 1, c);
        const ex = k === 'glance' ? 3 : 0;
        R(cx - 4 + ex, cy - 3, 2, 2, c);
        R(cx + 3 + ex, cy - 3, 2, 2, c);
        if (k === 'bored') R(cx - 2, cy + 2, 4, 4, c);
        else if (k === 'frown') {
          R(cx - 4, cy + 5, 8, 1, c);
          R(cx - 5, cy + 6, 1, 1, c);
          R(cx + 4, cy + 6, 1, 1, c);
        } else R(cx - 3, cy + 4, 6, 1, c);
      }
      return;
    }
    // the real street, in a plain frame: snow, the sidewalk, and somebody's mittened hand
    R(x, y, w, h, '#2a2030');
    const tx = x + 2,
      ty = y + 2,
      tw = w - 4,
      th = h - 4,
      hz = ty + Math.round(th * 0.45);
    R(tx, ty, tw, hz - ty, skyCols()[1]);
    R(tx, hz, tw, ty + th - hz, SNO[1]);
    R(tx, hz - 6, tw, 6, BRICK[1]);
    const mx = tx + tw / 2 - 6,
      my = hz + 4;
    R(mx - 1, my - 1, 12, 12, K);
    R(mx, my, 10, 10, k === 'carrier' ? '#2a3a68' : k === 'teen' ? '#6a2a54' : k === 'cold' ? '#3a3a3a' : '#a83a2a'); // a mitten
    if (k === 'carrier') {
      R(mx + 10, my + 2, 9, 5, '#7aa86a'); // a dollar, held out
      R(mx + 10, my + 2, 9, 1, '#a8d098');
    } else {
      R(mx + 9, my - 6, 7, 9, '#f2efe6'); // a paper cup, steam going straight up
      R(mx + 9, my - 6, 7, 1, COCOA[1]);
      if ((frame >> 4) % 2) R(mx + 12, my - 10, 1, 3, '#ffffff');
      else R(mx + 11, my - 11, 1, 3, '#ffffff');
      if (k === 'two') {
        R(mx - 14, my + 1, 9, 9, '#3a8a4a');
        R(mx - 15, my - 6, 7, 8, '#f2efe6');
      }
    }
  }
  function drawBoard() {
    const r = BT.r25,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r25hit = []);
    if (!BT.msg) {
      const rl = r.m === 1 ? TX.line1 : TX.line2;
      ctx.font = SMALL;
      const rw = Math.ceil(ctx.measureText(rl).width) + 10;
      R(3, 3, rw, 12, K);
      R(4, 4, rw - 2, 10, '#1e2a24');
      txt(rl, 8, 6, '#e8f0e0', 'left', SMALL);
    }
    const P_ = unit();
    const fx = P_ ? foePos(P_)[0] : 280;
    // he stands beside it, chalk in hand, looking up at it; in the last movement he holds the thermos instead
    blit(r.m === 2 && r.love + r.fear > 0 ? ART.manStill : ART.man, fx - 106, 132 - 84);
    if (b && r.m === 1 && !BT.msg) thumb(Math.min(SW - 54, fx + 26), 18, 48, 34, b.k);
    if (b) hits.push({ x: fx - 60, y: 8, w: 150, h: 124, kind: wantOf(b) });
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r25t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, BRD[1]);
    R(bx + 1, by + bh - 2, bw - 2, 1, '#ffd0f0');
    txt('TODAY ONLY', bx + 4, by + 3, '#ffd0f0', 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'change' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = b.cap;
    const wc = b.kd === 'cust' ? '#f0d890' : b.kd === 'fear' ? '#e8b0a0' : b.kd === 'love' ? '#f0d890' : '#c8e0c0';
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
  // taps: the plain box and the sign pick what they ask for; the loud voice picks what it pushes
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r25 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r25hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r25 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: a pull up close, the ending, the street ----------
  function spots(hz) {
    const y1 = hz + Math.round((SH - hz) * 0.42);
    return { mx: Math.round(SW * 0.5) + 30, my: y1 + 6 - 84, px: Math.round(SW * 0.5) - 110, py: y1 - 150, wx: Math.round(SW * 0.5) - 40, wy: y1 + 6 - 84 };
  }
  function drawScene() {
    const hz = Math.round(SH * 0.5);
    ctx.drawImage(bgCanvas(RUN.st === 'after' ? 'empty' : 'scene', SW, SH, hz), 0, 0);
    const { mx, my, px, py, wx, wy } = spots(hz);
    if (RUN.st === 'look') {
      blit(ART.sign[chalkPh(RUN.t)], px, py);
      const k = RUN.flash === 'truth' ? null : RUN.pic;
      if (k && k !== 'him') {
        const tx = SW - 100;
        thumb(tx, 12, 92, 64, k);
        txt(HELD[k].cap, Math.max(4, SW - 4 - HELD[k].cap.length * 6), 80, '#ffffff', 'left', SMALL);
      }
      if (RUN.flash === 'truth') R(px + 18, py + 14, 76, 100, '#3a4040'); // the drawing goes to grey
      blit(ART.man, mx, my);
    } else if (RUN.st === 'after') {
      const E = RUN.end || [],
        i = DLG && DLG.lines && DLG.lines[0] && /^He laughs/.test(DLG.lines[0][1]) ? DLG.i : 99;
      const at = re => E.findIndex(l => re.test(l));
      const still = at(/goes still/),
        wrote = at(/HOT COCOA/),
        corner = at(/goes on the corner/),
        thin = at(/goes thin/),
        cross = at(/looks both ways/),
        goes = at(/goes back across/);
      // the sign stops; he writes on it once; the hut goes; she crosses, buys one, writes it down; she goes
      if (i < thin) {
        const im = i < still ? ART.sign[chalkPh(RUN.t)] : ART.dim[0];
        blit(im, px, py);
        if (i >= wrote) {
          // wiped clean with his sleeve: the board's own green again, and one line of chalk in his own hand, that stays
          R(px + 16, py + 12, 80, 112, BRD[1]);
          for (let k = 0; k < 30; k++) R(px + 24 + k * 2, py + 44 + Math.round(Math.sin(k * 0.8) * 2) * 2, 2, 2, CHK[2]);
          for (let k = 0; k < 18; k++) R(px + 30 + k * 2, py + 60 + Math.round(Math.sin(k * 1.1 + 1) * 2) * 2, 2, 2, CHK[2]);
          if (corner >= 0 && i >= corner) {
            // this week's picture, small, in the bottom corner (folded in from the other Stories draft): one snowflake
            const cx = px + 82,
              cy = py + 108;
            R(cx - 5, cy - 1, 11, 2, CHK[1]);
            R(cx - 1, cy - 5, 2, 11, CHK[1]);
            for (let k = -3; k <= 3; k++) {
              R(cx + k - 1, cy + k - 1, 2, 2, CHK[1]);
              R(cx + k - 1, cy - k - 1, 2, 2, CHK[1]);
            }
          }
        }
      }
      blit(i >= thin || i === 99 ? ART.manStill : ART.man, mx, my);
      const page = at(/tears out a page/),
        folds = at(/folds his fingers/);
      if (i >= cross && i < goes) blit(ART.woman, wx, wy);
      else if (i >= goes && i < 99) blit(ART.woman, 8, wy + 20);
      // the page from her notebook: the date at the top, and the little marks under it; then the pencil in his hand
      if (i >= page && i < 99) {
        const gx = i >= folds ? mx + 40 : wx + 40,
          gy = wy + 40;
        R(gx - 1, gy - 1, 18, 22, K);
        R(gx, gy, 16, 20, '#f6f2e6');
        R(gx + 2, gy + 2, 10, 2, '#5a5a6a');
        for (let k = 0; k < 6; k++) R(gx + 2 + k * 2, gy + 8, 1, 4, '#3a3a4a');
        for (let k = 0; k < 6; k++) R(gx + 2 + k * 2, gy + 14, 1, 4, '#3a3a4a');
        R(gx + 1, gy + 15, 13, 1, '#3a3a4a'); // the fifth mark of each bundle, struck through
        R(gx + 1, gy + 9, 13, 1, '#3a3a4a');
      }
      if (i >= folds && i < 99) {
        R(mx + 58, wy + 34, 3, 14, '#e8b040'); // the stub of pencil
        R(mx + 58, wy + 46, 3, 2, '#3a3a3a');
      }
    } else {
      blit(ART.dim[0], px, py);
    }
  }
  function drawStreet() {
    const hz = Math.round(SH * 0.5);
    ctx.drawImage(bgCanvas(RUN.ending === 'won' ? 'empty' : 'scene', SW, SH, hz), 0, 0);
    const { px, py, mx, my } = spots(hz);
    if (RUN.ending !== 'won') blit(ART.sign[chalkPh(RUN.t)], px, py);
    else blit(ART.manStill, mx, my);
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
  const putF = (x, y, c) => F(c, Math.round(x), Math.round(y), 1, 1);
  const fillF = (x, y, w, h, c) => F(c, Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  // the hut: two cells wide, plank walls, a counter window with him in it, the awning's stripes changing colour
  // whenever the sign does, the sleeve of cups and the trash can at the right end
  function drawWorldHut() {
    const x0 = X(HUT[0]),
      x1 = X(HUT[2] + 1),
      yb = X(HUT[3] + 1),
      w = x1 - x0,
      ph = chalkPh(frame),
      aw = AWN[ph];
    F('rgba(0,0,0,.22)', x0 - 2, yb - 4, w + 6, 6);
    // the roof, seen from above, with snow on it
    F(K, x0 - 1, yb - 87, w + 2, 32);
    F(WOOD[0], x0, yb - 86, w, 30);
    F(SNO[1], x0 + 2, yb - 86, w - 4, 22);
    F(SNO[2], x0 + 2, yb - 86, w - 4, 4);
    // the front wall, planks
    F(K, x0 - 1, yb - 57, w + 2, 58);
    F(WOOD[1], x0, yb - 56, w, 56);
    for (let x = x0 + 7; x < x1; x += 8) F(WOOD[0], x, yb - 56, 1, 56);
    // the counter window, dark inside
    const wx0 = x0 + 4,
      wy0 = yb - 50,
      ww = w - 8,
      wh = 34;
    F(K, wx0 - 1, wy0 - 1, ww + 2, wh + 2);
    F('#2a1e16', wx0, wy0, ww, wh);
    F('#3a2a1e', wx0, wy0, ww, 3);
    // him, in the left of the window, from the chest up
    if (here('yo')) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(wx0, wy0, ww, wh);
      ctx.clip();
      drawPerson('yo', COUNTER, P.yo.look && P.yo.lookT != null && frame - P.yo.lookT < 240 ? P.yo.look : 'down', P.yo.sh, P.yo, true);
      ctx.restore();
    }
    // the counter: his big steel thermos, the sleeve of cups at the right end
    F(K, x0 - 2, yb - 17, w + 4, 5);
    F(WOOD[2], x0 - 1, yb - 16, w + 2, 3);
    F(K, x0 + 6, yb - 30, 9, 14);
    F(STEEL[1], x0 + 7, yb - 29, 7, 12);
    F(STEEL[2], x0 + 7, yb - 29, 7, 2);
    F(K, x1 - 15, yb - 34, 8, 18);
    F('#e8e4d8', x1 - 14, yb - 33, 6, 16);
    F('#c8c0b0', x1 - 14, yb - 22, 6, 1);
    // the trash can beside the hut, eleven cups in it (a couple of rims show)
    F(K, x1 + 1, yb - 15, 10, 15);
    F('#4a5a4a', x1 + 2, yb - 14, 8, 13);
    F('#f2efe6', x1 + 3, yb - 16, 3, 2);
    F('#f2efe6', x1 + 6, yb - 17, 3, 3);
    // the awning, striped, never the same colours twice running
    F(K, x0 - 4, yb - 60, w + 8, 12);
    for (let i = 0; i < 9; i++) F(aw[i % 2], x0 - 3 + i * 8, yb - 59, Math.min(8, x1 + 3 - (x0 - 3 + i * 8)), 9);
    for (let i = 0; i < 9; i++) F(aw[i % 2], x0 - 3 + i * 8, yb - 50, 4, 2);
  }
  // the sign on the snow by the sidewalk: a little A-frame chalkboard whose drawing rubs itself out every few seconds
  function drawWorldSign() {
    const cx = X(SIGN[0] + 0.5),
      yb = X(SIGN[1] + 1),
      ph = chalkPh(frame),
      t = frame % 110;
    F('rgba(0,0,0,.22)', cx - 12, yb - 3, 24, 4);
    F(K, cx - 13, yb - 34, 26, 32);
    F(WOOD[1], cx - 12, yb - 33, 24, 30);
    F(BRD[1], cx - 10, yb - 31, 20, 26);
    F(K, cx - 11, yb - 3, 2, 3);
    F(K, cx + 9, yb - 3, 2, 3);
    // while it is rubbing itself out (the first few frames of each drawing), only a grey smear shows
    if (t < 12) F(BRD[2], cx - 8, yb - 26, 16, 14);
    else chalkDoodle(putF, fillF, cx - 8, yb - 29, 1, ph, CHK[2]);
    F(CHK[1], cx - 7, yb - 10, 12, 1);
  }
  // the people the scene holds wear their own coats; the game's own sheets recoloured in code (no image files)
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
          const key2 = Math.floor(x / cw) + ',' + Math.floor(y / ch);
          const e = ext[key2] || (ext[key2] = [y, y]);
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
  function drawPerson(id, at, dir0, sh, look, inHutNow) {
    const x = Math.round((at[0] + 0.5) * T),
      y = Math.round((at[1] + 1) * T);
    let d = pick(SNOWY() ? sh[0] : sh[1]) || pick(sh[0]);
    const d0 = d;
    if (look && look.tint) d = tinted(d, look.tint);
    // a recoloured sheet is final: the game's variant hue-turn would turn its colours to other colours
    const vv = d !== d0 ? 0 : sh[2];
    if (!inHutNow) F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const o = look || {};
    const dir = o.lookT != null && frame - o.lookT < 240 ? o.look : dir0;
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: vv }, x, y, dir, 0);
    if (id === 'yo') {
      // the new apron's bib, white over the jacket
      F(APR[1], x - 4, y - 30, 8, 10);
      F(APR[0], x - 4, y - 25, 8, 1);
      if (!inHutNow) {
        // after: his own big thermos in his arms
        F(K, x - 5, y - 26, 10, 14);
        F(STEEL[1], x - 4, y - 25, 8, 12);
        F(STEEL[2], x - 4, y - 25, 8, 2);
      }
    }
    if (id === 'gp') {
      // shopping bags, one in each hand
      F(K, x - 13, y - 20, 8, 11);
      F('#a83a2a', x - 12, y - 19, 6, 9);
      F(K, x + 6, y - 20, 8, 11);
      F('#e8e0c8', x + 7, y - 19, 6, 9);
    }
    if (id === 'fm') {
      // a fifty-pound sack of potatoes on his shoulder
      F(K, x + 1, y - 41, 15, 11);
      F('#b89a6a', x + 2, y - 40, 13, 9);
      F('#9a7e52', x + 2, y - 34, 13, 1);
      F('#7a5a3a', x + 6, y - 39, 2, 2);
    }
    if (id === 'rs') {
      // a snow shovel, blade down on the walk beside her
      F(K, x + 8, y - 30, 3, 24);
      F('#8a6a3a', x + 9, y - 29, 1, 22);
      F(K, x + 5, y - 8, 10, 7);
      F('#5a7a9a', x + 6, y - 7, 8, 5);
    }
    if (id === 'mc') {
      // a satchel on her hip, heavy with the route
      F(K, x + 5, y - 26, 10, 12);
      F('#3a3a42', x + 6, y - 25, 8, 10);
      F('#e8e4d8', x + 7, y - 27, 6, 2);
    }
    if (id === 'sm') {
      // a box under his arm: the drive belt for the sled
      F(K, x - 15, y - 26, 11, 9);
      F('#b8945a', x - 14, y - 25, 9, 7);
    }
    if (id === 'tn') {
      // his phone, lit, in a bare hand
      F(K, x + 4, y - 28, 5, 8);
      F('#bfe0ff', x + 5, y - 27, 3, 6);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside || !dec()) return v;
      const cx = camX + SW / T / 2,
        cy = camY + SH / T / 2;
      const add = [];
      if (near(cx, cy)) {
        if (hutOn()) {
          add.push({ k: 'r25b', hut: 1, x: HUT[0] + 1, y: HUT[3] + 1 });
          add.push({ k: 'r25b', sign: 1, x: SIGN[0] + 0.5, y: SIGN[1] + 1 });
        }
        for (const id of PEOPLE) {
          if (!here(id)) continue;
          if (id === 'yo' && hutOn()) continue; // he is drawn inside the hut, at the counter
          add.push({ k: 'r25b', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
        }
      }
      if (nearF(cx, cy) && cueHere()) add.push({ k: 'r25b', cue: 1, x: CUE.at[0] + 0.5, y: CUE.at[1] + 1 });
      if (!add.length) return v;
      return v.concat(add).sort((a, b) => a.y - b.y);
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r25b') return next(p);
    try {
      if (p.hut) return drawWorldHut();
      if (p.sign) return drawWorldSign();
      if (p.who) return drawPerson(p.who, P[p.who].at, P[p.who].dir, P[p.who].sh, P[p.who]);
      if (p.cue) {
        drawPerson(null, CUE.at, CUE.dir, CUE.sh, CUE);
        const x = Math.round((CUE.at[0] + 0.5) * T),
          y = Math.round((CUE.at[1] + 1) * T);
        F(K, x - 13, y - 24, 7, 9); // a paper cup in his mitten, steam going straight up
        F('#f2efe6', x - 12, y - 23, 5, 7);
        F(COCOA[1], x - 12, y - 23, 5, 1);
        if ((frame >> 4) % 2) F('#ffffff', x - 10, y - 28, 1, 3);
        return;
      }
    } catch (e) {
      note(e);
    }
  });
  // the cue from the main walk, under the flag only, on December days: a man with a paper cup outside the Fig Tree
  const cueHere = () => dec() && hr() >= 10.25 && hr() < 15.75 && !(RUN.on && RUN.from !== 'world');
  /* STAND-IN */
  function cueTalk() {
    const s = S();
    face(CUE, dirTo(CUE.at));
    const n = (s.talks.cue = (s.talks.cue | 0) + 1);
    save();
    const L = s.solved
      ? ['The kid up at the little park on Superior? Cocoa, every day now. Same cocoa. I’m having my second.']
      : n === 1
        ? ['Got this from a kid in a little hut up at the park where Fourth bends into Superior. Best cocoa I’ve had in years.', 'Went back for another one and the sign said SUNSCREEN. In December.']
        : ['A block north, past Fifth, on Superior. If he’s still got cocoa, get it before it changes.'];
    sa(L.map(l => [CUE.name, l]));
  }
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  const cueAt = (x, y) => cueHere() && x === CUE.at[0] && y === CUE.at[1];
  function blocked(x, y) {
    if (hutOn() && (inHut(x, y) || eq(SIGN, x, y))) return true;
    return !!(personAt(x, y) || cueAt(x, y));
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && dec()) {
      try {
        if (near(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (hutOn()) {
            if (eq(SIGN, x, y)) return signTalk();
            if (eq(COUNTER, x, y)) return yoTalk();
            if (inHut(x, y)) return cupsLook(); // the counter's right end, the cups and the trash can, or the hut's back
          } else if (S().solved && (inHut(x, y) || eq(SIGN, x, y))) return afterSign();
        }
        if (nearF(G.x, G.y) && cueAt(x, y)) return cueTalk();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && dec() && (near(G.x, G.y) || nearF(G.x, G.y))) {
      const [dx, dy] = DIRS[dir];
      if (blocked(G.x + dx, G.y + dy)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  // the PLACES ride, under the flag on hut days (fixed after judging): land facing him, so the first A talks to him
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (p && p.name === NAME && typeof G !== 'undefined' && G && !G.inside && dec() && hutOn()) {
          const L = [LAND, LAND2].find(c => !solidM(c.x, c.y) && !blocked(c.x, c.y));
          if (L) {
            G.x = L.x;
            G.y = L.y;
            G.dir = L.dir;
          }
        }
      } catch (e) {
        note(e);
      }
      return r;
    });
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (dec() && n && n.x >= PARK[0] && n.x <= PARK[2] && n.y >= PARK[1] && n.y <= PARK[3]) return false;
      return next(n);
    });
  // the almanac: reading its WHEN BOOKSTORES SELL page yourself is what answers IT'S THE WRONG SEASON. The almanac keeps
  // no record of pages read, so while the flag is on the draft notices the page being open, in its own key only.
  if (typeof almDrawPage === 'function')
    extend('almDrawPage', function (next, p) {
      try {
        if (p && (p.id === 'books' || p.id === 'sum' || p.id === 'local')) {
          if (saveId()) {
            const s = S();
            if (p.id === 'books' && !s.found.books) {
              s.found.books = 1;
              save();
            }
            if (!s.read[p.id]) {
              s.read[p.id] = 1;
              save();
            }
          } else READ_ANON[p.id] = 1;
        }
      } catch (e) {
        note(e);
      }
      return next(p);
    });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'TODAY ONLY';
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
    ask('(Test) The sign at the little park on Superior, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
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

  // ================================================================== THE DOORS (window.DRAFT_R25_STORY_B)
  function simFight(policy, kind, lv, maxF, foundSim, made) {
    const keepG = G,
      keepMode = mode;
    RUN.sim = 1;
    RUN.simEnd = null;
    RUN.flatMax = 0;
    RUN.simFound = foundSim || {};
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
        const ready = m && m.lvl === 'cmd' && m.r25 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r25open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r25,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r25 !== want));
            else i = m.list.findIndex(x => x.r25 === want);
          } else if (['cite', 'serve', 'keep', 'own', 'change'].includes(policy)) i = m.list.findIndex(x => x.r25 === policy);
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          m.i = i;
          if (m.list[i].r25 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r25 ? BT.r25.m : null, flat: RUN.flatMax };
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
    state: () => ({ on: RUN.on, st: RUN.st, dec: dec(), solved: !!S().solved, found: Object.assign({}, S().found), decoy: Object.assign({}, S().decoy), undone: Object.assign({}, S().undone), made: S().made | 0, slip: !!S().slip, read: Object.assign({}, S().read) }),
    world: {
      place: "Robin's Roost Park, at Superior Street and Fourth Avenue",
      hut: HUT.slice(),
      sign: SIGN.slice(),
      counter: COUNTER.slice(),
      handBack: Object.assign({}, HAND),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
      // the World side can hang December's shopping days on these
      dec: () => dec(),
      on: () => hutOn(),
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
    _test: { tinted, RUN, P, S, HELD, SHORT, wordsRule, words, cueTalk, CUE, talk, yoTalk, signTalk, lookInto, cupsLook, enterFight, fight, simFight, board, HUT, SIGN, COUNTER, here, integrate, hr, dec, endingLines, inHut, hutOn, READ_ANON: () => READ_ANON },
  });
  window.DRAFT_R25_STORY_B = D;
  return D;
})();
