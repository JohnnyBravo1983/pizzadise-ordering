import { database } from '../configs/firebaseConfig.js';
import { ref, set, get } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class UserModel {
    constructor() {}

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

    async getUserData(email) {
        try {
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
