// Author: Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
// Date: 22 May 2024

import { database } from './firebaseConfig';
document.addEventListener("DOMContentLoaded", function() {
    /* Updates contact information based on user selected location */
    function displayLocationInfo(button, email, phone) {
        /* When button is clicked, both email and phone number are shown */
        button.textContent = email + " | " + phone;
    }

    const dropdownItems = document.querySelectorAll('.dropdown-content a');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(event) {
            event.preventDefault(); 

            const selectedEmail = this.getAttribute('data-email');
            const selectedPhone = this.getAttribute('data-phone');
            
            const dropdown = this.closest('.dropdown');
            const dropbtn = dropdown.querySelector('.dropbtn');
            
            displayLocationInfo(dropbtn, selectedEmail, selectedPhone);
        });
    });
});
