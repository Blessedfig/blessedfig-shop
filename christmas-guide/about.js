/* The Christmas Guide: "About this guide" (#about). Static, plain, neutral words.
   index.html loads it and the shared app routes #about to it. */
(function () {
  'use strict';
  window.viewAbout = function () {
    return (
      '<div class="stack about" style="max-width:72ch">' +
      '<h1 style="display:block">About this guide</h1>' +
      '<p class="lede">This guide describes the Christmas books, stories, films, TV, songs, stage shows and games families meet most often each December: what each one holds up as a good life, and what is on the page or screen, in the same neutral words for every family. Pick your family’s tradition if you’d like a grade.</p>' +
      '<h2>What is in it</h2>' +
      '<p>More than four hundred and fifty titles: picture books, books to read together, short stories, poems and legends, the Nativity accounts in the Gospels of Luke and Matthew, the films, TV specials and episodes that come back every year, the most-played Christmas songs and most-sung carols (described in our own words; lyrics are never reprinted), stage shows like <i>The Nutcracker</i>, and the NORAD Santa tracker. It includes the well-loved ones and the ones parents ask about, from <i>Rudolph</i> to <i>Die Hard</i> and <i>Bad Santa</i>, so you can look either kind up.</p>' +
      '<p>The titles were chosen for how often families meet them, from the evidence: bestseller lists and library checkouts, streaming top-ten and viewing reports, the specials still broadcast every year, the most-performed holiday songs and holiday charts, the most-produced stage shows, and the traditional stories behind the season. Every entry was written from sources and then checked against them by a second reader. More are being added; tell us what is missing.</p>' +
      '<h2 id="about-faiths">How families of different faiths keep Christmas</h2>' +
      '<ul class="ab-list">' +
      '<li><b>Most Christian churches</b> keep Christmas as the feast of Jesus’ birth, many after the four weeks of Advent. Eastern Orthodox churches keep a Nativity fast, and many celebrate on January 7. Saint Nicholas, a 4th-century bishop, is honored on December 6.</li>' +
      '<li><b>Some Christians</b> keep it simply or not at all. Jehovah’s Witnesses do not celebrate Christmas, teaching that its customs have non-Christian origins, and some Reformed and Anabaptist families keep the day quietly. Christian parents also differ about Santa Claus: some tell the story as a game, some tell it as Saint Nicholas’s history, and some leave him out.</li>' +
      '<li><b>Judaism</b> does not hold Jesus to be the Messiah; Hanukkah often falls in the same weeks but is a different holiday.</li>' +
      '<li><b>Islam</b> honors Jesus (Isa) as a prophet born of the virgin Mary, and the Qur’an tells of his birth (surah 19). Scholars differ on whether Muslims should join in Christmas customs.</li>' +
      '<li><b>Many Hindu, Buddhist, Sikh and secular families</b> enjoy Christmas as a cultural and family holiday.</li>' +
      '</ul>' +
      '<p>Each title’s grades come from each tradition’s own teaching, in terms its adherents would recognize. A low grade for a tradition that doesn’t keep Christmas says how the title fits that tradition, not whether it is a good story.</p>' +
      '<h2 id="about-method">How the reviews are made</h2>' +
      '<p>Exactly as in the store’s other guides. Each title gets eight content scores from 0 to 10, a note on how the strongest moments are shown and what the story does with them, and a suggested age from those scores. Films and TV specials also show their official rating, and where the two differ, go with the older age until we check. Each review was written with an AI model (Claude) from the work, encyclopedias, parent guides and reviews, and has not yet been checked scene by scene. <a href="#method">How we grade</a></p>' +
      '<p>Grades judge the message, not how good the music is or how famous the work is. A carol that worships Jesus gets a low grade from secular humanism, which its own statement describes as a philosophy of life “without supernaturalism” (<a href="https://americanhumanist.org/what-is-humanism/manifesto3/" rel="noopener">American Humanist Association</a>). Many nonreligious people love the carols anyway, and some humanists <a href="https://humanists.uk/2023/12/21/have-yourself-a-very-humanist-christmas/" rel="noopener">say so</a>. A low grade means the message does not match, not that anyone should skip the song.</p>' +
      '<h2 id="about-pictures">Pictures</h2>' +
      '<p>Film posters and book covers belong to their studios and publishers. They are shown small, beside our review, with a credit on each title’s page. If one is yours and you would like it taken down, call the shop. Older posters, paintings and sheet music are in the public domain.</p>' +
      '<p>Corrections are welcome at the shop, by phone or text at <a href="tel:+17156280468">715-628-0468</a>.</p>' +
      '</div>'
    );
  };
})();
