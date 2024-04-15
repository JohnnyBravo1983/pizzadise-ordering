
const button = document.getElementById('contactForm');

/* Event listener for back-button */
form.addEventListener('submit', async function(event) {
    event.preventDefault(); /* Prevent form refreshing whole web page, updating only the form */


const formData = new FormData(form);

const contactData = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
}
    formData.forEach((value, key) => {
        contactData[key] = value;
    })

    try {
        const response = await fetch('your-server-endpoint-url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(contactData),
        });

        if (!response.ok) {
            throw new Error('Failed to submit form');
        }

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

