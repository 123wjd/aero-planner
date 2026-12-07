/* Firebase settings for sync. Fill these in from the Firebase console:
   Project settings > General > Your apps > Web app > SDK setup and configuration > Config.
   These values are not secret: the security rules in firestore.rules protect the data.
   While apiKey still says PASTE, the app works without sync (saved on that device only). */
window.AERO_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
