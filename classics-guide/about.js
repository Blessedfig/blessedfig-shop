/* The Classics Worldview Guide: "About this guide" (#about).
   Static: it needs none of the catalog data, so it shows at once, even while the catalog is still loading.
   Plain, neutral words, hand-written for the classics. index.html loads it and the shared app routes #about to it. */
(function () {
  'use strict';
  var TERMS = [
    [
      'Kinds of classic',
      [
        [
          'Epic',
          'A long poem about a hero and the fate of a people, such as the Odyssey. Gods often take part.',
        ],
        [
          'Tragedy',
          'A story in which a person of real worth falls, often through a flaw or a choice, and the fall teaches something.',
        ],
        [
          'Bildungsroman',
          'A coming-of-age novel that follows one person from youth into adulthood, such as Jane Eyre or Great Expectations.',
        ],
        [
          'Gothic novel',
          'Dark houses, secrets, the supernatural or the seemingly supernatural, and dread. Frankenstein and Dracula are Gothic.',
        ],
        [
          'Satire',
          'Writing that mocks people, customs or ideas to show what is wrong with them, such as Don Quixote or Gulliver’s Travels.',
        ],
        ['Picaresque', 'The episodic adventures of a likable rogue on the road, such as Huckleberry Finn.'],
        [
          'Allegory',
          'A story in which characters and events stand for ideas, such as The Pilgrim’s Progress.',
        ],
        [
          'Realism',
          'The nineteenth-century push to show ordinary life and society as they really were, as in Tolstoy, Eliot or Dickens.',
        ],
      ],
    ],
    [
      'How they are told',
      [
        [
          'Narrator',
          'Who tells the story. A first-person narrator (“I”) can be honest or not; an unreliable narrator misleads, sometimes without knowing it.',
        ],
        ['Epistolary novel', 'A novel told in letters or diary entries, such as Dracula and Frankenstein.'],
        [
          'Frame story',
          'A story inside another story, such as the explorer’s letters that hold Victor Frankenstein’s tale.',
        ],
        [
          'Serial',
          'Many Victorian novels came out a chapter or two at a time in magazines or monthly parts. That is why Dickens is full of cliffhangers and large casts.',
        ],
      ],
    ],
    [
      'Around the books',
      [
        [
          'The canon',
          'The books a culture treats as the ones everyone should know. Which books belong is argued over; this guide takes no side and simply describes what each book teaches.',
        ],
        [
          'Public domain',
          'In the United States, books published before 1931 are now free for anyone to print or share. That is why most of these can be read free online.',
        ],
        [
          'Unabridged and abridged',
          'Unabridged is the full text. Abridged or “retold” versions cut or rewrite it, often for children. The grades here describe the full book.',
        ],
        [
          'Annotated edition',
          'An edition with notes on old words, places and customs. For an old book it is often worth the extra cost.',
        ],
        [
          'Translation',
          'For a book first written in another language, the translator shapes every sentence. Two translations of the same classic can read very differently.',
        ],
      ],
    ],
  ];
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  window.viewAbout = function () {
    var g = TERMS.map(function (grp) {
      return (
        '<section class="ab-grp"><h3>' +
        esc(grp[0]) +
        '</h3><dl class="ab-terms">' +
        grp[1]
          .map(function (t) {
            return '<dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd>';
          })
          .join('') +
        '</dl></section>'
      );
    }).join('');
    return (
      '<div class="stack about" style="max-width:72ch">' +
      '<h1>About the Classics Worldview Guide</h1>' +
      '<p class="lede">The great old books still shape how people think about love, duty, God, money and freedom. This guide says plainly what each one holds up as a good life, so your family can choose and talk about them with open eyes.</p>' +
      '<h2>Why we made this guide</h2>' +
      '<p>Every story is an argument. A novel does not just pass the time. It shows you a world and quietly tells you how to live in it: who is good, what is worth wanting, what is to be feared, and what happens to people who choose wrong. That is what makes stories powerful, and why one book can stay with a reader for life.</p>' +
      '<p>Most of that teaching happens under the surface. A reader caught up in a story takes in its picture of the world without stopping to weigh it, and children do this most of all. That is no reason to fear books. It is a reason to read them awake.</p>' +
      '<p>So the guide does one simple thing. It names the ideas each classic carries, plainly and the same way for every family, so you can choose what your children read, talk with them about it, and notice when a story is asking you to believe something. The goal is not fewer books. It is readers who can lose themselves in a story and still come back to their own lives, their own judgment and the real world around them.</p>' +
      '<h2 id="about-method">How we review, and our limits</h2>' +
      '<p><strong>The same questions for every book.</strong> Each classic is described with one fixed set of questions: what it teaches about life, eight kinds of content scored from 0 to 10, the ideas it carries and whether it holds them up, pushes against them or only explores them, where it finds hope, and who wins in the end. Age shelves follow written limits on those scores, shown in How we grade.</p>' +
      '<p><strong>Grades are reasoned, not just given.</strong> For each tradition we write what in the book fits its teaching and what it would raise. The reasons are on the book page, so you can disagree with the reasoning, not only the letter.</p>' +
      '<p><strong>Grades follow the book, not the author.</strong> Each book page has an About the author box: who wrote it, what they believed, and why they said they wrote it, in their own words where they left any. That is context. A grade is based only on what the book itself says and shows, because a devout author can write a book that undercuts faith, and a skeptic can write one that affirms it.</p>' +
      '<p><strong>Who writes them, plainly.</strong> The reviews are written with an AI model (Claude), working from what it knows of each book and of what has been written about it. That is fast and consistent, but it has known weak spots. Studies find that AI models tend to lean left of center on political questions and to weigh care and fairness more than loyalty, authority and sanctity. So we check our own grades for that tilt, and we treat the grades for traditions as informed estimates until readers from those traditions review them.</p>' +
      '<p><strong>What has not been done yet.</strong> No review has been checked line by line against the full text, and no second reader has re-scored them. Both are next, starting with the read-aloud shelf. When a book has been checked, its page will say so.</p>' +
      '<p><strong>Corrections.</strong> If a review gets a book wrong, tell us at the shop or at owner@theblessedfigtree.com. We fix it and note the change.</p>' +
      '<h2>What the guide is for</h2>' +
      '<ul class="ab-list">' +
      '<li><b>The message, not just warnings.</b> Most guides list what is on the page. This one starts with what the book argues: who it rewards, who it punishes, and what it holds out as the way to live.</li>' +
      '<li><b>The same words for every family.</b> Each book is described once, in neutral words. Picking your tradition only changes the grade and the order, never the description.</li>' +
      '<li><b>Something to talk about.</b> A classic is often read for school. The grades, concerns and talking points are meant to start a conversation at home, not to end one.</li>' +
      '<li><b>Real books on a real shelf.</b> The Blessed Fig Tree in Antigo carries classics new and used. Bring a list.</li>' +
      '</ul>' +
      '<h2>What makes a classic</h2>' +
      '<p>A classic is a book that keeps being read long after its own time, because each new generation finds something in it worth arguing with. Most of the books here are taught in schools, and many shaped the words and ideas we still use: a “Scrooge,” a “Quixotic” plan, a “Frankenstein” invention.</p>' +
      '<p>Being old does not make a book wholesome, and being famous does not make it right. Classics hold the beliefs of their times, including some most readers now reject, and they often disagree with each other. That is part of why they are worth reading carefully, and why this guide grades the message rather than the reputation.</p>' +
      '<h2>Reading an old book</h2>' +
      '<ul class="ab-list">' +
      '<li><b>Give the first chapters time.</b> Older novels open slowly and set up a whole world before the story moves. Most readers say it gets easier after the first fifty pages.</li>' +
      '<li><b>Use the notes.</b> An annotated edition explains old words, money, laws and customs that the author expected every reader to know.</li>' +
      '<li><b>Read it aloud, or listen.</b> Many classics were written to be read aloud in the family. A good audiobook alongside the page helps with long sentences and dialect.</li>' +
      '<li><b>Check the edition.</b> A “retold” or abridged version for children can leave out the very parts that carry the message. The grades here are for the full text.</li>' +
      '</ul>' +
      '<h2 id="history">How the classics reached our shelves</h2><ol class="ab-time">' +
      '<li><b>1906.</b> Everyman’s Library starts printing the great books cheaply for ordinary readers.</li>' +
      '<li><b>1909.</b> The Harvard Classics, the “five-foot shelf” chosen by Harvard’s president Charles W. Eliot, come out in 51 volumes.</li>' +
      '<li><b>1917.</b> The Modern Library begins in New York, later famous for its small hardcover classics.</li>' +
      '<li><b>1941.</b> Classics Illustrated begins retelling the classics as comic books.</li>' +
      '<li><b>1946.</b> Penguin Classics begins with E. V. Rieu’s translation of the Odyssey.</li>' +
      '<li><b>1952.</b> Encyclopaedia Britannica publishes Great Books of the Western World, edited by Robert Hutchins and Mortimer Adler.</li>' +
      '<li><b>1971.</b> Michael Hart starts Project Gutenberg, typing in the first free e-text. Today it holds over 70,000 free books.</li>' +
      '</ol>' +
      '<h2 id="collecting">Editions, translations and collecting</h2>' +
      '<ul class="ab-list">' +
      '<li><b>Reading copies.</b> Penguin Classics, Oxford World’s Classics, Norton Critical Editions and Signet Classics are the common paperbacks, usually with notes and an introduction.</li>' +
      '<li><b>Keepsake editions.</b> Everyman’s Library hardcovers, the Folio Society, and older sets like the Heritage Press and the Limited Editions Club are well made and often illustrated.</li>' +
      '<li><b>Translations matter.</b> For Homer, Cervantes, Dumas, Hugo or Dostoevsky, compare a page of two translations before you buy. Older translations are free but can be stiff or cut.</li>' +
      '<li><b>First editions and value.</b> True first editions of famous classics are rare and costly; most old copies are later printings, book-club editions or school editions, worth more as reading copies than as investments. Condition, dust jackets and signatures matter most.</li>' +
      '</ul>' +
      '<p>For how paper, printing and bindings date and value any book, see our <a href="../book-guide/">Old book guide</a>. Have an old set or a family copy you are curious about? Bring it to The Blessed Fig Tree and we will take a look.</p>' +
      '<h2>The main terms</h2>' +
      g +
      '<p class="note">Sources: publishers’ own histories (Everyman’s Library, Penguin, Modern Library), Project Gutenberg, Encyclopaedia Britannica and general reference works. Each book page lists its own sources.</p>' +
      '</div>'
    );
  };
  if (location.hash === '#about') {
    var app = document.getElementById('app');
    if (app) app.innerHTML = window.viewAbout();
  }
})();
