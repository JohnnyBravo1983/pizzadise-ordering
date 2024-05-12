// Handle form submission
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent the default form submission
    const formData = new FormData(form);
    const contactData = Object.fromEntries(formData.entries());

    // Store data in Firebase database
    database.ref('contacts').push(contactData)
        .then(() => {
            alert('Message sent successfully!');
            form.reset(); // Reset the form after successful submission
        })
        .catch((error) => {
            console.error('Error sending message:', error);
        });
});