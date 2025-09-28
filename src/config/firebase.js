// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyChs8MeiSTWVgD0CKu0abaTykIgVCwC1MA",
  authDomain: "netflixgpt-998d6.firebaseapp.com",
  projectId: "netflixgpt-998d6",
  storageBucket: "netflixgpt-998d6.firebasestorage.app",
  messagingSenderId: "389298352587",
  appId: "1:389298352587:web:a3a85f3b75e73c240dc64e",
  measurementId: "G-BSMF3SQLN6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();