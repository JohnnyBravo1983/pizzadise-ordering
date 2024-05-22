/**
 * Author: Henrik Paus Torgersen and Kristian Holte Thue
 * Date: 2024-05-19
 * 
 * Clears the shopping cart, order option, and address data from local storage.
 */
const StoreLocationController = {
    init: function() {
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
            LocationModel.setAddress(selectedAddress);
            LocationModel.setOrderOption(checkedOption);
            console.log(`Address: ${selectedAddress}, Option: ${checkedOption}`);
            
            // Redirect based on valid options
            if (checkedOption === 'takeaway' || checkedOption === 'orderhome') {
                window.location.href = 'confirmeOrder.html'; // Updated redirection to forcedLogin.html
            } else {
                console.log("Unexpected option selected.");
            }
        });

        // Update Next button enabled state based on selection
        radioButtons.forEach(function(radioButton) {
            radioButton.addEventListener('change', function() {
                if (this.checked) {
                    nextButton.classList.remove('disabled');
                } else {
                    nextButton.classList.add('disabled');
                }
            });
        });
    }
};

// Initialize the controller
document.addEventListener('DOMContentLoaded', function() {
    StoreLocationController.init();
});