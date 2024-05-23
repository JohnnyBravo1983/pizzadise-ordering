// Author: Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski, Johnny Strømø and Kristian Holte Thue
// Date: 22 May 2024

import { database } from './firebaseConfig';
document.addEventListener("DOMContentLoaded", function() {
    // Function to update contact information based on selected location
    function displayLocationInfo(button, email, phone) {
        // Update the button text to include email and phone
        button.textContent = email + " | " + phone;

        // Update the hidden input field with the selected email
        const form = button.closest('form');
        if (form) {
            const hiddenInput = form.querySelector('#selectedLocationEmail');
            hiddenInput.value = email;
        }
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

    const form = document.getElementById('contactForm');

    // Event listener for form submission
    form.addEventListener('submit', async function(event) {
        event.preventDefault(); // Prevent form from refreshing the whole web page, updating only the form

        const formData = new FormData(form);

        const contactData = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            selectedLocationEmail: formData.get('selectedLocationEmail') // Get the hidden field value
        };

        try {
            // Store data in Firebase Realtime Database
            const contactsRef = ref(database, 'contacts');
            await push(contactsRef, contactData);

            // Reset the form after successful submission
            form.reset();

            // Display success message to the user
            alert('Message sent successfully!');
        } catch (error) {
            console.error('Error submitting form:', error);
            // Display error message to the user
            alert('Failed to submit form. Please try again later.');
        }
    });
});
