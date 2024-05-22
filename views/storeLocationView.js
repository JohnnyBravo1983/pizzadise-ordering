/**
 * Author: Henrik Paus Torgersen
 * Date: 2024-05-19
 * This file handles the view-related logic for the store location page.
 * Author: Henrik Paus Torgersen
 * 
 * Date: 2024-05-19
 */

/**
 * StoreLocationView is an object that contains methods related to the store location view.
 * @namespace StoreLocationView
 */

const StoreLocationView = {
    /**
     * Initializes the store location view.
     * @function init
     * @memberof StoreLocationView
     */
    init: function() {
        /**
         * The next button in the footer.
         * @type {HTMLElement}
         */
        const nextButton = document.querySelector('.footer.next');
    }  
};

/**
 * Initializes the store location view when the DOM content has been loaded.
 * @function DOMContentLoaded
 * @listens DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', function() {
    StoreLocationView.init();
});