/**
 * Author: Henrik Paus Torgersen and Kristian Holte Thue
 * Date: 2024-05-19
 * 
 * Clears the shopping cart, order option, and address data from local storage.
 */

import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

/**
 * StoreLocationController is a class that manages the store location and user authentication.
 * It handles the Next button click event, radio button change events, and initial state check.
 */
class StoreLocationController {
    /**
     * Constructor initializes Firebase Auth and calls the init method.
     */
    constructor() {
        this.auth = getAuth(); // Initialize Firebase Auth
        this.init();
    }

    init() {
        const nextButton = document.querySelector('.footer .next');
        const radioButtons = document.querySelectorAll('input[name="orderType"]');
        const addressList = document.getElementById('address-list');

        // Handle the Next button click event
        nextButton.addEventListener('click', (e) => {
            e.preventDefault();  // Prevents the default anchor behavior.
            const user = this.auth.currentUser;  // Directly accessing the current user.

            // Alert to display the user's login status
            if (user) {
                alert("User is logged in. Username: " + user.email);  // Display user email or other identifier
                console.log("User is logged in, redirecting to confirmeOrder.html");
                window.location.href = 'confirmeOrder.html';  // Corrected file name typo
            } else {
                alert("No user is logged in.");
                console.log("No user is logged in, redirecting to account.html");
                window.location.href = 'forcedLogin.html';  // Redirects users not logged in.
            }
        });
        
        // Add event listeners to radio buttons
        radioButtons.forEach(function(radioButton) {
            radioButton.addEventListener('change', function() {
                if (this.value === 'orderhome') {
                    addressList.value = ''; // Clear address when 'orderhome' is selected
                    addressList.disabled = true; // Disable address dropdown
                } else {
                    addressList.disabled = false; // Enable address dropdown
                }
                if (this.checked) {
                    nextButton.classList.remove('disabled');
                } else {
                    nextButton.classList.add('disabled');
                }
            });
        });

        // Check initial state on load
        const initialCheckedRadioButton = document.querySelector('input[name="orderType"]:checked');
        if (initialCheckedRadioButton && initialCheckedRadioButton.value === 'orderhome') {
            addressList.value = '';
            addressList.disabled = true;
        }
    }
}

// Create an instance of the StoreLocationController when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new StoreLocationController();
});

