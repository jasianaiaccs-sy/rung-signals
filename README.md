# NQ Signal Desk

Static, token-gated research PWA.

## Files

- `index.html` — mobile-first interface and phone-install instructions.
- `app.js` — token verifier, embedded file-open fallback, and rendering.
- `mission.html`, `mission.js` — Mission Control page (trades calendar, desk to-do, account-stacking roadmap). Same token gate; opens from the Mission link in the nav.
- `data/desk_todo.json` — the desk to-do list shown on Mission Control; bots append items here.
- `data/live_trades.json` — live-trade feed for the calendar (empty until real orders exist).
- `manifest.webmanifest` — PWA metadata and icon declarations.
- `sw.js` — same-origin offline app-shell cache.
- `icon.png`, `icon-512.png` — install icons.
- `data/signals.json` — current frozen-rule signal data, including `dsBucket`, `bookMember`, and `bookDrops` when present.
- `data/signals_next.json` — optional next-signal feed; read first when present.
- `data/record.json` — strategy record, candidates (V17_SCRATCH8_NOFRI primary), and sizing notes.
- `data/books.json` — adopted book membership and rules (`own_v20`, `eval_ds_ru175`, `payout_ds_ru200`) plus the ds-drop/stretch audit note.
- `data/version.json` — deploy marker; bump `"v"` on every app update so open apps reload themselves.

The app re-fetches `data/*.json` with `cache: 'no-store'` every minute, so new signals appear without a reload. App-shell updates are picked up two ways: the service worker update check (bump the `nq-desk-vNN` cache name in `sw.js`) and the `version.json` poll (every 30s); either one reloads the open app automatically.

## Token handling

The app source stores only the SHA-256 verifier: a 64-character hexadecimal hash. The raw 64-character access token is not stored in any app file; keep the token private.

## Preview and publishing

Open `index.html` locally to preview. Phone installation is not available yet because there is no HTTPS publishing URL. Publishing location is still undecided. Once the entire folder is hosted over HTTPS, open its link on the phone and choose **Add to Home Screen** (Safari) or **Install app** (Chrome).

## Signal requirements and notifications

- Target: at least 75% win rate and roughly 3–4 or more signals per week, without forcing trades. Status remains **NOT PROVEN** until those requirements are evaluated on a genuinely untouched holdout.
- L20_Q70 is the owner's primary paper-trading candidate; its stats are design-window only and labeled NOT PROVEN. E_ALL3 is the secondary high-win-rate variant, also NOT PROVEN. No verified signal exists yet; `data/signals.json` is empty. The app does not send notifications.
- Recommended phone path: install ntfy (Android or iOS), add a long random topic, and subscribe. ntfy.sh allows free use without an account, subject to limits. Topics are public; the topic name is effectively a password. Keep it private and out of this static app. Delivery is best effort, with no uptime or delivery guarantee.
- A future signal routine can POST only after validating a real signal: `curl -H "Title: NQ research signal" -H "Cache: no" -d "Verified signal details" https://ntfy.sh/YOUR_RANDOM_TOPIC`. Store the real topic privately in the routine configuration. ntfy documents POST/PUT publishing and phone subscriptions at <https://docs.ntfy.sh/> and <https://docs.ntfy.sh/publish/>.
- Browser Notification API alerts require the app page to remain open and permission to be granted; they are not a dependable background notification path.
