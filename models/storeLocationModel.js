window.accesories = [
    { storeLocation: "Stolenbergs gate 6"},
    { storeLocation: "Strandprominaden 3"},
    { storeLocation: "Revetalgata 2"},
    
    { takeAwayOption: "Take away"},
    { takeAwayOption: "Dine-in"},
    { takeAwayOption: "Order home"},
];


// Model for storing address and order option
let LocationModel = {
    getAddress: function() {
        return localStorage.getItem('address') || ''; // Get stored address from local storage
    },
    setAddress: function(address) {
        localStorage.setItem('address', address); // Set address in local storage
    },
    getOrderOption: function() {
        return localStorage.getItem('orderOption') || ''; // Get stored order option from local storage
    },
    setOrderOption: function(orderOption) {
        localStorage.setItem('orderOption', orderOption); // Set order option in local storage
    }
};