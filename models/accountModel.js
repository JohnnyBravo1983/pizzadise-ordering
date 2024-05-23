import { database } from '../configs/firebaseConfig.js';
import { ref, set, get } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

/**
 * Author: Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
 * Date: 2024-05-19
 * UserModel class for handling user related operations.
 */
class UserModel {
    /**
     * Constructor for UserModel class.
     */
    constructor() {}

    /**
     * Creates a new user with the given email and user data.
     *
     * @param {Object} userData - The user data object containing email, password, firstName, lastName, userName, city, streetAddress, phoneNumber.
     * @returns {Promise} - A promise that resolves when the user is created and data is saved, rejects otherwise.
     */
    createUserWithEmail(userData) {
        return createUserWithEmailAndPassword(this.auth, userData.email, userData.password)
            .then((userCredential) => {
                const sanitizedEmail = userData.email.replace(/\./g, ',');
                const newUserRef = ref(database, 'users/' + sanitizedEmail);
                return set(newUserRef, {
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
     * Retrieves user data from the Firebase Realtime Database.
     *
     * @param {string} email - The email of the user to retrieve data for.
     * @returns {Promise<Object>} - A promise that resolves with the user data if found, rejects with an error if not found or an error occurred during the fetch.
     */
    async getUserData(email) {
        try {
            // Replace '.' with ',' in the email to avoid Firebase Realtime Database security rules issue
            const snapshot = await get(ref(database, 'users/' + email.replace(/\./g, ',')));
            if (snapshot.exists()) {
                return snapshot.val();
            } else {
                throw new Error('No user data found');
            }
        } catch (error) {
            throw new Error('Error fetching user data: ' + error.message);
        }
    }
}

export const userModel = new UserModel();
