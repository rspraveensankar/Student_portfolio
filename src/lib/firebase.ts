// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjz2nIguiffr8SFSDnrOu_rifCDcdkKpU",
  authDomain: "sih-2025-prototype.firebaseapp.com",
  projectId: "sih-2025-prototype",
  storageBucket: "sih-2025-prototype.firebasestorage.app",
  messagingSenderId: "736166168903",
  appId: "1:736166168903:web:790aae3968de8787606462",
  measurementId: "G-S2CLPGZHCB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);