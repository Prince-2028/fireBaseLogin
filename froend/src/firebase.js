// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-nkcIwZH_jXBC4A6FmihaE3mcixOyghA",
  authDomain: "react-9d90f.firebaseapp.com",
  projectId: "react-9d90f",
  storageBucket: "react-9d90f.firebasestorage.app",
  messagingSenderId: "209330173459",
  appId: "1:209330173459:web:8a44ff477d4649ee5bb1e6",
  measurementId: "G-XM74YPH4P9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);