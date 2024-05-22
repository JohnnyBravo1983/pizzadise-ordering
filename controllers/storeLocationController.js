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
            if (checkedOption === 'takeaway') {
                LocationModel.setAddress(selectedAddress);
                LocationModel.setOrderOption({ type: 'takeaway', price: 0 });
            } else {
                LocationModel.setAddress('');
                LocationModel.setOrderOption({ type: 'orderhome', price: 60 });
            }
            console.log(`Address: ${selectedAddress}, Option: ${checkedOption}`);
            
            // Redirect based on valid options
            if (checkedOption === 'takeaway' || checkedOption === 'orderhome') {
                window.location.href = 'confirmeOrder.html'; // Updated redirection to forcedLogin.html
            } else {
                console.log("Unexpected option selected.");
            }
        });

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
