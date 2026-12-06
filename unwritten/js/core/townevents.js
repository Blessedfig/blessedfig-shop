// ---------- Town events on the real calendar (Dec 1, 2026) ----------
// Christian: put the chili cook-off downtown in the game for the next week, lined up with the real town schedule.
// Dates come from the Antigo/Langlade County Chamber's 2026 events page and the county's events calendar (langladecounty.org).
// The game reads the player's real clock in Antigo time. In the week before an event a Chamber volunteer stands on Fifth Avenue
// with the news; on the day, cook-off booths line the 800 and 900 blocks. Test any day with ?event=chili (day) or ?event=chili-soon.
const TOWN_EVENTS = [
  {
    id: 'chili26',
    name: 'Red Hot Chili Peppers Chili Cook-off',
    day: '2026-12-02',
    from: 8,
    to: 17.5,
    lead: 7,
    soon: [
      'The Chili Cook-off is Wednesday, December 2! Booths go up on Fifth Avenue at 8 in the morning.',
      'Two divisions: Traditional, and Roughneck, which means anything goes. Every team cooks one roaster, right here on the street.',
      'Stick around after. The Makers and Farmers Night Market runs 3 to 7, and the Christmas parade goes down Fifth Avenue at 6:30.',
    ],
    live: [
      'Welcome to the Chili Cook-off! Sampling starts late in the afternoon, but the booths are cooking all day.',
      'The Christmas parade comes down Fifth Avenue at 6:30 tonight. Dress warm. It always feels about ten degrees colder than it is.',
    ],
  },
  {
    id: 'market26',
    name: 'Makers and Farmers Night Market',
    day: '2026-12-02',
    from: 15,
    to: 19,
    at: '902 5TH AVE',
  },
  { id: 'parade26', name: 'Holiday Christmas Parade', day: '2026-12-02', from: 18.5, to: 19.5 },
];
function antigoNow() {
  // the player's clock, read as Antigo (Central) time
  try {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Chicago',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23',
      })
        .formatToParts(new Date())
        .map(x => [x.type, x.value])
    );
    return { day: `${p.year}-${p.month}-${p.day}`, hr: +p.hour + +p.minute / 60 };
  } catch (e) {
    const d = new Date();
    return { day: d.toISOString().slice(0, 10), hr: d.getHours() };
  }
}
function eventState(ev) {
  // 'live' on the day (an hour early to set up, until the parade ends), 'soon' in the lead-up week, else null
  const q = new URLSearchParams(location.search).get('event');
  if (q === ev.id.replace(/\d+$/, '')) return 'live';
  if (q === ev.id.replace(/\d+$/, '') + '-soon') return 'soon';
  const n = antigoNow(),
    days = Math.round((Date.parse(ev.day) - Date.parse(n.day)) / 864e5);
  if (days === 0) return n.hr >= ev.from - 1 && n.hr < 19.5 ? 'live' : n.hr < ev.from - 1 ? 'soon' : null;
  return days > 0 && days <= (ev.lead || 0) ? 'soon' : null;
}
// ---------- Christian's store coupon hunt (Dec 1), hidden in the Palace lobby. Turned OFF Dec 6 at Christian's request. ----------
// To bring it back: put the code in REDHOT.code, set REDHOT.on = true, and restore the home-page banner sentence.
// It hangs on the antler of the second mounted deer head (lobby wall, x 4). Hints come from the cook-off volunteer and booths.
const REDHOT = { on: false, code: '', last: '2026-12-31' };
const redhotOn = () => REDHOT.on && !!REDHOT.code && antigoNow().day <= REDHOT.last;
const REDHOT_HINTS = [
  'Rumor going around: somebody hid a coupon for the bookstore on Fifth Avenue. Somewhere you go to see a picture show.',
  'Check the Palace lobby. The ones on the wall have been watching the popcorn for years.',
  'Antlers make a pretty good coat hook. Or a ticket hook.',
  'Count the deer heads in the theater lobby, left to right. The second one is wearing something.',
];
{
  const _pl = palLook;
  palLook = function (x, y) {
    if (redhotOn() && y === 36 && x === 4 && palT(x, y) === 'W') {
      const first = !G.redhot;
      G.redhot = 1;
      saveGame();
      return say(
        [
          ['', 'A mounted deer head. Somebody has hung a ticket stub on one antler.'],
          ['', 'You lift it off. On the back, in pen: ' + REDHOT.code + '.'],
          [
            '',
            'Show it at The Blessed Fig Tree, 800 Fifth Avenue, for 20% off. In the store only, good through December 31, 2026.',
          ],
        ].concat(
          first
            ? [['', 'You hang the stub back on the antler for the next person. You will remember the code.']]
            : []
        )
      );
    }
    return _pl(x, y);
  };
}
if (typeof FIG_FLOORS !== 'undefined' && FIG_FLOORS.palace) FIG_FLOORS.palace.look = palLook; // the floor keeps its own reference
// Dec 1: the lady at the front counter of the Palace (Christian: "a lady tending to the theater upfront")
window.addEventListener('load', () => {
  if (typeof TFS_IN !== 'undefined') TFS_IN.usher = 'townwoman';
}); // folksheets.js loads after this file
{
  const _pa = palAttendant;
  palAttendant = function () {
    if (!redhotOn() || G.redhot || G._ushHint) return _pa();
    G._ushHint = 1;
    say(
      [
        [
          'Attendant',
          'Welcome in! Funny thing. All week, people have been coming in to stare at our deer heads.',
        ],
        ['Attendant', 'Must be something going around at the chili cook-off.'],
      ],
      _pa
    );
  };
}
itemDef('chili_cup', {
  name: 'Cup of chili',
  kind: 'food',
  note: 'Hot, red and full of beans. From a booth at the cook-off.',
});
const CHILI_TEAMS = [
  // invented teams; no real business or person
  [
    'The Spud Brothers',
    'Traditional',
    'Antigo potatoes, diced small. Same recipe since before you were born.',
  ],
  [
    'Northwoods Night Shift',
    'Roughneck',
    'Venison, three kinds of peppers and a secret we will not be sharing.',
  ],
  ['The Lid Thieves', 'Roughneck', 'We are not saying where the lid came from.'],
  ["Gram's Kitchen", 'Traditional', 'Beans. Do not let anybody talk you out of the beans.'],
  ['Fire Hall Four-Alarm', 'Roughneck', 'Sign the waiver before you taste it. Kidding. Mostly.'],
  ['Clermont Corner Crew', 'Traditional', 'Simmered since 6 a.m. Stir slow, and nobody gets turned away.'],
];
let EV_ST,
  EV_AT = -1e9; // checked about every ten seconds, not every frame
