// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbqT9mT_urhpjJbY_Q8YSnbuZ_iJVcm2g",
  authDomain: "online-customized-store.firebaseapp.com",
  projectId: "online-customized-store",
  storageBucket: "online-customized-store.firebasestorage.app",
  messagingSenderId: "819499469592",
  appId: "1:819499469592:web:3c155728b691f54fd1ac6d",
  measurementId: "G-2171QSMLZY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);