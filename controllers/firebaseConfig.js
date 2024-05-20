/**
 * Firebase Configuration and Initialization
 * This script sets up Firebase for the application, providing essential configuration for accessing Firebase services like the real-time database.
 * It configures the Firebase application and initializes the database service, enabling further interactions such as data storage and retrieval.
 *
 * Author: Johnny Strømø
 * 
 * Date: 14.05.2024
 */


import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js'
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js'
import  { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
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
// This setup is necessary to connect to the various Firebase services.
const app = initializeApp(firebaseConfig);

// Retrieves and initializes the Firebase database service for the app instance.
// This allows for interactions with the database like reads and writes.
const database = getDatabase(app);

// Exports the initialized database so it can be used in other parts of the application.
export { database, getAuth }; // Export the database for use in other scripts