const SIDEWALK_TEAMS = [
  // invented, like the street teams
  [
    'Front Step Fire',
    'Roughneck',
    'We set up right outside the door so the shop can keep an eye on the pot.',
  ],
  [
    'Sidewalk Simmer Society',
    'Traditional',
    'Mild, with oyster crackers. My kids would not eat it any other way.',
  ],
  ['The Heat Lamp Gang', 'Roughneck', 'Habaneros. You were warned.'],
  ['Corner Booth Grandmas', 'Traditional', 'Three grandmothers, one recipe, a great deal of arguing.'],
  ['Brick Wall Bean Co.', 'Traditional', 'Three kinds of beans, because two kinds is not a chili.'],
  ['Upstairs Neighbors', 'Roughneck', 'We live above the shop. We have been smelling this since five a.m.'],
  ['Awning Avengers', 'Roughneck', 'Brisket burnt ends. Do not tell Doreen.'],
  ['Window Display Chili', 'Traditional', 'Simmered slow, the way you are supposed to.'],
];
{
  const _ns = npcSetup;
  npcSetup = function () {
    _ns();
    let st = EV_ST;
    if (frame - EV_AT > 600 || frame < EV_AT) {
      EV_AT = frame;
      st = eventState(TOWN_EVENTS[0]);
    }
    if (st !== EV_ST) {
      for (let i = NPCS.length - 1; i >= 0; i--) if (NPCS[i].ev) NPCS.splice(i, 1);
      EV_ST = st;
    }
    if (!st || NPCS.some(n => n.ev)) return;
    if (typeof roomDoors === 'function' && BLD.some(b => /^(8|9)\d\d 5TH AVE$/.test(b.addr || '') && !b.door))
      roomDoors();
    const fronts = BLD.filter(
      b => /^(8|9)\d\d 5TH AVE$/.test(b.addr || '') && b.door && (b.face === 'N' || b.face === 'S')
    ).sort((a, b) => parseInt(a.addr) - parseInt(b.addr));
    if (!fronts.length) return;
    const spot = (b, k) => {
      const [dx, dy] = outsideDoorM(b),
        f = FDIR[b.face] || [0, 1],
        side = [-f[1], f[0]];
      let x = dx + f[0] * 2 + side[0] * k,
        y = dy + f[1] * 2 + side[1] * k;
      if (solidM(x, y)) [x, y] = freeNearM(x, y);
      return [x, y];
    };
    const host = fronts.find(b => b.addr === '902 5TH AVE') || fronts[0],
      [vx, vy] = spot(host, -2);
    NPCS.push({
      id: 'chamber',
      ev: 1,
      g: 'dad',
      x: vx,
      y: vy,
      dir: 'down',
      face0: 'down',
      hx: vx,
      hy: vy,
      r: 0,
      t: 0,
      mx: 0,
      my: 0,
      wait: 9999,
    });
    if (st !== 'live') return;
    const step = Math.max(1, Math.floor(fronts.length / CHILI_TEAMS.length));
    // Dec 1: every booth stands on the sidewalk against the shop fronts, none in the street (Christian: "they are all up by the buildings")
    const curb = (b, s) => {
      const [dx, dy] = outsideDoorM(b),
        f = FDIR[b.face] || [0, 1],
        side = [-f[1], f[0]];
      for (const o of b.face === 'N' ? [1.9, 1.6, 1.3] : [0.1, 0.4, 0.7]) {
        const x = dx + f[0] * o + side[0] * s,
          y = dy + f[1] * o + side[1] * s;
        if (!solidM(x, y)) return [x, y];
      }
      return null;
    };
    CHILI_TEAMS.forEach((tm, i) => {
      const b = fronts[Math.min(fronts.length - 1, i * step)],
        at = curb(b, -1.8) || curb(b, 1.8);
      if (!at) return;
      const [x, y] = at;
      NPCS.push({
        id: 'booth' + i,
        ev: 1,
        team: i,
        g: 'booth',
        x,
        y,
        dir: 'down',
        face0: 'down',
        hx: x,
        hy: y,
        r: 0,
        t: 0,
        mx: 0,
        my: 0,
        wait: 9999,
      });
    });
    // Dec 1 (Christian: "The vendors are usually in front of the buildings too"): sidewalk booths beside the shop doors
    const used = new Set(CHILI_TEAMS.map((_, i) => Math.min(fronts.length - 1, i * step)));
    let k = 0;
    fronts.forEach((b, j) => {
      if (used.has(j) || j % 2) return;
      const [dx, dy] = outsideDoorM(b),
        f = FDIR[b.face] || [0, 1],
        side = [-f[1], f[0]];
      let x,
        y,
        ok = false;
      for (const o of b.face === 'N' ? [1.9, 1.6, 1.3] : [0.1, 0.4, 0.7]) {
        x = dx + f[0] * o + side[0] * 1.8;
        y = dy + f[1] * o + side[1] * 1.8;
        if (!solidM(x, y)) {
          ok = true;
          break;
        }
      }
      if (!ok) return;
      NPCS.push({
        id: 'walk' + j,
        ev: 1,
        team: CHILI_TEAMS.length + k++,
        g: 'booth',
        x,
        y,
        dir: 'down',
        face0: 'down',
        hx: x,
        hy: y,
        r: 0,
        t: 0,
        mx: 0,
        my: 0,
        wait: 9999,
      });
    });
  };
}
const BOOTH_IMG = new Image();
BOOTH_IMG.src = 'assets/booth.png'; // Dec 1: ChatGPT sprites, 3 frames each (steam moves)
const TENT_IMG = new Image();
TENT_IMG.src = 'assets/booth-tent.png'; // pop-up canopy, as in photos of the real cook-off
function drawBooth(p) {
  const tent = p.n.team % 3 !== 2,
    im = tent ? TENT_IMG : BOOTH_IMG;
  if (im.complete && im.naturalWidth) {
    const f = (frame >> 4) % 3,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    const [sw, sh, dw, dh] = tent ? [73, 82, 58, 65] : [67, 61, 56, 51];
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, f * sw, 0, sw, sh, x - dw / 2, y - dh + 4, dw, dh);
    return;
  } // a folding table, a red roaster and steam, with a little team flag (drawn at the people's scale)
  const x = Math.round(p.x * T),
    y = Math.round(p.y * T) - 1,
    s = (frame >> 4) % 3,
    k = 2;
  const R = (c, a, b, w, h) => F(c, x + a * k, y + b * k, w * k, h * k);
  R('rgba(0,0,0,.25)', -11, -2, 22, 3);
  R('#8a8f98', -10, -6, 1, 6);
  R('#8a8f98', 9, -6, 1, 6);
  R('#e9e4da', -11, -8, 22, 3);
  R('#c9c2b4', -11, -6, 22, 1);
  R('#2a2320', -6, -14, 12, 2);
  R('#a8281f', -5, -12, 10, 5);
  R('#7d1c15', -5, -8, 10, 1);
  R('rgba(255,255,255,.7)', -3 + s, -18 - s, 1, 3);
  R('rgba(255,255,255,.55)', 2 - s, -20 + s, 1, 3);
  R('#5c5e64', 8, -22, 1, 14);
  R(['#e8b23a', '#2d5ba8', '#a8281f'][p.n.team % 3], 9, -22, 6, 4);
}
{
  const _dn = drawNpc;
  drawNpc = function (p) {
    if (p.n.g === 'booth') return drawBooth(p);
    return _dn(p);
  };
}
{
  const _nt = npcTalk;
  npcTalk = function (n) {
    if (!n.ev) return _nt(n);
    n.talking = true;
    const back = () => {
        n.talking = false;
      },
      ev = TOWN_EVENTS[0],
      st = EV_ST;
    const hint = redhotOn() && !G.redhot;
    if (n.id === 'chamber')
      return say(
        (st === 'live' ? ev.live : ev.soon)
          .concat(hint ? [REDHOT_HINTS[0]] : [])
          .map(l => ['Chamber volunteer', l])
          .concat(
            st === 'live' && !G.chiliCup
              ? [
                  ['', 'The volunteer hands you a little paper cup. "Sample. Don\'t tell the judges."'],
                  ['', 'You got a cup of chili.'],
                ]
              : []
          ),
        () => {
          if (st === 'live' && !G.chiliCup) {
            G.chiliCup = 1;
            bagAdd('chili_cup');
            saveGame();
          }
          back();
        }
      );
    const [team, div, line] =
      CHILI_TEAMS[n.team] || SIDEWALK_TEAMS[(n.team - CHILI_TEAMS.length) % SIDEWALK_TEAMS.length];
    return say(
      [
        ['', `${team} (${div} division)`],
        [team, line],
        ['', 'Steam rolls off the roaster into the cold air. It smells like cumin and onions and December.'],
      ].concat(hint ? [[team, REDHOT_HINTS[1 + (n.team % 3)]]] : []),
      back
    );
  };
}
