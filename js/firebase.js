
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCQxIa-DWPetlTid8nP_qF-HaEbg72kwco",
    authDomain: "jadara-lost-and-found-system.firebaseapp.com",
    projectId: "jadara-lost-and-found-system",
    storageBucket: "jadara-lost-and-found-system.firebasestorage.app",
    messagingSenderId: "870651505535",
    appId: "1:870651505535:web:802dd484c3dc035f3e484a",
    measurementId: "G-FN36XLK1TB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);
