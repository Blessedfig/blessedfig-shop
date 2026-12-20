'use strict';
// =====================================================================
//  DRAFT r17-story-b · "The life you could have" (game bots, round 17, Stories, Dec 19, 2026)
//  A servant of Daimon from claude/heart-themes-from-the-store.md, theme 4: wanting someone else's life, the borrowed want
//  (Girard's mimetic desire), made of curated lives you can't stop comparing yourself to. Drift stage 2 to 3.
//  Hidden: loads only with ?draft=r17-story-b.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r17-story-b.md. THE LIFE YOU COULD HAVE is a working title.
//
//  1. THE PLACE (real, public). The Antigo Optimist Skate Park, 1011 First Ave, under snow: its ramps are humps, its rail a
//     ridge. On top of the north ramp a picture frame stands up out of the snow, white-bordered with round corners like a
//     printed photo, and inside it it is always summer: always the top of the trick, never the climb or the landing.
//  2. THE PEOPLE (invented). A girl of fifteen stares up at it; a boy of thirteen stares at her; a girl of ten stares at
//     him. Their coats go the colour of the jacket in the picture. Around them, grown-ups each on their own errand, each in
//     their own tradition's words, shown by an act. Nothing they say is counted or kept.
//  3. THE UNDO: three true things, read or done in person, each beside a true decoy:
//       THE TRICK: brush the snow off the old rail yourself (decoy: the city's planned new rail, true but not here);
//       THE ONE WHO DID IT FIRST: ask her, by the library: forty tries, a broken wrist (decoy: "Did you land it?");
//       THE TABLE YOU WEREN'T AT: read the 1912 Optimist Creed off an old man's card (decoy: its own last line).
//     A made-up answer ("Say it's fake") costs a little; Aesop's dog and its reflection quiets a picture at half strength.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). THEIRS: LOOK OUTSIDE. YOURS: KEEP IT. A truth you never went
//     and got tells you where it is and ends the turn kindly. Then it has only her left: her, better, and then nothing.
//     The empty frame is kept empty. LEAVE is first and always works. In EXPLORE TOWN the same rule is played in words.
//  5. INTEGRATED: she looks through the empty frame at the real park, stands it in the snow, and walks to the rink with
//     the other two. It stays there, empty. DOORS: window.DRAFT_R17_STORY_B.
//  RULES KEPT: never saves while it runs; party, bag and levels put back; draft state only in
//  localStorage 'unwritten-draft-r17-story-b', tied to G.started. No counts, totals or ranks. No image files: all art is
//  code on whole pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R17B = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r17-story-b',
    LK = 'unwritten-draft-r17-story-b',
    K = '#1a1410',
    MODE = 'r17b';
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
  // The skate pad (OpenStreetMap, js/data/sports.js): centre 689.5, 830.7, about 7 x 8 cells, long side north-south.
  const FRAME = [
    [689, 830],
    [690, 830],
  ]; // the frame stands on the snowed-in box in the middle of the pad
  const RAIL = [
    [692, 827],
    [692, 828],
    [692, 829],
    [692, 830],
  ]; // the old rail along the east side of the pad, under a ridge of snow
  const LAND = { x: 690, y: 832, dir: 'up' }; // the PLACES ride, under the flag: the pad's south end, facing the frame
  const HAND = { place: 'the Optimist Skate Park, 1011 First Avenue, Antigo', x: 690, y: 832, dir: 'up' };
  const near = (x, y) => x >= 664 && x <= 716 && y >= 812 && y <= 852;
  const LIB = { at: [755, 942] }; // on the walk along the library's south side, off Clermont's roadway // by the library's door on Clermont (the west front)
  const nearL = (x, y) => x >= 730 && x <= 776 && y >= 920 && y <= 952;
  const PARK = [679, 824, 697, 840]; // the town's wanderers give the park room while the draft is on
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, found: {}, decoy: {}, undone: {}, made: 0, carry: 0, brushed: 0, solved: 0, card: 0, lost: 0, left: 0, look: 0, after: 0 });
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

  // ================================================================== THE CLOCK (people only; the frame never waits on it)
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
    return { dow, out: dow === 0 || dow === 6 || breakDay };
  }
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : typeof SKY !== 'undefined' && SKY.phase === 'snow');
  const daytime = () => hr() >= 8 && hr() < 17;
  const kidsTime = () => hr() >= (today().out ? 9 : 15.25) && hr() < 17.5;
  const dark = () => hr() < 7.5 || hr() >= 17.5;

  // ================================================================== THE PICTURES
  /* STAND-IN */
  // THEIRS: the top of someone else's life. Each has one true thing outside it, found in person, and one true decoy.
  const PICS = {
    trick: {
      cap: 'THE TRICK',
      look: [
        'In the frame: summer. Dry concrete, gold light, a long new rail, and someone in a yellow jacket at the very top of a trick.',
        'Not going up. Not coming down. Just the top.',
      ],
      truth: { key: 'rail', opt: 'The old rail, under the snow', ok: ['You tell it about the rail you brushed off yourself: worn paint, two dents, somebody’s wax from October still on the edge.', 'The picture’s rail has no dents. Nobody has ever ridden it.', 'The frame can’t hold that. It shows something else.'] },
      decoy: { key: 'plan', opt: 'The new rail the city’s planning', bad: ['It’s true: a grand rail, a skate bench, a pyramid, on the city’s plan. It just isn’t here yet.', 'The frame takes it gladly. The rail in the picture gets longer.'] },
      where: 'There’s a long ridge of snow along the east side of the park, straight as a ruler. Somebody could brush it off.',
    },
    first: {
      cap: 'THE ONE WHO DID IT FIRST',
      look: ['In the frame: an older girl at the top of the ramp, three summers ago, both arms up, everybody around her cheering.', 'Only the grin. Only that second.'],
      truth: { key: 'fall', opt: 'Forty tries. A broken wrist.', ok: ['You tell it what she told you herself: forty tries. A broken wrist on try twelve. Her brother took a whole pile of pictures, and this is the one where she isn’t on the ground.', 'The picture can’t hold the other thirty-nine. It shows something else.'] },
      decoy: { key: 'landed', opt: 'She landed it', bad: ['It’s true. She did land it, eventually.', 'The frame says so too, louder. The cheering in the picture gets bigger.'] },
      where: 'She’s home for the holidays. Somebody said she’s waiting by the library on Clermont, round the side.',
    },
    table: {
      cap: 'THE TABLE YOU WEREN’T AT',
      look: ['In the frame: a long table somewhere warm, kids laughing, a cake, every chair full.', 'Nobody at it is looking out of the picture. Nobody saved a chair.'],
      truth: { key: 'creed', opt: '“As enthusiastic about the success of others…”', ok: ['You say it the way you read it off his card: “To be just as enthusiastic about the success of others as you are about your own.”', 'Somebody’s birthday. A good one. The table’s just a table.', 'The frame shows something else.'] },
      decoy: { key: 'fun', opt: 'They really did have fun', bad: ['It’s true. They did. Her brother was there.', 'The frame shows it to you again, from a better angle. The laughing gets louder.'] },
      where: 'There’s an old man by the fence with a card in his wallet he likes to let people read.',
    },
  };
  const THEIRS = ['trick', 'first', 'table'];
  const FABLE = {
    opt: 'Tell the one about the dog and the bone',
    ok: [
      'You tell the old one about the dog carrying a bone over a bridge, who saw a dog in the water with a bigger bone, and snapped at it, and dropped his own.',
      'The picture goes a little dim. Something in it is still shining.',
    ],
  };
  const FAKE = {
    opt: 'Say it’s fake',
    bad: ['You say it’s fake. Maybe it is. You don’t know that either.', 'A made-up answer is just another picture. One more kid turns to look.'],
  };

  // ================================================================== THE TOWN AROUND HER (invented, unnamed; STAND-IN)
  // sh: [winter sheet, other seasons sheet, variant]; t: when they are here; kid: one of the three who stare
  /* STAND-IN */
  const P = {
    jo: {
      name: 'A girl staring up at the frame',
      at: [688, 831],
      dir: 'up',
      sh: ['winter_w', 'student_g', 1],
      t: 'jo',
      first: ['Hold on. She’s about to land it.'],
      second: ['Have you ever seen a park like that? Dry. In July. That’s what a park is supposed to look like.'],
      after: ['Hold on.'],
    },
    by: {
      name: 'A boy in a too-big coat',
      at: [687, 832],
      dir: 'up',
      sh: ['winter_c', 'child_b', 1],
      t: 'kids',
      kid: 0,
      first: ['Everybody’s looking at that trick. So I’m looking at that trick. That’s how it works.'],
      second: ['She’s been looking at it forever. It must be a really good trick. I don’t even skate.'],
      after: ['Shh.'],
      free: ['I’m cold. Like actually cold. My own toes.', 'My mom’s over there pretending she isn’t watching me.'],
    },
    gl: {
      name: 'A girl with her brother’s board',
      at: [686, 833],
      dir: 'up',
      sh: ['winter_c', 'child_b', 0],
      t: 'kids',
      kid: 1,
      first: ['He’s watching her, so I’m watching him. My brother says I copy everything. I don’t copy everything.'],
      second: ['…I copy some things.', 'That picture with the cake? My brother went to that party. He said it was really fun.'],
      after: ['Shh. We’re watching.'],
      free: ['I’m gonna go up the snowbank like a crab. Nobody’s ever done it like a crab.', 'That picture with the cake? My brother went to that party. He said it was really fun.'],
    },
    om: {
      name: 'A man with a card in his wallet',
      at: [694, 828],
      dir: 'left',
      sh: ['winter_m', 'townsman', 3],
      tint: ['#2a2418', '#4a3e28', '#6e5e40'],
      t: 'day',
      first: ['Optimist. That’s the name on this park. My dad used to say it like a joke. Then he’d go out and do the thing anyway.'],
      second: ['This was his. He carried it in his wallet longer than I’ve been alive. Now I carry it.', 'He takes a soft old card out of his wallet and holds it out, so you can read it yourself.'],
      after: ['Back in the wallet. His wallet, then mine.'],
      solved: ['Saw three kids walking out the gate toward the rink, not one of them looking back at this park. Good for them.'],
    },
    mf: {
      name: 'A father fixing a skateboard',
      at: [694, 834],
      dir: 'left',
      sh: ['winter_m', 'townsman', 1],
      t: 'day',
      first: ['Front truck’s loose. He’s been riding it wobbly since October and calling it his style.'],
      second: [
        'The Prophet, peace be upon him, said look at the ones who have less than you, not the ones who have more, so you don’t look down on what God gave you.',
        'He tightens a nut with a little tool from his pocket, spins the wheel, and hands the board back. “There. Same board.”',
        'City’s planning a new grand rail here, and a skate bench, and a pyramid. They put out a survey at a council meeting: a hundred and thirteen out of a hundred seventy-two for it.',
      ],
      after: ['He’ll ride it wobbly anyway. It’s his style now.'],
    },
    hm: {
      name: 'A mother at the bottom of a snowbank',
      at: [684, 832],
      dir: 'right',
      sh: ['winter_w', 'townwoman', 1],
      tint: ['#5a1e2a', '#7e2e3a', '#a84a54'],
      t: 'day',
      first: ['He wants to go up the snowbank the way the big kids do. He’s eight. He’s going up it like a crab.'],
      second: [
        'The Gita says it’s better to do your own duty badly than somebody else’s well. My mother said it to me about piano.',
        'I’m saying it about a snowbank.',
        'She doesn’t help him. She stands at the bottom with her arms out, not touching, while he crabs his way up by himself.',
      ],
      after: ['He made it. Now he wants to come down the way the big kids do. …Like a crab.'],
    },
    co: {
      name: 'An old man walking the fence',
      at: [686, 828],
      dir: 'down',
      sh: ['winter_em', 'elder_m', 0],
      t: 'day',
      first: ['Doctor says walk. So I walk this fence. Twice around, then home.'],
      second: [
        'Saint Augustine stole pears when he was a boy. Didn’t even want the pears. Threw them to the pigs. He said he’d never have done it alone.',
        'Three kids come through with a sled. He holds the gate open and waits till the last one is through before he lets it go.',
      ],
      after: ['Pigs got the pears. Twice around, then home.'],
    },
    lw: {
      name: 'A woman with a bag of clementines',
      at: [683, 836],
      dir: 'up',
      sh: ['winter_ew', 'elder_w', 0],
      t: 'day',
      first: ['Clementines. My grandma did this in December, so I do it. You want one? Take one.'],
      second: [
        'We learned the commandments with the meanings for confirmation. You shall not covet your neighbour’s house. You shall not covet his anything. I can still say every word.',
        'She peels one in a single long spiral, slowly, the way you do when you’re showing off a little, and gives the whole peel to the little boy to hold.',
      ],
      after: ['Peel goes back in the bag. Not in the snow.'],
    },
    jm: {
      name: 'A man pulling a toboggan',
      at: [692, 837],
      dir: 'left',
      sh: ['winter_m', 'townsman', 2],
      t: 'day',
      first: ['The sledding’s right next door. This thing holds four. Six, if nobody’s honest about it.'],
      second: [
        '“Thou shalt not covet thy neighbour’s house… nor his ox, nor his ass, nor any thing that is thy neighbour’s.” Exodus twenty.',
        'The ox gets me every time. Who’s out here wanting an ox?',
        'Two neighbour kids come running. He doesn’t say anything. He slides forward on the toboggan so they fit.',
      ],
      after: ['Six. Like I said.'],
    },
    ev: {
      name: 'A woman waiting for her son',
      at: [681, 834],
      dir: 'right',
      sh: ['winter_w', 'townwoman', 0],
      tint: ['#3a2a5a', '#54407e', '#7a64a4'],
      t: 'day',
      first: ['That’s mine, in the coat. It’s his cousin’s. He’ll grow into it, or his cousin will want it back.'],
      second: [
        'Paul wrote that he’d learned to be content in whatever state he was in. Philippians four. He wrote it in chains.',
        'I prayed the whole way over for something wise to say to him. Then I just asked him how his day was. He told me. All of it.',
      ],
      after: ['He wants to stay till four. Fine. Till four.'],
      solved: ['They’re walking to the rink. I’m following them in the car at four miles an hour. Don’t tell him.'],
    },
    nm: {
      name: 'A woman with her car keys',
      at: [683, 833],
      dir: 'right',
      sh: ['winter_w', 'townwoman', 2],
      t: 'night',
      first: ['That’s my daughter. I’ve asked her three times. I’m not going to drag her. I’m going to stand here.'],
      second: ['She used to come home when the streetlights came on. Now she comes home when I’m too cold to keep standing here.', 'She doesn’t go back to the car. She stays where her daughter can see her, if she ever looks.'],
      after: ['I’m still here.'],
    },
  };
  const PEOPLE = Object.keys(P);
  // the three who stare, in order down the chain: how many of the boy, the girl and the little crab are copying right now
  function copying() {
    const s = S();
    if (s.solved) return 0;
    const fixed = THEIRS.filter(k => s.undone[k] === 'truth').length;
    return Math.max(0, Math.min(3, 2 - fixed + Math.min(3, s.made | 0)));
  }
  const isCopying = id => (id === 'by' ? copying() >= 1 : id === 'gl' ? copying() >= 2 : id === 'hm' ? copying() >= 3 : id === 'jo' ? !S().solved : false);
  function here(id) {
    if (RUN.on && RUN.from !== 'world') return false;
    const t = P[id].t,
      s = S();
    if (id === 'jo') return !s.solved; // she is there at every hour until it lets her go (her mother waits at night)
    if (t === 'kids') return !s.solved && kidsTime();
    if (t === 'night') return !s.solved && (hr() >= 16.5 || hr() < 7.5);
    return daytime();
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
    if (id === 'jo') return joTalk();
    if (id === 'nm' && s.carry === 1) return carryToMother();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    face(p, dirTo(p.at));
    if (id === 'gl' && (n >= 2 || !isCopying('gl'))) s.decoy.fun = 1; // the party was real (the true decoy)
    save();
    if (p.kid != null && !isCopying(id) && p.free) return sa(p.free.map(l => [p.name, l]));
    const L = s.solved && p.solved && n > 2 ? p.solved : n === 1 ? p.first : n === 2 ? p.second : p.after;
    // what they say on the second talk that the undo can use (heard in person; nothing is counted on screen)
    if (n === 2 && id === 'mf') {
      s.decoy.plan = 1;
      save();
    }
    if (n >= 2 && id === 'om' && L === p.second) return sa(L.map(l => [p.name, l]), readCard);
    sa(L.map(l => [p.name, l]));
  }
  /* STAND-IN */
  function readCard() {
    qa('The card.', [
      { t: 'Leave it', f: () => (DLG = null) },
      {
        t: 'Read the card',
        f: () => {
          const s = S();
          s.found.creed = 1;
          save();
          sa([
            'PROMISE YOURSELF, it says along the top, and then a long list in small print.',
            'Halfway down: “To be just as enthusiastic about the success of others as you are about your own.”',
            [P.om.name, 'A man named Larson wrote that in 1912. Dad could do most of it. Some of it I can do.'],
          ]);
        },
      },
    ]);
  }
  /* STAND-IN */
  function joTalk() {
    const s = S(),
      p = P.jo;
    face(p, 'up');
    const n = (s.talks.jo = (s.talks.jo | 0) + 1);
    save();
    if (allUndone()) return sa(['She doesn’t look away from the frame. It isn’t showing the trick any more. It’s showing her.'], () => frameTalk());
    if (n >= 3 && !s.carry) return toTheGlass();
    const L = dark() && n === 1 ? ['It’s better at night. It’s still summer in there.'] : n === 1 ? p.first : n === 2 ? p.second : p.after;
    sa(L.map(l => [p.name, l]));
  }
  // CARRY IT: said to the frame, meant for somebody else; carried one step, and only after asking
  /* STAND-IN */
  function toTheGlass() {
    const s = S();
    sa(
      [
        'She says it to the frame, not to you.',
        [P.jo.name, 'My mom stands by that fence every night till I come. I know she’s there. I just can’t look at her looking at me.'],
      ],
      () =>
        qa('Said to the frame.', [
          { t: 'Leave it', f: () => (DLG = null) },
          {
            t: 'Okay if I tell her?',
            f: () => {
              s.carry = 1;
              save();
              sa([[P.jo.name, '…Tell her I know she’s there. Don’t tell her the other part.']]);
            },
          },
        ])
    );
  }
  function carryToMother() {
    const s = S(),
      nm = P.nm.name;
    face(P.nm, dirTo(P.nm.at));
    sa([[nm, 'That’s my daughter. I’m not going to drag her. I’m going to stand here.']], () =>
      qa('Her mother.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Tell her what she said',
          f: () => {
            s.carry = 2;
            save();
            sa(['You tell her: she knows you’re there.', 'Her mother doesn’t say anything for a while.', [nm, 'Okay.'], 'She puts the car keys in her pocket.']);
          },
        },
      ])
    );
  }

  // ================================================================== THE MODEL, BY THE LIBRARY (the one who did it first)
  /* STAND-IN */
  const MODEL = { name: 'A young woman with a skateboard', at: LIB.at, dir: 'left', sh: ['winter_w', 'student_g', 2], tint: ['#6a1e1e', '#9a2e2e', '#c44a40'] };
  const modelHere = () => daytime() && !(RUN.on && RUN.from !== 'world');
  // the cue from the main walk: a kid with a board on the Fifth Avenue sidewalk by the Fig Tree, under the flag only
  /* STAND-IN */
  const CUE = { name: 'A kid with a skateboard', at: [746, 955], dir: 'right', sh: ['winter_c', 'child_b', 2], tint: ['#2a4a6a', '#3e6a8e', '#5e8eb0'] };
  const nearF = (x, y) => x >= 736 && x <= 770 && y >= 946 && y <= 966;
  const cueHere = () => daytime() && !(RUN.on && RUN.from !== 'world');
  function cueTalk() {
    const s = S();
    face(CUE, dirTo(CUE.at));
    const n = (s.talks.cue = (s.talks.cue | 0) + 1);
    save();
    const L = s.solved
      ? ['The picture at the skate park? It’s just a frame now. Empty. You can see right through it.', 'Josie said I can have her old pads. They smell like feet.']
      : n === 1
        ? ['Everybody’s at the skate park on First, staring at some picture somebody stood up in the snow. Like, a big one.', 'It’s past the courthouse. Up toward First.']
        : n === 2
          ? ['I looked at it for a while. Then my stomach felt weird, so I came here. It’s warmer here.']
          : ['Go look if you want. Then come back. It’s warmer here.'];
    sa(L.map(l => [CUE.name, l]));
  }
  const joAtLib = () => S().solved && (S().after | 0) < 2 && modelHere();
  function modelTalk() {
    const s = S();
    face(MODEL, dirTo(MODEL.at));
    const n = (s.talks.md = (s.talks.md | 0) + 1);
    save();
    const nm = MODEL.name;
    if (joAtLib()) {
      s.after = (s.after | 0) + 1;
      save();
      return sa(
        s.after === 1
          ? [
              [nm, 'She came to the rink. Fell on her butt eleven times. I was so proud of her.'],
              ['A girl in a green coat', 'Twelve.'],
              [nm, 'Twelve. Sorry. Twelve.'],
            ]
          : [['A girl in a green coat', 'We’re going back Thursday. She says I can borrow her old pads. They smell like feet.']]
      );
    }
    if (n === 1) return sa([[nm, 'Home for break. My brother’s in there renewing books he hasn’t read. I’m the ride.']]);
    sa([[nm, 'Somebody told me there’s a picture of me going around. Top of the ramp at the skate park, three summers ago? I’ve seen it. Everybody’s seen it.']], () =>
      qa('Ask her about it.', [
        { t: 'Leave it', f: () => (DLG = null) },
        ...shuffle([
          {
            t: 'What happened before that picture?',
            f: () => {
              s.found.fall = 1;
              save();
              sa([
                [nm, 'Before? Forty tries. I broke my wrist on try twelve. Cast all August.'],
                [nm, 'My brother took about a hundred pictures. That’s the one where I’m not on the ground.'],
                [nm, 'Whoever’s staring at it, you can tell her: forty tries. And I’ll be at the rink this week falling on my face, if she wants to come watch.'],
              ]);
            },
          },
          {
            t: 'Did you land it?',
            f: () => {
              s.decoy.landed = 1;
              save();
              sa([[nm, 'Yeah. I landed it. Eventually.'], 'She shrugs. That’s all she says about it.']);
            },
          },
        ]),
      ])
    );
  }

  // ================================================================== THE RAIL UNDER THE SNOW (done in person)
  /* STAND-IN */
  function railLook() {
    const s = S();
    if (s.brushed) return sa(['The old rail. Worn paint, two dents, last fall’s wax. Your sleeve is still wet from it.']);
    if (!SNOWY()) {
      s.brushed = 1;
      s.found.rail = 1;
      save();
      return sa(['The old rail along the side of the park. Worn paint, two dents, somebody’s wax on the edge. You put your hand on it. It’s warm from the sun.']);
    }
    sa(['A long ridge of snow along the side of the park, straight as a ruler. Something is under it.'], () =>
      qa('The ridge of snow.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Brush the snow off',
          f: () => {
            s.brushed = 1;
            s.found.rail = 1;
            save();
            sa([
              'You brush the snow off with your sleeve, a whole arm’s length at a time.',
              'Under it, the old rail. Paint worn down to bare metal where it gets ridden. Two dents. Somebody’s wax from October, still on the edge.',
              'It’s cold enough to sting through your sleeve.',
            ]);
          },
        },
      ])
    );
  }

  // ================================================================== THE FRAME (in town)
  const allUndone = () => THEIRS.every(k => S().undone[k]);
  function curPic() {
    const s = S();
    const left = THEIRS.filter(k => !s.undone[k]);
    if (!left.length) return 'her';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function frameTalk() {
    const s = S();
    if (s.solved) return emptyFrame();
    const first = !s.talks.frame;
    s.talks.frame = (s.talks.frame | 0) + 1;
    save();
    const L = first
      ? [
          'On top of the ' + (SNOWY() ? 'snowed-in ' : '') + 'ramp, a picture frame stands up, taller than you, with a white border and round corners like a printed photo.',
          'Inside it, it’s summer.',
          SNOWY() ? 'The snow comes down all around it. None of it lands inside.' : 'The light inside it is a different afternoon from this one.',
        ]
      : allUndone()
        ? ['The frame. It isn’t showing other people any more. It’s showing her.']
        : ['The frame. It’s showing something else now. It always is, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look at it', f: () => lookAt_() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The frame.', opts);
    });
  }
  function lookAt_() {
    DLG = null;
    const s = S();
    RUN.from = 'world';
    RUN.st = 'look';
    RUN.pic = curPic();
    RUN.t = 0;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    setMode(MODE);
    if (RUN.pic === 'her') return lookHer();
    const p = PICS[RUN.pic];
    sa([...p.look, ['THE LIFE YOU COULD HAVE', any(TX.loud.theirs)]], () => {
      const o = [];
      if (s.found[p.truth.key]) o.push({ t: p.truth.opt, f: () => answer(RUN.pic, 'truth') });
      if (s.decoy[p.decoy.key]) o.push({ t: p.decoy.opt, f: () => answer(RUN.pic, 'decoy') });
      if (s.undone[RUN.pic] !== 'fable') o.push({ t: FABLE.opt, f: () => answer(RUN.pic, 'fable') });
      o.push({ t: FAKE.opt, f: () => answer(RUN.pic, 'fake') });
      qa('What’s outside it?', [{ t: 'Leave it', f: () => back() }].concat(shuffle(o)));
    });
  }
  function answer(k, how) {
    const s = S(),
      p = PICS[k];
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
  // the last picture: her, better. In EXPLORE TOWN the rule is played in words; in THE STORY it can be fought
  /* STAND-IN */
  function lookHer() {
    sa(
      [
        'Now the frame shows her. Not her: her, better. The yellow jacket, mid-air, everybody watching.',
        'She stands in front of it, looking up at herself.',
        ['THE LIFE YOU COULD HAVE', 'That’s you! That could really be you! Don’t look away!'],
      ],
      () => {
        const o = [{ t: 'Leave it', f: () => back() }];
        if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
        else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
        qa('Her, better.', o);
      }
    );
  }
  // EXPLORE TOWN: the fight's own rule (THEIRS: look outside it; YOURS: keep it), played in words for two pictures first.
  // A wrong choice is a kind miss and you choose again; nothing fights, nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    const s = S();
    if (step === 0) {
      const k = any(THEIRS);
      const p = PICS[k];
      return sa(['It flickers. For a second it shows somebody else’s again. ' + SHORT[k]], () =>
        qa('Somebody else’s.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            {
              t: 'Look outside it',
              f: () => {
                const L = s.found[p.truth.key] ? [p.truth.ok[0]] : s.undone[k] === 'fable' ? ['You think of the dog with the bone. It goes a little dim.'] : ['You don’t know what’s outside that one. You know there is an outside.'];
                sa(L, () => wordsRule(1));
              },
            },
            { t: 'Keep it', f: () => sa(['You try to keep it. It isn’t yours. It weighs more than your own board. The picture waits.'], () => wordsRule(0)) },
          ]),
        ])
      );
    }
    const k = any(YOURS);
    sa(['Then it shows you something of yours, greyed over. ' + SHORT[k]], () =>
      qa('Yours.', [
        { t: 'Leave it', f: () => back() },
        ...shuffle([
          { t: 'Keep it', f: () => sa([MINE[k].ok], () => qa('Her, better.', [{ t: 'Leave it', f: () => back() }, { t: 'Stand next to her', f: () => words(0) }])) },
          { t: 'Look outside it', f: () => sa(['You look past it for something better. The frame fills the gap with gold. It waits.'], () => wordsRule(1)) },
        ]),
      ])
    );
  }
  // EXPLORE TOWN: the same rule, in words. A wrong choice is only a kind miss; nothing fights, nothing is lost.
  /* STAND-IN */
  function words(step) {
    if (step === 0)
      return sa(['You stand next to her and look up at it too.', [P.jo.name, BEATS[0]]], () =>
        qa('What’s outside that one?', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Look past it, at her', f: () => sa(['You look past the picture, at her: here, red-nosed, snow on her hat, holding the board.', [P.jo.name, BEATS[1]], [P.jo.name, BEATS[2]]], () => words(1)) },
            { t: 'Keep it for her', f: () => sa(['You can’t keep that for her. It isn’t even her. The picture waits.'], () => words(0)) },
          ]),
        ])
      );
    RUN.pic = 'empty';
    sa(['The frame goes empty. Through it there’s only the park.'], () =>
      qa('The empty frame.', [
        { t: 'Leave it', f: () => back() },
        ...shuffle([
          { t: 'Keep it empty', f: () => sa(['You leave it empty. Nobody puts anything in it.', [P.jo.name, BEATS[3]]], () => integrate()) },
          { t: 'Put something in it', f: () => sa(['Whatever you think of, it takes, and it’s a picture again. You take it back out.'], () => words(1)) },
        ]),
      ])
    );
  }
  /* STAND-IN */
  function emptyFrame() {
    const s = S();
    const L = SNOWY() ? ['The empty frame, standing in the snow where she set it. The snow falls straight through it.'] : ['The empty frame, standing where she set it. There’s only the park in it.'];
    sa(L, () =>
      qa('The empty frame.', [
        { t: 'Leave it', f: () => (DLG = null) },
        {
          t: 'Look at the back',
          f: () => {
            s.card = 1;
            save();
            for (const f of listeners.note)
              try {
                f(CARD);
              } catch (e) {}
            sa([CARD]);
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
    const snowy = SNOWY();
    const L =
      how === 'won'
        ? ['The skate park on First Avenue. ' + (snowy ? 'Snow on the ramps, ' : 'Grit on the ramps, ') + 'the fence, the old rail.', 'Out by the gate, three kids are arguing about who gets to go first on the rink.']
        : how === 'lost'
          ? ['You’re standing at the bottom of the ramp, ' + (snowy ? 'snow on your sleeves' : 'grit on your knees') + '. Nothing is lost.', 'She’s still looking up at it. It can wait.']
          : ['You step back off the ramp. The frame doesn’t follow. It doesn’t have to. It’s good at waiting.', 'First Avenue. A car goes by with its wipers on.'];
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
  const FOE = 'r17b_frame';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r17b;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  /* STAND-IN */
  // YOURS: an ordinary thing of the player's own, here, that the frame shows greyed over, as if it were nothing
  const MINE = {
    hands: { cap: 'YOUR HANDS', plain: 'Your own hands, red with cold, a little stiff. The frame has put a grey film over them, like they’re nothing.', ok: 'You keep it: your hands, red and stiff and yours. You blow on them. That’s a whole thing too.' },
    kid: { cap: 'THE KID WATCHING YOU', plain: 'The girl with her brother’s board, watching you. Watching you, like you’re the picture.', ok: 'You keep it. You wave. She waves back with the whole board.' },
    boots: { cap: 'YOUR BOOTS', plain: 'Your own boots, salt-stained, the left lace coming undone. Grey, in the frame.', ok: 'You keep it. You crouch down in the snow and tie the lace. Double knot.' },
    walk: { cap: 'THE WAY HOME', plain: 'The way home: the same houses, the same dog in the same front window. The frame has made it look like nothing.', ok: 'You keep it: the way home. The dog in the window will bark at you like it always does. Nobody framed it. It’s still there.' },
  };
  const YOURS = Object.keys(MINE);
  // the last movement: the frame has only her left
  const BEATS = [
    '“When I’m looking at it, I’m not here. Here’s just me. Same park. Same me.”',
    '“She did it first, and everybody watched. Nobody’s ever going to watch me do anything.”',
    '“I kept thinking if I looked at it long enough, I’d turn into it.”',
    '“…It’s just the park.” She looks through it a long time. “It’s just the park.”',
  ];
  const TX = {
    rule1: 'Read the picture. Somebody else’s best second: LOOK OUTSIDE. Something of your own, greyed over: KEEP IT. Copying only feeds it.',
    rule2: 'It has only her left. Her, better: LOOK OUTSIDE. Nothing in it: KEEP IT, empty.',
    line1: 'THEIRS: LOOK OUTSIDE · YOURS: KEEP IT',
    line2: 'HER, BETTER: LOOK OUTSIDE · EMPTY: KEEP IT',
    to2: ['The frame runs out of other people’s lives. It has only her left.', 'She’s standing right in front of it now, looking up at herself.'],
    loud: {
      theirs: ['That could be you! Don’t you want it?', 'Everybody else has one. Copy it!', 'Look at that. Now look at you.'],
      yours: ['Ugh. Nobody wants that one.', 'Boring! Show them something better!', 'Who’d look at that? Copy something good!'],
      her: ['That’s you! The real you! Don’t look away!', 'Almost there! Just keep looking!'],
      empty: ['Put something in it! Anything! Quick!', 'Don’t leave it empty! Empty is nothing!'],
    },
    copy: ['You copy it: the stance, the jacket, the grin. It fits like a coat that isn’t yours. The frame gets brighter.', 'You copy it. Somebody behind you copies you copying it.'],
    keepTheirs: 'You try to keep it. It isn’t yours. It weighs more than your own board.',
    lookYours: 'You look past your own hands for something better. The frame fills the space with gold.',
    strike: ['You hit the frame. The picture just slides over and shows you another one.', 'You swing at it. There’s no glass to break. There’s only another picture.'],
    keepHer: 'You can’t keep that for her. It isn’t even her.',
    lookEmpty: 'You look past it for something outside. There’s no outside left. It’s all out here.',
    fillEmpty: 'You try to put something in it. It takes whatever you give it, and it’s a picture again.',
    herOk: 'You look past the picture, at her: here, red-nosed, snow on her hat, holding the board. She feels you looking, and looks back.',
    emptyOk: 'You leave it empty. Nobody puts anything in it.',
    grow: 'Nobody looked away. The picture gets a little more golden.',
  };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r17b_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r17b_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back off the ramp.' };
  SKILLS.r17b_strike = { name: 'STRIKE', tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, anim: 'attack', fx: ['dmg'], desc: '' };
  for (const n of ['LOOK OUTSIDE', 'KEEP IT', 'COPY IT']) mkSkill(n);
  /* STAND-IN */
  FOES[FOE] = {
    name: 'COULD HAVE',
    arch: 'SOMEBODY ELSE’S LIFE',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r17b',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r17b_p1', 'r17b_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE LIFE YOU COULD HAVE turns its gold side toward you. Everything in it is somebody else’s best second.'],
    rule: { tell: TX.rule1 },
    named: 'A frame with round corners. It has no back you can see.',
    listen: 'Under the cheering, very quietly: a board hitting the concrete, and again, and again.',
    freed: 'The frame lets go of the picture.',
    r17b: 1,
  };
  Object.assign(FSKILLS, {
    r17b_p1: { name: 'COMPARE', line: 'It holds the picture up beside you. The picture is warmer. It hurts to stand next to.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r17b_p2: { name: 'EVERYBODY ELSE', line: 'It shows every picture at once, all of them happier than you, all of them now.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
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
      { foes: [FOE], bg: 'r17b', boss: 1, noEscape: 1, r17b: 1 },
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
    BT.r17 = { m: 1, net: 1, beat: 0, last: '', pic: null, kind: 0 };
    newPic();
  }
  const R7 = () => BT.r17;
  // what this save really went and got (the sim passes its own); a fable counts at half
  function knows(k) {
    if (RUN.sim) return RUN.simFound && RUN.simFound[PICS[k].truth.key] ? 'truth' : null;
    const s = S();
    return s.found[PICS[k].truth.key] ? 'truth' : s.undone[k] === 'fable' ? 'fable' : null;
  }
  function newPic() {
    const r = R7();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.4 ? any(THEIRS) : any(YOURS);
      while (k === r.last);
    } else {
      // her, better, until she has said the first of it; then her or nothing, either one, so it has to be read
      do k = r.beat === 0 ? 'her' : Math.random() < 0.5 ? 'her' : 'empty';
      while (k === r.last && r.beat > 0 && Math.random() < 0.5);
    }
    r.last = k;
    r.pic = k;
  }
  /* STAND-IN */
  const SHORT = {
    trick: 'Summer. A long new rail. A yellow jacket at the very top of a trick. Never coming down.',
    first: 'An older girl at the top of the ramp, three summers ago, arms up, everybody cheering.',
    table: 'A long table somewhere warm. A cake. Every chair full. Nobody saved a chair.',
    hands: 'Your own hands, red with cold. The frame has greyed them over, like they’re nothing.',
    kid: 'The girl with her brother’s board, watching you, like you’re the picture.',
    boots: 'Your own boots, salt-stained, the left lace coming undone. Grey, in the frame.',
    walk: 'The way home: the same houses, the same dog in the window. Greyed over.',
    her: 'Her, better: yellow jacket, mid-air, everybody watching. She stands looking up at it.',
    empty: 'Nothing in it. Through it: the snowy park, and her, holding her board.',
  };
  const kindOf = k => (THEIRS.includes(k) ? 'theirs' : YOURS.includes(k) ? 'yours' : k);
  function board() {
    const r = R7(),
      k = r.pic,
      kd = kindOf(k);
    // short enough for the plain box at both sizes (three or four lines at 1280, checked in the tests)
    const plain = SHORT[k];
    const cap = kd === 'theirs' ? PICS[k].cap : kd === 'yours' ? MINE[k].cap : kd === 'her' ? 'HER, BETTER' : 'NOTHING';
    return { m: r.m, k, kd, cap, plain, loud: any(TX.loud[kd]) };
  }
  const wantOf = b => (b.kd === 'theirs' || b.kd === 'her' ? 'look' : 'keep');
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r17b_leave', r17: 'leave' }].concat(
          shuffle([
            { t: 'STRIKE', sk: 'r17b_strike', r17: 'strike' },
            { t: 'COPY IT', sk: SK['COPY IT'], r17: 'copy' },
            { t: 'LOOK OUTSIDE', sk: SK['LOOK OUTSIDE'], r17: 'look' },
            { t: 'KEEP IT', sk: SK['KEEP IT'], r17: 'keep' },
          ])
        );
        // never on LEAVE, never on a row that feeds it: the cursor always opens on KEEP IT, so it gives nothing away
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r17 === 'keep'));
        BT.menu.r17 = B0;
        BT.menu.r17t = 0;
        BT.menu.r17open = frame;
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
      if (m.sk === SKILLS.r17b_leave) {
        BT.r17leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r17 = { kind: e.r17, b: m.r17 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r17open != null && frame - m.r17open < 6 && pressed.a) return;
    return next();
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'SEEN', '#fff8d0', true); // a word, never a number
    u.flash = 8;
    u.shake = 10;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r17grow = (u.r17grow || 0) + 1;
    pop(u, 'GOLDER', '#f0c040');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R7(),
      tag = a.r17 || {},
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
    } else if (kind === 'copy') {
      hurtMe(0.14);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = b.kd === 'empty' ? TX.fillEmpty : any(TX.copy);
    } else if (kind === want) {
      if (b.kd === 'theirs') {
        const kn = knows(b.k);
        if (kn === 'truth') {
          dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = PICS[b.k].truth.ok.slice(0, 2).join(' ');
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = FABLE.ok[0].replace(/^You tell/, 'You tell it') + ' It goes a little dim.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never went and got this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t know what’s outside this one yet. ' + PICS[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'yours') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = MINE[b.k].ok;
        r.net = (r.net | 0) + 1;
      } else {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        line = (b.kd === 'her' ? TX.herOk : TX.emptyOk) + ' ' + BEATS[Math.min(r.beat, BEATS.length - 1)];
        r.beat++;
        r.net = (r.net | 0) + 1;
      }
    } else if (kind === 'look' || kind === 'keep') {
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.25 : 0.9));
      r.net = (r.net | 0) - 1;
      line = b.kd === 'theirs' ? TX.keepTheirs : b.kd === 'yours' ? TX.lookYours : b.kd === 'her' ? TX.keepHer : TX.lookEmpty;
    } else {
      hurtMe(0.1);
      line = TX.keepTheirs;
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
    const r = R7(),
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
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The frame lets go of the picture.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until she has said what she has to say
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r17b) return next(u);
    const r = R7();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      // a kind turn: you were told where to go; the frame waits too
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r17grow = (u.r17grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r17grow || 0);
    const sid = u.turn % 3 === 0 ? 'r17b_p2' : 'r17b_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r17brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r17b && B.phase === 'r17brk') {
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
    if (B && B.F && B.F.r17b && B.r17leave) return leaveFight();
    if (B && B.F && B.F.r17b && B.menu) B.menu.r17t = (B.menu.r17t || 0) + 1;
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
  const CARD = 'On the back: a hanging wire, and a rectangle drawn in pencil, measured out a little bigger than this one.';
  const ENDING = [
    'The frame stops changing.',
    'There is nothing in it. Through it, only the park: the humps of snow, the fence, the girl with her brother’s board, the boy in the too-big coat.',
    'She holds it up and looks through it a long time.',
    'Then she stands it in the snow at the top of the ramp, empty. The snow falls straight through it.',
    'From the gate, the girl with her brother’s board yells back: “Josie! The rink closes at four!”',
    'The other two are already halfway out, arguing about who goes first. Josie picks up her board. “Wait up.”',
    'Behind her, the frame stays where she put it, with nothing in it.',
  ];
  function integrate() {
    RUN.st = 'after';
    RUN.t = 0;
    setMode(MODE);
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    const E = ENDING.slice();
    if (S().carry === 2) E.splice(6, 0, 'At the gate her mother is waiting, keys in her pocket. Josie stops beside her a second. Neither of them says anything. Then she runs to catch up.');
    sa(E, () => {
      const s = S();
      s.solved = 1;
      save();
      qa('The empty frame.', [
        { t: 'Leave it', f: () => out('won') },
        {
          t: 'Look at the back',
          f: () => {
            s.card = 1;
            save();
            for (const f of listeners.note)
              try {
                f(CARD);
              } catch (e) {}
            sa([CARD], () => out('won'));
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
  const BORD = ['#b8b4aa', '#dedad0', '#fbfaf6'],
    SKYS = ['#4a7cc0', '#6a9ad6', '#9cc0e8'],
    GOLD = ['#c08a28', '#e8b440', '#f8dc78'],
    CONC = ['#7e7c78', '#a6a49e', '#c8c6c0'],
    YEL = ['#a87c10', '#dcae24', '#f4d660'],
    GRN = ['#2a5a3a', '#3e7a50', '#5e9a6a'],
    SKIN = ['#a8745a', '#d09a7a', '#e8bc9a'],
    SNO = ['#c2cad8', '#dce2ec', '#f2f5fa'],
    GREY = ['#7a7a80', '#9a9aa0', '#bcbcc2'];
  // one small figure on whole pixels (used inside the pictures): coat colours c, at x, y = feet
  function fig(fill, x, y, c, pose) {
    fill(x - 2, y - 4, 2, 4, '#2a2a36');
    fill(x + 1, y - 4, 2, 4, '#2a2a36');
    fill(x - 3, y - 10, 7, 6, c[1]);
    fill(x - 3, y - 10, 1, 6, c[2]);
    fill(x + 3, y - 10, 1, 6, c[0]);
    fill(x - 2, y - 14, 5, 4, SKIN[1]);
    fill(x - 2, y - 15, 5, 1, '#3a2a20');
    if (pose === 'up') {
      fill(x - 5, y - 15, 2, 5, c[1]);
      fill(x + 4, y - 15, 2, 5, c[1]);
    } else {
      fill(x - 4, y - 9, 1, 4, c[1]);
      fill(x + 4, y - 9, 1, 4, c[1]);
    }
  }
  // the picture inside the frame, in any box: fill(x, y, w, h, colour) on whole pixels
  function picture(fill, X, Y, w, h, k) {
    const r = (fx, fy, fw, fh, c) => fill(X + Math.round(fx * w), Y + Math.round(fy * h), Math.max(1, Math.round(fw * w)), Math.max(1, Math.round(fh * h)), c);
    const grey = YOURS.includes(k);
    if (k === 'empty') return;
    if (k === 'trick' || k === 'first' || k === 'her') {
      r(0, 0, 1, 0.2, SKYS[0]);
      r(0, 0.2, 1, 0.2, SKYS[1]);
      r(0, 0.4, 1, 0.2, SKYS[2]);
      r(0.74, 0.08, 0.14, 0.12, GOLD[2]);
      r(0, 0.6, 1, 0.4, CONC[2]);
      r(0, 0.6, 1, 0.04, GOLD[1]);
      // the ramp, stepped
      for (let i = 0; i < 6; i++) r(0, 0.6 - i * 0.05, 0.3 - i * 0.04, 0.05, i % 2 ? CONC[1] : CONC[2]);
      r(0, 0.6, 0.3, 0.02, CONC[0]);
      if (k === 'trick') {
        r(0.36, 0.78, 0.6, 0.03, '#3a3c44'); // the long new rail
        r(0.4, 0.81, 0.02, 0.08, '#3a3c44');
        r(0.9, 0.81, 0.02, 0.08, '#3a3c44');
      } else {
        // everybody watching: a row of heads along the bottom
        for (let i = 0; i < 7; i++) {
          r(0.06 + i * 0.13, 0.86, 0.08, 0.08, SKIN[i % 3]);
          r(0.06 + i * 0.13, 0.84, 0.08, 0.03, ['#3a2a20', '#8a5a30', '#d8b060', '#2a2a30'][i % 4]);
        }
      }
      // the skater at the top: yellow jacket (her own picture too: that's the point of it)
      const fx = X + Math.round(0.56 * w),
        fy = Y + Math.round(0.42 * h);
      fig(fill, fx, fy, k === 'first' ? ['#8a2a2a', '#b84040', '#d86a5a'] : YEL, k === 'first' ? 'up' : 'air');
      r(0.48, 0.44, 0.2, 0.03, '#5a3a24'); // the board
      return;
    }
    if (k === 'table') {
      r(0, 0, 1, 0.55, '#d88a4a');
      r(0, 0.5, 1, 0.05, '#b86a34');
      r(0.1, 0.08, 0.2, 0.2, '#f8e0a0'); // a warm window
      for (let i = 0; i < 6; i++) {
        r(0.06 + i * 0.15, 0.4, 0.1, 0.12, SKIN[i % 3]);
        r(0.06 + i * 0.15, 0.37, 0.1, 0.04, ['#3a2a20', '#d8b060', '#8a5a30', '#2a2a30'][i % 4]);
        r(0.04 + i * 0.15, 0.52, 0.14, 0.1, ['#4a7cc0', '#b84040', '#3e7a50', '#dcae24'][i % 4]);
      }
      r(0, 0.62, 1, 0.14, '#7a4a28');
      r(0, 0.62, 1, 0.03, '#9a6438');
      r(0.42, 0.52, 0.16, 0.1, '#fbfaf6'); // the cake
      r(0.44, 0.46, 0.02, 0.06, GOLD[2]);
      r(0.54, 0.46, 0.02, 0.06, GOLD[2]);
      r(0, 0.76, 1, 0.24, '#5a3a24');
      return;
    }
    // YOURS: the ordinary, greyed over by the frame
    const g = GREY;
    r(0, 0, 1, 1, g[2]);
    if (k === 'hands') {
      r(0, 0.55, 1, 0.2, g[0]); // the board's edge
      r(0.12, 0.38, 0.26, 0.26, g[1]);
      r(0.6, 0.38, 0.26, 0.26, g[1]);
      r(0.12, 0.38, 0.26, 0.04, g[0]);
      r(0.6, 0.38, 0.26, 0.04, g[0]);
    } else if (k === 'kid') {
      r(0, 0.7, 1, 0.3, g[1]);
      fig(fill, X + Math.round(0.5 * w), Y + Math.round(0.82 * h), g, 'up');
      r(0.3, 0.5, 0.06, 0.3, g[0]); // her brother's board, held up
    } else if (k === 'boots') {
      r(0, 0.6, 1, 0.4, g[1]);
      r(0.16, 0.36, 0.24, 0.4, g[0]);
      r(0.56, 0.36, 0.24, 0.4, g[0]);
      r(0.1, 0.72, 0.32, 0.08, g[0]);
      r(0.5, 0.72, 0.32, 0.08, g[0]);
      r(0.62, 0.5, 0.2, 0.02, g[2]); // the lace, coming undone
    } else if (k === 'walk') {
      r(0, 0.68, 1, 0.32, g[1]);
      for (let i = 0; i < 3; i++) {
        r(0.04 + i * 0.33, 0.3, 0.26, 0.38, g[0]);
        r(0.1 + i * 0.33, 0.42, 0.1, 0.1, g[1]);
      }
      r(0.1, 0.46, 0.06, 0.04, g[2]); // the dog in the window
    }
    if (grey) for (let yy = 0; yy < h; yy += 4) r(0, yy / h, 1, 1 / h, g[1]); // the film
  }
  // the frame still: a printed photo standing up, white border, round corners, the picture inside (68 x 70, shown at 2x)
  function paintFrame(k) {
    return paint(68, 70, ({ fill, put }) => {
      fill(6, 2, 56, 66, BORD[1]);
      fill(7, 3, 54, 2, BORD[2]);
      fill(6, 2, 2, 66, BORD[2]);
      fill(60, 4, 2, 64, BORD[0]);
      // round corners: cut the corner pixels
      for (const [cx, cy] of [
        [6, 2],
        [61, 2],
        [6, 67],
        [61, 67],
      ])
        put(cx, cy, null);
      if (k !== 'empty') {
        fill(11, 7, 46, 50, K);
        picture(fill, 12, 8, 44, 48, k);
      } else {
        // empty: the frame's own back board shows through as snow and the park, nothing printed
        fill(11, 7, 46, 50, K);
        fill(12, 8, 44, 30, SNO[1]);
        fill(12, 38, 44, 18, SNO[2]);
        for (let x = 14; x < 56; x += 8) fill(x, 30, 1, 8, '#6a6a70');
        fill(12, 32, 44, 1, '#6a6a70');
      }
      fill(6, 60, 56, 1, BORD[0]); // the thicker bottom margin of a print
    });
  }
  // the girl in front of the frame, 24 x 40: looking up (yellow), turned to you (yellow), or at the end (her own green)
  function paintGirl(pose) {
    const c = pose === 'end' ? GRN : YEL;
    return paint(24, 40, ({ fill, put }) => {
      fill(8, 31, 3, 7, '#2a2a36');
      fill(13, 31, 3, 7, '#2a2a36');
      fill(7, 37, 5, 2, '#1e1e28');
      fill(12, 37, 5, 2, '#1e1e28');
      fill(6, 14, 12, 18, c[1]);
      fill(6, 14, 2, 18, c[2]);
      fill(16, 14, 2, 18, c[0]);
      fill(11, 15, 1, 16, c[0]);
      const hy = pose === 'up' ? 4 : 5;
      fill(8, hy, 8, 8, SKIN[1]);
      fill(8, hy + 6, 8, 2, SKIN[0]);
      // long brown hair down past her shoulders, under a cream knit beanie (as she is drawn in town)
      fill(6, hy, 2, 13, '#5a3a24');
      fill(16, hy, 2, 13, '#5a3a24');
      fill(7, hy + 8, 1, 7, '#7a5234');
      fill(16, hy + 8, 1, 7, '#7a5234');
      fill(7, hy - 4, 10, 5, '#d8ccb4');
      fill(7, hy - 4, 10, 1, '#f0e8d8');
      fill(7, hy, 10, 1, '#b8a88c');
      fill(10, hy - 6, 4, 2, '#f0e8d8');
      if (pose === 'up') {
        fill(9, hy + 1, 6, 1, SKIN[0]); // chin up, eyes on the frame
        put(10, hy + 2, K);
        put(13, hy + 2, K);
      } else {
        put(10, hy + 4, K);
        put(13, hy + 4, K);
        fill(11, hy + 6, 2, 1, '#b06a5a');
      }
      // the board under her arm
      fill(17, 16, 3, 16, '#5a3a24');
      fill(17, 16, 1, 16, '#7a5234');
      put(18, 15, '#3a3c44');
      put(18, 32, '#3a3c44');
      fill(3, 16, 3, 10, c[1]);
    });
  }
  const ART = { pic: {} };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    ART.frame = reg(FOE, paintFrame('trick'));
    for (const k of THEIRS.concat(YOURS, ['her', 'empty'])) ART.pic[k] = reg(null, paintFrame(k));
    ART.up = reg(null, paintGirl('up'));
    ART.turn = reg(null, paintGirl('turn'));
    ART.end = reg(null, paintGirl('end'));
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };

  // the backdrop: the skate park under snow, flat, with one wrong patch of summer on the ramp under the frame
  function paintGround(c, w, h, hz, gold) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    ['#b6bcc8', '#c4cad6', '#d2d6e0'].forEach((col, i) => r(0, Math.round((hz * i) / 3), w, Math.ceil(hz / 3) + 1, col));
    // bare trees and the fence along the far side
    for (let x = 10; x < w; x += 46 + ((hash(x, 9) >>> 0) % 20)) {
      r(x, hz - 44, 3, 44, K);
      r(x + 1, hz - 43, 1, 42, '#5a4a40');
      r(x - 8, hz - 34, 8, 1, K);
      r(x + 3, hz - 28, 9, 1, K);
    }
    r(0, hz - 12, w, 1, K);
    for (let x = 4; x < w; x += 18) r(x, hz - 14, 1, 14, K);
    // the snow, with the buried ramps as humps
    r(0, hz, w, h - hz, SNO[1]);
    r(0, hz, w, 1, SNO[0]);
    for (const [cx, hw, hh] of [
      [Math.round(w * 0.12), 60, 16],
      [Math.round(w * 0.86), 52, 12],
    ])
      for (let i = 0; i < hh; i++) {
        const ww = Math.round(hw * (1 - i / hh));
        r(cx - ww, hz + 22 - i, ww * 2, 1, i === hh - 1 ? SNO[2] : SNO[i % 3 === 0 ? 0 : 2]);
      }
    // a few boot tracks
    for (let i = 0; i < 14; i++) {
      const hh = hash(i, 17) >>> 0;
      r(hh % w, hz + 30 + ((hh >>> 8) % (h - hz - 34)), 3, 2, SNO[0]);
    }
    if (gold) {
      // the summer patch: dry concrete in gold light, a trapezoid on the snow, flat tones, inked edge
      const cx = Math.round(w * 0.6),
        top = hz + 10;
      for (let y = top; y < h; y++) {
        const ww = Math.round(30 + (y - top) * 0.7);
        r(cx - ww - 1, y, 1, 1, K);
        r(cx + ww, y, 1, 1, K);
        r(cx - ww, y, ww * 2, 1, (y - top) % 9 === 0 ? CONC[1] : y - top < 6 ? GOLD[2] : CONC[2]);
      }
      r(cx - 31, top - 1, 62, 1, K);
    }
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz, gold) {
    const key = kind + w + 'x' + h;
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      paintGround(c, w, h, hz, gold);
      BG[key] = c;
    }
    return BG[key];
  }
  function snowfall(t, w, h) {
    for (let i = 0; i < 22; i++) {
      const hh = hash(i, 1717) >>> 0,
        x = (hh % w) + Math.round(Math.sin(t / 50 + i) * 3),
        y = (((hh >>> 8) % h) + Math.floor(t / 3)) % h;
      R(x, y, 2, 2, '#ffffff');
    }
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r17b') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 92, true), 0, 0);
    snowfall(BT ? BT.t : frame, SW, FH);
  });

  // ---------- the battlefield: the picture it holds up, her in front of it, the plain world under the noise ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE && BT.r17 && BT.r17.pic) {
        const im = ART.pic[BT.r17.pic];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r17b) return r;
    return [300, 156];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r17 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r17) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r17,
      k = r.m + '|' + r.pic + '|' + r.beat;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  function drawBoard() {
    const r = BT.r17,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r17hit = []);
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
    // she stands in front of it, on its left, looking up at it (in the last movement she turns when you look past it)
    blit(r.m === 2 && r.beat > 0 ? ART.turn : ART.up, fx - 104, 132 - 80);
    if (b) hits.push({ x: fx - 68, y: 8, w: 136, h: 124, kind: wantOf(b) });
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r17t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, '#5a4210');
    R(bx + 1, by + bh - 2, bw - 2, 1, '#f0c040');
    txt('THE LIFE YOU COULD HAVE', bx + 4, by + 3, '#f0c040', 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'copy' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = (b.kd === 'theirs' ? 'THEIRS · ' : b.kd === 'yours' ? 'YOURS · ' : '') + b.cap;
    const wc = b.kd === 'theirs' || b.kd === 'her' ? '#f0d890' : '#a8c8ff';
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
  // taps: the plain world and the picture pick what they ask for; the loud voice picks what it pushes
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r17 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r17hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r17 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: the picture up close, the ending ----------
  const endI = () => (RUN.st === 'after' && DLG && DLG.lines && DLG.lines[0] && /^The frame stops/.test(DLG.lines[0][1]) ? DLG.i : RUN.st === 'after' ? 99 : -1);
  function drawScene() {
    const hz = Math.round(SH * 0.42);
    ctx.drawImage(bgCanvas('scene', SW, SH, hz, RUN.st !== 'after' && RUN.pic !== 'empty'), 0, 0);
    const base = hz + 70,
      i = endI();
    const fxX = SW / 2 - 10;
    if (RUN.st === 'look') {
      const k = RUN.flash === 'truth' ? 'empty' : RUN.pic || 'trick';
      blit(ART.pic[k] || ART.frame, fxX, base - 150);
      if (RUN.flash !== 'truth' && P.jo && !S().solved) blit(ART.up, fxX - 88, base - 82);
      snowfall(RUN.t, SW, SH);
    } else if (RUN.st === 'after') {
      blit(ART.pic.empty, fxX, base - 150);
      blit(i >= 4 || i === 99 ? ART.end : ART.up, fxX - 88 - (i >= 6 && i < 99 ? Math.min(90, RUN.t >> 1) : 0), base - 82);
      snowfall(RUN.t, SW, SH);
    } else {
      blit(ART.frame, fxX, base - 150);
      snowfall(RUN.t, SW, SH);
    }
  }
  // the park handed back: a plain view of the ramps under snow, the empty frame or the gold one
  function drawStreet() {
    const hz = Math.round(SH * 0.42);
    ctx.drawImage(bgCanvas('street', SW, SH, hz, false), 0, 0);
    const base = hz + 70;
    if (RUN.ending === 'won') blit(ART.pic.empty, SW / 2 - 10, base - 150);
    else blit(ART.frame, SW / 2 - 10, base - 150);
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
  // the ramps under snow: humps where the quarter pipes and the box are, a ruler-straight ridge where the rail is
  function drawBuried() {
    const s = S(),
      snowy = SNOWY();
    if (!snowy) return;
    // the pad itself under snow (the game draws the bare concrete pad all year; under the flag it is snowed in)
    const X = (c) => Math.round(c * T);
    F(SNO[0], X(684.2) - 1, X(826.4) - 1, X(693.2) - X(684.2) + 2, X(834.9) - X(826.4) + 2);
    F(SNO[1], X(684.2), X(826.4), X(693.2) - X(684.2), X(834.9) - X(826.4));
    for (let i = 0; i < 18; i++) {
      const hh = hash(i, 8817) >>> 0;
      F(SNO[0], X(684.6) + (hh % (X(8.2))), X(826.8) + ((hh >>> 9) % X(7.6)), 4, 2); // old boot prints
    }
    const hump = (x0, y0, x1, y1) => {
      const w = X(x1) - X(x0),
        h = X(y1) - X(y0);
      F(K, X(x0) - 1, X(y0) - 1, w + 2, h + 2);
      F(SNO[1], X(x0), X(y0), w, h);
      F(SNO[2], X(x0), X(y0), w, Math.max(3, Math.round(h / 2)));
      F(SNO[0], X(x0), X(y0) + h - 3, w, 3);
    };
    hump(684.6, 826.6, 692.8, 827.6); // the north quarter pipe
    hump(684.8, 833.5, 692.6, 834.7); // the south one
    hump(687.6, 828.9, 689.8, 830.5); // the box in the middle
    const rx = X(RAIL[0][0]) + 2,
      ry = X(RAIL[0][1]) + 6,
      rh = T * RAIL.length - 6;
    if (!s.brushed) {
      F(K, rx - 1, ry - 1, 10, rh + 2);
      F(SNO[2], rx, ry, 8, rh);
      F(SNO[0], rx + 6, ry, 2, rh);
    } else {
      // brushed off: the old rail, worn paint, two dents, the snow pushed off to each side
      F(K, rx - 5, ry, 4, rh);
      F(SNO[2], rx - 4, ry, 3, rh);
      F(K, rx + 9, ry, 4, rh);
      F(SNO[2], rx + 9, ry, 3, rh);
      F(K, rx + 1, ry - 1, 6, rh + 2);
      F('#4a6a5a', rx + 2, ry, 4, rh);
      F('#8a9a94', rx + 3, ry, 2, rh);
      F('#3a4a44', rx + 2, ry + 30, 4, 2);
      F('#3a4a44', rx + 2, ry + 76, 4, 2);
    }
  }
  // the frame on the ramp: a printed photo taller than a man, white border, round corners; summer inside; gold spilling
  // onto the snow in front of it. After: the border only, nothing in it (the world shows through)
  function drawWorldFrame(noSpill) {
    const s = S(),
      x0 = FRAME[0][0] * T + 2,
      yb = (FRAME[0][1] + 1) * T - 2,
      w = T * 2 - 4,
      h = Math.round(T * 2.5);
    const top = yb - h;
    F('rgba(0,0,0,.2)', x0 + 2, yb - 3, w - 2, 6);
    if (!s.solved && !noSpill) {
      // the summer it spills: a wedge of dry concrete in gold light on the snow below it (flat tones, inked edge)
      for (let i = 0; i < 40; i += 4) {
        const ww = w + i;
        F(K, x0 - i / 2 - 1, yb + i, ww + 2, 5);
        F(i < 8 ? GOLD[2] : CONC[2], x0 - i / 2, yb + i, ww, 4);
      }
    }
    // the border
    F(K, x0 - 1, top - 1, w + 2, h + 2);
    F(BORD[1], x0, top, w, h);
    F(BORD[2], x0, top, w, 2);
    F(BORD[0], x0 + w - 2, top + 2, 2, h - 2);
    // round corners
    F(K, x0 - 1, top - 1, 2, 2);
    F(K, x0 + w - 1, top - 1, 2, 2);
    if (s.solved) {
      // empty: punch the middle out, so whatever is behind it shows through (redraw nothing there)
      return;
    }
    const iw = w - 10,
      ih = h - 18;
    F(K, x0 + 4, top + 4, iw + 2, ih + 2);
    const k = curPic();
    picture((x, y, ww, hh, c) => F(c, x, y, ww, hh), x0 + 5, top + 5, iw, ih, k);
  }
  // an empty frame drawn as border only needs its middle to show the ground, so after the solve it draws as four bars
  function drawEmptyFrame() {
    const x0 = FRAME[0][0] * T + 2,
      yb = (FRAME[0][1] + 1) * T - 2,
      w = T * 2 - 4,
      h = Math.round(T * 2.5),
      top = yb - h;
    F('rgba(0,0,0,.2)', x0 + 2, yb - 3, w - 2, 6);
    const bar = (x, y, ww, hh) => {
      F(K, x - 1, y - 1, ww + 2, hh + 2);
      F(BORD[1], x, y, ww, hh);
      F(BORD[2], x, y, ww, 1);
    };
    bar(x0, top, w, 5);
    bar(x0, yb - 12, w, 12);
    bar(x0, top, 5, h);
    bar(x0 + w - 5, top, 5, h);
    if (SNOWY()) F(SNO[2], x0 - 1, top - 3, w + 2, 2);
  }
  // the three who stare wear the jacket in the picture: the game's own sheets with the coat recoloured in code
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
      // the jacket only: in each cell of the sheet, find the figure's top and bottom, and recolour only the band between
      // its shoulders and its hips (about half way down to four fifths), so hats, hair, faces and legs stay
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
          mx = Math.max(r, gg, b),
          mn = Math.min(r, gg, b);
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
    if (id && isCopying(id)) d = tinted(d, YEL);
    else if (id === 'jolib') d = tinted(d, GRN);
    else if (look && look.tint) d = tinted(d, look.tint);
    // a recoloured sheet is final: the game's variant hue-turn would turn its yellow and green to other colours
    const vv = d !== d0 ? 0 : sh[2];
    F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const o = look || {};
    const dir = o.lookT != null && frame - o.lookT < 240 ? o.look : dir0;
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: vv }, x, y, dir, 0);
    if (id === 'hm' && !isCopying('hm')) {
      // her son, crabbing up the snowbank beside her
      const c = pick(SNOWY() ? 'winter_c' : 'child_b');
      if (c && typeof tfsDraw === 'function') tfsDraw({ d: c, v: 2 }, x + 16, y - 6 - ((frame >> 5) % 3), 'up', (frame >> 5) % 2);
    }
    if (id === 'hm' && isCopying('hm')) {
      // her son has stopped climbing to stare up at the frame too, in the yellow of the picture
      const c = tinted(pick(SNOWY() ? 'winter_c' : 'child_b'), YEL);
      if (c && typeof tfsDraw === 'function') tfsDraw({ d: c, v: 2 }, x + 16, y - 6, 'up', 0);
    }
    if (id === 'mf') {
      const c = pick(SNOWY() ? 'winter_c' : 'child_b');
      if (c && typeof tfsDraw === 'function') tfsDraw({ d: c, v: 0 }, x - 14, y + 2, 'right', 0);
      F(K, x - 10, y - 12, 14, 4); // the board on his knee
      F('#5a3a24', x - 9, y - 11, 12, 2);
    }
    if (id === 'lw') {
      F(K, x + 6, y - 18, 8, 9); // the bag of clementines
      F('#e87a20', x + 7, y - 17, 6, 7);
    }
    if (id === 'jm') {
      F(K, x - 30, y - 8, 22, 7); // the toboggan
      F('#a86a3a', x - 29, y - 7, 20, 5);
      F('#c88a4a', x - 29, y - 7, 20, 1);
    }
    if (id === 'jo') {
      F(K, x + 7, y - 26, 4, 18); // her board, held upright
      F('#5a3a24', x + 8, y - 25, 2, 16);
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
        add.push({ k: 'r17b', buried: 1, x: 686, y: 826 }); // under everything else
        add.push({ k: 'r17b', frm: 1, x: FRAME[0][0] + 1, y: FRAME[0][1] + 0.97 });
        for (const id of PEOPLE) if (here(id)) add.push({ k: 'r17b', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
      }
      if (nearF(cx, cy) && cueHere()) add.push({ k: 'r17b', cue: 1, x: CUE.at[0] + 0.5, y: CUE.at[1] + 1 });
      if (nearL(cx, cy) && modelHere()) {
        add.push({ k: 'r17b', model: 1, x: MODEL.at[0] + 0.5, y: MODEL.at[1] + 1 });
        if (joAtLib()) add.push({ k: 'r17b', jolib: 1, x: MODEL.at[0] + 1.5, y: MODEL.at[1] + 1 });
      }
      if (!add.length) return v;
      // under snow, the small grey blocks the game scatters on the pad are buried too
      const vv = SNOWY() ? v.filter(q => !(q.k === 'pl_boulder' && q.x > 684 && q.x < 693.3 && q.y > 826.3 && q.y < 835)) : v;
      return vv.concat(add).sort((a, b) => (a.buried ? -1 : b.buried ? 1 : a.y - b.y));
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r17b') return next(p);
    try {
      if (p.buried) return drawBuried();
      if (p.frm) return S().solved ? drawEmptyFrame() : drawWorldFrame();
      if (p.who) return drawPerson(p.who, P[p.who].at, P[p.who].dir, P[p.who].sh, P[p.who]);
      if (p.model) return drawPerson(null, MODEL.at, MODEL.dir, MODEL.sh, MODEL);
      if (p.cue) {
        drawPerson(null, CUE.at, CUE.dir, CUE.sh, CUE);
        const x = Math.round((CUE.at[0] + 0.5) * T),
          y = Math.round((CUE.at[1] + 1) * T);
        F(K, x + 6, y - 24, 4, 16); // his board, held upright
        F('#5a3a24', x + 7, y - 23, 2, 14);
        return;
      }
      if (p.jolib) return drawPerson('jolib', [MODEL.at[0] + 1, MODEL.at[1]], 'left', P.jo.sh, null);
    } catch (e) {
      note(e);
    }
  });
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  const modelAt = (x, y) => modelHere() && ((x === MODEL.at[0] && y === MODEL.at[1]) || (joAtLib() && x === MODEL.at[0] + 1 && y === MODEL.at[1]));
  const cueAt = (x, y) => cueHere() && x === CUE.at[0] && y === CUE.at[1];
  function blocked(x, y) {
    return !!(personAt(x, y) || inC(FRAME, x, y) || inC(RAIL, x, y) || modelAt(x, y) || cueAt(x, y));
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      try {
        if (near(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (inC(FRAME, x, y)) return frameTalk();
          if (inC(RAIL, x, y)) return railLook();
        }
        if (nearL(G.x, G.y) && modelAt(x, y)) return modelTalk();
        if (nearF(G.x, G.y) && cueAt(x, y)) return cueTalk();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && (near(G.x, G.y) || nearL(G.x, G.y) || nearF(G.x, G.y))) {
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
  // the PLACES ride, under the flag only: land at the pad's south end facing the frame, so it is in view on arrival
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (p && p.name === 'Optimist Skate Park' && G && !solidM(LAND.x, LAND.y) && !blocked(LAND.x, LAND.y)) {
          G.x = LAND.x;
          G.y = LAND.y;
          G.dir = LAND.dir;
        }
      } catch (e) {
        note(e);
      }
      return r;
    });

  // at dusk and after dark the summer in the frame doesn't take the night: it is drawn again over the night tint, lit
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    try {
      if (typeof G === 'undefined' || !G || G.inside || S().solved || RUN.on) return;
      if (!(typeof SKY !== 'undefined' && SKY.elev != null && SKY.elev < -2)) return;
      if (!near(camX + SW / T / 2, camY + SH / T / 2)) return;
      ctx.save();
      ctx.translate(-Math.round(camX * T), -Math.round(camY * T));
      drawWorldFrame(true);
      ctx.restore();
    } catch (e) {
      note(e);
    }
  });

  // the place banner: the skate park and Railway Activity Park share one field, and the bigger park's name won even on
  // the pad. Under the flag only, standing on the pad names the skate park.
  if (typeof mapplusTick === 'function')
    extend('mapplusTick', function (next) {
      const r = next();
      try {
        const NM = 'Optimist Skate Park';
        if (G && !G.inside && G.x >= 684 && G.x <= 692 && G.y >= 826 && G.y <= 834 && LAST_PLACE !== NM) {
          if (!G.visited) G.visited = {};
          const first = !G.visited[NM];
          G.visited[NM] = 1;
          LAST_PLACE = NM;
          BANNER = { t: NM, sub: first ? 'NEW PLACE · a real spot in Antigo' : '', col: typeof PCAT !== 'undefined' && PCAT.park ? PCAT.park[0] : '#fff', f: 0, big: 1 };
        }
      } catch (e) {
        note(e);
      }
      return r;
    });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'THE LIFE YOU COULD HAVE';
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
    ask('(Test) The life you could have, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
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

  // ================================================================== THE DOORS (window.DRAFT_R17_STORY_B)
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
        const ready = m && m.lvl === 'cmd' && m.r17 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r17open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r17,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r17 !== want));
            else i = m.list.findIndex(x => x.r17 === want);
          } else if (policy === 'strike') i = m.list.findIndex(x => x.r17 === 'strike');
          else if (policy === 'copy') i = m.list.findIndex(x => x.r17 === 'copy');
          else if (policy === 'keep') i = m.list.findIndex(x => x.r17 === 'keep');
          else if (policy === 'look') i = m.list.findIndex(x => x.r17 === 'look');
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          m.i = i;
          if (m.list[i].r17 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r17 ? BT.r17.m : null, flat: RUN.flatMax };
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
    state: () => ({ on: RUN.on, st: RUN.st, solved: !!S().solved, found: Object.assign({}, S().found), undone: Object.assign({}, S().undone), made: S().made | 0, card: !!S().card }),
    world: {
      place: 'the Antigo Optimist Skate Park, 1011 First Avenue (under snow in winter)',
      frame: FRAME.map(c => c.slice()),
      rail: RAIL.map(c => c.slice()),
      land: Object.assign({}, LAND),
      model: { x: MODEL.at[0], y: MODEL.at[1], place: 'on the walk along the Antigo Public Library’s south side, by Clermont' },
      handBack: Object.assign({}, HAND),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
      // after the solve an empty frame stands on the ramp: look through it and there is only the park
      emptyFrame: () => !!S().solved,
    },
    daimon: {
      note: CARD,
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
    _test: { tinted, RUN, P, S, PICS, MINE, SHORT, wordsRule, toTheGlass, carryToMother, cueTalk, CUE, talk, frameTalk, lookAt: lookAt_, railLook, modelTalk, enterFight, fight, simFight, board, FRAME, RAIL, LAND, MODEL, copying, here, words, integrate },
  });
  window.DRAFT_R17_STORY_B = D;
  return D;
})();
