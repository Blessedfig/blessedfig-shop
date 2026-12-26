/* The Chapter Book Guide: "About this guide" (#about). Static, plain, neutral words.
   index.html loads it and the shared app routes #about to it. */
(function () {
  'use strict';
  window.viewAbout = function () {
    return (
      '<div class="stack about" style="max-width:72ch">' +
      '<h1 style="display:block">About this guide</h1>' +
      '<p class="lede">This guide shows parents what the books kids read on their own from about 7 to 12 teach, and what is on the page, in the same neutral words for every family.</p>' +
      '<h2 id="about-method">How we chose the books</h2>' +
      '<p>The first books here are ones we had already reviewed for our Classics, School Reading and Christmas guides and that kids this age usually read. Their reviews are the same ones. Newer favorites, such as <i>Dog Man</i> and <i>The Wild Robot</i>, are being added, chosen from lists of popular school-age books, award winners and what families ask for. A book isn’t kept out, or let in, because of its point of view.</p>' +
      '<h2>What the ages mean</h2>' +
      '<ul class="ab-list">' +
      '<li><b>The age on the badge</b> is the older of two things: what is on the page, scored from 0 to 10 in eight kinds of content, and who usually reads the book.</li>' +
      '<li><b>“Sold for”</b> is the publisher’s own range, or a bookseller’s where the publisher’s page wouldn’t open.</li>' +
      '<li><b>“Usually read at”</b> is our own estimate of the usual readers, for books we haven’t looked up yet.</li>' +
      '<li><b>“Age not established”</b> means the reviews we read say nothing about one or more kinds of content, such as drinking or grief. The page names what is missing. Those books stay out of the age lists until someone has read them.</li>' +
      '<li><b>When our age is the older one,</b> the page says so and names what raises it. <i>Charlotte’s Web</i> is an example: many kids meet it at 8, and we suggest 10 because of the grief in it.</li>' +
      '</ul>' +
      '<p>A review covers one book, not the whole series. Later books in a series are often written for older readers.</p>' +
      '<h2>How the reviews are made, and our limits</h2>' +
      '<p><strong>The same questions for every book.</strong> Each review says what the book teaches about life, what is on the page, which ideas it holds up or pushes against, who wins, and where minds change. Where a grade is given, it comes with written reasons.</p>' +
      '<p><strong>Who writes them, plainly.</strong> The reviews are written with an AI model (Claude) from summaries, reference works, reviews and published interviews. No review has yet been checked line by line against the full book. Studies find that AI models tend to lean left of center on political questions, so we check for that tilt, and grades for a tradition are informed estimates until readers from that tradition review them.</p>' +
      '<p><strong>Corrections.</strong> If a review gets a book wrong, tell us at the shop or through the contact details on <a href="../#visit">our home page</a>. We fix it and note the change.</p>' +
      '<h2>More guides</h2>' +
      '<p>The <a href="../school-guide/">School Reading Guide</a> covers what students read in class, and the <a href="../classics-guide/">Classics guide</a> covers the great books for families. <a href="../books/">The Book Guide</a> searches several guides at once.</p>' +
      '</div>'
    );
  };
  if (location.hash === '#about') {
    var app = document.getElementById('app');
    if (app) app.innerHTML = window.viewAbout();
  }
})();
