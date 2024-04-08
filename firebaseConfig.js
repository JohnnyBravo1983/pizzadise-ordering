// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtWMekg6bX4ydo3AWUdr_pb5KPzTqnMIk",
  authDomain: "pizzadise-database.firebaseapp.com",
  projectId: "pizzadise-database",
  storageBucket: "pizzadise-database.appspot.com",
  messagingSenderId: "804911238987",
  appId: "1:804911238987:web:b6c1cc3f51cf17d2ed22ce",
  measurementId: "G-2X3VGENKTE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);