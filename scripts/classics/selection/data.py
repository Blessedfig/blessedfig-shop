# Evidence encoding for the classics ranking. Every hit below comes from a sourced line in the
# research notes. Tracks: P = prose (novels, novellas, memoir), D = drama, V = epic/long verse,
# K = children's (picture books flagged pb). Flags: en = English-language original, us = U.S.
# author (Newbery eligibility), pb = picture book, faith = explicitly religious subject.
# Status: C = covered (76), IP = in progress (128), M = missing from both lists.

E = []


def b(title, year, track, flags, status, **src):
    E.append(dict(title=title, year=year, track=track, flags=set(flags.split()), status=status, src=src))


# ---------------- COVERED (76) ----------------
b('Pride and Prejudice', 1813, 'P', 'en', 'C', sjc='req', hc='m', tgb=9, bbc03=2, gar18=4, gut=2)
b('Frankenstein', 1818, 'P', 'en', 'C', ncte=10, osp16=5, preply=2, dq20=1.0, gar18='m', gut=1)
b('Jane Eyre', 1847, 'P', 'en', 'C', bbc03=10, gar18=10, tgb=24, gut=34)
b('Wuthering Heights', 1847, 'P', 'en', 'C', bbc03=12, gar18='m', tgb=12)
b('Great Expectations', 1861, 'P', 'en', 'C', and64=5, bbc03=17, gar18='m', gut=32)
b('A Tale of Two Cities', 1859, 'P', 'en', 'C', and64=8, bbc03=63, gut=25)
b('A Christmas Carol', 1843, 'P', 'en', 'C', bbc03=47)
b('Moby-Dick', 1851, 'P', 'en', 'C', sjc='el', gar18='m', tgb=8, gut=3)
b('The Scarlet Letter', 1850, 'P', 'en', 'C', app89=6, and64=9, ark=11, sjc='req', hc='m', gut=36)
b(
    'Adventures of Huckleberry Finn',
    1884,
    'P',
    'en',
    'C',
    ncte=15,
    ark=12,
    app89=3,
    sjc='req',
    tgb=22,
    gut=33,
    c90=5,
    c00=14,
    c10=33,
    alatop=2,
)
b('Little Women', 1868, 'K', 'en us', 'C', f12=47, nea07='m', bbc23=17, bbc03=18, gar18=8, gut=8)
b('Crime and Punishment', 1866, 'P', '', 'C', hc='m', tgb=13, bbc03=60, gar18='m', gut=24)
b('The Count of Monte Cristo', 1844, 'P', '', 'C', bbc03=44, gar18='m')
b('Les Miserables', 1862, 'P', '', 'C')
b('Dracula', 1897, 'P', 'en', 'C', gut=28)
b('The Picture of Dorian Gray', 1890, 'P', 'en', 'C', gar18='m', gut=23)
b('The Odyssey', -700, 'V', '', 'C', ark=8, osp16=11, sjc='req', hc='m', gbww='m')
b('Don Quixote', 1605, 'P', '', 'C', sjc='req', hc='m', gbww='m', tgb=11, gar18='m')
b(
    'The Great Gatsby',
    1925,
    'P',
    'en',
    'C',
    ncte=2,
    ark=5,
    app89=9,
    ar07=17,
    mlb=2,
    time='m',
    tgb=2,
    bbc03=43,
    gar18='m',
    gut=22,
    radcl=1,
)
b('Treasure Island', 1883, 'K', 'en', 'C', bbc03=36, bbc23='m')
b('Romeo and Juliet', 1597, 'D', 'en', 'C', ncte=1, ark=1, alscw=1, app89=1, ar07=20, gbww='m', gut=4)
b('Hamlet', 1603, 'D', 'en', 'C', ncte=8, app89=8, and64=6, osp16=10, sjc='req', gbww='m')
b('Macbeth', 1623, 'D', 'en', 'C', ncte=4, app89=2, and64=1, sjc='req', gbww='m')
b("The Pilgrim's Progress", 1678, 'P', 'en faith', 'C', hc='m', gar18='m')
b('Robinson Crusoe', 1719, 'P', 'en', 'C')
b("Gulliver's Travels", 1726, 'P', 'en', 'C', sjc='req', gar18='m')
b('Anna Karenina', 1878, 'P', '', 'C', hc='m', tgb=14, bbc03=54)
b('The Brothers Karamazov', 1880, 'P', 'faith', 'C', sjc='req', gbww='m', gut=35)
b('Heart of Darkness', 1902, 'P', 'en', 'C', osp16=15, dq20=1.0, mlb=67, sjc='req', tgb=23, gar18='m', gut=39)
b('Animal Farm', 1945, 'P', 'en', 'C', ark=9, ar07=16, mlb=31, time='m', bbc03=46, radcl=14)
b(
    'Nineteen Eighty-Four',
    1949,
    'P',
    'en',
    'C',
    mlb=13,
    time='m',
    tgb=4,
    bbc03=8,
    gar18='m',
    nyplco=3,
    c10=79,
    radcl=9,
)
b(
    'To Kill a Mockingbird',
    1960,
    'P',
    'en',
    'C',
    ncte=6,
    ark=4,
    alscw=2,
    app89=5,
    ar07=1,
    time='m',
    tgb=10,
    bbc03=6,
    gar18=1,
    nyplco=5,
    c90=40,
    c00=21,
    c10=15,
    alatop=4,
    radcl=4,
)
b(
    'The Lion, the Witch and the Wardrobe',
    1950,
    'K',
    'en',
    'C',
    f12=5,
    nypl13='m',
    nea07='m',
    bbc23=7,
    bbc03=9,
    gar18=9,
)
b('The Hobbit', 1937, 'K', 'en', 'C', f12=14, nypl13='m', nea07='m', bbc23=5)
b(
    'Lord of the Flies',
    1954,
    'P',
    'en',
    'C',
    ark=14,
    app89=10,
    ar07=14,
    mlb=41,
    time='m',
    bbc03=70,
    c90=68,
    radcl=8,
)
b(
    'Of Mice and Men',
    1937,
    'P',
    'en',
    'C',
    ncte=5,
    ark=6,
    app89=7,
    ar07=3,
    c90=6,
    c00=5,
    c10=28,
    alatop=4,
    radcl=11,
)
b('The Adventures of Tom Sawyer', 1876, 'K', 'en us', 'C', gar18='m', c90=83)
b("Alice's Adventures in Wonderland", 1865, 'K', 'en', 'C', f12=31, bbc23=2, bbc03=30, gar18='m', gut=18)
b('The Call of the Wild', 1903, 'P', 'en', 'C', mlb=88, gar18='m', radcl=26)
b('Dr Jekyll and Mr Hyde', 1886, 'P', 'en', 'C', gut=30)
b('Fahrenheit 451', 1953, 'P', 'en', 'C', ncte=9, ark=15, nyplco=7, c00=69)
b(
    'The Catcher in the Rye',
    1951,
    'P',
    'en',
    'C',
    mlb=64,
    time='m',
    tgb=5,
    bbc03=15,
    gar18='m',
    c90=10,
    c00=19,
    c10=49,
    radcl=2,
)
b('The Old Man and the Sea', 1952, 'P', 'en', 'C', ar07=43)
b('The Crucible', 1953, 'D', 'en', 'C', ncte=3, ark=3, alscw=3, ar07=13)
b('Anne of Green Gables', 1908, 'K', 'en', 'C', f12=8, bbc23=11, gar18='m')
b('The Secret Garden', 1911, 'K', 'en', 'C', f12=15, nea07='m')
b('Peter Pan', 1911, 'K', 'en', 'C', f12=86)
b('The Wonderful Wizard of Oz', 1900, 'K', 'en us', 'C', f12=41)
b('Black Beauty', 1877, 'K', 'en', 'C')
b('Heidi', 1881, 'K', '', 'C', bbc23=19)
b('The Jungle Book', 1894, 'K', 'en', 'C')
b('The Wind in the Willows', 1908, 'K', 'en', 'C')
b('Winnie-the-Pooh', 1926, 'K', 'en', 'C', f12=26, nypl13='m', bbc23=8, bbc03=7)
b('The Tale of Peter Rabbit', 1902, 'K', 'en pb', 'C')
b('The Velveteen Rabbit', 1922, 'K', 'en pb', 'C', nea07='m')
b('Pinocchio', 1883, 'K', '', 'C')
b('A Little Princess', 1905, 'K', 'en', 'C', f12=56, nea07='m')
b(
    "Charlotte's Web",
    1952,
    'K',
    'en us',
    'C',
    f12=1,
    nypl13='m',
    nea07='m',
    bbc23=9,
    newb='honor',
    gar18=7,
    nyplco=6,
)
b('Little House in the Big Woods', 1932, 'K', 'en us', 'C', f12=19, nea07='m')
b('Where the Red Fern Grows', 1961, 'K', 'en us', 'C', f12=34)
b(
    'A Wrinkle in Time',
    1962,
    'K',
    'en us',
    'C',
    f12=2,
    nypl13='m',
    nea07='m',
    bbc23='m',
    newb='medal',
    c90=23,
    c00=90,
)
b('Bridge to Terabithia', 1977, 'K', 'en us', 'C', f12=10, nypl13='m', newb='medal', c90=8, c00=28, alatop=2)
b('Hatchet', 1987, 'K', 'en us', 'C', f12=23, nypl13='m', newb='honor')
b('Island of the Blue Dolphins', 1960, 'K', 'en us', 'C', f12=45, newb='medal')
b('Tuck Everlasting', 1975, 'K', 'en us', 'C', f12=16, nea07='m')
b('The Giver', 1993, 'K', 'en us', 'C', f12=4, nypl13='m', nea07='m', newb='medal', c90=11, c00=23, c10=61)
b('Number the Stars', 1989, 'K', 'en us', 'C', f12=50, newb='medal')
b('Charlie and the Chocolate Factory', 1964, 'K', 'en', 'C', f12=61, nea07='m', bbc23=18)
b('The Outsiders', 1967, 'P', 'en', 'C', c90=38)
b('A Separate Peace', 1959, 'P', 'en', 'C', ark=13, radcl=39)
b('Watership Down', 1972, 'P', 'en', 'C')
b('The Diary of a Young Girl', 1947, 'P', '', 'C', c10=62)
b('Night', 1956, 'P', '', 'C', ncte=7, ark=9)
b('The Red Badge of Courage', 1895, 'P', 'en', 'C', and64=7)
b('Old Yeller', 1956, 'K', 'en us', 'C', newb='honor')
b('Johnny Tremain', 1943, 'K', 'en us', 'C', newb='medal')

