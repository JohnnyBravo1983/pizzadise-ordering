/**
 * @author Johnny Strømø
 * @date 23-05-2024
 * View module for handling UI interactions.
 * @module View
 */
const View = {
    /**
     * Initializes the view by adding a click event listener to the back button.
     * When the back button is clicked, it prevents the default link behavior,
     * retrieves the previous page URL from the Model, and navigates to that page.
     * If no previous page is stored, it navigates to a default page.
     */
    init: function() {
        // Add click event listener to the back button
        const backButton = document.querySelector(".back");
        backButton.addEventListener("click", function(event) {
            event.preventDefault(); // Prevent default link behavior
            // Retrieve the previous page URL from the model
            const previousPage = Model.getPreviousPage();
            if (previousPage) {
                window.location.href = previousPage;
            } else {
                // If no previous page is stored, go to a default page
                window.location.href = "default.html";
            }
        });
    }
};