// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpUW9l7viZKUyRFo3v_fmM2je8zX8ngVk",
  authDomain: "nsp-paid-push.firebaseapp.com",
  projectId: "nsp-paid-push",
  storageBucket: "nsp-paid-push.firebasestorage.app",
  messagingSenderId: "352612917848",
  appId: "1:352612917848:web:6c3966462adc388e98602d",
  measurementId: "G-RL8L2KXE03"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);