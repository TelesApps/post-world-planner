// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA4Keqb_uULgmMJU0yvuEZr4mvEOLwfEQo",
  authDomain: "post-world-planner.firebaseapp.com",
  projectId: "post-world-planner",
  storageBucket: "post-world-planner.firebasestorage.app",
  messagingSenderId: "769196622195",
  appId: "1:769196622195:web:226db06ba3a0932a148506",
  measurementId: "G-W59YDF90HE"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

