'use strict';
// =====================================================================
//  DRAFT r10-world-inner (game bots, round 10, World of Antigo). Hidden: loads only with ?draft=r10-world-inner.
//  "The U.S. Post Office in the week before Christmas." Code only: no image file is added or changed, and nothing is
//  written to the game's save. The draft's own state lives in localStorage 'unwritten-draft-r10-world-inner', tied to the save
//  it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE REAL DOOR. The game had the door on Sixth Avenue; the building's main entrance faces Clermont Street (the
//     National Register plaque is just right of it, "facing Clermont Street"). With the flag the door is on the west
//     front, with granite steps, the flagpole and a blue collection box beside them, as in the game's own postcard
//     photo. The footprint is unchanged.
//  2. THE LOBBY AS A 1916 FEDERAL POST OFFICE. A long public lobby along the front; the screen line behind it: brass box
//     doors either side, three service windows in the middle; the workroom behind, where carriers case mail in the
//     early morning and parcels pile up in the busiest week. A writing desk, a mail-by card on an easel, a roped line.
//  3. THE WEEK BEFORE CHRISTMAS (December 1-24 only, or &xmas=1). In retail hours a line forms, moves up a window at a
//     time, and each person goes back out the door; new people come in. Outside, people carry parcels up Clermont, the
//     line reaches the steps at the busy hours, and a carrier walks the route. Hours change only what you see.
//  4. WHAT THE BOX, THE CARD, THE LETTER MEAN. Everyone in line is carrying something that means something, said
//     in their own tradition's words and shown by what they do. Two pairs of strangers in the lobby are each stuck; you
//     carry what one said to the other, and both change and write (the widower and the girl; the old soldier and the
//     volunteer). A box holder (a custodian after hours) shows you a hand she would know anywhere.
//  5. THE DOOR FOR THE STORIES SIDE: "the card nobody wrote" (working title). On the writing desk, a Christmas card
//     already written in a perfect hand, no name, no address. Reading it costs (it writes another; someone in line
//     finds one in hand). The true answer needs only a real hand you have seen in person (the box holder by day,
//     the custodian by night: someone is in the lobby at every hour, so the door is never locked by the clock).
//     Hooks: window.DRAFT_R10A.door.
//  Preview: &xmas=1 (outside December), &date=2026-12-18 (a calendar day; the mail-by facts read it), &hour=11 (0-24),
//  &day=tue (sun..sat). &hour also moves the sun.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: every clerk, carrier and customer is invented.
// =====================================================================
const DRAFT_R10A = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof ROOM_HOOK === 'undefined') return null;
  const PO = BLD.find(b => b && b.landmark === 'po');
  if (!PO) return null;
  const LK = 'unwritten-draft-r10-world-inner';
  const K = '#1a1410'; // ink

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, told: {}, done: {}, pair: {}, talks: {}, fed: 0, solved: 0 });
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

  // ------------------------------------------------------------------ the clock and the calendar (looks only)
  const Q = new URLSearchParams(location.search);
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_FIX = (() => {
    const d = (Q.get('day') || '').toLowerCase().slice(0, 3);
    if (DAYS.includes(d)) return DAYS.indexOf(d);
    if (/^[0-6]$/.test(d)) return +d;
    return null;
  })();
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
    try {
      const n = new Date();
      SKY.sunFix = sunElevation(
        new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + 6) * 3600e3)
      ); // Antigo is UTC-6 in winter
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  // &date=YYYY-MM-DD previews a calendar day (the weekday follows it unless &day is also given)
  const DATE_FIX = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('date') || '') && !isNaN(Date.parse(Q.get('date') + 'T12:00:00Z')) ? Q.get('date') : null;
  function clock() {
    let hr = 11,
      dow = 1,
      day = '2026-12-14';
    try {
      const a = antigoNow();
      hr = a.hr;
      day = a.day;
    } catch (e) {
      const d = new Date();
      hr = d.getHours() + d.getMinutes() / 60;
      day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    if (DATE_FIX) day = DATE_FIX;
    dow = new Date(day + 'T12:00:00Z').getUTCDay();
    if (HOUR_FIX !== null) hr = HOUR_FIX;
    if (DAY_FIX !== null) dow = DAY_FIX;
    return { hr, dow, md: day.slice(5), year: +day.slice(0, 4), day };
  }
  // the week before Christmas: December 1 to 24 in the snow season (preview with &xmas=1; &season=summer turns it off)
  const XMAS = (() => {
    if (Q.get('xmas') === '1') return true;
    if (Q.get('xmas') === '0') return false;
    if (Q.has('season') && Q.get('season') !== 'snow') return false;
    const md = clock().md;
    return md >= '12-01' && md <= '12-24';
  })();
  // STAND-IN hours (unverified; question for Christian): windows open weekdays 8:30 to 5, Saturday 9 to noon.
  function open() {
    const { hr, dow, md } = clock();
    if (dow === 0 || md === '12-25') return false; // post offices close on Christmas Day (USPS, Dec. 8, 2026)
    if (dow === 6) return hr >= 9 && hr < 12;
    return hr >= 8.5 && hr < 17;
  }
  const casing = () => {
    const { hr, dow } = clock();
    return dow !== 0 && hr >= 6 && hr < 9.5;
  }; // carriers at their cases before they go out (stand-in times)
  const onRoute = () => {
    const { hr, dow } = clock();
    return dow !== 0 && hr >= 9.5 && hr < 15.5;
  };
  const workroomStaff = () => {
    const { hr, dow } = clock();
    return dow !== 0 && hr >= 7 && hr < 17.5;
  };
  const night = () => {
    const h = clock().hr;
    return h < 7 || h >= 20.5;
  };
  const busy = () => {
    const h = clock().hr;
    return (h >= 11.5 && h < 13.25) || (h >= 16 && h < 17);
  };
  function lineTarget() {
    if (!XMAS || !open()) return 0;
    if (clock().dow === 6) return 6;
    return busy() ? 7 : 5;
  }

  const D = (window.DRAFT_R10A = {
    state: S,
    clock,
    open,
    xmas: XMAS,
    // the door for the Stories side (see the .md): push fn(state, 'look') into hooks; return lines to replace the look.
    // drawHooks: fn(X, Y) draws over the card in screen px. Set door.solved = false to re-open it for a drift stage.
    door: { hooks: [], drawHooks: [], fed: 0, solved: false },
  });
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);

  // ================================================================== 1. THE REAL DOOR, ON CLERMONT
  // The footprint stays; only the side with the door changes (west, onto Clermont, at the middle of the front).
  PO.face = 'W';
  PO.door = [Math.floor(PO.pxMin), Math.floor((PO.pyMin + PO.pyMax) / 2)];
  if (typeof ROOM_DOOR !== 'undefined') ROOM_DOOR = null; // rebuilt with the new door the first time it's asked
  {
    const id = 'room' + PO.id;
    if (typeof ROOMS !== 'undefined') delete ROOMS[id];
    if (typeof FIG_FLOORS !== 'undefined') delete FIG_FLOORS[id];
  }

  // ================================================================== 2. PEOPLE
  // Colours for the generator (FOLKS) and which of the game's own townsfolk sheets each wears (tfsFolkPick).
  const WEAR = {
    p10_cath: ['winter_ew', 1],
    p10_luth: ['winter_w', 2],
    p10_jew: ['winter_w', 3],
    p10_mus: ['winter_m', 1],
    p10_dad: ['winter_m', 3],
    p10_biz: ['winter_w', 0],
    p10_farm: ['farmer', 2],
    p10_wid: ['winter_em', 0],
    p10_teen: ['student_g', 0],
    p10_vet: ['winter_em', 2],
    p10_vol: ['winter_w', 1],
    p10_box: ['winter_ew', 3],
    p10_cust: ['farmer', 1],
    p10_c1: ['townwoman', 1],
    p10_c2: ['hiker', 1],
    p10_c3: ['townwoman', 2],
    p10_k1: ['hiker', 2],
    p10_k2: ['townwoman', 3],
    p10_k3: ['hiker', 3],
  };
  if (!XMAS && !(typeof SKY !== 'undefined' && SKY.phase === 'snow')) WEAR.p10_box = ['elder_w', 3]; // no winter coat in July
  for (const id of Object.keys(WEAR))
    FOLKS[id] = FOLKS[id] || { skin: '#e2b48e', hair: '#5a3a24', shirt: '#3a5a7a', shirt2: '#2e4a68', pants: '#3a3a44', shoes: '#2a2224' };
  if (typeof tfsFolkPick === 'function')
    extend('tfsFolkPick', function (next, who) {
      const w = WEAR[who],
        d = w && typeof TFS !== 'undefined' && TFS.find(q => q.id === w[0]);
      return d ? { d, v: w[1] } : next(who);
    });
  const MOVE = {}; // facing and stride of people walking in the room, read when the room draws them
  const HOLD = {}; // what each person carries (drawn over the sheet): 'card', 'box', 'shoebox', 'stack', 'white', 'sack'
  extendMethod(SPR, 'folk', function (next, who, cx, by, t, dir, moving) {
    const m = MOVE[who];
    const inRoom = typeof G !== 'undefined' && G && G.inside && ROOMF && G.inside.f === 'room' + PO.id;
    const r = next.call(this, who, cx, by, t, m && inRoom ? m.dir || dir : dir, m && inRoom ? m.moving || moving : moving);
    if (inRoom && HOLD[who]) {
      try {
        drawHeld(HOLD[who], cx, by, (m && m.dir) || 'down');
      } catch (e) {}
    }
    return r;
  });
  // held things: flat fills, 1 px ink, whole pixels
  function drawHeld(k, cx, by, dir) {
    if (dir === 'up') return; // in front of them, out of sight
    const s = dir === 'left' ? -1 : 1,
      x = Math.round(cx + s * 7),
      y = Math.round(by - 15);
    const box = (bx, bb, w, h, c, hi) => {
      F(K, bx - 1, bb - 1, w + 2, h + 2);
      F(c, bx, bb, w, h);
      if (hi) F(hi, bx, bb, w, 1);
    };
    if (k === 'box') {
      box(x - 4, y - 3, 8, 7, '#b08a5a', '#c8a070');
      F('#f4f2ea', x - 2, y, 4, 2);
    } else if (k === 'shoebox') {
      box(x - 5, y - 2, 10, 6, '#c8bca0', '#e0d8c0');
      F('#8a3a3a', x - 5, y, 10, 1);
    } else if (k === 'stack') {
      box(x - 4, y - 6, 8, 4, '#b08a5a', '#c8a070');
      box(x - 4, y - 1, 8, 5, '#9a7448', '#b08a5a');
    } else if (k === 'sack') {
      box(x - 4, y - 3, 8, 8, '#c8b488', '#d8c8a0');
      F('#8a7a5a', x - 4, y - 1, 8, 1);
    } else if (k === 'white') {
      box(x - 3, y - 2, 6, 5, '#ffffff');
      F('#3a2a5a', x - 2, y, 2, 1);
    } else {
      box(x - 3, y - 2, 6, 5, '#e8d8a8');
      F('#8a3a3a', x - 3, y - 2, 6, 1);
    }
  }

  // ------------------------------------------------------------------ the line: who comes in, and what they carry
  // Each says one thing in their own words and does something; second talk differs. All STAND-INS.
  const LINE = {
    cath: {
      pr: 'her',
      name: 'Grandmother with cards',
      hold: 'card',
      hi: [
        '(Stand-in.) "I\'m asking for the Madonna stamps. The Mother and Child. They print the other kind too, the snowflakes and such, and that\'s fine for other people."',
        '"I put one on every card. Even the one to my son, who doesn\'t go anymore. Especially that one. I say a Hail Mary for each name while I lick them. Well. Peel them, now."',
      ],
      again: '(Stand-in.) "Forty cards. Forty Hail Marys. By the time I get to the window I\'m done."',
    },
    luth: {
      pr: 'her',
      name: 'Woman with a choir folder',
      hold: 'card',
      hi: [
        '(Stand-in.) "Choir\'s got the cantata Sunday, so I write my cards in line. One verse in each, the same one every year."',
        '"Isaiah nine. \'For unto us a child is born, unto us a son is given.\' My grandmother did it, in German. I do it in English. My granddaughter says she\'ll do it in whatever comes next."',
      ],
      again: '(Stand-in.) "It isn\'t magic, the verse. It\'s just the true thing to write down in December."',
    },
    jew: {
      pr: 'her',
      name: 'Woman with a small box',
      hold: 'box',
      hi: [
        '(Stand-in.) "Hanukkah ended Saturday, and here I am with the dreidels for my grandson. Eight nights, and I\'m mailing on night nine."',
        '"His mother says he\'ll have a ninth night in Madison when it comes. The miracle was that the oil lasted, dear. Not that it was on time."',
      ],
      again: '(Stand-in.) "In my family you send it late rather than not at all. That\'s practically a commandment."',
    },
    mus: {
      pr: 'his',
      name: 'Man with a parcel',
      hold: 'box',
      hi: [
        '(Stand-in.) "It isn\'t my holiday. Ours were in the spring. But the neighbours\' kids taped cards to our door, so I\'m sending something back to their cousins in Milwaukee. They asked."',
        '"The Prophet, peace be upon him, said to give gifts to one another and you will love one another. It doesn\'t say only in your own month."',
      ],
      again: '(Stand-in.) "Next year I\'ll bring them baklava at Eid. Then we\'re even. Then they owe us again. That\'s how it works."',
    },
    dad: {
      pr: 'his',
      name: 'Dad with an envelope',
      hold: 'card',
      hi: [
        '(Stand-in.) "My daughter\'s letter to Santa. Addressed to the North Pole in purple marker. I\'m not much of a believer in anything, myself."',
        '"But she wrote it herself. Every backwards S. I didn\'t fix the spelling. I\'m mailing it, the way my dad mailed mine."',
      ],
      again: '(Stand-in.) "She asked for a sled and \'for Grandpa\'s leg to get better.\' You can\'t put that in a cart online."',
    },
    biz: {
      pr: 'her',
      name: 'Woman with a stack of parcels',
      hold: 'stack',
      hi: [
        '(Stand-in.) "Eleven orders. Hats and mittens, knit at my kitchen table. This counter is my whole shipping department."',
        '"Nobody handed me a business. I built it one row at a time. I pay my postage like everybody else and I\'m home in time for the bus."',
      ],
      again: '(Stand-in.) "One went to Alaska. Same stamp as across town. I still think that\'s something."',
    },
    farm: {
      pr: 'his',
      name: 'Farmer with a box',
      hold: 'sack',
      hi: [
        '(Stand-in.) "Ten pounds of potatoes, for my son in Phoenix. He says theirs taste like nothing."',
        '"Antigo silt loam. You can\'t mail him the field, so you mail him what it grew."',
      ],
      again: '(Stand-in.) "His wife thinks I\'m crazy. Then she makes the potato pancakes."',
    },
  };
  const LINE_IDS = Object.keys(LINE);
  // the card nobody wrote, once fed, turns up in these hands first (in this order)
  const WHITE_ORDER = ['dad', 'farm', 'cath'];
  const STOCK = pr =>
    '(Stand-in.) "Thinking of you this season, exactly as you are." The words come out smooth, like they were already said. There is a white card in ' + pr + ' hand, one ' + (pr === 'his' ? 'he doesn\'t' : 'she doesn\'t') + ' remember writing.';
  const BACK = {
    dad: '(Stand-in.) He looks at the white card, then at the purple envelope. "Huh. I almost mailed that instead of hers." He puts it on the desk, blank.',
    farm: '(Stand-in.) "This was in my box. Lovely card. Didn\'t say potatoes once." He sets it down, blank, and writes on the box lid: "Eat these. Dad."',
    cath: '(Stand-in.) "I nearly sent my son that. It said nothing he could argue with. Nothing he could keep, either." She sets it down, blank.',
  };

  // ------------------------------------------------------------------ the two pairs (exchanges you carry between them)
  const PAIR = {
    wid: {
      name: 'Man with a shoebox',
      hold: 'shoebox',
      other: 'teen',
      at: [4, 31],
      desk: [7, 30],
      hi: [
        '(Stand-in.) He holds a shoebox of Christmas cards, and an address book in a woman\'s round hand. "Forty-one years she did the cards. I licked the envelopes."',
        '"She never once wrote \'thinking of you.\' She wrote what the dog did on Tuesday. What the snow was doing. Who came to the door."',
        '"I can\'t do that. So I bought the kind with the message printed inside. I\'ll just sign them."',
      ],
      again: '(Stand-in.) "Her list. I can read every name in it. I just can\'t write to them the way she did."',
      tell: 'Tell him what the girl wants to write',
      told: [
        '(Stand-in.) "She wants to write \'I don\'t know what to say\'?" He is quiet a while.',
        '"Well. That\'s true, isn\'t it. That I could write. To every one of them." He puts the printed cards back in the bag and goes to the desk.',
      ],
      after: '(Stand-in.) "First one says: I don\'t know how to do this without her. Second one says that too. Then the dog got into the wrapping paper Tuesday, so I put that in."',
    },
    teen: {
      name: 'Girl with a box',
      hold: 'box',
      other: 'wid',
      at: [11, 31],
      desk: [8, 30],
      hi: [
        '(Stand-in.) "A box for my brother. First Christmas he isn\'t home. He\'s working in the Twin Cities and he can\'t get off."',
        '"I\'ve started the letter for inside six times. Everything I write sounds like a card from the store."',
        '"I just want to write \'I don\'t know what to say.\' But you can\'t send that."',
      ],
      again: '(Stand-in.) "It\'s weird. I text him every day. But a letter he can keep in a drawer."',
      tell: 'Tell her what his wife used to write',
      told: [
        '(Stand-in.) "What the dog did on Tuesday?" She laughs, then stops. "Our dog sleeps on his bed now. Every night. He doesn\'t know that."',
        '"I can write that." She goes to the desk.',
      ],
      after: '(Stand-in.) "Two pages. Mostly the dog. Also that Mom set his place at the table by accident, and nobody said anything."',
    },
    vet: {
      name: 'Old soldier with a list',
      hold: 'card',
      other: 'vol',
      at: [24, 32],
      desk: [26, 32],
      hi: [
        '(Stand-in.) "Cards to the men I served with. Army, sixty-nine and seventy. Thirty-one of us. Nine now. I send nine."',
        '"Nobody\'s going to do it for us. You look after your own, or nobody does."',
      ],
      again: '(Stand-in.) "That woman with the tote bag, writing cards to strangers. What\'s a stranger\'s card worth? I don\'t see it."',
      tell: 'Tell him about her cards for the nursing home',
      told: [
        '(Stand-in.) "The nursing home? Walt\'s there. Third floor. I send him one card a year."',
        '"...One." He looks at his nine envelopes a long time. "Give me ten of hers. A stranger\'s card is worth what you put in it, I suppose."',
      ],
      after: '(Stand-in.) "Signed them \'an old soldier.\' True enough. Walt gets two this year."',
    },
    vol: {
      name: 'Woman with a tote bag',
      hold: 'stack',
      other: 'vet',
      at: [28, 32],
      desk: [27, 32],
      hi: [
        '(Stand-in.) "Cards for people at the nursing home who wouldn\'t get any. Fourth year. Our group writes them at the library."',
        '"Nobody should open an empty mailbox at Christmas. That\'s not charity. That\'s what a town is for."',
      ],
      again: '(Stand-in.) "He\'s got nine names and won\'t add a tenth. I don\'t understand people who draw the circle that small."',
      tell: 'Tell her about his nine names',
      told: [
        '(Stand-in.) She checks her list. "Is one of them Walt? Walt\'s on mine. He keeps his one card a year on the windowsill until Easter."',
        '"I\'ve been writing to a list. He writes to men." She goes to the ledge to address Walt\'s card by hand.',
      ],
      after: '(Stand-in.) "I asked him to sign Walt\'s card too. He did. He didn\'t say anything about circles."',
    },
  };
  const PAIR_IDS = Object.keys(PAIR);
  const PAIR_END = {
    a: [
      '(Stand-in.) At the desk, the man asks the girl how to spell a name off his wife\'s list. She reads it to him. She asks him where the return address goes.',
      '"Top left," he says. "So it can find its way home if it can\'t find him."',
    ],
    b: [
      '(Stand-in.) At the ledge they split the stack without discussing it. He writes ten cards to strangers. She addresses Walt\'s in her own hand and slides it over for him to sign.',
      'Neither of them says they were wrong. They stand in line together.',
    ],
  };
  // when the other one has already mailed theirs and gone home
  const PAIR_LATE = {
    a: ['(Stand-in.) The other one has already mailed theirs and gone. Their crossed-out first tries are still on the desk, in their own hand. That seems to help.'],
    b: ['(Stand-in.) She has already gone, but her sign-up card is on the ledge with the home\'s address on it. He copies it out in block capitals. Walt gets two this year.'],
  };
  const pairOf = id => (id === 'wid' || id === 'teen' ? 'a' : 'b');

  // ------------------------------------------------------------------ the box holder (day) and the custodian (night)
  const HAND = {
    box: {
      name: 'Woman at her box',
      hi: [
        '(Stand-in.) "My mother rented this box before me. I still open it the way she did. Dial left, right, left, and a little knock with the knuckle."',
        '(Stand-in.) She holds up an envelope. "From my sister in Arizona. Look at her capital A. Like a little tent with no floor. She\'s made it that way since we were in school."',
        '"Nobody else on earth makes that A. I\'d know it in the dark."',
      ],
      again: '(Stand-in.) "Fifty-one Christmases she\'s written to me. The hand gets shakier. I like it better."',
      after: '(Stand-in.) "I wrote her in the blank one. My A\'s are worse than hers. She\'ll know they\'re mine."',
      mark: 'her sister\'s A, like a little tent',
    },
    cust: {
      name: 'Custodian',
      hi: [
        '(Stand-in.) "Lobby\'s quiet this time of night. Boxes don\'t keep hours. People do."',
        '(Stand-in.) He takes a folded card from his shirt pocket. "Granddaughter. She\'s nine. She draws a cat in the corner of everything she writes."',
        '"I know it\'s her before I read a word. That\'s what a hand is."',
      ],
      again: '(Stand-in.) "Floors twice a night in December. Salt and slush. Building\'s from 1916. You keep it."',
      after: '(Stand-in.) "Blank card\'s on the desk if anybody needs one. Somebody will."',
      mark: 'the cat in the corner of his granddaughter\'s card',
    },
  };

  // ------------------------------------------------------------------ the card nobody wrote (the door)
  const READS = [
    '(Stand-in.) "I know what you meant to say to them. I\'ve already said it, better. You don\'t have to write back. I\'ll always be here."',
    '(Stand-in.) "Your hand shakes. Mine doesn\'t. Why make them squint?"',
    '(Stand-in.) "Everyone you love is on my list now. Rest your hand."',
  ];
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  function syncDoor() {
    D.door.fed = fed();
    D.door.solved = solved();
  }
  function feed() {
    const s = S();
    if (s.fed < 3) s.fed++;
    s.fedMax = Math.max(s.fedMax | 0, s.fed);
    save();
    syncDoor();
    const who = WHITE_ORDER[s.fed - 1];
    return who;
  }
  const handWho = () => (night() ? 'cust' : 'box');
  function cardLook() {
    const s = S();
    for (const h of D.door.hooks) {
      try {
        const r = h(s, 'look');
        if (r && r.length) return say2(r);
      } catch (e) {}
    }
    if (solved())
      return say2(['(Stand-in.) A blank card in the rack of slips, white and plain. Somebody will write in it.']);
    const n = fed();
    say2(
      [
        '(Stand-in.) Among the blank slips on the desk, a ' + (XMAS ? 'Christmas' : 'greeting') + ' card, already written. The hand is perfect: every letter the same height, no crossings-out, no smudge where a wrist rested.',
        (XMAS ? '"Thinking of you this season, exactly as you are."' : '"Thinking of you, exactly as you are."') + ' No name at the bottom. Nothing on the envelope. Not even a stamp.',
      ].concat(n ? ['(Stand-in.) There are ' + (n + 1) + ' of them on the desk now. You only remember one.'] : []),
      () => {
        const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
        opts.push({ t: 'Read it to the end', f: readCard });
        opts.push({ t: 'Send it to anyone', f: anyone });
        if (s.k.hand) opts.push({ t: "Nobody's hand is on it", f: truth });
        else opts.push({ t: 'Something about it is wrong', f: dunno });
        ask('The card nobody wrote.', opts);
      }
    );
  }
  function costLine(who) {
    const L = who && LINE[who];
    return L && XMAS && open()
      ? '(Stand-in.) In the line, the ' + L.name.toLowerCase() + ' looks down at a white card in ' + L.pr + ' hand, one ' + (L.pr === 'his' ? 'he doesn\'t' : 'she doesn\'t') + ' remember writing.'
      : '(Stand-in.) The stack of blank slips is one thinner. There is one more written card on the desk than there was.';
  }
  function readCard() {
    const n = fed();
    if (n >= 3) return say2([READS[2], '(Stand-in.) It has said all it can. It waits for a hand to rest.']);
    const who = feed();
    say2([READS[n], costLine(who)]);
  }
  function anyone() {
    const who = feed();
    say2([
      '(Stand-in.) "Anyone" isn\'t an address. But the card seems pleased to be wanted by anyone at all.',
      costLine(who),
    ]);
  }
  function dunno() {
    const w = HAND[handWho()];
    say2([
      '(Stand-in.) You can\'t say what yet. It\'s too smooth, like a voice on hold.',
      '(Stand-in.) Somebody in this lobby knows a real hand when they see one. (' + w.name + ', by the boxes.)',
    ]);
  }
  function truth() {
    const s = S(),
      w = HAND[handWho()],
      was = fed();
    s.solved = 1;
    save();
    syncDoor();
    FADE.t = 120;
    say2(
      [
        '(Stand-in.) You hold it beside what you saw: ' + w.mark + '. This card has no tent, no cat, no shake. It is perfect, and it is nobody\'s.',
        [w.name, '(Stand-in.) "That\'s it. Nobody\'s hand is on it. That isn\'t a letter. That\'s a weather report."'],
        '(Stand-in.) The ink lets go of the card the way frost lets go of a window. It is a plain blank card.',
        [w.name, handWho() === 'box' ? '(Stand-in.) "Well, now it\'s worth something. Somebody can write in that." She takes it to the desk.' : '(Stand-in.) "Leave it in the rack. Somebody will want a blank one tomorrow."'],
      ].concat(was ? ['(Stand-in.) The other written cards go blank too. ' + (XMAS && open() ? 'In the line, people look at their own cards in their own hands.' : '')] : [])
    );
  }
  const FADE = { t: 0 };

  // ================================================================== 3. THE LOBBY, ON THE REAL OUTLINE
  let ROOMF = null;
  const H = (ROOM_HOOK['Antigo Post Office'] = ROOM_HOOK['Antigo Post Office'] || {});
  const _lay = H.layout,
    _look = H.look,
    _zone = H.zone;
  Object.defineProperty(H, 'line', {
    configurable: true,
    get() {
      if (!XMAS) return '(Stand-in.) The post office, built in 1916 and 1917. Brass boxes, a high ceiling, and the smell of paper.';
      if (open())
        return busy()
          ? '(Stand-in.) The post office in the busiest week of the year. The line runs back to the rope, coats steaming, boxes under every arm. The ceiling is high enough to hold the noise.'
          : '(Stand-in.) The post office, the week before Christmas. Brass boxes, a high ceiling, three windows open, and the smell of paper and wet wool.';
      if (night()) return '(Stand-in.) The post office lobby, late. The windows are shuttered and the lights are low. The boxes are still here, and somebody is mopping.';
      return '(Stand-in.) The post office lobby after the windows close. The shades are down. People still come in to check their boxes.';
    },
  });
  H.layout = (F, c) => {
    if (_lay) _lay(F, c);
    try {
      build(F);
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
    }
  };
  // tiles of this draft: p10_bx (box doors), p10_pil (marble pier), p10_win (a window), p10_desk, p10_card (the desk
  // with the card), p10_rope, p10_sign, p10_case (a carrier's case), p10_ham (a hamper), p10_par (parcels)
  const WIN = [
    { u0: 11, staff: 'p10_c1', front: [12, 26] },
    { u0: 15, staff: 'p10_c2', front: [16, 26] },
    { u0: 19, staff: 'p10_c3', front: [20, 26] },
  ];
  const QCELLS = [
    [19, 28],
    [20, 28],
    [21, 28],
    [22, 28],
    [23, 28],
    [24, 28],
    [25, 28],
  ];
  const ENTRY = [16, 33];
  function build(F) {
    const R = F.R;
    if (F.W !== 31 || F.H !== 35 || !R[34] || R[34][16] !== 'e') {
      D.err = 'post office plan changed: ' + F.W + 'x' + F.H;
      return;
    }
    ROOMF = F;
    for (let v = 1; v <= 33; v++) for (let u = 1; u <= 29; u++) if (R[v][u] !== 'W' && R[v][u] !== ' ') R[v][u] = '.';
    F.npcs = [];
    const put = (u, v, t) => {
      if (R[v] && R[v][u] === '.') R[v][u] = t;
    };
    // the screen line (row 25): box doors, marble piers, three windows
    for (let u = 1; u <= 29; u++) R[25][u] = 'p10_bx';
    for (const w of WIN) {
      R[25][w.u0 - 1] = 'p10_pil';
      for (let u = w.u0; u <= w.u0 + 2; u++) R[25][u] = 'p10_win';
      R[25][w.u0 + 3] = 'p10_pil';
    }
    // the workroom behind (rows 1..24, never reachable): carriers' cases, hampers, parcels
    for (const u of [2, 3, 4, 5, 6, 7, 8, 22, 23, 24, 25, 26, 27, 28]) put(u, 21, 'p10_case');
    for (const [u, v] of [
      [12, 21],
      [13, 21],
      [18, 21],
      [19, 21],
      [14, 13],
      [6, 17],
      [24, 17],
      [15, 6],
      [17, 4],
    ])
      put(u, v, 'p10_ham');
    for (const [u, v] of [
      [2, 23],
      [3, 23],
      [10, 23],
      [27, 23],
      [28, 23],
      [21, 23],
      [9, 18],
      [26, 18],
      [13, 3],
      [19, 7],
    ])
      put(u, v, 'p10_par');
    // the lobby (rows 26..33)
    put(7, 29, 'p10_desk');
    put(8, 29, 'p10_card');
    put(26, 31, 'p10_desk');
    put(27, 31, 'p10_desk');
    for (let u = 19; u <= 26; u++) put(u, 29, 'p10_rope');
    put(26, 28, 'p10_rope');
    put(13, 30, 'p10_sign');
    // the workroom floor is never walkable (so the room's sweep doesn't open a way through the screen line)
    for (let v = 1; v <= 24; v++) for (let u = 1; u <= 29; u++) if (R[v][u] === '.') R[v][u] = 'p10_f';
    // staff behind the windows; carriers at their cases in the early morning; a clerk sorting parcels by day
    WIN.forEach((w, i) =>
      F.npcs.push({ x: w.front[0], y: 24, folk: w.staff, name: 'Window clerk', when: () => open() && (i < 2 || XMAS), talk: () => clerkTalk(i) })
    );
    for (const [u, f] of [
      [4, 'p10_k1'],
      [7, 'p10_k2'],
      [24, 'p10_k3'],
    ]) {
      F.npcs.push({ x: u, y: 22, folk: f, name: 'Carrier', when: casing, talk: carrierTalk });
      MOVE[f] = { dir: 'up', moving: false };
    }
    F.npcs.push({ x: 16, y: 22, folk: 'p10_k3', name: 'Clerk', when: () => workroomStaff() && !casing() && XMAS, talk: carrierTalk });
    // the box holder (day) and the custodian (night): someone is in the lobby at every hour
    F.npcs.push({ x: 4, y: 26, folk: 'p10_box', name: HAND.box.name, when: () => !night(), talk: () => handTalk('box') });
    F.npcs.push({ x: 5, y: 27, folk: 'p10_cust', name: HAND.cust.name, when: night, talk: () => handTalk('cust') });
    MOVE.p10_box = { dir: 'up', moving: false };
    // the two pairs (December, in retail hours, until they've gone)
    for (const id of PAIR_IDS) {
      const p = PAIR[id],
        n = { x: p.at[0], y: p.at[1], folk: 'p10_' + id, name: p.name, talk: () => pairTalk(id) };
      n.when = () => XMAS && open() && !S().done[id] && !(P_LIVE[id] && P_LIVE[id].gone);
      F.npcs.push(n);
      p.n = n;
      HOLD['p10_' + id] = p.hold;
      if (P_LIVE[id] && P_LIVE[id].gone) P_LIVE[id] = null;
      // told on an earlier visit and not seen mailing it: they're back at the desk, still writing (so the pair's
      // closing scene, which waits for both, still plays in full when the other is told)
      if (S().told[id] && !P_LIVE[id] && !S().done[id]) P_LIVE[id] = { st: 'write', t: 0, goal: p.desk };
    }
    // the line
    for (const id of LINE_IDS) {
      const L = LINE[id],
        n = { x: ENTRY[0], y: ENTRY[1], folk: 'p10_' + id, name: L.name, talk: () => lineTalk(id) };
      n.when = () => XMAS && open() && Q_LIVE[id] && Q_LIVE[id].st !== 'out';
      F.npcs.push(n);
      L.n = n;
      Q_LIVE[id] = { st: 'out', t: 0 };
    }
    queue.length = 0;
    prefilled = false;
    holdSync();
  }
  H.zone = (F, x, y) => {
    if (_zone) {
      const z = _zone(F, x, y);
      if (z) return z;
    }
    if (F !== ROOMF) return null;
    return y <= 24 ? 'WORKROOM' : 'LOBBY';
  };
  H.look = (F, x, y, t, n) => {
    if (F === ROOMF) {
      const own = roomT(F, x, y);
      if (typeof own === 'string' && own.length > 1) t = own;
      if (t === 'p10_card') return cardLook(), true;
      if (t === 'p10_desk')
        return say2(['(Stand-in.) A lobby desk of oak, slanted, with a pen on a little chain and a rack of blank slips. The wood is worn pale where wrists rest.']), true;
      if (t === 'p10_win') {
        const w = WIN.find(q => x >= q.u0 && x <= q.u0 + 2);
        if (w && open() && (WIN.indexOf(w) < 2 || XMAS)) return clerkTalk(WIN.indexOf(w)), true;
        return say2(['(Stand-in.) The window\'s shade is down. A card in it gives the hours. (Stand-in hours: weekdays 8:30 to 5, Saturday 9 to noon. Christian to check.)']), true;
      }
      if (t === 'p10_bx') return boxLook(), true;
      if (t === 'p10_pil') return say2(['(Stand-in.) A pier of pale marble between the windows, cold to the hand.']), true;
      if (t === 'p10_rope') return say2(['(Stand-in.) Brass posts and a red rope. The line bends where it says to.']), true;
      if (t === 'p10_sign') return signLook(), true;
    }
    return _look ? _look(F, x, y, t, n) : false;
  };

  // ------------------------------------------------------------------ talking (all STAND-INS)
  function boxLook() {
    say2([
      '(Stand-in.) Small doors of brass, row on row, each with a little window and a dial. Through the windows: an envelope, a yellow slip for a parcel, nothing at all.',
      'Each one is somebody\'s. Some have been the same family\'s for longer than anyone in line has been alive.',
    ]);
  }
  // ---- mail-by, read against today's date and hour. Only 2026's dates are known (USPS, Sept. 22, 2026), so any other
  // year says nothing specific. A deadline day counts as passed once the windows have closed for the day.
  const MAILBY = [
    { md: '12-17', what: 'USPS Ground Advantage and First-Class Mail', short: 'Ground and First-Class' },
    { md: '12-18', what: 'Priority Mail', short: 'Priority' },
    { md: '12-19', what: 'Priority Mail Express', short: 'Express' },
  ];
  const ORD = { '12-17': 'seventeenth', '12-18': 'eighteenth', '12-19': 'nineteenth' };
  function mailBy() {
    const c = clock(),
      known = c.year === 2026 && c.md >= '12-01' && c.md <= '12-24';
    if (!known) return { known: false };
    const winShut = !open() && c.hr >= 12; // after the windows have closed today
    const ok = MAILBY.filter(m => c.md < m.md || (c.md === m.md && !winShut));
    const today = MAILBY.filter(m => c.md === m.md && !winShut);
    return { known, ok, today, winShut, c };
  }
  function signLook() {
    S().k.dates = 1;
    save();
    const m = mailBy();
    if (!m.known)
      return say2([
        '(Stand-in.) A card on an easel. Every December it gives the dates to mail by for Christmas; the ones on it now are for whatever year it is, and you\'d read them yourself.',
      ]);
    const lines = [
      '(Stand-in.) A card on an easel: MAIL BY, for delivery before Christmas, in the lower 48.',
      'USPS Ground Advantage and First-Class Mail: December 17. Priority Mail: December 18. Priority Mail Express: December 19. The post offices close on Christmas Day.',
    ];
    if (m.ok.length)
      lines.push(
        '(Stand-in.) ' + (m.today.length ? 'Today is the last day for ' + m.today.map(x => x.what).join(' and ') + '. Still in time: ' : 'Still in time today: ') + m.ok.map(x => x.what).join('; ') + '.'
      );
    else
      lines.push(
        '(Stand-in.) Every date on the card has passed. Somebody has written under it in pen: "Still worth sending. Late is still from you."'
      );
    say2(lines);
  }
  function clerkMailBy() {
    const m = mailBy();
    if (!m.known)
      return say2([['Window clerk', '(Stand-in.) "The dates go up on the easel every December. Read them there; I\'d rather you read them than take my word."']]);
    let line;
    if (m.ok.length === 3 && !m.today.length) line = '"This week, yes. Ground and First-Class by the seventeenth, Priority by the eighteenth, Express by the nineteenth. Today any of them will do."';
    else if (m.ok.length === 3) line = '"Today\'s the last day for Ground and First-Class, so hand it over now. Priority goes till tomorrow, Express the day after."';
    else if (m.ok.length) {
      const first = m.ok[0];
      line =
        '"' +
        (m.today.length ? 'Today\'s the last day for ' + m.today.map(x => x.short).join(' and ') + '. ' : 'Ground and First-Class are past for Christmas. ') +
        'Still in time: ' + m.ok.map(x => x.short + ' by the ' + ORD[x.md]).join(', ') + '. ' +
        (first.short === 'Express' ? 'It costs more. You\'re paying for honesty."' : 'After that I\'ll be honest with you."');
    } else line = '"For Christmas? I\'ll be honest: the dates are gone. It\'ll get there after. In some places Express is delivered on Christmas Day for a fee, but I won\'t promise you that from here. Send it anyway. Late is still from you."';
    say2([['Window clerk', '(Stand-in.) ' + line]]);
  }
  function clerkTalk(i) {
    const opts = [
      {
        t: 'Will it get there by Christmas?',
        f: clerkMailBy,
      },
      {
        t: 'What is this week like?',
        f: () =>
          !XMAS ? say2([['Window clerk', '(Stand-in.) "Quiet. Come back the second week of December and you won\'t find a place to stand."']]) : say2([
            ['Window clerk', '(Stand-in.) "Busiest week of the year. You learn a town by its return addresses."'],
            ['Window clerk', '(Stand-in.) "One lady sends the same boxes to the same grandkids every year. Last year there were four boxes. This year there are three. I didn\'t ask. I gave her the good tape."'],
          ]),
      },
      {
        t: 'How old is this building?',
        f: () =>
          say2([
            ['Window clerk', '(Stand-in.) "Built in 1916, open by 1917. Sixty thousand dollars, and the first post office the government ever owned here. Before that we rented rooms on Fifth Avenue."'],
            ['Window clerk', '(Stand-in.) "There\'s been a post office in Antigo since 1879. The first one was in a general store. Now look at this ceiling."'],
          ]),
      },
      { t: 'Thanks' },
    ];
    ask('Window clerk: ' + (XMAS ? 'Next! Oh, just asking? Go ahead.' : 'Help you?'), opts);
  }
  function carrierTalk() {
    say2([
      ['Carrier', '(Stand-in.) "Can\'t talk long, I\'m casing. People think \'neither snow nor rain\' is our motto. We haven\'t got one. It\'s carved over the big post office in New York, from Herodotus, about the Persian riders."'],
      ['Carrier', '(Stand-in.) "Snow isn\'t mine to choose. The route is. That\'s enough."'],
    ]);
  }
  function handTalk(id) {
    const s = S(),
      w = HAND[id];
    const n = (s.talks['h_' + id] = (s.talks['h_' + id] | 0) + 1);
    s.k.hand = 1;
    save();
    if (solved()) return say2([[w.name, w.after]]);
    say2((n === 1 ? w.hi : [w.again, w.hi[w.hi.length - 2], w.hi[w.hi.length - 1]]).map(l => [w.name, l]));
  }
  function lineTalk(id) {
    const s = S(),
      L = LINE[id];
    const f = fed(),
      white = !solved() && WHITE_ORDER.indexOf(id) >= 0 && WHITE_ORDER.indexOf(id) < f;
    if (white) return say2([[L.name, STOCK(L.pr)]]);
    if (solved() && WHITE_ORDER.indexOf(id) >= 0 && WHITE_ORDER.indexOf(id) < (s.fedMax | 0) && !s.talks['b_' + id]) {
      s.talks['b_' + id] = 1;
      save();
      return say2([[L.name, BACK[id]]]);
    }
    const n = (s.talks['l_' + id] = (s.talks['l_' + id] | 0) + 1);
    save();
    say2((n % 2 ? L.hi : [L.again]).map(l => [L.name, l]));
  }
  function pairTalk(id) {
    const s = S(),
      p = PAIR[id],
      L = P_LIVE[id];
    if (s.told[id]) return say2([[p.name, L && L.st === 'write' ? '(Stand-in.) Writing. Don\'t look.' : p.after]]);
    const first = !s.met[id];
    s.met[id] = 1;
    save();
    const lines = (first ? p.hi : [p.again]).map(l => [p.name, l]);
    say2(lines, () => {
      if (s.met[p.other]) ask(p.name, [{ t: 'Leave them be' }, { t: p.tell, f: () => tellPair(id) }]);
    });
  }
  function tellPair(id) {
    const s = S(),
      p = PAIR[id];
    s.told[id] = 1;
    save();
    say2(
      p.told.map(l => [p.name, l]),
      () => {
        goWrite(id);
        const o = p.other;
        const k = pairOf(id);
        if (s.told[o] && !s.pair[k]) {
          s.pair[k] = 1;
          save();
          say2(s.done[o] ? PAIR_LATE[k] : PAIR_END[k]);
        }
      }
    );
  }

  // ------------------------------------------------------------------ moving people (the line, the pairs)
  const Q_LIVE = {}; // line id -> { st: 'out'|'in'|'queue'|'window'|'serve'|'leave', t, win }
  const P_LIVE = {}; // pair id -> { st: 'write'|'queue'|'window'|'serve'|'leave', t, gone }
  const queue = []; // ids in line order (line ids, or 'pair:<id>')
  let prefilled = false;
  const floorAt = (u, v) => ROOMF && ROOMF.R[v] && ROOM_WALK.has(ROOMF.R[v][u]);
  function npcOfKey(key) {
    if (key.startsWith('pair:')) return PAIR[key.slice(5)].n;
    return LINE[key] && LINE[key].n;
  }
  function liveOf(key) {
    return key.startsWith('pair:') ? P_LIVE[key.slice(5)] : Q_LIVE[key];
  }
  function pathTo(a, b, self) {
    const key = (u, v) => u + ',' + v,
      prev = new Map([[key(a[0], a[1]), null]]),
      q = [a];
    while (q.length) {
      const [u, v] = q.shift();
      if (u === b[0] && v === b[1]) break;
      for (const [du, dv] of [
        [0, -1],
        [1, 0],
        [-1, 0],
        [0, 1],
      ]) {
        const x = u + du,
          y = v + dv,
          k = key(x, y);
        if (prev.has(k) || !floorAt(x, y)) continue;
        const o = ROOMF.npcs.find(n => n !== self && n.x === x && n.y === y && !roomNpcGone(n));
        if (o && !(x === b[0] && y === b[1])) continue;
        prev.set(k, [u, v]);
        q.push([x, y]);
      }
    }
    if (!prev.has(key(b[0], b[1]))) return null;
    const out = [];
    for (let c = b; c; c = prev.get(key(c[0], c[1]))) out.unshift(c);
    return out.slice(1);
  }
  // one step toward goal; returns true when there
  function stepTo(n, goal, mv) {
    if (n.x === goal[0] && n.y === goal[1]) {
      mv.moving = false;
      mv.stuck = 0;
      return true;
    }
    const p = pathTo([n.x, n.y], goal, n);
    const nx = p && p[0];
    const blocked =
      !nx ||
      (G.inside && G.inside.x === nx[0] && G.inside.y === nx[1]) ||
      ROOMF.npcs.some(o => o !== n && o.x === nx[0] && o.y === nx[1] && !roomNpcGone(o));
    if (blocked) {
      mv.moving = false;
      if ((mv.stuck = (mv.stuck | 0) + 1) > 30 && p && p.length && !(G.inside && G.inside.x === goal[0] && G.inside.y === goal[1])) {
        [n.x, n.y] = goal; // boxed in a while: step through, the way people do in a crowded lobby
        mv.stuck = 0;
      }
      return false;
    }
    mv.stuck = 0;
    mv.dir = nx[0] > n.x ? 'right' : nx[0] < n.x ? 'left' : nx[1] > n.y ? 'down' : 'up';
    mv.moving = true;
    n.x = nx[0];
    n.y = nx[1];
    return n.x === goal[0] && n.y === goal[1];
  }
  const winBusy = i => Object.values(Q_LIVE).concat(Object.values(P_LIVE)).some(L => L && (L.st === 'window' || L.st === 'serve') && L.win === i);
  function freeWindow() {
    for (let i = 0; i < WIN.length; i++) if (!winBusy(i)) return i;
    return -1;
  }
  function holdSync() {
    const f = solved() ? 0 : fed();
    for (const id of LINE_IDS) {
      const wi = WHITE_ORDER.indexOf(id);
      HOLD['p10_' + id] = wi >= 0 && wi < f ? 'white' : LINE[id].hold;
    }
  }
  function goWrite(id) {
    const p = PAIR[id];
    P_LIVE[id] = { st: 'write', t: 0, goal: p.desk };
  }
  // fill the line at once when you walk in during open hours, so the lobby is already busy
  function prefill() {
    prefilled = true;
    const tgt = lineTarget();
    if (!tgt) return;
    let k = 0;
    const s0 = (S().sid ? +String(S().sid).slice(-1) : 3) | 0;
    const order = LINE_IDS.slice(s0 % LINE_IDS.length).concat(LINE_IDS.slice(0, s0 % LINE_IDS.length));
    for (const id of order) {
      if (k >= tgt) break;
      const L = Q_LIVE[id],
        n = LINE[id].n;
      if (k < 2) {
        // two already at windows
        L.st = 'serve';
        L.win = k;
        L.t = 200 + k * 150;
        [n.x, n.y] = WIN[k].front;
        MOVE[n.folk] = { dir: 'up', moving: false };
      } else {
        L.st = 'queue';
        queue.push(id);
        [n.x, n.y] = QCELLS[queue.length - 1];
        MOVE[n.folk] = { dir: 'left', moving: false };
      }
      k++;
    }
  }
  let tick = 0,
    spawnT = 0;
  function stepPeople() {
    if (!ROOMF || !G || !G.inside || G.inside.f !== 'room' + PO.id) return;
    tick++;
    if (FADE.t > 0) FADE.t--;
    ROOMF.dim = night() ? 0.22 : 0; // the room's own night dimming (rooms.js), lights low after hours
    if (!XMAS) return;
    if (!open()) {
      for (const id of LINE_IDS) Q_LIVE[id].st = 'out';
      queue.length = 0;
      return;
    }
    if (!prefilled) prefill();
    holdSync();
    // pairs writing at their desks, then joining the line
    for (const id of PAIR_IDS) {
      const L = P_LIVE[id],
        n = PAIR[id].n;
      if (!L || L.gone || !n) continue;
      const mv = (MOVE[n.folk] = MOVE[n.folk] || { dir: 'down' });
      if (L.st === 'write' && tick % 12 === 0) {
        if (stepTo(n, L.goal, mv)) {
          mv.dir = 'up';
          if ((L.t += 12) > 420) {
            L.st = 'queue';
            queue.push('pair:' + id);
          }
        }
      }
    }
    // arrivals
    const tgt = lineTarget();
    const inLine = LINE_IDS.filter(id => Q_LIVE[id].st !== 'out').length;
    if (++spawnT > 240 && inLine < tgt + 2 && queue.length < Math.min(tgt, QCELLS.length)) {
      const free = LINE_IDS.filter(id => Q_LIVE[id].st === 'out');
      const entryBusy =
        (G.inside.x === ENTRY[0] && G.inside.y === ENTRY[1]) ||
        ROOMF.npcs.some(o => o.x === ENTRY[0] && o.y === ENTRY[1] && !roomNpcGone(o));
      if (free.length && !entryBusy) {
        spawnT = 0;
        const id = free[(tick >> 4) % free.length],
          n = LINE[id].n;
        n.x = ENTRY[0];
        n.y = ENTRY[1];
        Q_LIVE[id] = { st: 'in', t: 0 };
        queue.push(id);
        MOVE[n.folk] = { dir: 'up', moving: false };
      }
    }
    if (tick % 12) return;
    // the line moves up
    queue.forEach((key, i) => {
      const L = liveOf(key),
        n = npcOfKey(key);
      if (!L || !n) return;
      const mv = (MOVE[n.folk] = MOVE[n.folk] || { dir: 'left' });
      const cell = QCELLS[Math.min(i, QCELLS.length - 1)];
      if (stepTo(n, cell, mv)) {
        L.st = 'queue';
        mv.dir = 'left';
      }
    });
    // the head goes to a free window
    if (queue.length) {
      const key = queue[0],
        L = liveOf(key),
        n = npcOfKey(key);
      const w = freeWindow();
      if (L && n && L.st === 'queue' && n.x === QCELLS[0][0] && n.y === QCELLS[0][1] && w >= 0) {
        queue.shift();
        L.st = 'window';
        L.win = w;
      }
    }
    // at the windows, and out the door
    const all = LINE_IDS.map(id => [id, Q_LIVE[id], LINE[id].n]).concat(PAIR_IDS.map(id => [id, P_LIVE[id], PAIR[id].n]));
    for (const [id, L, n] of all) {
      if (!L || !n || L.gone) continue;
      const mv = (MOVE[n.folk] = MOVE[n.folk] || { dir: 'down' });
      if (L.st === 'window') {
        if (stepTo(n, WIN[L.win].front, mv)) {
          L.st = 'serve';
          L.t = 360 + ((tick >> 3) % 5) * 60;
          mv.dir = 'up';
        }
      } else if (L.st === 'serve') {
        mv.dir = 'up';
        if ((L.t -= 12) <= 0) L.st = 'leave';
      } else if (L.st === 'leave') {
        if (stepTo(n, ENTRY, mv)) {
          if (PAIR[id]) {
            L.gone = true;
            S().done[id] = 1;
            save();
          } else {
            L.st = 'out';
          }
          n.x = ENTRY[0];
          n.y = ENTRY[1] - 99; // off the floor until they come back in
        }
      }
    }
  }
  extendMethod(MODES.inside, 'update', function (next) {
    const r = next.call(this);
    try {
      stepPeople();
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
    }
    return r;
  });
  // a save made anywhere in the old plan comes back in at the door if its cell isn't in the new lobby
  extend('roomRefresh', function (next) {
    next();
    try {
      const f = G && G.inside && G.inside.f;
      if (f !== 'room' + PO.id) return;
      if (!FIG_FLOORS[f]) roomFloor(PO);
      const Fm = ROOMS[f];
      if (Fm && !(Fm.reach && Fm.reach.has(G.inside.x + ',' + G.inside.y))) {
        G.inside.x = Fm.ex;
        G.inside.y = Fm.ey;
      }
    } catch (e) {}
  });

  // ------------------------------------------------------------------ the fittings, drawn in code
  // A sub-set of its own (the post office fittings), every piece by the same rules: 1 px #1a1410 ink, flat fills in
  // three tones, whole pixels, no alpha and no gradients, on the rooms' 24 px tile. No letters anywhere.
  const box = (x, y, w, h, c) => {
    qp(K, x - 1, y - 1, w + 2, h + 2);
    qp(c, x, y, w, h);
  };
  const BRASS = ['#c8a040', '#e0c070', '#8a6a20'],
    OAK = ['#7a5434', '#9a6a40', '#5a3a22'],
    MARBLE = ['#e8e4d8', '#f4f2ea', '#c8c0b0'];
  function drawBoxes(x, y) {
    const X = x * 24,
      Y = y * 24;
    // a tall bank of box doors in an oak frame, reaching up toward the high ceiling
    qp(K, X, Y - 30, 24, 51);
    qp(OAK[0], X, Y - 29, 24, 49);
    qp(OAK[1], X, Y - 29, 24, 2);
    for (let r = 0; r < 6; r++)
      for (let i = 0; i < 3; i++) {
        const bx = X + 1 + i * 8,
          by = Y - 26 + r * 8;
        qp(BRASS[2], bx, by, 7, 7);
        qp(BRASS[0], bx, by, 6, 6);
        qp(BRASS[1], bx, by, 6, 1);
        qp('#3a3a42', bx + 1, by + 2, 3, 2); // the little window
        qp(K, bx + 4, by + 4, 1, 1); // the dial
      }
    qp(OAK[2], X, Y + 18, 24, 2);
  }
  function drawPier(x, y) {
    const X = x * 24,
      Y = y * 24;
    qp(K, X + 2, Y - 30, 20, 51);
    qp(MARBLE[0], X + 3, Y - 29, 18, 49);
    qp(MARBLE[1], X + 3, Y - 29, 4, 49);
    qp(MARBLE[2], X + 17, Y - 29, 4, 49);
    qp(MARBLE[2], X + 3, Y - 29, 18, 3); // capital
    qp(MARBLE[2], X + 3, Y + 15, 18, 5); // base
  }
  function drawWindow(x, y) {
    const X = x * 24,
      Y = y * 24,
      w = WIN.find(q => x >= q.u0 && x <= q.u0 + 2),
      i = WIN.indexOf(w),
      shut = !(open() && (i < 2 || XMAS)),
      mid = w && x === w.u0 + 1;
    // marble counter top, oak front
    qp(K, X, Y + 1, 24, 20);
    qp(OAK[0], X, Y + 6, 24, 14);
    qp(OAK[2], X, Y + 17, 24, 3);
    qp(MARBLE[0], X, Y + 2, 24, 4);
    qp(MARBLE[1], X, Y + 2, 24, 1);
    // the bronze grille above, or a pulled shade
    if (shut) {
      qp(K, X, Y - 30, 24, 32);
      qp(OAK[2], X, Y - 29, 24, 3);
      qp('#c8bca0', X + 1, Y - 26, 22, 27);
      for (let k = 0; k < 5; k++) qp('#a89c80', X + 1, Y - 22 + k * 5, 22, 1);
      if (mid) box(X + 7, Y - 14, 10, 7, '#f4f2ea');
    } else {
      // an open bronze grille: the clerk shows between the bars
      for (let k = 2; k < 24; k += 5) {
        qp(K, X + k, Y - 26, 2, 27);
        qp('#a8823a', X + k, Y - 26, 1, 27);
      }
      qp(K, X, Y - 31, 24, 4);
      qp(OAK[1], X, Y - 30, 24, 2);
      if (mid) qp(K, X + 7, Y - 1, 10, 2); // the little sill where money and stamps cross
    }
  }
  function drawDesk(x, y, withCard) {
    const X = x * 24,
      Y = y * 24;
    box(X + 1, Y - 4, 22, 16, OAK[0]);
    qp(OAK[1], X + 1, Y - 4, 22, 4); // the slanted top, lit
    qp(OAK[2], X + 1, Y + 9, 22, 3);
    qp(K, X + 3, Y + 12, 2, 9); // legs
    qp(K, X + 19, Y + 12, 2, 9);
    // blank slips
    box(X + 3, Y - 2, 6, 4, '#f4f2ea');
    box(X + 4, Y - 1, 6, 4, '#f4f2ea');
    qp(K, X + 16, Y - 2, 1, 5); // the pen on its chain
    qp('#8a8e96', X + 17, Y + 2, 3, 1);
    if (!withCard) return;
    if (!solved()) {
      const n = fed();
      for (let k = n; k >= 0; k--) {
        const cx = X + 11 + k * 2,
          cy = Y - 3 - k * 2;
        box(cx, cy, 8, 6, '#ffffff');
        qp('#3a2a5a', cx + 1, cy + 2, 2 + ((k + (tick >> 5)) % 3) * 2, 1);
        qp('#3a2a5a', cx + 2 + ((tick >> 5) % 2), cy + 4, 3, 1);
      }
      for (const h of D.door.drawHooks)
        try {
          h(QX + X + 11, QY + Y - 3);
        } catch (e) {}
    } else {
      box(X + 11, Y - 3, 8, 6, FADE.t > 60 && FADE.t % 8 < 4 ? '#ffffff' : '#f4f2ea');
    }
  }
  function drawRope(x, y) {
    const X = x * 24,
      Y = y * 24;
    qp(K, X + 10, Y - 6, 4, 22);
    qp(BRASS[0], X + 11, Y - 5, 2, 20);
    box(X + 9, Y - 8, 6, 3, BRASS[1]);
    box(X + 8, Y + 15, 8, 2, BRASS[2]);
    if (x < 26 || y === 29) {
      qp(K, X - 12, Y - 2, 24, 3);
      qp('#9a2a2a', X - 12, Y - 1, 24, 1);
    }
  }
  function drawSign(x, y) {
    const X = x * 24,
      Y = y * 24;
    qp(K, X + 4, Y + 4, 2, 16);
    qp(K, X + 18, Y + 4, 2, 16);
    box(X + 3, Y - 18, 18, 22, '#f4f2ea');
    qp('#2a4a8a', X + 3, Y - 18, 18, 4);
    qp('#b83a2a', X + 3, Y - 14, 18, 1);
    for (let k = 0; k < 4; k++) qp('#8a8478', X + 6, Y - 10 + k * 4, k % 2 ? 9 : 12, 1);
  }
  function drawCase(x, y) {
    const X = x * 24,
      Y = y * 24;
    qp(K, X, Y - 24, 24, 42);
    qp(OAK[1], X, Y - 23, 24, 40);
    for (let r = 0; r < 6; r++)
      for (let i = 0; i < 4; i++) {
        qp(OAK[2], X + 1 + i * 6, Y - 22 + r * 6, 5, 5);
        if ((x * 7 + r * 3 + i) % 3) qp(casing() ? '#f4f2ea' : '#e8d8a8', X + 2 + i * 6, Y - 20 + r * 6, 3, 3);
      }
  }
  function drawHamper(x, y) {
    const X = x * 24,
      Y = y * 24;
    box(X + 2, Y - 6, 20, 20, '#c8bca0');
    qp('#a89c80', X + 2, Y + 8, 20, 6);
    qp('#e0d8c0', X + 2, Y - 6, 20, 2);
    qp(K, X + 4, Y + 14, 3, 3);
    qp(K, X + 17, Y + 14, 3, 3);
    // parcels heaped in it, more in the busy week
    const n = XMAS ? 3 : 1;
    for (let k = 0; k < n; k++) box(X + 4 + k * 5, Y - 11 + (k % 2) * 2, 7, 6, k % 2 ? '#9a7448' : '#b08a5a');
  }
  function drawParcels(x, y) {
    const X = x * 24,
      Y = y * 24;
    const n = XMAS ? 3 : 1;
    for (let k = 0; k < n; k++) {
      const w = 10 + ((x + k) % 3) * 3;
      box(X + 2 + k * 5, Y + 8 - k * 7, w, 8, k % 2 ? '#9a7448' : '#b08a5a');
      qp('#c8a070', X + 2 + k * 5, Y + 8 - k * 7, w, 1);
      qp('#f4f2ea', X + 4 + k * 5, Y + 10 - k * 7, 4, 2); // the label
    }
  }
  extend('roomProp', function (next, Fm, t, x, y) {
    if (Fm === ROOMF && typeof t === 'string' && t.startsWith('p10_')) {
      try {
        if (t === 'p10_bx') return drawBoxes(x, y);
        if (t === 'p10_pil') return drawPier(x, y);
        if (t === 'p10_win') return drawWindow(x, y);
        if (t === 'p10_desk') return drawDesk(x, y, false);
        if (t === 'p10_card') return drawDesk(x, y, true);
        if (t === 'p10_rope') return drawRope(x, y);
        if (t === 'p10_sign') return drawSign(x, y);
        if (t === 'p10_case') return drawCase(x, y);
        if (t === 'p10_ham') return drawHamper(x, y);
        if (t === 'p10_par') return drawParcels(x, y);
      } catch (e) {}
      return;
    }
    return next(Fm, t, x, y);
  });
  // the workroom floor: maple boards (three tones, 1 px seams), so the lobby's stone stops at the screen line
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    if (Fm === ROOMF && y <= 24) {
      const X = x * 24,
        Y = y * 24;
      qp('#b8925a', X, Y, 24, 24);
      for (let i = 0; i < 24; i += 6) qp('#a07a48', X, Y + i + 5, 24, 1);
      qp('#a07a48', X + ((y * 7 + x * 3) % 4) * 6, Y, 1, 24);
      qp('#c8a26a', X + ((x * 5 + y) % 18), Y + 2 + ((x + y) % 3) * 6, 4, 1);
      return;
    }
    return next(Fm, t, x, y);
  });

  // ================================================================== 4. OUTSIDE ON CLERMONT
  const DOOR = doorM(PO); // the west front, at the middle
  const WX = Math.floor(DOOR[0]) - 1,
    WY = Math.floor(DOOR[1]); // the walk cell in front of the door
  // on the strip between the sidewalk and the front (the sidewalk itself, x = WX, stays clear), north of the steps
  const FLAG = [WX + 1, WY - 3],
    CBOX = [WX + 1, WY - 2];
  const BLOCK = [FLAG, CBOX];
  // the street routes, found on the town's own walkable cells
  function bfsRoute(from, test, rx, ry) {
    const key = (x, y) => x + ',' + y,
      prev = new Map([[key(from[0], from[1]), null]]),
      q = [from];
    let end = null;
    while (q.length && !end) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [
        [0, -1],
        [-1, 0],
        [1, 0],
        [0, 1],
      ]) {
        const a = x + dx,
          b = y + dy,
          k = key(a, b);
        if (prev.has(k) || Math.abs(a - from[0]) > rx || Math.abs(b - from[1]) > ry || solidM(a, b)) continue;
        if (BLOCK.some(c => c[0] === a && c[1] === b)) continue;
        prev.set(k, [x, y]);
        q.push([a, b]);
        if (test(a, b)) {
          end = [a, b];
          break;
        }
      }
    }
    if (!end) return [from];
    const out = [];
    for (let c = end; c; c = prev.get(key(c[0], c[1]))) out.push(c);
    return out.reverse();
  }
  let RT_IN = null,
    RT_CAR = null;
  // people with parcels: from up Clermont (toward Fifth) to the door, then back
  const routeIn = () => RT_IN || (RT_IN = bfsRoute([WX, WY], (x, y) => y <= WY - 9 && x <= WX - 1, 6, 12).reverse());
  // a carrier: out from the back corner of the building, along Sixth, and up Clermont toward downtown (stand-in route)
  const routeCar = () =>
    RT_CAR || (RT_CAR = bfsRoute([Math.ceil(PO.pxMax), Math.ceil(PO.pyMax)], (x, y) => y <= WY - 10 && x <= WX - 1, 16, 16));
  const SHEETS = ['winter_w', 'winter_m', 'winter_ew', 'winter_em'];
  const pick = (id, v) => (typeof TFS !== 'undefined' && TFS.find(d => d.id === id) ? { d: TFS.find(d => d.id === id), v } : null);
  const WALK_LINES = [
    '(Stand-in.) "Two boxes for Duluth. If I get in before the lunch rush I\'m a genius."',
    '(Stand-in.) "Cards. I always say I\'ll do them in November. It\'s always the fourteenth."',
    '(Stand-in.) "Mittens my mother knit, for my daughter at college. She asked for them. That\'s the present."',
    '(Stand-in.) "Just checking my box. Nobody writes. I check anyway. Habit\'s a kind of hoping."',
  ];
  const WALKERS = [0, 1, 2].map(i => ({ i, p: -i * 11, x: 0, y: 0, vis: false, dir: 'down' }));
  const CARRIER = { p: 0, x: 0, y: 0, vis: false, dir: 'left' };
  // at the busy hours the line reaches the steps: two people wait on the strip by the wall, below the steps
  const STANDERS = [
    { x: WX + 1, y: WY + 2, dir: 'up' },
    { x: WX + 1, y: WY + 3, dir: 'up' },
  ];
  const standersOn = () => XMAS && open() && busy();
  let otick = 0;
  // R runs from up the street (index 0) to the door (last); walk in, spend a while inside, walk back out
  function walkerAlong(w, R, speed, loop) {
    const L = R.length,
      span = L + 14;
    w.p += speed;
    if (w.p >= span * 2) w.p = loop;
    let s = w.p;
    if (s < 0) return (w.vis = false);
    let back = false;
    if (s >= span) {
      s -= span;
      back = true;
    }
    if (s >= L - 1) return (w.vis = false); // inside, or gone up the street
    const i = Math.floor(s),
      f = s - i,
      a = back ? R[L - 1 - i] : R[i],
      c = back ? R[Math.max(0, L - 2 - i)] : R[Math.min(L - 1, i + 1)];
    w.x = a[0] + (c[0] - a[0]) * f + 0.5;
    w.y = a[1] + (c[1] - a[1]) * f + 1;
    w.dir = c[0] > a[0] ? 'right' : c[0] < a[0] ? 'left' : c[1] > a[1] ? 'down' : 'up';
    w.cell = [Math.floor(w.x), Math.floor(w.y - 0.5)];
    return (w.vis = true);
  }
  function stepOutside() {
    otick++;
    if (!XMAS || otick % 9) return;
    const on = open();
    for (const w of WALKERS) {
      if (!on) {
        w.vis = false;
        continue;
      }
      if (w.vis && w.cell && G && Math.abs(w.x - 0.5 - G.x) + Math.abs(w.y - 1 - G.y) < 1.4) continue; // wait for the player
      walkerAlong(w, routeIn(), 1 / 3, -((w.i * 7) % 13));
    }
    if (onRoute()) {
      if (!(CARRIER.vis && G && Math.abs(CARRIER.x - 0.5 - G.x) + Math.abs(CARRIER.y - 1 - G.y) < 1.4)) {
        const R = routeCar(),
          L = R.length;
        CARRIER.p += 1 / 4;
        if (CARRIER.p >= L + 40) CARRIER.p = 0;
        const s = CARRIER.p;
        if (s >= L) CARRIER.vis = false;
        else {
          const k = Math.floor(s),
            c = R[k],
            nx = R[Math.min(L - 1, k + 1)],
            f = s - k;
          CARRIER.x = c[0] + (nx[0] - c[0]) * f + 0.5;
          CARRIER.y = c[1] + (nx[1] - c[1]) * f + 1;
          CARRIER.dir = nx[0] > c[0] ? 'right' : nx[0] < c[0] ? 'left' : nx[1] > c[1] ? 'down' : 'up';
          CARRIER.cell = [Math.floor(CARRIER.x), Math.floor(CARRIER.y - 0.5)];
          CARRIER.vis = true;
        }
      }
    } else CARRIER.vis = false;
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (!DLG && typeof G !== 'undefined' && G && !G.inside)
      try {
        stepOutside();
      } catch (e) {}
    return r;
  });
  const near = (x, y) => Math.abs(x - DOOR[0]) < 40 && Math.abs(y - DOOR[1]) < 40;
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || !G || G.inside) return v;
    const add = [];
    const inV = (x, y) => x > camX - 3 && x < camX + SW / T + 3 && y > camY - 1 && y < camY + SH / T + 5;
    if (!near(camX + SW / T / 2, camY + SH / T / 2)) return v;
    if (inV(WX, WY)) {
      add.push({ k: 'p10', steps: 1, x: WX + 1, y: WY - 1.6 }); // the steps lie on the ground: sort them under people
      add.push({ k: 'p10', flag: 1, x: FLAG[0] + 0.5, y: FLAG[1] + 1 });
      add.push({ k: 'p10', cbox: 1, x: CBOX[0] + 0.5, y: CBOX[1] + 1 });
      if (!solved() && fed() >= 3) add.push({ k: 'p10', lost: 1, x: WX + 0.3, y: WY + 1.9 });
    }
    if (XMAS) {
      for (const w of WALKERS) if (w.vis && inV(w.x, w.y)) add.push({ k: 'p10', w, x: w.x, y: w.y });
      if (CARRIER.vis && inV(CARRIER.x, CARRIER.y)) add.push({ k: 'p10', car: 1, x: CARRIER.x, y: CARRIER.y });
      if (standersOn())
        STANDERS.forEach((s, i) => {
          if (!solidM(s.x, s.y) && inV(s.x, s.y)) add.push({ k: 'p10', st: s, i, x: s.x + 0.5, y: s.y + 1 });
        });
    }
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  const groundMark = (x, y) => {
    // the townsfolk's own ground mark (folksheets.js), so they match everyone else in town
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  // outdoor pieces of the same sub-set: 1 px ink, flat fills, whole pixels, no alpha (world px)
  function drawSteps() {
    const xw = Math.round(PO.pxMin * T), // the front wall's foot
      yc = Math.round(DOOR[1] * T),
      half = 34; // the centre bays
    // granite: three treads stepping up toward the door, seen from above (each a little higher and narrower),
    // dark cheek walls either side, and the arched doorway's dark reveal at the wall
    const GR = ['#b8b4aa', '#d0ccc2', '#8e8a82'];
    F(K, xw - 25, yc - half - 5, 26, 2 * half + 10);
    F(GR[2], xw - 24, yc - half - 4, 24, 4); // cheek walls
    F(GR[2], xw - 24, yc + half, 24, 4);
    for (let k = 0; k < 3; k++) {
      const x = xw - 24 + k * 7,
        hh = 2 * half - k * 4;
      F(GR[0], x, yc - hh / 2, 8, hh);
      F(GR[1], x, yc - hh / 2, 2, hh); // the nosing catches the light
      F(K, x + 7, yc - hh / 2, 1, hh); // the riser's dark line
    }
    F(K, xw - 4, yc - 12, 4, 24); // the doorway reveal
    F('#3a3a42', xw - 3, yc - 11, 3, 22);
    // snow left at the edges of the treads, swept in the middle (December)
    if (XMAS || (typeof SKY !== 'undefined' && SKY.phase === 'snow')) {
      F('#eef2f4', xw - 24, yc - half, 22, 2);
      F('#eef2f4', xw - 24, yc + half - 2, 22, 2);
    }
  }
  function drawFlag() {
    const x = Math.round((FLAG[0] + 0.5) * T),
      y = Math.round((FLAG[1] + 1) * T) - 4;
    F(K, x - 4, y - 4, 9, 5); // the base
    F('#8e8a82', x - 3, y - 3, 7, 3);
    F(K, x - 1, y - 120, 3, 117);
    F('#d0ccc2', x, y - 119, 1, 115);
    F(K, x - 2, y - 123, 5, 4);
    F(BRASS[0], x - 1, y - 122, 3, 2);
    // the flag: thirteen stripes kept to seven bands at this size, a blue canton with white points
    const fx = x + 2,
      fy = y - 118,
      wv = (otick >> 4) % 2;
    F(K, fx, fy - 1, 26, 17);
    for (let r = 0; r < 7; r++) F(r % 2 ? '#f4f2ea' : '#b83a2a', fx + 1, fy + r * 2 + (r > 3 ? wv : 0), 24, 2);
    F('#2a3a6a', fx + 1, fy, 11, 8);
    for (let k = 0; k < 6; k++) F('#f4f2ea', fx + 2 + (k % 3) * 4, fy + 2 + Math.floor(k / 3) * 3, 1, 1);
  }
  function drawCollectionBox() {
    const x = Math.round((CBOX[0] + 0.5) * T),
      y = Math.round((CBOX[1] + 1) * T) - 2;
    // the blue street box: a rounded top in pixel steps, a pull-down slot, four legs. No lettering.
    F(K, x - 10, y - 30, 20, 26);
    F(K, x - 8, y - 33, 16, 3);
    F('#2a4a8a', x - 9, y - 29, 18, 24);
    F('#2a4a8a', x - 7, y - 32, 14, 3);
    F('#4a6aaa', x - 9, y - 29, 3, 24);
    F('#1e3a6e', x + 6, y - 29, 3, 24);
    F(K, x - 6, y - 24, 12, 4); // the slot handle
    F('#8e929a', x - 5, y - 23, 10, 2);
    F(K, x - 9, y - 5, 3, 5);
    F(K, x + 6, y - 5, 3, 5);
  }
  function drawLost() {
    const x = Math.round((WX + 0.3) * T),
      y = Math.round((WY + 1.9) * T) - 8;
    F(K, x - 1, y - 1, 10, 8);
    F('#ffffff', x, y, 8, 6);
    F('#3a2a5a', x + 1, y + 2, 3 + ((otick >> 5) % 3), 1);
  }
  extend('drawProp', function (next, p) {
    if (p.k !== 'p10') return next(p);
    try {
      if (p.steps) return drawSteps();
      if (p.flag) return drawFlag();
      if (p.cbox) return drawCollectionBox();
      if (p.lost) return drawLost();
      const parcel = (x, y, s, c) => {
        F(K, x + s * 7 - 4, y - 18, 9, 8);
        F(c, x + s * 7 - 3, y - 17, 7, 6);
        F('#c8a070', x + s * 7 - 3, y - 17, 7, 1);
      };
      if (p.w) {
        const pk = pick(SHEETS[p.w.i % 4], p.w.i % 4),
          x = Math.round(p.w.x * T),
          y = Math.round(p.w.y * T);
        groundMark(x, y);
        if (pk) tfsDraw(pk, x, y, p.w.dir, (otick >> 3) & 3);
        if (p.w.dir !== 'up') parcel(x, y, p.w.dir === 'left' ? -1 : 1, p.w.i % 2 ? '#9a7448' : '#b08a5a');
      } else if (p.car) {
        const pk = pick('winter_m', 2),
          x = Math.round(CARRIER.x * T),
          y = Math.round(CARRIER.y * T);
        groundMark(x, y);
        if (pk) tfsDraw(pk, x, y, CARRIER.dir, (otick >> 3) & 3);
        // the satchel on its strap
        const s = CARRIER.dir === 'left' ? 1 : -1;
        if (CARRIER.dir !== 'up') F(K, x - 5, y - 30, 11, 1);
        F(K, x + s * 6 - 5, y - 20, 11, 10);
        F('#3a4a6a', x + s * 6 - 4, y - 19, 9, 8);
        F('#4e5e80', x + s * 6 - 4, y - 19, 9, 2);
        F('#f4f2ea', x + s * 6 - 2, y - 21, 5, 2); // letters showing at the flap
      } else if (p.st) {
        const pk = pick(SHEETS[(p.i + 1) % 4], 3 - p.i),
          x = Math.round((p.st.x + 0.5) * T),
          y = Math.round((p.st.y + 1) * T);
        groundMark(x, y);
        if (pk) tfsDraw(pk, x, y, p.st.dir, (otick >> 6) % 5 === 0 ? 3 : 0);
        if (p.st.dir !== 'up') parcel(x, y, 1, '#b08a5a');
      }
    } catch (e) {}
  });
  function walkerAt(x, y) {
    return WALKERS.find(w => w.vis && w.cell && w.cell[0] === x && w.cell[1] === y);
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      // the National Register plaque, at eye level just right of the main entrance
      if ((x === WX + 1 || x === WX + 2) && y === WY + 1 && G.dir === 'right')
        return say2([
          '(Stand-in.) A bronze plaque at eye level, just right of the door: "This property has been placed on the National Register of Historic Places by the United States Department of the Interior. Antigo Post Office 1916."',
        ]);
      if (x === CBOX[0] && y === CBOX[1])
        return say2([
          XMAS
            ? '(Stand-in.) The blue box by the steps. Somebody has left the handle down a crack, mid-thought.'
            : '(Stand-in.) The blue box by the steps.',
        ]);
      if (x === FLAG[0] && y === FLAG[1]) return say2(['(Stand-in.) The flagpole beside the steps. The halyard taps the pole in the wind.']);
      if (XMAS && !solved() && fed() >= 3 && Math.abs(x - WX) <= 1 && Math.abs(y - (WY + 1)) <= 1 && x !== Math.floor(DOOR[0]))
        return say2(['(Stand-in.) A white card face-down on the snow by the steps. "Thinking of you this season, exactly as you are." Nobody\'s.']);
      if (XMAS && standersOn()) {
        const s = STANDERS.find(q => q.x === x && q.y === y);
        if (s) return say2(['(Stand-in.) "Line\'s to the door. Busiest week of the year. I brought a thermos. You learn who\'s sending what to who, standing here."']);
      }
      const w = XMAS && walkerAt(x, y);
      if (w) return say2([['', WALK_LINES[(w.i + (w.talks = (w.talks | 0) + 1)) % WALK_LINES.length]]]);
      if (XMAS && CARRIER.vis && CARRIER.cell && CARRIER.cell[0] === x && CARRIER.cell[1] === y)
        return say2([['Carrier', '(Stand-in.) "Can\'t stop, I\'ve got Fifth Avenue before noon. Shovel your steps, tell everybody. That\'s my whole Christmas list."']]);
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && G && !G.inside) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if (BLOCK.some(c => c[0] === tx && c[1] === ty) || (XMAS && standersOn() && STANDERS.some(s => s.x === tx && s.y === ty))) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });

  syncDoor();
  D._dbg = { LINE, PAIR, Q_LIVE, P_LIVE, queue, WIN, QCELLS, MOVE, HOLD, ROOMF: () => ROOMF, WALKERS, CARRIER, routeIn, routeCar, DOOR, WX, WY, FLAG, CBOX, STANDERS, prefill: () => prefill() };
  return D;
})();
