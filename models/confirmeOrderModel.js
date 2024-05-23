/**
 * @author Henrik Paus Torgersen, Sebastian Jurkowski and Kristian Holte Thue
 * @date 23-05-2024
 * 
 * A model for managing shopping cart data.
 * @module ShoppingCartModel
 */

const ShoppingCartModel = {
    
    /**
     * Retrieves the shopping cart data from local storage.
     * @returns {Array} The shopping cart data.
     */
    getData: function() {
        return JSON.parse(localStorage.getItem('shoppingCart')) || [];
    },

    /**
     * Retrieves the order option from local storage.
     * @returns {string} The order option.
     */
    getDataOrderOption: function() {
        return localStorage.getItem('orderOption') || '';
    },
  
    /**
     * Retrieves the address from local storage.
     * @returns {string} The address.
     */
    getAddress: function() {
        return localStorage.getItem('address') || '';
    },

    /**
     * Retrieves the city from local storage.
     * @returns {string} The city.
     */
    getCity: function() {
        const userDetails = JSON.parse(localStorage.getItem('userDetails')) || {};
        return userDetails.city || '';
    },

    /**
     * Retrieves the street address from local storage.
     * @returns {string} The street address.
     */
    getStreetAddress: function() {
        const userDetails = JSON.parse(localStorage.getItem('userDetails')) || {};
        return userDetails.streetAddress || '';
    },
  
    /**
     * Calculates the total price of items in the shopping cart.
     * @param {Array} items - The items in the shopping cart.
     * @returns {number} The total price.
     */
    calculateTotalPrice: function(items) {
        const deliveryOption = JSON.parse(localStorage.getItem('orderOption')) || { price: 0 };
        const deliveryPrice = deliveryOption.price || 0;

        const totalPrice = items.reduce((total, item) => total + item.price, 0);

        return totalPrice + deliveryPrice;
    },

  
    getAllergies: function() {
        return localStorage.getItem('allergies') || '';
    },

    /**
     * Clears the shopping cart, order option, and address data from local storage.
     */
    clearData: function() {
        localStorage.removeItem('shoppingCart');
        localStorage.removeItem('orderOption');
        localStorage.removeItem('address');
        localStorage.removeItem('allergies');
    }
};

export { ShoppingCartModel };
