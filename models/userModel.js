// Importing necessary Firebase modules
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { database } from '../configs/firebaseConfig.js';
import { ref, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class UserModel {
    constructor() {
        this.auth = getAuth();
    }

    createUserWithEmail(userData) {
        return createUserWithEmailAndPassword(this.auth, userData.email, userData.password)
            .then((userCredential) => {
                const sanitizedEmail = userData.email.replace(/\./g, ',');
                const userRef = ref(database, 'users/' + sanitizedEmail);
                return set(userRef, {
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
        return signInWithEmailAndPassword(this.auth, email, password);
    }
}

export const userModel = new UserModel();
