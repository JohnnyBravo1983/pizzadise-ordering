/**
 * Handles form submission and sends the form data to Firebase.
 *
 * @param {Event} e - The submit event object.
 */
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent the default form submission
    
    /**
     * Creates a FormData object from the form.
     *
     * @type {FormData}
     */
    const formData = new FormData(form);

    /**
     * Converts the FormData object to a plain JavaScript object.
     *
     * @type {Object}
     */
    const contactData = Object.fromEntries(formData.entries());

    /**
     * Pushes the contact data to the Firebase database under the 'contacts' path.
     *
     * @returns {Promise} A promise that resolves when the data is successfully stored in the database.
     */
    database.ref('contacts').push(contactData)
        .then(() => {
            alert('Message sent successfully!');
            form.reset(); // Reset the form after successful submission
        })
        .catch((error) => {
            console.error('Error sending message:', error);
        });
});