import { userModel } from '../models/userModel.js';
import { accountView } from '../views/accountView.js';
import { getAuth, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getDatabase, ref, get } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

const auth = getAuth();
const database = getDatabase();

class AccountController {
    constructor() {
        this.initEventListeners();
    }

    initEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
        });
    }

    setupEventListeners() {
        const signUpButton = document.getElementById('sign-up-btn');
        const logInButton = document.getElementById('log-in-btn');
        const orderWithoutUserButton = document.getElementById('OrderWithoutUser');
        const signUpFields = document.getElementById('signup-fields');
        const logInFields = document.getElementById('login-fields');
        const buttons = document.querySelectorAll('.button-container button');
        const signUpConfirmButton = document.getElementById('signup-confirm-btn');
        const loginConfirmButton = document.getElementById('login-confirm-btn'); 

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
                // Store the user email in local storage
                localStorage.setItem('loggedInUserEmail', userData.email);
                alert('Signup Successful!');
            })
            .catch((error) => {
                console.error("Error adding user: ", error);
                alert('Error signing up.');
            });
    }

    logInUser() {
        const email = document.getElementById('email-login').value;
        const password = document.getElementById('password-login').value;

        userModel.signInWithEmail(email, password)
            .then(() => {
                // Store the user email in local storage
                localStorage.setItem('loggedInUserEmail', email);
                console.log("User logged in");
                // Redirect or update UI
                window.location.href = 'selectPizza.html'; // Redirect to the select pizza page or update as necessary
            })
            .catch((error) => {
                console.error("Error logging in: ", error);
                alert('Error logging in.');
            });
    }

    logInUser() {
        const email = document.getElementById('email-login').value;
        const password = document.getElementById('password-login').value;
        const isAdmin = document.getElementById('is-admin').checked;

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                // Store the user email in local storage
                localStorage.setItem('loggedInUserEmail', email);

                if (isAdmin) {
                    // Check if user is an admin
                    get(ref(database, 'admins/' + user.uid)).then((snapshot) => {
                        if (snapshot.exists()) {
                            console.log("Admin logged in");
                            // Redirect to admin page
                            window.location.href = 'admin.html';
                        } else {
                            console.log("Not an admin");
                            alert('Not authorized as admin.');
                        }
                    }).catch((error) => {
                        console.error("Error checking admin status: ", error);
                    });
                } else {
                    console.log("User logged in");
                    // Redirect or update UI for regular users
                    window.location.href = 'selectPizza.html'; // Redirect to the select pizza page or update as necessary
                }
            })
            .catch((error) => {
                console.error("Error logging in: ", error);
                alert('Error logging in.');
            });
    }
}

new AccountController();
