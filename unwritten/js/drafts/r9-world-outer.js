'use strict';
// =====================================================================
//  DRAFT r9-world-outer (game bots, round 9, World of Antigo). Hidden: loads only with ?draft=r9-world-outer.
//  "The Courthouse square on a weekday morning in December." Code only: no image file is added or changed, and nothing is
//  written to the game's save. The draft's own state lives in localStorage 'unwritten-draft-r9-world-outer', tied to the save
//  it was played in (a NEW GAME starts it fresh).
//
//  1. THE BUILDING, RECOGNISABLE INSIDE. The courthouse's one plain room becomes three parts on its real outline:
//     the entry (the directory board, the county clerk's counter), the main hall (the treasurer's, the register of deeds'
//     and the clerk of circuit court's windows, benches, the notice board), and the courtroom behind it (the bench, the
//     jury box, the gallery, and the Liberty and Justice murals). Facts on the directory board: built 1905 to plans by
//     Kinney and Detweiler of Minneapolis, Port Wing brownstone (chosen as the least costly stone), a double stair to an
//     arched entrance, the glass addition of 2000, on the National Register since 1977.
//  2. THE WEEKDAY MATTERS. The offices keep the register of deeds' real hours (8:30 to 4:30, shut from noon to one,
//     recording until 3:30). On a weekday in office hours the hall has its morning business; at noon the deeds window
//     closes; after hours and at weekends the windows are shuttered and only the custodian is in. Outside, people cross
//     from the lot to the door on weekdays, and the square is empty at the weekend.
//  3. THE MORNING'S ERRANDS (playable facts). Four people in the hall each need one true thing, and each placard on the
//     right window holds it: the tax bill's due dates; how long jury service can keep you; whether a deed can still be
//     recorded today (the answer changes with the hour); what two certified birth certificates cost. Read the placard,
//     then tell them. A right answer sends them to the right window; a wrong one sends them the wrong way for a while.
//  4. LENSES THROUGH WHAT PEOPLE DO: two neighbours at the board's agenda disagree about the vacant administrator seat
//     and each does something (one signs in to speak, one asks for the budget to read first); a woman who stops at the church door across
//     across Third Avenue; a juror who came to grumble; the custodian; an old man outside who admires the cheap stone.
//  5. THE DOOR FOR THE STORIES SIDE: the notice nobody posted. Beside the board's real agenda, a second sheet: a special
//     meeting to fill the vacant seat, with no time, no date and no place. Reading it feeds it: it posts itself in one more
//     public place (the courthouse door, the Public Safety Building, City Hall). Taking it to the county clerk, with what
//     a notice must say (time, date, place and subject, at least 24 hours ahead: Wis. Stat. 19.84), gets it stamped,
//     filed as a record and every copy taken down. Hooks: DRAFT_R9B.door.
//  Preview: &hour=10 (0-24) and &day=tue (sun..sat) set the clock the courthouse reads; &hour also moves the sun.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: every clerk, neighbour and juror is invented, and the
//  county board appears only as "the board".
// =====================================================================
const DRAFT_R9B = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof ROOM_HOOK === 'undefined') return null;
  const CH = BLD.find(b => b && b.landmark === 'court');
  if (!CH) return null;
  const LK = 'unwritten-draft-r9-world-outer';
  const K = '#1a1410'; // ink

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, done: {}, wrong: {}, fed: 0, solved: 0, watch: {}, closing: 0 });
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

  // ------------------------------------------------------------------ the clock the courthouse reads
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
  function clock() {
    let hr = 10,
      dow = 2;
    try {
      const a = antigoNow();
      hr = a.hr;
      dow = new Date(a.day + 'T12:00:00Z').getUTCDay();
    } catch (e) {
      const d = new Date();
      hr = d.getHours() + d.getMinutes() / 60;
      dow = d.getDay();
    }
    if (HOUR_FIX !== null) hr = HOUR_FIX;
    if (DAY_FIX !== null) dow = DAY_FIX;
    return { hr, dow };
  }
  const weekday = () => {
    const d = clock().dow;
    return d >= 1 && d <= 5;
  };
  // The register of deeds' published hours (wrdaonline.org): 8:30 to 4:30, closed 12 to 1, recording cut-off 3:30.
  // STAND-IN: the other offices are given the same hours until Christian checks them.
  const open = () => {
    const h = clock().hr;
    return weekday() && h >= 8.5 && h < 16.5;
  };
  const lunch = () => {
    const h = clock().hr;
    return open() && h >= 12 && h < 13;
  };
  const rodOpen = () => open() && !lunch();
  const fmtHr = h => {
    const H = Math.floor(h),
      M = Math.round((h - H) * 60);
    return ((H + 11) % 12) + 1 + ':' + String(M).padStart(2, '0') + (H < 12 ? ' a.m.' : ' p.m.');
  };

  const D = (window.DRAFT_R9B = {
    state: S,
    clock,
    open,
    lunch,
    // the door for the Stories side (see the .md): push fn(state, 'look') into hooks; return lines to replace the look.
    // drawHooks: fn(X, Y) draws over the notice in screen px inside the room. Set door.solved = false to re-open it.
    door: { hooks: [], drawHooks: [], fed: 0, solved: false, places: [] },
  });
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);

  // ================================================================== INSIDE
  // ------------------------------------------------------------------ people (the game's own generator picks their sheets)
  Object.assign(FOLKS, {
    r9b_tax: { skin: '#ecc19c', hair: '#d8d4cc', shirt: '#7a3a4a', shirt2: '#6a2e3e', pants: '#3a3a44', shoes: '#2a2224' },
    r9b_juror: { skin: '#d9a77c', hair: '#4a3020', shirt: '#3e5a3a', shirt2: '#344e30', pants: '#3a4a6a', shoes: '#5a3a24' },
    r9b_deed: { skin: '#e2b48e', hair: '#2a1e18', shirt: '#2a3a5a', shirt2: '#22304e', pants: '#26262c', shoes: '#1a1a1e' },
    r9b_dad: { skin: '#c99878', hair: '#3a2a20', shirt: '#8a6a3a', shirt2: '#7a5a30', pants: '#3a4a6a', shoes: '#5a3a24' },
    r9b_pro: { skin: '#e8b890', hair: '#8a4a2a', shirt: '#4a6a8a', shirt2: '#3e5a78', pants: '#3a3a44', shoes: '#2a2224' },
    r9b_con: { skin: '#e0b088', hair: '#9a9488', shirt: '#6a4a3a', shirt2: '#5a3e30', pants: '#4a4a3a', shoes: '#3a2a1e' },
    r9b_cust: { skin: '#d0a07a', hair: '#5a4a3a', shirt: '#5a6a5a', shirt2: '#4e5e4e', pants: '#4a5a4a', shoes: '#2a2224' },
    r9b_treas: { skin: '#e8c0a0', hair: '#6a4a2a', shirt: '#e8e4dc', shirt2: '#d0ccc4', pants: '#3a3a44', shoes: '#2a2224' },
    r9b_rod: { skin: '#c49070', hair: '#2a1e18', shirt: '#c8a060', shirt2: '#b08a50', pants: '#3a3a44', shoes: '#2a2224' },
    r9b_ccc: { skin: '#ecc19c', hair: '#a86a3a', shirt: '#5a4a7a', shirt2: '#4e406a', pants: '#3a3a44', shoes: '#2a2224' },
  });
  // which of the game's own townsfolk sheets each wears (so a woman is drawn as a woman), and a variant so no two match
  // every sheet here is a hands-free one (no grocery bag behind a county counter).
  // visitors keep their coats on (it's December: the game's own winter sheets); staff wear the indoor ones
  const WINTER = typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const WEAR = {
    r9b_tax: [WINTER ? 'winter_ew' : 'elder_w', 1],
    r9b_juror: [WINTER ? 'winter_m' : 'hiker', 0],
    r9b_deed: [WINTER ? 'winter_w' : 'townwoman', 1],
    r9b_dad: [WINTER ? 'winter_m' : 'runner_cool', 0],
    r9b_pro: [WINTER ? 'winter_w' : 'townwoman', 3],
    r9b_con: [WINTER ? 'winter_em' : 'elder_m', 2],
    r9b_cust: ['farmer', 1], // overalls, hands free
    r9b_treas: ['townwoman', 1],
    r9b_rod: ['hiker', 1], // hands free (the townsman sheet carries a grocery bag)
    r9b_ccc: ['townwoman', 2],
  };
  if (typeof tfsFolkPick === 'function')
    extend('tfsFolkPick', function (next, who) {
      const w = WEAR[who],
        d = w && typeof TFS !== 'undefined' && TFS.find(q => q.id === w[0]);
      return d ? { d, v: w[1] } : next(who);
    });
  // moving people in the hall: their facing and stride, read when the room draws them
  const MOVE = {};
  extendMethod(SPR, 'folk', function (next, who, cx, by, t, dir, moving) {
    const m = MOVE[who];
    if (m && G && G.inside) return next.call(this, who, cx, by, t, m.dir || dir, m.moving || moving);
    return next.call(this, who, cx, by, t, dir, moving);
  });

  // ------------------------------------------------------------------ the three offices' windows and what each placard says
  // Sources in r9-world-outer.md. STAND-IN wording.
  const OFFICES = {
    treas: {
      name: 'Treasurer',
      u0: 1,
      band: ['#4a8a5a', '#3a6e48', '#6aa878'],
      staff: 'r9b_treas',
      know: 'tax',
      placard: [
        '(Stand-in placard.) COUNTY TREASURER.',
        'Property tax bills go out in December. Pay it all, or the first installment, by January 31. The rest is due by July 31.',
        '(Stand-in: where Antigo residents pay the first installment is unverified, so the placard does not say.)',
      ],
      hello: "(Stand-in.) Treasurer's window. Looking at a tax bill? Every line on it is public: the city, the county, the schools, the tech college.",
    },
    rod: {
      name: 'Register of Deeds',
      u0: 12,
      band: ['#3a5a9a', '#2e4a80', '#5a7ab8'],
      staff: 'r9b_rod',
      know: 'rod',
      placard: [
        '(Stand-in placard.) REGISTER OF DEEDS. Open 8:30 to 4:30, closed from 12 to 1. Documents are recorded until 3:30.',
        'Certified copy of a birth certificate: $20. Each extra copy of the same record, in the same order: $3.',
        'Land records, and births, deaths and marriages.',
      ],
      hello: '(Stand-in.) Recording, or a certified copy? Land records go back to the county\'s first deeds.',
    },
    ccc: {
      name: 'Clerk of Circuit Court',
      u0: 21,
      band: ['#8a3a3a', '#6e2e2e', '#aa5a5a'],
      staff: 'r9b_ccc',
      know: 'jury',
      placard: [
        '(Stand-in placard.) CLERK OF CIRCUIT COURT. JURORS CHECK IN HERE.',
        "Jurors are drawn at random from the state's list of driver's licences and ID cards. A term can't run past 31 days, and nobody has to come in more than five days unless they're picked for a trial that runs longer.",
        'Pay is set by the county board: at least $16 a day, plus mileage.',
      ],
      hello: "(Stand-in.) Jurors sign in here. Everyone else: the courtroom's through the doors behind you, and the hearings are open.",
    },
  };
  const officeAt = u => Object.values(OFFICES).find(o => u >= o.u0 && u <= o.u0 + 5);
  const staffIn = o => (o === OFFICES.rod ? rodOpen() : open());

  // ------------------------------------------------------------------ the four errands (all lines STAND-INS)
  // Each: who, where they wait, what they ask, the true answer (gated on the placard), wrong answers and where they go.
  const ERR = {
    tax: {
      folk: 'r9b_tax',
      name: 'Woman with a tax bill',
      at: [4, 17],
      office: 'treas',
      know: 'tax',
      hi: [
        '(Stand-in.) "I came the long way, past Sts. Mary and Hyacinth across Third Avenue. I always stop at the door a minute. Then I bring the bill here and ask."',
        '"It came Saturday. Do I have to pay all of it before Christmas? I\'d rather know than guess."',
      ],
      q: 'Tell her when it is due?',
      right: 'All, or half by Jan. 31; the rest by July 31',
      wrong: [
        ['All of it by December 31', '(Stand-in.) "Before New Year\'s? Then I\'d better find out where to pay." She heads for the wrong window and stands there.'],
        ['Whenever you like', '(Stand-in.) "That can\'t be right. Nothing\'s whenever you like." She goes to read the placards herself.'],
      ],
      done: [
        '(Stand-in.) "January thirty-first for the first half. Then I\'ll pay half now, and the rest goes on the kitchen calendar for July."',
        '"I like to start the year knowing what\'s owed. Thank you, dear." She tucks the bill away and heads out to pay the first half.',
      ],
      after: '(Stand-in.) "Half now, half in July. It\'s written down now, so it\'s real."',
    },
    jury: {
      folk: 'r9b_juror',
      name: 'Man with a summons',
      at: [16, 18],
      office: 'ccc',
      know: 'jury',
      hi: [
        '(Stand-in.) He holds a summons by one corner. "Jury duty. I\'ve got a shop to run. Why me, anyway?"',
        '"And how long can they keep me? A month? Nobody will say."',
      ],
      q: 'Tell him how long?',
      right: 'Five days at most, unless he is on a trial',
      wrong: [
        ['Thirty-one days straight', '(Stand-in.) "A month!" He goes to tell the nearest window he can\'t do a month, and comes back no wiser. (Thirty-one days is the longest a term can run, not what anyone has to serve.)'],
        ['As long as they want', '(Stand-in.) "Figured." He goes to argue with the treasurer, who has nothing to do with it.'],
      ],
      done: [
        '(Stand-in.) "Five days, unless I\'m picked for a trial. And it\'s drawn at random off the licence list. So it\'s not personal."',
        '"Twelve people who don\'t know each other, made to decide something carefully. I guess I can give that a week." He goes to sign in.',
      ],
      after: '(Stand-in.) "Signed in. Sixteen dollars a day and mileage. It isn\'t the money."',
    },
    deed: {
      folk: 'r9b_deed',
      name: 'Woman with a deed',
      at: [19, 16],
      office: 'rod',
      know: 'rod',
      hi: [
        '(Stand-in.) A deed in a clear folder, signed and stamped. "A family farm, from the parents to the son. Is the deeds office still taking things today?"',
      ],
      q: 'Can it be recorded today?',
      // the true answer depends on the hour (8:30 to 4:30, closed 12 to 1, recording until 3:30)
      truth: () => {
        const h = clock().hr;
        if (!weekday() || h >= 15.5) return 'next';
        if (h >= 12 && h < 13) return 'one';
        if (h < 8.5) return 'half';
        return 'now';
      },
      opts: {
        now: 'Yes: go now',
        one: 'After one o\'clock',
        half: 'At 8:30, when it opens',
        next: 'Next business day',
      },
      done: {
        now: ['(Stand-in.) "Before the cut-off. Good." She goes straight to the register of deeds\' window.', '"Paper\'s either recorded or it isn\'t. Today it is."'],
        one: ['(Stand-in.) "Lunch, twelve to one. Fair. Somebody has to eat." She sits on a bench to wait.', '"I\'ll be first in line at one."'],
        half: ['(Stand-in.) "Then I\'m early." She sits on a bench to wait for half past eight.'],
        next: ['(Stand-in.) "Three-thirty cut-off. I knew that." She tucks the folder away.', '"Tomorrow at 8:30, then. It keeps."'],
      },
      wrongLine: '(Stand-in.) She goes to the window and reads the placard herself, then comes back. "Not what it says."',
      after: '(Stand-in.) "Recorded. It\'s in the county\'s books now, with all the others."',
    },
    cert: {
      folk: 'r9b_dad',
      name: 'Man with a passport form',
      at: [25, 17],
      office: 'rod',
      know: 'rod',
      hi: [
        '(Stand-in.) "My daughter\'s first passport. She\'s in school, it\'s a weekday, so it\'s me."',
        '"They want a certified birth certificate, and I want one for her file at home. Two copies. What do I owe?"',
      ],
      q: 'Tell him what two copies cost?',
      right: '$23 ($20, then $3 for the second)',
      wrong: [
        ['$40', '(Stand-in.) He counts out forty and goes to the window. The clerk hands seventeen back. "Second copy in the same order is three."'],
        ['$20', '(Stand-in.) He goes up with a twenty and comes back for three more.'],
      ],
      done: [
        '(Stand-in.) "Twenty, and three for the second. Twenty-three." He has it ready before he gets to the window.',
        '"Her grandmother keeps asking when she\'ll see the old country. One form at a time."',
      ],
      after: '(Stand-in.) "Two copies, raised seal. Don\'t fold it, the man said. I won\'t."',
    },
  };
  const ERR_IDS = Object.keys(ERR);

  // ------------------------------------------------------------------ the board's agenda and the two neighbours reading it
  // STAND-IN agenda, its order modelled on the board's published minutes (July 27, 2026): call to order, the Pledge of
  // Allegiance and a moment of silence, roll call, citizens and delegations, the administrative coordinator's report.
  // No date, room or member is given. Wis. Stat. 19.84 (notice), 59.18 (the administrator is appointed by the board).
  const AGENDA = [
    '(Stand-in.) The board\'s agenda, typed, pinned at the corners. NOTICE OF MEETING: the county board of supervisors.',
    'It gives the time, the date, the place, and every subject: call to order; the Pledge of Allegiance and a moment of silence; roll call; citizens and delegations; the administrative coordinator\'s report; the county administrator position, for discussion.',
    'A typed line at the foot: posted under Wis. Stat. 19.84, which wants the time, date, place and subject matter, at least 24 hours before the meeting, in public places likely to be seen.',
    'Under it, someone has pencilled: "Administrator: appointed by majority vote of the board. 59.18."',
  ];
  const WATCH = {
    pro: {
      folk: 'r9b_pro',
      name: 'Neighbour at the board',
      at: [4, 14],
      a: [
        '(Stand-in.) "A county this size needs one professional who answers to the board for all of it. Post the job, pay what it takes, and stop running it by committee."',
        '"I\'m not going to complain about it on the internet. There\'s a line on that agenda for citizens. I\'m signing up for it."',
      ],
      did: '(Stand-in.) She has signed in to speak under citizens and delegations. "Three minutes. I\'ve timed it twice."',
    },
    con: {
      folk: 'r9b_con',
      name: 'Neighbour at the board',
      at: [5, 20],
      a: [
        '(Stand-in.) "Three people have been covering it, the clerk and finance and personnel. If it works, why buy a whole salary?"',
        '"She thinks I haven\'t read the budget. She\'s right. The budget\'s a public record. I\'m going to ask the clerk for it, and read it before I say a word."',
      ],
      did: '(Stand-in.) He has the budget under his arm, thick as a phone book. "Page one\'s already got a number I didn\'t know."',
    },
  };
  const BOTH =
    '(Stand-in.) They\'ll both be at the meeting, on opposite sides of the room. "Either way," one of them says, "the board appoints. Majority vote."';

  // ------------------------------------------------------------------ the notice nobody posted (the door)
  // STAND-IN prose. Each reading posts it in one more public place (19.84(1)(b) asks for at least three).
  const PLACES = [
    { id: 'court', name: "the courthouse's front door" },
    { id: 'psb', name: 'the Public Safety Building door' },
    { id: 'city', name: "City Hall's door" },
  ];
  const READS = [
    '(Stand-in.) "The vacant seat will go to the one the town has read the most. Reading counts as a vote. You have just voted."',
    '(Stand-in.) "Everyone already knows the place. Everyone already knows the time. That is what a story is for."',
    '(Stand-in.) "Posted in three public places. Now it looks like a notice. Now it is one."',
  ];
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  function syncDoor() {
    D.door.fed = fed();
    D.door.solved = solved();
    D.door.places = solved() ? [] : PLACES.slice(0, fed()).map(p => p.id);
  }
  function feed(why) {
    const s = S();
    if (s.fed < 3) s.fed++;
    save();
    syncDoor();
    return s.fed <= 3 ? PLACES[s.fed - 1] : null;
  }
  function noticeLook() {
    const s = S();
    for (const h of D.door.hooks) {
      try {
        const r = h(s, 'look');
        if (r && r.length) return say2(r);
      } catch (e) {}
    }
    const n = fed();
    say2(
      [
        '(Stand-in.) A second sheet, pinned beside the board\'s agenda. Typed like the real one, but the ink is still wet.',
        'NOTICE OF SPECIAL MEETING. SUBJECT: filling the vacant seat. TIME: (blank). DATE: (blank). PLACE: (blank). No initials in the corner.',
      ].concat(n ? ['(Stand-in.) Copies of it are up on ' + PLACES.slice(0, n).map(p => p.name).join(', ') + '.'] : []),
      () =>
        ask('The notice nobody posted.', [
          { t: 'Leave it', f: () => (DLG = null) }, // first, so mashing A never feeds it
          { t: 'Read it to the end', f: readNotice },
          { t: 'Take it to the ' + (open() ? 'county clerk' : 'custodian'), f: takeIt },
        ])
    );
  }
  function readNotice() {
    const n = fed();
    if (n >= 3) return say2([READS[2], '(Stand-in.) It has said all it can. It is waiting for somebody to give it a date.']);
    const p = feed('read');
    say2([READS[n], '(Stand-in.) Somewhere outside, a staple goes in: a copy is up on ' + p.name + '.']);
  }
  function takeIt() {
    const who = open() ? 'County clerk' : 'Custodian';
    const s = S();
    const opts = [];
    if (s.k.notice) opts.push({ t: 'Time, date, place, subject; 24 hours ahead', f: truth });
    opts.push({ t: 'Two hours is enough', f: twoHours });
    opts.push({ t: 'Just the subject. Everyone knows where.', f: nicer });
    if (!s.k.notice) opts.push({ t: "I don't know yet", f: dunno });
    say2(
      [
        [who, open() ? '(Stand-in.) "I didn\'t post that. I post the board\'s notices, and I know every one I\'ve posted."' : '(Stand-in.) "Clerk\'s gone home. I\'ll put it in her box with whatever you tell me."'],
        [who, '(Stand-in.) "So tell me. What does a notice of a meeting have to give, and how far ahead?"'],
      ],
      () => ask('What must a meeting notice say?', opts)
    );
  }
  function dunno() {
    say2([[open() ? 'County clerk' : 'Custodian', '(Stand-in.) "Read the real one next to it. It says, at the bottom."']]);
  }
  function twoHours() {
    say2([
      [open() ? 'County clerk' : 'Custodian', '(Stand-in.) "Two hours is the least there can ever be, and only for good cause. Most of the time it\'s twenty-four. And that sheet hasn\'t got a time at all."'],
      '(Stand-in.) True, just not this. The notice stays where it is.',
    ]);
  }
  function nicer() {
    const p = feed('nicer');
    say2([
      [open() ? 'County clerk' : 'Custodian', '(Stand-in.) "Huh. Then I suppose it can stay up till somebody says otherwise."'],
      p ? '(Stand-in.) Somewhere outside, a staple goes in: a copy is up on ' + p.name + '.' : '(Stand-in.) The sheet looks a little more official than it did.',
    ]);
  }
  function truth() {
    const s = S();
    s.solved = 1;
    save();
    syncDoor();
    STAMP.t = 90;
    say2([
      [open() ? 'County clerk' : 'Custodian', '(Stand-in.) "Time, date, place and subject, twenty-four hours ahead. That\'s right. And this has one out of four."'],
      open()
        ? '(Stand-in.) She unpins it, stamps it RECEIVED, and writes across the top in pencil: NOT A NOTICE. NO TIME, DATE OR PLACE.'
        : '(Stand-in.) He unpins it, and writes across the top: FOR THE CLERK. NO TIME, DATE OR PLACE.',
      '(Stand-in.) "It goes in the file with the board\'s papers. Somebody wrote it, so it\'s a record. We don\'t throw records out."',
      s.fed ? '(Stand-in.) The custodian goes out with a staple puller. Every copy comes down.' : '(Stand-in.) The board\'s own agenda is the only notice on the board again.',
    ]);
  }
  const STAMP = { t: 0 };

  // ------------------------------------------------------------------ the room: rebuilt on the courthouse's real outline
  const NAMES = {
    r9b_treas: 'Treasurer\'s clerk',
    r9b_rod: 'Deeds clerk',
    r9b_ccc: 'Court clerk',
    r9b_cust: 'Custodian',
  };
  let ROOMF = null; // the built room
  const live = {}; // errand id -> { n (npc), path, goal, gone }
  const H = (ROOM_HOOK['Langlade County Courthouse'] = ROOM_HOOK['Langlade County Courthouse'] || {});
  const _lay = H.layout,
    _look = H.look,
    _zone = H.zone;
  // the entry line reads the courthouse's clock (the building stays enterable at all hours, so the notice is never gated)
  Object.defineProperty(H, 'line', {
    configurable: true,
    get() {
      if (!weekday())
        return '(Stand-in.) The Langlade County Courthouse on a weekend. Every window shuttered, the hall quiet. Only the custodian is in, doing the floors.';
      if (!open() && clock().hr < 8.5)
        return '(Stand-in.) The Langlade County Courthouse before opening. The windows are still shuttered; the custodian is finishing the floors. Half past eight, the offices open.';
      if (!open())
        return '(Stand-in.) The Langlade County Courthouse after hours. The windows are shuttered and the custodian is mopping the marble. The notice board is still lit.';
      return lunch()
        ? '(Stand-in.) The Langlade County Courthouse at noon. Marble floors, the offices off the main hall, and a card in the deeds window: back at one.'
        : '(Stand-in.) The Langlade County Courthouse, 1905. Marble floors and the hum of a weekday: the offices off the main hall, and the courtroom behind it.';
    },
  });
  H.layout = (F, c) => {
    if (_lay) _lay(F, c);
    try {
      build(F, c);
    } catch (e) {
      D.err = String(e);
    }
  };
  function build(F) {
    const R = F.R;
    // the shape this draft was laid out on: a 31 x 32 plan with an entry hall at x 7..10 below the main block
    if (F.W !== 31 || F.H < 31 || !R[23] || R[23].slice(7, 11).join('') !== '....') {
      D.err = 'courthouse plan changed: ' + F.W + 'x' + F.H;
      return;
    }
    ROOMF = F;
    // clear the main block (rows 1..22) back to floor
    for (let v = 1; v <= 22; v++) for (let u = 1; u <= 29; u++) R[v][u] = '.';
    F.npcs = F.npcs.filter(n => n.folk === 'clerk'); // the county clerk's counter in the entry stays (civic.js)
    const put = (u, v, t) => {
      if (R[v] && R[v][u] === '.') R[v][u] = t;
    };
    // the courtroom (rows 1..10) behind a wall (row 11) with double doors (8..10 open)
    for (let u = 1; u <= 29; u++) if (u < 8 || u > 10) R[11][u] = 'W';
    for (let u = 13; u <= 17; u++) put(u, 2, 'j');
    put(19, 1, 'r9b_mu');
    put(20, 1, 'r9b_mu');
    put(21, 1, 'r9b_mu');
    for (let u = 23; u <= 28; u++) {
      put(u, 3, 'p');
      put(u, 5, 'p');
    }
    for (const v of [7, 9]) for (let u = 2; u <= 17; u++) if (u < 8 || u > 10) put(u, v, 'p');
    put(1, 1, 'P');
    put(29, 1, 'P');
    // the main hall (rows 12..22): three office windows along the back of the hall, benches, the notice board on the west wall
    for (const o of Object.values(OFFICES)) {
      put(o.u0, 12, 'F');
      put(o.u0 + 5, 12, 'F');
      for (let u = o.u0 + 1; u <= o.u0 + 4; u++) {
        R[12][u] = 'x';
        R[13][u] = 'r9b_w';
      }
      put(o.u0, 13, 'F');
      put(o.u0 + 5, 13, 'F');
      F.npcs.push({ x: o.u0 + 2, y: 12, folk: o.staff, name: NAMES[o.staff], when: () => staffIn(o), talk: () => windowTalk(o) });
    }
    for (let u = 27; u <= 29; u++) put(u, 12, 'P');
    put(1, 16, 'r9b_nb');
    put(1, 17, 'r9b_nb');
    for (const u of [13, 14, 15, 20, 21, 22]) put(u, 22, 'H');
    put(29, 21, 'P');
    put(1, 21, 'P');
    // the entry: the directory board on its east wall
    if (R[24] && R[24][7] === '.') R[24][7] = 'r9b_dir';
    // the custodian, in when the offices are shut
    F.npcs.push({ x: 9, y: 24, folk: 'r9b_cust', name: 'Custodian', when: () => !open(), talk: custTalk });
    // the county clerk: the door's answer, the board, then her own business (civic.js)
    for (const n of F.npcs)
      if (n.folk === 'clerk') {
        const own = n.talk;
        n.when = () => open();
        n.talk = () => clerkTalk(own);
      }
    // the two neighbours at the board, and the four errands
    for (const [id, w] of Object.entries(WATCH))
      F.npcs.push({ x: w.at[0], y: w.at[1], folk: w.folk, name: w.name, when: () => open() && !(S().watch[id] > 1), talk: () => watchTalk(id) });
    for (const id of ERR_IDS) {
      const e = ERR[id],
        n = { x: e.at[0], y: e.at[1], folk: e.folk, name: e.name, talk: () => errTalk(id) };
      n.when = () => open() && !(live[id] && live[id].gone) && !(S().done[id] && !live[id]);
      live[id] = null;
      F.npcs.push(n);
      e.n = n;
    }
  }
  H.zone = (F, x, y) => {
    if (_zone) {
      const z = _zone(F, x, y);
      if (z) return z;
    }
    if (F !== ROOMF) return null;
    return y <= 10 ? 'COURTROOM' : y <= 22 ? 'MAIN HALL' : 'ENTRY';
  };
  H.look = (F, x, y, t, n) => {
    if (F === ROOMF) {
      // the inside mode hands over '#' for multi-letter props (as the Kove notes), so read the room's own tile
      const own = roomT(F, x, y);
      if (typeof own === 'string' && own.length > 1) t = own;
      if (t === 'r9b_w') {
        const o = officeAt(x);
        if (o) return windowTalk(o), true;
      }
      if (t === 'r9b_nb') return (y === 16 || solved() ? agendaLook() : noticeLook()), true;
      if (t === 'r9b_mu') return muralLook(), true;
      if (t === 'r9b_dir') return directoryLook(), true;
      if (t === 'H' && !n) return say2(['(Stand-in.) A long oak bench, worn pale where people have waited for their number.']), true;
      if (t === 'x') return say2(['Behind the counter.']), true;
    }
    return _look ? _look(F, x, y, t, n) : false;
  };

  // ------------------------------------------------------------------ talking (all STAND-INS)
  function windowTalk(o) {
    const s = S();
    if (!staffIn(o)) {
      const why = !weekday()
        ? '(Stand-in.) The window is shuttered for the weekend. The placard is still up.'
        : lunch() && o === OFFICES.rod
          ? '(Stand-in.) A card hangs in the window: back at one. The placard is still up.'
          : '(Stand-in.) The window is shuttered for the night. The placard is still up.';
      return say2([why], () => ask(o.name + ' (closed)', [{ t: 'Read the placard', f: () => readPlacard(o) }, { t: 'Leave it' }]));
    }
    ask(o.name + ': ' + o.hello.replace('(Stand-in.) ', ''), [
      { t: 'Read the placard', f: () => readPlacard(o) },
      { t: 'Just looking' },
    ]);
  }
  function readPlacard(o) {
    S().k[o.know] = 1;
    save();
    say2(o.placard);
  }
  function agendaLook() {
    S().k.notice = 1;
    save();
    say2(AGENDA.concat(solved() ? ['(Stand-in.) Beside it, an empty pin where the other sheet was. It is in the file now.'] : []));
  }
  function directoryLook() {
    say2([
      '(Stand-in.) The directory board: white letters pressed into black felt. TREASURER, REGISTER OF DEEDS, CLERK OF CIRCUIT COURT in the main hall; COUNTY CLERK at the door; the courtroom behind.',
      'A brass plate beside it: built in 1905 to plans by Kinney and Detweiler of Minneapolis. It replaced the county\'s first, plainer courthouse.',
      "The walls are Port Wing brownstone, the reddish stone from Lake Superior's shore; the county picked it because it cost the least. A double stair curves up to the arched entrance.",
      'The glass addition came in 2000. The building has been on the National Register of Historic Places since 1977.',
    ]);
  }
  function muralLook() {
    say2([
      '(Stand-in.) Above the bench, painted right onto the wall: two robed figures. (Stand-in: what they hold here is drawn from the usual emblems, not from the real murals; Christian to check.)',
      'Liberty and Justice. The murals in the courtroom and on the top floor are by Axel E. Soderberg, a painter born in Sweden.',
    ]);
  }
  function clerkTalk(own) {
    const opts = [];
    if (!solved()) opts.push({ t: 'Who posted the second notice?', f: takeIt });
    opts.push({
      t: 'When does the board meet?',
      f: () =>
        say2([
          ['County clerk', '(Stand-in.) "It\'s on the board in the hall: time, date, place and every subject. I post it at least a day ahead, in more than one place. Anybody can come and sit."'],
          ['County clerk', '(Stand-in.) "The administrator\'s seat is on it again. The board appoints, by majority vote. Until then the three of us cover it, and the chair gives a report."'],
        ]),
    });
    opts.push({ t: 'Other county business', f: () => (own ? own() : null) });
    opts.push({ t: 'Bye' });
    ask("County clerk: (Stand-in.) County clerk. The board's papers, elections, licences. What can I do?".replace('(Stand-in.) ', ''), opts);
  }
  function custTalk() {
    const opts = [];
    if (!solved()) opts.push({ t: 'About the second notice', f: takeIt });
    opts.push({ t: 'Bye' });
    say2(
      [
        [
          'Custodian',
          !weekday()
            ? '(Stand-in.) "Weekend. Offices open Monday at half past eight. I do the floors when nobody\'s walking on them."'
            : '(Stand-in.) "Offices are shut. Half past eight tomorrow. Marble shows every boot in December, so I go over it twice."',
        ],
        ['Custodian', '(Stand-in.) "Building\'s older than anybody in it. You don\'t hurry it. You keep it."'],
      ],
      () => ask('Custodian', opts)
    );
  }
  function watchTalk(id) {
    const s = S(),
      w = WATCH[id];
    if (!s.watch[id]) {
      s.watch[id] = 1;
      save();
      return say2(w.a.map(l => [w.name, l]), () => {
        if (s.watch.pro && s.watch.con) {
          say2([BOTH]);
          // both go and do what they said: off to the clerk's counter in the entry, then gone
          for (const k of Object.keys(WATCH)) s.watch[k] = 2;
          save();
          for (const k of Object.keys(WATCH)) sendOff(WATCH[k].folk, [8, 26]);
        }
      });
    }
    return say2([[w.name, w.did]]);
  }
  function errTalk(id) {
    const s = S(),
      e = ERR[id],
      L = live[id];
    if (L && L.goal) return say2([[e.name, '(Stand-in.) "On my way."']]);
    if (s.done[id]) return say2([[e.name, e.after]]);
    if (id === 'deed' && s.wait && s.wait.deed && rodOpen() && clock().hr < 15.5) {
      // she waited out the lunch hour (or the opening): now she goes
      s.done.deed = 1;
      save();
      return say2([[e.name, '(Stand-in.) "One o\'clock. Here I go."']], () => go(id));
    }
    const opts = [];
    if (s.k[e.know]) {
      if (id === 'deed') {
        const tr = e.truth();
        const ks = tr === 'half' ? ['now', 'half', 'one', 'next'] : ['now', 'one', 'next'];
        for (const k of ks) opts.push({ t: e.opts[k], f: () => deedAnswer(k, tr) });
      } else {
        opts.push({ t: e.right, f: () => rightAnswer(id) });
        for (const [t, line] of e.wrong) opts.push({ t, f: () => wrongAnswer(id, line) });
        // shuffle by the save so the true one isn't always first
        const r = (s.sid ? +s.sid.slice(-2) : 7) + id.length;
        for (let i = opts.length - 1; i > 0; i--) {
          const j = (r * (i + 3)) % (i + 1);
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
      }
    } else opts.push({ t: "I don't know yet", f: () => say2(['(Stand-in.) "Somebody in this building has it written down. They always do."', "(Every window has a placard. Read the right one, then come back.)"]) });
    opts.push({ t: 'Not now' });
    say2(e.hi.map(l => [e.name, l]), () => ask(e.q, opts));
  }
  function deedAnswer(k, tr) {
    const e = ERR.deed,
      s = S();
    if (k !== tr) return say2([[e.name, e.wrongLine]], () => wander('deed'));
    say2(e.done[k].map(l => [e.name, l]), () => {
      if (k === 'now') {
        s.done.deed = 1;
        save();
        go('deed');
      } else if (k === 'one' || k === 'half') {
        s.wait = s.wait || {};
        s.wait.deed = 1;
        save();
        sendTo('deed', [21, 21], false); // to the bench, to wait
      } else {
        s.done.deed = 1;
        save();
        sendOff('r9b_deed', [8, 26]);
        live.deed = live.deed || {};
      }
    });
  }
  function rightAnswer(id) {
    const e = ERR[id],
      s = S();
    s.done[id] = 1;
    save();
    say2(e.done.map(l => [e.name, l]), () => go(id));
  }
  function wrongAnswer(id, line) {
    S().wrong[id] = (S().wrong[id] | 0) + 1;
    save();
    say2([[ERR[id].name, line]], () => wander(id));
  }

  // ------------------------------------------------------------------ walking people around the hall
  const roomFloorAt = (u, v) => ROOMF && ROOMF.R[v] && ROOM_WALK.has(ROOMF.R[v][u]);
  function pathTo(a, b, who) {
    const key = (u, v) => u + ',' + v,
      prev = new Map([[key(a[0], a[1]), null]]),
      q = [a];
    while (q.length) {
      const [u, v] = q.shift();
      if (u === b[0] && v === b[1]) break;
      for (const [du, dv] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const x = u + du,
          y = v + dv,
          k = key(x, y);
        if (prev.has(k) || !roomFloorAt(x, y)) continue;
        const o = ROOMF.npcs.find(n => n.x === x && n.y === y && n.folk !== who && !roomNpcGone(n));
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
  function npcOf(folk) {
    return ROOMF && ROOMF.npcs.find(n => n.folk === folk);
  }
  // to the front of their office's window, a while there, then out through the entry
  function go(id) {
    if (id === 'tax') {
      // UNVERIFIED for Christian: whether Antigo's first installment is paid to the city or the county, so she just leaves
      const n = ERR.tax.n;
      if (n) live.tax = { n, goal: [9, 29], leave: true, wait: 240 };
      return;
    }
    const o = OFFICES[ERR[id].office];
    sendTo(id, [o.u0 + 2 + (id === 'cert' ? 1 : 0), 14], true);
  }
  function sendTo(id, goal, thenLeave) {
    const n = ERR[id].n;
    if (!n) return;
    live[id] = { n, goal, thenLeave, wait: 0 };
  }
  function sendOff(folk, goal) {
    const n = npcOf(folk);
    if (!n) return;
    const id = Object.keys(ERR).find(k => ERR[k].folk === folk) || folk;
    live[id] = { n, goal, thenLeave: false, leave: true, wait: 0 };
  }
  // a wrong answer: off to the wrong place a while, then back to their spot
  function wander(id) {
    const e = ERR[id],
      o = Object.values(OFFICES).find(q => q !== OFFICES[e.office]) || OFFICES.treas;
    live[id] = { n: e.n, goal: [o.u0 + 3, 14], back: e.at.slice(), wait: 0 };
  }
  let tick = 0;
  function stepPeople() {
    if (!ROOMF || !G || !G.inside || FIG_FLOORS[G.inside.f] !== FIG_FLOORS['room' + CH.id]) return;
    tick++;
    if (STAMP.t > 0) STAMP.t--;
    if (tick % 30 === 0) checkClosing(); // the closing line waits for any open dialogue to finish
    {
      // the woman with the deed, waiting on a bench: when the window opens she goes on her own
      const s = S();
      if (s.wait && s.wait.deed && !s.done.deed && rodOpen() && clock().hr < 15.5 && !(live.deed && live.deed.goal)) {
        s.done.deed = 1;
        save();
        go('deed');
      }
    }
    for (const [id, L] of Object.entries(live)) {
      if (!L || L.gone || !L.n) continue;
      const n = L.n,
        m = (MOVE[n.folk] = MOVE[n.folk] || { dir: 'down', moving: false });
      if (!L.goal) continue;
      if (n.x === L.goal[0] && n.y === L.goal[1]) {
        m.moving = false;
        m.dir = L.leave ? 'down' : 'up';
        if (L.wait++ < 300) continue; // about five seconds at the window
        if (L.back) {
          L.goal = L.back;
          L.back = null;
          L.wait = 0;
          L.home = true;
          continue;
        }
        if (L.home) {
          live[id] = null;
          m.dir = 'down';
          continue;
        }
        if (L.thenLeave) {
          L.goal = [9, 29];
          L.thenLeave = false;
          L.leave = true;
          L.wait = 240;
          continue;
        }
        if (L.leave) {
          L.gone = true;
          checkClosing();
          continue;
        }
        L.goal = null;
        continue;
      }
      if (tick % 12) continue;
      const p = pathTo([n.x, n.y], L.goal, n.folk);
      const nx = p && p[0];
      if (!nx || (G.inside.x === nx[0] && G.inside.y === nx[1])) {
        m.moving = false;
        if ((L.stuck = (L.stuck | 0) + 1) > 40) {
          // boxed in for a while: step through, the way people do in a busy hall
          if (p && p.length) [n.x, n.y] = p[p.length - 1];
          L.stuck = 0;
        }
        continue;
      }
      L.stuck = 0;
      m.dir = nx[0] > n.x ? 'right' : nx[0] < n.x ? 'left' : nx[1] > n.y ? 'down' : 'up';
      m.moving = true;
      n.x = nx[0];
      n.y = nx[1];
    }
  }
  function checkClosing() {
    const s = S();
    if (s.closing || DLG || !ERR_IDS.every(id => s.done[id] && live[id] && live[id].gone)) return;
    s.closing = 1;
    save();
    say2([
        '(Stand-in.) The hall goes quiet the way it does on a weekday once the morning\'s business is done: everybody\'s errand run, and nobody made a fuss about it.',
      ]);
  }
  extendMethod(MODES.inside, 'update', function (next) {
    const r = next.call(this);
    try {
      stepPeople();
    } catch (e) {}
    return r;
  });
  // people sent off earlier this session (or on another visit) stay gone once the room is rebuilt
  extend('roomRefresh', function (next) {
    next();
    for (const id of ERR_IDS) if (live[id] && live[id].gone) live[id] = { gone: true };
  });

  // ------------------------------------------------------------------ the new fittings, drawn in code
  // A sub-set of its own (the courthouse fittings), every piece by the same rules: 1 px #1a1410 ink, flat fills in three
  // tones, whole pixels, no alpha and no gradients, on the rooms' 24 px tile.
  const box = (x, y, w, h, c) => {
    qp(K, x - 1, y - 1, w + 2, h + 2);
    qp(c, x, y, w, h);
  };
  function drawWindow(Fm, x, y) {
    const X = x * 24,
      Y = y * 24,
      o = officeAt(x),
      first = o && x === o.u0 + 1,
      shut = o && !staffIn(o);
    // the counter: oak, top lit, face shaded
    box(X, Y + 4, 24, 16, '#7a5434');
    qp('#9a6a40', X, Y + 4, 24, 3);
    qp('#5a3a22', X, Y + 17, 24, 3);
    // the glass above it in a dark oak frame
    box(X + 2, Y - 16, 20, 18, '#5a3a22');
    qp(shut ? '#c8bca0' : '#9ab8d0', X + 4, Y - 14, 16, 14);
    if (shut) {
      for (let i = 0; i < 4; i++) qp('#a89c80', X + 4, Y - 12 + i * 4, 16, 1); // a pulled shade
    } else qp('#c8dce8', X + 5, Y - 13, 2, 12);
    if (first && o) {
      // the office's placard: cream card, a band of the office's colour, grey lines (no letters)
      box(X + 6, Y + 8, 12, 8, '#f0e8d4');
      qp(o.band[0], X + 6, Y + 8, 12, 2);
      qp('#8a8478', X + 8, Y + 11, 8, 1);
      qp('#8a8478', X + 8, Y + 13, 6, 1);
    }
    if (o === OFFICES.rod && x === o.u0 + 3 && lunch()) {
      // back at one: a hanging card, red border
      qp(K, X + 6, Y - 20, 1, 6);
      qp(K, X + 17, Y - 20, 1, 6);
      box(X + 4, Y - 14, 16, 8, '#b83a2a');
      qp('#f4f0e4', X + 5, Y - 13, 14, 6);
      qp('#5a5048', X + 7, Y - 11, 10, 1);
    }
  }
  function drawBoard(Fm, x, y) {
    const X = x * 24,
      Y = y * 24;
    // cork in an oak frame, hung on the west wall
    box(X + 4, Y - 14, 18, 26, '#5a3a22');
    qp('#b08a5a', X + 6, Y - 12, 14, 22);
    qp('#c8a070', X + 6, Y - 12, 14, 2);
    if (y === 16) {
      // the board's agenda: a white sheet, typed lines, four pins
      box(X + 8, Y - 10, 10, 14, '#f4f2ea');
      for (let i = 0; i < 5; i++) qp('#6a6a72', X + 9, Y - 8 + i * 3, i === 0 ? 8 : 6 + (i % 2) * 2, 1);
      qp('#c83a2a', X + 8, Y - 10, 1, 1);
      qp('#c83a2a', X + 17, Y - 10, 1, 1);
      // and a sign-in sheet once the neighbour has signed it
      if (S().watch.pro > 1) {
        box(X + 9, Y + 5, 8, 4, '#f0e8d4');
        qp('#3a3a8a', X + 10, Y + 6, 5, 1);
      }
    } else if (!solved()) {
      // the notice nobody posted: whiter than white, and its lines run on in loops
      box(X + 8, Y - 10, 10, 14, '#ffffff');
      qp('#2a2a30', X + 9, Y - 8, 8, 1);
      const n = fed(),
        w = (tick >> 5) % 3;
      for (let i = 0; i < 4; i++) {
        const yy = Y - 5 + i * 3;
        qp('#3a2a5a', X + 9, yy, 2 + ((i + w + n) % 3) * 2, 1);
        qp('#3a2a5a', X + 10 + ((i + w) % 3), yy - 1, 1, 1);
      }
      if (STAMP.t > 0) box(X + 10, Y - 4, 6, 6, '#c83a2a');
      for (const h of D.door.drawHooks)
        try {
          h(QX + X + 8, QY + Y - 10);
        } catch (e) {}
    } else {
      qp('#c83a2a', X + 12, Y - 8, 1, 1); // the empty pin
      qp('#8a6a40', X + 8, Y - 4, 10, 1);
    }
  }
  function drawMural(Fm, x, y) {
    const X = x * 24,
      Y = y * 24,
      i = x - 19; // 0, 1, 2 across
    // a gilt frame across three tiles; a sky field; Justice (left) with the scales, Liberty (right) with the torch
    qp(K, X, Y - 22, 24, 1);
    qp(K, X, Y + 5, 24, 1);
    qp('#c8a040', X, Y - 21, 24, 2);
    qp('#8a6a20', X, Y + 3, 24, 2);
    qp('#6a8ab0', X, Y - 19, 24, 22);
    qp('#8aa8c8', X, Y - 19, 24, 6);
    if (i === 0) {
      qp(K, X - 1, Y - 22, 1, 28);
      qp('#c8a040', X, Y - 21, 2, 26);
    }
    if (i === 2) {
      qp(K, X + 24, Y - 22, 1, 28);
      qp('#8a6a20', X + 22, Y - 21, 2, 26);
    }
    const fig = (fx, arm) => {
      box(fx, Y - 8, 8, 10, '#e8e0cc'); // robe
      qp('#c8bca0', fx + 5, Y - 8, 3, 10);
      box(fx + 2, Y - 13, 4, 4, '#e0b48a'); // head
      qp('#8a5a30', fx + 2, Y - 13, 4, 1);
      if (arm === 'scales') {
        qp(K, fx - 3, Y - 12, 1, 6);
        qp('#c8a040', fx - 6, Y - 12, 7, 1);
        qp('#c8a040', fx - 6, Y - 10, 3, 1);
        qp('#c8a040', fx - 2, Y - 10, 3, 1);
      } else {
        qp(K, fx + 10, Y - 16, 1, 8);
        box(fx + 9, Y - 19, 3, 2, '#e8862a');
        qp('#f0c040', fx + 10, Y - 19, 1, 1);
      }
    };
    if (i === 0) fig(X + 12, 'scales');
    if (i === 2) fig(X + 4, 'torch');
    if (i === 1) {
      // between them, the state's seal kept plain: a gilt ring
      box(X + 8, Y - 12, 8, 8, '#c8a040');
      qp('#6a8ab0', X + 10, Y - 10, 4, 4);
    }
  }
  function drawDirectory(Fm, x, y) {
    const X = x * 24,
      Y = y * 24;
    box(X + 6, Y - 14, 16, 24, '#5a3a22');
    qp('#2a2830', X + 8, Y - 12, 12, 20);
    for (let i = 0; i < 6; i++) qp('#e8e4dc', X + 9, Y - 10 + i * 3, i % 2 ? 6 : 9, 1);
    box(X + 10, Y + 12, 8, 3, '#c8a040'); // the brass plate below
  }
  extend('roomProp', function (next, Fm, t, x, y) {
    if (Fm === ROOMF) {
      if (t === 'r9b_w') return drawWindow(Fm, x, y);
      if (t === 'r9b_nb') return drawBoard(Fm, x, y);
      if (t === 'r9b_mu') return drawMural(Fm, x, y);
      if (t === 'r9b_dir') return drawDirectory(Fm, x, y);
    }
    return next(Fm, t, x, y);
  });


  // ------------------------------------------------------------------ the tower (folded in from the other World draft)
  // Same place and size as the game's own tower (over the main entrance, 6 m wide, 9 m above the eaves), drawn after the
  // published descriptions: brownstone with rusticated quoins, a square stage of arched diamond-paned windows between
  // engaged columns, a cornice with knobbed finials, and a pixel-stepped dome with a lantern. 1 px ink, whole pixels.
  if (typeof drawCourtTower === 'function')
    extend('drawCourtTower', function (next, b) {
      try {
        drawTower(b);
      } catch (e) {
        next(b);
      }
    });
  function drawTower(b) {
    const s = b.style,
      f = b.face || 'S',
      inset = 4 * PM;
    let cx = ((b.pxMin + b.pxMax) / 2) * T,
      cy = ((b.pyMin + b.pyMax) / 2) * T;
    if (f === 'W') cx = b.pxMin * T + inset;
    else if (f === 'E') cx = b.pxMax * T - inset;
    else if (f === 'S') cy = b.pyMax * T - inset;
    else cy = b.pyMin * T + inset;
    cx = Math.round(cx);
    cy = Math.round(cy) - s.h;
    const tw = Math.round(6 * PM),
      th = Math.round(9 * PM),
      x = cx - tw / 2,
      top = cy - th;
    const R = (c, a, y, w, h) => {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(a), Math.round(y), Math.round(w), Math.round(h));
    };
    const STONE = '#8a4234',
      STONE_HI = '#a4584a',
      STONE_LO = '#6e3428',
      TRIM = '#c8b498',
      TRIM_LO = '#a8947a',
      GLASS = '#2a2830',
      DOME = '#4e5a5c',
      DOME_HI = '#6a7a7c',
      DOME_LO = '#3a4446';
    ctx.fillStyle = 'rgba(0,0,0,.25)'; // its cast on the roof: the game's own building shade, as the old tower had
    ctx.fillRect(x + 4, cy - 4, tw, 8);
    R(K, x - 1, top - 1, tw + 2, th + 2);
    R(STONE, x, top, tw, th);
    R(STONE_HI, x, top, 3, th);
    R(STONE_LO, x + tw - 3, top, 3, th);
    for (let y = top + 34, i = 0; y < cy - 3; y += 6, i++) {
      const w = i % 2 ? 4 : 6;
      R(TRIM_LO, x, y, w, 4);
      R(TRIM_LO, x + tw - w, y, w, 4);
    }
    R(K, x - 2, top + 30, tw + 4, 1);
    R(TRIM, x - 2, top + 31, tw + 4, 2);
    R(K, x - 2, top + 33, tw + 4, 1);
    const ow = 10,
      oh = 18,
      gap = Math.floor((tw - 3 * ow) / 4);
    for (let i = 0; i < 3; i++) {
      const wx = x + gap + i * (ow + gap),
        wy = top + 8;
      R(K, wx - 1, wy + 2, ow + 2, oh - 1);
      R(K, wx + 1, wy, ow - 2, 2);
      R(K, wx, wy + 1, ow, 1);
      R(GLASS, wx, wy + 3, ow, oh - 3);
      R(GLASS, wx + 2, wy + 1, ow - 4, 2);
      R(GLASS, wx + 1, wy + 2, ow - 2, 1);
      ctx.fillStyle = '#6a7a8a';
      for (let py = wy + 3; py < wy + oh - 1; py++)
        for (let px = wx; px < wx + ow; px++)
          if ((px - wx + py - wy) % 4 === 0 || (px - wx - (py - wy) + 64) % 4 === 0) ctx.fillRect(px, py, 1, 1);
      R(TRIM, wx - 1, wy + oh, ow + 2, 2);
      if (i < 2) {
        R(K, wx + ow + Math.floor(gap / 2) - 2, wy - 2, 4, oh + 4);
        R(TRIM, wx + ow + Math.floor(gap / 2) - 1, wy - 1, 2, oh + 2);
      }
    }
    R(K, x - 4, top - 4, tw + 8, 6);
    R(TRIM, x - 3, top - 3, tw + 6, 3);
    R(TRIM_LO, x - 3, top, tw + 6, 1);
    for (const kx of [x - 4, x + tw]) {
      R(K, kx, top - 10, 5, 7);
      R(TRIM, kx + 1, top - 9, 3, 2);
      R(TRIM_LO, kx + 1, top - 7, 3, 3);
      R(K, kx + 1, top - 12, 3, 2);
    }
    const rx = tw / 2 - 3,
      ry = Math.round(tw * 0.42),
      dy0 = top - 4;
    for (let j = 0; j < ry; j += 2) {
      const v = (j + 1) / ry,
        hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - v * v)));
      if (hw <= 0) continue;
      const y = dy0 - j - 2;
      R(K, cx - hw - 1, y - 1, 2 * hw + 2, 3);
      R(DOME, cx - hw, y, 2 * hw, 2);
      R(DOME_HI, cx - hw, y, Math.max(1, Math.round(hw * 0.55)), 2);
      R(DOME_LO, cx + hw - Math.max(1, Math.round(hw * 0.3)), y, Math.max(1, Math.round(hw * 0.3)), 2);
    }
    const domeTop = dy0 - ry - 1;
    R(K, cx - 6, domeTop, 12, 2);
    for (const k of [-0.45, 0, 0.45]) R(DOME_LO, cx + Math.round(k * rx), dy0 - ry + 4, 1, ry - 4);
    R(K, cx - 4, domeTop - 7, 8, 8);
    R(TRIM, cx - 3, domeTop - 6, 6, 6);
    R(GLASS, cx - 1, domeTop - 5, 2, 4);
    R(K, cx - 2, domeTop - 10, 4, 3);
    R(K, cx - 1, domeTop - 15, 2, 5);
    R(TRIM, cx, domeTop - 14, 1, 4);
  }
  // the name label rides above the tower's lantern instead of across its windows: while the town's labels are placed,
  // the courthouse reads as tall as its tower (its own drawing is untouched)
  if (typeof drawTownLabels === 'function')
    extend('drawTownLabels', function (next, ...a) {
      const st = CH.style,
        h0 = st && st.h;
      if (st) st.h = h0 + Math.round(9 * PM) + Math.round(6 * PM * 0.42) + 22;
      try {
        return next(...a);
      } finally {
        if (st) st.h = h0;
      }
    });

  // ================================================================== OUTSIDE: the square on a weekday
  const DOOR = doorM(CH); // the front, on the west side, under the tower
  const DOORC = [Math.floor(DOOR[0]) - 1, Math.floor(DOOR[1])];
  const PSB = BLD.find(b => b && /Public Safety Building/.test(b.name || ''));
  const CITY = BLD.find(b => b && b.name === 'City Hall');
  // where a posted copy of the notice shows (world px), by place id
  const POSTS = {
    court: () => [Math.round(DOOR[0] * T) - 7, Math.round(DOOR[1] * T) - 30],
    psb: () => pole(PSB),
    city: () => pole(CITY),
  };
  // on the other two buildings, the copy goes up on a short post on the walk outside the door (the foot, world px)
  function pole(b) {
    if (!b) return null;
    const [dx, dy] = doorM(b),
      o = { N: [1, -0.6], S: [1, 0.8], E: [0.8, 1], W: [-0.8, 1] }[b.face || 'S'] || [1, 0.8];
    return [Math.round((dx + o[0]) * T), Math.round((dy + o[1]) * T), 1];
  }
  // the walk from the lot west of the courthouse to its door, found on the town's own walkable cells
  let ROUTE = null;
  function route() {
    if (ROUTE) return ROUTE;
    const goal = DOORC,
      key = (x, y) => x + ',' + y,
      prev = new Map([[key(goal[0], goal[1]), null]]),
      q = [goal];
    let end = null;
    while (q.length && !end) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 0],
      ]) {
        const a = x + dx,
          b = y + dy,
          k = key(a, b);
        if (prev.has(k) || Math.abs(a - goal[0]) > 14 || Math.abs(b - goal[1]) > 10 || solidM(a, b)) continue;
        prev.set(k, [x, y]);
        q.push([a, b]);
        if (goal[0] - a >= 9) {
          end = [a, b];
          break;
        }
      }
    }
    if (!end) return (ROUTE = [goal]);
    const out = [];
    for (let c = end; c; c = prev.get(key(c[0], c[1]))) out.push(c);
    return (ROUTE = out); // from the lot to the door
  }
  const SHEETS = () => (typeof SKY !== 'undefined' && SKY.phase === 'snow' ? ['winter_w', 'winter_m', 'winter_em', 'winter_ew'] : ['townwoman', 'townsman', 'elder_m', 'elder_w']);
  const pick = (id, v) => (typeof TFS !== 'undefined' && TFS.find(d => d.id === id) ? { d: TFS.find(d => d.id === id), v } : null);
  const WALK_LINES = [
    "(Stand-in.) \"Recording a deed before the noon closing. They're strict about twelve to one.\"",
    '(Stand-in.) "Came to look at the board\'s agenda. It\'s posted inside. Anybody can."',
    '(Stand-in.) "Small claims. I\'m speaking for myself. Wish me luck."',
    '(Stand-in.) "Jury duty, day two. You get to know people in five days."',
    '(Stand-in.) "Tax bill came Saturday. I like to ask in person."',
  ];
  const WALKERS = [0, 1, 2, 3].map(i => ({ i, p: -1 - i * 9, dir: 'right', x: 0, y: 0, vis: false, back: i % 2 }));
  const OLD = { x: DOORC[0] - 1, y: DOORC[1] + 2, talks: 0 }; // just below the walk to the door, looking up at the stone
  const oldHere = () => weekday() && clock().hr >= 8 && clock().hr < 12 && !solidM(OLD.x, OLD.y);
  // walkers on weekdays from 8 to 4:30, thickest in the morning; nobody at the weekend
  function walkersOn() {
    const h = clock().hr;
    if (!weekday() || h < 8 || h >= 16.5) return 0;
    return h < 11 ? 4 : h < 13 ? 3 : 2;
  }
  let otick = 0;
  function stepOutside() {
    otick++;
    const R = route(),
      L = R.length,
      n = walkersOn();
    for (const w of WALKERS) {
      if (w.i >= n) {
        w.vis = false;
        continue;
      }
      if (otick % 9) continue;
      // never walk onto the player: wait a step until they move
      if (w.vis && w.cell && G && Math.abs(w.x - 0.5 - G.x) + Math.abs(w.y - 1 - G.y) < 1.4) continue;
      w.p += 1 / 3;
      const span = L + 12; // the walk, a spell inside, the walk back
      if (w.p >= span * 2) w.p = -((w.i * 5) % 11);
      let s = w.p;
      if (s < 0) {
        w.vis = false;
        continue;
      }
      let back = false;
      if (s >= span) {
        s -= span;
        back = true;
      }
      if (s >= L) {
        w.vis = false;
        continue;
      } // inside
      const k = back ? L - 1 - Math.floor(s) : Math.floor(s),
        c = R[Math.max(0, Math.min(L - 1, k))],
        nx = R[Math.max(0, Math.min(L - 1, back ? k - 1 : k + 1))];
      const f = s - Math.floor(s);
      w.x = c[0] + (nx[0] - c[0]) * f + 0.5;
      w.y = c[1] + (nx[1] - c[1]) * f + 1;
      w.dir = nx[0] > c[0] ? 'right' : nx[0] < c[0] ? 'left' : nx[1] > c[1] ? 'down' : 'up';
      w.vis = true;
      w.cell = [Math.floor(w.x), Math.floor(w.y - 0.5)];
    }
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
    const inV = (x, y) => x > camX - 2 && x < camX + SW / T + 2 && y > camY - 0.5 && y < camY + SH / T + 3;
    if (near(camX + SW / T / 2, camY + SH / T / 2)) {
      for (const w of WALKERS) if (w.vis && inV(w.x, w.y)) add.push({ k: 'r9b', w, x: w.x, y: w.y });
      if (oldHere() && inV(OLD.x, OLD.y)) add.push({ k: 'r9b', old: 1, x: OLD.x + 0.5, y: OLD.y + 1 });
    }
    if (!solved())
      for (const id of D.door.places) {
        const p = POSTS[id] && POSTS[id]();
        if (p && inV(p[0] / T, p[1] / T)) add.push({ k: 'r9b', post: p, x: p[0] / T, y: p[1] / T + (p[2] ? 0 : 1.2) });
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
  extend('drawProp', function (next, p) {
    if (p.k !== 'r9b') return next(p);
    try {
      const sh = SHEETS();
      if (p.w) {
        const pk = pick(sh[p.w.i % 2], p.w.i % 4);
        const x = Math.round(p.w.x * T),
          y = Math.round(p.w.y * T);
        groundMark(x, y);
        if (pk) tfsDraw(pk, x, y, p.w.dir, (otick >> 3) & 3);
        // a folder or an envelope in hand: flat, inked
        const s = p.w.dir === 'left' ? 1 : -1;
        F(K, x + s * 6 - 3, y - 16, 7, 6);
        F(p.w.i % 2 ? '#e8d8a8' : '#f4f2ea', x + s * 6 - 2, y - 15, 5, 4);
      } else if (p.old) {
        const pk = pick(sh[2], 1),
          x = Math.round((OLD.x + 0.5) * T),
          y = Math.round((OLD.y + 1) * T);
        groundMark(x, y);
        if (pk) tfsDraw(pk, x, y, 'right', (otick >> 6) % 7 === 0 ? 3 : 0);
      } else if (p.post) {
        // a posted copy of the notice: a white sheet with its looping lines, stapled up
        let [x, y] = p.post;
        if (p.post[2]) {
          // the post: 1 px ink either side of a grey pipe, from the walk up
          F(K, x - 1, y - 18, 4, 18);
          F('#8a929c', x, y - 18, 2, 18);
          x -= 3;
          y -= 28;
        }
        F(K, x - 1, y - 1, 9, 11);
        F('#ffffff', x, y, 7, 9);
        F('#2a2a30', x + 1, y + 1, 5, 1);
        for (let i = 0; i < 3; i++) F('#3a2a5a', x + 1, y + 3 + i * 2, 2 + ((i + (otick >> 5)) % 3) * 2, 1);
        F('#9aa2ac', x + 3, y - 1, 1, 1);
      }
    } catch (e) {}
  });
  const OLD_LINES = [
    '(Stand-in.) "Port Wing brownstone, off the shore of Lake Superior. The county picked it in 1905 because it was the cheapest stone going."',
    '"It has outlasted every man who picked it. My father, his father. That\'s the bargain I like."',
    '(Stand-in.) "Double stair up to the arched door. They built it for people to walk up to, not drive past. I come on weekday mornings, when it\'s doing its work."',
  ];
  function oldTalk() {
    const n = OLD.talks++ % 2;
    say2(n ? [OLD_LINES[2]] : [OLD_LINES[0], OLD_LINES[1]].map(l => ['Old man', l]));
  }
  function walkerAt(x, y) {
    return WALKERS.find(w => w.vis && w.cell && w.cell[0] === x && w.cell[1] === y);
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      if (oldHere() && x === OLD.x && y === OLD.y) return oldTalk();
      const w = walkerAt(x, y);
      if (w) return say2([['', WALK_LINES[(w.i + (w.talks = (w.talks | 0) + 1)) % WALK_LINES.length]]]);
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && G && !G.inside && oldHere()) {
      const [dx, dy] = DIRS[dir];
      if (G.x + dx === OLD.x && G.y + dy === OLD.y) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });

  syncDoor();
  D._dbg = { ERR, OFFICES, live, MOVE, WALKERS, OLD, route, ROOMF: () => ROOMF, POSTS, DOORC };
  return D;
})();
