// Author: Johnny Atrømø and Henrik
// Date: 22 May 2024
// Description: This script handles the account management functionalities including sign up, log in, log out, and form validations.

import { userModel } from '../models/userModel.js';
import { accountView } from '../views/accountView.js';
import { getAuth, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getDatabase, ref, get } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class AccountController {
    constructor() {
        this.auth = getAuth(); // Initialize Firebase Auth
        this.database = getDatabase(); // Initialize Firebase Database
        this.initEventListeners(); // Set up event listeners
    }

    /**
     * Initializes event listeners after the DOM content is loaded.
     */
    initEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
        });
    }

    /**
     * Sets up event listeners for various buttons and form actions.
     */
    setupEventListeners() {
        const signUpButton = document.getElementById('sign-up-btn');
        const logInButton = document.getElementById('log-in-btn');
        const orderWithoutUserButton = document.getElementById('OrderWithoutUser');
        const signUpFields = document.getElementById('signup-fields');
        const logInFields = document.getElementById('login-fields');
        const buttons = document.querySelectorAll('.button-container button');
        const signUpConfirmButton = document.getElementById('signup-confirm-btn');
        const loginConfirmButton = document.getElementById('login-confirm-btn');
        const logoutButton = document.getElementById('log-out-btn'); // Get the logout button

        // Setup event listener for logout
        logoutButton.addEventListener('click', () => {
            this.logOutUser();
        });

        signUpButton.addEventListener('click', () => {
            accountView.toggleFormDisplay(signUpFields, logInFields, buttons, signUpButton);
        });

        signUpConfirmButton.addEventListener('click', () => {
            if (this.validateSignUp()) {
                this.sendDataToFirebase();
            }
        });

        logInButton.addEventListener('click', () => {
            accountView.toggleFormDisplay(logInFields, signUpFields, buttons, logInButton);
        });

        loginConfirmButton.addEventListener('click', () => {
            this.logInUser();
        });

        orderWithoutUserButton.addEventListener('click', () => {
            window.location.href = 'selectPizza.html';
        });
    }

    /**
     * Validates the sign-up form fields.
     * @returns {boolean} - Returns true if the form is valid, false otherwise.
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
            accountView.showAlert(validationMessage);
            return false;
        }
        return true;
    }

    /**
     * Sends user data to Firebase to create a new user.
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
                window.location.href = 'confirmeOrder.html'; // Redirect to the correct page after signup
            })
            .catch((error) => {
                console.error("Error adding user: ", error);
                alert('Error signing up.');
            });
    }

    /**
     * Logs in the user using Firebase Authentication.
     */
    logInUser() {
        const email = document.getElementById('email-login').value;
        const password = document.getElementById('password-login').value;

        signInWithEmailAndPassword(this.auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                localStorage.setItem('loggedInUserEmail', email);  // Store user email in local storage
                console.log("User logged in");
                alert("You are successfully logged in at Pizzadise.");  // Show success message
                window.location.href = 'confirmeOrder.html'; // Redirect to the correct page after login
            })
            .catch((error) => {
                console.error("Error logging in: ", error);
                alert('Error logging in.');  // Display error message to the user
            });
    }

    /**
     * Logs out the user using Firebase Authentication.
     */
    logOutUser() {
        signOut(this.auth).then(() => {
            console.log('User logged out successfully.');
            alert('You are logged out.');  // Display a logout confirmation message
            window.location.href = 'account.html'; // Redirect to account page after logout
        }).catch((error) => {
            console.error('Error logging out:', error);
            alert('Error logging out. Please try again.');  // Notify the user of an error during the logout process
        });
    }
}

// Initialize the AccountController class when the DOM is fully loaded
new AccountController();