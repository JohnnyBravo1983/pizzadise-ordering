// src/index.js

import "./style.css";

// Enkel demo for å vise at prosjektet kjører
console.log("PizzaDise app initialized!");

// Hvis Firebase skal være med:
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "FAKE-KEY-HER",
  authDomain: "pizzadise-app.firebaseapp.com",
  projectId: "pizzadise-app",
  storageBucket: "pizzadise-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Init Firebase (bruker fake config så det ikke feiler hardt)
initializeApp(firebaseConfig);
