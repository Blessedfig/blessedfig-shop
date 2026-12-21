'use strict';
// =====================================================================
//  DRAFT r21-story-b · "Same Again" (game bots, round 21, Stories, Dec 21, 2026)
//  A servant of Daimon: the bestseller its maker hates (heart theme 2): the thing everyone buys, which the one making it
//  dreads. Success as a cage; making what sells against making what you love. No real business, maker or shop is the
//  villain; selling is not the villain. Only the pull to be nothing but the thing that sells is.
//  Drift stage 2 (uncanny). Hidden: loads only with ?draft=r21-story-b.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r21-story-b.md. SAME AGAIN and THE BESTSELLER are working titles.
//
//  1. THE PLACE (real, public). The U.S. Post Office, 501 Clermont Street (built 1916-17, National Register 2000), the
//     week before Christmas. Window hours from the USPS locator: Monday to Friday 9 to 4, Saturday 9 to noon. The game's
//     own post office room; no cell changes whether you can walk on it.
//  2. THE WRONGNESS. At the left end of the counter, a stack of identical small boxes rises past the counter, past the
//     sorting shelves, up to the ceiling, each with the same picture of a little carved bear. A carver of about sixty
//     stands beside it taping boxes. Every box he tapes, there's another. He has been here every open day since before
//     Thanksgiving. Twenty-six years of the same bear; half a grouse in his coat pocket.
//  3. THE UNDO: two held orders, each answered by something true, found in a child's hands:
//       THE BEAR THAT NEVER SLEEPS: a boy's library book: Wisconsin's black bears go into their dens in October and come
//         out in late March or April; the cubs are born in January, while the mother sleeps (the Wisconsin DNR);
//       THE ONLY THING THEY WANT: a girl's winter-break packet: in 1928 Langlade County voted yes to a county forest
//         (4,486 to 2,382), on cut-over land; the Antigo paper called it the first in Wisconsin; it's about 130,000 acres
//         now. People voted for trees they would never cut.
//     Each has a true decoy that feeds it. A made-up answer ("Say it's only one more year") costs a little. Aesop's goose
//     that laid the golden eggs quiets an order at half strength.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). AN ORDER: CITE SOURCE. SOMEBODY IN LINE: LISTEN. RECOMMEND only
//     sells more. Then it has only him: HIS HANDS MAKING ANOTHER: REFLECT. TALKING ABOUT A BIRD: QUESTION. LEAVE is first
//     and always works; the cursor opens on RECOMMEND, which is never right. Losing is gentle.
//  5. INTEGRATED: the stack comes down to thirty-one real boxes with real names on them. He mails them. He sets half a
//     grouse on the counter, writes "BEARS ARE ASLEEP TILL SPRING" in his order book, and goes. The bear isn't destroyed:
//     it goes back to its own size, a nice thing people are glad to get, in season.
//  RULES KEPT: never saves while it runs; party, bag and levels put back; draft state only in localStorage
//  'unwritten-draft-r21-story-b', tied to G.started. No counts, totals or ranks. No image files: all art is code on whole
//  pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R21B = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function') return null;
  if (typeof ROOM_HOOK === 'undefined' || !ROOM_HOOK['Antigo Post Office']) return null;
  const ID = 'r21-story-b',
    LK = 'unwritten-draft-r21-story-b',
    K = '#1a1410',
    MODE = 'r21b',
    PO = 'Antigo Post Office';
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

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, found: {}, decoy: {}, heard: {}, undone: {}, made: 0, solved: 0, slip: 0, lost: 0, left: 0, look: 0 });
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

  // ================================================================== THE CLOCK (people only; the stack never waits on it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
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
    // the day of the week and whether school is out (weekends; the living town's break days; summer); &day= previews it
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
    if (Q.get('school') === 'in') (mo = 12), (dd = 15);
    if (Q.get('school') === 'out') (mo = 12), (dd = 28); // a day inside the living town's winter break
    // break days from the living town's own calendar (RT.P.r19.breakDays, Dec 23 to Jan 1) so this lobby's kids are out
    // on the same days as the town's; the fallback is the same numbers, in case that draft isn't loaded
    const W19 = typeof RT !== 'undefined' && RT && RT.P && RT.P.r19 ? RT.P.r19 : null;
    const bd = W19 && Array.isArray(W19.breakDays) ? W19.breakDays : [[12, 23], [1, 1]];
    const sb = W19 && Array.isArray(W19.summerBreak) ? W19.summerBreak : [6, 10];
    const breakDay =
      (mo === bd[0][0] && dd >= bd[0][1]) || (mo === bd[1][0] && dd <= bd[1][1]) || (mo === sb[0] && dd >= sb[1]) || mo === 7 || mo === 8;
    return { dow, out: dow === 0 || dow === 6 || breakDay, sat: dow === 6, sun: dow === 0 };
  }
  // the window's hours (the USPS locator, 501 Clermont St): Monday to Friday 9 to 4, Saturday 9 to noon, closed Sunday
  function hours() {
    const d = today();
    if (d.sun) return null;
    if (d.sat) return [9, 12];
    return [9, 16];
  }
  const open = () => {
    const h = hours();
    return !!h && hr() >= h[0] && hr() < h[1];
  };
  const dark = () => hr() < 7.5 || hr() >= 16.5;

  // ================================================================== THE HELD ORDERS (what the stack holds out; STAND-IN)
  /* STAND-IN */
  const FILES = {
    sleep: {
      cap: 'THE BEAR THAT NEVER SLEEPS',
      who: 'cv',
      look: ['AN ORDER: THE BEAR THAT NEVER SLEEPS. “Christmas doesn’t wait. Neither does the bear.”', 'It wants a bear in every box by the twenty-third, and the twenty-third every day after.'],
      truth: {
        key: 'den',
        opt: 'What the boy’s bear book says',
        ok: ['You tell it what the boy in line read you: Wisconsin’s black bears go into their dens in October, and don’t come out till late March or April. The cubs are born in January, while the mother sleeps.', 'Even the bear stops. And the new ones come while it’s resting. The order goes quiet on the slip.'],
      },
      where: 'A boy in line has a library book about bears. Ask him twice.',
      decoy: { key: 'love', opt: 'People really do love that bear', bad: ['It’s true. People love that bear.', 'The stack likes that one best of all. It grows a box.'] },
    },
    want: {
      cap: 'THE ONLY THING THEY WANT',
      who: 'cv',
      look: ['AN ORDER: THE ONLY THING THEY WANT. “Nobody waits for anything slow. Nobody wants your birds.”', 'It says the bear is the only thing anybody will ever want from him.'],
      truth: {
        key: 'forest',
        opt: 'The county forest, off a winter-break packet',
        ok: ['You tell it what the girl at the table told you: in 1928 this county voted yes to a forest, on land the loggers had left bare. The Antigo paper said it was the first in Wisconsin. It’s about a hundred and thirty thousand acres now.', 'People voted for trees they would never get to cut. Somebody always waits for something slow. The order comes apart in your hands.'],
      },
      where: 'A girl at the table is doing her winter-break packet. Ask her twice.',
      decoy: { key: 'living', opt: 'A man has to make a living', bad: ['It’s true. A man has to make a living.', 'The stack agrees with you, warmly, and sends another box down the counter.'] },
    },
  };
  const FILE_IDS = ['sleep', 'want'];
  /* STAND-IN */
  const FABLE = {
    opt: 'Tell the one about the golden eggs',
    ok: ['You tell the old one: the goose that laid one golden egg a day, and the farmer who couldn’t wait, and cut it open for all of them at once, and found nothing.', 'The stack slows a little. Something in it still wants one more egg.'],
  };
  const FAKE = { opt: 'Say it’s only one more year', bad: ['You say it’s only one more year. He nods. He’s said that every year.', 'The stack grows a little taller.'] };

  // ================================================================== THE PEOPLE (invented; nobody is named; STAND-IN)
  // Cells are in the post office room's own grid (the counter is the first row of U; the lobby is below it). Each stands
  // on open floor, found from the finished room.
  /* STAND-IN */
  const P = {
    cv: {
      name: 'A carver with a stack of boxes',
      dir: 'left',
      look: { age: 'adult', build: 2, skin: '#e2b48e', hair: '#a8a49c', hs: 'short', top: 'coat', c1: '#a83a2a', c2: '#2a2224', pc: '#4a4a3a', sh: '#3a2a20', beard: 1, hat: 'beanie', hc: '#3a5a3a' },
      first: ['You want a bear? Everybody wants a bear. Twenty-six years, everybody wants a bear.', 'I carved the first one one winter off the woodpile. For nobody. Then somebody bought it. Then everybody.'],
      second: ['My hands make them. I’m somewhere else. I sand them in my sleep.', 'Before the bear, I was a man who whittled. Now I’m the bear man. Who says no to that?'],
      after: ['There’s a grouse in my coat. Half a grouse. Since the spring before last.', 'Birds don’t sell. A bear sells.'],
    },
    by: {
      name: 'A boy in line with a book',
      dir: 'up',
      look: { age: 'kid', skin: '#ecc19c', hair: '#3a2a20', hs: 'short', top: 'coat', c1: '#3a6ab0', c2: '#f0d040', pc: '#3a4458', sh: '#2a2224', blush: 1, hold: 'book', hat: 'beanie', hc: '#c84a3a' },
      first: ['I’m reading about bears. It’s from the library. It’s due Tuesday.'],
      second: ['Real bears are asleep right now. They go in their dens in October. They don’t come out till like April.', 'And the babies get born in January! While the mom’s still asleep! She doesn’t even have to wake up.'],
      after: ['That man has a LOT of bears.'],
      solved: ['He said the bears are asleep. I KNOW. It’s in my book.'],
    },
    dd: {
      name: 'His dad, with a box to send back',
      dir: 'up',
      look: { age: 'adult', build: 2, skin: '#ecc19c', hair: '#3a2a20', hs: 'short', top: 'coat', c1: '#4a5a3a', c2: '#2a2224', pc: '#3a4458', sh: '#3a2a20', hat: 'cap', hc: '#e07a2a' },
      first: ['Boots. Wrong size. I measured his foot and everything.', 'He waves the woman with the cane ahead of him in line, and then the next one too.'],
      second: ['He keeps one hand on the boy’s hat, lightly, while the boy reads.'],
      after: ['We’re in no hurry. He’s reading.'],
    },
    gl: {
      name: 'A girl at the table with a packet',
      dir: 'left',
      look: { age: 'kid', skin: '#c99878', hair: '#2a1e18', hs: 'ponytail', top: 'coat', c1: '#7a3a7a', c2: '#e8c048', pc: '#3a4458', sh: '#2a2224', hold: 'clip' },
      first: ['It’s my winter-break packet. Social studies. Grandpa says if I do it here I don’t have to do it at home.'],
      second: ['In 1928 the whole county voted. Yes or no, on a forest. On the land the loggers cut. And yes won.', 'The paper here said it was the first county forest in Wisconsin. Now it’s like a hundred and thirty thousand acres. They voted for trees they’d never even get to cut. That’s on my worksheet.'],
      after: ['Trees take like sixty years. I’d be SEVENTY.'],
      solved: ['The bear man said his wood comes from up the county. So, from the forest. I told him it’s on my worksheet.'],
    },
    gp: {
      name: 'Her grandpa, with one stamp',
      dir: 'up',
      look: { age: 'elder', build: 1, skin: '#f2d0b0', hair: '#e8e4dc', hs: 'bald', top: 'coat', c1: '#5a4a3a', c2: '#c8b890', pc: '#3a3a44', sh: '#3a2a20', gl: 1, hat: 'cap', hc: '#2a3a5a' },
      first: ['I buy one stamp a day. Hello to the clerk, hello to whoever’s in line. Gets me out of the house.'],
      second: ['He holds his one stamp up to the window light, as if checking it’s a good one, and it is.'],
      after: ['Forty-one years at the sawmill south of town. Maple, mostly. Now I’ve got time to stand in line. I like it, I found out.'],
    },
    cw: {
      name: 'A woman writing Christmas cards',
      dir: 'right',
      look: { age: 'elder', build: 1, skin: '#e2b48e', hair: '#c8c4bc', hs: 'curly', top: 'coat', c1: '#2a5a4a', c2: '#e0d0d8', pc: '#4a4a5a', sh: '#2a2224', gl: 1 },
      first: ['She writes one card at a time, from the front of her address book to the back, the same short line in each, by hand.'],
      second: ['Before she seals each one she stops, and her lips move for a moment over the name. Then the next.', 'One card, one name, one prayer. It takes me all of December. That’s the good part.'],
      after: ['I’m on the Ks. The Ks are a big family.'],
    },
    jm: {
      name: 'A man with a little box',
      dir: 'up',
      look: { age: 'elder', build: 2, skin: '#e2b48e', hair: '#5a5a5a', hs: 'short', top: 'coat', c1: '#2a2a3a', c2: '#c8c4bc', pc: '#3a3a44', sh: '#2a2224', beard: 1, gl: 1, hat: 'cap', hc: '#1e1e28' },
      first: ['Chocolate coins, for my granddaughter in Madison. Hanukkah was early this year. Late is still on time, my father used to say.'],
      second: ['He writes her name on the box twice: once in Hebrew letters and once in English, so the carrier can read one and she can read both.'],
      after: ['She’ll spin the dreidel in January. It spins in January too.'],
    },
    sp: {
      name: 'A young woman with boxes of soap',
      dir: 'left',
      look: { age: 'adult', build: 1, skin: '#a8714e', hair: '#2a1e18', hs: 'long', top: 'coat', c1: '#c8a040', c2: '#2a2224', pc: '#2a2a34', sh: '#2a2224' },
      first: ['Soap. I sell it online. Find what sells and do more of it. That’s not evil, that’s rent.'],
      second: ['But once a month I make one weird batch just for me. Pine tar and orange peel. It sells terribly. It’s my favourite.', 'You need both. The one that pays and the one that’s yours.'],
      after: ['She tapes her boxes with the labels all facing the same way, then turns one around, on purpose.'],
    },
    // folded in from the rival draft r21-story-a (its man with a rosary and the hand warmer, already warm): an act, not a
    // teaching. He stands at the front window, looking out at Clermont Street, and says almost nothing.
    hw: {
      name: 'A man at the window with a rosary',
      dir: 'down',
      look: { age: 'elder', build: 2, skin: '#d8a880', hair: '#8a8478', hs: 'short', top: 'coat', c1: '#3a3a48', c2: '#a8a090', pc: '#3a3a44', sh: '#2a2224', hat: 'beanie', hc: '#7a2a2a' },
      first: ['He has a rosary wound round his mitten. He finishes the decade before he looks round at you.', 'I say one for whoever’s in line. It’s a long line today.'],
      second: ['He tears open a hand warmer and holds it out to you. It’s already warm.', 'Then he goes back to the window, and the beads.'],
      after: ['He nods at you, and at the window, and at the street out there. The beads keep moving.'],
    },
  };
  const PEOPLE = Object.keys(P);
  function here(id) {
    if (RUN.on && RUN.from !== 'world') return false;
    if (!open()) return false;
    const s = S(),
      h = hr(),
      d = today();
    if (id === 'cv') return !s.solved;
    // the children are here any open hour on break days and Saturday; on school days only after the bell (3 to 4)
    if (id === 'by' || id === 'dd') return d.out || h >= 15.15;
    if (id === 'gl' || id === 'gp') return d.out || h >= 15.15;
    if (id === 'cw') return d.sat || (h >= 10 && h < 16);
    if (id === 'jm') return !d.sat && h >= 9 && h < 12;
    if (id === 'sp') return !d.sat && h >= 12 && h < 16;
    if (id === 'hw') return d.sat || (h >= 10.5 && h < 13.5);
    return false;
  }

  // ================================================================== THE ROOM (cells, found from the room itself)
  let RM = null; // { F, tv, stack:[x0,x1,y], cells:{id:[x,y]} }
  const isPO = Fm => !!(Fm && Fm.b && Fm.b.name === PO);
  function plan(F2, c) {
    const b = c || F2.box || {};
    const fx0 = b.fx0 != null ? b.fx0 : 1;
    const R2 = F2.R;
    const at = (x, y) => (R2[y] && R2[y][x]) || ' ';
    const floor = (x, y) => at(x, y) === '.';
    // the counter: the first row with a run of U
    let tv = -1;
    for (let y = 0; y < R2.length && tv < 0; y++) if (at(fx0 + 1, y) === 'U' && at(fx0 + 2, y) === 'U') tv = y;
    if (tv < 0) return null;
    const clerk = F2.npcs.find(n => n.folk === 'clerk');
    const kx = clerk ? clerk.x : fx0 + 20;
    const s0 = fx0 + 4,
      s1 = s0 + 2;
    const cells = {};
    const put = (id, x, y) => {
      if (floor(x, y) && !Object.values(cells).some(q => q[0] === x && q[1] === y)) cells[id] = [x, y];
    };
    put('cv', s1 + 1, tv + 1); // beside his stack, at the counter
    // the line for the window: the man with the little box next, then the dad and the boy
    put('jm', kx - 3, tv + 1);
    put('dd', kx - 5, tv + 2);
    put('by', kx - 6, tv + 2);
    // the table in the lobby (the room's own T): the girl on one side, her grandpa beside her, the card writer across
    let tx = -1,
      ty = -1;
    for (let y = tv + 1; y < R2.length && ty < 0; y++)
      for (let x = fx0; x < R2[y].length; x++)
        if (at(x, y) === 'T') {
          tx = x;
          ty = y;
          break;
        }
    if (ty > 0) {
      put('cw', tx - 1, ty);
      put('gl', tx + 1, ty);
      put('gp', tx + 1, ty + 1);
    }
    put('sp', s0 + 6, tv + 4);
    // the way in (the room's own 'e' in the front wall): the man with the rosary stands two steps to its right, at the window
    for (let y = R2.length - 1; y > tv && !cells.hw; y--)
      for (let x = fx0; x < (R2[y] || []).length; x++)
        if (at(x, y) === 'e') {
          put('hw', x + 2, y - 1);
          break;
        }
    return { F: F2, tv, stack: [s0, s1, tv], cells };
  }
  const cellOf = id => (RM && RM.cells[id]) || null;
  const onStack = (x, y) => RM && y === RM.stack[2] && x >= RM.stack[0] && x <= RM.stack[1];

  // the room's hook: people (with their hours) added once, when the room is first built; looks for the stack
  const H = ROOM_HOOK[PO];
  const baseLayout = H.layout,
    baseLook = H.look,
    baseLine = H.line;
  /* STAND-IN */
  H.line = 'The post office, built in 1916 and 1917. Brass boxes, a high ceiling, and the smell of paper. At the end of the counter, a stack of boxes goes up and up.';
  H.layout = function (F2, ...a) {
    const r = baseLayout ? baseLayout.call(this, F2, ...a) : undefined;
    try {
      for (const n of F2.npcs)
        if (n.folk === 'clerk' && !n.r21b) {
          n.r21b = 1;
          const base = n.talk;
          n.talk = () => clerkTalk(base);
        }
    } catch (e) {
      note(e);
    }
    return r;
  };
  function ensure(Fm) {
    if (!isPO(Fm)) return false;
    if (Fm.r21b && RM && RM.F === Fm) return true;
    try {
      const pl = plan(Fm, Fm.box);
      if (!pl) return false;
      RM = pl;
      if (!Fm.r21b) {
        Fm.r21b = 1;
        for (const id of PEOPLE) {
          const c = cellOf(id);
          if (!c) continue;
          Fm.npcs.push({ x: c[0], y: c[1], folk: 'r21b_' + id, name: P[id].name, when: () => here(id), talk: () => talk(id) });
        }
      }
      return true;
    } catch (e) {
      note(e);
      return false;
    }
  }
  H.look = function (F2, x, y, t, n) {
    try {
      if (ensure(F2) && onStack(x, y) && !n) return stackTalk(), true;
      if (ensure(F2) && t === 'O' && !n && y > RM.tv) return windowLook(), true;
    } catch (e) {
      note(e);
    }
    return baseLook ? baseLook.call(this, F2, x, y, t, n) : false;
  };

  function face(o, dir) {
    o.lookDir = dir;
    o.lookT = frame;
  }
  const dirTo = c => {
    const kx = G.inside ? G.inside.x : 0,
      ky = G.inside ? G.inside.y : 0;
    const dx = kx - c[0],
      dy = ky - c[1];
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  };
  const acts = l => /^(He|She|Then he|Then she|Before she) /.test(l);
  function talk(id) {
    const s = S(),
      p = P[id];
    if (id === 'cv') return cvTalk();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    const c = cellOf(id);
    if (c) face(p, dirTo(c));
    if (id === 'by' && n >= 2) s.found.den = 1;
    if (id === 'gl' && n >= 2) s.found.forest = 1;
    save();
    if (s.solved && p.solved) return sa(p.solved.map(l => [p.name, l]));
    const L = n === 1 ? p.first : n === 2 ? p.second : p.after;
    sa(L.map(l => (acts(l) ? l : [p.name, l])));
  }
  /* STAND-IN */
  function cvTalk() {
    const s = S(),
      p = P.cv;
    const n = (s.talks.cv = (s.talks.cv | 0) + 1);
    // the decoys are his own words, true ones
    if (n >= 1) s.decoy.love = 1;
    if (n >= 2) s.decoy.living = 1;
    save();
    const c = cellOf('cv');
    if (c) face(p, dirTo(c));
    const L = n === 1 ? p.first : n === 2 ? p.second : p.after;
    if (n >= 3 && !s.showed) return sa(L.map(l => [p.name, l]), () => qa('The carver with the boxes.', [{ t: 'Leave it', f: () => (DLG = null) }, { t: 'Ask to see the grouse', f: () => grouse() }]));
    sa(L.map(l => [p.name, l]));
  }
  // the truth from your own looking (folded in from the rival draft r21-story-a's blue snow, made the post office's own):
  // out the front window, the steps of 501 Clermont Street. Nobody tells you; you look.
  /* STAND-IN */
  function windowLook() {
    const s = S();
    const first = !s.saw;
    s.saw = 1;
    save();
    if (!open())
      return sa(['Out the front window, Clermont Street under the streetlights. The steps are trodden every which way from the day: big boots, little boots, the round dots of a cane, a dog. Not one print the same as the next.']);
    sa(
      first
        ? ['You look out the front window yourself.', 'Clermont Street. The post office steps, trodden every which way since nine: big boots, little boots, the round dots of a cane, a dog. Somebody stopped halfway up and turned around.', 'Not one print the same as the next.']
        : ['The steps out front. More prints since you last looked. Still not one the same.']
    );
  }
  /* STAND-IN */
  function grouse() {
    const s = S(),
      nm = P.cv.name;
    s.showed = 1;
    save();
    sa([
      'You ask to see the grouse.',
      'He looks at you a long moment. Then he takes it out of his coat: half a bird in pale wood, the head and the ruff done, the tail still a block.',
      [nm, 'Basswood. From up the county. They drum on a log in the spring, grouse. You feel it in your chest more than you hear it.'],
      'He turns it over in his hand. For a second he isn’t taping anything.',
      [nm, 'Huh. I forgot I liked this.'],
    ]);
  }
  /* STAND-IN */
  function clerkTalk(base) {
    ask(SI('Clerk: Next! Mailing something?'), [
      { t: 'Stamps', f: () => (base ? base() : sa([['Clerk', 'Stamps are at the window.']])) },
      {
        t: 'The man with all the boxes',
        f: () =>
          S().solved
            ? sa([['Clerk', 'The bear man? Mailed his last ones. Said he’s closed till spring. Left me half a bird to look at.']])
            : sa([['Clerk', 'Every day since before Thanksgiving. I weigh them, and he goes and gets more. I don’t remember the last time I saw him leave.'], 'The clerk looks down the counter at the stack, and frowns, as if counting it, and losing count.']),
      },
      {
        t: 'Your work, this time of year',
        f: () => sa([['Clerk', 'The line is the line. I can only do the one in front of me. Then the next one.'], ['Clerk', 'I still like the sound the scale makes. Don’t ask me why.']]),
      },
      { t: 'Thanks' },
    ]);
  }

  // ================================================================== THE STACK (in the room)
  const allUndone = () => FILE_IDS.every(k => S().undone[k]);
  function curFile() {
    const s = S();
    const left = FILE_IDS.filter(k => !s.undone[k]);
    if (!left.length) return 'him';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function stackTalk() {
    const s = S();
    if (s.solved) return afterStack();
    const first = !s.talks.stack;
    s.talks.stack = (s.talks.stack | 0) + 1;
    save();
    const L = first
      ? [
          'At the end of the counter there’s a stack of small boxes. It goes past the counter, past the sorting shelves, up to the ceiling, and it doesn’t stop at the ceiling.',
          'Every box is the same. On every one, the same little picture: a carved bear, sitting, smiling.',
          open() ? 'Nobody in line looks at it. They step around the end of it, the way you step around a coat rack.' : 'The window is closed. The lobby lights are low. The stack keeps growing anyway.',
        ]
      : allUndone()
        ? ['The stack. Every order on it has gone quiet, except one: him.']
        : ['The stack. A different order has come to the top. It always has, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Read the top order', f: () => lookInto() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The stack of boxes.', opts);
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
    sa([...p.look, ['SAME AGAIN', any(TX.loud.order)]], () => {
      const o = [];
      if (s.found[p.truth.key]) o.push({ t: p.truth.opt, f: () => answer(RUN.pic, 'truth') });
      if (s.decoy[p.decoy.key]) o.push({ t: p.decoy.opt, f: () => answer(RUN.pic, 'decoy') });
      if (s.undone[RUN.pic] !== 'fable') o.push({ t: FABLE.opt, f: () => answer(RUN.pic, 'fable') });
      o.push({ t: FAKE.opt, f: () => answer(RUN.pic, 'fake') });
      qa('Answer it. With what?', [{ t: 'Leave it', f: () => back() }].concat(shuffle(o)));
    });
  }
  function answer(k, how) {
    const s = S(),
      p = FILES[k];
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
  const roomMode = () => (typeof G !== 'undefined' && G && G.inside ? 'inside' : 'walk');
  function back() {
    RUN.st = 'off';
    RUN.flash = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    DLG = null;
    setMode(roomMode());
  }
  /* STAND-IN */
  function lookHim() {
    sa(['Now the stack holds only him: a carver of about sixty in a red wool coat, taping the same box he taped yesterday, half a grouse in his pocket.', ['SAME AGAIN', 'Same again. You’re good at this one. Why would you want anything else?']], () => {
      const o = [{ t: 'Leave it', f: () => back() }];
      if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
      else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
      qa('Him, at the stack.', o);
    });
  }
  // EXPLORE TOWN: the fight's own rule played in words. A wrong choice is a kind miss and you choose again; nothing fights,
  // nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    if (step === 0) {
      const k = any(LINE);
      return sa(['The stack shuffles. For a second, the front of it is somebody else in line. ' + SHORT[k]], () =>
        qa('Somebody in line.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Recommend', f: () => sa(['You recommend a bear. They didn’t ask. The stack waits.'], () => wordsRule(0)) },
            { t: 'Listen', f: () => sa([TX.listen[k]], () => wordsRule(1)) },
          ]),
        ])
      );
    }
    if (step === 1) {
      const k = any(ORDERS.concat(FILE_IDS));
      return sa(['Then an order slides down the counter. ' + SHORT[k]], () =>
        qa('An order.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Cite source', f: () => sa([FILE_IDS.includes(k) ? (knows(k) === 'truth' ? FILES[k].truth.ok[0] : knows(k) === 'fable' ? FABLE.ok[1] : 'You don’t have anything true for that one yet. ' + FILES[k].where) : TX.cite[k]], () => words(0)) },
            { t: 'Recommend', f: () => sa(['You recommend the bear. Now somebody else wants twelve. The stack waits.'], () => wordsRule(1)) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function words(step) {
    if (step < 2) {
      const same = step === 0;
      return sa([same ? 'Then only him again, his hands reaching for the tape.' : 'He says something about a bird, the way you’d mention the weather.', [P.cv.name, same ? BEATS[0] : BEATS[2]]], () =>
        qa(same ? 'His hands, making another.' : 'A bird.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Reflect', f: () => (same ? sa([S().saw ? TX.himSaw : TX.himReflect, [P.cv.name, BEATS[1]]], () => words(1)) : sa(['You say it back to him. He stops talking about the bird. The stack waits.'], () => words(1))) },
            { t: 'Question', f: () => (same ? sa(['You ask about the bear. He tells you its price. The stack waits.'], () => words(0)) : sa([TX.himQuestion, [P.cv.name, BEATS[3]], [P.cv.name, BEATS[4]]], () => integrate())) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function afterStack() {
    const s = S();
    sa(['The end of the counter. A roll of tape, a pen on its chain, and nothing stacked anywhere.'], () =>
      qa('The end of the counter.', [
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
        ? ['Clermont Street. ' + (dark() ? 'The streetlights are on, and the snow on the post office steps is just snow.' : 'The snow on the post office steps is just snow.'), 'You can go home too.']
        : how === 'lost'
          ? S().talks.hw
            ? ['You’re sitting on the bench by the brass boxes. Somebody has pushed a hand warmer into your mitten. It’s already warm. Nothing is lost.', 'The man at the window is back at his beads. The carver’s still at the counter. It can wait.']
            : ['You’re sitting on the bench by the brass boxes. Somebody has set your mittens beside you, warm from the radiator. Nothing is lost.', 'He’s still at the counter. It can wait.']
          : ['You step back from the end of the counter. The stack doesn’t follow. It doesn’t have to. It only grows for people who keep wanting more of it.', 'Somewhere behind the window, the scale makes its small sound.'];
    sa(L, () => {
      for (const f of listeners.hand)
        try {
          f({ how, place: 'the U.S. Post Office, 501 Clermont Street' });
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
    if (G) setMode(roomMode());
    else setMode('title');
  }

  // ================================================================== THE FIGHT (THE STORY only)
  const FOE = 'r21b_bear';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r21b;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  /* STAND-IN */
  const ORDERS = ['twelve', 'rush', 'stars'];
  const LINE = ['check', 'fruit', 'apps'];
  const SAME = ['same1', 'same2', 'same3'];
  const BIRD = ['bird1', 'bird2', 'bird3'];
  const BEATS = [
    '“Twenty-six years. I stopped counting at nine thousand. My hands know it better than I do.”',
    '“I used to carve what came to the feeder. No two the same. Nobody bought those. I didn’t care. I was happy, I think.”',
    '“There’s a grouse in my coat. Half a grouse. I take it out at night and look at it, and put it back.”',
    '“Bears sleep all winter. Huh. Even the bear.”',
    '“…Okay. These ones go out. Then I’m closed till spring.”',
  ];
  const TX = {
    rule1: 'Read what it holds out. AN ORDER: CITE SOURCE. SOMEBODY IN LINE: LISTEN. Recommending only sells more.',
    rule2: 'It has only him left. HIS HANDS, MAKING ANOTHER: REFLECT. TALKING ABOUT A BIRD: QUESTION.',
    line1: 'ORDER: CITE SOURCE · SOMEBODY IN LINE: LISTEN',
    line2: 'SAME AGAIN: REFLECT · A BIRD: QUESTION',
    to2: ['The stack runs out of orders. It has only him left.', 'A carver in a red wool coat, a tape gun, and half a grouse in his pocket.'],
    loud: {
      order: ['They love you for this. Only this.', 'Say no and they’ll forget you by spring.', 'One more. It’s what you’re good at.'],
      line: ['Sell them a bear. Everybody wants a bear.', 'Don’t just stand there. Recommend something.', 'A gift for under twenty? Bear.'],
      same: ['Same again. It’s easy. It’s safe.', 'Your hands know this one. Let them.'],
      bird: ['Birds don’t sell.', 'Who’d wait for a slow bird?'],
    },
    cite: {
      twelve: 'You ask where the first bear came from. A log off his woodpile, one winter, for nobody. It wasn’t an order then. The slip goes blank.',
      rush: 'You say where the twenty-third comes from: a calendar on the wall. Not from him. The order lets go of the tape.',
      stars: 'You ask who wrote the review. A stranger, kindly, about a bear. Not about him. The stars fall off the slip.',
    },
    listen: {
      check: 'You listen. She tells you about the walk over: past the courthouse, the cold in her nose, a dog on Superior that knows her. She looks lighter.',
      fruit: 'You listen. He tells you the year it got lost in the mail and came back in March, still perfect. He’s laughing by the end.',
      apps: 'You listen. Not dumb, it turns out. Just a lot. He puts the envelopes in the slot one at a time, and breathes out.',
    },
    question: ['You ask how many. More than yesterday. Your question comes out sounding like an order. The stack grows a box.', 'You ask what it wants. More. It always wants more. It sends another box down the counter.'],
    listenOrder: 'You listen to the order. It only says more.',
    reflectOrder: 'You say the order back. Now it’s louder, and in your voice.',
    citeLine: 'You ask her for a source. She only wanted to mail something. The stack likes that: everybody a customer.',
    reflectLine: 'You say back what they said, and wait. They wanted somebody to listen. The line doesn’t move.',
    rec: 'You recommend a bear. They buy one. Everybody does. The stack grows a box.',
    himReflect: 'You tell him what his hands are doing, plainly: another bear, the same as the last one.',
    // once a fight, if you looked out the front window yourself (folded in from r21-story-a: the truth is your own looking)
    himSaw: 'You tell him what you saw out the front window: the steps, trodden all day, not one print the same. He looks past the stack, at the window.',
    himQuestion: 'You ask him about the bird. Not about the bear.',
    m2wrong: {
      cite: 'You give him a source. He’s heard it. His hands keep going.',
      rec: 'You tell him to make more. He already is.',
      listen: 'You listen. The tape gun answers.',
      q: 'You ask about the bear. He tells you its price. The stack grows a box.',
      reflect: 'You say it back to him. He stops talking about the bird and reaches for the tape.',
    },
    grow: 'Nothing on the stack went quiet. Another box slides down the counter.',
  };
  /* STAND-IN */
  const SHORT = {
    sleep: 'AN ORDER: THE BEAR THAT NEVER SLEEPS. “Christmas doesn’t wait. Neither does the bear.”',
    want: 'AN ORDER: THE ONLY THING THEY WANT. “Nobody waits for anything slow.”',
    twelve: 'AN ORDER: “Twelve bears. Same as last year. Same as every year.”',
    rush: 'AN ORDER: “Need it by the twenty-third. I don’t care what it costs you.”',
    stars: 'AN ORDER: “Five stars! Make a bigger one! Make a hundred!”',
    check: 'SOMEBODY IN LINE: a woman with one envelope. “My rent. I still pay by check. I like the walk.”',
    fruit: 'SOMEBODY IN LINE: a man with a box tied in string. “Fruitcake. Nobody eats it. We just mail it back and forth. Since 1979.”',
    apps: 'SOMEBODY IN LINE: a teenager with six envelopes. “College applications. My hands are shaking. Is that dumb?”',
    same1: 'HIS HANDS, MAKING ANOTHER: he’s reached for the tape again without looking.',
    same2: 'HIS HANDS, MAKING ANOTHER: a bear he doesn’t remember starting.',
    same3: 'HIS HANDS, MAKING ANOTHER: “Just this one. Then I’ll stop.”',
    bird1: 'HIM, ABOUT A BIRD: “Grouse drum on a log in the spring. You feel it more than hear it.”',
    bird2: 'HIM, ABOUT A BIRD: “Chickadee at the window this morning. Fat as a mitten.”',
    bird3: 'HIM, ABOUT A BIRD: “Carve a bird from life, it never comes out the same twice. That’s the good part.”',
  };
  const kindOf = k => (FILE_IDS.includes(k) || ORDERS.includes(k) ? 'order' : LINE.includes(k) ? 'line' : SAME.includes(k) ? 'same' : 'bird');
  const WANT = { order: 'cite', line: 'listen', same: 'reflect', bird: 'q' };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r21b_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r21b_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back from the end of the counter.' };
  for (const n of ['QUESTION', 'LISTEN', 'REFLECT', 'CITE SOURCE', 'RECOMMEND']) mkSkill(n);
  const ROWS = [
    ['QUESTION', 'q'],
    ['LISTEN', 'listen'],
    ['REFLECT', 'reflect'],
    ['CITE SOURCE', 'cite'],
    ['RECOMMEND', 'rec'],
  ];
  /* STAND-IN */
  FOES[FOE] = {
    name: 'SAME AGAIN',
    arch: 'THE BESTSELLER',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r21b',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r21b_p1', 'r21b_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['SAME AGAIN: a stack of identical boxes up to the ceiling, and on top, a carved bear, smiling. Everybody wants one.'],
    rule: { tell: TX.rule1 },
    named: 'A tower of small boxes, all the same, and a little carved bear on top with a price tag on a red string.',
    listen: 'Under the hum of the lobby, very faint: tape tearing off a roll, over and over, and someone saying “same as last year.”',
    freed: 'The stack lets go of him.',
    r21b: 1,
  };
  Object.assign(FSKILLS, {
    r21b_p1: { name: 'BACK BY POPULAR DEMAND', line: 'The bear on top turns its smile on you. Everybody wants one. Do you?', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r21b_p2: { name: 'SOLD OUT AGAIN', line: 'Every box in the stack says SOLD at once, and the lobby feels very far from your hands.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
  });

  function fight() {
    RUN.st = 'fight';
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length);
      FOES[FOE].lv = Math.max(1, Math.min(60, Math.round(avg)));
      // a made-up answer or a true decoy at the stack costs a little here (at most three times)
      FOES[FOE].m.hp = 1.15 * (1 + 0.05 * Math.min(3, (RUN.sim ? RUN.simMade : S().made) | 0));
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [FOE], bg: 'r21b', boss: 1, noEscape: 1, r21b: 1 },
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
    BT.r21 = { m: 1, net: 1, beat: 0, last: '', pic: null, kind: 0 };
    newPic();
  }
  const R1 = () => BT.r21;
  function knows(k) {
    const f = FILES[k],
      got = RUN.sim ? RUN.simFound || {} : S().found;
    if (got[f.truth.key]) return 'truth';
    return !RUN.sim && S().undone[k] === 'fable' ? 'fable' : null;
  }
  function newPic() {
    const r = R1();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.55 ? (Math.random() < 0.6 ? any(FILE_IDS) : any(ORDERS)) : any(LINE);
      while (k === r.last);
    } else {
      do k = r.beat === 0 ? any(SAME) : Math.random() < 0.5 ? any(SAME) : any(BIRD);
      while (k === r.last);
    }
    r.last = k;
    r.pic = k;
  }
  // the plain box shows its caption once, in its own small line, so its text drops the caption prefix (judges, round 21)
  function plainOf(k, cap) {
    let t = String(SHORT[k] || '').replace(/^[A-Z][A-Z ,’']*:\s*/, '');
    if (cap && t.indexOf(cap) === 0) t = t.slice(cap.length).replace(/^[.:]\s*/, '');
    return t ? t[0].toUpperCase() + t.slice(1) : t;
  }
  function board() {
    const r = R1(),
      k = r.pic,
      kd = kindOf(k);
    const cap = FILE_IDS.includes(k) ? FILES[k].cap : kd === 'order' ? 'AN ORDER' : kd === 'line' ? 'SOMEBODY IN LINE' : kd === 'same' ? 'HIS HANDS, MAKING ANOTHER' : 'HIM, ABOUT A BIRD';
    return { m: r.m, k, kd, cap, plain: plainOf(k, cap), loud: any(TX.loud[kd]) };
  }
  const wantOf = b => WANT[b.kd];
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0_ = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r21b_leave', r21: 'leave' }].concat(shuffle(ROWS.map(([n, k]) => ({ t: n, sk: SK[n], r21: k }))));
        // never on LEAVE: the cursor always opens on RECOMMEND, which is never the right answer in either movement, so its
        // place gives nothing away (and mashing A keeps recommending the bear, which only sells more)
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r21 === 'rec'));
        BT.menu.r21 = B0_;
        BT.menu.r21t = 0;
        BT.menu.r21open = frame;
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
      if (m.sk === SKILLS.r21b_leave) {
        BT.r21leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r21 = { kind: e.r21, b: m.r21 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r21open != null && frame - m.r21open < 6 && pressed.a) return;
    return next();
  });
  // in this fight every pop is a word, never a number
  extend('pop', function (next, u, text, col, big) {
    try {
      if (inMine() && /^[+-]?\d+$/.test(String(text))) text = u && u.side === 'p' ? (col === '#7ae87a' ? 'RESTED' : 'TIRED') : 'SOLD';
    } catch (e) {}
    return next(u, text, col, big);
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'HIS OWN', '#fff8d0', true); // words, never a number
    u.flash = 8;
    u.shake = 10;
    return n;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r21grow = (u.r21grow || 0) + 1;
    pop(u, 'SOLD', '#f0b070');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R1(),
      tag = a.r21 || {},
      b = tag.b || board(),
      P_ = unit();
    if (!P_) return next(a);
    const before = P_.hp,
      m1 = r.m,
      beat0 = r.beat;
    const duo = livingParty().length >= 2;
    const piece = b.m === 1 ? P_.st.hpMax / 6 : (P_.st.hpMax * 0.3) / (BEATS.length + 0.2);
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), P_, '#e8a040');
    const kind = tag.kind,
      want = wantOf(b);
    let line = '';
    if (kind === 'rec') {
      // RECOMMEND only sells more: everybody wants a bear
      hurtMe(0.12);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = TX.rec;
    } else if (kind === want) {
      if (b.kd === 'order' && FILE_IDS.includes(b.k)) {
        const kn = knows(b.k);
        if (kn === 'truth') {
          dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = FILES[b.k].truth.ok.join(' ');
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = 'You tell it the one about the goose and the golden eggs. It slows a little.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never went and got this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t have anything true for this one yet. ' + FILES[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'order') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.cite[b.k];
        r.net = (r.net | 0) + 1;
      } else if (b.kd === 'line') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.listen[b.k];
        r.net = (r.net | 0) + 1;
      } else {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        const saw = b.kd === 'same' && S().saw && !r.saw;
        if (saw) r.saw = 1;
        line = (b.kd === 'same' ? (saw ? TX.himSaw : TX.himReflect) : TX.himQuestion) + ' ' + BEATS[Math.min(r.beat, BEATS.length - 1)];
        r.beat++;
        r.net = (r.net | 0) + 1;
      }
    } else {
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.25 : 0.9));
      r.net = (r.net | 0) - 1;
      if (b.m === 2) line = TX.m2wrong[kind] || TX.m2wrong.q;
      else if (kind === 'q') line = any(TX.question);
      else if (b.kd === 'order') line = kind === 'listen' ? TX.listenOrder : TX.reflectOrder;
      else line = kind === 'cite' ? TX.citeLine : TX.reflectLine;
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
    const r = R1(),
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
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The stack lets go of him.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said what he has to say
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r21b) return next(u);
    const r = R1();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r21grow = (u.r21grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r21grow || 0);
    const sid = u.turn % 3 === 0 ? 'r21b_p2' : 'r21b_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r21brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r21b && B.phase === 'r21brk') {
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
    if (B && B.F && B.F.r21b && B.r21leave) return leaveFight();
    if (B && B.F && B.F.r21b && B.menu) B.menu.r21t = (B.menu.r21t || 0) + 1;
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
  const SLIP = 'A customs slip on the floor where the stack stood, no name on it. On the back, in pencil, in a tall slanting hand: “Fine. Let the bear sleep. Somebody still has to want something by Christmas.”';
  const SLIP_L = ['A customs slip on the floor where the stack stood. No name on it.', 'On the back, in pencil, in a tall slanting hand: “Fine. Let the bear sleep. Somebody still has to want something by Christmas.”'];
  const ENDING = [
    'He sets the tape gun down.',
    'The top box comes off the stack, and the one under it, and they are only boxes: thirty-one of them, every one with a name on it, every one going somewhere real.',
    'He counts them twice. Thirty-one is a number you can mail.',
    'The clerk weighs every one, and the scale makes its small sound thirty-one times.',
    'Then he takes something out of his coat and sets it on the counter: half a bird in pale wood. A ruffed grouse, the tail still a block.',
    '“That’s a grouse,” the clerk says. “Half,” he says. “Keep it till I finish it.”',
    'At the table he borrows the pen on its chain and writes on the first page of his order book, in big letters: BEARS ARE ASLEEP TILL SPRING.',
    '“Bears are asleep,” he tells the boy in line, on his way past. The boy nods, like that’s obvious.',
    'The line moves. “Next,” the clerk says, and it’s you, and you have nothing to mail. “That’s allowed,” the clerk says.',
  ];
  function integrate() {
    RUN.st = 'after';
    RUN.t = 0;
    setMode(MODE);
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    const E = ENDING.slice();
    // you asked to see the grouse, so he has already had it out once today: he hands it to you to set down
    // you looked out the window yourself, so he does too, on his way out (an act; nobody says what it means)
    if (S().saw) E.splice(8, 0, 'At the door he stops on the top step and looks down at it a while, at all the prints going every which way. Then he adds his own.');
    if (S().showed) E[4] = 'Then he takes the grouse out of his coat again and hands it to you. “You asked,” he says. You set it on the counter: half a bird in pale wood, the tail still a block.';
    sa(E, () => {
      const s = S();
      s.solved = 1;
      save();
      qa('The end of the counter.', [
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
  function paint(W, H_, fn) {
    const px = new Array(W * H_).fill(null);
    const put = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && y >= 0 && x < W && y < H_) px[y * W + x] = c;
    };
    const fill = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c);
    };
    fn({ put, fill });
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H_ ? null : px[y * W + x]);
    const out_ = px.slice();
    for (let y = 0; y < H_; y++)
      for (let x = 0; x < W; x++) {
        if (px[y * W + x]) continue;
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) out_[y * W + x] = K;
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H_;
    const g = c.getContext('2d'),
      im = g.createImageData(W, H_);
    for (let i = 0; i < W * H_; i++) {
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
  const BOX = ['#8a6438', '#b08850', '#d0ac70'], // kraft boxes, every one the same
    BASS = ['#a88a5a', '#c8a878', '#e8d0a0'], // basswood
    STAMP = '#4a2e1a',
    TAG = ['#8a2a22', '#c84a3a', '#f4f2ea'],
    WOOD = ['#4a2e1a', '#6a4428', '#8a5a34'],
    BRASS = ['#8a6a20', '#c8a040', '#f0d880'],
    BLUE = ['#1e3a6a', '#2a4a8a', '#4a6aaa'],
    SKIN = ['#b08060', '#e2b48e', '#f0caa4'],
    RED = ['#7a2a1e', '#a83a2a', '#c85a44'];
  // one kraft box with the bear stamp on it (in room or still coordinates)
  function boxAt(fill, x, y, w, h, tone) {
    fill(x, y, w, h, BOX[1 + (tone ? 0 : 0)]);
    fill(x, y, w, 1, BOX[2]);
    fill(x + w - 1, y, 1, h, BOX[0]);
    fill(x, y + h - 1, w, 1, BOX[0]);
    // the stamp: a little sitting bear, the same on every one
    const sx = x + Math.floor(w / 2) - 2,
      sy = y + Math.floor(h / 2) - 2;
    fill(sx, sy + 1, 4, 3, STAMP);
    fill(sx, sy, 1, 1, STAMP);
    fill(sx + 3, sy, 1, 1, STAMP);
  }
  // the bestseller, 60 x 76: a tower of identical boxes, and on top a carved bear sitting and smiling with a price tag;
  // ph sets which box is just arriving (it is always growing)
  function paintBear(ph, dim) {
    return paint(60, 76, ({ fill, put }) => {
      const B = dim ? ['#8a7a66', '#a89880', '#c8b8a0'] : BASS;
      // the boxes: five rows, offset like a real careless stack
      for (let r = 0; r < 5; r++) {
        const y = 66 - r * 9,
          off = r % 2 ? 3 : 0;
        for (let i = 0; i < 3 - (r > 2 ? 1 : 0); i++) boxAt(fill, 6 + off + i * 16 + (r > 2 ? 8 : 0), y, 15, 8);
      }
      // one more box, arriving (dim: none)
      if (!dim) boxAt(fill, 2 + (ph % 3) * 2, 20 + (ph % 2), 12, 7);
      // the bear on top, sitting: body, head, round ears, a muzzle, a smile
      fill(20, 18, 20, 13, B[1]);
      fill(20, 18, 3, 13, B[2]);
      fill(37, 18, 3, 13, B[0]);
      fill(18, 27, 6, 4, B[1]); // feet
      fill(36, 27, 6, 4, B[1]);
      fill(22, 4, 16, 14, B[1]); // head
      fill(22, 4, 16, 2, B[2]);
      fill(21, 1, 5, 5, B[1]); // ears
      fill(34, 1, 5, 5, B[1]);
      fill(22, 2, 3, 3, B[0]);
      fill(35, 2, 3, 3, B[0]);
      fill(27, 10, 6, 5, B[2]); // muzzle
      fill(29, 10, 2, 2, K); // nose
      put(26, 8, K); // eyes
      put(33, 8, K);
      if (!dim) {
        put(27, 14, K); // the smile
        fill(28, 15, 4, 1, K);
        put(32, 14, K);
      } else fill(28, 14, 4, 1, K); // resting
      // the price tag on its red string
      if (!dim) {
        for (let i = 0; i < 6; i++) put(39 + i, 20 + (i >> 1), TAG[1]);
        fill(44, 22, 9, 6, TAG[2]);
        fill(44, 22, 2, 6, TAG[1]);
        fill(47, 24, 4, 1, '#8a8478');
      }
    });
  }
  // him, 26 x 42: about sixty, short grey beard, a red wool coat, a green knit cap; 'tape' head down over a box; 'look' up
  function paintHim(pose) {
    return paint(26, 42, ({ fill, put }) => {
      fill(9, 31, 3, 9, '#4a4a3a'); // work pants
      fill(14, 31, 3, 9, '#4a4a3a');
      fill(8, 39, 5, 2, '#3a2a20');
      fill(13, 39, 5, 2, '#3a2a20');
      fill(7, 15, 12, 17, RED[1]); // the wool coat, with its check
      fill(7, 15, 2, 17, RED[2]);
      fill(17, 15, 2, 17, RED[0]);
      for (let y = 17; y < 31; y += 4) fill(7, y, 12, 1, RED[0]);
      for (let x = 9; x < 18; x += 4) fill(x, 15, 1, 17, RED[0]);
      fill(5, 17, 2, 10, RED[1]); // arms
      fill(19, 17, 2, 10, RED[1]);
      const hy = pose === 'tape' ? 6 : 5;
      fill(9, hy, 8, 8, SKIN[1]);
      fill(9, hy + 5, 8, 3, '#a8a49c'); // short grey beard
      fill(8, hy - 3, 10, 4, '#3a5a3a'); // green knit cap
      fill(8, hy - 1, 10, 1, '#2a4a2a');
      if (pose === 'tape') {
        fill(10, hy + 3, 2, 1, K);
        fill(14, hy + 3, 2, 1, K);
      } else {
        put(11, hy + 2, K);
        put(14, hy + 2, K);
      }
      // the box in his hands
      fill(6, 24, 14, 7, BOX[1]);
      fill(6, 24, 14, 1, BOX[2]);
      fill(12, 24, 2, 7, '#c8c4b4'); // tape
      fill(5, 26, 2, 3, SKIN[1]);
      fill(19, 26, 2, 3, SKIN[1]);
      // a little sawdust on his cuffs
      put(5, 25, BASS[2]);
      put(20, 25, BASS[2]);
    });
  }
  // half a grouse in pale wood, 30 x 18: head and ruff carved, the tail a plain block
  function paintGrouse() {
    return paint(30, 18, ({ fill, put }) => {
      fill(1, 7, 8, 6, BASS[1]); // the uncarved tail, still a square block
      fill(1, 7, 8, 1, BASS[2]);
      fill(1, 12, 8, 1, BASS[0]);
      fill(8, 7, 13, 7, BASS[1]); // the body, round
      fill(9, 6, 11, 1, BASS[1]);
      fill(10, 14, 9, 1, BASS[1]);
      fill(9, 6, 11, 1, BASS[2]);
      for (let x = 10; x < 20; x += 3) fill(x, 9, 2, 1, BASS[0]); // feather cuts on the wing
      for (let x = 11; x < 19; x += 3) fill(x, 11, 2, 1, BASS[0]);
      fill(19, 4, 4, 5, BASS[0]); // the dark ruff at the neck
      fill(20, 1, 5, 5, BASS[1]); // the head, small
      fill(21, 0, 2, 1, BASS[1]); // the little crest
      put(23, 2, K); // eye
      fill(25, 3, 2, 1, BASS[0]); // beak
      fill(9, 15, 12, 3, WOOD[1]); // the base he carved it on
    });
  }
  const ART = { bear: [], dim: null };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    for (let ph = 0; ph < 6; ph++) ART.bear.push(reg(ph === 0 ? FOE : null, paintBear(ph, 0)));
    ART.dim = reg(null, paintBear(0, 1));
    ART.tape = reg(null, paintHim('tape'));
    ART.look = reg(null, paintHim('look'));
    ART.grouse = reg(null, paintGrouse());
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };

  // the backdrop: the lobby, looking at the counter (flat bands, inked edges, whole pixels)
  function paintLobby(c, w, h, hz) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    // the high ceiling and its moulding
    r(0, 0, w, 14, '#e8e6de');
    r(0, 14, w, 3, '#c8c4b4');
    r(0, 17, w, 1, K);
    // the back wall; two tall arched windows (Classical Revival), dark after 4:30
    r(0, 18, w, hz - 18, '#e8e6de');
    r(0, hz - 26, w, 2, BLUE[1]);
    const glass = dark() ? '#283050' : '#a8c0d8';
    for (const x of [Math.round(w * 0.18), Math.round(w * 0.72)]) {
      r(x - 1, 31, 38, 52, K);
      r(x, 32, 36, 50, glass);
      // a stepped arch, whole pixels
      for (let i = 0; i < 6; i++) {
        r(x, 32 + i, 8 - i, 1, '#e8e6de');
        r(x + 28 + i, 32 + i, 8 - i, 1, '#e8e6de');
      }
      r(x + 17, 38, 1, 44, K);
      r(x, 58, 36, 1, K);
    }
    // the brass boxes on the left wall
    r(0, 30, 44, hz - 40, '#9a8a5a');
    for (let y = 32; y < hz - 14; y += 8) for (let x = 2; x < 42; x += 8) r(x, y, 7, 7, '#c8b880');
    r(44, 30, 1, hz - 40, K);
    // the counter, with its brass grilles
    r(0, hz - 24, w, 24, WOOD[1]);
    r(0, hz - 24, w, 3, WOOD[2]);
    r(0, hz - 24, w, 1, K);
    for (let x = 60; x < w - 40; x += 64) {
      r(x - 1, hz - 58, 42, 34, K);
      r(x, hz - 57, 40, 33, '#d8d4c8');
      for (let i = 4; i < 40; i += 5) r(x + i, hz - 57, 1, 33, BRASS[1]);
    }
    // terrazzo floor
    r(0, hz, w, h - hz, '#cfcac0');
    for (let y = hz + 4; y < h; y += 9) for (let x = (y * 7) % 13; x < w; x += 13) r(x, y, 2, 1, '#bdb7aa');
    r(0, hz, w, 1, K);
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz) {
    const key = kind + w + 'x' + h + (dark() ? 'n' : 'd');
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      paintLobby(c, w, h, hz);
      BG[key] = c;
    }
    return BG[key];
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r21b') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 120), 0, 0);
  });

  // ---------- the battlefield: the stack, him beside it, what it holds out ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE) {
        const im = ART.bear[(BT.t >> 4) % ART.bear.length];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r21b) return r;
    return [250, 160];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r21 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r21) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r21,
      k = r.m + '|' + r.pic + '|' + r.beat;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // what it holds out, drawn small: an order slip, an envelope held out, his hands on a box, or a bird
  function heldThumb(x, y, w, h, kd) {
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, '#3a3028');
    if (kd === 'order') {
      R(x + 10, y + 4, w - 20, h - 8, '#f4f2ea');
      R(x + 10, y + 4, w - 20, 3, TAG[1]);
      for (let i = 0; i < 3; i++) R(x + 13, y + 11 + i * 4, w - 26, 1, '#8a8478');
    } else if (kd === 'line') {
      R(x + 9, y + 8, w - 18, h - 14, '#f4f2ea'); // an envelope
      for (let i = 0; i < (w - 18) / 2; i++) R(x + 9 + i, y + 8 + Math.floor(i / 2), 1, 1, '#8a8478');
      for (let i = 0; i < (w - 18) / 2; i++) R(x + w - 10 - i, y + 8 + Math.floor(i / 2), 1, 1, '#8a8478');
    } else if (kd === 'same') {
      R(x + 10, y + 10, w - 20, h - 14, BOX[1]);
      R(x + Math.round(w / 2) - 1, y + 10, 2, h - 14, '#c8c4b4');
      R(x + 6, y + 14, 5, 5, SKIN[1]);
      R(x + w - 11, y + 14, 5, 5, SKIN[1]);
    } else {
      blit(ART.grouse, x + Math.round(w / 2) - 15, y + 4);
    }
  }
  function drawBoard() {
    const r = BT.r21,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r21hit = []);
    if (!BT.msg) {
      const rl = r.m === 1 ? TX.line1 : TX.line2;
      ctx.font = SMALL;
      const rw = Math.ceil(ctx.measureText(rl).width) + 10;
      R(3, 3, rw, 12, K);
      R(4, 4, rw - 2, 10, '#2a1e14');
      txt(rl, 8, 6, '#f0e0c0', 'left', SMALL);
    }
    const P_ = unit();
    const fx = P_ ? foePos(P_)[0] : 250;
    blit(r.m === 2 && r.beat > 0 ? ART.look : ART.tape, fx + 66, 160 - 84);
    if (b) {
      if (!BT.msg) {
        if (b.kd === 'bird') {
          R(Math.min(SW - 54, fx + 70) - 1, 45, 46, 32, K);
          R(Math.min(SW - 54, fx + 70), 46, 44, 30, '#3a3028');
          blit(ART.grouse, Math.min(SW - 54, fx + 70) - 8, 44);
        } else heldThumb(Math.min(SW - 54, fx + 70), 46, 44, 30, b.kd);
      }
      hits.push({ x: fx - 60, y: 8, w: 150, h: 124, kind: wantOf(b) });
    }
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r21t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, '#5a3a1e');
    R(bx + 1, by + bh - 2, bw - 2, 1, BOX[2]);
    txt('SAME AGAIN', bx + 4, by + 3, BOX[2], 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'rec' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = b.cap;
    const wc = b.kd === 'order' || b.kd === 'same' ? '#f0c890' : '#c8e0f0';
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
      // the plain box stops short of him (he stands at fx + 66), so he is seen whole, boots and all
      const px0 = 4,
        pw = Math.min(SW - 8, fx + 62) - px0,
        L2 = wrap(b.plain, pw - 12, FONT).slice(0, 4),
        ph = 14 + L2.length * 11,
        py = FH - (pcfg().order ? 17 : 3) - ph;
      R(px0, py, pw, ph, '#0c0c10');
      txt(who, px0 + 6, py + 3, wc, 'left', SMALL);
      L2.forEach((l, k) => txt(l, px0 + 6, py + 12 + k * 11, '#f0f0f0', 'left', FONT));
      hits.unshift({ x: px0, y: py, w: pw, h: ph, kind: want });
    }
  }
  // taps: the plain box and the held thing pick what they ask for; the loud voice picks what it pushes (RECOMMEND)
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r21 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r21hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r21 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: an order up close, the ending, the bench, the street ----------
  function drawBench(cx, ending) {
    const ty = SH - 80; // just above the dialogue box
    R(cx - 121, ty - 1, 242, 12, K);
    R(cx - 120, ty, 240, 10, WOOD[1]);
    R(cx - 120, ty, 240, 2, WOOD[2]);
    R(cx - 110, ty + 11, 6, SH - ty - 11, K);
    R(cx + 104, ty + 11, 6, SH - ty - 11, K);
    if (ending === 'lost') {
      // your mittens, warm from the radiator
      for (const mx of [cx - 70, cx - 54]) {
        R(mx - 1, ty - 13, 14, 14, K);
        R(mx, ty - 12, 12, 12, '#c84a3a');
        R(mx, ty - 4, 12, 3, '#f4f2ea');
        R(mx + 9, ty - 15, 4, 5, '#c84a3a');
      }
    }
  }
  function drawScene() {
    const hz = Math.round(SH * 0.56);
    ctx.drawImage(bgCanvas('scene', SW, SH, hz), 0, 0);
    const cx = Math.round(SW / 2),
      top = hz - 112;
    if (RUN.st === 'look') {
      blit(RUN.flash === 'truth' ? ART.dim : ART.bear[(RUN.t >> 4) % ART.bear.length], cx - 60, top);
      if (RUN.pic === 'him' || !S().solved) blit(ART.tape, cx + 66, top + 70);
      // the order it holds out, with its heading
      const k = RUN.flash === 'truth' ? null : RUN.pic;
      if (k) {
        const tx = Math.min(SW - 130, cx + 70),
          w = 120;
        R(tx - 1, 9, w + 2, 46, K);
        R(tx, 10, w, 44, '#f4f2ea');
        R(tx, 10, w, 4, TAG[1]);
        for (let i = 0; i < 3; i++) R(tx + 8, 34 + i * 6, w - 16, 1, '#8a8478');
        txt(k === 'him' ? 'HIM' : (FILES[k] && FILES[k].cap) || '', tx + 6, 18, '#1a1410', 'left', SMALL);
      }
    } else if (RUN.st === 'after') {
      const i = DLG && DLG.lines && DLG.lines[0] && /^He sets the tape/.test(DLG.lines[0][1]) ? DLG.i : 99;
      if (i < 3) blit(i < 1 ? ART.bear[0] : ART.dim, cx - 60, top);
      if (i >= 4) blit(ART.grouse, cx - 30, top + 120);
      if (i < 7) blit(ART.look, cx + 66, top + 70);
    } else if (RUN.st === 'street' && RUN.ending !== 'won') {
      // lost, or left: still in the lobby. The stack at the counter with him at it; near you, the bench by the brass
      // boxes, and (after a loss) your mittens set beside you
      blit(ART.bear[0], cx - 60, top);
      blit(ART.tape, cx + 66, top + 70);
      drawBench(cx, RUN.ending);
    } else if (RUN.st === 'street') {
      R(0, 0, SW, SH, dark() ? '#1c2440' : '#a8bcd6');
      R(0, hz, SW, SH - hz, '#e8ecf2');
      R(0, hz, SW, 1, K);
      // the post office front, plain: pale stone, three arched windows lit inside, steps up to the door
      R(40, hz - 80, SW - 80, 80, K);
      R(41, hz - 79, SW - 82, 79, '#c4b088');
      R(41, hz - 79, SW - 82, 4, '#d8c8a0');
      for (let x = 66; x < SW - 90; x += 70) {
        if (Math.abs(x + 14 - cx) < 30) continue;
        R(x - 1, hz - 62, 30, 38, K);
        R(x, hz - 61, 28, 37, RUN.ending === 'won' ? '#f0d890' : '#c8c0a0');
        for (let i = 0; i < 4; i++) {
          R(x, hz - 61 + i, 4 - i, 1, '#c4b088');
          R(x + 24 + i, hz - 61 + i, 4 - i, 1, '#c4b088');
        }
      }
      R(cx - 15, hz - 48, 30, 40, K);
      R(cx - 14, hz - 47, 28, 39, '#5a3a22');
      R(cx, hz - 47, 1, 39, K);
      for (let i = 0; i < 3; i++) R(cx - 30 - i * 6, hz - 8 + i * 3, 60 + i * 12, 3, i % 2 ? '#e8ecf2' : '#d8d4c8');
    } else blit(ART.dim, cx - 60, top);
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
        drawScene();
      } catch (e) {
        note(e);
        R(0, 0, SW, SH, '#0c0a14');
      }
      if (DLG) dlgDraw();
    },
  };

  // ================================================================== THE STACK IN THE ROOM (drawn over the counter)
  extend('roomProp', function (next, Fm, t, x, y) {
    const r = next(Fm, t, x, y);
    try {
      if (t === 'U' && ensure(Fm) && onStack(x, y) && x === RM.stack[1] && !S().solved) {
        // the right-hand tile is drawn last, and draws the whole stack, 72 px wide, up past the sorting shelves
        const X = RM.stack[0] * 24,
          Y = y * 24;
        // it goes up past the top of the room: it doesn't stop at the ceiling
        const rows = 19;
        for (let rr = 0; rr < rows; rr++) {
          const yy = Y + 4 - rr * 13,
            off = rr % 2 ? 4 : 0,
            n = 3;
          for (let i = 0; i < n; i++) {
            const bx = X + 3 + off + i * 21;
            qp(K, bx - 1, yy - 1, 22, 14);
            qp(BOX[2], bx, yy, 20, 12);
            qp('#e8c890', bx, yy, 20, 1);
            qp(BOX[1], bx + 19, yy, 1, 12);
            qp(BOX[1], bx, yy + 11, 20, 1);
            // the same red ribbon on every one, and the same little bear
            qp(TAG[1], bx + 4, yy, 2, 12);
            qp(TAG[1], bx, yy + 3, 20, 1);
            qp(STAMP, bx + 10, yy + 6, 4, 3);
            qp(STAMP, bx + 10, yy + 5, 1, 1);
            qp(STAMP, bx + 13, yy + 5, 1, 1);
          }
        }
        // a little carved bear on top, smiling
        const tyy = Y + 4 - rows * 13 - 4;
        qp(K, X + 27, tyy - 13, 18, 18);
        qp(BASS[1], X + 28, tyy - 12, 16, 16);
        qp(BASS[1], X + 27, tyy - 16, 5, 5);
        qp(BASS[1], X + 40, tyy - 16, 5, 5);
        qp(BASS[2], X + 32, tyy - 6, 8, 5);
        qp(K, X + 35, tyy - 6, 2, 2);
        qp(K, X + 31, tyy - 9, 1, 1);
        qp(K, X + 40, tyy - 9, 1, 1);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  // the cells and people are set up the first time the finished room is shown or looked at
  extendMethod(MODES.inside, 'draw', function (next) {
    try {
      const fl = typeof G !== 'undefined' && G && G.inside && FIG_FLOORS[G.inside.f];
      if (fl && fl.room) ensure(fl.room);
    } catch (e) {
      note(e);
    }
    return next.call(this);
  });
  // ================================================================== THE WAY IN (judges, round 21: the stack in view on entering)
  // The door is twenty rows below the counter, so on coming in the view rises to the end of the counter while the entry
  // line is up, and settles back on you once it's read (or the moment you move); the room is wider than the screen, so it
  // swings left to the stack's end too. Only the picture moves: G.inside, the save
  // and every cell stay exactly as they are. Not after the solve, and not in a save that was already standing near it.
  const PAN = { last: -9, t0: 0, rel: -1, on: 0 };
  let hideKid = 0;
  function panTo(Fm, kx, ky) {
    if (!RM || RM.F !== Fm || RUN.on || RUN.st !== 'off' || S().solved) return null;
    if (frame - PAN.last > 6) {
      // a fresh entry (the room wasn't being drawn a moment ago)
      PAN.t0 = frame;
      PAN.rel = -1;
      PAN.on = ky - RM.tv > 6 ? 1 : 0;
      PAN.at = G.inside.x + ',' + G.inside.y;
    }
    PAN.last = frame;
    if (!PAN.on) return null;
    // (P in this file is the people; whether you've moved is read from your cell, not the game's step timer)
    // the view centres on the carver's end of the counter (the room is wider than the screen: the stack is at its left end)
    const tx = RM.stack[1] + 1,
      target = RM.tv + 1.5,
      el = frame - PAN.t0,
      still = PAN.at === G.inside.x + ',' + G.inside.y && ky % 1 === 0;
    if (PAN.rel < 0) {
      if ((DLG || el < 50) && el < 900 && still) return [tx, target];
      PAN.rel = frame;
    }
    const u = Math.min(1, (frame - PAN.rel) / 40);
    if (u >= 1 || !still) {
      PAN.on = 0;
      return null;
    }
    const e = u * u * (3 - 2 * u);
    return [tx + (kx - tx) * e, target + (ky - target) * e];
  }
  extend('roomPaint', function (next, Fm, ox, oy, kx, ky) {
    let cy = null;
    try {
      if (isPO(Fm) && ensure(Fm)) cy = panTo(Fm, kx, ky);
    } catch (e) {
      note(e);
      cy = null;
    }
    if (cy == null) return next(Fm, ox, oy, kx, ky);
    hideKid = 1;
    try {
      next(Fm, ox, oy, cy[0], cy[1]);
    } finally {
      hideKid = 0;
    }
    drawKid(G.kid, Math.round(QX + kx * IT), Math.round(QY + ky * IT), G.dir, kx % 1 !== 0 || ky % 1 !== 0, IT);
  });
  extend('drawKid', function (next, ...a) {
    if (hideKid) return;
    return next(...a);
  });
  // the people: the game's own look generator (SPR), looks made here; each faces where they are looking
  const LOOKS = {};
  function myFolk(next, who, cx, by, t, dir, moving) {
    if (typeof who === 'string' && who.slice(0, 5) === 'r21b_' && P[who.slice(5)]) {
      try {
        const id = who.slice(5),
          p = P[id];
        const L = LOOKS[id] || (LOOKS[id] = SPR.norm(Object.assign({}, p.look)));
        const d = p.lookT != null && frame - p.lookT < 240 ? p.lookDir : p.dir;
        ctx.fillStyle = 'rgba(0,0,0,.22)';
        ctx.beginPath();
        ctx.ellipse(cx, by - 1, L.age === 'kid' ? 6 : 8, 2.5, 0, 0, 6.29);
        ctx.fill();
        SPR.draw(L, 'i', cx, by, d || 'down', SPR.idleFrame(t, SPR.strHash(who) & 63));
      } catch (e) {
        note(e);
      }
      return;
    }
    return next(who, cx, by, t, dir, moving);
  }
  const hookFolk = () => {
    try {
      extend('drawFolk', myFolk);
    } catch (e) {
      note(e);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hookFolk);
  else hookFolk();

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'SAME AGAIN';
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
    ask('(Test) The bestseller at the post office, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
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

  // ================================================================== THE DOORS (window.DRAFT_R21_STORY_B)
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
      acts2 = { right: 0, wrong: 0 },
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
        const ready = m && m.lvl === 'cmd' && m.r21 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r21open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r21,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r21 !== want));
            else i = m.list.findIndex(x => x.r21 === want);
          } else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          else i = m.list.findIndex(x => x.r21 === policy);
          m.i = i;
          if (m.list[i].r21 === want) acts2.right++;
          else acts2.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts: acts2, m: BT && BT.r21 ? BT.r21.m : null, flat: RUN.flatMax };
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
    state: () => ({ on: RUN.on, st: RUN.st, solved: !!S().solved, found: Object.assign({}, S().found), undone: Object.assign({}, S().undone), made: S().made | 0, slip: !!S().slip }),
    world: {
      place: 'the U.S. Post Office, 501 Clermont Street (window open Mon-Fri 9-4, Sat 9-noon)',
      room: () => (RM ? { tv: RM.tv, stack: RM.stack.slice(), cells: JSON.parse(JSON.stringify(RM.cells)) } : null),
      open: () => open(),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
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
    _test: { RUN, P, S, FILES, SHORT, plainOf, windowLook, PAN, wordsRule, words, talk, grouse, stackTalk, lookInto, clerkTalk, enterFight, fight, simFight, board, here, integrate, hr, today, open, plan, RM: () => RM },
  });
  window.DRAFT_R21_STORY_B = D;
  return D;
})();
