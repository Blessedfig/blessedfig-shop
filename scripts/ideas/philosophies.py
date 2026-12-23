"""The philosophies a reader can explore at books/ideas/, grouped, with one plain line on each.

The groups and wording follow LENS_GROUPS in guide-app/deep.js; keep the two alike.
"""

GROUPS = [
    (
        'Faith and the spiritual',
        [
            ('Christian', 'God, sin, grace and redemption through Christ'),
            ('Jewish', "Covenant, God's law, and repairing the world"),
            ('Islamic', 'Submission to God and living by His guidance'),
            (
                'Hindu ideas',
                'Dharma, karma and rebirth; devotion to God in many forms; liberation of the soul',
            ),
            (
                'Buddhist ideas',
                'Suffering comes from craving; nothing is permanent; compassion and letting go bring peace',
            ),
            (
                'Dharmic (Hindu/Buddhist)',
                'Ideas Hindu and Buddhist traditions share: right duty, karma and rebirth',
            ),
            (
                'Taoist ideas',
                'Live in harmony with the Way: naturalness, balance of yin and yang, qi, and long life',
            ),
            ('Confucian ethics', 'Duty to parents and elders, harmony, lifelong self-cultivation'),
            ('Pantheist/New Age', 'Spirit as the universe itself: energy, oneness, manifesting'),
            ('Pagan/occult', 'Magic, spirits and nature gods; rituals, curses and pacts'),
            ('Feel-good faith', 'Be nice and be happy; God is mainly there to help when needed'),
        ],
    ),
    (
        'Meaning and purpose',
        [
            ('Secular humanism', 'Meaning and morality come from human reason and compassion, without God'),
            ('Naturalism', 'Only the natural world exists; nothing supernatural'),
            ('Existentialism', 'Life has no given meaning, so you must create your own'),
            ('Absurdism', 'Life is absurd, and the answer is to live fully anyway'),
            ('Nihilism', 'Nothing really matters; there is no real right or wrong'),
            ('Anti-natalism', 'Being born is a harm; it is better not to exist or have children'),
            ('Transhumanism', 'Technology should remake and improve human nature'),
        ],
    ),
    (
        'How to live and choose',
        [
            ('Classical virtue ethics', 'Building character: courage, honesty, justice and self-control'),
            ('Stoicism', 'Accept what you cannot control and master your emotions'),
            (
                'Duty ethics (deontology)',
                'Some things are right or wrong in themselves: keep your word, whatever it costs',
            ),
            (
                'Bushido / honor code',
                'Loyalty, courage and honor above life itself; better to die than live in disgrace',
            ),
            (
                'Pacifism / nonviolence',
                'Violence and war are wrong on principle; meet conflict without force',
            ),
            (
                'Utilitarianism',
                'The right choice is whatever does the most good overall, even if a few pay for it',
            ),
            ('Pragmatism', 'What works is what counts; judge ideas by their results'),
            ('Expressive individualism', 'Be true to yourself; your inner feelings define who you are'),
            ('Hedonism', 'Pleasure and enjoyment are the main point of life'),
            ('Consumerism', 'Happiness through buying, owning and status'),
            ('Strength rules', 'The strong deserve to win and to rule'),
        ],
    ),
    (
        'Society and politics',
        [
            ('Traditionalism', 'Keeping inherited customs, roles and faith'),
            ('Progressivism', 'Society should keep reforming toward greater equality'),
            ('Communitarianism', 'Community first, built by free people rather than imposed'),
            ('Authoritarianism', 'Obey the ruler, state or system over your own conscience'),
            ('Liberalism', 'Equal rights for each person, government by consent, the rule of law'),
            ('Libertarianism', 'As much personal freedom as possible, as little control as possible'),
            ('Anarchism', 'No ruler has the right to govern others by force; free cooperation instead'),
            ('Patriotism / nationalism', 'Love of country and readiness to serve and sacrifice for it'),
            ('Critical theory', 'Society is shaped by oppressor and oppressed groups'),
            ('Marxism', 'History as class struggle; owners exploit workers'),
            ('Feminism', 'Challenging limits placed on women and girls'),
            ('Postmodernism', 'No single truth; every big story about the world is suspect'),
            ('Environmentalism', 'Protecting nature; people as its stewards or its threat'),
        ],
    ),
]

# A family's tradition and the idea closest to it. A grade says how a title sits with such a family;
# the idea says whether the story itself argues for it. Readers often want the other one.
RELATED = {
    'Christian overall': 'Christian',
    'Orthodox Jewish': 'Jewish',
    'Conservative Jewish': 'Jewish',
    'Reform Jewish': 'Jewish',
    'Muslim': 'Islamic',
    'Hindu': 'Hindu ideas',
    'Buddhist': 'Buddhist ideas',
    'Wiccan / Pagan': 'Pagan/occult',
    'Traditional values': 'Traditionalism',
    'Progressive values': 'Progressivism',
    'Secular humanist': 'Secular humanism',
}
