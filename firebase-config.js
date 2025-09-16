// firebase-config.js

// Step 1: Replace placeholders with your actual Firebase config
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Step 2: Initialize Firebase if not already done
if (window && !window.firebaseInitialized) {
  if (window.FIREBASE_CONFIG) {
    firebase.initializeApp(window.FIREBASE_CONFIG);
    window.firebaseInitialized = true;
    console.log('Firebase initialized with provided config');
  } else {
    console.warn('Please add your Firebase config to firebase-config.js (see README)');
  }
}
