# Stillnote — Expressive fingerstyle on nylon strings

[Open the studio](https://mhdkarimi2002.github.io/guitar-mastery/#today) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Repertoire](https://mhdkarimi2002.github.io/guitar-mastery/#songs) · [Study](https://mhdkarimi2002.github.io/guitar-mastery/#study)

## How to follow the course

Start at Level 0 with posture, tuning and pulse. Levels 1–3 build a melody, add chords and bring the thumb and fingers together. Levels 4–6 use classical pieces to teach connected playing, shifts, balance and phrasing. Try a short task from one of your four goal pieces at each of these six levels.

At Level 7, play *Married Life* and *Merry-Go-Round of Life* with a light waltz pulse. Tárrega’s *Adelita* is an optional study in contrast. Level 8 brings together two complete solo performances, *The Last of Us* and *Nothing Else Matters*. Use the listening checklists to compare two unedited recordings at least a week apart.

The roadmap groups nine levels into three grades. Open a module to follow its skill tutorials, try its assignment and check readiness. Module and level progress are separate. Repertoire contains 23 assignments with individual covers, technique tips, expressive choices and checkpoints. Study has 30 supporting topics. Earlier progress is retained. The new Level 7 and 8 projects have their own completion checks.

The first nine assignments link to the [free Werner method](https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/). The course also draws on [Bradford Werner](https://www.thisisclassicalguitar.com/classical-guitar-repertoire-lessons-grade-3/), [Simon Powis](https://www.classicalguitarcorner.com/graded-repertoire-for-classical-guitar-tab/) and the [RCM syllabus](https://teacherportal.rcmusic.com/Resources/Syllabus-Classical-Guitar). Check tuning, capo and fingering in the edition you choose. Alternative paid scores may differ from the linked tutorials.

Cover illustrations and roadmap banners are original AI-generated visuals. Scores and performances stay on their respective sites.

Suggested 45-minute day — 5 min warmup, 15 min roadmap, 10 min musicianship, 15 min repertoire and reflection. Use the timer, metronome, six-string fretboard, ear quizzes, reading lab, tuning references and recorder as needed.

## [Chordbook](https://mhdkarimi2002.github.io/guitar-mastery/#chordbook)

Open the chordbook from a level for that level’s shapes, or use the sidebar for the current level. Levels 0 and 1 preview the first grips. Starting at Level 2 each tab separates new shapes from review. The diagrams show isolated examples for the course in standard tuning. Exact fingerings, capo and tuning depend on the edition. Marking a shape learned is independent of passing a level.

## Progress and sync

The existing localStorage format and encrypted GitHub sync are retained. Fingerstyle checkpoints, review items, repertoire assignments and ear attempts use distinct keys, so previous bass progress does not count toward the new curriculum. Older journal entries and encrypted data are preserved.

Optional GitHub sync uses a fine-grained token scoped to the chosen repository with Contents read/write permission. Use a unique passphrase of at least 12 characters. The browser encrypts synced progress and merges changes using the file SHA. Token and passphrase stay in memory until reload or disconnect. Local browser storage is plaintext; repository history exposes ciphertext and commit metadata. Keep backup passphrases safe.

## Development

GitHub Pages serves the `docs` directory on `main`.

```sh
python3 -m http.server 3000 --directory docs
npm test
```

Open http://localhost:3000/#today. Audio tools require a user gesture and compatible Web Audio browser. Microphone recording requires permission and HTTPS or localhost.
