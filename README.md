# Stillnote — Guitar Academy

[Today](https://mhdkarimi2002.github.io/guitar-mastery/#today) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Practice guide](https://mhdkarimi2002.github.io/guitar-mastery/#guide)

Use a pick on nylon through levels 0–6. Start electric technique at level 7. Levels 0–4 cover general guitar fundamentals, one complete tune of your choice and the readiness checklist. Level 5 introduces blues and the 12-bar form. Level 6 covers jazz. The first eight weeks and weekly schedule live in the practice guide. Pass each performance check twice at least a week apart.

The sequence draws on JustinGuitar, supplemented with specialist links for picking, blues and jazz. Study tracks are optional. Skill titles open one external resource each in a new tab. Edit the skill, starter and study mappings in `docs/links.js`. Keep IDs stable for progress tracking.

The active course is in `docs/midnight.js`, with chord diagrams in `docs/chordbook.js` and supporting lessons in `docs/study.js`. The app uses separate foundation keys for new levels and modules. Song, chord and study progress stays attached to the same material. Existing practice journals are retained.

Optional GitHub sync uses a fine-grained token scoped to the chosen repository with Contents read/write permission. Use a unique passphrase of at least 12 characters. The browser encrypts synced progress and merges changes using the file SHA. Token and passphrase stay in memory until reload or disconnect. Local browser storage is plaintext; repository history exposes ciphertext and commit metadata. Keep backup passphrases safe.

## Development

GitHub Pages serves the `docs` directory on `main`.

```sh
python3 -m http.server 3000 --directory docs
npm test
```

Open http://localhost:3000/#today. Audio tools require a user gesture and compatible Web Audio browser. Microphone recording requires permission and HTTPS or localhost.
