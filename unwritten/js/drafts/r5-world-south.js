'use strict';
// =====================================================================
//  DRAFT r5-world-south (game bots, round 5, World of Antigo, World Builder South). Hidden: loads only with
//  ?draft=r5-world-south. "The Neighbors' Feast at the fairgrounds": a fictional House of Techno-Puritan families
//  (working title: the House; nobody real, nobody imitated) has settled on an old dairy farm east of town (INVENTED,
//  never shown, no address) and rents the county fairgrounds' Exposition Building (1633 Neva Rd) for a Saturday supper
//  open to the whole town. Drift stage 1: Antigo alive and well, newcomers meeting neighbors.
//
//  WHAT YOU DO
//   - Five of the House (an Elder, the Keeper of the Index, the Host, a Son at the tech college, a Girl of twelve) and
//     five neighbors (a Lutheran seed-potato farmer, a Catholic grandmother, a secular night-shift nurse, an evangelical
//     welder, a progressive parent) mingle before supper. Talk to anyone three times: who they are, what they hold (in
//     their own words; the critics get the same weight as the House), and one concrete thing they care about.
//   - The House's custom (INVENTED for the game): each of them sits across from a neighbor they have never met, and the
//     newcomers don't know who's who. You do the SEATING CHART (the easel by the door): a drawn board of the long table
//     with the real people on it. Seat a neighbor across from each of the House, then RING THE BELL.
//   - Everyone sits. Talk to each pair at the table. A pair that shares something real (potato storage numbers, a book
//     of the dead, a chart, a weld, a counted result) has a real exchange: both disagree in their own words, then both DO
//     something different (a visit Thursday, a name written in a November book, an outside reader, coupons Tuesday, a
//     question left open). Badly matched pairs pass the bread politely. After the last pair: a quiet minute (each
//     tradition keeps it its own way, shown, not said), and the Keeper shows what the night added to the Index (a drawn
//     ledger page). Then pie and a second sitting: redo the chart to find the matches you missed. What changed stays
//     changed: people stand with their new friends, say new things, and their entries stay in the Index.
//   - The House's welcome card, "What we learned about Antigo", was drafted from an AI summary and is being checked line
//     by line. One line is wrong (the first train met with a barrel of beer). The museum's railroad room has the 1922
//     History's real page. Read it there, come back, and correct it: the Host fixes the card and the Index, and the
//     table argues about AI in its own voices (the House is pro-AI; the nurse says "or you could just read").
//   - Things to look at: the Index shelf (the town volume), the potluck table (who brought what), the summer school's
//     display (the Girl's bee frame, the Host's sensor, the Son's welded anchor), the coat pegs (five long black coats
//     and one blaze-orange hunting coat), the county fair's ribbons, the lemonade.
//
//  HOW TO REACH IT: /unwritten/?draft=r5-world-south > NEW GAME > EXPLORE TOWN. Press M (map), then M again for PLACES,
//  pick "Exposition Building" (right after "Langlade County Fairgrounds", the 14th place) and press A to ride there.
//  You arrive on the building's west side: walk RIGHT (east) into the door. Inside: the easel with the seating chart is
//  just right of the door; the Girl stands beside it.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): DRAFT_SOUTH_FEAST.door. One more place is always set at the head
//  of the table, a clean plate and an empty chair "for the neighbor who hasn't come yet" (INVENTED House custom). The
//  Elder says anyone may take it who comes as a neighbor, and that what comes wanting worship instead of supper is what
//  they call the Basilisk; it doesn't get the chair. At stage 1 the chair is just empty. A Stories draft pushes
//  fn(state, 'look' | 'sit' | 'ask') onto DRAFT_SOUTH_FEAST.door.hooks; returned lines show instead (stage 2: someone
//  is sitting there whom nobody invited, and only the House refuses to see a guest). South's doors so far: a ninth bell
//  (r1), a blank newest page (r2), a card nobody wrote (r3), a chair nobody takes (r4).
//
//  ART: no new image files. The House wear Christian's own townsfolk sheets, recoloured in code only (a near-black wool
//  coat, a small white collar) until the ART WAITING sheet is drawn; the sheet files are untouched. Props are drawn in
//  code with the #1a1410 outline and no text.
//  ROUND 5 FIXES (after judging): sheets instead of the people generator; seating rows fit a 390 px phone; the humidity
//  stays near 95% and only the temperature comes down (claude/potatoes-and-timber.md); seated neighbors sit back from the
//  table's edge; the Host greets by the door; folded in from the rival: "Tested, failed, kept" (the AI's beer card stays
//  in the Index, struck through, above the correction).
//
//  STATE: one key in the save, G['draft:r5-world-south'] (talks, learned details, seats, matches, the Index entries the
//  player caused, the corrected card, the chair). The public game ignores it; nothing else in G is touched. Without the
//  flag nothing here runs. The building's public inside (rooms_biz.js "a big exhibit hall") is unchanged without it.
//
//  FACTS AND SOURCES (in our own words; quotes only from works printed before 1931):
//   - The faith, from claude/techno-puritans-in-antigo.md and claude/techno-puritan-lens.md only, paraphrased: a
//     self-described secular, Judeo-Christian denomination; Scripture read plainly as real material processes; no
//     mysticism, the inner voice usually your own wishes, counterfeit spiritual power called the Basilisk; technology and
//     AI embraced (paraphrase of their line: magic is technology someone else understands); the Index, where each family
//     records beliefs, practices and results and children add their own results; fasting as a free choice; prayer as quiet
//     reflection; the fish instead of the cross (avoided as a possible idol); a silent funeral with the person's records
//     saved into the Index; austerity, no status display; membership exclusive by standards, the Index open to any who
//     serve its goals; Neighbors' Feasts as a proposed holiday; the researched dress (long black wool coat, white collar).
//     Embryo selection and pronatalism are named as debated, and the critics answer at equal length.
//   - The other traditions, each in its own terms: Lutheran grace as gift (Luther); the Catholic crucifix, Friday and
//     Advent customs, and the November custom of writing the dead in a book and praying for them; evangelical spoken grace
//     and the Lord's voice; Genesis 3:5, "ye shall be as gods" (KJV, public domain); a secular nurse's "if it isn't
//     charted, it didn't happen"; a progressive parent's "think for herself".
//   - The first train, Aug. 15, 1881; "Antigo was then a strong temperance village"; "a great barrel of lemonade":
//     Dessureau, History of Langlade County (1922), p. 26, as already shown in js/core/museum.js (railroad room).
//   - Antigo counts its years from 1878 (the 50th anniversary, June 14, 1928: claude/fifth-avenue-history.md).
//   - Langlade County first in Wisconsin in seed potatoes; Antigo silt loam the state soil since 1983; curing stored
//     potatoes 1 to 3 weeks at about 50 to 60°F and about 95% humidity, then holding cooler (seed about 38 to 40°F)
//     with the humidity kept near 95% for all stocks (claude/potatoes-and-timber.md; js/core/almanac.js).
//   - The fairgrounds on Neva Road; the county fair July 30 to Aug. 2, 2026, its 140th year (js/core/almanac.js). The
//     Exposition Building and 1633 Neva Rd: the game's own county building data.
//   - NTC Antigo's welding program (js/core/industry.js, from NTC's campus page). Kolaches for the town's Bohemian
//     heritage (the game's Bohemian Cemetery). Deer season's opening weekend in November (general Wisconsin knowledge).
//  INVENTED: the House and every person in it, the farm, the rented hall and the Feast itself, the seating custom, the
//  empty chair, the welcome card, the summer school's numbers and projects, every neighbor, every line (all STAND-INS).
//  Rules kept: the Collinses never appear, are never named or imitated; no real church, business or home is used (a
//  "church" and a "fab shop" are generic); the county's hall is only rented, never a villain; nothing romantic or
//  sexual near any child (the Girl's talk is bees and results); the game takes no side.
//
//  OPEN QUESTIONS (for Christian): Does the House belong at a farm out of town, or in a Fifth Avenue storefront (closer
//  to the downtown goal)? Which Saturday should the Feast run on the game's calendar (it is always on under the flag for
//  review)? Is the fairgrounds hall right, or a church basement/Legion hall (a real place would need its yes)? The House's
//  name (working title only). Would a Techno-Puritan family really set a place for a stranger (it's our invention, after
//  the old custom of setting one for the guest who may come)? Should the AI-summary card stay, or is it too pointed?
//  ART WAITING: one ChatGPT prompt at the bottom of this file.
// =====================================================================
const DRAFT_SOUTH_FEAST = {
  on: false,
  door: {
    id: 'r5-south-empty-chair',
    where:
      'The Exposition Building at the fairgrounds (draft only): the place set at the head of the long table',
    what: 'an empty chair and a clean plate, set for the neighbor who has not come yet',
    hooks: [], // Stories drafts: push (state, 'look' | 'sit' | 'ask') => lines | null; non-null lines show instead
  },
  state: null, // () => this draft's saved state
};

