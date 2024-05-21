// Importing necessary Firebase modules
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { database } from '../configs/firebaseConfig.js';
import { ref, push, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class ForcedLoginModel {
    constructor() {
        // Initialize Firebase Authentication
        this.auth = getAuth();
    }

    createUserWithEmail(userData) {
        // Using createUserWithEmailAndPassword with Firebase auth
        return createUserWithEmailAndPassword(this.auth, userData.email, userData.password)
            .then((userCredential) => {
                // Once the user is created, save additional details to the database
                const newUserRef = push(ref(database, 'users/' + userCredential.user.uid)); // Use UID as a key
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

    signInWithEmail(email, password) {
        // Using signInWithEmailAndPassword with Firebase auth
        return signInWithEmailAndPassword(this.auth, email, password);
    }
}

export const forcedLoginModel = new ForcedLoginModel();