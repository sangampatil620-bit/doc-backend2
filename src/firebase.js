// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBlPwtgrhvhpCgsAtqwsohRYAlD88RE-OQ",
    authDomain: "resume-builder-de205.firebaseapp.com",
    projectId: "resume-builder-de205",
    storageBucket: "resume-builder-de205.firebasestorage.app",
    messagingSenderId: "940542001096",
    appId: "1:940542001096:web:66033c6b2a859db702cafd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };