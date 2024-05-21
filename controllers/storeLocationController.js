import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

const auth = getAuth();

const StoreLocationController = {
    init: function() {
        const nextButton = document.querySelector('.footer .next');
        const radioButtons = document.querySelectorAll('input[name="orderType"]');
        const addressList = document.getElementById('address-list');

        nextButton.addEventListener('click', function(e) {
            e.preventDefault();  // Prevents the default anchor behavior.
            const user = auth.currentUser;  // Directly accessing the current user.

            // Alert to display the user's login status
            if (user) {
                alert("User is logged in. Username: " + user.email);  // Display user email or other identifier
                console.log("User is logged in, redirecting to confirmOrder.html");
                window.location.href = 'confirmeOrder.html';  // Redirects logged-in users.
            } else {
                alert("No user is logged in.");
                console.log("No user is logged in, redirecting to forcedLogin.html");
                window.location.href = 'forcedLogin.html';  // Redirects users not logged in.
            }
        });

        radioButtons.forEach(function(radioButton) {
            radioButton.addEventListener('change', function() {
                if (this.checked) {
                    nextButton.classList.remove('disabled');
                } else {
                    nextButton.classList.add('disabled');
                }
            });
        });
    },

    handleRedirect: function(redirectTo) {
        const checkedRadioButton = document.querySelector('input[name="orderType"]:checked');
        if (!checkedRadioButton) {
            console.log("No option selected.");
            return;
        }

        const checkedOption = checkedRadioButton.value;
        const selectedAddress = addressList.value;

        LocationModel.setAddress(selectedAddress);
        LocationModel.setOrderOption(checkedOption);
        console.log(`Address: ${selectedAddress}, Option: ${checkedOption}`);

        window.location.href = redirectTo;
    }
};

document.addEventListener('DOMContentLoaded', function() {
    StoreLocationController.init();
});