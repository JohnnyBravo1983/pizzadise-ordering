const Controller = {
    // Function to initialize the controller
    init: function() {
        // Store the previous page URL when the DOM content is loaded
        document.addEventListener("DOMContentLoaded", function() {
            Model.storePreviousPage();
            View.init();
        });
    }
};

// Initialize the controller
Controller.init();