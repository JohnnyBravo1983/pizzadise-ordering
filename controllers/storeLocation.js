document.addEventListener('DOMContentLoaded', () => {
    const model = new StoreLocationModel();
    const view = new StoreLocationView();

    const locations = model.getLocations();
    view.renderLocations(locations);

    const nextLink = document.querySelector('.next a');
    nextLink.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default link behavior

        const selectedOption = document.querySelector('input[name="order-option"]:checked').value;
        
        if (selectedOption === 'dewey') { // Check if Dine-in is selected
            window.location.href = 'reservation.html'; // Redirect to reservation page
        } else {
            console.log('Handle other options');
            // Handle other options (if needed)
        }
    });

    const backButton = document.querySelector('.back');
    backButton.addEventListener('click', () => {
        // Handle back button click
    });
});