# ---------------- IN PROGRESS (128) ----------------
b('Brave New World', 1932, 'P', 'en', 'IP', mlb=5, bbc03=87, c90=54, c00=36, c10=26, alatop=2, radcl=13)
b('The Grapes of Wrath', 1939, 'P', 'en', 'IP', mlb=10, time='m', tgb=16, bbc03=29, gar18='m')
b('Their Eyes Were Watching God', 1937, 'P', 'en', 'IP', time='m', gar18='m', sjc='el', dq20=0.75)
b('Things Fall Apart', 1958, 'P', 'en', 'IP', time='m', gar18='m')
b('A Raisin in the Sun', 1959, 'D', 'en', 'IP')
b('Death of a Salesman', 1949, 'D', 'en', 'IP')
b('Our Town', 1938, 'D', 'en', 'IP', and64=4)
b('The Glass Menagerie', 1944, 'D', 'en', 'IP')
b('A Farewell to Arms', 1929, 'P', 'en', 'IP', mlb=74)
b('The Sun Also Rises', 1926, 'P', 'en', 'IP', mlb=45, time='m', gar18='m')
b('Slaughterhouse-Five', 1969, 'P', 'en', 'IP', mlb=18, time='m', radcl=24)
b('Catch-22', 1961, 'P', 'en', 'IP', mlb=7, time='m', tgb=19, bbc03=11, gar18='m')
b('Invisible Man', 1952, 'P', 'en', 'IP', mlb=19, time='m', gar18='m', sjc='el')
b('East of Eden', 1952, 'P', 'en', 'IP')
b('The Pearl', 1947, 'P', 'en', 'IP')
b('Cry, the Beloved Country', 1948, 'P', 'en', 'IP')
b('The Iliad', -750, 'V', '', 'IP', osp16=14, sjc='req', gbww='m')
b('The Aeneid', -19, 'V', '', 'IP', sjc='req', hc='m', gbww='m')
b('Beowulf', 1000, 'V', 'en', 'IP')
b('Oedipus Rex', -429, 'D', '', 'IP', osp16=9, dq20=0.75, sjc='req', gbww='m')
b('Antigone', -441, 'D', '', 'IP', ark=7, osp16=17, sjc='req', gbww='m')
b('Divine Comedy / Inferno', 1320, 'V', 'faith', 'IP', sjc='req', hc='m', gbww='m')
b('The Canterbury Tales', 1400, 'V', 'en', 'IP', osp16=16, preply=1, sjc='req', gbww='m')
b('Sir Gawain and the Green Knight', 1400, 'V', 'en', 'IP')
b('Paradise Lost', 1667, 'V', 'en faith', 'IP', preply=3, sjc='req', hc='m', gbww='m')
b("Le Morte d'Arthur", 1485, 'P', 'en', 'IP')
b('Doctor Faustus (Marlowe)', 1604, 'D', 'en', 'IP')
b('Faust (Goethe)', 1808, 'D', '', 'IP', sjc='req', gbww='m')
b('Candide', 1759, 'P', '', 'IP', sjc='el', gbww='m')
b('Tartuffe', 1664, 'D', '', 'IP')
b('The Song of Roland', 1100, 'V', '', 'IP')
b('The Tale of Genji', 1010, 'P', '', 'IP')
b("A Midsummer Night's Dream", 1600, 'D', 'en', 'IP', gbww='m')
b('Julius Caesar', 1599, 'D', 'en', 'IP', ark=2, app89=4, and64=2, gbww='m')
b('Othello', 1622, 'D', 'en', 'IP', sjc='req', gbww='m')
b('King Lear', 1608, 'D', 'en', 'IP', sjc='req', gbww='m')
b('The Tempest', 1623, 'D', 'en', 'IP', sjc='req', gbww='m')
b('The Merchant of Venice', 1600, 'D', 'en', 'IP', gbww='m')
b('Twelfth Night', 1623, 'D', 'en', 'IP', gbww='m')
b('Much Ado About Nothing', 1600, 'D', 'en', 'IP', gbww='m')
b('Sense and Sensibility', 1811, 'P', 'en', 'IP')
b('Emma', 1815, 'P', 'en', 'IP', sjc='req', bbc03=40)
b('Persuasion', 1817, 'P', 'en', 'IP', bbc03=38)
b("A Doll's House", 1879, 'D', '', 'IP', gut=19)
b('The Importance of Being Earnest', 1895, 'D', 'en', 'IP', gut=20)
b('Pygmalion', 1913, 'D', 'en', 'IP')
b('Cyrano de Bergerac', 1897, 'D', '', 'IP')
b('The Cherry Orchard', 1904, 'D', '', 'IP')
b('Oliver Twist', 1838, 'P', 'en', 'IP')
b('David Copperfield', 1850, 'P', 'en', 'IP', hc='m', bbc03=34)
b("Uncle Tom's Cabin", 1852, 'P', 'en faith', 'IP')
b('Narrative of the Life of Frederick Douglass', 1845, 'P', 'en', 'IP')
b('Walden', 1854, 'P', 'en', 'IP')
b('Middlemarch', 1871, 'P', 'en', 'IP', sjc='req', tgb=25, bbc03=27, gut=5)
b('Madame Bovary', 1857, 'P', '', 'IP', sjc='el', tgb=20)
b('Silas Marner', 1861, 'P', 'en', 'IP', and64=3)
b('War and Peace', 1869, 'P', '', 'IP', sjc='req', gbww='m', tgb=15, bbc03=20, gar18='m')
b('The Hunchback of Notre-Dame', 1831, 'P', '', 'IP', hc='m')
b('The Three Musketeers', 1844, 'P', '', 'IP')
b('Ivanhoe', 1819, 'P', 'en', 'IP')
b('The Last of the Mohicans', 1826, 'P', 'en', 'IP')
b('Fathers and Sons', 1862, 'P', '', 'IP', hc='m')
b('The Idiot', 1869, 'P', '', 'IP')
b("Tess of the d'Urbervilles", 1891, 'P', 'en', 'IP', bbc03=26)
b('The Time Machine', 1895, 'P', 'en', 'IP')
b('The War of the Worlds', 1898, 'P', 'en', 'IP')
b('Twenty Thousand Leagues Under the Seas', 1870, 'P', '', 'IP')
b('Around the World in Eighty Days', 1872, 'P', '', 'IP')
b('Journey to the Center of the Earth', 1864, 'P', '', 'IP')
b('Kidnapped', 1886, 'P', 'en', 'IP')
b('The Hound of the Baskervilles', 1902, 'P', 'en', 'IP')
b('The Prince and the Pauper', 1881, 'P', 'en', 'IP')
b('The Metamorphosis', 1915, 'P', '', 'IP', gut=21)
b('Siddhartha', 1922, 'P', 'faith', 'IP')
b('The Awakening', 1899, 'P', 'en', 'IP')
b('Ethan Frome', 1911, 'P', 'en', 'IP')
b('The Jungle', 1906, 'P', 'en', 'IP')
b('The Stranger', 1942, 'P', '', 'IP')
b('All Quiet on the Western Front', 1929, 'P', '', 'IP')
b('The Age of Innocence', 1920, 'P', 'en', 'IP', mlb=58)
b('The House of the Seven Gables', 1851, 'P', 'en', 'IP')
b('The Legend of Sleepy Hollow', 1820, 'P', 'en', 'IP', hc='m')
b('The Turn of the Screw', 1898, 'P', 'en', 'IP')
b('The Portrait of a Lady', 1881, 'P', 'en', 'IP', hc='m', sjc='el')
b('My Antonia', 1918, 'P', 'en', 'IP')
b('O Pioneers!', 1913, 'P', 'en', 'IP')
b('Death Comes for the Archbishop', 1927, 'P', 'en faith', 'IP', mlb=61)
b('The Virginian', 1902, 'P', 'en', 'IP')
b('Gone with the Wind', 1936, 'P', 'en', 'IP', time='m', bbc03=21, gar18=6)
b('A Tree Grows in Brooklyn', 1943, 'P', 'en', 'IP')
b('The Good Earth', 1931, 'P', 'en', 'IP')
b('The Chosen', 1967, 'P', 'en faith', 'IP')
b('Beloved', 1987, 'P', 'en', 'IP', time='m', gar18='m', sjc='el', dq20=1.0)
b('The Color Purple', 1982, 'P', 'en', 'IP')
b('The Things They Carried', 1990, 'P', 'en', 'IP')
b('The Joy Luck Club', 1989, 'P', 'en', 'IP')
b('Mrs Dalloway', 1925, 'P', 'en', 'IP', time='m', sjc='req')
b('A Passage to India', 1924, 'P', 'en', 'IP', mlb=25)
b('Howards End', 1910, 'P', 'en', 'IP')
b('Lord Jim', 1900, 'P', 'en', 'IP')
b('Brideshead Revisited', 1945, 'P', 'en faith', 'IP', mlb=80, time='m', bbc03='m')
b('The Lord of the Rings', 1954, 'P', 'en', 'IP', time='m', tgb=17, bbc03=1, gar18=5, radcl=29)
b('The Screwtape Letters', 1942, 'P', 'en faith', 'IP')
b('Rebecca', 1938, 'P', 'en', 'IP')
b('The Little Prince', 1943, 'K', '', 'IP', f12=95, nypl13='m', bbc23=4)
b('One Hundred Years of Solitude', 1967, 'P', '', 'IP', sjc='el', tgb=1, bbc03=32, gar18='m')
b('The Plague', 1947, 'P', '', 'IP')
b('One Day in the Life of Ivan Denisovich', 1962, 'P', '', 'IP')
b('Doctor Zhivago', 1957, 'P', '', 'IP')
b('The Master and Margarita', 1967, 'P', '', 'IP')
b('Journey to the West', 1592, 'P', 'faith', 'IP')
b('The Leopard', 1958, 'P', '', 'IP')
b('Hedda Gabler', 1890, 'D', '', 'IP')
b('A Streetcar Named Desire', 1947, 'D', 'en', 'IP')
b('Waiting for Godot', 1953, 'D', '', 'IP', sjc='el')
b("Long Day's Journey into Night", 1956, 'D', 'en', 'IP')
b('Inherit the Wind', 1955, 'D', 'en', 'IP')
b('Twelve Angry Men', 1954, 'D', 'en', 'IP')
b('The Miracle Worker', 1959, 'D', 'en', 'IP')
b('Fences', 1985, 'D', 'en', 'IP')
b(
    'Roll of Thunder, Hear My Cry',
    1976,
    'K',
    'en us',
    'IP',
    f12=32,
    nypl13='m',
    newb='medal',
    c00=66,
    alatop=1,
)
b('The Phantom Tollbooth', 1961, 'K', 'en us', 'IP', f12=21, nypl13='m', nea07='m')
b(
    'From the Mixed-Up Files of Mrs. Basil E. Frankweiler',
    1967,
    'K',
    'en us',
    'IP',
    f12=7,
    nypl13='m',
    nea07='m',
    bbc23='m',
    newb='medal',
)
b('The Witch of Blackbird Pond', 1958, 'K', 'en us', 'IP', f12=36, newb='medal')
b('Sounder', 1969, 'K', 'en us', 'IP', newb='medal')
b('The Westing Game', 1978, 'K', 'en us', 'IP', f12=9, nypl13='m', newb='medal')
b('Holes', 1998, 'K', 'en us', 'IP', f12=6, nypl13='m', newb='medal')
b('Matilda', 1988, 'K', 'en', 'IP', f12=30, nypl13='m', bbc23=10)

