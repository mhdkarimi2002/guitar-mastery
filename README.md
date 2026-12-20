# Stillnote — Blues guitar studio

[Open Stillnote](https://mhdkarimi2002.github.io/guitar-mastery/)

Eleven levels take a beginning guitarist from nylon-string fundamentals to electric blues and original performances. The first six levels are planned around two years on nylon. The schedule is flexible. Practice 45 minutes on four days and two hours on Monday, Thursday and Friday.

The roadmap includes an eight-week starter plan, artist studies, 174 linked skills, 33 drills and 33 repertoire assignments (three per level) with recordings and tutorials. The practice lab includes dominant, quick-change and minor twelve-bar backing tracks. Use the dashboard for the first unfinished level or browse freely.

GitHub Pages publishes main from /docs. No build step is required. Existing progress stays in place. Shared skill IDs and returning blues song IDs keep their history. Previous course scores remain stored separately and do not pass the new tests.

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

The planning timeline is approximate, progress is based on demonstrated skills, and repertory originally written for other instruments should be interpreted on nylon strings, not necessarily duplicated note-for-note. Research links are provided in Learning system. Daily time templates can be flexibly reallocated to match the weekly targets.
