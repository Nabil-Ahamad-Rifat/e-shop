// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCTqg8Q_noGmQu0zbKTc_BIMyFivKeliTA",
  authDomain: "nabil-e-shop.firebaseapp.com",
  projectId: "nabil-e-shop",
  storageBucket: "nabil-e-shop.firebasestorage.app",
  messagingSenderId: "238462694373",
  appId: "1:238462694373:web:59a2a962b73fa1141c750c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);