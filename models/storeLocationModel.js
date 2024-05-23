/**
 * Author: Henrik Paus Torgersen, Sebastian Jurkowski and Kristian Holte Thue
 * Date: 2024-05-19
 * 
 * An array of objects representing accesories with their store locations.
 * @type {Array}
 */
window.accesories = [
    { storeLocation: "Stolenbergs gate 6"},
    { storeLocation: "Strandprominaden 3"},
    { storeLocation: "Revetalgata 2"},
    
    { takeAwayOption: "Take away"},
    { takeAwayOption: "Order home"},
];


/**
 * A model for handling address and order option related operations.
 * @type {Object}
 */
let LocationModel = {
    /**
     * Retrieves the stored address from local storage.
     * @returns {string} The stored address or an empty string if not found.
     */
    getAddress: function() {
        return localStorage.getItem('address') || ''; // Get stored address from local storage
    },

    /**
     * Stores the given address in local storage.
     * @param {string} address - The address to be stored.
     */
    setAddress: function(address) {
        localStorage.setItem('address', JSON.stringify(address));
        
    },

    /**
     * Retrieves the stored order option from local storage.
     * @returns {string} The stored order option or an empty string if not found.
     */
    getOrderOption: function() {
        return localStorage.getItem('orderOption') || ''; // Get stored order option from local storage
    },

    /**
     * Stores the given order option in local storage.
     * @param {string} orderOption - The order option to be stored.
     */
    setOrderOption: function(orderOption) {
        localStorage.setItem('orderOption', JSON.stringify(orderOption));
    }
};

