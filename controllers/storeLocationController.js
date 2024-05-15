const StoreLocationController = {
    init: function() {
        // Initialize any setup tasks for the controller
        const nextButton = document.querySelector('.footer .next');
        const radioButtons = document.querySelectorAll('input[name="drone"]');
        const addressList = document.getElementById('adress-list');

        nextButton.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior

            const checkedOption = document.querySelector('input[name="drone"]:checked').value;
            const selectedAddress = addressList.value;

            // Save selected address and order option in local storage
            LocationModel.setAddress(selectedAddress);
            LocationModel.setOrderOption(checkedOption);
            console.log(selectedAddress);
            
            // Redirect based on selected option
            if (checkedOption === 'dinein') {
                // Redirect to the reservation page for Dine-in
                window.location.href = 'reservation.html';
            } else if (checkedOption === 'takeaway' || checkedOption === 'orderhome') {
                // Redirect to the confirmation page for Take away or Order home
                window.location.href = 'confirmeOrder.html';
            } else {
                // Handle unexpected option selection
                console.log("Unexpected option selected.");
            }
        });

        // Enable/disable Next button based on initial radio button state
        radioButtons.forEach(function(radioButton) {
            radioButton.addEventListener('change', function() {
                if (this.value === 'dinein') {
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
