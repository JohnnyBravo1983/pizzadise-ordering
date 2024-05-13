// Firebase configuration and initial connection setup
import { initializeApp } from 'https://cdn.skypack.dev/firebase/app';
import { getDatabase } from 'https://cdn.skypack.dev/firebase/database';

const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-auth-domain",
    databaseURL: "your-database-url",
    projectId: "your-project-id",
    storageBucket: "your-storage-bucket",
    messagingSenderId: "your-messaging-sender-id",
    appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
