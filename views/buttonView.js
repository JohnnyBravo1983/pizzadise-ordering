const View = {
    // Function to initialize the view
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