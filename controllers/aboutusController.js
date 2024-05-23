document.addEventListener("DOMContentLoaded", function() {
    // Function to update contact information based on selected location
    function displayLocationInfo(button, email, phone) {
        // Update the button text to include email and phone
        button.textContent = email + " | " + phone;
    }

    // Event listener for dropdown menu items
    const dropdownItems = document.querySelectorAll('.dropdown-content a');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent the default action

            // Get the selected email and phone from the data attributes
            const selectedEmail = this.getAttribute('data-email');
            const selectedPhone = this.getAttribute('data-phone');
            
            // Find the closest dropdown and button
            const dropdown = this.closest('.dropdown');
            const dropbtn = dropdown.querySelector('.dropbtn');
            
            // Call the function to display additional information
            displayLocationInfo(dropbtn, selectedEmail, selectedPhone);
        });
    });
});
