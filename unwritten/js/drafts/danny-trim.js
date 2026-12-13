'use strict';
// =====================================================================
//  DRAFT danny-trim (game bots, Dec 13, 2026; proposal 24). Hidden: loads only with ?draft=danny-trim.
//  Christian asked: "Can we cut Danny's lines a lot or revise them?" This draft is a much shorter Danny for him to read.
//  Danny is real (the instructor at UMA) and agreed to appear, first name only, as the game's health and fitness expert.
//
//  WHAT IT DOES (only with the flag; the public game and saves are unchanged without it)
//   - One greeting for everyone, one tip (the breathing rule from claude/kinesiology-danny.md), no goodbye speech.
//   - The join is one line. Joining, the party, flags and saves work exactly as before (recruitLine -> partyJoin).
//   - Cuts the return-nudges ("Getting good is mostly just coming back.", "Again tomorrow.", "Come train sometime."),
//     the business pitch ("Beginners are always welcome."), and the claim that he owns UMA (TEAMS: "owners").
//   - Side by side, with counts: js/drafts/danny-trim.md.
//
//  HOW TO REACH IT: NEW GAME > THE STORY or EXPLORE TOWN, then walk west on Fifth to UMA (832 Fifth Ave) and in the door;
//  Danny is at the front desk. The heavy bag (a practice fight) is on the mats.
//
//  Every revised line below is marked // STAND-IN (Christian rewrites).
// =====================================================================
(function () {
  const DT = {
    // the greeting, both modes
    hello: 'Danny: Welcome to UMA. Mats up here, weights downstairs.', // STAND-IN (Christian rewrites)
    // the one tip: Floyd & Thompson ch. 12, "breathe; don't hold it" (kinesiology-danny.md, section 3)
    tip: 'Breathe out on the effort, in on the way back.', // STAND-IN (Christian rewrites)
    // the join, THE STORY only
    join: ['Count me in.'], // STAND-IN (Christian rewrites)
    // waiting at the Fig Tree once he has joined
    base: 'Ready when you are.', // STAND-IN (Christian rewrites)
    // the heavy bag practice fight
    bagIntro: 'Danny: "Press A as you land."', // STAND-IN (Christian rewrites)
    bagFreed: 'Danny: "Good."', // STAND-IN (Christian rewrites)
  };

  // ---- talking to Danny at the front desk (replaces npcs.js dannyTalk and the hooks.js RPG layer, under the flag)
  extend('dannyTalk', function (next, back) {
    back = back || (() => {});
    const story = typeof isRPG === 'function' && isRPG(),
      canJoin = story && !partyHas('danny');
    const opts = [];
    if (canJoin) opts.push({ t: 'Train with us? (join)', f: recruitLine('danny', DT.join) });
    opts.push({ t: story ? 'Any tips?' : 'ANY TIPS?', f: () => sayFace('danny', [['Danny', DT.tip]], back) });
    opts.push({ t: story ? 'See you around' : 'SEE YOU AROUND', f: back });
    return askFace('danny', DT.hello, opts);
  });

  // ---- waiting on the Fig Tree's main floor (basecrowd.js)
  if (typeof BASE_SPOTS !== 'undefined' && BASE_SPOTS.danny) BASE_SPOTS.danny.line = DT.base;

  // ---- the heavy bag (data_foes.js FOES.heavybag; the formation f_heavybag uses it)
  if (typeof FOES !== 'undefined' && FOES.heavybag) {
    FOES.heavybag.intro = [FOES.heavybag.intro[0], DT.bagIntro];
    FOES.heavybag.freed = DT.bagFreed;
  }

  // ---- his skills: the quoted words come out of the menu text (data_core.js)
  if (typeof SKILLS !== 'undefined') {
    if (SKILLS.coach) SKILLS.coach.desc = 'An ally acts sooner, and harder.'; // STAND-IN (Christian rewrites)
    if (SKILLS.spot) SKILLS.spot.desc = 'Takes the hits meant for an ally for three turns.'; // STAND-IN (Christian rewrites)
  }

  // ---- the team bonus said he owns UMA; the docs only say he is the instructor
  if (typeof TEAMS !== 'undefined') {
    const t = TEAMS.find(x => x.name === 'NEIGHBORS ON FIFTH');
    if (t) t.desc = 'Two Fifth Avenue neighbors: everyone DEF +10%.'; // STAND-IN (Christian rewrites)
  }

  // ---- battle narration when a TECHNIQUE input misses: about the player's thumbs, not the real Danny
  if (typeof bmsg === 'function') {
    const SWAP = {
      'Danny fumbles the combination.': 'The combination slips.', // STAND-IN (Christian rewrites)
      'Too slow. Danny falls back on the basics.': 'Too slow. Back to the basics.', // STAND-IN (Christian rewrites)
    };
    extend('bmsg', function (next, text, opt) {
      return next(Object.prototype.hasOwnProperty.call(SWAP, text) ? SWAP[text] : text, opt);
    });
  }

  window.DRAFT_DANNY_TRIM = DT; // for the test script and for Christian's rewrite
})();
