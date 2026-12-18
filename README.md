# Stillnote — Guitar Studio

Personal guitar practice dashboard for nylon-string fingerstyle, blues and ambient guitar. No runtime dependencies, no build step, no server, no paid services.

**Published site:** https://mhdkarimi2002.github.io/guitar-mastery/

## GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch**, **main**, **/docs** and **Save**. GitHub may take a few minutes to publish. The site uses relative routes and assets and works at the repository subpath.

## What is included

- Three sequential six-level learning paths (18 levels): Fingerstyle → Ambient → Blues, with 24 pieces, skills, tests and genre-specific practice. Future paths are preview-only until all six levels of the prior path pass.
- Direct, labeled free learning resources for all 316 skill, music theory and ear-training checklist entries, including interactive exercises and timestamped video chapters. Advanced/open-ended skills include a focus cue for applying the linked concept.
- Progress dashboard, weekly practice goal and journal
- All 24 repertoire pieces have a direct YouTube recording, a separate tutorial or clearly labeled guided-study lesson, a nylon-string practice guide and optional click-to-load in-app playback.
- Song performance checklists, notes, readiness scoring, skill search
- Timed routines, Web Audio metronome, simple twelve-bar blues backing, adaptive ear trainer, fretboard explorer and quiz, reference pitch tuner, local microphone recorder, emotion challenges
- Spaced-repetition scheduler, learning system, skill tree, first eight weeks, encrypted backup/import
- Light/dark and responsive layout

## Data model and GitHub sync

Personal progress is saved immediately to browser localStorage. The sequential curriculum keeps previous skill and song IDs; journal and review records are retained. The earlier mixed-course assessment records are not overwritten or counted as new genre-specific assessments. Genre-specific level tests and scores must be completed afresh. On the site open Settings → GitHub sync. Create a **fine-grained personal access token** restricted to this repository with **Contents: read and write** and a sensible expiration. Enter it in the app, not in the repository or ChatGPT. Choose a long, unique encryption passphrase (12 characters minimum; random 5+ words or password-manager-generated is recommended). Use the same passphrase on other devices; each device can use its own scoped token.

Remote storage is `data/progress.enc.json` on `main`, written through the GitHub Contents API when connected. The site retrieves existing ciphertext, decrypts in browser, merges each record by timestamp, encrypts the merged state using AES-256-GCM and a fresh random 128-bit salt / 96-bit IV with PBKDF2-SHA256 (600,000 iterations), then commits via SHA-based concurrency checking. Sync runs on connection and after changes (debounced). A wrong passphrase never replaces existing ciphertext. A conflict retries once; local progress remains safe on failures. Deletions use tombstones. An automatic write may create a Pages rebuild; no public site output includes the data folder.

**Important:** Repository and site are public; encrypted data, file size and commit metadata are visible. Local storage is plaintext on a trusted device. The token and passphrase are kept in memory only, cleared on reload or disconnect. Do not enter credentials on a shared/untrusted device or into unknown code. A malicious site update/client compromise could expose credentials; review commits before granting tokens. No recovery of forgotten passphrases; export encrypted backups and remember the key. If GitHub access expires, reconnect with a new token. Avoid concurrent edits of the same field on multiple devices: newer timestamp wins, not collaborative editing. Keep device clocks accurate. Audio recordings remain local and must be downloaded manually.

## Local development

```sh
python3 -m http.server 8000 --directory docs
# Open http://localhost:8000
node --test tests/*.test.mjs
```

All core functionality works without external JS/CDNs. Audio synth tools require a user gesture and a compatible browser; microphone requires permission and HTTPS/localhost. Reference tuner produces a pitch, not automatic pitch detection. Backing is a simple synthesized dominant-seventh chord/bass guide, not a recorded band.

## Learning design

The planning timeline is approximate, progress is based on demonstrated skills, and repertory originally written for other instruments should be interpreted on nylon strings, not necessarily duplicated note-for-note. Research links are provided in Learning system. Daily time templates can be flexibly reallocated to match the weekly targets.
