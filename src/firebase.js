// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase config (same as tera)
const firebaseConfig = {
  apiKey: "AIzaSyD7_bvcznl-W0AOKVg-FzTWzA29mDlD1bs",
  authDomain: "helpify-54802.firebaseapp.com",
  projectId: "helpify-54802",
  storageBucket: "helpify-54802.firebasestorage.app",
  messagingSenderId: "491180936894",
  appId: "1:491180936894:web:6d1c2a8cd59025bbbf98ef",
  measurementId: "G-F93VWJX1E2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 IMPORTANT (missing tha)
const db = getFirestore(app);

// 🔥 export karo
export { db };