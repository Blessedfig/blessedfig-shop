'use strict';
// =====================================================================
//  DRAFT r19-story-a · "The Secret Shelf" (game bots, round 19, Stories, Dec 20, 2026)
//  A servant of Daimon: the pull of hidden knowledge (heart theme 5, the Gnostic temptation): to be one of the few who
//  know. No faith, folk practice or tradition is the villain; only the pull to be special through secret knowing is.
//  Drift stage 2 (uncanny). Hidden: loads only with ?draft=r19-story-a.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r19-story-a.md. THE SECRET SHELF and THE FEW are working titles.
//
//  1. THE PLACE (real, public). The Antigo Public Library, 617 Clermont Street, in December (open Monday to Thursday 9 to
//     8, Friday 10 to 5:30, Saturday 10 to 2: the Chamber's library page). The game's own library room; nothing in it
//     moves, and no cell changes whether you can walk on it.
//  2. THE WRONGNESS. At the end of the middle aisle, where the back wall is, stands a shelf that isn't on the map by the
//     door: tall, narrow, grey, deeper than the wall, a cord across it and a small brass card. Its books have nothing on
//     their spines. The shelves nearest it have gone grey too. A nineteen-year-old has stood in front of it every open
//     day since October, reading for what is "under" everything, so that he never has to let a plain yes be yes.
//  3. THE UNDO: two sealed books, each opened by something common, found in person:
//       THE GROUND (an old potato farmer's notebook in code): his grandson's science worksheet: Antigo silt loam, the
//         state soil since 1983, a few feet of wind-laid silt over glacier gravel; a marker about it stands out on Highway 52;
//       THE LAST HOUR (a woman who sat with a neighbour at the end): shelf 306.9, out in the open: how people everywhere
//         keep watch with the dying (the librarian says where; you go and look).
//     Each has a true decoy that feeds it. A made-up answer ("Say you knew it all along") costs a little. Andersen's "The
//     Emperor's New Clothes" (1837) quiets a book at half strength.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). A SEALED BOOK: CITE SOURCE. SOMEBODY ASKS: RECOMMEND. QUESTION
//     only takes it deeper. Then it has only him: REACHING for the next volume: LISTEN. SAYING SOMETHING PLAIN: REFLECT.
//     LEAVE is first and always works. Losing is gentle.
//  5. INTEGRATED: he puts the book back; it was always an ordinary book with a number on its spine. He signs the letter at
//     the desk with the pen on its chain. The library closes; everybody goes home, and so can you.
//  RULES KEPT: never saves while it runs; party, bag and levels put back; draft state only in localStorage
//  'unwritten-draft-r19-story-a', tied to G.started. No counts, totals or ranks. No image files: all art is code on whole
//  pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R19A = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function') return null;
  if (typeof ROOM_HOOK === 'undefined' || !ROOM_HOOK['Antigo Public Library']) return null;
  const ID = 'r19-story-a',
    LK = 'unwritten-draft-r19-story-a',
    K = '#1a1410',
    MODE = 'r19a',
    LIB = 'Antigo Public Library';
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

  // ================================================================== THE CLOCK (people only; the shelf never waits on it)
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
    // the day of the week and whether school is out (weekends; Dec 21 to Jan 1); &day= previews it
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
    return { dow, out: dow === 0 || dow === 6 || breakDay, sat: dow === 6, sun: dow === 0, fri: dow === 5 };
  }
  // the library's hours (the Chamber's library page): Mon-Thu 9-8, Fri 10-5:30, Sat 10-2, closed Sunday
  function hours() {
    const d = today();
    if (d.sun) return null;
    if (d.sat) return [10, 14];
    if (d.fri) return [10, 17.5];
    return [9, 20];
  }
  const open = () => {
    const h = hours();
    return !!h && hr() >= h[0] && hr() < h[1];
  };
  const dark = () => hr() < 7.5 || hr() >= 16.5;

  // ================================================================== THE SEALED BOOKS (what the shelf holds; STAND-IN)
  /* STAND-IN */
  const FILES = {
    ground: {
      cap: 'THE GROUND',
      who: 'gf',
      look: ['A SEALED BOOK: THE GROUND. An old man’s notebook, written in a code only he can read: why his family’s potatoes were the best on the Flats.', 'He keeps writing in it. Nobody else is ever going to read it. That’s the point.'],
      truth: {
        key: 'soil',
        opt: 'The state soil, off a fourth-grade worksheet',
        ok: ['You tell it what the boy at the table told you: Antigo silt loam. A few feet of silt the wind laid over glacier gravel. The state named its soil for this town in 1983. There’s a sign about it out on Highway 52.', 'The code in the notebook comes apart into plain words. It was never a secret. It was the ground.'],
      },
      where: 'His grandson sits with him after school, doing science homework.',
      decoy: { key: 'field', opt: 'Not every field is the same', bad: ['It’s true. Not every field is the same.', 'The shelf likes that one. The old man writes another line in code.'] },
    },
    hour: {
      cap: 'THE LAST HOUR',
      who: 'wm',
      look: ['A SEALED BOOK: THE LAST HOUR. A woman who sat with a neighbour at the end, and what an old woman showed her to do.', 'She keeps it shut. It’s the one thing she knows that nobody else does.'],
      truth: {
        key: 'shelf',
        opt: 'Shelf 306.9, out in the open',
        ok: ['You tell it where you found it: 306.9, right out on the open shelf. Open windows, stopped clocks, somebody sitting up all night. People everywhere have always told each other.', 'The grey cover goes soft, like any library book with a sticker on its spine.'],
      },
      where: 'Ask at the desk where those books are kept. Then go and look.',
      decoy: { key: 'told', opt: 'Nobody told her what to do', bad: ['It’s true. Nobody told her.', 'So it’s hers alone. The shelf holds it tighter.'] },
    },
  };
  const FILE_IDS = ['ground', 'hour'];
  /* STAND-IN */
  const FABLE = {
    opt: 'Tell the one about the emperor’s cloth',
    ok: ['You tell the old one: the emperor’s new cloth that only the clever could see, and the child in the crowd who said he had nothing on.', 'The shelf dims a little. Something in it still pretends to see the cloth.'],
  };
  const FAKE = { opt: 'Say you knew it all along', bad: ['You say you knew it all along. Now you’re one of the few too.', 'The grey shelf grows a little taller.'] };

  // ================================================================== THE PEOPLE (invented; nobody is named; STAND-IN)
  // Cells are in the library room's own grid (the middle aisle is the door's column, ex). Each stands on open floor.
  /* STAND-IN */
  const P = {
    pu: {
      name: 'A young man at the grey shelf',
      rel: [0, 1],
      dir: 'up',
      look: { age: 'adult', build: 0, skin: '#e2b48e', hair: '#5a3a24', hs: 'messy', top: 'coat', c1: '#7a5a34', c2: '#8a8a90', pc: '#3a4a6a', sh: '#3a2a20', hold: 'book' },
      first: ['I’m nineteen. Everybody keeps telling me that like it means something.', 'I’ve been here every day it’s open since October. This shelf isn’t on the map by the door. You have to already know.'],
      second: ['Everything out there is the top layer. This is what’s under it.', 'Back here nobody can tell me I’m wrong. I’m ahead of all of them.'],
      after: ['The letter’s from the electricians. The apprenticeship. It’s been in my coat since October.', 'It says yes. I just haven’t let it be yes.'],
    },
    gf: {
      name: 'An old man with a notebook',
      at: 'table',
      dir: 'left',
      file: 'ground',
      look: { age: 'elder', build: 2, skin: '#e2b48e', hair: '#c8c4bc', hs: 'bald', top: 'open', c1: '#7a2a2a', c2: '#c8b890', pc: '#4a4a3a', sh: '#3a2a20', gl: 1, hat: 'cap', hc: '#2a5a3a', hold: 'book' },
      first: ['My wife and I grew potatoes out on the Flats fifty-one years.', 'Not every field’s the same. Ours was different. I’m writing down why.'],
      second: ['In a code. So it stays ours.', 'The young ones don’t ask anymore. When you know something nobody else does, you’re still somebody.'],
      after: ['He covers the page with his hand and keeps writing.'],
      free: ['Blown silt, feet of it. The state put it in the law. Huh.', 'He tears the page with the code out of the notebook and slides the rest across the table to his grandson. “There. Now you know too.”'],
      solved: ['The boy’s taking the notebook to school. Show his teacher. Fine by me.'],
    },
    boy: {
      name: 'His grandson',
      at: 'table2',
      dir: 'right',
      look: { age: 'kid', skin: '#ecc19c', hair: '#8a5a2a', hs: 'short', top: 'tee', c1: '#3a6ab0', c2: '#f0d040', pc: '#3a4458', sh: '#e8e8ea', blush: 1 },
      first: ['I’m doing my science. Grandpa’s doing his secret thing.'],
      second: ['It’s on my worksheet. Antigo silt loam. It’s the state soil. Like, of the whole state. Since 1983.', 'The wind blew it here after the glaciers. Feet of it, on top of the gravel. There’s a sign about it out on Highway 52.'],
      after: ['Grandpa says the good potatoes are a secret. It’s on my WORKSHEET.'],
      solved: ['Grandpa gave me his notebook. It’s mostly about rain.'],
    },
    wm: {
      name: 'A woman in the 300s',
      at: 'stack',
      dir: 'up',
      file: 'hour',
      look: { age: 'adult', build: 1, skin: '#f2d0b0', hair: '#9a9894', hs: 'bob', top: 'coat', c1: '#4a5a7a', c2: '#c8c0b0', pc: '#3a3a44', sh: '#2a2224', gl: 1 },
      first: ['The woman next door died in October. Her kids couldn’t get here in time. I sat with her.', 'Nobody tells you what to do. Nobody. My grandmother did it when Grandpa died, and I remembered: keep talking to them. Open the window, after.'],
      second: ['I haven’t told anybody. It’s the one thing I know that nobody else does.', 'If I tell it, it’s just… a thing people know.'],
      after: ['She stands in front of the shelf without reading it.'],
      free: ['There was a woman at the desk asking. Her dad’s up at the hospital. I told her. The window and all of it.', 'She goes and takes a book off 306.9 for her, and carries it to the desk.'],
      solved: ['I told the women at coffee after church. Two of them said their grandmothers did the same, at every wake. So it was never just mine.'],
    },
    cp: {
      name: 'A man with a stack of flyers',
      at: 'desk',
      dir: 'left',
      look: { age: 'adult', build: 2, skin: '#c99878', hair: '#2a1e18', hs: 'short', top: 'open', c1: '#3a5a3a', c2: '#d8d4cc', pc: '#3a4a6a', sh: '#2a2224', beard: 1, hold: 'clip' },
      first: ['Free dinner Christmas Day, at our church. Turkey, the works. Anybody can come. You don’t have to be anything.', 'He hands you a flyer, still warm from the copier. “Take two. Give one away.”'],
      second: ['I do the copies every year. My mother did them before me, on the old purple machine.'],
      after: ['He squares the stack on the counter, and squares it again.'],
    },
    pa: {
      name: 'A woman at the computer',
      at: 'pc',
      dir: 'left',
      look: { age: 'elder', build: 1, skin: '#e2b48e', hair: '#e8e4dc', hs: 'curly', top: 'open', c1: '#8a4a6a', c2: '#e0d0d8', pc: '#4a4a5a', sh: '#2a2224', gl: 1 },
      first: ['I came to this library when it was in the old building on Superior Street. Now look at me.', 'She clicks. She finds the book herself. Her neighbour doesn’t say anything; she just grins.'],
      second: ['It says it’s on the shelf. That means I can just go get it.'],
      after: ['She writes the number on the back of her hand.'],
    },
    pb: {
      name: 'Her neighbour',
      at: 'pc2',
      dir: 'up',
      look: { age: 'adult', build: 1, skin: '#a8714e', hair: '#3a2a20', hs: 'ponytail', top: 'polo', c1: '#2a6a6a', c2: '#2a6a6a', pc: '#3a4458', sh: '#5a3a24' },
      first: ['No, the little arrow. There. See? Now you can do it without me.'],
      second: ['Next week she’s showing me how to put things on hold. She already figured it out. Don’t tell her I said so.'],
      after: ['Go on. You know where it is.'],
    },
    // Folded in from r19-story-b (the mother holding the door, her daughter, the man reading his wife the paper), adapted
    // to the inside of the library. Each is shown by what they do. (Stand-in.)
    mm: {
      name: 'A mother holding the door',
      at: 'door',
      dir: 'left',
      look: { age: 'adult', build: 1, skin: '#c99878', hair: '#2e5480', hs: 'long', top: 'coat', c1: '#1e3a5a', c2: '#4a74a4', pc: '#2a2a34', sh: '#2a2224' },
      first: ['She holds the door for whoever is behind her, and waits while her daughter gets her stack of books straight.'],
      second: ['She nods at her daughter, who reads the hours on the door out loud, every word, to nobody in particular.', 'She holds the door again. A man with a walker comes in out of the cold. Then she lets it close, slowly.'],
      after: ['She holds the door. Somebody goes in.'],
    },
    lg: {
      name: 'Her daughter, with a stack of books',
      at: 'door2',
      dir: 'down',
      look: { age: 'kid', skin: '#c99878', hair: '#2a1e18', hs: 'ponytail', top: 'coat', c1: '#b04a4a', c2: '#f0d040', pc: '#3a4458', sh: '#2a2224' },
      first: ['These are all due back. I read them all. Two twice.'],
      second: ['Mama says the first word was Read. The first word that came to the Prophet, peace be upon him. So we come every week.'],
      after: ['“Book drop for after hours.” See? I read it.'],
    },
    ln: {
      name: 'A man reading the paper to his wife',
      at: 'table3',
      dir: 'left',
      look: { age: 'elder', build: 2, skin: '#f2d0b0', hair: '#c8c4bc', hs: 'short', top: 'open', c1: '#5a4a3a', c2: '#c8b890', pc: '#3a3a44', sh: '#3a2a20', gl: 1, hold: 'book' },
      first: ['Paper says two inches tonight. Paper’s wrong half the time.'],
      second: [
        'He reads her the whole weather page out loud, and then the church bulletin, because she left her glasses at home again.',
        'He reads the list of the sick slowly, every one. After each, she says the name again, quietly, and he waits for her before he reads the next.',
        'Then he folds the paper and asks her: “What do your knees say this year?” She tells him. He listens like it’s the news.',
      ],
      after: ['Her knees say a hard one. I believe her knees.'],
    },
    lw: {
      name: 'His wife',
      at: 'table4',
      dir: 'right',
      look: { age: 'elder', build: 1, skin: '#f2d0b0', hair: '#e8e4dc', hs: 'curly', top: 'coat', c1: '#6a7a5a', c2: '#d8d4cc', pc: '#4a4a5a', sh: '#2a2224' },
      first: ['I can read it myself. I just like it better in his voice.'],
      second: ['She puts her hand flat on the folded paper, and leaves it there.'],
      after: ['My knees say a hard one. They’ve never been wrong yet.'],
    },
  };
  const PEOPLE = Object.keys(P);
  const caught = id => !!(P[id].file && !S().undone[P[id].file] && !S().solved);
  function here(id) {
    if (RUN.on && RUN.from !== 'world') return false;
    if (!open()) return false;
    const s = S(),
      h = hr(),
      d = today();
    if (id === 'pu') return !s.solved;
    if (id === 'gf') return d.sat || (h >= 13 && h < 17);
    if (id === 'boy') return d.sat || (h >= (d.out ? 13 : 15.5) && h < 17);
    if (id === 'wm') return d.sat || (h >= 10 && h < 18);
    if (id === 'cp') return !d.sat && h >= 11 && h < 15;
    if (id === 'pa' || id === 'pb') return d.sat || (h >= 9 && h < 12);
    if (id === 'mm' || id === 'lg') return d.sat || (h >= (d.out ? 10 : 15.5) && h < 18); // after school, home by supper
    if (id === 'ln' || id === 'lw') return !d.sat && h >= 10 && h < 16;
    return false;
  }

  // ================================================================== THE ROOM (cells, found from the room itself)
  let RM = null; // { F, ex, fx0, fy0, shelf:[x0,x1,y], him:[x,y], cells:{id:[x,y]}, s300:[x0,x1,y] }
  const isLib = Fm => !!(Fm && Fm.b && Fm.b.name === LIB);
  function plan(F2, c) {
    const b = c || F2.box || {},
      ex = F2.ex;
    const fx0 = b.fx0 != null ? b.fx0 : 1,
      fy0 = b.fy0 != null ? b.fy0 : 1;
    const R2 = F2.R;
    const at = (x, y) => (R2[y] && R2[y][x]) || ' ';
    const floor = (x, y) => at(x, y) === '.';
    // the table nearest the desk side of the reading room, first row of tables; the computers on the side wall
    let tY = -1,
      tX = -1;
    for (let y = fy0; y < R2.length && tY < 0; y++)
      for (let x = fx0; x < fx0 + 8; x++)
        if (at(x, y) === 'T' && at(x + 1, y) === 'T') {
          tY = y;
          tX = x;
          break;
        }
    let mY = -1;
    for (let y = fy0; y < R2.length; y++)
      if (at(fx0 + 1, y) === 'M') {
        mY = y;
        break;
      }
    const cells = {};
    const put = (id, x, y) => {
      if (floor(x, y)) cells[id] = [x, y];
    };
    if (floor(ex, fy0)) cells.pu = [ex, fy0];
    if (tY > 0) {
      put('gf', tX + 2, tY);
      put('boy', tX - 1, tY);
      // two tables over and one row down, the couple with the paper, across the table from each other
      put('lw', tX + 9, tY + 3);
      put('ln', tX + 12, tY + 3);
    }
    // just inside the front door, beside it (never in the doorway): the mother holding it, her daughter beside her
    const ey = F2.ey != null ? F2.ey : b.fy1;
    put('mm', ex + 1, ey);
    put('lg', ex + 2, ey);
    // the 300s: the second range of stacks from the left wall, ten rows in; she stands in the aisle under it
    const sy = fy0 + 9;
    let s0 = -1,
      s1 = -1;
    for (let x = fx0 + 2; x < ex - 3; x++) {
      if (at(x, sy) === 'K' && at(x - 1, sy) !== 'K') {
        if (s0 < 0 && x > fx0 + 3) {
          s0 = x;
          s1 = x;
          while (at(s1 + 1, sy) === 'K') s1++;
        }
      }
    }
    if (s0 > 0) put('wm', s0 + 3, sy + 1);
    if (mY > 0) {
      put('pa', fx0 + 2, mY);
      put('pb', fx0 + 2, mY + 1);
    }
    put('cp', fx0 + 9, b.fy1 - 2);
    return { F: F2, ex, fx0, fy0, shelf: [ex - 1, ex + 1, fy0 - 1], s300: s0 > 0 ? [s0, s1, sy] : null, cells };
  }
  const cellOf = id => (RM && RM.cells[id]) || null;
  const onShelf = (x, y) => RM && y === RM.shelf[2] && x >= RM.shelf[0] && x <= RM.shelf[1];
  const on300 = (x, y) => RM && RM.s300 && y === RM.s300[2] && x >= RM.s300[0] && x <= RM.s300[1];
  const greyNear = (x, y) => RM && !S().solved && y >= RM.fy0 && y <= RM.fy0 + 8 && Math.abs(x - RM.ex) >= 2 && Math.abs(x - RM.ex) <= 3;

  // the room's hook: people (with their hours) added once, when the room is first built; looks for the shelf and the 300s
  const H = ROOM_HOOK[LIB];
  const baseLayout = H.layout,
    baseLook = H.look,
    baseLine = H.line;
  /* STAND-IN */
  H.line = 'The Antigo Public Library. Quiet, bright, and full of true things. At the far end of the middle aisle, one shelf is darker than the others.';
  H.layout = function (F2, ...a) {
    const r = baseLayout ? baseLayout.call(this, F2, ...a) : undefined;
    try {
      for (const n of F2.npcs)
        if (n.folk === 'librarian' && !n.r19) {
          n.r19 = 1;
          const tour = n.talk;
          n.talk = () => libTalk(tour);
        }
    } catch (e) {
      note(e);
    }
    return r;
  };
  // the cells are read from the finished room (other files still tidy it after its layout), the first time it is drawn
  function ensure(Fm) {
    if (!isLib(Fm)) return false;
    if (Fm.r19a && RM && RM.F === Fm) return true;
    try {
      RM = plan(Fm, Fm.box);
      if (!Fm.r19a) {
        Fm.r19a = 1;
        for (const id of PEOPLE) {
          const c = cellOf(id);
          if (!c) continue;
          Fm.npcs.push({ x: c[0], y: c[1], folk: 'r19a_' + id, name: P[id].name, when: () => here(id), talk: () => talk(id) });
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
      if (ensure(F2)) {
        if (onShelf(x, y)) return shelfTalk(), true;
        if (on300(x, y)) return look300(), true;
        if (t === 'K' && greyNear(x, y)) return sa(['The spines on this shelf have gone grey. No titles, no numbers. They used to have both.']), true;
      }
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
  function talk(id) {
    const s = S(),
      p = P[id];
    if (id === 'pu') return puTalk();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    const c = cellOf(id);
    if (c) face(p, dirTo(c));
    if (id === 'gf') s.decoy.field = 1;
    if (id === 'wm') s.decoy.told = 1;
    if (id === 'boy' && n >= 2) s.found.soil = 1;
    save();
    if (s.solved && p.solved) return sa(p.solved.map(l => [p.name, l]));
    if (p.file && !caught(id) && p.free) return sa(p.free.map(l => (acts(l) ? l : [p.name, l])));
    const L = n === 1 ? p.first : n === 2 ? p.second : p.after;
    // acts are told as plain narration; words as the person's own
    sa(L.map(l => (acts(l) ? l : [p.name, l])));
  }
  const acts = l => /^(He|She|Then he|Then she) /.test(l);
  /* STAND-IN */
  function puTalk() {
    const s = S(),
      p = P.pu;
    if (allUndone()) return sa(['He doesn’t look up. The grey shelf isn’t holding anybody else’s book any more. Only his.'], () => shelfTalk());
    const n = (s.talks.pu = (s.talks.pu | 0) + 1);
    save();
    if (n === 1) face(p, 'down');
    const L = n === 1 ? p.first : n === 2 ? p.second : p.after;
    // from the third talk on you can ask him to teach you (folded in from r19-story-b, adapted)
    if (n >= 3 && !s.taught) return sa(L.map(l => [p.name, l]), () => qa('The young man at the grey shelf.', [{ t: 'Leave it', f: () => (DLG = null) }, { t: 'Ask him to teach you', f: () => teach() }]));
    sa(L.map(l => [p.name, l]));
  }
  /* STAND-IN (adapted from r19-story-b's "Ask him to teach you") */
  function teach() {
    const s = S(),
      nm = P.pu.name;
    s.taught = 1;
    save();
    sa([
      'You ask him to teach you. What’s under everything. Just tell it to you, out loud, from the start.',
      'He opens his mouth. He starts with the lake, and the street names, and the reader in a thousand. It takes about a minute. Then he stops.',
      [nm, 'Huh. It sounded bigger back there.'],
      'He looks at you, not at the shelf, for the first time.',
    ]);
  }
  /* STAND-IN */
  function libTalk(tour) {
    const s = S();
    ask(SI('Librarian: Welcome in. What can I help you find?'), [
      { t: 'The library tour', f: () => (tour ? tour() : (DLG = null)) },
      {
        t: 'Books on sitting with someone at the end',
        f: () => {
          s.heard.lib = 1;
          save();
          sa([['Librarian', 'Right out on the open shelves. 306.9, in the 300s, the second stack from the left wall. Grief is over in the 155s.'], ['Librarian', 'Nobody has to ask me first. People do, though. It helps, I think, to say it out loud.']]);
        },
      },
      {
        t: 'The shelf at the end of the middle aisle',
        f: () =>
          S().solved
            ? sa([['Librarian', 'The community board? Help yourself. Anybody can pin something up.']])
            : sa([['Librarian', 'At the end of the middle aisle? That’s the back wall. The community board’s there.'], 'She looks down the aisle, and frowns, as if she’s lost her place in a book.']),
      },
      { t: 'Thanks' },
    ]);
  }

  // ================================================================== THE TRUE THING IN THE STACKS (done in person)
  /* STAND-IN */
  function look300() {
    const s = S();
    if (s.found.shelf) return sa(['Shelf 300: social sciences. 306.9, the row with the white stickers. You know where it is now. So does anybody.']);
    sa(['Shelf 300: social sciences. Customs, government, money, law.', 'Down at the end, a row of spines with white stickers: 306.9.'], () =>
      qa('306.9.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Read the spines',
          f: () => {
            s.found.shelf = 1;
            save();
            sa(['How people meet death, everywhere. Books on wakes and vigils, on keeping watch, on what families do after.', 'Open windows. Stopped clocks. Covered mirrors. Somebody sitting up all night so nobody is alone.', 'A library sticker on every spine. Anybody can take one home.']);
          },
        },
      ])
    );
  }

  // ================================================================== THE SHELF (in the room)
  const allUndone = () => FILE_IDS.every(k => S().undone[k]);
  function curFile() {
    const s = S();
    const left = FILE_IDS.filter(k => !s.undone[k]);
    if (!left.length) return 'him';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function shelfTalk() {
    const s = S();
    if (s.solved) return afterShelf();
    const first = !s.talks.shelf;
    s.talks.shelf = (s.talks.shelf | 0) + 1;
    save();
    const L = first
      ? [
          'At the end of the middle aisle, where the back wall should be, there’s a shelf. Tall, narrow, grey. It goes back further than the wall does.',
          'Its books have nothing on their spines. A cord hangs across it, with a small brass card: FOR THOSE WHO KNOW.',
          open() ? 'Nobody else in the library looks at it. They walk past the end of the aisle as if it weren’t there.' : 'The library is closed. Its lights are low. The grey shelf’s aren’t.',
        ]
      : allUndone()
        ? ['The grey shelf. Every sealed book on it has come open, except one, and he’s holding it.']
        : ['The grey shelf. A different book has come forward. It always has, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look into it', f: () => lookInto() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The grey shelf.', opts);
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
    sa([...p.look, ['THE FEW', any(TX.loud.sealed)]], () => {
      const o = [];
      if (s.found[p.truth.key]) o.push({ t: p.truth.opt, f: () => answer(RUN.pic, 'truth') });
      if (s.decoy[p.decoy.key]) o.push({ t: p.decoy.opt, f: () => answer(RUN.pic, 'decoy') });
      if (s.undone[RUN.pic] !== 'fable') o.push({ t: FABLE.opt, f: () => answer(RUN.pic, 'fable') });
      o.push({ t: FAKE.opt, f: () => answer(RUN.pic, 'fake') });
      qa('Open it. With what?', [{ t: 'Leave it', f: () => back() }].concat(shuffle(o)));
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
    sa(['Now the shelf holds only him: a nineteen-year-old in a work jacket, reading for what’s under everything, a letter in his coat since October.', ['THE FEW', 'One more volume. Then you’ll be one of the ones who know.']], () => {
      const o = [{ t: 'Leave it', f: () => back() }];
      if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
      else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
      qa('Him, at the shelf.', o);
    });
  }
  // EXPLORE TOWN: the fight's own rule played in words. A wrong choice is a kind miss and you choose again; nothing fights,
  // nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    if (step === 0) {
      const k = any(ASKS);
      return sa(['It flickers. For a second it shows somebody else. ' + SHORT[k]], () =>
        qa('Somebody asks.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Recommend', f: () => sa([TX.rec[k]], () => wordsRule(1)) },
            { t: 'Cite source', f: () => sa(['You ask for a source. They only wanted a book. The shelf waits.'], () => wordsRule(0)) },
          ]),
        ])
      );
    }
    if (step === 1) {
      const k = any(SEALED.concat(FILE_IDS));
      return sa(['Then a sealed book. ' + SHORT[k]], () =>
        qa('Sealed.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Cite source', f: () => sa([FILE_IDS.includes(k) ? (knows(k) === 'truth' ? FILES[k].truth.ok[0] : knows(k) === 'fable' ? FABLE.ok[1] : 'You don’t have a source for that one yet. ' + FILES[k].where) : TX.cite[k]], () => words(0)) },
            { t: 'Recommend', f: () => sa(['You recommend it. Now somebody else wants in too. The shelf waits.'], () => wordsRule(1)) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function words(step) {
    if (step < 2) {
      const reach = step === 0;
      return sa([reach ? 'Then only him again, reaching for the next grey volume.' : 'He says something plain, the way anybody would.', [P.pu.name, reach ? BEATS[0] : BEATS[2]]], () =>
        qa(reach ? 'Reaching.' : 'Plain.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Listen', f: () => (reach ? sa([TX.himListen, [P.pu.name, BEATS[1]]], () => words(1)) : sa(['You wait for something deeper. There isn’t anything deeper. The shelf waits.'], () => words(1))) },
            { t: 'Reflect', f: () => (reach ? sa(['You say back what the book says. Now two of you are saying it. The shelf waits.'], () => words(0)) : sa([TX.himReflect, [P.pu.name, BEATS[3]], [P.pu.name, BEATS[4]]], () => integrate())) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function afterShelf() {
    const s = S();
    sa(['At the end of the middle aisle there’s the back wall, and the community board: a mitten drive, a lost cat, a free dinner on Christmas Day.'], () =>
      qa('The community board.', [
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
        ? ['Clermont Street. ' + (dark() ? 'The streetlights are on, and the snow under them is just snow.' : 'The snow on the library lawn is just snow.'), 'You can go home too.']
        : how === 'lost'
          ? ['You’re sitting at one of the reading tables. Somebody has set a cup of water by your hand. Nothing is lost.', 'He’s still at the shelf. It can wait.']
          : ['You step back from the end of the aisle. The shelf doesn’t follow. It doesn’t have to. It only waits for people who come looking.', 'Somewhere by the desk, a printer starts up.'];
    sa(L, () => {
      for (const f of listeners.hand)
        try {
          f({ how, place: 'the Antigo Public Library, 617 Clermont Street' });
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
  const FOE = 'r19a_shelf';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r19a;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  /* STAND-IN */
  const SEALED = ['lake', 'streets', 'one'];
  const ASKS = ['dino', 'hours', 'mitts'];
  const REACH = ['reach1', 'reach2', 'reach3'];
  const PLAIN = ['plain1', 'plain2', 'plain3'];
  const BEATS = [
    '“Everybody out there just does things. Takes the job. Shovels the walk. They don’t even know there’s a shelf.”',
    '“My dad poured concrete thirty years. Never read one of these. He was fine. I don’t get how he was fine.”',
    '“The letter’s been in my coat since October. It says yes. I just haven’t let it be yes.”',
    '“It’s not on the shelf, is it. It’s just yes or no. Like everybody.”',
    '“…Okay. Yes.”',
  ];
  const TX = {
    rule1: 'Read what it holds out. A SEALED BOOK: CITE SOURCE. SOMEBODY ASKS: RECOMMEND. Questions only take it deeper.',
    rule2: 'It has only him left. REACHING: LISTEN. SAYING SOMETHING PLAIN: REFLECT.',
    line1: 'SEALED: CITE SOURCE · SOMEBODY ASKS: RECOMMEND',
    line2: 'REACHING: LISTEN · PLAIN: REFLECT',
    to2: ['The shelf runs out of other people’s secrets. It has only him left.', 'A nineteen-year-old, a grey book, and a letter in his coat.'],
    loud: {
      sealed: ['Only a few people in this whole town could understand this.', 'They don’t want you to know this one.', 'You’re not like them. You can see it.'],
      asks: ['Why should she get it for free?', 'Let them find it themselves. You did.', 'They wouldn’t understand it anyway.'],
      reach: ['One more. Then you’ll be one of the ones who know.', 'Don’t go back out there with them.'],
      plain: ['That’s nothing. That’s what everybody says.', 'Tires? Cookies? Is that all you want?'],
    },
    cite: {
      lake: 'You ask where it comes from. It has no where. The grey cover opens on blank pages.',
      streets: 'You ask for a source. There isn’t one. The street names are on a sign at every corner, for anybody.',
      one: 'You ask who counted. Nobody did. The pages are blank all the way through.',
    },
    rec: {
      dino: 'You walk her to 567.9. Dinosaurs, a whole shelf, low enough to reach. Her dad mouths “thank you.”',
      hours: 'You show him the hours on the door: Saturday, ten to two. He writes it on his hand.',
      mitts: 'You find her the knitting books, in the 740s. She takes two, and tells you about her niece’s mittens all the way to the desk.',
    },
    question: ['You question it. It’s delighted. Every answer opens onto another, more secret, for fewer people.', 'You ask what’s under it. There’s always something under it. It goes down another shelf.'],
    listenWrong: 'You listen. It whispers, just for you, the way it whispers to him. It likes being listened to.',
    reflectWrong: 'You look at yourself in it: one of the few. It likes that very much.',
    citeAsks: 'You ask her for a source. She only wanted a book. The shelf loves that: knowing better than somebody.',
    recSealed: 'You recommend it. Now somebody else wants in too. The shelf grows a row.',
    himListen: 'You don’t listen to the book. You listen to him.',
    himReflect: 'You say it back to him, plainly, the way he said it.',
    m2wrong: {
      cite: 'You ask him for his source. He isn’t a book.',
      rec: 'You hand him a book. He has plenty of books.',
      listen: 'You wait for something deeper. There isn’t anything deeper. The shelf fills the quiet.',
      reflect: 'You say back what the book says. Now two of you are saying it.',
    },
    grow: 'Nothing on the shelf came open. It goes back a little further into the wall.',
  };
  /* STAND-IN */
  const SHORT = {
    ground: 'A SEALED BOOK: THE GROUND. An old man’s notebook in code. Why his potatoes were the best.',
    hour: 'A SEALED BOOK: THE LAST HOUR. What a woman did when her neighbour died, kept shut.',
    lake: 'A SEALED BOOK: WHAT THEY NEVER TELL YOU ABOUT THE LAKE.',
    streets: 'A SEALED BOOK: THE REAL REASON FOR THE STREET NAMES.',
    one: 'A SEALED BOOK: ONLY ONE READER IN A THOUSAND CAN FINISH THIS.',
    dino: 'SOMEBODY ASKS: a girl, about six, with her dad. “Where are the dinosaurs?”',
    hours: 'SOMEBODY ASKS: a man in a hunting jacket. “You open Saturday?”',
    mitts: 'SOMEBODY ASKS: a woman with a bag of yarn. “Mittens. For a beginner.”',
    reach1: 'HIM, REACHING for the next grey volume. “One more. Then I’ll know.”',
    reach2: 'HIM, REACHING past the cord. “There’s a shelf behind this one. I can feel it.”',
    reach3: 'HIM, REACHING. “The real answer’s never in the first book.”',
    plain1: 'HIM, SAYING SOMETHING PLAIN: “My truck needs tires before January.”',
    plain2: 'HIM, SAYING SOMETHING PLAIN: “My mom does the cookies on the twenty-third. I always burn one batch.”',
    plain3: 'HIM, SAYING SOMETHING PLAIN: “I shoveled the neighbour’s walk this morning. She waved.”',
  };
  const kindOf = k => (FILE_IDS.includes(k) || SEALED.includes(k) ? 'sealed' : ASKS.includes(k) ? 'asks' : REACH.includes(k) ? 'reach' : 'plain');
  const WANT = { sealed: 'cite', asks: 'rec', reach: 'listen', plain: 'reflect' };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r19a_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r19a_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back from the end of the aisle.' };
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
    name: 'THE FEW',
    arch: 'THE SECRET SHELF',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r19a',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r19a_p1', 'r19a_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE FEW: a grey shelf at the end of the aisle, deeper than the wall. Everything on it is for those who already know.'],
    rule: { tell: TX.rule1 },
    named: 'A tall grey shelf. Nothing on any spine. A cord across it, and a brass card.',
    listen: 'Under the hum of the lights, very faint: pages turning, and someone whispering “not yet, not you.”',
    freed: 'The shelf lets go of the book.',
    r19a: 1,
  };
  Object.assign(FSKILLS, {
    r19a_p1: { name: 'NOT FOR YOU', line: 'The cord tightens across the shelf. The brass card turns to face you.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r19a_p2: { name: 'ONLY THE FEW', line: 'Every spine in the aisle goes grey at once, and the library looks very far away.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
  });

  function fight() {
    RUN.st = 'fight';
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length);
      FOES[FOE].lv = Math.max(1, Math.min(60, Math.round(avg)));
      // a made-up answer or a true decoy at the shelf costs a little here (at most three times)
      FOES[FOE].m.hp = 1.15 * (1 + 0.05 * Math.min(3, (RUN.sim ? RUN.simMade : S().made) | 0));
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [FOE], bg: 'r19a', boss: 1, noEscape: 1, r19a: 1 },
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
    BT.r19 = { m: 1, net: 1, beat: 0, last: '', pic: null, kind: 0 };
    newPic();
  }
  const R9 = () => BT.r19;
  // what this save really went and got (the sim passes its own); a fable counts at half
  function knows(k) {
    const f = FILES[k],
      got = RUN.sim ? RUN.simFound || {} : S().found;
    if (got[f.truth.key]) return 'truth';
    return !RUN.sim && S().undone[k] === 'fable' ? 'fable' : null;
  }
  function newPic() {
    const r = R9();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.55 ? (Math.random() < 0.6 ? any(FILE_IDS) : any(SEALED)) : any(ASKS);
      while (k === r.last);
    } else {
      do k = r.beat === 0 ? any(REACH) : Math.random() < 0.5 ? any(REACH) : any(PLAIN);
      while (k === r.last);
    }
    r.last = k;
    r.pic = k;
  }
  function board() {
    const r = R9(),
      k = r.pic,
      kd = kindOf(k);
    const cap = FILE_IDS.includes(k) ? FILES[k].cap : kd === 'sealed' ? 'A SEALED BOOK' : kd === 'asks' ? 'SOMEBODY ASKS' : kd === 'reach' ? 'HIM, REACHING' : 'HIM, PLAIN';
    return { m: r.m, k, kd, cap, plain: SHORT[k], loud: any(TX.loud[kd]) };
  }
  const wantOf = b => WANT[b.kd];
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r19a_leave', r19: 'leave' }].concat(shuffle(ROWS.map(([n, k]) => ({ t: n, sk: SK[n], r19: k }))));
        // never on LEAVE: the cursor always opens on QUESTION, which is never the right answer in either movement, so
        // its place gives nothing away (and mashing A keeps questioning the shelf, which only takes it deeper)
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r19 === 'q'));
        BT.menu.r19 = B0;
        BT.menu.r19t = 0;
        BT.menu.r19open = frame;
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
      if (m.sk === SKILLS.r19a_leave) {
        BT.r19leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r19 = { kind: e.r19, b: m.r19 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r19open != null && frame - m.r19open < 6 && pressed.a) return;
    return next();
  });
  // in this fight every pop is a word, never a number
  extend('pop', function (next, u, text, col, big) {
    try {
      if (inMine() && /^[+-]?\d+$/.test(String(text))) text = u && u.side === 'p' ? (col === '#7ae87a' ? 'WARMER' : 'APART') : 'SECRET';
    } catch (e) {}
    return next(u, text, col, big);
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'COMMON', '#fff8d0', true); // words, never a number
    u.flash = 8;
    u.shake = 10;
    return n;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r19grow = (u.r19grow || 0) + 1;
    pop(u, 'SECRET', '#c8a8f0');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R9(),
      tag = a.r19 || {},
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
    if (kind === 'q') {
      // QUESTION only takes it deeper: every answer has a more secret one under it
      hurtMe(0.12);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = any(TX.question);
    } else if (kind === want) {
      if (b.kd === 'sealed' && FILE_IDS.includes(b.k)) {
        const kn = knows(b.k);
        if (kn === 'truth') {
          dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = FILES[b.k].truth.ok.join(' ');
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = 'You tell it the one about the emperor’s cloth only the clever could see. It goes a little dim.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never went and got this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t have a source for this one yet. ' + FILES[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'sealed') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.cite[b.k];
        r.net = (r.net | 0) + 1;
      } else if (b.kd === 'asks') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.rec[b.k];
        r.net = (r.net | 0) + 1;
      } else {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        line = (b.kd === 'reach' ? TX.himListen : TX.himReflect) + ' ' + BEATS[Math.min(r.beat, BEATS.length - 1)];
        r.beat++;
        r.net = (r.net | 0) + 1;
      }
    } else {
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.25 : 0.9));
      r.net = (r.net | 0) - 1;
      if (b.m === 2) line = TX.m2wrong[kind] || TX.reflectWrong;
      else if (kind === 'listen') line = TX.listenWrong;
      else if (kind === 'reflect') line = TX.reflectWrong;
      else if (kind === 'cite') line = TX.citeAsks;
      else line = TX.recSealed;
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
    const r = R9(),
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
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The shelf lets go of the book.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said what he has to say
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r19a) return next(u);
    const r = R9();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      // a kind turn: you were told where to go; the shelf waits too
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r19grow = (u.r19grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r19grow || 0);
    const sid = u.turn % 3 === 0 ? 'r19a_p2' : 'r19a_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r19brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r19a && B.phase === 'r19brk') {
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
    if (B && B.F && B.F.r19a && B.r19leave) return leaveFight();
    if (B && B.F && B.F.r19a && B.menu) B.menu.r19t = (B.menu.r19t || 0) + 1;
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
  const SLIP = 'A library card on the floor where the cord hung, no name on it. On the back, in pencil, in a tall slanting hand: “Fine. Let them all have cards. Somebody still decides what goes on the shelves.”';
  const SLIP_L = ['A library card on the floor where the cord hung. No name on it.', 'On the back, in pencil, in a tall slanting hand: “Fine. Let them all have cards. Somebody still decides what goes on the shelves.”'];
  const ENDING = [
    'He closes the grey book.',
    'He puts it back, between two others, and it’s an ordinary book: a road atlas of Wisconsin, a few years out of date, with a number on its spine.',
    'So are the rest of them. Every book on the grey shelf was always out on the open shelves somewhere, with a sticker and a number.',
    'At the end of the middle aisle there’s only the back wall now, and the community board: a mitten drive, a lost cat, a free dinner on Christmas Day.',
    'He takes the letter out of his coat. It’s gone soft at the folds.',
    'At the desk he borrows the pen on its little chain and signs it on the counter, standing up.',
    '“Can I use the copier?” he asks the librarian. “My mom’s going to want one.”',
    'The lights blink twice. The library will close in fifteen minutes.',
    'He holds the door for you on the way out. He goes left, toward Fifth. He doesn’t look back.',
  ];
  function integrate() {
    RUN.st = 'after';
    RUN.t = 0;
    setMode(MODE);
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    const E = ENDING.slice();
    // you asked him to teach you, and it came out thinner than it felt: he hands you the book first
    if (S().taught) E[1] = 'He holds it out to you first. “You asked,” he says. You open it: a road atlas of Wisconsin, a few years out of date, with a number on its spine. He puts it back, between two others.';
    sa(E, () => {
      const s = S();
      s.solved = 1;
      save();
      qa('The end of the aisle.', [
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
    fn({ put, fill });
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : px[y * W + x]);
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
  const GRY = ['#4a4856', '#6e6c7c', '#9a98a8'], // the grey shelf's frame
    BK = ['#7a7886', '#9896a6', '#b8b6c4'], // its books: no titles, no numbers
    VIO = ['#3a2a5a', '#5a4a8a', '#8a7ac0'], // the faint light it keeps
    BRASS = ['#8a6a20', '#c8a040', '#f0d880'],
    CORD = ['#5a1a22', '#8a2a32', '#b84a52'],
    WOOD = ['#4a2e1a', '#6a4428', '#8a5a34'],
    SPINE = ['#c84a3a', '#3a6ab8', '#e8c048', '#4a9a5a', '#d8d0c0', '#7a3a7a', '#e08a3a', '#2a8a8a'],
    SKIN = ['#b08060', '#e2b48e', '#f0caa4'],
    JKT = ['#5a3e22', '#7a5a34', '#9a7a4e'];
  // the grey shelf, 60 x 76: tall and narrow, its inside going back darker than any wall, a cord and a brass card across it;
  // ph turns a book a little forward (it is always offering one)
  function paintShelf(ph, dim) {
    return paint(60, 76, ({ fill }) => {
      const G_ = dim ? ['#5a5a62', '#7a7a84', '#a8a8b0'] : GRY,
        V = dim ? ['#4a4a52', '#5a5a64', '#7a7a84'] : VIO;
      // its light: stepped, flat, around the top (no glow fades)
      fill(6, 0, 48, 3, V[0]);
      fill(3, 3, 54, 62, V[0]);
      fill(5, 2, 50, 1, V[1]);
      // the case
      fill(8, 4, 44, 64, G_[1]);
      fill(8, 4, 44, 3, G_[2]);
      fill(8, 4, 3, 64, G_[2]);
      fill(49, 4, 3, 64, G_[0]);
      // inside: deeper than the wall (three steps of dark going back)
      fill(11, 8, 38, 58, '#2a2834');
      fill(14, 10, 32, 54, '#1e1c26');
      fill(18, 12, 24, 50, '#141220');
      // five shelves of grey books with nothing on their spines
      for (let r = 0; r < 5; r++) {
        const y = 10 + r * 11;
        fill(11, y + 9, 38, 2, G_[0]);
        for (let i = 0; i < 11; i++) {
          const h = 6 + ((i * 7 + r * 3) % 3),
            fwd = (r * 11 + i) % 13 === ph % 13 ? 1 : 0;
          fill(12 + i * 3 + (fwd ? 0 : 0), y + 9 - h - fwd, 2, h + fwd, BK[(i + r) % 3]);
        }
      }
      // the cord on two brass posts, and the card
      fill(4, 56, 3, 18, BRASS[1]);
      fill(4, 56, 1, 18, BRASS[2]);
      fill(53, 56, 3, 18, BRASS[1]);
      fill(53, 56, 1, 18, BRASS[2]);
      fill(3, 55, 5, 2, BRASS[2]);
      fill(52, 55, 5, 2, BRASS[2]);
      for (let x = 7; x < 53; x++) fill(x, 58 + Math.round(Math.sin(((x - 7) / 46) * Math.PI) * 4), 1, 2, CORD[1]);
      fill(24, 61, 12, 7, BRASS[1]);
      fill(25, 62, 10, 1, BRASS[2]);
      fill(26, 64, 8, 1, BRASS[0]);
      fill(26, 66, 6, 1, BRASS[0]);
      // feet
      fill(9, 68, 4, 3, G_[0]);
      fill(47, 68, 4, 3, G_[0]);
    });
  }
  // him, 26 x 42: nineteen, slim, clean-shaven, a brown work jacket over a grey hood, a grey book open in his hands.
  // 'read': head down at the book; 'look': head up, looking at you
  function paintHim(pose) {
    return paint(26, 42, ({ fill, put }) => {
      fill(9, 31, 3, 9, '#3a4a6a'); // jeans
      fill(14, 31, 3, 9, '#3a4a6a');
      fill(8, 39, 5, 2, '#3a2a20'); // boots
      fill(13, 39, 5, 2, '#3a2a20');
      fill(7, 15, 12, 17, JKT[1]); // the work jacket
      fill(7, 15, 2, 17, JKT[2]);
      fill(17, 15, 2, 17, JKT[0]);
      fill(12, 16, 1, 15, JKT[0]);
      fill(9, 13, 8, 3, '#8a8a90'); // the grey hood at the collar
      fill(5, 17, 2, 10, JKT[1]); // arms
      fill(19, 17, 2, 10, JKT[1]);
      const hy = pose === 'read' ? 6 : 5;
      fill(9, hy, 8, 8, SKIN[1]); // face, clean-shaven
      fill(9, hy + 6, 8, 1, SKIN[0]);
      fill(8, hy - 3, 10, 4, '#5a3a24'); // messy brown hair
      fill(8, hy - 4, 3, 2, '#5a3a24');
      fill(13, hy - 4, 4, 2, '#5a3a24');
      fill(8, hy + 1, 1, 3, '#5a3a24');
      fill(17, hy + 1, 1, 3, '#5a3a24');
      if (pose === 'read') {
        fill(10, hy + 4, 2, 1, K); // eyes down
        fill(14, hy + 4, 2, 1, K);
      } else {
        put(11, hy + 3, K);
        put(14, hy + 3, K);
        fill(12, hy + 6, 2, 1, '#b06a5a');
      }
      // the grey book, open in both hands
      fill(7, 24, 12, 6, BK[1]);
      fill(7, 24, 12, 1, BK[2]);
      fill(12, 24, 2, 6, BK[0]);
      fill(6, 26, 2, 3, SKIN[1]);
      fill(18, 26, 2, 3, SKIN[1]);
    });
  }
  const ART = { shelf: [], dim: null };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    for (let ph = 0; ph < 6; ph++) ART.shelf.push(reg(ph === 0 ? FOE : null, paintShelf(ph * 2, 0)));
    ART.dim = reg(null, paintShelf(0, 1));
    ART.read = reg(null, paintHim('read'));
    ART.look = reg(null, paintHim('look'));
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };

  // the backdrop: down the middle aisle of the library, to the back wall (flat bands, inked edges, whole pixels)
  function paintAisle(c, w, h, hz) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    // ceiling, with its long light panels
    r(0, 0, w, 22, '#c8c4b4');
    for (let x = 30; x < w; x += 90) {
      r(x - 1, 7, 52, 8, K);
      r(x, 8, 50, 6, '#f4f2e4');
    }
    r(0, 22, w, 1, K);
    // the back wall; high windows, dark after 4:30
    r(0, 23, w, hz - 23, '#d8d0c0');
    for (let x = 16; x < w; x += 76) {
      r(x - 1, 30, 32, 16, K);
      r(x, 31, 30, 14, dark() ? '#283050' : '#a8c0d8');
      r(x + 15, 31, 1, 14, K);
    }
    // carpet
    r(0, hz, w, h - hz, '#4f6e52');
    for (let y = hz + 6; y < h; y += 10) r(0, y, w, 1, '#466448');
    r(0, hz, w, 1, K);
    // the stacks on both sides, two ranks deep (the nearer taller), spines in the game's own colours
    const stack = (x0, ww, top, bot) => {
      r(x0 - 1, top - 1, ww + 2, bot - top + 2, K);
      r(x0, top, ww, bot - top, WOOD[0]);
      r(x0, top, ww, 2, WOOD[1]);
      for (let y = top + 4; y + 10 < bot; y += 12) {
        r(x0 + 1, y + 9, ww - 2, 1, '#2e1c10');
        for (let x = x0 + 2; x + 2 < x0 + ww - 1; x += 3) {
          const q = (hash(x, y) >>> 0) % 8;
          r(x, y + 1 + (q % 2), 2, 8 - (q % 2), SPINE[q]);
        }
      }
    };
    stack(0, 70, 18, hz + 40);
    stack(w - 70, 70, 18, hz + 40);
    stack(84, 44, 40, hz + 10);
    stack(w - 128, 44, 40, hz + 10);
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz) {
    const key = kind + w + 'x' + h + (dark() ? 'n' : 'd');
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      paintAisle(c, w, h, hz);
      BG[key] = c;
    }
    return BG[key];
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r19a') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 120), 0, 0);
  });

  // ---------- the battlefield: the shelf, him beside it, what it holds out, the plain library under the noise ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE) {
        const im = ART.shelf[(BT.t >> 4) % ART.shelf.length];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r19a) return r;
    return [250, 160];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r19 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r19) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r19,
      k = r.m + '|' + r.pic + '|' + r.beat;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // what it holds out, drawn small: a sealed grey book, or an open hand, or him
  function heldThumb(x, y, w, h, kd) {
    R(x - 1, y - 1, w + 2, h + 2, K);
    R(x, y, w, h, '#2a2834');
    if (kd === 'sealed') {
      R(x + 8, y + 5, w - 16, h - 10, BK[1]);
      R(x + 8, y + 5, 3, h - 10, BK[0]);
      R(x + w - 14, y + Math.round(h / 2) - 2, 6, 4, BRASS[1]); // the clasp
    } else if (kd === 'asks') {
      R(x + 10, y + 8, w - 20, h - 14, '#f4f2ea'); // an open book, handed over
      R(x + Math.round(w / 2), y + 8, 1, h - 14, K);
      for (let i = 0; i < 3; i++) R(x + 13, y + 12 + i * 4, Math.round(w / 2) - 6, 1, '#8a8478');
    } else {
      R(x + Math.round(w / 2) - 4, y + 6, 8, 8, SKIN[1]);
      R(x + Math.round(w / 2) - 5, y + 4, 10, 3, '#5a3a24');
      R(x + Math.round(w / 2) - 7, y + 15, 14, h - 18, JKT[1]);
    }
  }
  function drawBoard() {
    const r = BT.r19,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r19hit = []);
    if (!BT.msg) {
      const rl = r.m === 1 ? TX.line1 : TX.line2;
      ctx.font = SMALL;
      const rw = Math.ceil(ctx.measureText(rl).width) + 10;
      R(3, 3, rw, 12, K);
      R(4, 4, rw - 2, 10, '#1e2230');
      txt(rl, 8, 6, '#e0d8ff', 'left', SMALL);
    }
    const P_ = unit();
    const fx = P_ ? foePos(P_)[0] : 250;
    // he stands beside it, reading; in the last movement he looks up as he says each thing
    blit(r.m === 2 && r.beat > 0 ? ART.look : ART.read, fx + 66, 160 - 84);
    if (b) {
      if (!BT.msg) heldThumb(Math.min(SW - 54, fx + 70), 46, 44, 30, b.kd);
      hits.push({ x: fx - 60, y: 8, w: 150, h: 124, kind: wantOf(b) });
    }
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r19t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, VIO[0]);
    R(bx + 1, by + bh - 2, bw - 2, 1, VIO[2]);
    txt('THE FEW', bx + 4, by + 3, VIO[2], 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'q' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = b.cap;
    const wc = b.kd === 'sealed' || b.kd === 'reach' ? '#d0c0f0' : '#f0d890';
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
  // taps: the plain box and the held thing pick what they ask for; the loud voice picks what it pushes (QUESTION)
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r19 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r19hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r19 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: a sealed book up close, the ending, the street ----------
  function drawScene() {
    const hz = Math.round(SH * 0.56);
    ctx.drawImage(bgCanvas('scene', SW, SH, hz), 0, 0);
    const cx = Math.round(SW / 2),
      top = hz - 112;
    if (RUN.st === 'look') {
      blit(RUN.flash === 'truth' ? ART.dim : ART.shelf[(RUN.t >> 4) % ART.shelf.length], cx - 60, top);
      if (RUN.pic === 'him' || !S().solved) blit(ART.read, cx + 66, top + 70);
      // the sealed book it holds out, with its title
      const k = RUN.flash === 'truth' ? null : RUN.pic;
      if (k) {
        const tx = Math.min(SW - 110, cx + 70),
          w = 100;
        R(tx - 1, 9, w + 2, 46, K);
        R(tx, 10, w, 44, BK[1]);
        R(tx, 10, 4, 44, BK[0]);
        R(tx + w - 10, 28, 8, 6, BRASS[1]);
        txt(k === 'him' ? 'HIM' : (FILES[k] && FILES[k].cap) || '', tx + 8, 14, '#1a1410', 'left', SMALL);
      }
    } else if (RUN.st === 'after') {
      const i = DLG && DLG.lines && DLG.lines[0] && /^He closes/.test(DLG.lines[0][1]) ? DLG.i : 99;
      if (i < 3) blit(i < 1 ? ART.shelf[0] : ART.dim, cx - 60, top);
      else drawCork(cx - 50, top + 30);
      if (i < 4) blit(ART.look, cx + 66, top + 70);
    } else if (RUN.st === 'street' && RUN.ending !== 'won') {
      // lost, or left: still in the library, down the aisle. The shelf at the far end with him at it; near you, the end of a
      // reading table, and (after a loss) a paper cup of water somebody set by your hand
      blit(ART.shelf[0], cx - 60, top);
      blit(ART.read, cx + 66, top + 70);
      const ty = SH - 78; // just above the dialogue box (SH - 64), below his boots
      R(-1, ty - 1, SW + 2, 14, K);
      R(0, ty, SW, 12, WOOD[1]);
      R(0, ty, SW, 2, WOOD[2]);
      R(0, ty + 12, SW, 1, K);
      R(24, ty + 13, 8, SH - ty - 13, WOOD[0]);
      R(SW - 32, ty + 13, 8, SH - ty - 13, WOOD[0]);
      if (RUN.ending === 'lost') {
        const qx = cx - 70,
          qy = ty - 14;
        R(qx - 1, qy - 1, 12, 16, K);
        R(qx, qy, 10, 14, '#f4f2ea');
        R(qx + 1, qy + 2, 8, 4, '#a8c0d8');
        R(qx + 8, qy, 2, 14, '#c8c4b4');
      }
    } else if (RUN.st === 'street') {
      R(0, 0, SW, SH, dark() ? '#1c2440' : '#a8bcd6');
      R(0, hz, SW, SH - hz, '#e8ecf2');
      R(0, hz, SW, 1, K);
      // the library's front, plain: brick, its glass doors, lit inside
      R(40, hz - 70, SW - 80, 70, K);
      R(41, hz - 69, SW - 82, 69, '#9a5a3a');
      for (let x = 60; x < SW - 70; x += 46) {
        R(x - 1, hz - 52, 26, 22, K);
        R(x, hz - 51, 24, 20, RUN.ending === 'won' ? '#f0d890' : '#c8c0a0');
      }
      R(cx - 15, hz - 40, 30, 40, K);
      R(cx - 14, hz - 39, 28, 39, '#a8c0d8');
      R(cx, hz - 39, 1, 39, K);
    } else blit(ART.dim, cx - 60, top);
  }
  // the community board, where the shelf stood: cork, pinned flyers (a mitten, a cat, a dinner plate), flat
  function drawCork(x, y) {
    R(x - 1, y - 1, 102, 72, K);
    R(x, y, 100, 70, WOOD[1]);
    R(x + 4, y + 4, 92, 62, '#c8985a');
    const fl = [
      [10, 10, '#f4f2ea'],
      [40, 8, '#f0d860'],
      [68, 14, '#a8d0f0'],
      [16, 38, '#f0b8c8'],
      [52, 40, '#f4f2ea'],
    ];
    for (const [fx, fy, c] of fl) {
      R(x + fx - 1, y + fy - 1, 22, 20, K);
      R(x + fx, y + fy, 20, 18, c);
      R(x + fx + 9, y + fy + 1, 2, 2, '#c83a3a');
      R(x + fx + 3, y + fy + 6, 14, 1, '#8a8478');
      R(x + fx + 3, y + fy + 10, 10, 1, '#8a8478');
    }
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

  // ================================================================== THE SHELF IN THE ROOM (drawn over the back wall)
  extend('roomWallFace', function (next, Fm, x, y) {
    if (!(ensure(Fm) && onShelf(x, y))) return next(Fm, x, y);
    try {
      next(Fm, x, y);
      if (x !== RM.shelf[1]) return; // the right-hand tile is drawn last, and draws the whole thing, 72 px wide
      const X = RM.shelf[0] * 24,
        Y = y * 24;
      if (S().solved) {
        // the community board on the back wall: cork, pinned flyers
        qp(K, X + 7, Y - 8, 58, 26);
        qp(WOOD[1], X + 8, Y - 7, 56, 24);
        qp('#c8985a', X + 10, Y - 5, 52, 20);
        [
          [12, -4, '#f4f2ea'],
          [24, -3, '#f0d860'],
          [38, -5, '#a8d0f0'],
          [50, -2, '#f0b8c8'],
          [18, 6, '#f4f2ea'],
          [42, 6, '#f4f2ea'],
        ].forEach(([fx, fy, c]) => {
          qp(K, X + fx, Y + fy, 10, 9);
          qp(c, X + fx + 1, Y + fy + 1, 8, 7);
          qp('#c83a3a', X + fx + 4, Y + fy + 1, 2, 1);
        });
        return;
      }
      // the grey shelf: taller than the others, going back further than the wall, with its cord and its card
      const sh = (c, dx, dy, w, h) => qp(c, X + dx, Y + dy, w, h);
      sh(VIO[0], 10, -36, 52, 58);
      sh(K, 13, -34, 46, 56);
      sh(GRY[1], 14, -33, 44, 54);
      sh(GRY[2], 14, -33, 44, 2);
      sh(GRY[2], 14, -33, 2, 54);
      sh(GRY[0], 56, -33, 2, 54);
      sh('#2a2834', 17, -30, 38, 48);
      sh('#1e1c26', 20, -28, 32, 44);
      sh('#141220', 24, -26, 24, 40);
      for (let r = 0; r < 5; r++) {
        const yy = -30 + r * 9;
        sh(GRY[0], 17, yy + 8, 38, 1);
        for (let i = 0; i < 12; i++) sh(BK[(i + r) % 3], 18 + i * 3, yy + 2 + ((i + r) % 2), 2, 6 - ((i + r) % 2));
      }
      // the cord on its brass posts, and the card
      sh(BRASS[1], 8, 4, 3, 18);
      sh(BRASS[1], 61, 4, 3, 18);
      sh(BRASS[2], 8, 4, 1, 18);
      sh(BRASS[2], 61, 4, 1, 18);
      for (let i = 0; i < 50; i++) sh(CORD[1], 11 + i, 8 + Math.round(Math.sin((i / 50) * Math.PI) * 4), 1, 2);
      sh(K, 31, 11, 11, 7);
      sh(BRASS[1], 32, 12, 9, 5);
      sh(BRASS[2], 32, 12, 9, 1);
    } catch (e) {
      note(e);
    }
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
  // the shelves nearest it have gone grey: no titles, no numbers (until it lets go)
  extend('roomProp', function (next, Fm, t, x, y) {
    const r = next(Fm, t, x, y);
    try {
      if (t === 'K' && ensure(Fm) && greyNear(x, y)) {
        const X = x * 24,
          Y = y * 24;
        for (let rr = 0; rr < 4; rr++) {
          const sy = Y - 11 + rr * 8;
          qp(GRY[0], X + 1, sy + 1, 22, 5);
          for (let i = 0; i < 7; i++) qp(BK[(i + rr + x) % 3], X + 1 + i * 3, sy + 1 + ((i + rr) % 2), 2, 5 - ((i + rr) % 2));
        }
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  // the people: the game's own look generator (SPR), looks made here; each faces where they are looking
  const LOOKS = {};
  function myFolk(next, who, cx, by, t, dir, moving) {
    if (typeof who === 'string' && who.slice(0, 5) === 'r19a_' && P[who.slice(5)]) {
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
  // folks.js puts the plain drawFolk back in when the page has loaded; wrap it after that
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hookFolk);
  else hookFolk();

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'THE SECRET SHELF';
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
    ask('(Test) The secret shelf, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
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

  // ================================================================== THE DOORS (window.DRAFT_R19_STORY_A)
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
        const ready = m && m.lvl === 'cmd' && m.r19 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r19open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r19,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r19 !== want));
            else i = m.list.findIndex(x => x.r19 === want);
          } else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          else i = m.list.findIndex(x => x.r19 === policy);
          m.i = i;
          if (m.list[i].r19 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r19 ? BT.r19.m : null, flat: RUN.flatMax };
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
      place: 'the Antigo Public Library, 617 Clermont Street (open Mon-Thu 9-8, Fri 10-5:30, Sat 10-2)',
      room: () => (RM ? { ex: RM.ex, shelf: RM.shelf.slice(), s300: RM.s300 && RM.s300.slice(), cells: JSON.parse(JSON.stringify(RM.cells)) } : null),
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
    _test: { RUN, P, S, FILES, SHORT, wordsRule, words, talk, teach, shelfTalk, lookInto, look300, libTalk, enterFight, fight, simFight, board, here, integrate, caught, hr, today, open, plan, RM: () => RM },
  });
  window.DRAFT_R19_STORY_A = D;
  return D;
})();
