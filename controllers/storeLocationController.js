import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { LocationModel } from '../models/storeLocationModel.js'; // Ensure this path is correct

/**
 * @author Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
 * @date 23-05-2024
 * 
 * StoreLocationController is a class that manages the store location and user authentication.
 * It handles the Next button click event, radio button change events, and initial state check.
 */

const StoreLocationController = {
    init: function() {
        const auth = getAuth(); // Initialize Firebase Auth
        const nextButton = document.querySelector('.footer .next');
        const radioButtons = document.querySelectorAll('input[name="orderType"]');
        const addressList = document.getElementById('adress-list');

        nextButton.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior

            const checkedRadioButton = document.querySelector('input[name="orderType"]:checked');
            if (!checkedRadioButton) {
                console.log("No option selected.");
                return; // Stop the function if no option is selected
            }

            const checkedOption = checkedRadioButton.value;
            const selectedAddress = addressList.value;

            // Save selected address and order option in local storage
            if (checkedOption === 'takeaway') {
                LocationModel.setAddress(selectedAddress);
                LocationModel.setOrderOption({ type: 'takeaway', price: 0 });
            } else {
                LocationModel.setAddress('');
                LocationModel.setOrderOption({ type: 'orderhome', price: 60 });
            }

            onAuthStateChanged(auth, (user) => {
                if (!user) {
                    alert("No user is logged in.");
                    console.log("No user is logged in, redirecting to forcedLogin.html");
                    window.location.href = 'forcedLogin.html';  // Redirects users not logged in.
                } else {
                    console.log(`Address: ${selectedAddress}, Option: ${checkedOption}`);
                    // Redirect based on valid options
                    if (checkedOption === 'takeaway' || checkedOption === 'orderhome') {
                        window.location.href = 'confirmeOrder.html';
                    } else {
                        console.log("Unexpected option selected.");
                    }
                }
            });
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
};

// Initialize the controller
document.addEventListener('DOMContentLoaded', function() {
    StoreLocationController.init();
});
