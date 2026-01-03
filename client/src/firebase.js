// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvHGB9cdYKizqSfivvPBoOc1VDTl0wC5o",
  authDomain: "focusroom-b535a.firebaseapp.com",
  projectId: "focusroom-b535a",
  storageBucket: "focusroom-b535a.firebasestorage.app",
  messagingSenderId: "988799029168",
  appId: "1:988799029168:web:bedaae2acc503802c61075",
  measurementId: "G-1WXWC1GH3C"
};

const app = initializeApp(firebaseConfig);

// 🔥 THESE EXPORTS ARE REQUIRED
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
