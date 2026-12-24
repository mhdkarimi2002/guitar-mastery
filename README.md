# Stillnote — Cinematic fingerstyle academy

[Open the studio](https://mhdkarimi2002.github.io/guitar-mastery/#today) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Repertoire](https://mhdkarimi2002.github.io/guitar-mastery/#songs) · [Study](https://mhdkarimi2002.github.io/guitar-mastery/#study)

Learn solo fingerstyle on a standard nylon-string guitar (E2–A2–D3–G3–B3–E4), with cinematic performance and independent arranging as long-term goals. Inspired by Nathan Mills' approach; not affiliated with Beyond The Guitar.

## How to follow the course

Start at Level 0 with posture, all six open strings, a tuning reference and a steady pulse. Levels 1–3 cover single melodies, chord accompaniment and independent voices. Levels 4–6 introduce graded solo repertoire, articulation, movement around the neck and interpretation. Levels 7–8 cover advanced textures, cinematic performance and an independent arranging project. Use the entry skills and recorded checkpoints to decide when to advance. These stages are independent of examination grades.

The roadmap groups nine levels into three grades and 28 modules. Preview a level’s modules, open the first unfinished one and follow its skill tutorials in order. Each module ends with a practical assignment and a readiness check. Marking a module complete saves your place. The level check is separate, and the optional tremolo module can be skipped. Level 0 previews the first three songs. Open Repertoire for the pieces, their relevant techniques, expressive choices and specific sections to record. The 30 supporting topics are mapped to the levels where they first become useful. The Today view follows your current level and repertoire status. Old drill bookmarks lead to the relevant repertoire.

The first nine assignments link to the [free Werner method](https://www.thisisclassicalguitar.com/free-classical-guitar-method-book-pdf/). The later lessons use graded resources by [Bradford Werner](https://www.thisisclassicalguitar.com/classical-guitar-repertoire-lessons-grade-3/), [Simon Powis](https://www.classicalguitarcorner.com/graded-repertoire-for-classical-guitar-tab/), the [RCM syllabus](https://teacherportal.rcmusic.com/Resources/Syllabus-Classical-Guitar) and [Nathan Mills](https://www.beyondtheguitar.com/blog/how-to-make-your-first-guitar-arrangement). Some scores are sold separately. The three film scores are optional. The free final project uses familiar traditional melodies.

The 24 cover illustrations and nine roadmap banners are original AI-generated visuals, independent of the publishers and performers. Scores and performances stay on their respective sites.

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
