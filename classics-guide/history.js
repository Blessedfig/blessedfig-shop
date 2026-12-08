/* The Classics Worldview Guide: "A short history of the classics" (#history).
   How the classics changed, from ancient and biblical writings through the waves of feminism and modernization.
   Neutral wording: each change is told with the case its supporters made and the case its critics made.
   Loaded after family.js. */
(function () {
  'use strict';
  var B = function (slug, t) {
    return '<a href="#e-' + slug + '">' + t + '</a>';
  };
  var ERAS = [
    [
      'Before 500 BC',
      'Spoken, sung and holy',
      "<p>The oldest stories were said aloud long before they were written. The Epic of Gilgamesh was set down in Mesopotamia about four thousand years ago. Homer's Iliad and " +
        B('the-odyssey', 'Odyssey') +
        ' were sung by poets for generations before they were written. The Hebrew Scriptures were kept, copied and read aloud by one people as the word of God.</p>' +
        '<p>From the start there were two kinds of lasting book. Scripture was holy and fixed: you did not change it. Epic was loved and retold: each singer shaped it. The word <em>canon</em> comes from the Greek for a measuring rod. It was first used for the list of books a faith accepted as Scripture, and only much later for a list of great books.</p>',
    ],
    [
      '500 BC to AD 400',
      'Greece and Rome make lists',
      "<p>Athens gave us tragedy and comedy, Plato's dialogues and Aristotle's Poetics, the first book about how stories work. The librarians of Alexandria in Egypt drew up lists of the best poets and orators to copy and teach. Rome took Greek learning as its school, and Virgil wrote the Aeneid to give Rome an epic of its own.</p>" +
        '<p>The word <em>classic</em> comes from Rome. A <em>classicus</em> was a citizen of the top class, and a Roman writer of the second century borrowed it for a first-class author. Women wrote too: the Greeks ranked the poet Sappho beside Homer, but most of her work was lost in the copying centuries that followed.</p>',
    ],
    [
      'AD 100 to 1450',
      'Scripture, monks and the common tongue',
      "<p>Jewish and Christian communities settled which books belonged in their Bibles over several centuries. In AD 367 Bishop Athanasius listed the 27 books of the New Testament that most churches accept today. Augustine's Confessions taught readers to look inward. In the monasteries, monks copied the Bible and also many of the old pagan authors, which is why we still have them.</p>" +
        "<p>Near the end of this age, writers began using everyday languages instead of Latin: Dante in Italian, Chaucer in English. Women wrote some of the period's most read works. Julian of Norwich wrote the first book in English known to be by a woman, and Christine de Pizan's The Book of the City of Ladies (1405) answered writers who ran women down.</p>",
    ],
    [
      '1450 to 1700',
      'The printing press and the Bible for everyone',
      "<p>Gutenberg printed his Bible around 1455, and books became cheap enough to own. Scholars of the Renaissance went back to the Greek and Latin originals. The Reformation put the Bible into the language of ordinary people, from Luther's German New Testament (1522) to the King James Bible (1611), and Protestant towns taught children to read so they could read Scripture. That is one root of mass literacy.</p>" +
        '<p>This age gave the English-speaking world Shakespeare (' +
        B('hamlet', 'Hamlet') +
        ', ' +
        B('macbeth', 'Macbeth') +
        ', ' +
        B('romeo-and-juliet', 'Romeo and Juliet') +
        ') and the Spanish-speaking world ' +
        B('don-quixote', 'Don Quixote') +
        '. ' +
        B('the-pilgrims-progress', "The Pilgrim's Progress") +
        ' (1678) became the most read book in many English homes after the Bible.</p>',
    ],
    [
      '1700 to 1830',
      'The novel arrives, and many of its writers are women',
      '<p>The novel was new: ' +
        B('robinson-crusoe', 'Robinson Crusoe') +
        ' (1719) and ' +
        B('gullivers-travels', "Gulliver's Travels") +
        " (1726) were bestsellers, not school books. Preachers and parents often warned that novels filled young heads, especially young women's, with foolish ideas. Yet many of the best novelists were women. Jane Austen published " +
        B('pride-and-prejudice', 'Pride and Prejudice') +
        ' with no name on it, only "By the Author of Sense and Sensibility."</p>' +
        '<p>Mary Wollstonecraft argued in A Vindication of the Rights of Woman (1792) that girls deserved the same serious education as boys. Her daughter, Mary Shelley, wrote ' +
        B('frankenstein', 'Frankenstein') +
        ' (1818).</p>',
    ],
    [
      '1830 to 1900',
      'Reading for everyone, and the first wave',
      '<p>Railways, cheap paper and public schools made this the first age of mass reading. Dickens\'s novels came out in monthly parts that whole families waited for. English literature became a school subject, and the critic Matthew Arnold said culture meant knowing "the best that has been thought and said." That idea shaped school reading lists for a century.</p>' +
        '<p>Women still often hid their names. The Brontë sisters published ' +
        B('jane-eyre', 'Jane Eyre') +
        ' and ' +
        B('wuthering-heights', 'Wuthering Heights') +
        " as Currer and Ellis Bell, and Mary Ann Evans wrote as George Eliot. The first wave of the women's movement began, from the Seneca Falls convention (1848) to the long fight for the vote. " +
        B('little-women', 'Little Women') +
        " (1868) showed a girl who wants to be a writer. Children's books came into their own with " +
        B('alices-adventures-in-wonderland', 'Alice in Wonderland') +
        ' (1865).</p>',
    ],
    [
      '1900 to 1950',
      'Modern writing and the Great Books',
      '<p>After the First World War many writers broke with old forms and old certainties. Joyce, Woolf, Eliot, Hemingway and Fitzgerald (' +
        B('the-great-gatsby', 'The Great Gatsby') +
        ", 1925) wrote in new ways about doubt and loss. American women won the vote in 1920. Virginia Woolf asked in A Room of One's Own (1929) why so few women appeared among the great authors, and answered that most had never had money, time or a room to write in.</p>" +
        '<p>At the same time, teachers worried that a modern education was losing the old books. John Erskine began a Great Books course at Columbia in 1921, and Robert Hutchins and Mortimer Adler carried the idea to the University of Chicago. Their Great Books of the Western World came out in 1952: 54 volumes, from Homer to Freud, with no woman author in the set.</p>' +
        '<p>Publishers changed the word too. France\'s Bibliothèque de la Pléiade (1931) and Britain\'s Penguin Classics (1946, opening with a new, plain-prose Odyssey) sold old books in matching, handsome series. Later the same covers went on much newer novels. Supporters say this put Homer in millions of ordinary hands for the price of a magazine. Critics say that once a sixty-year-old novel and the Iliad share a cover, "classic" starts to mean a brand rather than a judgment.</p>',
    ],
    [
      '1945 to 1965',
      'The paperback and the school list',
      '<p>Cheap paperbacks put the classics in every drugstore, and the postwar boom filled the high schools. The American school list most parents remember took shape here: ' +
        B('the-scarlet-letter', 'The Scarlet Letter') +
        ', ' +
        B('adventures-of-huckleberry-finn', 'Huckleberry Finn') +
        ', ' +
        B('the-great-gatsby', 'Gatsby') +
        ', ' +
        B('nineteen-eighty-four', '1984') +
        ', ' +
        B('the-catcher-in-the-rye', 'The Catcher in the Rye') +
        ', ' +
        B('lord-of-the-flies', 'Lord of the Flies') +
        ' and ' +
        B('to-kill-a-mockingbird', 'To Kill a Mockingbird') +
        '. Several were only a few years old when teachers adopted them.</p>',
    ],
    [
      '1963 to 1985',
      'The second wave and the books that were brought back',
      "<p>The second wave of the women's movement, sparked in part by Betty Friedan's The Feminine Mystique (1963), turned to the reading list. Scholars went looking for women writers who had been popular in their own day and then forgotten. The Feminist Press reprinted Charlotte Perkins Gilman's The Yellow Wallpaper in 1973. Alice Walker's 1975 essay about searching for Zora Neale Hurston's grave helped bring Their Eyes Were Watching God back into print and into classrooms. In The Madwoman in the Attic (1979), Sandra Gilbert and Susan Gubar read Jane Eyre and Frankenstein as books about women's lives. The civil rights era brought Frederick Douglass, Ralph Ellison and later Toni Morrison onto many lists.</p>" +
        '<p>Supporters saw this as finishing an honest job: good books had been left out for reasons that had little to do with quality. Critics worried that books were being chosen for their authors and their politics rather than their merit, and that newer readings taught suspicion of the old books instead of love for them.</p>',
    ],
    [
      '1987 to 2000',
      'The canon wars',
      "<p>The argument went national. Allan Bloom's The Closing of the American Mind (1987) argued that colleges had given up on the great books and on the idea of truth, and it became a surprise bestseller. In 1988 Stanford replaced its required Western Culture course with one that kept core classics but added works by women, minorities and at least one non-European culture. The Secretary of Education, William Bennett, called the change a surrender to pressure; its supporters called it overdue.</p>" +
        "<p>The Great Books set came out in a second edition in 1990 with 60 volumes and four women authors, Austen and Eliot among them. Harold Bloom's The Western Canon (1994) defended judging books by their beauty and power alone. The third wave of feminism in the 1990s cared less about lists and more about personal identity and choice.</p>",
    ],
    [
      '2000 to today',
      'Free texts, fewer novels, new fights',
      '<p>Nearly every older classic is now free to read online, thanks to Project Gutenberg and the libraries that scanned their shelves. Yet many students read fewer whole books. The Common Core standards (2010) asked schools to give more time to nonfiction; supporters said students needed it, and critics said whole novels were cut for excerpts. Fights over school reading now come from more than one side: some parents object to sexual content or violence, others to racial slurs or old attitudes, and both ' +
        B('adventures-of-huckleberry-finn', 'Huckleberry Finn') +
        ' and ' +
        B('to-kill-a-mockingbird', 'Mockingbird') +
        ' have been pulled from some schools.</p>' +
        '<p>Meanwhile classical schools and home-school families are reviving the Great Books, often read in order from Homer to the moderns, and young readers online have made old novels popular again. The question every age has asked is still open: which books should every child know, and who decides?</p>',
    ],
  ];
  var CASES = [
    [
      'The case for a shared list',
      "A common set of books gives a people a common language. The old books have been tested by time: they survived because generation after generation found them true or beautiful. Adding books for their author's background, this side says, puts politics ahead of quality.",
    ],
    [
      'The case for the foundations',
      'Some readers, such as the writer and video essayist Hilary Layne, draw a harder line. On this view the true classics are the foundational works of the West, the ones that carry its history, philosophy and moral sense and show truth, order and beauty. They have been tested over thousands of years, not decades. The danger, she argues, is less that new books get added than that the word gets watered down: publishers sell any respected novel as a classic, easy translations strip out what made the original hard and rich, and even Great Books courses can rush readers through. A people that treats its foundations as one taste among many, this side says, forgets who it is.',
    ],
    [
      'The case for widening it',
      'The old lists were made by a narrow group and left out good books by women and others for reasons unrelated to quality. Many books we now call classics, like Their Eyes Were Watching God, were once out of print. Widening the list, this side says, makes the canon more complete, not less serious.',
    ],
    [
      'What this guide does',
      "We describe every book the same way, old or new, by whoever wrote it: what it holds up as good, what it pushes against, and what is on the page. If you pick your family's tradition, we grade it by that tradition's own teaching. Which books your children read is your decision.",
    ],
  ];
  window.viewHistory = function () {
    return (
      '<div class="fam hist"><section class="fam-hero"><h1>A short history of the classics</h1><p>How the books we call classics were chosen, from Scripture and Homer to today\'s school list, and how each age, including the waves of the women\'s movement, changed the list.</p></section>' +
      '<ol class="eras">' +
      ERAS.map(function (e) {
        return '<li><p class="when">' + e[0] + '</p><h2>' + e[1] + '</h2>' + e[2] + '</li>';
      }).join('') +
      '</ol>' +
      '<section class="fam-shelf"><h2>Three ways to read this history</h2><div class="fam-promise">' +
      CASES.map(function (c) {
        return '<div><h3>' + c[0] + '</h3><p>' + c[1] + '</p></div>';
      }).join('') +
      '</div></section>' +
      '<p class="note">Linked titles open the guide\'s page for that book. Sources: Encyclopaedia Britannica and Wikipedia on each period; Christian Science Monitor and Education Week reporting on Stanford, 1988; Ms. magazine (1975) on Hurston; Hilary Layne\'s video essay on what makes a classic.</p>' +
      '<nav class="morelinks" aria-label="More ways to explore">' +
      EXPLORE.map(function (x) {
        return '<a href="' + x[0] + '">' + x[1] + '</a>';
      }).join('') +
      '</nav></div>'
    );
  };
  if (
    typeof EXPLORE !== 'undefined' &&
    !EXPLORE.some(function (x) {
      return x[0] === '#history';
    })
  )
    EXPLORE.splice(1, 0, [
      '#history',
      'History of the classics',
      'From Scripture and Homer to the school list: how the classics were chosen and how the list changed.',
    ]);
  var base = window.viewStart;
  window.viewStart = function () {
    return location.hash === '#history' ? window.viewHistory() : base();
  };
  if (typeof D !== 'undefined' && D && location.hash === '#history') render();
})();
