
/**
 * @author Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
 * @date 2024-05-23
 * 
 * Description: This script handles the account management functionalities including sign up, log in, log out, and form validations.
 */

import { userModel } from '../models/userModel.js';
import { accountView } from '../views/accountView.js';
import { getAuth, signInWithEmailAndPassword, signOut, deleteUser } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getDatabase, ref, set, remove, get } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

class AccountController {
    constructor() {
        this.auth = getAuth(); // Initialize Firebase Auth
        this.database = getDatabase(); // Initialize Firebase Database
        this.initEventListeners(); // Set up event listeners
        this.checkLoggedInUser();
        this.disableEditMode(); // Call disableEditMode initially to lock the fields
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
        const signUpFields = document.getElementById('signup-fields');
        const logInFields = document.getElementById('login-fields');
        const buttons = document.querySelectorAll('.button-container button');
        const signUpConfirmButton = document.getElementById('signup-confirm-btn');
        const loginConfirmButton = document.getElementById('login-confirm-btn');
        const editButton = document.getElementById('edit-btn');
        const saveButton = document.getElementById('save-btn');
        const logoutButton = document.getElementById('logout-btn');
        const deleteButton = document.getElementById('delete-btn');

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

        editButton.addEventListener('click', () => {
            this.enableEditMode();
        });

        saveButton.addEventListener('click', () => {
            this.saveUpdatedUserInfo();
        });

        logoutButton.addEventListener('click', () => {
            this.logoutUser();
        });

        deleteButton.addEventListener('click', () => {
            this.confirmDeleteAccount();
        });
    }

    /**
     * Validates the sign-up form fields.
     * @returns {boolean} - Returns true if the form is valid, false otherwise.
     */
    
    async displayUserInfo(email) {
        try {
            const snapshot = await get(ref(this.database, 'users/' + email.replace(/\./g, ',')));
            if (snapshot.exists()) {
                const userData = snapshot.val();
                document.getElementById('first-name-account').value = userData.firstName;
                document.getElementById('last-name-account').value = userData.lastName;
                document.getElementById('username-account').value = userData.userName; // Display username
                document.getElementById('email-account').value = userData.email;
                document.getElementById('city-account').value = userData.city;
                document.getElementById('street-address-account').value = userData.streetAddress;
                document.getElementById('phone-number-account').value = userData.phoneNumber;


            }
        } catch (error) {
            console.error('Error fetching user data: ', error); 
        }
    }

    enableEditMode() {
        const fields = ['first-name-account', 'last-name-account', 'username-account', 'city-account', 'street-address-account', 'phone-number-account'];
        fields.forEach(field => {
            const fieldElement = document.getElementById(field);
            fieldElement.readOnly = false;
            fieldElement.style.border = '1px solid #ccc';
        });
        document.getElementById('edit-btn').style.display = 'none';
        document.getElementById('save-btn').style.display = 'block';
    }

    disableEditMode() {
        const fields = ['first-name-account', 'last-name-account', 'username-account', 'email-account', 'city-account', 'street-address-account', 'phone-number-account'];
        fields.forEach(field => {
            const fieldElement = document.getElementById(field);
            fieldElement.readOnly = true;
            fieldElement.style.border = 'none';
        });
    }

async saveUpdatedUserInfo() {
    const email = localStorage.getItem('loggedInUserEmail');
    const userDataRef = ref(this.database, 'users/' + email.replace(/\./g, ','));

    try {
        const snapshot = await get(userDataRef);
        if (snapshot.exists()) {
            const userData = snapshot.val();
            const updatedData = {
                firstName: document.getElementById('first-name-account').value || userData.firstName,
                lastName: document.getElementById('last-name-account').value || userData.lastName,
                userName: document.getElementById('username-account').value || userData.userName,
                city: document.getElementById('city-account').value || userData.city,
                streetAddress: document.getElementById('street-address-account').value || userData.streetAddress,
                phoneNumber: document.getElementById('phone-number-account').value || userData.phoneNumber,
                email: document.getElementById('email-account').value || userData.email,
                orders: userData.orders // Beholder ordredataene uendret
            };

            // Remove any undefined values from updatedData
            Object.keys(updatedData).forEach(key => {
                if (updatedData[key] === undefined) {
                    delete updatedData[key];
                }
            });

            await set(userDataRef, updatedData);
            alert('Information updated successfully');
            document.getElementById('edit-btn').style.display = 'block';
            document.getElementById('save-btn').style.display = 'none';
            this.disableEditMode();
        }
    } catch (error) {
        console.error('Error updating user data: ', error);
        alert('Error updating account information');
    }
}

    

