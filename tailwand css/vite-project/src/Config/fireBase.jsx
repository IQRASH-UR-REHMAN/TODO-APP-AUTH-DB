

// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyBnj8z_i0_AAZYW2-K-HRALuA1ctNxZXIw",
  authDomain: "login-signup-auth-db.firebaseapp.com",
  projectId: "login-signup-auth-db",
  storageBucket: "login-signup-auth-db.firebasestorage.app",
  messagingSenderId: "677940677880",
  appId: "1:677940677880:web:fc8de9a1329448aca1bf0d"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, createUserWithEmailAndPassword };
