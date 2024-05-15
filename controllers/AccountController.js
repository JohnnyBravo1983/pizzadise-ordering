/**
 * Account Management System
 * This script manages user interactions, form validations, and updates to Firebase for storing user data. 
 * It provides functionality for signing up, logging in, and ordering without an account through form management and validation logic.
 *
 * Authors: Johnny Stroemoe , Patrik , Lena Andersen
 * 
 * Date:14.05.2024
 */

import { database } from '../configs/firebaseConfig.js';
import { ref, push, set  } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js'

class AccountController {
    constructor() {
        // Configures event listeners for account-related UI elements to handle user interactions.
        this.initEventListeners();
    }

        // Sets up event listeners to initialize once the DOM (page content) has fully loaded.
    initEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
        });
    }

         // Initializes event listeners specifically for account action buttons and fields.
    setupEventListeners() {
        const signUpButton = document.getElementById('sign-up-btn');
        const logInButton = document.getElementById('log-in-btn');
        const orderWithoutUserButton = document.getElementById('OrderWithoutUser');
        const signUpFields = document.getElementById('signup-fields');
        const logInFields = document.getElementById('login-fields');
        const buttons = document.querySelectorAll('.button-container button');
        const signUpConfirmButton = document.getElementById('signup-confirm-btn');

        signUpButton.addEventListener('click', () => {
            this.toggleFormDisplay(signUpFields, logInFields, buttons, signUpButton);
        });

        signUpConfirmButton.addEventListener('click', () => {
            if (this.validateSignUp()) {
                this.sendDataToFirebase();
            }
        });

        logInButton.addEventListener('click', () => {
            this.toggleFormDisplay(logInFields, signUpFields, buttons, logInButton);
        });

        orderWithoutUserButton.addEventListener('click', () => {
            window.location.href = 'selectPizza.html';
        });
    }

    // Validates the sign up form's input fields and shows alerts for any validation errors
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
            alert(validationMessage);
            return false;
        }
        return true;
    }

    // Sends validated user data to Firebase and handles the response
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

        const newUserRef = push(ref(database, 'users'));
        set(newUserRef, userData)
            .then(() => {
                alert('Signup Successful!');
            })
            .catch((error) => {
                console.error("Error adding user: ", error);
                alert('Error signing up.');
            });
    }

    // Toggles the display() of forms and updates the visual state of buttons
    // Toggles means Switches the visibility of forms on and off and updates the appearance of buttons accordingly.
    toggleFormDisplay(showField, hideField, buttons, activeButton) {
        showField.style.display = 'block';
        hideField.style.display = 'none';
        buttons.forEach(btn => btn.classList.remove('selected'));
        activeButton.classList.add('selected');
    }
}

// Instantiation of the AccountController class
new AccountController();