    validateSignUp() {
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const username = document.getElementById('user-name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const phoneNumber = document.getElementById('phone-number').value;
        const streetAddress = document.getElementById('street-address').value;
        const city = document.getElementById('city').value;
        let validationMessage = '';

        if (!firstName) {
            validationMessage += 'Please enter your first name.\n';
        }

        if (!lastName) {
            validationMessage += 'Please enter your last name.\n';
        }

        if (!username) {
            validationMessage += 'Please enter a username.\n';
        }

        if (!email) {
            validationMessage += 'Please enter your email address.\n';
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            validationMessage += 'Please enter a valid email address. It must contain text before and after the "@" symbol, and a domain part after a period (e.g., example@domain.com).\n';
        }

        if (!password) {
            validationMessage += 'Please enter a password.';
        } else if (password.length < 8) {
            validationMessage += 'Password must be at least 8 characters long.';
        } else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]+$/.test(password)) {
            validationMessage += 'Password must start with a capital letter, contain at least one number, and one special character.';
        }

        if (!phoneNumber) {
            validationMessage += 'Please enter your phone number.';
        } else if (!/^\d+$/.test(phoneNumber)) {
            validationMessage += 'Please enter a valid phone number using numeric values only.';
        }

        if (!streetAddress) {
            validationMessage += 'Please enter a valid street address with a house number.';
        }

        if (!city) {
            validationMessage += 'Please enter your city.';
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
                this.checkLoggedInUser();
                // Oppdater siden for å vise konto-informasjon
            window.location.reload();
                
            })
            .catch((error) => {
                console.error("Error adding user: ", error);
                alert('Error signing up.');
            });
    }
    
    logInUser() {
        const email = document.getElementById('email-login').value;
        const password = document.getElementById('password-login').value;
    
        signInWithEmailAndPassword(this.auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                localStorage.setItem('loggedInUserEmail', email);
    
              
                    console.log("User logged in");
                    // Hide login fields
                    document.getElementById('login-fields').style.display = 'none';
                    // Display account information
                    this.checkLoggedInUser();
                
            })
            .catch((error) => {
                console.error("Error logging in: ", error);
                alert('Error logging in.');  // Display error message to the user
            });
    }

    logoutUser() {
        try {
            signOut(this.auth).then(() => {
                localStorage.removeItem('loggedInUserEmail');
                alert('Logged out successfully');
                window.location.href = '../index.html';
            }).catch((error) => {
                console.error('Error logging out: ', error);
                alert('Error logging out');
            });
        } catch (error) {
            console.error('Error logging out: ', error);
            alert('Error logging out');
        }
    }
    

    confirmDeleteAccount() {
        if (confirm('Are you sure you want to delete your account?')) {
            this.deleteAccount();
        }
    }

    async deleteAccount() {
        const email = localStorage.getItem('loggedInUserEmail');
        const user = this.auth.currentUser;
    
        try {
            // Remove user data from the database
            await remove(ref(this.database, 'users/' + email.replace(/\./g, ',')));
    
            // Delete user authentication
            if (user) {
                try {
                    await deleteUser(user); // Dette er allerede riktig
                } catch (error) {
                    if (error.code === 'auth/requires-recent-login') {
                        // Log out the user automatically and prompt for re-login
                        this.logoutUser();
                        return;
                    }
                    throw error;
                }
            }
    
            // Clear local storage
            localStorage.removeItem('loggedInUserEmail');
    
            // Redirect to the login page
            window.location.href = 'account.html';
    
            alert('Account deletion successful.');
        } catch (error) {
            console.error("Error deleting account: ", error);
            alert('Error deleting account.');
        }
    }
    

    checkLoggedInUser() {
        const email = localStorage.getItem('loggedInUserEmail');
        if (email) {
            this.displayUserInfo(email);
            document.getElementById('button-container').style.display = 'none';
            document.getElementById('account-info').style.display = 'block';
        }
    }
}

// Initialize the AccountController class when the DOM is fully loaded
new AccountController();