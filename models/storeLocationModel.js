window.accesories = [
    { storeLocation: "Stolenbergs gate 6"},
    { storeLocation: "Strandprominaden 3"},
    { storeLocation: "Revetalgata 2"},
    
    { takeAwayOption: "Take away"},
    { takeAwayOption: "Order home"},
];


// Model for storing address and order option
let LocationModel = {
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

        // Lagre leveringsalternativet i localStorage
localStorage.setItem('orderOption', JSON.stringify(orderOption));


    }
};

