/**
 * Firebase Configuration and Initialization
 * This script sets up Firebase for the application, providing essential configuration for accessing Firebase services like the real-time database.
 * It configures the Firebase application and initializes the database service, enabling further interactions such as data storage and retrieval.
 *
 * Author: Johnny Strømø
 * 
 * Date: 14.05.2024
 */


import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';
import { getAuth, onAuthStateChanged, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

// Configuration object containing Firebase project details.
const firebaseConfig = {
  apiKey: "AIzaSyAtWMekg6bX4ydo3AWUdr_pb5KPzTqnMIk", // Use your actual API key
  authDomain: "pizzadise-database.firebaseapp.com",
  databaseURL: "https://pizzadise-database-default-rtdb.europe-west1.firebasedatabase.app/", // Replace with the actual URL from the Firebase console
  projectId: "pizzadise-database",
  storageBucket: "pizzadise-database.appspot.com",
  messagingSenderId: "804911238987",
  appId: "1:804911238987:web:b6c1cc3f51cf17d2ed22ce",
  measurementId: "G-2X3VGENKTE"
};

// Initializes the Firebase application with the specified configuration settings.
const app = initializeApp(firebaseConfig);

// Retrieves and initializes the Firebase database service for the app instance.
const database = getDatabase(app);

// Initializes the Firebase Auth service.
const auth = getAuth(app);

// Set the authentication state persistence to localStorage
setPersistence(auth, browserLocalPersistence)
  .catch(function(error) {
    console.error("Persistence setting failed:", error);
  });

// Add an authentication state observer for Firebase Auth to manage user sessions
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, you can add logic here if needed when user is logged in
    console.log("User is logged in:", user);
  } else {
    // User is signed out
    console.log("User is logged out");
  }
});

// Exports the initialized database and auth so they can be used in other parts of the application.
export { database, getAuth }; // Export the database for use in other scripts