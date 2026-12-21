# Stillnote — Blues Café

[Open the studio](https://mhdkarimi2002.github.io/guitar-mastery/) · [Roadmap](https://mhdkarimi2002.github.io/guitar-mastery/#roadmap) · [Practice tools](https://mhdkarimi2002.github.io/guitar-mastery/#tools/practice)

The first five levels cover guitar fundamentals, blues foundations, rhythm, lead and acoustic performance on nylon. Level 6 introduces electric guitar after two years, followed by advanced musicianship and original performance. The timing is a guide. Listening studies focus on B.B. King, Albert King, T-Bone Walker and John Mayer.

Choose three song parts per level from 40 recordings and tutorials. Stars prioritize songs for the daily timer. Any three mastered songs count. Complete the linked skills and tests and earn at least 40/50 with each self-rating at least 3. These are personal checkpoints with no exam credit.

Practice 45 minutes on Saturday, Sunday, Tuesday and Wednesday. Monday, Thursday and Friday have two 60-minute blocks. The backing track supports standard, quick-change and minor forms with straight, shuffle and triplet feels. All 49 chord shapes include diagrams and audio.

GitHub Pages publishes /docs on main. The dashboard counts blues sessions. Journal history, prior progress and the existing sync format are retained. The eight levels have separate assessment keys. Favorites sync through the existing settings collection.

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

