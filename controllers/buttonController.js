/**
 * Controller module.
 * This module is responsible for managing the interaction between the Model and View.
 * @module Controller
 */
const Controller = {
    /**
     * Initializes the Controller.
     * This function is called when the DOM content is loaded.
     * It calls the Model's storePreviousPage function and the View's init function.
     */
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