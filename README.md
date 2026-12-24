# Stillnote — Cinematic fingerstyle academy

[Open the studio](https://mhdkarimi2002.github.io/guitar-mastery/#today) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Repertoire](https://mhdkarimi2002.github.io/guitar-mastery/#songs) · [Study](https://mhdkarimi2002.github.io/guitar-mastery/#study)

Learn solo fingerstyle on a standard nylon-string guitar (E2–A2–D3–G3–B3–E4), with cinematic performance and independent arranging as long-term goals. Inspired by Nathan Mills' approach; not affiliated with Beyond The Guitar.

- Level 0: first session, posture, open strings, pitch and pulse.
- Levels 1–8: coordination, arpeggios, melody over bass, polyphony, expression, cinematic repertoire, advanced technique and arranging.
- 30 parallel lessons in theory, ear training, six-string fretboard, treble clef and rhythm.
- 24 repertoire assignments with external learning resources and artist studies. Assignments are indicative, not a promise that every advanced piece is immediately playable; use appropriate authorized or public-domain editions. No soundtrack audio or tabs are included.
- 15-minute guided practice blocks, standalone timer, metronome with gap mode, isolated technique drills, interactive fretboard, ear quizzes, reading lab, tuning references and microphone recording.

Suggested 45-minute day: 5 min warmup, 15 min roadmap, 10 min musicianship, 15 min repertoire and reflection. Weeks and months are estimates; advance on reliable checkpoints.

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
