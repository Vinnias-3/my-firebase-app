// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0IEb4-uW4bEGTS43G3jAN4545W7BFMY8",
  authDomain: "aberdare-technical-college.firebaseapp.com",
  projectId: "aberdare-technical-college",
  storageBucket: "aberdare-technical-college.firebasestorage.app",
  messagingSenderId: "182274914023",
  appId: "1:182274914023:web:8b8c02d51becfc2fde9442"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
import { getAuth } from "firebase/auth";

const auth = getAuth(app);

export { auth };  // We'll use this later!
import { getFirestore } from "firebase/firestore";

const db = getFirestore(app);

export { db };  // We'll use this later!