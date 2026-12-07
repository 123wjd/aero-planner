# Aero Planner: one-time setup

Aero Planner is a home-screen web app (a PWA). It works offline. It syncs your phone and PC through your own free Firebase project. GitHub Pages hosts the files for free.

## 1. Firebase (sync and sign-in), about 5 minutes
1. Go to https://console.firebase.google.com and sign in with your Google account.
2. Click **Create a project** and name it `aero-planner`. You can turn Google Analytics off. The free Spark plan is enough.
3. Turn on sign-in:
   - Go to **Build > Authentication > Get started**.
   - Under **Sign-in method**, turn on **Email/Password**.
4. Set up the database:
   - Go to **Build > Firestore Database > Create database**.
   - Pick a nearby location and **Start in production mode**.
   - Open the **Rules** tab, paste in the contents of `firestore.rules`, and click **Publish**.
5. Connect the app:
   - Go to **Project settings** (the gear icon) **> General > Your apps** and click the **</>** (Web) icon.
   - Name it `Aero Planner`. You don't need Firebase Hosting.
   - Copy `apiKey`, `authDomain`, `projectId` and `appId` into `config.js`.
   - These values aren't secret, because the rules protect your data.
6. After step 2: go to **Authentication > Settings > Authorized domains** and add `<your-github-name>.github.io`.

## 2. GitHub Pages (hosting)
1. Create a repository called `aero-planner` on GitHub. It can be public. Your planner data lives in Firebase, not in the repository.
2. Push these files to it. The first push opens a GitHub sign-in window.
3. In the repository, go to **Settings > Pages**. Set **Source: Deploy from a branch**, **Branch: main / (root)**, then click **Save**.
4. After about a minute the app is at `https://<your-github-name>.github.io/aero-planner/`.

## 3. Install it
- **iPhone:**
  1. Open the link in **Safari**.
  2. Tap Share, then **Add to Home Screen**.
  3. Open it from the home screen and sign in. The home-screen app keeps its own sign-in, separate from Safari's.
- **PC:**
  1. Open the link in Chrome or Edge.
  2. Click the install icon in the address bar, or open Settings in the app and click **Install app**.
  3. Sign in with the same email.

The first sign-in on an empty account adds the starter items: health insurance, glasses, move out, and the three daily items.

## Updating
Push changes to `main`. Open apps pick up the new version the next time they're opened while online.
