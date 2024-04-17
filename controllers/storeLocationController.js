// Wait for the DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create an instance of StoreLocationModel and StoreLocationView
    const model = new StoreLocationModel();
    const view = new StoreLocationView();

    // Get store locations from the model
    const locations = model.getLocations();
    
    // Render store locations in the view
    view.renderLocations(locations);

    // Add click event listener to the 'Next' link
    const nextLink = document.querySelector('.next a');
    nextLink.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default link behavior

        // Get the value of the selected order option
        const selectedOption = document.querySelector('input[name="order-option"]:checked').value;
        
        // Check if Dine-in is selected
        if (selectedOption === 'dewey') {
            // Redirect to reservation page
            window.location.href = 'reservation.html';
        } else {
            // Handle other options (if needed)
            console.log('Handle other options');
        }
    });

    // Add click event listener to the 'Back' button
    const backButton = document.querySelector('.back');
    backButton.addEventListener('click', () => {
        // Handle back button click
    });
});
