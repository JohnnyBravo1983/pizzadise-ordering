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
// Model for storing address and order option
// Model for storing address and order option
export const LocationModel = {
    getAddress: function() {
        return localStorage.getItem('address') || ''; // Get stored address from local storage
    },
    setAddress: function(address) {
        localStorage.setItem('address', JSON.stringify(address));
    },
    getOrderOption: function() {
        return localStorage.getItem('orderOption') || ''; // Get stored order option from local storage
    },
    setOrderOption: function(orderOption) {
        localStorage.setItem('orderOption', JSON.stringify(orderOption));
    }
};