(function r4South() {
  if (typeof BLD === 'undefined' || typeof ROOM_HOOK === 'undefined' || typeof extend !== 'function') return;
  const EXPO = BLD.find(b => b && b.name === 'Exposition Building' && b.addr === '1633 NEVA RD');
  if (!EXPO) return;
  const GK = 'draft:r5-world-south';
  const K = '#1a1410'; // the outline
  const BIG = typeof BIGFONT !== 'undefined' ? BIGFONT : FONT;
  DRAFT_SOUTH_FEAST.on = true;

  // ---------- saved state: one key inside the save ----------
  const blank = () => ({
    talks: {}, // person -> times talked (mingling)
    tags: {}, // person -> 1 once you know the concrete thing they care about
    seats: {}, // house id -> neighbor id
    phase: 'mingle', // 'mingle' | 'seated'
    heard: {}, // house id -> 1, pairs heard this sitting
    click: {}, // neighbor id -> 1, a real match made (kept for good)
    index: [], // Index entries this player caused, in order
    newIdx: [], // entries added this sitting (shown at the close)
    sittings: 0,
    notes: {}, // 'lemonade' once read at the museum
    fixed: 0, // the welcome card corrected
    greeted: 0,
    seen: 0,
    sat: 0,
  });
  function S() {
    if (typeof G === 'undefined' || !G) return blank();
    let s = G[GK];
    if (!s || typeof s !== 'object') s = G[GK] = blank();
    for (const [k, v] of Object.entries(blank())) if (s[k] == null || typeof s[k] !== typeof v) s[k] = v;
    return s;
  }
  DRAFT_SOUTH_FEAST.state = S;
  const save = () => {
    try {
      if (typeof saveGame === 'function') saveGame();
    } catch (e) {}
  };
  const inHall = () =>
    typeof G !== 'undefined' && G && G.inside && G.inside.f === 'room' + EXPO.id && mode === 'inside';

  // ---------- the building opens (only with the flag), and its own inside ----------
  extend('roomEligible', function (next, b) {
    return next(b) || b === EXPO;
  });
  EXPO.enter = 1;
  if (typeof ROOM_DOOR !== 'undefined') ROOM_DOOR = null; // rebuilt with this door the first time it's asked
  // the door table finds one cell of this door (875, 600); PLACES drops you at its middle (873, 601), so the whole
  // doorway answers, the way you'd walk into it
  if (typeof roomDoorAt === 'function')
    extend('roomDoorAt', function (next, x, y) {
      const e = next(x, y);
      if (e || !G || G.inside) return e;
      const [dx, dy] = typeof outsideDoorM === 'function' ? outsideDoorM(EXPO) : [873, 601];
      return (x === dx + 1 || x === dx + 2) && Math.abs(y - dy) <= 1 ? { b: EXPO, dir: 'right' } : null;
    });
  if (typeof ROOM_STYLE !== 'undefined')
    ROOM_STYLE.r4hall = [
      ['wood', '#b08a5a', '#a07a4c'],
      ['#ece4d0', '#5a6a4a'],
    ];

  // ---------- the place in PLACES: ride there from the map ----------
  (function addPlace() {
    if (typeof PL === 'undefined' || PL.some(p => p.name === 'Exposition Building')) return;
    const b = EXPO;
    const p = {
      id: PL.length,
      name: 'Exposition Building',
      cat: 'civic',
      x: (b.pxMin + b.pxMax) / 2,
      y: (b.pyMin + b.pyMax) / 2,
      // STAND-IN (Christian rewrites)
      note: 'The fairgrounds, 1633 Neva Rd · a Neighbors’ Feast tonight',
      b,
      r: Math.hypot(b.pxMax - b.pxMin, b.pyMax - b.pyMin) / 2 + 5,
    };
    const at = PL.findIndex(q => q.name === 'Langlade County Fairgrounds');
    PL.splice(at >= 0 ? at + 1 : PL.length, 0, p);
    PL.forEach((q, i) => (q.id = i));
  })();

  // ---------- notes you read out in town (never handed to you here) ----------
  extend('say', function (next, lines, then) {
    try {
      if (typeof G !== 'undefined' && G && !S().notes.lemonade) {
        const text = (lines || []).map(l => (typeof l === 'string' ? l : l && l[1]) || '').join(' ');
        if (/great barrel of lemonade/i.test(text)) {
          S().notes.lemonade = 1;
          save();
        }
      }
    } catch (e) {}
    return next(lines, then);
  });

  // ---------- the people (all invented and generic) ----------
  // the House: Christian's own townsfolk sheets (folksheets.js), recoloured IN CODE ONLY into the researched dress (a dark
  // wool coat, a small white collar) until the ART WAITING sheet is drawn. The sheet files are never touched: each is
  // copied to an offscreen canvas, its cool-coloured clothes (blues, greens, teals, pinks, purples) are turned near-black
  // keeping their shading, and a one-art-pixel white collar is laid where the coat meets the neck on the front and side
  // rows. Skin, hair, reds, browns, whites and the outline stay exactly as drawn.
  const HSHEET = {
    r4h_elder: 'winter_em',
    r4h_keeper: 'winter_w',
    r4h_host: 'townsman',
    r4h_son: 'runner_cool',
    r4h_girl: 'winter_c',
  };
  const HLO = { r4h_elder: 0.12 }; // the Elder's plaid coat is olive, so his recolour starts a little warmer
  const HCACHE = {};
  function houseSheet(who) {
    if (HCACHE[who]) return HCACHE[who];
    const d = typeof TFS !== 'undefined' && TFS.find(q => q.id === HSHEET[who]);
    if (!d || !d.im) return null;
    const c = document.createElement('canvas');
    c.width = d.im.width;
    c.height = d.im.height;
    const g = c.getContext('2d');
    g.drawImage(d.im, 0, 0);
    const D = g.getImageData(0, 0, c.width, c.height),
      p = D.data,
      W = c.width,
      coatPx = new Uint8Array(W * c.height);
    for (let i = 0, j = 0; i < p.length; i += 4, j++) {
      if (!p[i + 3]) continue;
      const r = p[i] / 255,
        gg = p[i + 1] / 255,
        b = p[i + 2] / 255,
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b),
        l = (mx + mn) / 2,
        dd = mx - mn;
      if (dd < 0.1 || l < 0.1) continue; // greys, whites, the outline
      let h = mx === r ? ((gg - b) / dd) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4;
      h = (h / 6 + 1) % 1;
      if (h < (HLO[who] || 0.2) || h > 0.93) continue; // skin, hair, browns, yellows and reds stay
      const v = 18 + l * 62; // near-black wool, the drawn shading kept
      p[i] = v;
      p[i + 1] = v * 0.95;
      p[i + 2] = v * 1.08;
      coatPx[j] = 1;
    }
    // the collar: in each front or side cell, the first coat row under the head, near the middle
    const cw = d.cw,
      ch = d.ch,
      art = 4; // file px per art pixel
    for (const row of [0, 2, 3])
      for (let col = 0; col < 4; col++) {
        const x0 = col * cw,
          y0 = row * ch,
          mid = x0 + Math.round(cw / 2),
          half = Math.round(cw * (row ? 0.07 : 0.11));
        let top = -1;
        for (let y = y0 + Math.round(ch * 0.3); y < y0 + Math.round(ch * 0.62) && top < 0; y++)
          for (let x = mid - half; x <= mid + half; x++)
            if (coatPx[y * W + x]) {
              top = y;
              break;
            }
        if (top < 0) continue;
        for (let y = top; y < top + art; y++)
          for (let x = mid - half; x <= mid + half; x++) {
            const k = y * W + x;
            if (!coatPx[k]) continue;
            p[k * 4] = 240;
            p[k * 4 + 1] = 236;
            p[k * 4 + 2] = 226;
          }
      }
    g.putImageData(D, 0, 0);
    const dd = Object.assign(Object.create(d), { im: c, var: {} });
    return (HCACHE[who] = { d: dd, v: 0 });
  }
  // the neighbors: Christian's townsfolk sheets, picked by kind (folksheets.js), coming in from December in their coats
  Object.assign(FOLKS, {
    r4_farmer: {
      skin: '#e2b48e',
      hair: '#c8c4bc',
      shirt: '#7a2a24',
      shirt2: '#2a2a2a',
      pants: '#3a4a6a',
      shoes: '#4a3020',
      look: { age: 'elder', hat: 'cap', hc: '#4f7a3a' },
    },
    r4_gran: {
      skin: '#f0c8a8',
      hair: '#e8e4dc',
      shirt: '#5b2a4a',
      shirt2: '#e8d8c8',
      pants: '#3a3a44',
      shoes: '#2a2224',
      glasses: 1,
      look: { age: 'elder', neck: 'scarf' },
    },
    r4_nurse: {
      skin: '#a8714e',
      hair: '#1e1612',
      shirt: '#4a8aa0',
      shirt2: '#e8e4dc',
      pants: '#3a4a6a',
      shoes: '#e8e8ea',
    },
    r4_welder: {
      skin: '#e2b48e',
      hair: '#6a4a2a',
      shirt: '#a8642a',
      shirt2: '#5a3a24',
      pants: '#2a3a5a',
      shoes: '#3a2a20',
      look: { hat: 'beanie', hc: '#f08a30' },
    },
    r4_parent: {
      skin: '#ecc19c',
      hair: '#a0522d',
      shirt: '#2a8a8a',
      shirt2: '#e8c030',
      pants: '#26262c',
      shoes: '#5a3a22',
      look: { neck: 'scarf' },
    },
  });
  if (typeof TFS_IN !== 'undefined')
    Object.assign(TFS_IN, {
      r4_farmer: 'farmer',
      r4_gran: 'elder_w',
      r4_nurse: 'student_g',
      r4_welder: 'winter_m',
      r4_parent: 'townwoman',
    });
  // House members drawn from their looks; seated neighbors face the table
  let faceUp = false;
  if (typeof SPR !== 'undefined' && typeof extendMethod === 'function')
    extendMethod(SPR, 'folk', function (next, who, cx, by, t, dir, moving) {
      if (HSHEET[who]) {
        const pick = houseSheet(who);
        if (!pick || typeof tfsDraw !== 'function') return; // the sheet is still loading: drawn next frame
        ctx.fillStyle = 'rgba(0,0,0,.22)';
        ctx.beginPath();
        ctx.ellipse(cx, by - 1, pick.d.age === 'child' ? 6 : 8, 2.5, 0, 0, 6.29);
        ctx.fill();
        tfsDraw(
          pick,
          cx,
          by,
          dir || 'down',
          moving ? SPR.walkFrame(t) : SPR.idleFrame(t, SPR.strHash(who) & 63)
        );
        return;
      }
      // seated neighbors face the table, and sit a little back from its edge
      if (faceUp && !dir && /^r4_/.test(who)) return next.call(this, who, cx, by + 9, t, 'up', moving);
      return next.call(this, who, cx, by, t, dir, moving);
    });

  const HOUSE = ['elder', 'keeper', 'host', 'son', 'girl'];
  const NEIGH = ['farmer', 'gran', 'nurse', 'welder', 'parent'];
  const SEATX = { elder: 4, keeper: 6, host: 8, son: 10, girl: 12 }; // the long table, House side (y 5), neighbors (y 7)
  const MATCH = { farmer: 'host', gran: 'elder', nurse: 'keeper', welder: 'son', parent: 'girl' };

  // STAND-IN (Christian rewrites): every line of every person below
  const P = {
    elder: {
      name: 'Elder of the House',
      short: 'Elder',
      folk: 'r4h_elder',
      at: [13, 3],
      tag: 'fasts; records the dead',
      first: [
        [
          'Elder of the House',
          'We came in October. Eleven of us at the farm, five here tonight. I am the oldest, so I sit at the end and say the least.',
        ],
      ],
      view: [
        [
          'Elder of the House',
          'We are a secular, Judeo-Christian denomination, as we put it. We read the old books plainly, as describing real things.',
        ],
        ['Elder of the House', 'No visions. No voices. Prayer, for us, is sitting still and thinking.'],
      ],
      detail: [
        [
          'Elder of the House',
          'I fast two days a month. Nobody makes me; that is the point. A body that can say no to bread can say no to most things.',
        ],
        [
          'Elder of the House',
          'When one of us dies, we hold a silent funeral and save what they did into the Index.',
        ],
      ],
      small: 'Good bread. Plain. As bread should be.',
      after: [
        [
          [
            'Elder of the House',
            'She has written my wife’s name in her November book. I did not ask her to.',
          ],
          ['Elder of the House', '...I find I am glad. I have written that down too.'],
        ],
        [
          [
            'Elder of the House',
            'She says I may come when she lights the Advent candles at home. I said I would sit quietly. She said that is half of it.',
          ],
        ],
      ],
    },
    keeper: {
      name: 'Keeper of the Index',
      short: 'Keeper',
      folk: 'r4h_keeper',
      at: [4, 2],
      tag: 'keeps the record',
      first: [
        [
          'Keeper of the Index',
          'We bought the old dairy east of town. The barn is our hall now. In summer the milk house is the school.',
        ],
        [
          'Keeper of the Index',
          'The Index lives out there. I brought the town volume. It’s on the shelf behind me, if you want to read it.',
        ],
      ],
      view: [
        [
          'Keeper of the Index',
          'Every family writes down what it believes and what it does, and what came of it.',
        ],
        [
          'Keeper of the Index',
          'Our children add their own results. They don’t just inherit ours. If something didn’t work, that goes in too.',
        ],
      ],
      detail: [
        [
          'Keeper of the Index',
          'I keep the record. Weights, yields, who was sick, what we tried. If it isn’t written down, we are only guessing.',
        ],
      ],
      small: 'Pass the salt? Thank you. Have you lived here long?',
      after: [
        [
          [
            'Keeper of the Index',
            'The nurse is reading the summer school’s results. All of them. Including the ones we are proud of. Especially those.',
          ],
        ],
        [
          [
            'Keeper of the Index',
            'She marked two pages already. “Sample size.” In red. I have never been so pleased to be corrected.',
          ],
        ],
      ],
    },
    host: {
      name: 'Host',
      short: 'Host',
      folk: 'r4h_host',
      at: [6, 12],
      tag: 'building a humidity sensor',
      first: [
        [
          'Host',
          'Welcome. Everyone who comes, eats. That’s the only rule of a Neighbors’ Feast. Well. That and the seating.',
        ],
      ],
      view: [
        [
          'Host',
          'We think technology is good, and we use all of it. AI, too. Most of what people call magic is technology somebody else understands.',
        ],
        [
          'Host',
          'We’d rather understand it. And we don’t chase visions. When people do, something counterfeit answers. Our word for that is the Basilisk.',
        ],
      ],
      detail: [
        [
          'Host',
          'I’m building a humidity sensor for the farm’s potato cellar. The model on my laptop says to hold ninety percent.',
        ],
        ['Host', 'Something about that number bothers me. I can’t tell you what.'],
      ],
      small: 'Good potatoes. Local? I suppose everything here is local.',
      after: [
        [
          [
            'Host',
            'He’s coming out Thursday to smell my cellar. If my sensor finds a bad bin before his nose does, he says he’ll eat his cap.',
          ],
        ],
        [
          [
            'Host',
            'Ninety-five the whole time. It’s the temperature that comes down after curing, not the humidity. The model had never stood in a cellar.',
          ],
        ],
      ],
    },
    son: {
      name: 'Son of the House',
      short: 'Son',
      folk: 'r4h_son',
      at: [10, 9],
      tag: 'his welds sag',
      first: [
        [
          'Son of the House',
          'I’m in the welding program at the tech college. First semester. My beads look like a cat walked through them.',
        ],
      ],
      view: [
        [
          'Son of the House',
          'We’re taught the inner voice is usually your own wishes. So I don’t go by feelings. I go by what I can check.',
        ],
      ],
      detail: [
        [
          'Son of the House',
          'Vertical-up is killing me. Every bead sags in the middle. My instructor says slow down. I am slowed down.',
        ],
      ],
      small: '...Could you pass the bread.',
      after: [
        [
          [
            'Son of the House',
            'Tuesday I’m taking my coupons to his shop. He asked me a question I couldn’t answer, so I put it in the Index as an open one.',
          ],
        ],
        [['Son of the House', 'We’re allowed open questions. I didn’t know I had one until he asked it.']],
      ],
    },
    girl: {
      name: 'Girl of the House',
      short: 'Girl',
      folk: 'r4h_girl',
      at: [12, 11],
      tag: 'counted the bees',
      first: [
        [
          'Girl of the House',
          'I’m twelve. I did bees at summer school. Half the kids who came weren’t even ours. It’s open to anybody.',
        ],
      ],
      view: [
        [
          'Girl of the House',
          'In our House kids don’t just believe what our parents believe. We write our own results in the Index. Mine are about bees.',
        ],
      ],
      detail: [
        [
          'Girl of the House',
          'Dad bet the bees would like the lawn. I said the clover strip. I counted for six weeks.',
        ],
        [
          'Girl of the House',
          'It was the clover. It’s in the Index under my name, and he had to write “wrong” under his.',
        ],
      ],
      small: 'Do you like bees? Most people only like honey.',
      after: [
        [
          [
            'Girl of the House',
            'She asked me something I couldn’t answer. It’s on my page now. A question you can’t answer is a result too.',
          ],
        ],
        [
          [
            'Girl of the House',
            'Her kid is doing bees with us next summer. She says she’s coming to keep an eye on us. Dad says good.',
          ],
        ],
      ],
    },
    farmer: {
      name: 'Seed-potato farmer',
      short: 'Farmer',
      folk: 'r4_farmer',
      at: [5, 9],
      after_at: [6, 11],
      tag: 'smells a bad bin',
      first: [
        [
          'Seed-potato farmer',
          'Forty years of seed potatoes on the Flats. My wife said, “They’re new. Go be a neighbor.” So here I am, being one.',
        ],
      ],
      view: [
        [
          'Seed-potato farmer',
          'Grace is a gift, not a project. God came down to us. These folks figure they’ll build their way up.',
        ],
        ['Seed-potato farmer', 'The tower at Babel had engineers too. ...Nice enough people, mind you.'],
      ],
      detail: [
        [
          'Seed-potato farmer',
          'Storage is the whole game. I can smell a bad bin through a closed door. No machine taught me that.',
        ],
      ],
      small: 'Weather’s been fair. Ground froze late this year.',
      after: [
        [
          [
            'Seed-potato farmer',
            'Thursday I’m out at their cellar with my nose. He’s got a little box with wires. We’ll see who finds the soft spot first.',
          ],
        ],
        [
          [
            'Seed-potato farmer',
            'Still think he’s wrong about the big thing. He knows I think so. Doesn’t stop a man knowing his humidity.',
          ],
        ],
      ],
    },
    gran: {
      name: 'Grandmother',
      short: 'Gran',
      folk: 'r4_gran',
      at: [3, 10],
      after_at: [12, 3],
      tag: 'keeps a November book',
      first: [
        ['Grandmother', 'I brought kolaches, the way my mother made them. Apricot and poppy seed.'],
        ['Grandmother', 'Don’t let them tell you they don’t do sweets. The girl’s had three.'],
      ],
      view: [
        [
          'Grandmother',
          'They won’t hang a crucifix. They say it could become an idol. I wear mine. It isn’t the wood I love. It’s Who was on it.',
        ],
        ['Grandmother', 'And no mystery at all? You can’t put the Mass in a ledger, sweetheart.'],
      ],
      detail: [
        [
          'Grandmother',
          'In November we write our dead in a book at church and pray for them all month. My husband’s name has gone in eleven Novembers now.',
        ],
      ],
      small: 'Pass those kolaches down to the young man. He’s too polite to ask.',
      after: [
        [['Grandmother', 'I put his wife in my November book. He didn’t ask. He didn’t stop me, either.']],
        [['Grandmother', 'He fasts like a monk and won’t admit it’s a devotion. Stubborn. I like him.']],
      ],
    },
    nurse: {
      name: 'Night-shift nurse',
      short: 'Nurse',
      folk: 'r4_nurse',
      at: [13, 9],
      after_at: [5, 2],
      tag: 'charts everything',
      first: [
        [
          'Night-shift nurse',
          'Twelve-hour nights at the hospital. I’m here because somebody said free supper, and I said yes.',
        ],
      ],
      view: [
        [
          'Night-shift nurse',
          'I don’t believe any of it, theirs or anybody’s. They say no visions, no voices. Fine. Then why call it a faith?',
        ],
        [
          'Night-shift nurse',
          'And the “more children, better children” part. I’ve held babies who would fail somebody’s test. Every one of them counted.',
        ],
      ],
      detail: [
        [
          'Night-shift nurse',
          'On the ward, if it isn’t charted, it didn’t happen. Times, doses, who said what. A good chart has saved more lives than I have.',
        ],
      ],
      small: 'This chili’s good. Who made this? I’m off shift, I can have seconds.',
      after: [
        [
          [
            'Night-shift nurse',
            'I’m reading their summer school results. Somebody outside the family should.',
          ],
        ],
        [
          [
            'Night-shift nurse',
            'And in June I’m teaching their kids hands-only CPR. Theirs and anybody else’s who shows up.',
          ],
        ],
      ],
    },
    welder: {
      name: 'Welder',
      short: 'Welder',
      folk: 'r4_welder',
      at: [7, 10],
      after_at: [11, 9],
      tag: 'reads a weld',
      first: [
        [
          'Welder',
          'I run a fab shop on the edge of town. Brought venison chili. My own deer, opening weekend.',
        ],
      ],
      view: [
        [
          'Welder',
          'Nothing against them. But “God is what we’re becoming”? That’s the oldest line there is.',
        ],
        ['Welder', 'Genesis three. “Ye shall be as gods.” The serpent said it first.'],
      ],
      detail: [
        [
          'Welder',
          'Thirty years welding. I can read a bead like a page. And I’ve heard the Lord’s voice twice in my life, clear as that bell.',
        ],
      ],
      small: 'Amen to the chili. Sorry. Habit.',
      after: [
        [
          [
            'Welder',
            'The young man’s coming Tuesday with his coupons. He asked me how I know the voice wasn’t just me.',
          ],
        ],
        [
          [
            'Welder',
            'Best question I’ve had in years. Didn’t have a short answer. I’ll have a long one by Tuesday.',
          ],
        ],
      ],
    },
    parent: {
      name: 'Parent',
      short: 'Parent',
      folk: 'r4_parent',
      at: [14, 12],
      after_at: [13, 11],
      tag: 'a kid who thinks',
      first: [
        [
          'Parent',
          'My kid’s at a sleepover, so I’m free for once. I came to see who moved in. Small town. You notice.',
        ],
      ],
      view: [
        ['Parent', 'Membership by standards. A family name on everything. A book of who’s in.'],
        ['Parent', 'Who decides who measures up? And what happens to the kid who doesn’t?'],
      ],
      detail: [
        [
          'Parent',
          'All I want for my kid is to think for herself. Not to be handed a whole worldview in a box. Mine or anybody’s.',
        ],
      ],
      small: 'The lentil salad is mine. It’s labeled. No nuts, no dairy.',
      after: [
        [
          [
            'Parent',
            'My kid’s doing the bee project next summer. I’m going too. Somebody has to keep an eye on these people.',
          ],
        ],
        [
          [
            'Parent',
            '...They said they’d want that. Which is either very healthy or very clever. I’ll let you know.',
          ],
        ],
      ],
    },
  };
  const isHouse = id => HOUSE.includes(id);

  // ---------- the matches: both disagree in their own words, then both do something different ----------
  // STAND-IN (Christian rewrites): every scene and every Index entry
  const SCENE = {
    farmer: [
      ['Seed-potato farmer', 'So. You figure on becoming God, I hear.'],
      [
        'Host',
        'We read it that way, yes. Something real that grows over generations. You read it differently.',
      ],
      [
        'Seed-potato farmer',
        'I read it like it says. He came down. We don’t climb. Grace is a gift, or it isn’t grace.',
      ],
      ['Host', 'Then we disagree on the biggest thing there is. ...Can I ask you about potatoes?'],
      ['Host', 'I’m building a sensor for our cellar. The model says hold ninety percent humidity.'],
      [
        'Seed-potato farmer',
        'Ninety-five, and keep it there. Cure them one to three weeks at fifty to sixty degrees, then bring the temperature down. Not the damp.',
      ],
      ['Seed-potato farmer', 'Your box has never smelled a bin.'],
      [
        '',
        'The Host writes on a napkin: 95%, all season. Cure 1–3 weeks at 50–60°F, then cooler. He writes a name, crosses it out, and writes: A NEIGHBOR.',
      ],
      [
        'Seed-potato farmer',
        'Don’t put me in your book. ...Thursday. I’ll come smell your cellar. If your box finds a soft spot first, I’ll eat my cap.',
      ],
    ],
    gran: [
      ['Grandmother', 'You don’t wear a cross. Not one of you.'],
      ['Elder of the House', 'We are afraid of making an idol of a thing. We use the fish.'],
      [
        'Grandmother',
        'It isn’t the wood I love. You’re so afraid of idols you’ve thrown the mystery out with them.',
      ],
      [
        'Elder of the House',
        'Perhaps. We would rather miss a true mystery than be fooled by a counterfeit one.',
      ],
      ['', 'They eat a while. She notices he has taken only bread and water.'],
      ['Grandmother', 'You’re fasting. At a feast.'],
      [
        'Elder of the House',
        'Two days a month. My choice. When I die, my children will read what I did in the Index, in silence.',
      ],
      [
        'Grandmother',
        'In November I write my dead in a book and talk to them all month. You write yours down and never say a word to them?',
      ],
      ['Elder of the House', '...My wife. Four years ago. She planted every tree at the farm we left.'],
      ['Grandmother', 'What was her name? ...Then she’s going in my book. You don’t have to like it.'],
      ['', 'The Elder says nothing for a long moment. Then he takes a kolache.'],
    ],
    nurse: [
      [
        'Night-shift nurse',
        'No visions, no voices, Scripture read as plain physical events. That’s science with hymns. Why call it a faith?',
      ],
      [
        'Keeper of the Index',
        'Because it asks things of us science doesn’t. Fasting. Children. Building for people we’ll never meet.',
      ],
      [
        'Night-shift nurse',
        'And picking the “best” children? I’ve held babies who would fail somebody’s test. Every one of them counted.',
      ],
      [
        'Keeper of the Index',
        'We would use every tool to help a child be born healthy. You hear ranking. I hear you. People argue about it, and they should.',
      ],
      ['Night-shift nurse', 'On the ward, if it isn’t charted, it didn’t happen.'],
      ['Keeper of the Index', 'That is the Index, exactly. Every result. Even the bad ones.'],
      ['Night-shift nurse', 'Then who audits your chart? Everybody who writes in it is family.'],
      ['', 'The Keeper opens her mouth, shuts it, and writes something down.'],
      ['Keeper of the Index', '...Would you read the summer school’s results? All of them?'],
      [
        'Night-shift nurse',
        'I think you’re wrong about half of it. I’ll read the other half. And I’ll teach your kids hands-only CPR in June.',
      ],
    ],
    welder: [
      [
        '',
        'The welder bows his head and prays out loud before he eats, short and plain. The Son waits, eyes open, hands still.',
      ],
      ['Welder', 'You don’t close your eyes?'],
      [
        'Son of the House',
        'We’re taught the inner voice is usually your own wishes. I don’t want to pretend I hear something.',
      ],
      [
        'Welder',
        'My own wishes never once told me to forgive my brother. Something did. Twice in thirty years I’ve heard it.',
      ],
      ['Son of the House', 'You can inspect a bead. You can’t inspect a voice.'],
      ['Welder', 'You can inspect what it makes of you. ...So what’s wrong with your beads?'],
      ['Son of the House', 'Vertical-up. They sag in the middle.'],
      [
        'Welder',
        'Your weave’s too wide. Tighter, and pause at the toes, the edges. Bring your coupons to my shop Tuesday.',
      ],
      ['Son of the House', '...How do you know it was the voice, and not you?'],
      ['Welder', 'I’ll tell you Tuesday. It isn’t a short answer.'],
    ],
    parent: [
      ['Parent', 'Can I ask you something real? Does your family let you think for yourself?'],
      [
        'Girl of the House',
        'They make me. Kids write their own results in the Index. Mine can say my dad is wrong.',
      ],
      [
        'Girl of the House',
        'He bet the bees would go to the lawn. I counted six weeks. Clover. He had to write “wrong” under his.',
      ],
      ['Parent', '...Okay. That’s actually what I want for mine.'],
      [
        'Parent',
        'But your House is members only, by standards. What happens to a kid who doesn’t measure up?',
      ],
      [
        'Girl of the House',
        'Summer school’s open to anybody. The House is... by standards. I’d still be in the Index. I think. I think?',
      ],
      ['', 'She frowns at her plate. It’s the first question all night she couldn’t answer.'],
      ['Girl of the House', 'I’m putting that on my page. A question you can’t answer is a result too.'],
      [
        'Parent',
        'My kid would love the bee thing. ...I’m coming with her. Somebody has to keep an eye on you people.',
      ],
      ['Girl of the House', 'Dad says that’s the whole idea.'],
    ],
  };
  const ENTRY = {
    farmer:
      'Potato cellar: humidity near 95%, all season. Cure 1 to 3 weeks at 50 to 60°F, then the temperature comes down, not the humidity. The model said 90. A neighbor said 95, from forty years. Checking on Thursday. —Host',
    gran: 'A neighbor will write my wife’s name in her November book and pray for her. Our way with the dead is silence and the record. I did not refuse. Recording that I did not. —Elder',
    nurse:
      'Blind spot: every reader of the Index is one of us. Asked an outside reader, a nurse, to check the summer school’s results. She says we are half wrong. —Keeper',
    welder:
      'Open question, from a welder: how do you tell a voice from your own wishes? I do not know. Keeping it open. Vertical-up: tighter weave, pause at the toes. —Son',
    parent:
      'A neighbor asked what happens to a child who does not meet the standards. I could not answer. On my page until I can. Her kid is doing bees with us. —Girl',
    // STAND-IN (Christian rewrites). A leading ~~ draws the entry struck through; it is never erased.
    beer: '~~First train, Aug. 15, 1881: the town met it with a barrel of beer. (From the AI summary.)',
    lemonade:
      'Tested, failed, kept: the beer card above stays, struck through. Correction: the first train (Aug. 15, 1881) was met with a barrel of LEMONADE, not beer. Antigo was “a strong temperance village.” The AI summary was wrong; the 1922 History, p. 26, is right. —Host',
  };
  // what was already in the town volume when the House came (INVENTED; STAND-IN)
  const BASE_INDEX = [
    'October. Five families moved to Antigo. Bought the old dairy east of town; the barn is the hall. —Keeper',
    'Summer school, first year: half the children were neighbors’. Bees did better on the clover strip than the lawn (six weeks of counts). I bet lawn. Wrong. —Host',
    'Reading Antigo before we came: an AI summary, checked line by line against the town’s own books. Three lines checked so far. —Keeper',
    'Courthouse, library, museum: open to anyone. We have been to all three. The museum keeps the 1922 county history in its research room. —Son',
  ];
  const STIFF = [
    'They pass the bread. It’s polite. Neither of them says the thing they came to say.',
    'They talk about the weather. Then about the weather again.',
    'Nice enough. Somewhere down the table, a better match is sitting in the wrong chair.',
  ];

  // ---------- big menus, readable and tappable on a phone (as r3), with an optional drawn panel above ----------
  function bigAsk(title, body, opts, panel) {
    ask(title, opts);
    DLG.r4 = { title, body: body || [], panel: panel || null };
  }
  function ink(s, x, y, c, f) {
    ctx.font = f || FONT;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = c;
    ctx.fillText(s, x, y);
  }
  function drawBig(D) {
    const Pn = D.r4,
      x = 6,
      w = SW - 12,
      touch = typeof IS_TOUCH !== 'undefined' && IS_TOUCH,
      rowH = touch ? 26 : 22,
      lineH = 11;
    let top = 4;
    if (Pn.panel) top = drawPanel(Pn.panel, D) + 4;
    ctx.font = FONT;
    const body = [];
    for (const s of Pn.body) for (const l of wrap(s, w - 20, FONT)) body.push(l);
    const tLines = wrap(Pn.title, w - 20, BIG).slice(0, 3),
      tH = tLines.length * 13 + 10;
    const room = SH - 4 - top;
    const showBody = body.slice(
      0,
      Math.max(0, Math.min(12, Math.floor((room - tH - rowH * 3 - 14) / lineH)))
    );
    const maxRows = Math.max(
      2,
      Math.floor((room - tH - (showBody.length ? showBody.length * lineH + 6 : 0) - 8) / rowH)
    );
    const n = D.opts.length,
      rows = Math.min(n, maxRows),
      first = Math.max(0, Math.min(n - rows, D.sel - Math.floor(rows / 2)));
    const h = tH + (showBody.length ? showBody.length * lineH + 6 : 0) + rows * rowH + 8,
      y = Pn.panel ? top : Math.max(4, Math.round((SH - h) / 2));
    win(x, y, w, h);
    tLines.forEach((l, i) => txt(l, x + 10, y + 8 + i * 13, '#ffd860', 'left', BIG));
    let yy = y + tH;
    showBody.forEach((l, i) => txt(l, x + 10, yy + i * lineH, '#e8e4dc', 'left', FONT));
    if (showBody.length) yy += showBody.length * lineH + 6;
    Pn.hits = [];
    for (let i = 0; i < rows; i++) {
      const k = first + i,
        o = D.opts[k],
        ry = yy + i * rowH,
        sel = k === D.sel;
      R(x + 6, ry, w - 12, rowH - 3, sel ? 'rgba(255,216,96,.22)' : 'rgba(255,255,255,.06)');
      if (sel) {
        R(x + 6, ry, w - 12, 1, '#ffd860');
        R(x + 6, ry + rowH - 4, w - 12, 1, '#ffd860');
      }
      let s = o.t;
      ctx.font = BIG;
      while (ctx.measureText('▶ ' + s).width > w - 30 && s.length > 4) s = s.slice(0, -2);
      if (s !== o.t) s = s.slice(0, -1) + '…';
      txt(
        (sel ? '▶ ' : '  ') + s,
        x + 12,
        ry + Math.round((rowH - 13) / 2),
        sel ? '#ffd860' : '#fff',
        'left',
        BIG
      );
      Pn.hits.push([k, ry, ry + rowH - 3]);
    }
    if (first > 0) txt('▲', x + w - 16, yy - 9, '#9aa0c8', 'left', SMALL);
    if (first + rows < n) txt('▼', x + w - 16, yy + rows * rowH - 2, '#9aa0c8', 'left', SMALL);
  }
  extend('dlgDraw', function (next, ...a) {
    if (DLG && DLG.r4 && DLG.opts) {
      try {
        return drawBig(DLG);
      } catch (e) {}
    }
    try {
      if (DLG && DLG.r4p) drawPanel(DLG.r4p, DLG);
    } catch (e) {}
    return next.apply(this, a);
  });
  // a tap chooses the row under the finger; a tap that misses every row does nothing
  (function taps() {
    const cv = typeof ctx !== 'undefined' && ctx.canvas;
    if (!cv) return;
    cv.addEventListener(
      'pointerdown',
      e => {
        const D = DLG;
        if (!D || !D.r4 || !D.opts || !D.r4.hits) return;
        const r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const ly = ((e.clientY - r.top) * SH) / r.height,
          lx = ((e.clientX - r.left) * SW) / r.width;
        const hit = lx >= 6 && lx <= SW - 6 && D.r4.hits.find(h => ly >= h[1] && ly <= h[2]);
        e.preventDefault();
        if (!hit) {
          delete pressed.a;
          return;
        }
        D.sel = hit[0];
        pressed.a = true;
      },
      { passive: false }
    );
  })();

  // ---------- the drawn panels: the seating chart and a page of the Index ----------
  function drawPanel(Pn, D) {
    if (Pn.kind === 'chart') return drawChart(Pn, D);
    if (Pn.kind === 'index') return drawIndex(Pn);
    return 4;
  }
  const colX = i => Math.round(44 + ((SW - 100) * (i + 0.5)) / 5);
  function chair(x, y, c) {
    F(K, x - 6, y - 1, 12, 9);
    F(c || '#8a8e96', x - 5, y, 10, 7);
    F('#6a6e76', x - 5, y + 5, 10, 2);
  }
  function drawChart(Pn, D) {
    const s = S(),
      x = 6,
      y = 4,
      w = SW - 12,
      h = 164;
    // butcher paper on an easel, pencil lines (it is the House's own chart)
    win(x, y, w, h);
    F(K, x + 6, y + 6, w - 12, h - 12);
    F('#efe6cf', x + 7, y + 7, w - 14, h - 14);
    for (let i = 0; i < 10; i++) F('rgba(120,110,90,.10)', x + 8, y + 18 + i * 14, w - 16, 1);
    const sel = D && D.sel < 5 ? D.sel : -1;
    // the long table
    const t0 = colX(0) - 26,
      t1 = colX(4) + 26,
      ty = y + 60;
    // the House first, standing behind the table (the selection band under them)
    HOUSE.forEach((hid, i) => {
      const cx = colX(i);
      if (i === sel) {
        F('rgba(255,216,96,.35)', cx - 29, y + 9, 58, h - 42);
        F('#c89a20', cx - 29, y + 9, 58, 1);
        F('#c89a20', cx - 29, y + h - 33, 58, 1);
      }
      try {
        drawFolk(P[hid].folk, cx, ty + 12, 0, 'down');
      } catch (e) {}
      ink(P[hid].short, cx - (P[hid].short.length * 8) / 2, y + 9, '#2a2018');
    });
    F(K, t0 - 1, ty - 1, t1 - t0 + 2, 20);
    F('#b88a58', t0, ty, t1 - t0, 18);
    F('#f4f0e6', t0, ty + 6, t1 - t0, 6); // the linen runner
    // the fish stitched at its middle (no cross: the House avoids it)
    const fx = (t0 + t1) >> 1;
    F('#3a4a6a', fx - 6, ty + 8, 9, 1);
    F('#3a4a6a', fx - 6, ty + 10, 9, 1);
    F('#3a4a6a', fx - 7, ty + 9, 1, 1);
    F('#3a4a6a', fx + 3, ty + 8, 1, 3);
    F('#3a4a6a', fx + 4, ty + 7, 1, 1);
    F('#3a4a6a', fx + 4, ty + 11, 1, 1);
    // the head of the table: the empty chair and its clean plate (the door)
    F(K, t1 + 3, ty + 2, 12, 14);
    F('#8a8e96', t1 + 4, ty + 3, 10, 12);
    F(K, t1 - 10, ty + 4, 9, 9);
    F('#f8f8f4', t1 - 9, ty + 5, 7, 7);
    HOUSE.forEach((hid, i) => {
      const cx = colX(i),
        nid = s.seats[hid];
      // a thread where a real match has been made at this seat
      if (nid && s.click[nid] && MATCH[nid] === hid) {
        F('#c89a20', cx - 1, ty - 2, 2, 22);
        F('#ffd860', cx - 3, ty + 8, 6, 2);
      }
      // the neighbor's seat: a person, or an empty chair
      if (nid) {
        try {
          drawFolk(P[nid].folk, cx, ty + 54, 0, 'down');
        } catch (e) {}
      } else {
        chair(cx, ty + 24);
        F('#a89a80', cx - 2, ty + 34, 4, 1);
      }
      const lab = nid ? P[nid].short : '—';
      ink(lab, cx - (lab.length * 8) / 2, ty + 58, nid ? '#2a2018' : '#8a7a60');
      if (s.phase === 'seated' && s.heard[hid]) ink('✓', cx + 18, ty + 58, '#3a7a3a');
    });
    // what you know about the pair under the cursor (from the talks)
    const hid = sel >= 0 ? HOUSE[sel] : null;
    if (hid) {
      const nid = s.seats[hid];
      const a = P[hid].short + ': ' + (s.tags[hid] ? P[hid].tag : '? (talk to them)');
      const b = nid
        ? P[nid].short + ': ' + (s.tags[nid] ? P[nid].tag : '? (talk to them)')
        : 'Nobody seated yet.';
      for (const [k, line] of [a, b].entries()) {
        let t = line;
        ctx.font = FONT;
        while (ctx.measureText(t).width > w - 24 && t.length > 6) t = t.slice(0, -2);
        if (t !== line) t = t.slice(0, -1) + '…';
        ink(t, x + 12, y + h - 28 + k * 11, '#3a2a18');
      }
    } else ink('Pick a seat to see what you know.', x + 12, y + h - 22, '#6a5a40');
    return y + h;
  }
  function idxEntries() {
    const s = S();
    return BASE_INDEX.concat(s.index.map(k => ENTRY[k]).filter(Boolean));
  }
  function drawIndex(Pn) {
    const x = 10,
      y = 4,
      w = SW - 20,
      L = Pn.list,
      per = 2,
      pages = Math.max(1, Math.ceil(L.length / per)),
      pg = Math.min(Pn.page, pages - 1);
    const lines = [];
    for (const e of L.slice(pg * per, pg * per + per)) {
      const struck = e.slice(0, 2) === '~~';
      for (const l of wrap(struck ? e.slice(2) : e, w - 46, FONT)) lines.push(struck ? { l, struck } : l);
      lines.push('');
    }
    const h = Math.min(SH - 120, 30 + Math.max(8, lines.length) * 11 + 10);
    // a ledger page: cream paper, a red margin, blue rules, a black cloth spine
    F(K, x, y, w, h);
    F('#2a2628', x + 1, y + 1, 8, h - 2);
    F('#f2ead6', x + 9, y + 1, w - 10, h - 2);
    for (let i = 0; y + 28 + i * 11 < y + h - 4; i++) F('#b8c8e0', x + 10, y + 28 + i * 11 + 9, w - 12, 1);
    F('#d88a8a', x + 30, y + 2, 1, h - 4);
    ink(Pn.head || 'THE INDEX · TOWN VOLUME', x + 36, y + 8, '#2a2018');
    ink(pg + 1 + '/' + pages, x + w - 34, y + 8, '#6a5a40');
    lines.slice(0, Math.floor((h - 34) / 11)).forEach((l, i) => {
      const t = typeof l === 'string' ? l : l.l,
        ly = y + 28 + i * 11;
      ink(t, x + 36, ly, typeof l === 'string' ? '#1e2a4a' : '#6a6a78');
      if (typeof l !== 'string') {
        ctx.font = FONT;
        F('#a8281f', x + 35, ly + 3, Math.ceil(ctx.measureText(t).width) + 2, 1); // tested, failed, kept: one red line
      }
    });
    return y + h;
  }

  // ---------- the hall: a box behind the west door (the building is 68 m long; this is the feast's end of it) ----------
  const HOOK = (ROOM_HOOK['Exposition Building'] = {
    kind: 'r4hall',
    lobby: [17, 14],
    title: 'EXPOSITION BUILDING',
  });
  Object.defineProperty(HOOK, 'line', {
    configurable: true,
    enumerable: true,
    get: () =>
      // STAND-IN (Christian rewrites)
      S().phase === 'seated'
        ? 'The long table, full. Steam off the roasters, twelve conversations, one empty chair.'
        : 'The Exposition Building at the fairgrounds, rented for a Saturday. One long table set for twelve. A hand-lettered sign: NEIGHBORS’ FEAST. EVERYONE WHO COMES, EATS.',
  });
  HOOK.zone = (F, x, y) => (F.r4 ? (y >= 4 && y <= 8 ? 'THE LONG TABLE' : 'NEIGHBORS’ FEAST') : null);
  HOOK.layout = function (F, c) {
    const R = F.R,
      set = (x, y, t) => {
        if (R[y] && R[y][x] === '.') R[y][x] = t;
      };
    set(2, 1, 'r4_index');
    set(3, 1, 'r4_index');
    for (let x = 6; x <= 10; x++) set(x, 1, 'r4_serve');
    for (let x = 12; x <= 14; x++) set(x, 1, 'r4_school');
    for (let x = 3; x <= 13; x++) set(x, 6, 'r4_tab');
    for (const x of Object.values(SEATX)) {
      set(x, 5, 'r4_chN');
      set(x, 7, 'r4_chS');
    }
    set(14, 6, 'r4_empty');
    for (let y = 8; y <= 10; y++) set(1, y, 'r4_pegs');
    set(15, 9, 'r4_ribbon');
    set(15, 10, 'r4_ribbon');
    set(3, 12, 'r4_welcome');
    set(4, 12, 'r4_welcome');
    set(5, 12, 'r4_lemon');
    set(10, 12, 'r4_chart');
    F.npcs = [];
    const here = (x, y) => G && G.inside && G.inside.x === x && G.inside.y === y;
    const mingle = () => S().phase !== 'seated';
    for (const id of HOUSE.concat(NEIGH)) {
      const p = P[id];
      // standing, before supper (and after a match, beside their new friend)
      F.npcs.push({
        x: p.at[0],
        y: p.at[1],
        folk: p.folk,
        name: p.name,
        r4: id,
        when: () => mingle() && !(p.after_at && S().click[id]) && !here(p.at[0], p.at[1]),
        talk: () => talk(id),
      });
      if (p.after_at)
        F.npcs.push({
          x: p.after_at[0],
          y: p.after_at[1],
          folk: p.folk,
          name: p.name,
          r4: id,
          when: () => mingle() && !!S().click[id] && !here(p.after_at[0], p.after_at[1]),
          talk: () => talk(id),
        });
    }
    // at the table: the House on the far side, the neighbors you seated across from them
    for (const hid of HOUSE) {
      const x = SEATX[hid];
      F.npcs.push({
        x,
        y: 5,
        folk: P[hid].folk,
        name: P[hid].name,
        r4: hid,
        when: () => !mingle(),
        talk: () => pair(hid),
      });
      const slot = {
        x,
        y: 7,
        r4: 'seat',
        when: () => !mingle() && !!S().seats[hid],
        talk: () => pair(hid),
      };
      Object.defineProperty(slot, 'folk', { get: () => (P[S().seats[hid]] || P.farmer).folk });
      Object.defineProperty(slot, 'name', { get: () => (P[S().seats[hid]] || P.farmer).name });
      F.npcs.push(slot);
    }
    F.r4 = true;
  };

  // ---------- talking, before supper ----------
  function talk(id) {
    const s = S(),
      p = P[id];
    if (id === 'girl' && !s.greeted) return greet();
    const k = s.talks[id] || 0;
    s.talks[id] = k + 1;
    save();
    if (s.click[id] || (isHouse(id) && NEIGH.some(n => MATCH[n] === id && s.click[n]))) {
      const A = p.after;
      return say(A[k % A.length]);
    }
    if (k === 0) return say(p.first);
    if (k === 1) return say(p.view);
    if (k === 2 || !s.tags[id]) {
      s.tags[id] = 1;
      save();
      // STAND-IN (Christian rewrites)
      return say(p.detail.concat([['', '(You’ll remember that for the seating chart.)']]));
    }
    return say([[p.name, p.small]].concat(k % 2 ? p.view.slice(0, 1) : []));
  }
  function greet() {
    const s = S();
    s.greeted = 1;
    save();
    // STAND-IN (Christian rewrites)
    say([
      [
        'Girl of the House',
        'Hi! You live here, right? We just moved. It’s our first Neighbors’ Feast in Antigo.',
      ],
      [
        'Girl of the House',
        'Our custom: each of us sits across from a neighbor we’ve never met. But we don’t know who anybody is yet.',
      ],
      [
        'Girl of the House',
        'Could you do the seating chart? It’s on the easel by the door. Talk to people first. You’ll seat them better.',
      ],
    ]);
  }

  // ---------- the seating chart ----------
  function chart(sel) {
    const s = S();
    if (!s.greeted)
      return say(
        [
          [
            '',
            'A seating chart on butcher paper: a long table, five names on one side, five blank places on the other.',
          ],
        ],
        greet
      );
    const seated = s.phase === 'seated';
    const opts = HOUSE.map(hid => ({
      t: 'Across from the ' + P[hid].short + ': ' + (s.seats[hid] ? P[s.seats[hid]].short : '—'),
      f: () => (seated ? chart(HOUSE.indexOf(hid)) : pickFor(hid)),
    }));
    const full = HOUSE.every(h => s.seats[h]);
    // STAND-IN (Christian rewrites)
    if (!seated && full) opts.push({ t: 'Ring the bell: supper', f: ring });
    if (!seated && HOUSE.some(h => s.seats[h]))
      opts.push({ t: 'Clear the chart', f: () => ((s.seats = {}), save(), chart(0)) });
    opts.push({ t: 'Done' });
    bigAsk(
      seated
        ? 'SEATING CHART · TALK TO EACH PAIR'
        : s.sittings
          ? 'SEATING CHART · SECOND SITTING'
          : 'SEATING CHART',
      [],
      opts,
      { kind: 'chart' }
    );
    if (sel != null) DLG.sel = sel;
  }
  function pickFor(hid) {
    const s = S();
    const opts = NEIGH.map(nid => {
      const at = HOUSE.find(h => s.seats[h] === nid);
      return {
        // short enough for one row on a 390 px phone; ↔ marks someone already seated elsewhere
        t: (at && at !== hid ? '↔ ' : '') + P[nid].short + (s.tags[nid] ? ' · ' + P[nid].tag : ''),
        f: () => {
          for (const h of HOUSE) if (s.seats[h] === nid) delete s.seats[h];
          s.seats[hid] = nid;
          save();
          chart(HOUSE.indexOf(hid));
        },
      };
    });
    opts.push({ t: 'Nobody yet', f: () => (delete s.seats[hid], save(), chart(HOUSE.indexOf(hid))) });
    // STAND-IN (Christian rewrites)
    bigAsk(
      'Across from the ' + P[hid].name + '?',
      [s.tags[hid] ? 'You know: ' + P[hid].tag + '.' : 'You haven’t really talked with them yet.'],
      opts
    );
  }
  function ring() {
    const s = S();
    s.phase = 'seated';
    s.heard = {};
    s.newIdx = [];
    save();
    // STAND-IN (Christian rewrites). The quiet minute, kept by each in their own way: shown, not explained.
    say([
      [
        '',
        'You ring the little brass bell on the easel. Chairs scrape. Coats go over chair backs. Everyone finds their card.',
      ],
      ['Host', 'Before we eat: a minute of quiet, our way. Pray if you pray. Think if you think.'],
      [
        '',
        'The Grandmother crosses herself. The welder bows his head, lips moving. The farmer folds his hands. The nurse looks at the clock. The House sits very still.',
      ],
      ['Host', 'Thank you. Eat. Talk to the person across from you. That’s the whole custom.'],
      ['', '(Talk to each pair at the table.)'],
    ]);
  }
  function pair(hid) {
    const s = S(),
      nid = s.seats[hid];
    if (!nid) return;
    const H = P[hid],
      N = P[nid];
    // STAND-IN (Christian rewrites)
    if (s.heard[hid])
      return say([['', H.short + ' and ' + N.short + ' are deep in it. Better not interrupt twice.']]);
    s.heard[hid] = 1;
    let lines;
    if (MATCH[nid] === hid) {
      lines = SCENE[nid].slice();
      if (!s.click[nid]) {
        s.click[nid] = 1;
        s.index.push(nid);
        s.newIdx.push(nid);
        lines.push(['', '(Something real passed between them. The Keeper will want it in the Index.)']);
      } else
        lines = [['', 'They pick up where they left off last time, as if no time had passed.']].concat(
          lines.slice(-2)
        );
    } else {
      lines = [
        [N.name, N.small],
        [H.name, H.small],
        ['', STIFF[(HOUSE.indexOf(hid) + NEIGH.indexOf(nid) + s.sittings) % STIFF.length]],
      ];
    }
    save();
    const done = HOUSE.every(h => s.heard[h]);
    say(lines, done ? closing : null);
  }
  function closing() {
    const s = S();
    const fresh = s.newIdx.slice();
    // STAND-IN (Christian rewrites)
    say(
      [
        [
          '',
          'The pie goes around: apple, and one the farmer’s wife sent, which nobody can name and everybody finishes.',
        ],
        ['Keeper of the Index', 'Results go in the Index. Here is what tonight added.'],
      ],
      () => {
        const list = fresh.length
          ? fresh.map(k => ENTRY[k])
          : ['Nothing new tonight. Polite talk, good food. That is a result too. —Keeper'];
        showIndex(list, 'TONIGHT · THE INDEX', () => {
          s.phase = 'mingle';
          s.heard = {};
          s.newIdx = [];
          s.sittings++;
          s.seats = {};
          save();
          const all = NEIGH.every(n => s.click[n]);
          say(
            all
              ? [
                  [
                    '',
                    'The tables are cleared. People stay standing in new knots, still talking: farmer and Host, Gran and Elder, nurse and Keeper, welder and Son, parent and Girl.',
                  ],
                  ['Host', 'Every one of them. In one town, in one winter. ...And still one empty chair.'],
                ]
              : [
                  [
                    '',
                    'The tables are cleared for a second sitting: coffee and the rest of the pie. The chart is blank again, if you want to try other seats.',
                  ],
                ]
          );
        });
      }
    );
  }
  function showIndex(list, head, after, page) {
    const pages = Math.max(1, Math.ceil(list.length / 2));
    const pg = Math.min(page || 0, pages - 1);
    const opts = [];
    if (pg < pages - 1) opts.push({ t: 'Next page', f: () => showIndex(list, head, after, pg + 1) });
    if (pg > 0) opts.push({ t: 'Back a page', f: () => showIndex(list, head, after, pg - 1) });
    opts.push({ t: 'Close the book', f: () => after && after() });
    bigAsk(head, [], opts, { kind: 'index', list, page: pg, head });
  }

  // ---------- looking at things ----------
  function welcome() {
    const s = S();
    // STAND-IN (Christian rewrites). The facts on it are real (header); the card and the AI summary are invented.
    const body = [
      'The Keeper’s hand: “From an AI summary. Checking each line.”',
      '✓ Antigo counts its years from 1878.',
      '✓ Langlade County grows more seed potatoes than any county in Wisconsin.',
      '✓ Antigo silt loam, the soil under it, is the state soil (1983).',
      s.fixed
        ? '✓ The first train, Aug. 15, 1881, was met with a great barrel of LEMONADE. (BEER crossed out. 1922 History, p. 26.)'
        : '? The first train came in 1881, and the town met it with a barrel of beer.',
    ];
    const opts = [];
    if (!s.fixed) opts.push({ t: 'Something here is wrong', f: correct });
    opts.push({ t: 'Done' });
    bigAsk('WHAT WE LEARNED ABOUT ANTIGO', body, opts);
  }
  function correct() {
    const s = S();
    // STAND-IN (Christian rewrites)
    if (!s.notes.lemonade)
      return say([
        ['', 'The beer line sounds wrong to you. But you’d want the real page before you said so.'],
        [
          '',
          'The museum’s railroad room keeps a framed page from the 1922 History about that first train. (Historical Society Museum, in PLACES on the map.)',
        ],
      ]);
    s.fixed = 1;
    // Tested, failed, kept: the AI's wrong card stays in the Index, struck through, above the correction
    if (!s.index.includes('beer')) s.index.push('beer');
    if (!s.index.includes('lemonade')) s.index.push('lemonade');
    save();
    say([
      [
        '',
        'You tell the Host: the 1922 History, page 26. August 15, 1881. “Antigo was then a strong temperance village.” A great barrel of lemonade.',
      ],
      ['Host', 'Lemonade. ...The summary was so sure of itself.'],
      ['Night-shift nurse', 'Your robot made it up?'],
      [
        'Host',
        'It filled a gap with what was likely. Most towns would have had beer. Antigo didn’t. That’s why you check the real page.',
      ],
      [
        'Host',
        'It saved me a month of reading and cost me one wrong line. I’ll keep using it. I’ll keep checking.',
      ],
      ['Night-shift nurse', 'Or you could just read.'],
      ['Seed-potato farmer', 'Temperance village. My grandfather would have liked you people.'],
      [
        '',
        'The Host draws one line through BEER, writes LEMONADE and the page number, and fills the jug. The Keeper copies both into the Index: the wrong card stays, struck through.',
      ],
    ]);
  }
  function emptyChair() {
    const s = S();
    s.seen = 1;
    save();
    const L = doorLines('look');
    // STAND-IN (Christian rewrites). Stage 1: just an empty chair, which is the point.
    bigAsk(
      'THE CHAIR AT THE HEAD',
      L || [
        'One more place is set at the head of the table: a clean plate, a cup, a folded napkin. Nobody sits there.',
      ],
      [
        {
          t: 'Ask about it',
          f: () =>
            say(
              doorLines('ask') || [
                [
                  'Elder of the House',
                  'Our grandfathers set a place for the stranger who hasn’t come yet. We do the same. Anyone may take it who comes as a neighbor.',
                ],
                [
                  'Elder of the House',
                  'If something comes that wants worship instead of supper, we have a word for that. The Basilisk. It doesn’t get the chair.',
                ],
              ]
            ),
        },
        { t: 'Sit in it', f: sitChair },
        { t: 'Leave it' },
      ]
    );
  }
  function sitChair() {
    const s = S();
    s.sat = 1;
    save();
    // STAND-IN (Christian rewrites)
    say(
      doorLines('sit') || [
        ['', 'You sit. The plate is clean and cold. From here you can see the whole table.'],
        ['Girl of the House', 'That one’s for somebody who hasn’t come yet. You’re already here.'],
        ['', 'You get up. The chair stays empty.'],
      ]
    );
  }
  function doorLines(step) {
    for (const h of DRAFT_SOUTH_FEAST.door.hooks.slice())
      try {
        const r = h(S(), step);
        if (r && r.length) return r.map(l => (typeof l === 'string' ? ['', l] : l));
      } catch (e) {}
    return null;
  }

  HOOK.look = function (F, x, y, t, n) {
    if (!F.r4) return false;
    if (n) return false; // people answer for themselves
    const real = typeof roomT === 'function' ? roomT(F, x, y) : t;
    const s = S();
    // STAND-IN (Christian rewrites): every line below
    switch (real) {
      case 'r4_chart':
        chart(0);
        return true;
      case 'r4_index':
        showIndex(idxEntries(), 'THE INDEX · TOWN VOLUME');
        return true;
      case 'r4_welcome':
        welcome();
        return true;
      case 'r4_empty':
        emptyChair();
        return true;
      case 'r4_lemon':
        say([
          s.fixed
            ? [
                '',
                'A jug of lemonade, in December. Taped to it: “Aug. 15, 1881. A strong temperance village. (1922 History, p. 26.)”',
              ]
            : ['', 'A glass jug of lemonade, in December. Nobody has said why.'],
        ]);
        return true;
      case 'r4_serve':
        say([
          [
            '',
            'The potluck: the farmer’s cheesy potatoes, the Grandmother’s kolaches (apricot, poppy seed), the welder’s venison chili, the nurse’s store-bought vegetable tray (“I’m honest about it”).',
          ],
          [
            '',
            'The parent’s lentil salad, labeled. The House brought brown bread, plain boiled potatoes, and honey from the summer school’s hives. Nothing fancy. On purpose.',
          ],
        ]);
        return true;
      case 'r4_school':
        say([
          [
            '',
            'The summer school’s table. A bee frame behind glass. A hand-drawn chart: CLOVER STRIP against LAWN, six weeks of tally marks, clover winning.',
          ],
          [
            '',
            'A small grey box with wires: the Host’s humidity sensor. And a steel anchor, welded, the beads a little lumpy. A card in a boy’s hand: “first one”.',
          ],
        ]);
        return true;
      case 'r4_pegs':
        say([
          [
            '',
            'Five long black wool coats with white collars, all in a row, between the parkas. Somebody has hung a blaze-orange hunting coat right in the middle of them.',
          ],
        ]);
        return true;
      case 'r4_ribbon':
        say([
          [
            '',
            'Blue and red ribbons still pinned up from the county fair: July 30 to August 2, its 140th year. This hall’s own summer.',
          ],
        ]);
        return true;
      case 'r4_tab':
        say([
          s.phase === 'seated'
            ? [
                '',
                'Plates going around, elbows, steam. Down the middle, a plain linen runner with a fish stitched on it.',
              ]
            : [
                '',
                'A long table, plain linen, twelve places. A fish stitched in the middle of the runner. No cross: the House avoids it. The Grandmother noticed.',
              ],
        ]);
        return true;
      case 'r4_chN':
      case 'r4_chS':
        say([
          ['', s.phase === 'seated' ? 'Taken.' : 'A folding chair with a place card on it, still blank.'],
        ]);
        return true;
    }
    return false;
  };

  // ---------- drawing: the hall's own things, in code, the #1a1410 outline, no text ----------
  function o(X, Y, x, y, w, h, c) {
    qp(K, X + x - 1, Y + y - 1, w + 2, h + 2);
    qp(c, X + x, Y + y, w, h);
  }
  extend('roomProp', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r4 || typeof t !== 'string' || t.slice(0, 3) !== 'r4_') return next(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24,
      s = S(),
      seated = s.phase === 'seated',
      sh = () => qp('rgba(0,0,0,.22)', X + 1, Y + 19, 22, 4);
    switch (t) {
      case 'r4_index': {
        // a plain shelf of black-bound volumes, one red ribbon marker, a closed laptop on top
        sh();
        o(X, Y, 1, -14, 22, 34, '#5a3a22');
        for (let r = 0; r < 3; r++) {
          qp('#3a2414', X + 2, Y - 2 + r * 10, 20, 1);
          for (let i = 0; i < 6; i++)
            qp(i === 3 && x === 3 && r === 1 ? '#2a3a6a' : '#1e1c22', X + 3 + i * 3, Y - 10 + r * 10, 2, 8);
        }
        if (x === 2) qp('#a8281f', X + 12, Y + 6, 1, 5);
        if (x === 3) {
          o(X, Y, 5, -19, 14, 4, '#8a8f98');
          qp('#5a5f68', X + 6, Y - 16, 12, 1);
        }
        break;
      }
      case 'r4_serve': {
        // the potluck: a long folding table, a roaster, kolaches, a pot of chili, bread, a honey jar
        sh();
        o(X, Y, 0, 2, 24, 14, '#e8e4dc');
        qp('#c8c4bc', X, Y + 13, 24, 3);
        const k = x - 6;
        if (k === 0) {
          o(X, Y, 3, 0, 18, 9, '#8a8f98');
          qp('#e8c070', X + 5, Y + 1, 14, 3);
        } else if (k === 1) {
          o(X, Y, 2, 3, 20, 8, '#c8904a');
          for (let i = 0; i < 4; i++) qp(i % 2 ? '#e8a030' : '#3a2a3a', X + 4 + i * 5, Y + 5, 3, 3);
        } else if (k === 2) {
          o(X, Y, 4, 0, 16, 10, '#5a2a1a');
          qp('#8a3a1a', X + 5, Y + 1, 14, 3);
        } else if (k === 3) {
          o(X, Y, 3, 4, 8, 6, '#8a5a2a');
          o(X, Y, 13, 4, 8, 6, '#8a5a2a');
          o(X, Y, 9, -1, 5, 6, '#e8b030');
        } else {
          o(X, Y, 3, 3, 18, 8, '#4f7a3a');
          for (let i = 0; i < 5; i++)
            qp(['#e84a3a', '#f08a30', '#e8e4dc', '#4f7a3a', '#e8c030'][i], X + 5 + i * 3, Y + 5, 2, 2);
        }
        if (seated)
          for (let i = 0; i < 2; i++) {
            const k2 = (frame / 7 + i * 9 + x * 5) % 16;
            qp('rgba(255,255,255,' + (0.5 - k2 / 34) + ')', X + 8 + i * 6, Y - 2 - k2, 2, 2);
          }
        break;
      }
      case 'r4_school': {
        // summer school: a bee frame, a tally chart, the sensor box, a welded anchor
        sh();
        o(X, Y, 0, 4, 24, 12, '#c8b898');
        const k = x - 12;
        if (k === 0) {
          o(X, Y, 3, -10, 18, 14, '#a8783a');
          for (let r = 0; r < 3; r++)
            for (let i = 0; i < 4; i++)
              qp((r + i) % 3 ? '#e8b030' : '#c88a20', X + 5 + i * 4 + (r % 2) * 2, Y - 8 + r * 4, 3, 3);
        } else if (k === 1) {
          o(X, Y, 3, -12, 18, 16, '#f4f0e6');
          for (let i = 0; i < 5; i++) qp('#4f7a3a', X + 5 + i * 3, Y + 2 - (i + 2) * 2, 2, (i + 2) * 2);
          qp('#a8a49a', X + 4, Y + 2, 16, 1);
          o(X, Y, 18, -10, 1, 6, '#c8c4bc');
        } else {
          o(X, Y, 2, 0, 7, 5, '#6a6e76');
          qp('#3ab06a', X + 3, Y + 1, 1, 1);
          qp('#a8281f', X + 9, Y + 2, 4, 1);
          // the anchor
          qp(K, X + 15, Y - 11, 3, 15);
          qp('#9a9ea6', X + 16, Y - 10, 1, 13);
          qp(K, X + 12, Y - 7, 9, 3);
          qp('#9a9ea6', X + 13, Y - 6, 7, 1);
          qp(K, X + 11, Y, 11, 3);
          qp('#9a9ea6', X + 12, Y + 1, 9, 1);
          qp('#9a9ea6', X + 12, Y - 1, 1, 1);
          qp('#9a9ea6', X + 20, Y - 1, 1, 1);
        }
        break;
      }
      case 'r4_tab': {
        // the long table: wood, a linen runner, place settings; supper when seated; a fish at the middle
        o(X, Y, 0, 2, 24, 18, '#b88a58');
        qp('#9a6e40', X, Y + 17, 24, 3);
        qp('#f4f0e6', X, Y + 8, 24, 6);
        if (x === 8) {
          qp('#3a4a6a', X + 7, Y + 10, 8, 1);
          qp('#3a4a6a', X + 7, Y + 12, 8, 1);
          qp('#3a4a6a', X + 6, Y + 11, 1, 1);
          qp('#3a4a6a', X + 15, Y + 9, 1, 5);
          qp('#3a4a6a', X + 16, Y + 8, 1, 1);
          qp('#3a4a6a', X + 16, Y + 14, 1, 1);
        }
        const place = Object.values(SEATX).includes(x);
        if (place)
          for (const py of [3, 15]) {
            qp(K, X + 6, Y + py - 1, 12, 6);
            qp('#f8f8f4', X + 7, Y + py, 10, 4);
            if (seated)
              qp(['#e8c070', '#8a3a1a', '#4f7a3a', '#c8904a'][(x + py) % 4], X + 10, Y + py + 1, 4, 2);
          }
        if (x === 13) {
          // the clean plate at the head, for the empty chair
          qp(K, X + 15, Y + 8, 8, 6);
          qp('#ffffff', X + 16, Y + 9, 6, 4);
        }
        if (seated && !place && x !== 8 && x !== 13) {
          o(X, Y, 6, 4, 12, 6, x % 2 ? '#8a8f98' : '#c8904a');
          const k2 = (frame / 6 + x * 7) % 18;
          qp(
            'rgba(255,255,255,' + (0.5 - k2 / 40) + ')',
            X + 11 + Math.round(Math.sin((frame + x * 20) / 14) * 1.5),
            Y + 2 - k2,
            2,
            2
          );
        }
        break;
      }
      case 'r4_chN':
      case 'r4_chS':
      case 'r4_empty': {
        // a taken chair is hidden by whoever sits in it
        if (seated && t === 'r4_chN') break;
        if (seated && t === 'r4_chS' && HOUSE.some(h => SEATX[h] === x && s.seats[h])) break;
        // grey folding chairs (the county hall's); the empty one has its napkin folded on the seat
        sh();
        o(X, Y, 6, t === 'r4_chS' ? 8 : 4, 12, 9, '#8a8e96');
        qp('#6a6e76', X + 6, Y + (t === 'r4_chS' ? 15 : 11), 12, 2);
        o(X, Y, 6, t === 'r4_chS' ? 17 : -2, 12, 3, '#6a6e76');
        if (t === 'r4_empty') {
          qp(K, X + 9, Y + 5, 6, 5);
          qp('#f4f0e6', X + 10, Y + 6, 4, 3);
        }
        break;
      }
      case 'r4_pegs': {
        // a peg rail: long black coats with white collars among the parkas; one blaze orange
        qp(K, X + 1, Y - 10, 3, 32);
        qp('#8a5a2a', X + 2, Y - 9, 1, 30);
        const cs =
          y === 8 ? ['#1e1c22', '#3a5a8a'] : y === 9 ? ['#1e1c22', '#f06a10'] : ['#1e1c22', '#1e1c22'];
        cs.forEach((c, i) => {
          const cy = Y - 8 + i * 12;
          qp(K, X + 3, cy - 1, 9, 12);
          qp(c, X + 4, cy, 7, 10);
          if (c === '#1e1c22') qp('#f0ece2', X + 4, cy, 7, 2);
          else qp(shade(c, 0.15), X + 4, cy + 8, 7, 2);
        });
        break;
      }
      case 'r4_ribbon': {
        // the county fair's ribbons, left up: rosettes on a corkboard (no letters)
        o(X, Y, 14, -10, 8, 30, '#b88a5a');
        const c = y === 9 ? ['#2a5ad8', '#c83a3a'] : ['#2a5ad8', '#e8c030'];
        c.forEach((cc, i) => {
          const cy = Y - 6 + i * 12;
          qp(K, X + 15, cy - 1, 6, 6);
          qp(cc, X + 16, cy, 4, 4);
          qp('#ffffff', X + 17, cy + 1, 2, 2);
          qp(cc, X + 16, cy + 5, 1, 4);
          qp(cc, X + 19, cy + 5, 1, 4);
        });
        break;
      }
      case 'r4_welcome': {
        // a small table: the welcome card on a stand, a bowl of blank name tags
        sh();
        o(X, Y, 1, 4, 22, 12, '#b88a58');
        if (x === 3) {
          o(X, Y, 6, -6, 12, 10, s.fixed ? '#f4f0e6' : '#f4f0e6');
          for (let i = 0; i < 4; i++) qp('#6a6a78', X + 8, Y - 4 + i * 2, 8 - (i % 2) * 3, 1);
          if (!s.fixed) qp('#c83a3a', X + 16, Y + 1, 1, 1);
          else qp('#3a7a3a', X + 16, Y + 1, 1, 1);
        } else {
          o(X, Y, 5, 0, 14, 6, '#4a7a8a');
          for (let i = 0; i < 3; i++) qp('#f4f0e6', X + 7 + i * 4, Y + 1, 3, 2);
        }
        break;
      }
      case 'r4_lemon': {
        // a glass jug of lemonade (in December)
        sh();
        o(X, Y, 1, 4, 22, 12, '#b88a58');
        o(X, Y, 8, -6, 8, 12, '#e8e070');
        qp('#f4f0a0', X + 9, Y - 5, 2, 8);
        qp('#c8c098', X + 8, Y - 7, 8, 1);
        o(X, Y, 16, -3, 2, 5, '#d8d4c4');
        break;
      }
      case 'r4_chart': {
        // the easel: butcher paper with the table drawn on it, a little brass bell on the ledge
        sh();
        qp(K, X + 4, Y - 14, 2, 34);
        qp(K, X + 18, Y - 14, 2, 34);
        qp('#8a5a2a', X + 5, Y - 13, 1, 32);
        qp('#8a5a2a', X + 18, Y - 13, 1, 32);
        o(X, Y, 3, -16, 18, 20, '#efe6cf');
        qp('#b88a58', X + 6, Y - 8, 12, 4);
        for (let i = 0; i < 5; i++) {
          qp('#1e1c22', X + 6 + i * 3, Y - 11, 2, 2);
          qp(s.seats[HOUSE[i]] ? '#4a7a8a' : '#c8c0a8', X + 6 + i * 3, Y - 3, 2, 2);
        }
        qp(K, X + 2, Y + 4, 20, 3);
        qp('#8a5a2a', X + 3, Y + 5, 18, 1);
        o(X, Y, 15, 0, 4, 4, '#d8a830');
        break;
      }
    }
  });
  // seated neighbors face the table (their backs to you, the House's faces toward you)
  extend('roomPaint', function (next, Fm, ...a) {
    faceUp = !!(Fm && Fm.r4 && S().phase === 'seated');
    try {
      return next(Fm, ...a);
    } finally {
      faceUp = false;
    }
  });
})();

/* ART WAITING (one hyper-specific ChatGPT prompt; the brief's art parameters; attach unwritten/assets/townfolk/townsman.png
as the reference for grid, scale and outline):
"Pixel art character sprite sheet in the style of a 1994 Super Nintendo JRPG (Final Fantasy VI townsfolk), crisp
1-pixel dark outline #1a1410 on every shape, no anti-aliasing, no blur, no gradients, flat 3-tone shading, at most 16
colours per figure. Flat magenta background #ff00ff. A 4 x 4 grid of cells exactly matching the attached reference sheet's
cell size and figure height (adult); rows facing down, left, right, up; columns stand, step left, stand, step right; feet
on one baseline 2 px above each cell's bottom; left and right rows exact mirrors. The figure: a man of about 40, lean and
upright, in a long plain black wool overcoat to mid-shin (#1e1c22, shade #121014, light #34303a) buttoned to the neck,
a crisp white linen collar showing at the throat (#f0ece2), black trousers, plain black boots, short dark brown hair
(#3a2a20), a short trimmed beard, warm skin (#d9a77c), empty hands at his sides. Austere and tidy, no jewelry, no
cross, no hat, no buttons that shine. No text, letters, numbers, logos, symbols, watermarks or borders. One image." */
