// Importing necessary Firebase modules
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { database } from '../configs/firebaseConfig.js';
import { ref, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

/**
 * @author Johnny Strømø
 * @date 23-05-2024
 * Displays an alert message.
 * @param {string} message - The message to be displayed in the alert.
 */
class UserModel {

    /**
     * Constructor initializes Firebase Authentication.
     */
    constructor() {
        // Initialize Firebase Authentication
        this.auth = getAuth();
    }

    /**
     * Creates a new user with the provided email and password.
     * It also saves additional user details to the Firebase Realtime Database.
     *
     * @param {Object} userData - An object containing the user's details.
     * @param {string} userData.email - The user's email.
     * @param {string} userData.password - The user's password.
     * @param {string} userData.firstName - The user's first name.
     * @param {string} userData.lastName - The user's last name.
     * @param {string} userData.userName - The user's username.
     * @param {string} userData.city - The user's city.
     * @param {string} userData.streetAddress - The user's street address.
     * @param {string} userData.phoneNumber - The user's phone number.
     *
     * @returns {Promise} - A promise that resolves when the user is created and additional details are saved.
     */
    createUserWithEmail(userData) {
        // Using createUserWithEmailAndPassword with Firebase auth
        return createUserWithEmailAndPassword(this.auth, userData.email, userData.password)
            .then((userCredential) => {
                // Once the user is created, save additional details to the database
                const sanitizedEmail = userData.email.replace(/\./g, ',');
                const newUserRef = ref(database, 'users/' + sanitizedEmail); // Use sanitized email as a key
                return set(newUserRef, {
                    // Specify what user data to store
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    userName: userData.userName,
                    city: userData.city,
                    streetAddress: userData.streetAddress,
                    phoneNumber: userData.phoneNumber,
                    email: userData.email
                });
            });
    }

    /**
     * Signs in a user with the provided email and password.
     *
     * @param {string} email - The user's email.
     * @param {string} password - The user's password.
     *
     * @returns {Promise} - A promise that resolves when the user is signed in.
     */
    signInWithEmail(email, password) {
        // Using signInWithEmailAndPassword with Firebase auth
        return signInWithEmailAndPassword(this.auth, email, password);
    }
}

/**
 * Exports an instance of UserModel.
 */
export const userModel = new UserModel();
