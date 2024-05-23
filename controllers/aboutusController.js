
/**
 * @author Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
 * @date 2024-05-19
 * 
 * Event listener for DOMContentLoaded event.
 * This function initializes the dropdown functionality and updates contact information based on user selection.
 */

document.addEventListener("DOMContentLoaded", function() {
    /**
     * Updates contact information based on user selected location.
     * @param {HTMLElement} button - The button element that displays the contact information.
     * @param {string} email - The email address of the selected location.
     * @param {string} phone - The phone number of the selected location.
     */
    function displayLocationInfo(button, email, phone) {
        /* When button is clicked, both email and phone number are shown */
        button.textContent = email + " | " + phone;
    }

    // Select all dropdown items
    const dropdownItems = document.querySelectorAll('.dropdown-content a');
    // Add event listener to each dropdown item
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(event) {
            // Prevent the default link behavior
            event.preventDefault(); 

            // Get the selected email and phone number from the data attributes
            const selectedEmail = this.getAttribute('data-email');
            const selectedPhone = this.getAttribute('data-phone');
            
            // Find the closest dropdown container and its button
            const dropdown = this.closest('.dropdown');
            const dropbtn = dropdown.querySelector('.dropbtn');
            
            // Update the button text with the selected email and phone number
            displayLocationInfo(dropbtn, selectedEmail, selectedPhone);
        });
    });
});
