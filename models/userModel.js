// UserModel.js
import { database } from '../configs/firebaseConfig.js';
import { ref, push, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class UserModel {
    constructor() {
    }

    createUser(userData) {
        const newUserRef = push(ref(database, 'users'));
        return set(newUserRef, userData);
    }
}

export const userModel = new UserModel();