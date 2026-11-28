# Turn on "Sign in with Google"

The site uses Firebase, Google's free service for sign-in and saving data, so progress follows you to any device. You do this setup once, in about 15 minutes. The free plan is plenty for a family.

Until you finish, the site still works: progress just stays in each browser and the sign-in button doesn't appear.

## 1. Create a Firebase project

1. Go to https://console.firebase.google.com and sign in with your Google account.
2. Click **Create a project** (or **Add project**). Name it something like `uno-workshop`.
3. You can turn **off** Google Analytics and Gemini. You don't need them. Finish creating the project.

## 2. Turn on Google sign-in

1. In the left menu, open **Build → Authentication** and click **Get started**.
2. On the **Sign-in method** tab, choose **Google**, switch it to **Enable**, pick your email as the support email, and click **Save**.
3. Go to the **Settings** tab → **Authorized domains** → **Add domain**, and add your GitHub Pages domain:
   `YOUR-GITHUB-USERNAME.github.io`
   (Leave `localhost` in the list. It's handy for testing.)

## 3. Create the database for progress

1. In the left menu, open **Build → Firestore Database** and click **Create database**.
2. Pick a location near you (for example `us-east1`) and choose **production mode**.
3. When it's created, open the **Rules** tab, replace everything with the contents of `firestore.rules` from this folder, and click **Publish**.

   These rules mean each person can only see and change their own progress.

## 4. Connect the website to Firebase

1. Click the gear icon next to **Project Overview** → **Project settings**.
2. Under **Your apps**, click the web icon `</>`. Give it a nickname like `UNO Workshop` (no need for Firebase Hosting) and click **Register app**.
3. Firebase shows a block of code with `const firebaseConfig = { ... }`. Copy just the part from `{` to `}`.
4. Open `firebase-config.js` in this folder and replace `null` with what you copied, so it looks like:

   ```js
   window.FIREBASE_CONFIG = {
     apiKey: "AIza...",
     authDomain: "uno-workshop-12345.firebaseapp.com",
     projectId: "uno-workshop-12345",
     storageBucket: "uno-workshop-12345.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   };
   ```

   It's fine for this to be public on GitHub. Firebase keeps the data safe using the rules from step 3.

## 5. Upload and test

1. Upload the updated `firebase-config.js` (and the other site files) to your GitHub repository.
2. Open your site at `https://YOUR-GITHUB-USERNAME.github.io/...`. A **Sign in with Google** button appears in the top bar.
3. Sign in, finish a project, then open the site on another device and sign in with the same account. The checkmark is there.

## Good to know

- Sign-in only works on the real website (GitHub Pages) or `localhost`, not when you double-click `index.html`.
- If someone used the site before signing in, their checkmarks are kept and added to their account the first time they sign in.
- Kids can sign in with their own Google account (including Family Link accounts, if allowed) or a parent's account. Each account has its own progress.
- To see saved progress, open **Firestore Database → Data → progress** in the Firebase console. Each document is one person.
