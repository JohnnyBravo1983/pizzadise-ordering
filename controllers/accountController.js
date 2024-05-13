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
        const signUpConfirmButton = document.getElementById('signup-confirm-btn'); // Confirm button for signup

        // Toggle display of signup form without validation
        signUpButton.addEventListener('click', () => {
            this.toggleFormDisplay(signUpFields, logInFields, buttons, signUpButton);
        });

        // Add listener for the signup confirm button to handle validation
        signUpConfirmButton.addEventListener('click', () => {
            if (this.validateSignUp()) {
                // Optionally close the form or clear fields after successful validation
                alert("Signup Successful!");
            }
        });

        logInButton.addEventListener('click', () => {
            this.toggleFormDisplay(logInFields, signUpFields, buttons, logInButton);
        });

        orderWithoutUserButton.addEventListener('click', () => {
            window.location.href = 'selectPizza.html'; // Redirects to the select pizza page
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
            alert(validationMessage);
            return false;
        }
        return true;
    }

    toggleFormDisplay(showField, hideField, buttons, activeButton) {
        showField.style.display = 'block';
        hideField.style.display = 'none';
        buttons.forEach(btn => btn.classList.remove('selected'));
        activeButton.classList.add('selected');
    }
}

// Creating an instance of the AccountController class when the script is loaded.
new AccountController();