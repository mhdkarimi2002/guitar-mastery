# Stillnote — Bass practice studio

[Today](https://mhdkarimi2002.github.io/guitar-mastery/#today) · [Start here](https://mhdkarimi2002.github.io/guitar-mastery/#start) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Songs & bassists](https://mhdkarimi2002.github.io/guitar-mastery/#songs) · [Study tracks](https://mhdkarimi2002.github.io/guitar-mastery/#study) · [Grooves](https://mhdkarimi2002.github.io/guitar-mastery/#repertoire) · [Practice tools](https://mhdkarimi2002.github.io/guitar-mastery/#tools/practice)

Start here walks a first-time player through holding the instrument, finding open A, tuning with a reference, counting four beats and playing one note in time. Its completion and resume point are saved separately from the roadmap.

The first six lessons teach bass timing, plucking and muting, fretboard navigation, roots and intervals, transcription, and line writing. They work with a nylon-string classical guitar or a standard four-string bass. On guitar, use strings 6 through 3 in standard tuning. On bass those same four note names sound an octave lower. The last two lessons preview setup and playing in a band, with performance checkpoints for electric bass.

Pick your practice instrument in the sidebar. Each lesson has a 15-minute routine, a recall question, a performance checkpoint and a loop with a bass demonstration and a drums-only option. The site also includes a metronome, interactive fretboard, ear practice, open-string references and microphone recording.

## Songs and bassist studies

Each roadmap level links to three song assignments and one bassist study. The collection centers on Audun Laading, Her’s and Mac DeMarco, with adjacent indie, jangle pop, dream pop and psychedelic grooves. Assignments define the recording, section, listening cue, playable exercise and checkpoint. The first level starts with rhythm-only versions and later levels move into roots, transcription and arrangement. Each song has original cover-style art and an Apple Music preview that loads on demand in the page. The bassist studies credit their Wikimedia Commons photos and link the image licenses. Section progress is stored alongside practice progress.

## Study on nylon

The five study tracks cover music theory, ear training, fretboard knowledge, music literacy, and rhythm and timing. Each track has six lessons across a suggested 52-week pace. The checkpoints, recall queue and year milestones let you repeat and apply the material in new songs, positions and keys. These lessons require no electric bass. The Reading lab shows bass-clef notes and playable rhythms, and Gap practice mutes selected metronome bars so you can test your internal pulse.

## Progress and backups

Progress saves in browser localStorage. Existing journal sessions and backup data use the same storage and encrypted format. Bass checks, review items and listening attempts use new IDs. Recordings stay in the current tab and can be downloaded.

Encrypted GitHub sync is optional. In Settings, choose a repository and branch and enter a fine-grained GitHub token scoped to that repository with Contents read/write permission. Use a strong, unique passphrase of at least 12 characters. Use the same passphrase on other devices. The app encrypts synced progress in the browser and merges changes using the file SHA. The token and passphrase stay in memory until a reload or disconnect. Keep backup passphrases somewhere safe. The repository and commit history can expose ciphertext and metadata, and local browser storage is plaintext.

## Development

GitHub Pages serves the `docs` directory on `main`.

```sh
python3 -m http.server 3000 --directory docs
npm test
```

Open `http://localhost:3000/#today`. Audio playback needs a user gesture and a browser with Web Audio. Microphone recording needs a compatible browser, permission and HTTPS or localhost.
