# Stillnote — Fingerstyle mastery

[Open the forest studio](https://mhdkarimi2002.github.io/guitar-mastery/) · [Teaching sources](https://mhdkarimi2002.github.io/guitar-mastery/#guide) · [Read & echo](https://mhdkarimi2002.github.io/guitar-mastery/#tools/reading)

Six levels take a beginning guitarist from open strings to a 30–45 minute recital on nylon. The schedule allows 45 minutes on four days and two hours on Monday, Thursday and Friday. Use the playing tests to decide when to advance.

Start with the suggested eight-week plan in Level 1. Each level includes three required works with recordings, lessons and a specific performance target. Some assignments cover a passage or the original accompaniment. Classical Gas is an optional nineteenth piece. The course includes 203 linked skills, 33 exercises and 56 chord shapes. Practice tools include five audible fingerpicking patterns, a metronome, a timer, ear training, a sight-reading and melody playback exercise and a recorder.

GitHub Pages publishes main from /docs. No build step is required. Songs retain their IDs even when they change level. New skills and revised tests need their own checks. The dashboard counts fingerstyle sessions and the journal retains the full history.

## Data model and GitHub sync

Personal progress is saved immediately to browser localStorage. Journal entries are retained. Reviews outside this curriculum are hidden. On the site open Settings → GitHub sync. Create a **fine-grained personal access token** restricted to this repository with **Contents: read and write** and a sensible expiration. Enter it in the app, not in the repository or ChatGPT. Choose a long, unique encryption passphrase (12 characters minimum; random 5+ words or password-manager-generated is recommended). Use the same passphrase on other devices; each device can use its own scoped token.

Remote storage is `data/progress.enc.json` on `main`, written through the GitHub Contents API when connected. The site retrieves existing ciphertext, decrypts in browser, merges each record by timestamp, encrypts the merged state using AES-256-GCM and a fresh random 128-bit salt / 96-bit IV with PBKDF2-SHA256 (600,000 iterations), then commits via SHA-based concurrency checking. Sync runs on connection and after changes (debounced). A wrong passphrase never replaces existing ciphertext. A conflict retries once; local progress remains safe on failures. Deletions use tombstones. An automatic write may create a Pages rebuild; no public site output includes the data folder.

**Important:** Repository and site are public; encrypted data, file size and commit metadata are visible. Local storage is plaintext on a trusted device. The token and passphrase are kept in memory only, cleared on reload or disconnect. Do not enter credentials on a shared/untrusted device or into unknown code. A malicious site update/client compromise could expose credentials; review commits before granting tokens. No recovery of forgotten passphrases; export encrypted backups and remember the key. If GitHub access expires, reconnect with a new token. Avoid concurrent edits of the same field on multiple devices: newer timestamp wins, not collaborative editing. Keep device clocks accurate. Audio recordings remain local and must be downloaded manually.

## Local development

```sh
python3 -m http.server 8000 --directory docs
# Open http://localhost:8000
node --test tests/*.test.mjs
```

All core functionality works without external JS/CDNs. Audio synth tools require a user gesture and a compatible browser; microphone requires permission and HTTPS/localhost. Reference tuner produces a pitch, not automatic pitch detection. Backing is a synthesized chord/bass guide, not a recorded band.

## Learning design

The learning guide links to the Royal Conservatory of Music and Trinity College London syllabuses, and to materials from Bradford Werner, Justin Sandercoe and Simon Powis. These inform the sequence of skills. The course has no formal endorsement. Its levels, 40/50 self-rating and review schedule are local practice aids.

Each level includes technique applied to a piece, playing with a second part, reading unfamiliar music, reproducing a short melody by ear and a prompt for external feedback. The reader generates single lines in 4/4 using natural notes in first position. More advanced assignments add a second pass, a separate duet or an outside score. Read and echo results are self-reported.
