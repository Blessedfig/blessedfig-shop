/* The Great Fifth Avenue Chili Cook-Off: story text. Part 1, Dec 1, 2026.
   Set at Antigo's real yearly cook-off (the Chamber's, on Fifth Avenue, first week of December, Traditional and Roughneck
   divisions, one Nesco roaster per team, meat cooked on site, sampling at dusk, cookies at Fifth and Clermont, then the
   Christmas parade). Every person in it is invented. Christian's brief: it is about the choices you take and the doom you
   can't dodge: every ending goes wrong, and every ending turns out to be a good time anyway.
   Values (Dec 1): Virginian folkways as David Hackett Fischer describes them in Albion's Seed: open-handed hospitality and
   a full table; honor and keeping your word; courtesy to every rank, from Doreen to the judges; kin first; sport and friendly
   wagers; composure and good cheer in the face of fortune (fatalism). Winning matters less than how you lose and who you feed.
   Format: id: {title, text, set: 'flags', choices: [{label, to, need: 'flag !flag'}], ending: [ribbon text, 'gold'|'bad'|''], simmer}. */
const POCKET = {
  card: "Gram's recipe card",
  bacon: "Uncle Dale's bacon theory",
  cookbook: 'a 1987 Antigo cookbook',
  spuds: 'a sack of Antigo potatoes',
  pip: 'Pip (somewhere)',
};
const STORY = {
  start: {
    title: 'Cook-off day',
    text: `
The alarm goes off at 5:12 in the morning, which is a time nobody should meet on purpose. Outside it's black and about nine degrees. Somewhere downtown, people are already hauling roasters and folding tables onto Fifth Avenue, because today is the Chili Cook-Off, and in Antigo that is not a small thing.

This year your family is entering in Gram's honor, with Gram's recipe. Your cousin Pip, who is eleven and has opinions, is supposed to be your assistant. Your Uncle Dale is supposed to bring the roaster. Your team needs to be set up on Fifth Avenue by eight.

The blankets are very warm.`,
    choices: [
      { label: 'Get up. Gram would already be on her second cup of coffee.', to: 'kitchen' },
      { label: 'Five more minutes. Only five.', to: 'snooze' },
    ],
  },

  snooze: {
    title: 'Five more minutes',
    text: `
You close your eyes for five minutes. When you open them, the light is orange and sideways, and a marching band is playing "Jingle Bells" somewhere close.

It's 4:40 in the afternoon. You slept through the entire cook-off.

There's a knock. It's Pip, holding two steaming cups of chili from the Spud Brothers' table and wearing a Santa hat she got from somebody. "I told everyone you were sick," she says. "Then I ate at every booth. Come on, the parade's starting."

You sit on the curb on Fifth Avenue in your pajama pants and parka. The chili is the best you've ever had, and none of it is yours. A fire truck goes by covered in lights. Pip leans on your shoulder. You did absolutely nothing today, and it was one of the best days of your year.`,
    ending: ['Slept through it, fed anyway', 'bad'],
  },

  kitchen: {
    title: "Gram's kitchen",
    text: `
Pip is already in the kitchen, eating dry cereal out of the box. Uncle Dale's old Nesco roaster sits on the counter. It is the color of a 1978 refrigerator, and it has no lid.

"He said the lid is 'around,'" Pip reports.

Gram's recipe card is still stuck to the fridge with a magnet shaped like a potato. It's in her slanty handwriting, spotted with forty years of tomato. The last line has a coffee ring right over the most important word.`,
    choices: [
      { label: 'Read the card carefully before anything else.', to: 'card' },
      { label: 'No time. Load the van and figure it out downtown.', to: 'van' },
    ],
  },

  card: {
    title: 'The recipe card',
    set: 'card',
    text: `
You take the card off the fridge. It reads:

<em>Gram's Roughneck. 2 lb ground venison (raw! they check). 1 lb ground pork. 3 onions. 2 cans tomatoes. Beans, 2 cans, and don't let Dale talk you out of them. 4 Antigo potatoes, diced small. Chili powder until it's red, cumin until it smells like a fair. Then the secret is a good ______.</em>

The coffee ring has eaten the last word. You can make out a "g" and maybe an "o." Or it's a "c" and a smudge.

"Good garlic," says Pip. "Good gravy. Good grief." She is no help.

On the back of the card, smaller, Gram wrote the thing she always said when a cake fell or a storm took the power out: <em>What the pot does, the pot does. Set a good table anyway.</em>`,
    choices: [
      { label: 'Call Uncle Dale. He ate this chili for fifty years.', to: 'dale_call' },
      { label: 'Put the card in your pocket and go.', to: 'van' },
    ],
  },

  dale_call: {
    title: 'Uncle Dale on the phone',
    set: 'bacon',
    text: `
Uncle Dale picks up on the first ring, which means he never went to bed.

"Bacon," he says, before you can finish. "The secret is a good bacon. Thick cut. Everybody knows that." He also once told you that the Packers would have won the 1998 Super Bowl if he'd been allowed to coach, and that you can tell the weather by his left knee.

"Also, forget the beans," he adds. "Roughneck means no beans."

Gram's card says, in ink, not to let him talk you out of them.`,
    choices: [{ label: 'Load the van and head downtown.', to: 'van' }],
  },

  van: {
    title: 'Fifth Avenue, 7:40 a.m.',
    text: `
Fifth Avenue is a long row of folding tables, pop-up tents and extension cords, all steaming in the cold. Somebody's radio is playing polka. A volunteer from the Chamber in a puffy coat and earmuffs, whose name tag says DOREEN, holds a clipboard like it's the Ten Commandments.

"Team name?" she asks. You tell her: Gram's Kitchen.

"Division? Traditional or Roughneck? Roughneck's anything goes. Traditional, the judges are fussier."`,
    choices: [
      { label: '"Traditional. Gram was a traditional woman."', to: 'trad' },
      { label: '"Roughneck. It says so right on the card."', to: 'rough' },
    ],
  },

  trad: {
    title: 'Traditional division',
    text: `
Doreen writes you down for Traditional and gives you a spot number. "Meat goes in raw and gets cooked here," she says. "They check."

Your spot is between two choices. On the left, the Spud Brothers, Arlo and Gus Vrana, two potato farmers in matching orange hats who have entered every year since anyone can remember. On the right, at the corner of Fifth and Clermont, the cookie table, where volunteers are already baking chocolate chip cookies and the whole block smells like a grandmother's house.

Doreen says you can have either one.`,
    choices: [
      { label: 'Set up next to the Spud Brothers.', to: 'spuds' },
      { label: 'Take the corner by the cookies.', to: 'cookies' },
    ],
  },

  rough: {
    title: 'Roughneck division',
    text: `
"Roughneck," Doreen says, and writes it down with what might be pity.

Five minutes later Uncle Dale pulls up in his truck, honking, and hauls out a red cooler that takes two people to carry. "Brought reinforcements," he says, and taps his nose. He doesn't open it.

Pip looks at the cooler. Then at you. Then at the cooler.`,
    choices: [
      { label: 'Open the cooler.', to: 'cooler' },
      { label: '"Thanks, Dale, but today it\'s Gram\'s recipe only."', to: 'gramonly' },
    ],
  },

  cooler: {
    title: 'The red cooler',
    text: `
Inside the cooler, wrapped in foil and still warm, is an entire smoked brisket. Dale has been up all night with it. It is beautiful. It is also, very clearly, already cooked.

Doreen appears behind you like weather. She looks at the brisket. She looks at her clipboard. She reads the rule out loud: meat may not be cooked before the cook-off. "I'm so sorry," she says, and she means it.

You're disqualified by 8:15. Dale goes red. You shake Doreen's hand and thank her for doing her job, because Gram would have, and because rules are rules even when they cost you.

What the pot does, the pot does.

But here's the thing about a disqualified team with a whole brisket: it has nothing to do all day but make sandwiches. By noon there is a line down the block. Arlo and Gus trade you potatoes for brisket. Doreen eats two. At dusk, when the sampling starts, nobody can find your booth on the judges' map, but half of Fifth Avenue can find it by smell. Dale tells the story of the brisket eleven times before the parade, and it gets better every time.`,
    ending: ['Disqualified with honors', 'bad'],
  },

  gramonly: {
    title: "Gram's recipe only",
    text: `
Dale's face falls, then recovers. "Fair enough. Gram would've said the same thing, louder." He carries the cooler back to the truck and goes to find coffee.

You unpack. Venison, pork, tomatoes, beans, chili powder, cumin. You line them up on the table like soldiers and realize two soldiers are missing.

No onions. No potatoes. The two things Gram's card underlines.`,
    choices: [{ label: 'Find onions and potatoes, fast.', to: 'onions' }],
  },

  spuds: {
    title: 'The Spud Brothers',
    set: 'spuds',
    text: `
Arlo and Gus Vrana nod at you like old soldiers. Their roaster is already going; it's been going, as far as anyone knows, since about 1991.

"You're Ruth's grandkid," says Gus. It isn't a question. He hands you a sack of potatoes without being asked. "Antigo silt loam. Best dirt in the state. It's the state soil, you know."

"He tells everybody that," says Arlo.

Then Arlo offers you a gentleman's bet, the same one he made with Gram every year: whoever places lower buys the other team's coffee at the parade. You shake on it.

Then Gus leans in close and lowers his voice. "Your Gram judged this thing in '94. Beat us in '96. We know what her secret was."`,
    choices: [
      { label: '"Tell me. Please."', to: 'spuds_tell' },
      { label: '"No thanks. I want to find it myself."', to: 'onions' },
    ],
  },

  cookies: {
    title: 'Fifth and Clermont',
    set: 'pip',
    text: `
The corner by the cookie table is the warmest spot on the street. People stop for cookies and stay to chat. By 8:30 three people have asked what you're making and one woman has told you, at length, about her gallbladder.

Then you notice that Pip is gone. You check the cookie line. You check under the table. You find a note on a napkin: <em>GONE FOR THE SECRET. DON'T WORRY. — P.</em>

You worry.

Meanwhile, the venison isn't going to brown itself.`,
    choices: [
      { label: 'Go after Pip.', to: 'pip_hunt' },
      { label: 'Start browning the meat. Pip is eleven, not five.', to: 'brown' },
    ],
  },

  brown: {
    title: 'Browning the meat',
    text: `
The venison and pork go into the roaster raw, the way the rules say, and start to sizzle. The smell rolls down the block. Two judges in matching fleece walk by and pretend not to sniff.

There's one problem, and it's the same one you've had since five this morning: there is no lid. It's starting to snow. Big, slow, holiday-card flakes.`,
    choices: [
      { label: 'Borrow a lid from another team.', to: 'lid_borrow' },
      { label: "Cover it with the cookie volunteers' spare baking sheet.", to: 'pan' },
      { label: 'Leave it open. A little snow never hurt anybody.', to: 'snow' },
    ],
  },

  snow: {
    title: 'A little snow',
    text: `
A little snow, it turns out, adds up over eight hours.

By sampling time your chili is the thinnest on Fifth Avenue: a deep red soup with potatoes floating in it like icebergs. The judges taste it, write something, and move on very quickly.

But it's ten degrees out, and the line for something hot you can drink from a cup goes around the corner. People call it "the soup booth." A little boy asks for thirds. Santa himself, coming off the last float, takes a cup, drinks it in one go and says it's the only thing that's warmed his hands all night.

You come in last. You also run out first.`,
    ending: ['Last place, first empty', 'bad'],
  },

  onions: {
    title: 'The missing onions',
    text: `
It is 8:20. The meat has to start soon. You need onions, and if you don't have them yet, potatoes.

Down the block, the lights are on early in the bookstore at 800 Fifth Avenue. Somebody's propped the door open and there's a sign on the sidewalk: COOK-OFF DAY, COFFEE'S ON.

Your phone buzzes. It's Pip: "i could run to the store. i run fast."`,
    choices: [
      { label: 'Send Pip for onions.', to: 'pip_run' },
      { label: 'Ask the Spud Brothers for potatoes.', to: 'spuds', need: '!spuds' },
      { label: 'Duck into the bookstore. Maybe someone there has onions, or coffee.', to: 'bookstore' },
    ],
  },

  bookstore: {
    title: 'The bookstore',
    set: 'cookbook',
    text: `
Inside it's warm and smells like coffee and old paper. The bookseller looks up from behind a stack of books and doesn't seem surprised to see someone in a chili-stained parka at 8:25 in the morning.

You explain about the onions. "No onions," he says. "But if it's a family recipe..." He walks you to a low shelf in the back: old community cookbooks, spiral-bound, from churches and clubs all over Langlade County. "People bring them in when they clean out a house. Everybody's grandmother is in one of these."

You pull out one with a potato on the cover: <em>Langlade County Kitchens, 1987.</em> You flip to Chili. There it is: Ruth's Roughneck, with her name under it. And the last line, printed clean, no coffee ring.`,
    choices: [
      { label: 'Read the last line.', to: 'secret' },
      { label: "Buy the book and read it later. The meat can't wait.", to: 'later' },
    ],
  },

  secret: {
    title: 'The secret',
    text: `
The last line says:

<em>Then the secret is a good long simmer, and a pot big enough that nobody who comes by gets turned away.</em>

That's it. That's the whole secret. Not a spice, not a pepper, not bacon. You can't buy it and you can't borrow it from the Spud Brothers.

You stand there in the bookstore holding a 1987 cookbook, feeling slightly cheated and slightly like crying. The bookseller pretends to be very busy with a stack of paperbacks.`,
    choices: [
      { label: 'Go back and start cooking. And go find Pip.', to: 'stir' },
      { label: '"That can\'t be it." Keep looking for a real secret ingredient.', to: 'real_secret' },
    ],
  },

  // ---- Still simmering: written in the next part ----
  spuds_tell: {
    title: 'What the Spud Brothers know',
    text: `Gus opens his mouth to tell you. Then the generator next to his roaster coughs, sputters and dies, and every extension cord on the block goes dark.`,
    simmer: true,
  },
  pip_hunt: {
    title: 'Looking for Pip',
    text: `You leave the meat with the cookie volunteers and head down Fifth Avenue, scanning for a small person in a large coat.`,
    simmer: true,
  },
  pip_run: {
    title: 'Pip runs',
    text: `"On it," Pip texts, followed by eleven running emojis.`,
    simmer: true,
  },
  lid_borrow: {
    title: 'Borrowing a lid',
    text: `You go booth to booth asking about lids. Every team guards its lid like a crown.`,
    simmer: true,
  },
  pan: {
    title: 'The baking sheet',
    text: `The cookie volunteers hand over a baking sheet, still warm and smelling faintly of chocolate chips. It fits almost perfectly.`,
    simmer: true,
  },
  later: {
    title: 'No time to read',
    text: `You tuck the cookbook under your arm and run back up the block.`,
    simmer: true,
  },
  stir: {
    title: 'A bigger pot',
    text: `You walk back up Fifth Avenue with the cookbook under your arm, looking for Pip, and for a bigger pot.`,
    simmer: true,
  },
  real_secret: {
    title: 'A real secret',
    text: `You refuse to believe it. There has to be something else: a pepper, a spice, a trick.`,
    simmer: true,
  },
};
