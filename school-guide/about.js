/* The School Reading Guide: "About this guide" (#about). Static, plain, neutral words.
   index.html loads it and the shared app routes #about to it. */
(function () {
  'use strict';
  window.viewAbout = function () {
    return (
      '<div class="stack about" style="max-width:72ch">' +
      '<h1 style="display:block">About this guide</h1>' +
      '<p class="lede">This guide shows parents what students in grades 4 to 12 usually read in English class, and what each book or piece teaches, in the same neutral words for every family. Pick your family’s tradition if you’d like a grade.</p>' +
      '<h2>What students read in school now</h2>' +
      '<p>Most English classes now teach from a textbook anthology: short stories, poems, speeches, essays and excerpts, chosen by the publisher and the school. Whole books are fewer than many parents remember. In a 2025 national survey of 1,596 middle and high school English teachers, the RAND Corporation found that teachers assigned about four whole books a year on average, about two-thirds assigned one to four, and 9% assigned none. Another 2026 study found classes read about 2.8 books together, down from about four in 2010.</p>' +
      '<p>So this guide has two shelves for every grade: the <strong>whole books</strong> most often taught, and the <strong>short works</strong> found most often in the major textbooks.</p>' +
      '<h2 id="about-method">How we chose the books</h2>' +
      '<ul class="ab-list">' +
      '<li><b>Classics schools still teach.</b> From national teacher surveys (Applebee 1989; an Arkansas study of 784 courses, 2009; the National Council of Teachers of English’s survey of 4,096 teachers, 2023–24) and school reading records. <i>Romeo and Juliet</i>, <i>The Great Gatsby</i> and <i>The Crucible</i> top the latest survey.</li>' +
      '<li><b>Newer school books.</b> Books from 1975 on that teachers assign most, from the same teacher survey, the most-assigned lists teachers use for vocabulary, school reading records and the novels built into widely used curricula.</li>' +
      '<li><b>Short works.</b> Counted across the tables of contents of five major English programs, including Savvas myPerspectives, which Antigo’s schools use for grades 6 to 12. “The Tell-Tale Heart” appears in all five.</li>' +
      '</ul>' +
      '<p><strong>Grades are typical, not fixed.</strong> Where a survey gives a grade, we use it; otherwise we use the grade the curricula and reading records show most often. Every school chooses its own books, and Antigo’s schools don’t publish their book lists, so ask your child’s teacher what’s on this year’s list.</p>' +
      '<h2>How the reviews are made, and our limits</h2>' +
      '<p><strong>The same questions for every book.</strong> Each one is described with one fixed set of questions: what it teaches about life, eight kinds of content scored from 0 to 10, the ideas it carries and whether it holds them up, pushes against them or only explores them, where it finds hope, who wins, and where minds change: which characters end up acting differently, and what turned them. Every grade comes with written reasons.</p>' +
      '<p><strong>Two ages, side by side.</strong> The content age comes from what is on the page. When it is older than the grade that usually teaches the book, the page says so and names what raises it. When a book is mild but written for older students, such as <i>Walden</i>, we show the older age first.</p>' +
      '<p><strong>Grades follow the story, not the author.</strong> What an author said, and who they are, is shown as context; the grade rests on what the work itself says and shows.</p>' +
      '<p><strong>Who writes them, plainly.</strong> The reviews are written with an AI model (Claude) from summaries, reference works, reviews and published interviews. No review has yet been checked line by line against the full text, and no second reader has re-scored them. Studies find that AI models tend to lean left of center on political questions and to weigh care and fairness more than loyalty, authority and sanctity, so we check our grades for that tilt and treat the grades for traditions as informed estimates until readers from those traditions review them.</p>' +
      '<p><strong>Corrections.</strong> If a review gets a book wrong, tell us at the shop or through the contact details on <a href="../#visit">our home page</a>. We fix it and note the change.</p>' +
      '<h2>More guides</h2>' +
      '<p>The <a href="../classics-guide/">Classics guide</a> covers the great books for families, and the <a href="../manga-guide/">Manga guide</a> covers manga. <a href="../books/">The Book Guide</a> searches all of them at once.</p>' +
      '</div>'
    );
  };
  if (location.hash === '#about') {
    var app = document.getElementById('app');
    if (app) app.innerHTML = window.viewAbout();
  }
})();
