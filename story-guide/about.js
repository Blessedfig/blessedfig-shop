/* Holy Books and Old Stories: "About this guide" (#about). Static, plain, neutral words.
   index.html loads it and the shared app routes #about to it. */
(function () {
  'use strict';
  window.viewAbout = function () {
    return `<div class="stack about"><h1>About this guide</h1>
      <p class="lede">People have told some of these stories for three thousand years, and still read them to children. We look at them one at a time, the way we look at novels and films. Folktales and fables sit beside them, on the same scale.</p>
      <h2>What we check</h2>
      <p>For each story: what happens, what it teaches, who comes out ahead and by what action, where someone’s mind changes, and how much violence, fear and sex is on the page. We go by what people do in the story as well as what it says. When the two differ, the page says so.</p>
      <h2>Fair to every faith</h2>
      <p>Every story gets the same questions and the same scale. We say who holds a story holy, if anyone does, and how believers, scholars and critics read it. We don’t say whether it is true, and we give no letter grades.</p>
      <h2>How we choose</h2>
      <p>We start with the stories people know best, and we also include the hard ones that children’s versions leave out. Some Native stories are meant to be told only by certain people or only in winter, so we won’t add any without checking that its own nation has shared it.</p>
      <h2>Who writes them, and our limits</h2>
      <p>The reviews are written with an AI model (Claude). The stories were checked against the text itself: the King James Bible, an English translation of the Quran, Ganguli’s translation of the Mahabharata, and the Book of Mormon. The Vedas and Upanishads were read in Sanskrit, the Ramayana in Tulsidas’s Awadhi poem, the Ramcharitmanas, and the Chinese classics in Chinese. The hadith were read in English translation, Tobit, Judith, Maccabees and the other books found in Catholic Bibles in the Douay-Rheims Bible, the Iliad in Alexander Pope’s translation and Plato in Benjamin Jowett’s. The Mishnah, the Guru Granth Sahib and the other Sikh books were read in English translation, Dante in Henry Cary’s translation, and Milton in his own words. Many of the folktales are Sara Cone Bryant’s retellings for children, which are often gentler than the older versions. The fairy tales, Aesop’s fables, the Norse myths, Gilgamesh and the Egyptian tales were read on web pages in old English versions, so check anything that matters to you against the linked text. Two readings of each story were scored apart, and a third settled the ones that disagreed. Other translations differ. Most of the notes on how people read each story still need sources, and no member of any faith has reviewed them yet.</p>
      <p>If we get a story wrong, tell us at the shop or through <a href="../#visit">our home page</a>. We’ll fix it.</p></div>`;
  };
  if (location.hash === '#about') {
    const app = document.getElementById('app');
    if (app) app.innerHTML = window.viewAbout();
  }
})();
