// SilencoreX config. Same file goes in both the store repo and the admin repo.
const CFG = {
  firebase: {
    apiKey: "AIzaSyBu3b7ZrHCoKF3hb-WXrB2ey1g1MovPKR8",
    authDomain: "store-f8551.firebaseapp.com",
    // Realtime Database URL: copy the exact one from Firebase Console > Realtime Database > Data (top of the page).
    databaseURL: "https://store-f8551-default-rtdb.firebaseio.com",
    projectId: "store-f8551",
    storageBucket: "store-f8551.firebasestorage.app",
    messagingSenderId: "249939987198",
    appId: "1:249939987198:web:c84ac45703df95c8dcb3af"
  },
  cloud: "YOUR_CLOUD_NAME",        // Cloudinary > Dashboard > Cloud name
  preset: "YOUR_UNSIGNED_PRESET",  // Cloudinary > Settings > Upload > Upload presets (Signing mode: Unsigned)
  upi: "",                         // your UPI ID, for example name@bank
  cod: false                       // true = show Cash on delivery for physical orders
};
