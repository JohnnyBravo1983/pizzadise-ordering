// accountModel.js

import { database } from '../configs/firebaseConfig.js';
import { ref, push, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class accountModel {
    constructor() {}

    // Sends validated user data to Firebase and handles the response
    signUp(userData) {
        const newUserRef = push(ref(database, 'users'));
        return set(newUserRef, userData);
    }

    // Validate user login credentials (not implemented in this example)
    validateLogin(username, password) {
        // Placeholder for login validation logic
        return true; // For demonstration purposes
    }

    // Validate password
    validatePassword(password) {
        return password.length >= 8;
    }
}

export default accountModel;
