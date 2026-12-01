# Publish NQ Signal Desk to GitHub Pages

A step-by-step guide for a non-technical user. Total time: about 10 minutes. Cost: free.

## What you are doing

You are putting this app folder on GitHub (a free website-hosting service) so it gets a private web address like `https://yourname.github.io/rung-signals/`. That address is what lets you install it on your phone like an app.

## Important: about the access token

- The app asks for a **64-character access token** before showing anything.
- **The token check happens inside the app itself (client-side).** Anyone who has the link can download the app files, and a determined person could read the token check code. The token keeps casual visitors out — it is not bank-level security.
- The token itself is **not stored in these files** — only a scrambled fingerprint (SHA-256 hash) of it. Do not paste the raw token into any file in this folder.
- Because the site is public-by-link, treat the token like a lock on a diary, not a vault. If you ever think someone got it, we can change it.

Your current token (keep this private, do not share):

```
5b5db7acbb3e300ee6cf4a824584dcedbc9213e67b3da9397e09c1f72c80af8f
```

## Step 1 — Make a free GitHub account (skip if you have one)

1. Go to <https://github.com> and click **Sign up**.
2. Use any email, a username you like, and a strong password.
3. Verify your email when GitHub asks.

## Step 2 — Create a new repository (the folder that will hold the app)

1. While signed in, click your profile photo (top right) → **Your repositories** → green **New** button (top right).
2. **Repository name:** `rung-signals` (or any name you like — the web address will match it).
3. Set it to **Public**. (GitHub Pages on a free account only works with public repositories.)
4. Do **not** check "Add a README" — we are uploading our own files.
5. Click green **Create repository**.

## Step 3 — Upload the app files

You have two options.

### Option A — Upload the zip (easiest)

1. In your new repository page, click **uploading an existing file** (the link near "Quick setup").
2. You will see a box that says "Drag files here to add them". **Do not unzip first if GitHub asks** — actually, GitHub cannot take a .zip directly in one click, so use Option B below unless you unzip it first.

### Option B — Upload the unzipped files (recommended)

1. On your computer, unzip `rung-app-deploy.zip` (it sits next to this file, in the `rung` folder). The zip opens into loose files: `index.html`, `app.js`, `manifest.webmanifest`, `sw.js`, `icon.png`, `icon-512.png`, `README.md`, `DEPLOY_GITHUB.md`, and a `data` folder.
2. In your repository page, click **uploading an existing file**.
3. **Drag all of those files AND the `data` folder** into the upload box. GitHub accepts folders in this upload — drop everything so it all lands together.
   - Do **not** drag the `app` folder itself — drag its *contents*.
4. Scroll down and click green **Commit changes**.

## Step 4 — Turn on GitHub Pages

1. In your repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages** (under "Code and automation").
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, pick `main` and folder `/ (root)`, then click **Save**.
5. Wait about 1 minute. GitHub will show a green "Your site is live at https://YOURNAME.github.io/rung-signals/" banner at the top of the Pages settings. Click that link to open your app.

## Step 5 — Install on your phone

1. On your phone, open the live link in Chrome (Android) or Safari (iPhone).
2. Enter your 64-character access token when asked.
3. Chrome: tap the ⋮ menu → **Add to Home screen** / **Install app**. Safari: tap Share → **Add to Home Screen**.
4. The NQ Desk icon appears on your home screen like a normal app.

## Step 6 — Subscribe to signal notifications with ntfy

1. Install the **ntfy** app (Google Play, F-Droid, or the App Store — free).
2. In ntfy, tap **+** → add a topic. Give it a **long random name** (e.g. `nq-desk-x7k2p9qm-z4w8`) — the topic name acts like a password, so make it hard to guess.
3. Subscribe to that topic in ntfy.
4. Tell whoever runs the signal routine (or store it privately) the exact topic name. The app itself never sees it. Example publish command the routine will use:

```
curl -H "Title: NQ research signal" -H "Cache: no" -d "Verified signal details" https://ntfy.sh/YOUR_RANDOM_TOPIC
```

5. When a real signal exists, the routine posts to that topic and your phone gets a notification even when the app is closed.

## Updating the app later

When the app files change, repeat Step 3 (upload the new files, commit), then Step 4 is already done — GitHub Pages republishes automatically in about a minute. Your phone may need a refresh to pick up the new version.

## If something goes wrong

- **"Site not found" after enabling Pages:** wait 2–3 minutes and refresh; first deploys can be slow.
- **App shows old version:** the service worker caches the app shell. Close and reopen the app, or remove and re-add the home-screen icon.
- **Token rejected:** make sure you typed all 64 characters, lowercase, no spaces.