# ---------------- MISSING FROM BOTH LISTS (evidence found) ----------------
# adult / teen prose
b('Ulysses', 1922, 'P', 'en', 'M', mlb=1, sjc='el', tgb=3, bbc03=78)
b('Lolita', 1955, 'P', 'en', 'M', mlb=4, time='m', tgb=7)
b('The Sound and the Fury', 1929, 'P', 'en', 'M', mlb=6, time='m', tgb=18)
b('To the Lighthouse', 1927, 'P', 'en', 'M', mlb=15, time='m', sjc='req')
b('A Portrait of the Artist as a Young Man', 1916, 'P', 'en faith', 'M', mlb=3)
b('Darkness at Noon', 1940, 'P', 'en', 'M', mlb=8)
b('Sons and Lovers', 1913, 'P', 'en', 'M', mlb=9)
b('A Clockwork Orange', 1962, 'P', 'en', 'M', mlb='m', time='m')
b('On the Road', 1957, 'P', 'en', 'M', mlb=55, time='m', bbc03='m')
b("Midnight's Children", 1981, 'P', 'en', 'M', mlb=90, time='m', bbc03='m')
b('Kim', 1901, 'P', 'en', 'M', mlb=78)
b('Wide Sargasso Sea', 1966, 'P', 'en', 'M', mlb=94)
b('In Search of Lost Time', 1913, 'P', '', 'M', tgb=6)
b('Tom Jones', 1749, 'P', 'en', 'M', hc='m', gbww='m', gut=15)
b('Tristram Shandy', 1759, 'P', 'en', 'M', gbww='m')
b('Vanity Fair', 1848, 'P', 'en', 'M', hc='m')
b('The Mill on the Floss', 1860, 'P', 'en', 'M', hc='m')
b('Bleak House', 1853, 'P', 'en', 'M', bbc03=79)
b('The Bluest Eye', 1970, 'P', 'en', 'M', ncte=16, alatop=8)
b('Song of Solomon', 1977, 'P', 'en', 'M', sjc='req')
b('White Teeth', 2000, 'P', 'en', 'M', time='m', osp100=65)
b('The Perks of Being a Wallflower', 1999, 'P', 'en', 'M', ncte=17, alatop=1)
b("The Handmaid's Tale", 1985, 'P', 'en', 'M', ncte=14)
b("The Hitchhiker's Guide to the Galaxy", 1979, 'P', 'en', 'M', bbc03=4, gar18='m')
b('Dune', 1965, 'P', 'en', 'M', bbc03='m', gar18='m')
b('The Stand', 1978, 'P', 'en', 'M', bbc03='m', gar18='m')
b('Outlander', 1991, 'P', 'en', 'M', gar18=2)
b('Incidents in the Life of a Slave Girl', 1861, 'P', 'en', 'M', dq20=0.75)
b('I Know Why the Caged Bird Sings', 1969, 'P', 'en', 'M', c00=6, c10=88, alatop=4)
b('The Betrothed (I Promessi Sposi)', 1827, 'P', 'faith', 'M', hc='m')
b('Pere Goriot', 1835, 'P', '', 'M', hc='m')
b('Cousin Bette', 1846, 'P', '', 'M', gbww='m')
b('Gargantua and Pantagruel', 1532, 'P', '', 'M', gbww='m')
b('A Room with a View', 1908, 'P', 'en', 'M', gut=6)
b('Cranford', 1853, 'P', 'en', 'M', gut=12)
b('The Blue Castle', 1926, 'P', 'en', 'M', gut=10)
b('The Enchanted April', 1922, 'P', 'en', 'M', gut=9)
b('Twenty Years After', 1845, 'P', '', 'M', gut=16)
b('Noli Me Tangere', 1887, 'P', '', 'M', gut=29)
b('El Filibusterismo', 1891, 'P', '', 'M', gut=27)
b('The Adventures of Sherlock Holmes', 1892, 'P', 'en', 'M', gut=38)
b('The Chocolate War', 1974, 'P', 'en', 'M', c90=4, c00=3, alatop=7)
b('Flowers for Algernon', 1966, 'P', 'en', 'M', c90=43)
# drama
b('The Oresteia', -458, 'D', '', 'M', sjc='req', gbww='m')
b('Prometheus Bound', -460, 'D', '', 'M', sjc='req', gbww='m')
b('Oedipus at Colonus', -401, 'D', '', 'M', sjc='req', gbww='m')
b('Philoctetes', -409, 'D', '', 'M', sjc='req', gbww='m')
b('Ajax (Sophocles)', -440, 'D', '', 'M', sjc='req', gbww='m')
b('The Bacchae', -405, 'D', '', 'M', sjc='req', gbww='m')
b('Hippolytus', -428, 'D', '', 'M', sjc='req', gbww='m')
b('The Clouds', -423, 'D', '', 'M', sjc='req', gbww='m')
b('Richard II', 1597, 'D', 'en', 'M', sjc='req', gbww='m')
b('Henry IV (Parts 1-2)', 1598, 'D', 'en', 'M', sjc='req', gbww='m')
b('As You Like It', 1623, 'D', 'en', 'M', sjc='req', gbww='m')
b('Samson Agonistes', 1671, 'D', 'en faith', 'M', hc='m', gbww='m')
b('The Misanthrope', 1666, 'D', '', 'M', sjc='req')
b('Phedre', 1677, 'D', '', 'M', sjc='req')
# verse
b("Shakespeare's Sonnets", 1609, 'V', 'en', 'M', sjc='req', gbww='m')
b('Troilus and Criseyde', 1385, 'V', 'en', 'M', gbww='m')
b('The Prelude', 1850, 'V', 'en', 'M', sjc='req')
# children's
b(
    "Harry Potter and the Sorcerer's Stone (series)",
    1997,
    'K',
    'en',
    'M',
    f12=3,
    nypl13='m',
    nea07='m',
    bbc23=13,
    bbc03=5,
    gar18=3,
    nyplco=9,
    c90=48,
    c00=1,
    alatop=4,
)
b('The Golden Compass / His Dark Materials', 1995, 'K', 'en', 'M', f12=28, bbc23=6, bbc03=3, c00=8, alatop=2)
b('Where the Wild Things Are', 1963, 'K', 'en us pb', 'M', nypl13='m', nea07='m', bbc23=1, nyplco=4)
b('Goodnight Moon', 1947, 'K', 'en us pb', 'M', nypl13='m', nea07='m', bbc23=20)
b('The Very Hungry Caterpillar', 1969, 'K', 'en us pb', 'M', nypl13='m', bbc23=14, nyplco=10)
b('The Snowy Day', 1962, 'K', 'en us pb', 'M', nypl13='m', nea07='m', nyplco=1)
b('The Cat in the Hat', 1957, 'K', 'en us pb', 'M', nypl13='m', bbc23='m', nyplco=2)
b('Make Way for Ducklings', 1941, 'K', 'en us pb', 'M', nypl13='m', nea07='m')
b('Harold and the Purple Crayon', 1955, 'K', 'en us pb', 'M', nypl13='m', nea07='m')
b('Pippi Longstocking', 1945, 'K', '', 'M', f12=91, nypl13='m', bbc23=3)
b('Mrs. Frisby and the Rats of NIMH', 1971, 'K', 'en us', 'M', f12=33, nypl13='m', newb='medal')
b('Harriet the Spy', 1964, 'K', 'en us', 'M', f12=17, nypl13='m')
b('The Book of Three', 1964, 'K', 'en us', 'M', f12=18, nypl13='m')
b('The Dark Is Rising', 1973, 'K', 'en', 'M', f12=22, nea07='m', bbc23=15)
b('Ramona the Pest', 1968, 'K', 'en us', 'M', f12=24, nypl13='m')
b('Tales of a Fourth Grade Nothing', 1972, 'K', 'en us', 'M', f12=35, nypl13='m')
b('Little House on the Prairie', 1935, 'K', 'en us', 'M', f12=27)
b('The Long Winter', 1940, 'K', 'en us', 'M', f12=84, newb='honor')
b('My Side of the Mountain', 1959, 'K', 'en us', 'M', f12=77, nea07='m', newb='honor')
b("Mr. Popper's Penguins", 1938, 'K', 'en us', 'M', nypl13='m', newb='honor')
b("My Father's Dragon", 1948, 'K', 'en us', 'M', f12=49, nypl13='m')
b('The Hundred Dresses', 1944, 'K', 'en us', 'M', nea07='m', newb='honor')
b('The BFG', 1982, 'K', 'en', 'M', f12=88, nea07='m', bbc23='m')
b('The Witches', 1983, 'K', 'en', 'M', f12=81, bbc23='m', c90=22)
b('Jacob Have I Loved', 1980, 'K', 'en us', 'M', f12=43, newb='medal')
b('Maniac Magee', 1990, 'K', 'en us', 'M', f12=40, nea07='m', newb='medal')
b('Walk Two Moons', 1994, 'K', 'en us', 'M', f12=70, newb='medal')
b('The Twenty-One Balloons', 1947, 'K', 'en us', 'M', f12=64, newb='medal')
b('The High King', 1968, 'K', 'en us', 'M', f12=68, newb='medal')
b('Because of Winn-Dixie', 2000, 'K', 'en us', 'M', f12=20, nea07='m', newb='honor')
b('Bud, Not Buddy', 1999, 'K', 'en us', 'M', f12=60, newb='medal')
b("Hans Christian Andersen's Fairy Tales", 1835, 'F', '', 'M', hc='m', bbc23=12)
b("Grimm's Fairy Tales", 1812, 'F', '', 'M', hc='m')
b("Aesop's Fables", -550, 'F', '', 'M', hc='m')
b('The Thousand and One Nights', 900, 'F', '', 'M', hc='m')
b('Julie of the Wolves', 1972, 'K', 'en us', 'M', newb='medal', c90=32, c00=91, alatop=1)
b("Are You There God? It's Me, Margaret", 1970, 'K', 'en us', 'M', f12=74, c90=60, c00=99)
b('The Great Gilly Hopkins', 1978, 'K', 'en us', 'M', f12=63, c90=20, c00=52)
b('Green Eggs and Ham', 1960, 'K', 'en us pb', 'M', nypl13='m')
b('Madeline', 1939, 'K', 'en us pb', 'M', nypl13='m')
b('Curious George', 1941, 'K', 'en us pb', 'M', nypl13='m')
b('Millions of Cats', 1928, 'K', 'en us pb', 'M', nypl13='m')
b('The Story of Ferdinand', 1936, 'K', 'en us pb', 'M', nypl13='m')
b('Frog and Toad Are Friends', 1970, 'K', 'en us pb', 'M', nypl13='m')
b('The Borrowers', 1952, 'K', 'en', 'M', nypl13='m')
b('All-of-a-Kind Family', 1951, 'K', 'en us', 'M', nypl13='m')
b("D'Aulaires' Book of Greek Myths", 1962, 'K', 'en us', 'M', nypl13='m')
b('Mike Mulligan and His Steam Shovel', 1939, 'K', 'en us pb', 'M', nea07='m')
b('The Little Engine That Could', 1930, 'K', 'en us pb', 'M', nea07='m')
b('The Giving Tree', 1964, 'K', 'en us pb', 'M', nea07='m')
b('Where the Sidewalk Ends', 1974, 'K', 'en us pb', 'M', nea07='m')
b('Sarah, Plain and Tall', 1985, 'K', 'en us', 'M', newb='medal')
b('The Voyages of Doctor Dolittle', 1922, 'K', 'en', 'M', newb='medal')
b('The Watsons Go to Birmingham-1963', 1995, 'K', 'en us', 'M', f12=25)
b('The Thief', 1996, 'K', 'en us', 'M', f12=13)
b('The Cricket in Times Square', 1960, 'K', 'en us', 'M', f12=82)
b('The Best Christmas Pageant Ever', 1972, 'K', 'en us faith', 'M', f12=73)
b('The Boxcar Children', 1942, 'K', 'en us', 'M', f12=99)
b('The Horse and His Boy', 1954, 'K', 'en', 'M', f12=96)
b('Danny, the Champion of the World', 1975, 'K', 'en', 'M', bbc23='m')
b('Dear Mr. Henshaw', 1983, 'K', 'en us', 'M', newb='medal')
b('Shiloh', 1991, 'K', 'en us', 'M', newb='medal')
b('The Grey King', 1975, 'K', 'en', 'M', newb='medal')
b('My Brother Sam Is Dead', 1974, 'K', 'en us', 'M', c90=12, c00=27)
b('Frog and Toad Together', 1972, 'K', 'en us pb', 'M', newb='honor')
b('Ramona and Her Father', 1977, 'K', 'en us', 'M', newb='honor')
b('Ramona Quimby, Age 8', 1981, 'K', 'en us', 'M', newb='honor')
b('On the Banks of Plum Creek', 1937, 'K', 'en us', 'M', newb='honor')
b('By the Shores of Silver Lake', 1939, 'K', 'en us', 'M', newb='honor')
b('Little Town on the Prairie', 1941, 'K', 'en us', 'M', newb='honor')
b('These Happy Golden Years', 1943, 'K', 'en us', 'M', newb='honor')
