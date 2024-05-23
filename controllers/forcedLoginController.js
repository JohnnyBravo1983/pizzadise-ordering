// Author: Johnny Strømø , Lena Andersen
// Date: 22 May 2024

import { userModel } from '../models/userModel.js';
import { forcedLoginView } from '../views/forcedLoginView.js';
import { getAuth, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

const auth = getAuth();
const database = getDatabase();

class ForcedLoginController {
    constructor() {
        this.auth = getAuth();
        this.initEventListeners();
    }

    /**
     * Initialize event listeners when the DOM content is loaded.
     */
    initEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
        });
    }

    /**
     * Set up event listeners for the sign-up and log-in buttons.
     */
    setupEventListeners() {
        const signUpButton = document.getElementById('sign-up-btn');
        const logInButton = document.getElementById('log-in-btn');
        const signUpFields = document.getElementById('signup-fields');
        const logInFields = document.getElementById('login-fields');
        const buttons = document.querySelectorAll('.button-container button');
        const signUpConfirmButton = document.getElementById('signup-confirm-btn');
        const loginConfirmButton = document.getElementById('login-confirm-btn');

        signUpButton.addEventListener('click', () => {
            forcedLoginView.toggleFormDisplay(signUpFields, logInFields, buttons, signUpButton);
        });

        signUpConfirmButton.addEventListener('click', () => {
            if (this.validateSignUp()) {
                this.sendDataToFirebase();
            }
        });

        logInButton.addEventListener('click', () => {
            forcedLoginView.toggleFormDisplay(logInFields, signUpFields, buttons, logInButton);
        });

        loginConfirmButton.addEventListener('click', () => {
            this.logInUser();
        });
    }

    /**
     * Validate the sign-up form fields.
     * @returns {boolean} - Returns true if validation passes, otherwise false.
     */
    validateSignUp() {
        const username = document.getElementById('user-name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        let validationMessage = '';

        if (!username || !email || !password) {
            validationMessage += 'All fields must be filled out.\n';
        }
        if (email && !/^\S+@\S+\.\S+$/.test(email)) {
            validationMessage += 'Please enter a valid email address.\n';
        }
        if (password && password.length < 8) {
            validationMessage += 'Password must be at least 8 characters long.\n';
        }

        if (validationMessage) {
            forcedLoginView.showAlert(validationMessage);
            return false;
        }
        return true;
    }

    /**
     * Send user data to Firebase after sign-up validation.
     */
    sendDataToFirebase() {
        const userData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            userName: document.getElementById('user-name').value,
            password: document.getElementById('password').value,
            city: document.getElementById('city').value,
            streetAddress: document.getElementById('street-address').value,
            phoneNumber: document.getElementById('phone-number').value,
            email: document.getElementById('email').value
        };

        userModel.createUserWithEmail(userData)
            .then(() => {
                localStorage.setItem('loggedInUserEmail', userData.email);
                alert('Signup Successful!');
            })
            .catch((error) => {
                console.error("Error adding user: ", error);
                alert('Error signing up.');
            });
    }

    /**
     * Log in the user using Firebase authentication.
     */
    logInUser() {
        const email = document.getElementById('email-login').value;
        const password = document.getElementById('password-login').value;

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                localStorage.setItem('loggedInUserEmail', email);  // Store user email in local storage
                console.log("User logged in");
                alert("You are successfully logged in at Pizzadise.");  // Show success message
                window.location.href = 'confirmeOrder.html';  // Redirect to order confirmation page
            })
            .catch((error) => {
                console.error("Error logging in: ", error);
                alert('Error logging in.');  // Display error message to the user
            });
    }
}

// Instantiate and initialize the controller
new ForcedLoginController();