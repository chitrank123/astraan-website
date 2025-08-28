// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEXU-l_i--eJEEbxIPX5_T1tf-kJclSIs",
  authDomain: "astraan-website.firebaseapp.com",
  projectId: "astraan-website",
  storageBucket: "astraan-website.firebasestorage.app",
  messagingSenderId: "922657504523",
  appId: "1:922657504523:web:4f2a5c1ec4e1ecc513f60e",
  measurementId: "G-NCGVL8Y8H8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

