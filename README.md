# Skill Sorter

A real-time collaborative drag-and-drop sorting tool for organizing plan skills into rows with titles, target roles, squad powers, and usage notes.

- **Anyone with the URL** (e.g. `https://skill-sorter.onrender.com/`) can watch changes in real time (read-only).
- **Editors** unlock with personal per-user access keys and broadcast a **live colored pointer with their assigned name** (plus live drag & typing indicators) to everyone watching.
- Runs **$0/month** on Render's free Static Site tier + Firebase's free Spark plan (no credit card required, no auto-sleep).

## Project Structure

- `public/index.html` — The standalone Skill Sorter web app.
- `database.rules.json` — Firebase Realtime Database Security Rules (enforces view vs. per-user edit keys on the server).
- `render.yaml` — Render Blueprint configuration for deploying `public/` as a free Static Site.

## Free Firebase Setup (~2 minutes)

1. **Create a Firebase project:**
   - Go to the [Firebase Console](https://console.firebase.google.com/) and click **Create a project** (Spark free plan; you can disable Google Analytics).
2. **Enable Anonymous Authentication** *(silent background IDs—users never sign up or log in)*:
   - In the left menu: **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save**.
3. **Create a Realtime Database:**
   - In the left menu: **Build → Realtime Database → Create Database** (pick any region, start in **locked mode**).
4. **Paste the Security Rules:**
   - Open the **Rules** tab of your Realtime Database.
   - Replace the contents with `database.rules.json` from this repo and click **Publish**.
5. **Add your per-user Edit Access Keys:**
   - Open the **Data** tab of your Realtime Database.
   - Click `+` on the root node and create `secrets` → `keys`, with one entry per editor (keys must be 4–64 chars using letters, numbers, `-`, or `_`):
     ```json
     {
       "secrets": {
         "keys": {
           "alice-k9x4m2": { "name": "Alice", "color": "#e11d48" },
           "bob-7t2p9q":   { "name": "Bob",   "color": "#2563eb" },
           "carol-5w8n3z": { "name": "Carol", "color": "#16a34a" }
         }
       }
     }
     ```
   - `color` is optional—if omitted, a distinct color is automatically assigned from the editor's name.
   - **To revoke someone's edit access immediately:** delete their key under `secrets/keys` in the Firebase Console.
6. **Add your Firebase Web Config in Render (keeps it out of Git):**
   - In Firebase Console: **Project Settings (gear icon) → Your apps → Web (`</>`) → Register app**.
   - In the **Render Dashboard**, open your `skill-sorter` Static Site → **Environment** → add an environment variable:
     - **Key:** `FIREBASE_CONFIG_JSON`
     - **Value:** your Firebase config as JSON (with double-quoted keys).
   - Ensure the **Build Command** in Render is `node scripts/build-config.js` (matches `render.yaml`).
   - During deploy, `scripts/build-config.js` generates `public/config.js` (which is listed in `.gitignore` and never committed to Git).
   - *(Optional extra hardening)* In Firebase Console → **Authentication → Settings → Authorized domains**, ensure `skill-sorter.onrender.com` is listed.

## Sharing Links

- **Main shared board:** `https://skill-sorter.onrender.com/` (shows the Access Key Gate with one-click **View Live** or **Unlock Editing**).
- **Direct view-only link (skips the gate):** `https://skill-sorter.onrender.com/?view=1`
- **Separate room/board:** `https://skill-sorter.onrender.com/?room=event-2` (or `?room=event-2&view=1`)
