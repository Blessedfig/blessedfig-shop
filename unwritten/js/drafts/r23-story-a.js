'use strict';
// =====================================================================
//  DRAFT r23-story-a · "Last Seen" (game bots, round 23, Stories, Dec 24, 2026)
//  Heart theme 6, wishing someone well from a distance: a quiet scene for one of the aware, an old man who still hopes a
//  fishing partner he parted from is doing all right, and does nothing about it except mean it. Love without being in
//  each other's lives. Daimon's version is the pull to keep checking on them, to stay in their life through a screen;
//  the scene shows the other way. Drift stage 2 (uncanny). Hidden: loads only with ?draft=r23-story-a.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r23-story-a.md. LAST SEEN and THE WINDOW are working titles.
//
//  1. THE PLACE (real, public). The walkway out to Remington Lake (the game's own walkway, placed from the 2025 aerial),
//     on Christmas Eve only, from about half past three until a quarter to six (dusk into the first dark). Nothing in the town changes on any other day.
//  2. THE WRONGNESS. Past the end of the walkway, standing up on the ice, a pane of blue light the size of a door: a phone
//     screen grown big, a blurred warm picture on it, LAST SEEN under it, three dots that never become anything. An old man
//     in a blaze-orange cap stands at the end of the walkway with its light on his face. It came up through the ice that
//     afternoon; he saw it from his kitchen window across the road. It has his old fishing partner's page on it.
//  3. THE UNDO: three true things, each beside a true decoy that feeds it:
//       JUST SEE IF HE'S ALL RIGHT: the extra plate a Polish grandpa sets every Christmas Eve for whoever isn't there
//         (decoy: "his page is public anyway");
//       HE MIGHT NEED YOU: the old man's own number, never changed in eleven years: the door left open, not pushed on
//         (decoy: "he needed him once");
//       YOU'LL NEVER KNOW: turn round on the walkway and look east for yourself: the same sky over wherever he is
//         (decoy: "it's a long way south").
//     A made-up answer ("Say he'd never know") costs a little; the girl with the matches (Andersen, 1845) quiets an offer
//     at half strength.
//  4. THE FIGHT (THE STORY only; never in EXPLORE TOWN). AN OFFER TO LOOK HIM UP: WISH HIM WELL. SOMETHING REAL AT THE
//     LAKE: LOOK UP. REFRESH and STRIKE only feed it. Then it has only him: WHAT HE HOPES: WISH HIM WELL. WHAT HE'S ASHAMED
//     TO WANT: OWN IT (striking the shame drives it under, and it comes back brighter). LEAVE is first and always works;
//     the cursor opens on LOOK UP, which in the last movement is only looking away. Losing is gentle.
//  5. INTEGRATED: he says both halves out loud, the hope and the mean little wish to be missed, and keeps both ("The mean
//     part can come along. It just doesn't get to drive."). The pane goes back to the size of a phone; he turns it off,
//     takes his cap off and says it to the lake. Then he goes across the road to a neighbour's supper, where an extra
//     plate is set "for whoever".
//  RULES KEPT: never saves while it runs; party, bag and levels put back; never moves the player; draft state only in
//  localStorage 'unwritten-draft-r23-story-a', tied to G.started. No counts, totals, ranks or real-clock hooks: it is
//  simply there on Christmas Eve, and nothing anywhere says to come back for it. No image files: all art is code on whole
//  pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at exactly 2x.
// =====================================================================
const DRAFT_R23A = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r23-story-a',
    LK = 'unwritten-draft-r23-story-a',
    K = '#1a1410',
    MODE = 'r23a',
    NAME = 'Remington Lake';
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
  // The game's own walkway (js/data/parkbits.js, from the 2025 aerial) runs west from the road and ends one cell out over
  // the ice at 482, 754. Everything here stands on cells the game already has; no cell changes whether it can be walked.
  const END = [482, 754]; // the end of the walkway: he stands here, facing the ice
  const PANE = [480.9, 755.1]; // where the pane stands on the ice (its foot), drawn only
  const inPane = (x, y) => x >= 479 && x <= 482 && y >= 752 && y <= 755 && !(x === END[0] && y === END[1]);
  const LAND = { x: 485, y: 754, dir: 'left' }; // the PLACES ride, under the flag on Christmas Eve: on the walkway, facing him
  const HAND = { place: 'the walkway at Remington Lake, Antigo, on Christmas Eve', x: 485, y: 754, dir: 'left' };
  const near = (x, y) => x >= 466 && x <= 506 && y >= 740 && y <= 770;
  const PARK = [476, 748, 496, 762]; // the town's wanderers give the walkway room while the scene is on
  const CUE = { name: 'A man carrying a pie', at: [746, 955], dir: 'right', sh: ['winter_m', 'townsman', 2], tint: ['#3a2a4a', '#54406a', '#74608e'] };
  const nearF = (x, y) => x >= 736 && x <= 770 && y >= 946 && y <= 966;
  const eq = (a, x, y) => a[0] === x && a[1] === y;
  const onWalk = (x, y) => (typeof onDock === 'function' ? onDock(x, y) : y >= 753 && y <= 754 && x >= 482 && x <= 493);

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, found: {}, decoy: {}, undone: {}, made: 0, solved: 0, slip: 0, lost: 0, left: 0, look: 0, sky: 0 });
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

  // ================================================================== THE CLOCK (Christmas Eve only; no countdown, no hook)
  // &date=YYYY-MM-DD previews a day and &hour= an hour, for this draft's flag only. Nothing in the game ever says what
  // day it is waiting for: on any other day the lake is the game's own, and nothing points here.
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DATE_FIX = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('date') || '') ? Q.get('date') : null;
  // a preview hour also sets the sky, roughly (unless &sun= is given): sunset in Antigo on Christmas Eve is about 4:20
  try {
    if (HOUR_FIX !== null && !Q.has('sun') && typeof SKY !== 'undefined') SKY.sunFix = HOUR_FIX < 7.4 || HOUR_FIX > 17 ? -14 : HOUR_FIX < 8 || HOUR_FIX > 16.1 ? 2 : 16;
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
  const eve = () => day().slice(5) === '12-24';
  const dark = () => hr() < 7.5 || hr() >= 17;
  const dusk = () => hr() >= 16.1 && hr() < 17;
  // the moon on Christmas Eve 2026 is a day past full (computed from the mean month; see the .md) and comes up over the
  // trees east of the road a little after five
  // Evening only, on purpose. Before dawn on the 24th the same moon IS up (a day-old full moon sets about an hour after
  // sunrise, roughly 8:30), but it is low in the WEST, over the far shore behind the pane, not east over the road where
  // this scene draws it and sends you to look. So the morning half of the old rule (`|| hr() < 7`) put the moon on the
  // wrong side of the sky; it is dropped, and morning hours read as plain dark or plain day. Computed, unverified.
  const moonUp = () => hr() >= 17.25;
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : true);

  // ================================================================== THE OFFERS (what the pane holds out; STAND-IN)
  // Three held offers, each with one true thing that answers it and one true decoy that feeds it.
  /* STAND-IN */
  const HELD = {
    ok: {
      cap: 'JUST SEE IF HE’S ALL RIGHT',
      look: ['On the pane, a blurred square of warm light: somebody’s kitchen, somebody’s tree. Under it, small: LAST SEEN 12 MIN AGO.', '“Just see if he’s all right,” it says, in the old man’s own voice. “That’s all. Just see.”'],
      truth: {
        key: 'place',
        opt: 'The plate nobody’s sitting at',
        ok: ['You tell it about the grandpa’s table: one more plate than there are people, every Christmas Eve, for whoever isn’t there. Nobody checks on the chair. They set the plate, and say what they wish it.', 'The blurred kitchen goes dim.'],
      },
      decoy: { key: 'public', opt: 'His page is public anyway', bad: ['It’s true. Anybody can see anybody’s anything.', 'The pane brightens. It shows his tree again, closer.'] },
      where: 'There’s a grandpa on the shore keeping star duty with his grandson. Ask him about supper.',
    },
    need: {
      cap: 'HE MIGHT NEED YOU',
      look: ['On the pane, a phone is ringing in a room you can’t see. Nobody picks it up.', '“He might need you,” it says. “How would you know, unless you look?”'],
      truth: {
        key: 'number',
        opt: 'The number he never changed',
        ok: ['You tell it what he told you: same house, same number, eleven years. If he’s needed, the door’s there and it’s open. Nobody has to push on it.', 'The ringing stops. The room goes dim.'],
      },
      decoy: { key: 'once', opt: 'He needed him once', bad: ['It’s true. He couldn’t back a trailer onto the ice to save his life.', '“See?” says the pane. “He needs you.” It lights up brighter.'] },
      where: 'The man at the end of the walkway knows something about that. Talk with him a few times.',
    },
    never: {
      cap: 'YOU’LL NEVER KNOW',
      look: ['On the pane, a little dot that says LAST SEEN, and then nothing, and then LAST SEEN again.', '“You’ll never know if he’s happy,” it says. “Not unless you look.”'],
      truth: {
        key: 'sky',
        opt: 'The same sky',
        ok: null, // filled in at the moment (the moon, or the sky before it), see skyWords()
      },
      decoy: { key: 'far', opt: 'It’s a long way south', bad: ['It’s true. Two days of driving.', '“So look,” says the pane. “It’s quicker.”'] },
      where: 'You haven’t turned round. The man at the end of the walkway has been looking the wrong way since he came out.',
    },
  };
  const HELD_IDS = ['ok', 'need', 'never'];
  /* STAND-IN */
  function skyWords() {
    return moonUp()
      ? ['You tell it what you saw when you turned round on the walkway: the moon over the trees, nearly full. Wherever he is tonight, it’s over him too. Nobody has to check that.', 'The little dot goes out.']
      : ['You tell it what you saw when you turned round on the walkway: the same sky going blue over the houses. Wherever he is tonight, it’s over him too. Nobody has to check that.', 'The little dot goes out.'];
  }
  const truthOk = k => (k === 'never' ? skyWords() : HELD[k].truth.ok);
  /* STAND-IN */
  const FABLE = {
    opt: 'Tell the one about the matches',
    ok: [
      'You tell the old one about the girl selling matches on a cold street, who struck one, and through the wall saw a warm room and a table laid for supper; and the match went out, and there was only the wall.',
      'The pane dims a little. Something in it still wants to strike another.',
    ],
  };
  const FAKE = {
    opt: 'Say he’d never know',
    bad: ['You say he’d never know. That’s just what the pane says.', 'Out on the ice, one more little window lights up, the same blue.'],
  };

  // ================================================================== THE LAKE'S PEOPLE (invented, unnamed; STAND-IN)
  // sh: [winter sheet, other seasons sheet, variant]; t: when they are here, on Christmas Eve.
  /* STAND-IN */
  const P = {
    fm: {
      name: 'An old man in an orange cap',
      at: [482, 754],
      dir: 'left',
      sh: ['winter_em', 'farmer', 0],
      tint: ['#5a4026', '#7a5a36', '#a07a4e'],
      t: 'him',
    },
    gp: {
      name: 'A grandpa on star duty',
      at: [486, 755],
      dir: 'up',
      sh: ['winter_em', 'farmer', 1],
      tint: ['#2a3a5a', '#3a5080', '#5a74a4'],
      t: 'star',
      first: ['We’re on star duty. Supper doesn’t start till he sees the first one. That’s the rule. My grandmother’s rule, and hers.'],
      second: [
        'And we set one more plate than there are people. For whoever isn’t here. Or whoever comes to the door.',
        'Before we eat, we break the wafer, everybody with everybody, and you say what you wish them. The empty plate gets a wish too. You just say it to the chair.',
      ],
      after: ['Keep looking. Up there, not at me.'],
      solved: ['There it is. Supper. Wesołych Świąt.'],
    },
    by: {
      name: 'His grandson, looking up',
      at: [484, 755],
      dir: 'up',
      sh: ['winter_c', 'child_b', 1],
      t: 'star',
      first: ['I’m looking for the first star. I’m not allowed to stop looking.'],
      second: ['Last year my cousin saw it first. She’s in Milwaukee this year. So I’m going to see it for both of us.'],
      after: ['Not yet. Not yet.'],
      solved: ['I SAW IT. I saw it for her too.'],
    },
    dw: {
      name: 'A woman walking her dog',
      at: [488, 756],
      dir: 'left',
      sh: ['winter_w', 'townwoman', 2],
      tint: ['#5a1e2a', '#7e2e3a', '#a84a54'],
      t: 'dog',
      first: ['Same loop every Christmas Eve. Round the lake, then the ham goes in.'],
      second: [
        'My brother’s in Germany. Every Christmas Eve he sends me one picture of his sky, and I send him one of this lake. That’s it. Twenty years.',
        'She holds her phone up at the ice, takes one picture, and puts it away in her coat.',
      ],
      third: [
        'You can see anybody’s anything on there, you know. Everybody’s page is public.',
        'My niece does a Buddhist thing for people she can’t call. May you be well. May you be happy. She says start with somebody easy.',
      ],
      after: ['Ham’s in at five. Come on, you.'],
    },
    gt: {
      name: 'A young man with a guitar case',
      at: [490, 755],
      dir: 'left',
      sh: ['winter_m', 'townsman', 1],
      tint: ['#1e3a2a', '#2e5a3e', '#4a7e58'],
      t: 'gtr',
      first: ['I’m playing at the late service tonight. Silent Night, when they turn the lights down and everybody lights a candle. I walk the lake first. Gets my hands warm.'],
      second: [
        'First time anybody sang it, it was Christmas Eve, eighteen-eighteen. A little church in Austria. Two voices and a guitar.',
        'He flexes his fingers inside his gloves. “So. No pressure.”',
      ],
      third: ['I looked up my old guitar teacher last week. Didn’t message him. Just looked. Felt weird after, like I’d gone through his mail.'],
      after: ['Hands are warm. Head’s getting there.'],
    },
  };
  const PEOPLE = Object.keys(P);
  function here(id) {
    if (!eve()) return false;
    if (RUN.on && RUN.from !== 'world') return false;
    const t = P[id].t,
      s = S(),
      h = hr();
    if (t === 'him') return !s.solved && h >= 15.5 && h < 17.75; // out at half past three with a thermos and hand warmers; in by a quarter to six, for the neighbour's supper
    if (t === 'star') return h >= 15.5 && h < 17.5; // sent out before supper; in when they see it
    if (t === 'dog') return h >= 14.5 && h < 17;
    if (t === 'gtr') return h >= 15.75 && h < 18.25;
    return false;
  }
  const paneOn = () => here('fm');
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
    if (id === 'fm') return fmTalk();
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    face(p, dirTo(p.at));
    let L = n === 1 ? p.first : n === 2 ? p.second : n === 3 && p.third ? p.third : p.after;
    if (s.solved && p.solved) L = p.solved;
    // what is heard in person (nothing is counted on screen)
    if (id === 'gp' && n >= 2) s.found.place = 1;
    if (id === 'dw' && n >= 3) s.decoy.public = 1;
    save();
    sa(L.map(l => (/^[A-Z“]/.test(l) && !/^(She|He) /.test(l) ? [p.name, l] : l)));
  }
  // him, at the end of the walkway
  /* STAND-IN */
  const FM = [
    ['Evening.', 'He doesn’t look round. There’s a thermos at his boots and a hand warmer in each mitten, and the blue light from the ice is on his face.', 'Don’t mind that. Came up through the ice this afternoon. I saw it from my kitchen window. Says when he was last seen.'],
    ['We fished this lake through the ice, him and me. Twenty-six winters. Same shanty, same thermos.', 'He moved south, eleven years back, down by his kids. It’s a long way south.', 'We didn’t part friendly.'],
    ['Same house. Same number. I never changed it. If he wants me, that door’s open. I don’t go pushing on his.', 'He needed me once, you know. Couldn’t back a trailer onto the ice to save his life.'],
    ['There’s an old Greek, a slave, who said there are things within our power, and things beyond it.', 'Him being all right is beyond it. Meaning it is the part I’ve got.', 'Moon’ll be up behind you, if you want to look. I’ve been looking the wrong way since I came out.'],
  ];
  function fmTalk() {
    const s = S(),
      p = P.fm;
    face(p, 'left'); // he keeps his eyes on the ice
    if (allUndone()) return sa(['He doesn’t answer. The pane isn’t showing pictures any more. It only shows his own face, lit blue, looking back at him.'], () => paneTalk());
    const n = (s.talks.fm = (s.talks.fm | 0) + 1);
    if (n >= 2) s.decoy.far = 1;
    if (n >= 3) {
      s.found.number = 1;
      s.decoy.once = 1;
    }
    save();
    const L = FM[Math.min(n, FM.length) - 1].map(l => (/^(He|The) /.test(l) ? l : [p.name, l]));
    sa(L, () => {
      if (n < 2) return;
      qa('The light on the ice.', [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look at it with him', f: () => paneTalk() },
      ]);
    });
  }

  // ================================================================== YOUR OWN LOOKING (turn round on the walkway)
  /* STAND-IN */
  function skyLook() {
    const s = S();
    const first = !s.found.sky;
    s.found.sky = 1;
    save();
    RUN.from = 'world';
    RUN.st = 'sky';
    RUN.t = 0;
    setMode(MODE);
    const L = moonUp()
      ? ['You turn round on the walkway, your back to the ice and the blue.', 'Over the trees past the road, the moon is up, nearly full, and so big it looks close.', first ? 'It’s the same one over wherever anybody is tonight. Nobody had to look anybody up for that.' : 'Still there. Still the same one, everywhere.']
      : dark() || dusk()
        ? ['You turn round on the walkway, your back to the ice and the blue.', 'Over the houses across the road, the sky is going the deep blue that comes before stars. Down by the treeline it’s getting lighter, where the moon will come up.', first ? 'It’s the same sky over wherever anybody is tonight. Nobody had to look anybody up for that.' : 'Still the same sky, everywhere.']
        : ['You turn round on the walkway, your back to the ice and the blue.', 'Over the houses across the road, a plain December sky, pale and enormous. Somebody’s chimney smoke goes straight up into it.', first ? 'It’s the same sky over wherever anybody is today. Nobody had to look anybody up for that.' : 'Still the same sky, everywhere.'];
    sa(L, back);
  }

  // ================================================================== THE PANE (in town)
  const allUndone = () => HELD_IDS.every(k => S().undone[k]);
  function curHeld() {
    const s = S();
    const left = HELD_IDS.filter(k => !s.undone[k]);
    if (!left.length) return 'him';
    return left[(s.look | 0) % left.length];
  }
  /* STAND-IN */
  function paneTalk() {
    const s = S();
    if (s.solved || !paneOn()) return afterPane();
    const first = !s.talks.pane;
    s.talks.pane = (s.talks.pane | 0) + 1;
    save();
    const L = first
      ? ['Past the end of the walkway, standing up on the ice, a pane of blue light as big as a door.', 'A blurred picture on it, warm, like somebody’s kitchen. Under it, LAST SEEN. Under that, three little dots, going and going.', 'It hums, the way a phone hums on a table.']
      : allUndone()
        ? ['The pane. It isn’t showing pictures any more. Only his face, lit blue.']
        : ['The pane, humming. It’s showing something different now. It always is, when you look back.'];
    sa(L, () => {
      const opts = [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look into it', f: () => lookInto() },
      ];
      // a fight only in THE STORY; EXPLORE TOWN never starts one ("Nothing here will fight you.")
      if (rpg()) opts.push({ t: 'Stay', f: () => enterFight('world') });
      qa('The pane.', opts);
    });
  }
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
    sa([...p.look, ['LAST SEEN', any(TX.loud.offer)]], () => {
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
      p = HELD[k];
    let L;
    if (how === 'truth') {
      s.undone[k] = 'truth';
      L = truthOk(k);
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
        'Now the pane shows only him: the old man at the end of the walkway, lit blue, looking at himself looking.',
        ['LAST SEEN', 'One look. Just one. Then you’ll know.'],
      ],
      () => {
        const o = [{ t: 'Leave it', f: () => back() }];
        if (rpg()) o.push({ t: 'Stay', f: () => enterFight('world') });
        else o.push({ t: 'Stay a while', f: () => wordsRule(0) });
        qa('Him, at the end of the walkway.', o);
      }
    );
  }
  // EXPLORE TOWN: the fight's own rule played in words. A wrong choice is a kind miss and you choose again; nothing
  // fights, nothing is lost.
  /* STAND-IN */
  function wordsRule(step) {
    if (step === 0) {
      const k = any(OFFERS);
      return sa(['It flickers, and holds something out. ' + SHORT[k]], () =>
        qa('An offer.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Wish him well', f: () => sa([TX.wish[k]], () => wordsRule(1)) },
            { t: 'Look up', f: () => sa([TX.lookOnOffer + ' It waits.'], () => wordsRule(0)) },
          ]),
        ])
      );
    }
    if (step === 1) {
      const k = any(LAKE);
      return sa(['Then something real, out on the lake. ' + SHORT[k]], () =>
        qa('The lake.', [
          { t: 'Leave it', f: () => back() },
          ...shuffle([
            { t: 'Look up', f: () => sa([TX.look[k]], () => words(0)) },
            { t: 'Wish him well', f: () => sa([TX.wishOnLake + ' It waits.'], () => wordsRule(1)) },
          ]),
        ])
      );
    }
  }
  /* STAND-IN */
  function words(step) {
    // the hope, then the shame, then the second hope, then the second shame; then both, out loud
    const seq = ['hope', 'hurt', 'hope', 'hurt'];
    if (step >= seq.length) return integrate();
    const kd = seq[step],
      line = kd === 'hope' ? HOPES[step >> 1] : HURTS[step >> 1];
    return sa([step === 0 ? 'Then the pane has nothing left to show but him.' : kd === 'hope' ? 'He looks out at the ice.' : 'He won’t look at you.', [P.fm.name, line]], () =>
      qa(kd === 'hope' ? 'What he hopes.' : 'What he’s ashamed to want.', [
        { t: 'Leave it', f: () => back() },
        ...shuffle([
          { t: 'Wish him well', f: () => (kd === 'hope' ? sa([TX.himWish], () => words(step + 1)) : sa([TX.wishOnHurt + ' It waits.'], () => words(step))) },
          { t: 'Own it', f: () => (kd === 'hurt' ? sa([TX.himOwn], () => words(step + 1)) : sa([TX.ownOnHope + ' It waits.'], () => words(step))) },
          { t: 'Look up', f: () => sa([TX.lookM2 + ' It waits.'], () => words(step)) },
        ]),
      ])
    );
  }
  /* STAND-IN */
  function afterPane() {
    const s = S();
    const L = [s.solved ? 'The end of the walkway. Snow on the planks, and the ice going blue past them. Nothing standing on it.' : 'The end of the walkway, and the ice past it.'];
    if (!s.solved) return sa(L);
    sa(L, () =>
      qa('The end of the walkway.', [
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
        ? [NAME + '. ' + (moonUp() ? 'The moon over the trees, and the ice gone blue under it.' : dusk() || hr() >= 17 ? 'The ice going blue in the last of the light.' : dark() ? 'The ice dark before morning, and stars over the walkway.' : 'Snow on the ice, and the walkway, and nobody out at the end of it.'), dark() || dusk() ? 'Across the road, every window is lit its own colour. You can go home too.' : 'Across the road, chimney smoke goes straight up from every house. You can go home too.']
        : how === 'lost'
          ? ['You’re standing on the walkway where you were. Somebody has pushed a thermos lid of cocoa into your mittens. It’s still warm. Nothing is lost.', 'He’s still at the end of the walkway. It can wait.']
          : ['You step back along the walkway. The pane doesn’t follow. It doesn’t have to.', 'Out on the lake the ice booms once, long and low, and settles.'];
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
  const FOE = 'r23a_pane';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r23a;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  // ordinary offers (the right act is to wish him well and not look), and things that are really at the lake (look up)
  /* STAND-IN */
  const OFFERS = ['pic', 'seen', 'dots'];
  const LAKE = ['boom', 'dog', 'star', 'smoke'];
  const CAPS = { pic: 'A NEW PICTURE', seen: 'LAST SEEN', dots: 'THE DOTS', boom: 'THE ICE', dog: 'THE SHORE', star: 'THE BOY ON THE SHORE', smoke: 'ACROSS THE ROAD' };
  /* STAND-IN */
  const HOPES = ['“I hope he’s warm down there. I hope there’s somebody to shovel for him.”', '“I hope he got the good spot. Wherever he fishes now.”'];
  const HURTS = [
    '“And some mean little part of me hopes he misses it. Misses me. Hopes the new spot’s no good.”',
    '“He was right about me, you know. Twenty-six winters, I picked the spot. Every time. He said so in front of the guys, and I couldn’t stand him being right.”',
  ];
  /* STAND-IN */
  const TX = {
    rule1: 'Read the moment. AN OFFER TO LOOK HIM UP: WISH HIM WELL. SOMETHING REAL AT THE LAKE: LOOK UP. Refreshing only feeds it.',
    rule2: 'It has only him left. WHAT HE HOPES: WISH HIM WELL. WHAT HE’S ASHAMED TO WANT: OWN IT. Striking it only drives it under.',
    line1: 'AN OFFER: WISH HIM WELL · THE LAKE: LOOK UP',
    line2: 'HIS HOPE: WISH HIM WELL · HIS SHAME: OWN IT',
    to2: ['The pane runs out of pictures. There is nothing on it now but his own face, lit blue, looking back.', 'It has only him left: what he hopes, and what he’s ashamed to want.'],
    loud: {
      offer: ['One look. He’d never know.', 'Just see if he’s all right!', 'Refresh! Maybe there’s something new!'],
      lake: ['Don’t look at that. Look at me!', 'It’s only a lake. He’s right HERE.', 'Nothing’s happening out there. Refresh!'],
      hope: ['If you really hoped, you’d check!', 'Look him up! Make sure!'],
      hurt: ['Hide that! Nobody wants to see that part!', 'Beat it down! You’re better than that!'],
    },
    wish: {
      pic: 'You don’t look at it. You say, out loud, “Hope it’s a good tree.” You mean it.',
      seen: 'Four minutes ago, his thumb was on a phone. That’s all it says. It says nothing about how a man is, or his knees. You hope they’re good, and leave it there.',
      dots: 'You don’t wait for the dots. “Merry Christmas, whoever’s typing.”',
    },
    look: {
      boom: 'You listen to the whole of it. Out on the lake the ice booms, long and low, and settles.',
      dog: 'You watch the dog shake the snow off, nose to tail. It is the best thing that has happened all day, for the dog.',
      star: 'You look where the boy is looking. Nothing yet. The sky is very big.',
      smoke: 'Across the road the chimney smoke goes straight up. No wind at all. You watch it go.',
    },
    lookOnOffer: 'You look up, right at the pane. It is the brightest thing here.',
    wishOnLake: 'You wish the lake well. The lake doesn’t need it. While you were saying it, you missed it.',
    ownM1: 'There’s nothing of yours to own in that. Not yet.',
    refresh: ['You refresh it. Nothing new. You refresh it again. The pane gets brighter.', 'You pull it down to refresh. The little wheel turns. Your hands get colder.'],
    strike: ['You hit the pane. It lights up brighter. Being angry at it is still looking at it.', 'You strike it. It flickers and comes back, a little bigger.'],
    strikeHurt: 'You try to knock the mean part out of him. It goes under, like a fish under the ice, and comes back brighter.',
    wishOnHurt: 'You wish it away. It doesn’t go. It only stops being said.',
    ownOnHope: 'There’s nothing to be ashamed of in that one. He looks at you, puzzled.',
    lookM2: 'You look at the sky instead of at him. He’s still standing there.',
    himWish: 'You don’t say anything clever. You say, “I hope so too.”',
    himOwn: 'You don’t pretend he didn’t say it. You say, “That’s true too.”',
    grow: 'Nothing was meant this turn. The pane gets a little brighter.',
  };
  /* STAND-IN */
  const SHORT = {
    pic: 'A NEW PICTURE. “He posted one an hour ago. You could see his tree.”',
    seen: 'LAST SEEN 4 MIN AGO. “He’s right there. Right now.”',
    dots: 'THE DOTS. Somebody’s typing. It isn’t him. It could be.',
    ok: 'JUST SEE IF HE’S ALL RIGHT. A blurred kitchen, a tree, a time.',
    need: 'HE MIGHT NEED YOU. A phone ringing in a room you can’t see.',
    never: 'YOU’LL NEVER KNOW. A dot that says LAST SEEN, then nothing.',
    boom: 'THE ICE. Somewhere out on the lake, a long, low boom.',
    dog: 'THE SHORE. A dog shaking the snow off itself, delighted.',
    star: 'THE BOY ON THE SHORE, head back, looking for the first star.',
    smoke: 'ACROSS THE ROAD. Chimney smoke going straight up.',
    hope: 'HIM. What he hopes. He’s looking out at the ice.',
    hurt: 'HIM. What he’s ashamed to want. He won’t look at you.',
  };
  /* STAND-IN */
  const PLAIN = { hope: 'He’s looking out at the ice, saying what he hopes.', hurt: 'He won’t look at you. It’s the part he’s ashamed of.' };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r23a_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r23a_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back along the walkway.' };
  SKILLS.r23a_strike = { name: 'STRIKE', tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, anim: 'attack', fx: ['dmg'], desc: '' };
  for (const n of ['WISH HIM WELL', 'LOOK UP', 'OWN IT', 'REFRESH']) mkSkill(n);
  /* STAND-IN */
  FOES[FOE] = {
    name: 'LAST SEEN',
    arch: 'THE WINDOW',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r23a',
    kind: 'mind',
    m: { hp: 1.15, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r23a_p1', 'r23a_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['LAST SEEN stands up on the ice, as tall as a door, humming. Three little dots go and go.'],
    rule: { tell: TX.rule1 },
    named: 'A pane of blue light standing on the ice. It hums the way a phone hums on a table.',
    listen: 'Under the hum, very faint: a refresh, and a refresh, and a refresh.',
    freed: 'The pane lets go of him.',
    r23a: 1,
  };
  Object.assign(FSKILLS, {
    r23a_p1: { name: 'ONE LOOK', line: 'It shows you a picture you can almost make out. You lean closer. It hurts to lean.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r23a_p2: { name: 'STILL THERE?', line: 'Every lit window across the road goes the same blue at once, all of them asking.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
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
      { foes: [FOE], bg: 'r23a', boss: 1, noEscape: 1, r23a: 1 },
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
    BT.r23 = { m: 1, net: 1, hope: 0, hurt: 0, last: '', pic: null, kind: 0 };
    newPic();
  }
  const R3 = () => BT.r23;
  // what this save really found (the sim passes its own); a fable counts at half
  function knows(k) {
    const got = RUN.sim ? RUN.simFound || {} : S().found;
    if (got[HELD[k].truth.key]) return 'truth';
    return !RUN.sim && S().undone[k] === 'fable' ? 'fable' : null;
  }
  function newPic() {
    const r = R3();
    let k;
    if (r.m === 1) {
      do k = Math.random() < 0.5 ? (Math.random() < 0.5 ? any(OFFERS) : any(HELD_IDS)) : any(LAKE);
      while (k === r.last);
    } else {
      // what he hopes or what he's ashamed to want; the one still owed comes more often, so it has to be read
      const needHope = r.hope < HOPES.length,
        needHurt = r.hurt < HURTS.length;
      const pHurt = needHurt && !needHope ? 0.75 : needHope && !needHurt ? 0.25 : 0.5;
      k = Math.random() < pHurt ? 'hurt' : 'hope';
      if (k === r.last && Math.random() < 0.4) k = k === 'hope' ? 'hurt' : 'hope';
    }
    r.last = k;
    r.pic = k;
  }
  const kindOf = k => (OFFERS.includes(k) || HELD_IDS.includes(k) ? 'offer' : LAKE.includes(k) ? 'lake' : k);
  function board() {
    const r = R3(),
      k = r.pic,
      kd = kindOf(k);
    const cap = HELD[k] ? 'HELD · ' + HELD[k].cap : kd === 'hope' ? 'WHAT HE HOPES' : kd === 'hurt' ? 'WHAT HE’S ASHAMED TO WANT' : CAPS[k];
    const plain = HELD[k] ? SHORT[k].replace(/^[^.]*\. /, '') : kd === 'hope' || kd === 'hurt' ? PLAIN[kd] : SHORT[k].replace(/^[A-Z ’]+(\. |, )/, '');
    return { m: r.m, k, kd, cap, plain, loud: any(TX.loud[kd]) };
  }
  const wantOf = b => (b.kd === 'offer' || b.kd === 'hope' ? 'wish' : b.kd === 'lake' ? 'look' : 'own');
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        BT.menu.list = [{ t: 'LEAVE', sk: 'r23a_leave', r23: 'leave' }].concat(
          shuffle([
            { t: 'WISH HIM WELL', sk: SK['WISH HIM WELL'], r23: 'wish' },
            { t: 'LOOK UP', sk: SK['LOOK UP'], r23: 'look' },
            { t: 'OWN IT', sk: SK['OWN IT'], r23: 'own' },
            { t: 'REFRESH', sk: SK.REFRESH, r23: 'refresh' },
            { t: 'STRIKE', sk: 'r23a_strike', r23: 'strike' },
          ])
        );
        // never on LEAVE: the cursor always opens on LOOK UP, whatever the moment, so its place gives nothing away (right
        // for the lake, wrong for an offer, and in the last movement only a way of looking away from him)
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r23 === 'look'));
        BT.menu.r23 = B0;
        BT.menu.r23t = 0;
        BT.menu.r23open = frame;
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
      if (m.sk === SKILLS.r23a_leave) {
        BT.r23leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r23 = { kind: e.r23, b: m.r23 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r23open != null && frame - m.r23open < 6 && pressed.a) return;
    return next();
  });
  // in this fight every pop is a word, never a number (the player's hurts and warmings too)
  extend('pop', function (next, u, text, col, big) {
    try {
      if (inMine() && /^[+-]?\d+$/.test(String(text))) text = u && u.side === 'p' ? (col === '#7ae87a' ? 'WARMER' : 'COLD') : 'CHECKED';
    } catch (e) {}
    return next(u, text, col, big);
  });
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'MEANT', '#fff8d0', true); // words, never a number
    u.flash = 8;
    u.shake = 10;
    return n;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r23grow = (u.r23grow || 0) + 1;
    pop(u, 'CHECKED', '#9ad0ff');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R3(),
      tag = a.r23 || {},
      b = tag.b || board(),
      P_ = unit();
    if (!P_) return next(a);
    const before = P_.hp,
      m1 = r.m,
      beats0 = r.hope + r.hurt;
    const duo = livingParty().length >= 2;
    const piece = b.m === 1 ? P_.st.hpMax / 6 : (P_.st.hpMax * 0.3) / 4.2;
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), P_, '#e8a040');
    const kind = tag.kind,
      want = wantOf(b);
    let line = '';
    if (kind === 'refresh') {
      hurtMe(0.12);
      feed(P_, piece * 0.8);
      r.net = (r.net | 0) - 1;
      line = any(TX.refresh);
    } else if (kind === 'strike') {
      hurtMe(0.12);
      feed(P_, piece * (b.kd === 'hurt' ? 1.1 : 0.7));
      r.net = (r.net | 0) - 1;
      line = b.kd === 'hurt' ? TX.strikeHurt : any(TX.strike);
    } else if (kind === want) {
      if (HELD[b.k]) {
        const kn = knows(b.k);
        if (kn === 'truth') {
          dent(P_, piece * 1.3);
          quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
          line = truthOk(b.k)[0];
          r.net = (r.net | 0) + 1;
        } else if (kn === 'fable') {
          dent(P_, piece * 0.75); // a lesser fiction: half as far
          line = 'You tell it the one about the girl and the matches, and the warm room through the wall. It goes a little dim.';
          r.net = (r.net | 0) + 1;
        } else {
          // you never found what answers this one: it says where, and the turn ends kindly (nothing hurts, nothing grows)
          line = 'You don’t have an answer for that one yet. ' + HELD[b.k].where + ' It’ll keep.';
          r.kind = 1;
        }
      } else if (b.kd === 'offer') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.wish[b.k];
        r.net = (r.net | 0) + 1;
      } else if (b.kd === 'lake') {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.1));
        line = TX.look[b.k];
        r.net = (r.net | 0) + 1;
      } else {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        if (b.kd === 'hope') line = TX.himWish + ' ' + HOPES[Math.min(r.hope++, HOPES.length - 1)];
        else line = TX.himOwn + ' ' + HURTS[Math.min(r.hurt++, HURTS.length - 1)];
        r.net = (r.net | 0) + 1;
      }
    } else if (b.m === 1) {
      // the first movement's wrong answers: looking up at an offer is looking at the pane; wishing at the lake misses it
      if (kind === 'look' || kind === 'wish') {
        hurtMe(0.16);
        feed(P_, piece * (duo ? 1.3 : 1.0));
        r.net = (r.net | 0) - 1;
        line = kind === 'look' ? TX.lookOnOffer : TX.wishOnLake;
      } else {
        hurtMe(0.1);
        line = TX.ownM1;
      }
    } else {
      // the last movement's wrong answers: looking away, wishing the shame away, or being ashamed of a plain hope
      hurtMe(0.16);
      feed(P_, piece * (duo ? 1.3 : 1.0));
      r.net = (r.net | 0) - 1;
      line = kind === 'look' ? TX.lookM2 : kind === 'wish' ? TX.wishOnHurt : TX.ownOnHope;
    }
    if (line) bmsg(line);
    progress();
    if (r.m === m1 && !r.done) newPic();
    const moved = P_.hp < before || r.m !== m1 || r.hope + r.hurt > beats0 || r.kind;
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
    if (r.m === 2 && r.hope >= HOPES.length && r.hurt >= HURTS.length) {
      r.done = 1;
      P_.hp = 1;
      P_.understood = 1;
      freeFoe(P_);
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The pane lets go of him.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said both halves
  }
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r23a) return next(u);
    const r = R3();
    if (r.done) return null;
    u.turn++;
    if (r.kind) {
      // a kind turn: you were told where to look; the pane waits too
      r.kind = 0;
      r.net = 0;
      return null;
    }
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r23grow = (u.r23grow || 0) + 1;
    }
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r23grow || 0);
    const sid = u.turn % 3 === 0 ? 'r23a_p2' : 'r23a_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r23abrk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r23a && B.phase === 'r23abrk') {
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
    if (B && B.F && B.F.r23a && B.r23leave) return leaveFight();
    if (B && B.F && B.F.r23a && B.menu) B.menu.r23t = (B.menu.r23t || 0) + 1;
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
  const SLIP = 'Frozen into the ice just past the end of the walkway, a little white card, the kind that comes with flowers. Printed on it: SEEN. Under it, in pencil, in a tall slanting hand: “Fine. Let him mean it. Somebody always checks.”';
  const SLIP_L = ['Frozen into the ice just past the end of the walkway, a little white card, the kind that comes with flowers. Printed on it: SEEN.', 'Under it, in pencil, in a tall slanting hand: “Fine. Let him mean it. Somebody always checks.”'];
  /* STAND-IN */
  function endingLines() {
    const s = S(),
      E = [
        'He laughs, once, through his nose.',
        '“Both,” he says. “All right. Both. The mean part can come along. It just doesn’t get to drive.”',
        'He looks at the pane. It is the size of a door, and then of a window, and then it is a phone, lit, in his mitten.',
        'On it, the clock says the time, and nothing else.',
        'He holds the button down till it goes dark, puts it in his chest pocket, and buttons the pocket.',
        'Then he takes his cap off, there at the end of the walkway, and says it to the lake: “Merry Christmas. I hope your knees are good. I hope you got the good spot.”',
        'He puts the cap back on. “That’s all,” he says. “That’s all I do.”',
      ];
    if (s.found.sky) E.push(moonUp() ? 'Behind you both, the moon has cleared the trees.' : 'Behind you both, the sky over the road has gone the deep blue that comes right before stars.');
    if (here('by')) E.push('On the shore the boy yells, “THERE! THERE’S ONE!” and his grandpa says, “Then it’s supper.”');
    E.push(
      'He walks back along the walkway, past you, and stops. “I’m due across the road. My neighbour’s ninety. She sets an extra plate, the Polish way. Says it’s for whoever.”',
      '“Took me eleven years to work out the whoever was me.”',
      'The end of the walkway is only the end of the walkway. The ice is only ice, going blue.'
    );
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
      qa('The end of the walkway.', [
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
    ORG = ['#a84a10', '#e8701a', '#ffa040'], // blaze orange
    COAT = ['#5a4026', '#7a5a36', '#a07a4e'], // a canvas chore coat
    WARM = ['#b86a3a', '#e8a860', '#fff0a0'],
    LAMP = ['#c09a30', '#f0d060', '#fff4b0'],
    MOON = ['#c8bc98', '#ece2c0', '#fbf6e4'];
  // the pane: a phone screen grown as tall as a door, standing on the ice (60 x 76, shown at 2x). ph moves the dots.
  function paintPane(ph, dim) {
    return paint(60, 76, ({ fill, put }) => {
      const B = dim ? ['#5a6a80', '#8a9ab0', '#c0ccd8'] : BLU,
        Wm = dim ? ['#7a6a5a', '#a89a88', '#d8ccb8'] : WARM;
      // the glow on the ice under it, stepped
      for (const [dx, w] of [
        [-20, 40],
        [-16, 32],
        [-10, 20],
      ])
        fill(30 + dx, 70 + (40 - w) / 8, w, 1, B[2]);
      fill(14, 72, 32, 2, B[1]);
      // the frame (dark, flat) and the screen inside it, in three bands
      fill(12, 4, 36, 68, '#283040');
      fill(13, 3, 34, 1, '#283040');
      fill(13, 72, 34, 1, '#283040');
      fill(14, 7, 32, 20, B[2]);
      fill(14, 27, 32, 22, B[1]);
      fill(14, 49, 32, 20, B[0]);
      // the status line: a little clock and bars
      fill(16, 8, 5, 1, '#1e2a40');
      fill(39, 8, 1, 1, '#1e2a40');
      fill(41, 7, 1, 2, '#1e2a40');
      fill(43, 6, 1, 3, '#1e2a40');
      // the picture: a blurred kitchen with a tree in the window, warm, never quite in focus
      fill(17, 12, 26, 22, Wm[1]);
      for (let y = 12; y < 34; y += 2) for (let x = 17 + ((y >> 1) % 2); x < 43; x += 2) put(x, y, Wm[0]);
      fill(20, 15, 9, 8, Wm[2]); // a window, lit
      fill(24, 15, 1, 8, Wm[0]);
      fill(20, 19, 9, 1, Wm[0]);
      for (let i = 0; i < 5; i++) fill(34 - i, 18 + i * 3, 3 + i * 2, 3, dim ? '#6a7a6a' : '#3a7a4a'); // the tree, blurred
      put(35, 21, Wm[2]);
      put(33, 25, Wm[2]);
      put(37, 28, Wm[2]);
      // LAST SEEN, as two grey lines under the picture
      fill(17, 37, 20, 2, '#e8f2ff');
      fill(17, 41, 13, 2, dim ? '#a0aab8' : '#d0e4f8');
      // the typing bubble and its three dots, one brighter at a time
      fill(17, 56, 20, 9, '#e8f2ff');
      fill(16, 57, 1, 7, '#e8f2ff');
      fill(37, 57, 1, 7, '#e8f2ff');
      fill(15, 64, 3, 2, '#e8f2ff');
      for (let i = 0; i < 3; i++) fill(20 + i * 6, 59, 3, 3, i === ph % 3 && !dim ? '#283040' : '#8a9ab0');
    });
  }
  // him, 26 x 42: about seventy, a canvas chore coat, a blaze-orange knit cap, glasses. 'phone': head bent over the
  // light in his mitten, blue on his face. 'up': head up, hands in his pockets.
  function paintMan(pose) {
    return paint(26, 42, ({ fill, put }) => {
      fill(8, 33, 4, 7, '#2e3a52');
      fill(14, 33, 4, 7, '#2e3a52');
      fill(7, 39, 6, 2, '#2a1e16');
      fill(13, 39, 6, 2, '#2a1e16');
      fill(6, 15, 14, 19, COAT[1]);
      fill(6, 15, 2, 19, COAT[2]);
      fill(18, 15, 2, 19, COAT[0]);
      fill(12, 16, 1, 17, COAT[0]);
      fill(7, 15, 12, 2, '#6a4a2e'); // the corduroy collar
      fill(15, 20, 3, 3, COAT[0]); // the chest pocket
      const down = pose === 'phone',
        hy = down ? 6 : 4;
      const sk = down ? ['#8a90a8', '#b8c4dc', '#d8e4f4'] : SKIN;
      fill(8, hy, 10, 9, sk[1]);
      fill(8, hy + 7, 10, 2, sk[0]);
      if (pose === 'bare') {
        fill(8, hy - 2, 10, 3, '#c8c8c8'); // cap in his hand, grey hair thin on top
        fill(9, hy - 3, 8, 1, '#dcdcdc');
        fill(20, 22, 5, 4, ORG[1]);
        fill(20, 22, 5, 1, ORG[2]);
      } else {
        fill(7, hy - 3, 12, 4, ORG[1]); // the cap
        fill(7, hy - 3, 12, 1, ORG[2]);
        fill(7, hy, 12, 1, ORG[0]);
        fill(12, hy - 5, 3, 2, ORG[1]);
      }
      fill(7, hy + 1, 1, 3, '#c8c8c8'); // grey at the temples
      fill(18, hy + 1, 1, 3, '#c8c8c8');
      // glasses: a thin ink line across, two lenses
      fill(9, hy + 3, 8, 1, K);
      put(10, hy + 4, K);
      put(15, hy + 4, K);
      if (down) {
        fill(11, hy + 7, 4, 1, '#7a6a7a');
        // the light in his mitten at his chest, and his two mittens round it
        fill(10, 23, 6, 4, '#283040');
        fill(11, 24, 4, 2, BLU[2]);
        fill(8, 24, 3, 3, '#3a3a44');
        fill(15, 24, 3, 3, '#3a3a44');
      } else {
        fill(11, hy + 7, 4, 1, '#9a5a4a');
        fill(4, 17, 3, 11, COAT[1]);
        fill(19, 17, 3, 11, COAT[1]);
      }
    });
  }
  // the moon, nearly full, 22 x 22: flat rings and a few grey seas
  function paintMoon() {
    return paint(22, 22, ({ fill, put }) => {
      for (let y = -10; y <= 10; y++) {
        const hw = Math.round(Math.sqrt(100 - y * y));
        fill(11 - hw, 11 + y, hw * 2, 1, MOON[2]);
      }
      for (let y = -10; y <= 10; y++) put(11 - Math.round(Math.sqrt(100 - y * y)), 11 + y, MOON[1]); // a sliver of dark at one edge: a day past full
      fill(6, 7, 4, 3, MOON[0]);
      fill(12, 12, 5, 3, MOON[0]);
      fill(9, 14, 2, 2, MOON[0]);
      fill(13, 5, 2, 2, MOON[1]);
    });
  }
  const ART = { pane: [], dim: [] };
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    for (let ph = 0; ph < 3; ph++) {
      ART.pane.push(reg(ph === 0 ? FOE : null, paintPane(ph, 0)));
      ART.dim.push(reg(null, paintPane(ph, 1)));
    }
    ART.man = reg(null, paintMan('phone'));
    ART.manUp = reg(null, paintMan('up'));
    ART.manBare = reg(null, paintMan('bare'));
    ART.moon = reg(null, paintMoon());
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };
  const skyCols = () =>
    dark() ? ['#141c3a', '#1e2a50', '#2a3a68'] : dusk() ? ['#3a4a80', '#a06a8a', '#f0a070'] : ['#8ea6c6', '#a8bcd6', '#c4d2e4'];

  // the backdrop: from the walkway, looking west over the frozen lake to the far shore (flat bands, inked shore)
  function paintLake(c, w, h, hz) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    const sky = skyCols(),
      night = dark();
    sky.forEach((col, i) => r(0, Math.round((hz * i) / 3), w, Math.ceil(hz / 3) + 1, col));
    if (dusk()) r(0, hz - 6, w, 6, '#f8c890'); // the last of the sun, down behind the far shore
    if (night)
      for (let i = 0; i < 16; i++) {
        const hh = hash(i, 2412) >>> 0;
        r(hh % w, (hh >>> 8) % Math.max(1, hz - 30), 1, 1, i % 4 ? '#c8d0f0' : '#ffffff');
      }
    // the far shore: a stepped line of spruce, inked, and a few roofs with their windows lit when it's dark
    for (let x = 0; x < w; x += 7) {
      const th = 10 + ((hash(x, 9) >>> 0) % 12);
      for (let j = 0; j < th; j += 2) {
        const ww = Math.max(1, Math.round((j / th) * 6));
        r(x + 3 - ww, hz - th + j, ww * 2 + 1, 2, night ? '#0e1820' : '#1e3a2e');
      }
    }
    for (let x = 30; x < w; x += 90 + ((hash(x, 4) >>> 0) % 40)) {
      r(x - 1, hz - 15, 26, 15, K);
      r(x, hz - 14, 24, 14, night ? '#2a2a3a' : '#6a5a54');
      r(x, hz - 14, 24, 2, SNO[2]);
      r(x + 4, hz - 9, 4, 4, night || dusk() ? LAMP[1] : '#3a4458');
      r(x + 15, hz - 9, 4, 4, night || dusk() ? (hash(x, 2) & 1 ? LAMP[1] : '#e88a5a') : '#3a4458');
    }
    r(0, hz, w, 1, K);
    // the ice: snow over it in flat bands, darker toward the shore where it's been blown clear
    const ice = night ? ['#4a5a7a', '#5e6e90', '#7484a8'] : dusk() ? ['#9aa0bc', '#b8bad0', '#d8d4e2'] : [SNO[0], SNO[1], SNO[2]];
    r(0, hz + 1, w, h - hz, ice[1]);
    for (let i = 0; i < 9; i++) {
      const hh = hash(i, 77) >>> 0,
        y = hz + 6 + ((hh >>> 4) % Math.max(1, h - hz - 10));
      r(hh % w, y, 20 + (hh % 40), 1, i % 2 ? ice[0] : ice[2]);
    }
    // the walkway: planks coming in from the lower right, ending out on the ice
    const y0 = h - 2,
      y1 = hz + Math.round((h - hz) * 0.42);
    for (let y = y1; y < y0; y++) {
      const f = (y - y1) / (y0 - y1);
      const xl = Math.round(w * 0.5 + f * w * 0.28),
        xr = Math.round(w * 0.6 + f * w * 0.42);
      r(xl - 1, y, 1, 1, K);
      r(xr, y, 1, 1, K);
      r(xl, y, xr - xl, 1, (y - y1) % Math.max(2, Math.round(3 + f * 6)) === 0 ? '#5e4430' : '#8a6a4a');
    }
    r(Math.round(w * 0.5), y1, Math.round(w * 0.1), 1, K);
  }
  // the other way: from the walkway, looking east over the road at the houses, the trees and the sky (and the moon)
  function paintEast(c, w, h, hz) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    const night = dark(),
      sky = night ? ['#141c3a', '#1e2a50', '#2a3a68'] : dusk() ? ['#2a3a70', '#3e5088', '#6a6aa0'] : ['#8ea6c6', '#a8bcd6', '#c4d2e4'];
    sky.forEach((col, i) => r(0, Math.round((hz * i) / 3), w, Math.ceil(hz / 3) + 1, col));
    if (dusk() && !moonUp()) r(Math.round(w * 0.6), hz - 14, 80, 14, '#8a7aa8'); // lightening where the moon will rise
    if (night)
      for (let i = 0; i < 24; i++) {
        const hh = hash(i, 1224) >>> 0;
        r(hh % w, (hh >>> 8) % Math.max(1, hz - 40), 1, 1, i % 3 ? '#c8d0f0' : '#ffffff');
      }
    // bare hardwoods and spruce over the roofs
    for (let x = 0; x < w; x += 6) {
      const th = 18 + ((hash(x, 21) >>> 0) % 16);
      r(x + 2, hz - th, 2, th, night ? '#101820' : '#2a2a2a');
      if (hash(x, 5) % 3 === 0) for (let j = 0; j < th; j += 3) r(x + 3 - Math.round((j / th) * 5), hz - th + j, Math.round((j / th) * 10) + 1, 2, night ? '#0e1820' : '#1e3a2e');
    }
    // the houses across the road: roofs under snow, windows lit, chimney smoke going straight up
    for (let x = 8; x < w; x += 70 + ((hash(x, 8) >>> 0) % 24)) {
      const hh = 26 + ((hash(x, 6) >>> 0) % 8);
      r(x - 1, hz - hh - 1, 50, hh + 1, K);
      r(x, hz - hh, 48, hh, night ? '#2a2638' : '#8a7a70');
      r(x, hz - hh, 48, 4, SNO[2]);
      r(x + 34, hz - hh - 10, 6, 10, '#5a4a44');
      for (let j = 0; j < 4; j++) r(x + 35, hz - hh - 16 - j * 7, 4, 5, night ? '#5a5a70' : '#d8dce4');
      r(x + 8, hz - hh + 10, 7, 7, night || dusk() ? LAMP[1] : '#4a5468');
      r(x + 28, hz - hh + 10, 7, 7, night || dusk() ? (hash(x, 3) & 1 ? '#e88a5a' : LAMP[1]) : '#4a5468');
    }
    r(0, hz, w, h - hz, night ? '#5e6e90' : SNO[1]);
    r(0, hz + 10, w, 10, '#4a4a52'); // the road
    r(0, hz + 14, w, 1, '#d8c060');
    // the walkway's end of the planks under your boots
    for (let y = h - 30; y < h; y++) r(Math.round(w * 0.3), y, Math.round(w * 0.4), 1, (y - h) % 5 === 0 ? '#5e4430' : '#8a6a4a');
  }
  const BG = {};
  function bgCanvas(kind, w, h, hz) {
    const key = kind + w + 'x' + h + (dark() ? 'n' : dusk() ? 'k' : 'd') + (moonUp() ? 'm' : '');
    if (!BG[key]) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      (kind === 'east' ? paintEast : paintLake)(c, w, h, hz);
      BG[key] = c;
    }
    return BG[key];
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r23a') return next(kind);
    ctx.drawImage(bgCanvas('fight', SW, FH, 92), 0, 0);
  });

  // ---------- the battlefield: the pane, him beside it, what it holds out, the plain lake under the noise ----------
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE) {
        const im = ART.pane[(BT.t >> 4) % 3];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r23a) return r;
    return [300, 156];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r23 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  const lastBoard = () => (BT && BT.menu && BT.menu.r23) || null;
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r23,
      k = r.m + '|' + r.pic + '|' + r.hope + '|' + r.hurt;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // what the pane holds out, drawn small in its own little screen: a picture, a phone ringing, a dot; or the real lake
  function thumb(x, y, w, h, k) {
    const kd = kindOf(k);
    R(x - 1, y - 1, w + 2, h + 2, K);
    if (kd === 'offer') {
      R(x, y, w, h, '#283040');
      R(x + 2, y + 2, w - 4, h - 4, BLU[2]);
      const tx = x + 4,
        ty = y + 4,
        tw = w - 8,
        th = h - 8;
      if (k === 'need') {
        R(tx + tw / 2 - 5, ty + th / 2 - 4, 10, 8, '#283040'); // a phone, ringing
        R(tx + tw / 2 - 4, ty + th / 2 - 3, 8, 6, (frame >> 3) % 2 ? '#ffffff' : BLU[1]);
        R(tx + tw / 2 - 10, ty + th / 2 - 2, 3, 1, '#283040');
        R(tx + tw / 2 + 8, ty + th / 2 - 2, 3, 1, '#283040');
      } else if (k === 'never' || k === 'seen') {
        R(tx + 2, ty + th / 2 - 1, 4, 4, k === 'seen' ? '#3ac060' : (frame >> 4) % 2 ? '#8a9ab0' : '#3ac060'); // the dot
        R(tx + 9, ty + th / 2, tw - 14, 2, '#283040');
      } else if (k === 'dots') {
        for (let i = 0; i < 3; i++) R(tx + 6 + i * 8, ty + th / 2 - 2, 4, 4, i === (frame >> 4) % 3 ? '#283040' : '#8a9ab0');
      } else {
        R(tx, ty, tw, th, WARM[1]); // a picture, warm and blurred: a kitchen, a tree
        R(tx + 3, ty + 3, 8, 7, WARM[2]);
        for (let i = 0; i < 4; i++) R(tx + tw - 12 + 2 - i, ty + 3 + i * 4, 4 + i * 2, 4, '#3a7a4a');
      }
      return;
    }
    // the real lake, in a plain frame
    R(x, y, w, h, '#2a2030');
    const tx = x + 2,
      ty = y + 2,
      tw = w - 4,
      th = h - 4,
      hz = ty + Math.round(th * 0.5);
    const sky = skyCols();
    R(tx, ty, tw, hz - ty, sky[1]);
    R(tx, hz, tw, ty + th - hz, SNO[1]);
    R(tx, hz - 3, tw, 3, '#1e3a2e');
    if (k === 'boom') for (let i = 0; i < 6; i++) R(tx + 4 + i * 6, hz + 6 + (i % 2) * 2, 6, 1, '#5a6a80'); // a crack line across the ice
    if (k === 'dog') {
      R(tx + tw / 2 - 6, hz + 6, 12, 6, '#6a4a2a');
      R(tx + tw / 2 + 4, hz + 3, 5, 5, '#6a4a2a');
      R(tx + tw / 2 - 9, hz + 4, 2, 2, '#ffffff');
      R(tx + tw / 2 + 11, hz + 5, 2, 2, '#ffffff');
    }
    if (k === 'star') R(tx + tw / 2 - 1, ty + 4, 3, 3, (frame >> 4) % 2 ? '#ffffff' : '#d8e0ff');
    if (k === 'smoke') for (let j = 0; j < 4; j++) R(tx + tw / 2 - 1, hz - 6 - j * 4, 3, 3, '#d8dce4');
  }
  function drawBoard() {
    const r = BT.r23,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r23hit = []);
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
    // he stands beside it at the end of the walkway, bent over its light; in the last movement he looks up
    blit(r.m === 2 && r.hope + r.hurt > 0 ? ART.manUp : ART.man, fx - 110, 132 - 84);
    if (b && r.m === 1 && !BT.msg) thumb(Math.min(SW - 54, fx + 26), 18, 48, 34, b.k);
    if (b) hits.push({ x: fx - 60, y: 8, w: 150, h: 124, kind: wantOf(b) });
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    const t = m.r23t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, '#1e3a6a');
    R(bx + 1, by + bh - 2, bw - 2, 1, '#9ad0ff');
    txt('LAST SEEN', bx + 4, by + 3, '#9ad0ff', 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: b.kd === 'hurt' ? 'strike' : 'refresh' });
    const want = wantOf(b);
    const tall = typeof btTall === 'function' && btTall();
    const who = b.cap;
    const wc = b.kd === 'lake' ? '#f0d890' : b.kd === 'hurt' ? '#e8b0a0' : b.kd === 'hope' ? '#f0d890' : '#a8c8ff';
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
  // taps: the plain lake and what it holds pick what they ask for; the loud voice picks what it pushes
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r23 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r23hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r23 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: an offer up close, the sky behind you, the ending, the street ----------
  // where things stand in the scene: the walkway's far end on the ice, him on it, the pane past it
  function spots(hz) {
    const y1 = hz + Math.round((SH - hz) * 0.42);
    return { mx: Math.round(SW * 0.55) - 26, my: y1 + 6 - 84, px: Math.round(SW * 0.5) - 132, py: y1 - 142 };
  }
  function drawScene() {
    const hz = Math.round(SH * 0.5);
    if (RUN.st === 'sky') {
      ctx.drawImage(bgCanvas('east', SW, SH, hz), 0, 0);
      if (moonUp()) blit(ART.moon, Math.round(SW * 0.62), hz - 92 - Math.min(30, RUN.t >> 3));
      return;
    }
    ctx.drawImage(bgCanvas('scene', SW, SH, hz), 0, 0);
    const { mx, my, px, py } = spots(hz);
    if (RUN.st === 'look') {
      blit(ART.pane[(RUN.t >> 4) % 3], px, py);
      const k = RUN.flash === 'truth' ? null : RUN.pic;
      if (k && k !== 'him') {
        const tx = SW - 100;
        thumb(tx, 12, 92, 64, k);
        txt(HELD[k].cap, Math.max(4, SW - 4 - HELD[k].cap.length * 6), 80, '#ffffff', 'left', SMALL);
      }
      if (RUN.flash === 'truth') R(px + 34, py + 24, 52, 44, '#283040'); // the picture goes out
      blit(ART.man, mx, my);
    } else if (RUN.st === 'after') {
      const E = RUN.end || [],
        i = DLG && DLG.lines && DLG.lines[0] && /^He laughs/.test(DLG.lines[0][1]) ? DLG.i : 99;
      const at = re => E.findIndex(l => re.test(l));
      const shrink = at(/size of a door/),
        dark_ = at(/goes dark/),
        capOff = at(/cap off/),
        capOn = at(/cap back on/),
        walk = at(/walks back along/),
        star = at(/THERE’S ONE/);
      // the pane shrinks to a phone in his mitten, goes dark, and is put away; he takes his cap off; then he goes
      if (i < shrink) blit(ART.pane[(RUN.t >> 4) % 3], px, py);
      else if (i === shrink) {
        // a window's size, for a moment, before it is only the phone in his mitten
        const w = 40, h = 52, x = mx - 50, y = my + 10;
        R(x - 1, y - 1, w + 2, h + 2, K);
        R(x, y, w, h, '#283040');
        R(x + 3, y + 3, w - 6, h - 6, BLU[1]);
      }
      const pose = i >= capOff && i < capOn ? ART.manBare : i > dark_ && i < 99 ? ART.manUp : ART.man;
      if (i < walk || i === 99) blit(pose, mx, my);
      else if (i < walk + 2) blit(ART.manUp, mx + 60, my + 30);
      if (star >= 0 && i >= star && i < 99) {
        const sx = Math.round(SW * 0.2);
        R(sx, 14, 3, 3, '#ffffff');
        R(sx + 1, 12, 1, 7, '#e8f0ff');
        R(sx - 2, 15, 7, 1, '#e8f0ff');
      }
    } else {
      blit(ART.dim[0], px, py);
    }
  }
  function drawStreet() {
    const hz = Math.round(SH * 0.5);
    if (RUN.ending === 'won' && moonUp()) {
      ctx.drawImage(bgCanvas('east', SW, SH, hz), 0, 0);
      blit(ART.moon, Math.round(SW * 0.62), hz - 122);
      return;
    }
    ctx.drawImage(bgCanvas('scene', SW, SH, hz), 0, 0);
    const { px, py } = spots(hz);
    if (RUN.ending !== 'won') blit(ART.pane[(RUN.t >> 4) % 3], px, py);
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
      if (RUN.st === 'look' || RUN.st === 'sky') return back();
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
  // the pane on the ice past the end of the walkway, world size: a stepped glow on the ice and the screen standing up
  function drawWorldPane() {
    if (!paneOn()) return;
    const x = X(PANE[0]),
      y = X(PANE[1]),
      ph = (frame >> 4) % 3;
    // the pool of blue on the ice, stepped
    for (const [w, h, c] of [
      [76, 14, 'rgba(160,210,255,.28)'],
      [52, 10, 'rgba(190,224,255,.4)'],
    ])
      F(c, x - w / 2, y - h / 2, w, h);
    F(K, x - 21, y - 92, 42, 90);
    F('#283040', x - 20, y - 91, 40, 88);
    F(BLU[2], x - 17, y - 86, 34, 28);
    F(BLU[1], x - 17, y - 58, 34, 26);
    F(BLU[0], x - 17, y - 32, 34, 26);
    // the blurred picture: warm, a lit window, a tree
    F(WARM[1], x - 14, y - 82, 28, 24);
    for (let yy = 0; yy < 24; yy += 4) for (let xx = (yy >> 2) % 2 ? 2 : 0; xx < 28; xx += 4) F(WARM[0], x - 14 + xx, y - 82 + yy, 2, 2);
    F(WARM[2], x - 10, y - 78, 10, 8);
    for (let i = 0; i < 4; i++) F('#3a7a4a', x + 6 - i * 2, y - 78 + i * 5, 4 + i * 4, 4);
    // LAST SEEN lines and the dots
    F('#e8f2ff', x - 14, y - 52, 22, 3);
    F('#d0e4f8', x - 14, y - 46, 14, 3);
    F('#e8f2ff', x - 14, y - 26, 24, 12);
    for (let i = 0; i < 3; i++) F(i === ph ? '#283040' : '#8a9ab0', x - 10 + i * 7, y - 22, 4, 4);
    // a made-up answer: one more little window lights up out on the ice (at most three)
    const s = S();
    for (let i = 0; i < Math.min(3, s.made | 0); i++) {
      const mx = x - 70 - i * 46,
        my = y + 10 + (i % 2) * 18;
      F(K, mx - 7, my - 22, 14, 22);
      F(BLU[2], mx - 6, my - 21, 12, 20);
      F('rgba(190,224,255,.35)', mx - 12, my - 2, 24, 4);
    }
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
    if (id === 'fm') {
      // a blaze-orange knit cap, and while the pane stands there, its light in his mitten and on his face
      F(K, x - 7, y - 43, 14, 7);
      F(ORG[1], x - 6, y - 42, 12, 5);
      F(ORG[2], x - 6, y - 42, 12, 1);
      if (paneOn()) {
        F('rgba(190,224,255,.35)', x - 12, y - 40, 10, 14);
        F(K, x - 11, y - 24, 6, 5);
        F(BLU[2], x - 10, y - 23, 4, 3);
      }
      // his thermos, standing in the snow at his boots (it's cold out there, and he knows it)
      F(K, x + 6, y - 10, 5, 10);
      F('#3a6a4a', x + 7, y - 8, 3, 7);
      F('#a0a8b0', x + 7, y - 9, 3, 1);
    }
    if (id === 'dw') {
      // the dog, nose to the snow
      const dx = x - 20;
      F(K, dx - 6, y - 9, 14, 8);
      F('#6a4a2a', dx - 5, y - 8, 12, 6);
      F(K, dx - 9, y - 7, 5, 5);
      F('#6a4a2a', dx - 8, y - 6, 3, 3);
      F('#6a4a2a', dx + 7, y - 11, 2, 4);
    }
    if (id === 'gt') {
      // a guitar case, on its end in the snow beside him
      F(K, x + 9, y - 34, 11, 32);
      F('#3a2a22', x + 10, y - 33, 9, 30);
      F('#3a2a22', x + 8, y - 16, 13, 13);
      F(K, x + 8, y - 17, 13, 1);
      F('#c8a040', x + 13, y - 28, 3, 1);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside || !eve()) return v;
      const cx = camX + SW / T / 2,
        cy = camY + SH / T / 2;
      const add = [];
      if (near(cx, cy)) {
        if (paneOn()) add.push({ k: 'r23a', pane: 1, x: PANE[0], y: PANE[1] });
        for (const id of PEOPLE) if (here(id)) add.push({ k: 'r23a', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
      }
      if (nearF(cx, cy) && cueHere()) add.push({ k: 'r23a', cue: 1, x: CUE.at[0] + 0.5, y: CUE.at[1] + 1 });
      if (!add.length) return v;
      return v.concat(add).sort((a, b) => a.y - b.y);
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r23a') return next(p);
    try {
      if (p.pane) return drawWorldPane();
      if (p.who) return drawPerson(p.who, P[p.who].at, P[p.who].dir, P[p.who].sh, P[p.who]);
      if (p.cue) {
        drawPerson(null, CUE.at, CUE.dir, CUE.sh, CUE);
        const x = Math.round((CUE.at[0] + 0.5) * T),
          y = Math.round((CUE.at[1] + 1) * T);
        F(K, x + 6, y - 22, 14, 6); // a pie in a dish, held out in front of him
        F('#c88a4a', x + 7, y - 21, 12, 4);
        F('#e8b070', x + 7, y - 21, 12, 1);
        return;
      }
    } catch (e) {
      note(e);
    }
  });
  // the cue from the main walk, under the flag only, on Christmas Eve: a man carrying a pie past the Fig Tree
  const cueHere = () => eve() && hr() >= 9 && hr() < 17 && !(RUN.on && RUN.from !== 'world');
  /* STAND-IN */
  function cueTalk() {
    const s = S();
    face(CUE, dirTo(CUE.at));
    const n = (s.talks.cue = (s.talks.cue | 0) + 1);
    save();
    const L = s.solved
      ? ['The old fellow out at Remington Lake? Went across the road to supper, I heard. The light on the ice is gone.']
      : n === 1
        ? ['Out by Remington Lake there’s an old fellow stands at the end of the walkway every Christmas Eve. I wave. He waves.', 'This year there’s a light out there on the ice. Blue. Like a phone somebody left on.']
        : ['Pie’s for across the street. Pumpkin. She’ll say I shouldn’t have. I should have.'];
    sa(L.map(l => [CUE.name, l]));
  }
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  const cueAt = (x, y) => cueHere() && x === CUE.at[0] && y === CUE.at[1];
  function blocked(x, y) {
    return !!(personAt(x, y) || cueAt(x, y));
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && eve()) {
      try {
        if (near(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (paneOn() && inPane(x, y)) return paneTalk();
          if (S().solved && inPane(x, y)) return afterPane();
          // your own looking: on the walkway, turn round to face the road and the sky, and press A
          if (paneOn() && G.dir === 'right' && onWalk(G.x, G.y)) return skyLook();
        }
        if (nearF(G.x, G.y) && cueAt(x, y)) return cueTalk();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && eve() && (near(G.x, G.y) || nearF(G.x, G.y))) {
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
      if (eve() && n && n.x >= PARK[0] && n.x <= PARK[2] && n.y >= PARK[1] && n.y <= PARK[3]) return false;
      return next(n);
    });
  // the PLACES ride, under the flag on Christmas Eve only: land out on the walkway, facing him and the ice
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (p && p.name === NAME && eve() && G && !solidM(LAND.x, LAND.y) && !blocked(LAND.x, LAND.y)) {
          G.x = LAND.x;
          G.y = LAND.y;
          G.dir = LAND.dir;
        }
      } catch (e) {
        note(e);
      }
      return r;
    });
  // the place banner: the lake's map point is far out on the water, so on the walkway the game names no place. Under the
  // flag on Christmas Eve, standing by the walkway names the lake (the save's visited list is only read, never written).
  if (typeof mapplusTick === 'function')
    extend('mapplusTick', function (next) {
      const r = next();
      try {
        if (eve() && G && !G.inside && G.x >= 478 && G.x <= 495 && G.y >= 750 && G.y <= 760 && LAST_PLACE !== NAME) {
          const first = !(G.visited && G.visited[NAME]);
          LAST_PLACE = NAME;
          BANNER = { t: NAME, sub: first ? 'NEW PLACE · a real spot in Antigo' : '', col: typeof PCAT !== 'undefined' && PCAT.park ? PCAT.park[0] : '#fff', f: 0, big: 1 };
        }
      } catch (e) {
        note(e);
      }
      return r;
    });
  // after dark the pane doesn't take the night: it is drawn again over the night tint
  extendMethod(MODES.walk, 'draw', function (next) {
    next.call(this);
    try {
      if (typeof G === 'undefined' || !G || G.inside || RUN.on || !paneOn()) return;
      if (!(typeof SKY !== 'undefined' && SKY.elev != null && SKY.elev < -2)) return;
      if (!near(camX + SW / T / 2, camY + SH / T / 2)) return;
      ctx.save();
      ctx.translate(-Math.round(camX * T), -Math.round(camY * T));
      drawWorldPane();
      // and its light on his face
      const x = X(P.fm.at[0] + 0.5),
        y = X(P.fm.at[1] + 1);
      F('rgba(190,224,255,.3)', x - 12, y - 40, 10, 14);
      F(BLU[2], x - 10, y - 23, 4, 3);
      ctx.restore();
    } catch (e) {
      note(e);
    }
  });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'LAST SEEN';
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
    ask('(Test) The pane on the ice at Remington Lake, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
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

  // ================================================================== THE DOORS (window.DRAFT_R23_STORY_A)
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
        const ready = m && m.lvl === 'cmd' && m.r23 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r23open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r23,
            want = wantOf(b);
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r23 !== want));
            else i = m.list.findIndex(x => x.r23 === want);
          } else if (['wish', 'look', 'own', 'refresh', 'strike'].includes(policy)) i = m.list.findIndex(x => x.r23 === policy);
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          m.i = i;
          if (m.list[i].r23 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r23 ? BT.r23.m : null, flat: RUN.flatMax };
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
    state: () => ({ on: RUN.on, st: RUN.st, eve: eve(), solved: !!S().solved, found: Object.assign({}, S().found), decoy: Object.assign({}, S().decoy), undone: Object.assign({}, S().undone), made: S().made | 0, slip: !!S().slip }),
    world: {
      place: 'the walkway at Remington Lake, on Christmas Eve',
      end: END.slice(),
      pane: PANE.slice(),
      land: Object.assign({}, LAND),
      handBack: Object.assign({}, HAND),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
      // the World side can hang the evening on these: it is Christmas Eve, and the first star is what supper waits for
      eve: () => eve(),
      on: () => paneOn(),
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
    _test: { tinted, RUN, P, S, HELD, SHORT, wordsRule, words, cueTalk, CUE, talk, fmTalk, paneTalk, lookInto, skyLook, enterFight, fight, simFight, board, END, PANE, LAND, here, integrate, hr, eve, endingLines, inPane, onWalk },
  });
  window.DRAFT_R23_STORY_A = D;
  return D;
})();
