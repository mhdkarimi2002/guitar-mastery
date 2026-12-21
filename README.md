# Stillnote — Voice & Guitar

[Open the studio](https://mhdkarimi2002.github.io/guitar-mastery/) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Practice tools](https://mhdkarimi2002.github.io/guitar-mastery/#tools/practice)

A beginner-first singer-guitar curriculum inspired by Kurt Cobain, Stephen Fitzpatrick (Her’s), and Mac DeMarco. Eight levels combine guitar, clean singing, ear training/theory, coordination, repertoire and songwriting. Levels 1–5 use nylon guitar; Level 6 introduces electric guitar when the learner has the equipment. Time estimates are flexible, not mastery guarantees.

Choose three song sections from four per level (32 choices overall). Song assignments include simplified arrangements, comfortable keys and independent guitar, voice and combined practice. Confirm mastery with the eight performance criteria, practical tests and 40/50 assessment with no category below 3. New assessment, skill and song IDs intentionally keep previous blues progress separate. Existing journals, sync and backups are unchanged.

The first 12 weeks use the topic order of [Chris Liepe’s public outline](https://chrisliepe.com/discover-your-voice-journey-now/). Select a week to change the guided routine. Track a recording and a later retest separately from existing assessment scores. These original assignments are independent of the coaches and do not reproduce their paid lessons. Week 10 treats vocal distortion as listening study only. The 45-minute days are Saturday, Sunday, Tuesday and Wednesday; Monday, Thursday and Friday are 120-minute guitar/listening/writing-focused workshops with breaks and short vocal blocks. Stop singing when the voice becomes sore, hoarse or fatigued. Intense vocal effects are not required and should only be explored under qualified vocal instruction. See [NIDCD vocal health guidance](https://www.nidcd.nih.gov/health/taking-care-your-voice).

Tools include a metronome, reference pitches, chord diagrams with audio, ear training, recording and journal. Song recordings are labeled search links to official recordings; available direct tutorials are linked, and other tutorials use labeled searches. External availability and lesson suitability can vary. The reference tool does not detect pitch automatically.

GitHub Pages publishes /docs on main.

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

All core functionality works without external JS/CDNs. Audio synth tools require a user gesture and a compatible browser; microphone requires permission and HTTPS/localhost. Reference tuner produces a pitch, not automatic pitch detection. 


