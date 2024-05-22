const ShoppingCartModel = {
    getData: function() {
        return JSON.parse(localStorage.getItem('shoppingCart')) || [];
    },
  
    getDataOrderOption: function() {
        return localStorage.getItem('orderOption') || '';
    },
  
    getAddress: function() {
        return localStorage.getItem('address') || '';
    },
  
    calculateTotalPrice: function(items) {
        const deliveryOption = JSON.parse(localStorage.getItem('orderOption')) || { price: 0 };
        const deliveryPrice = deliveryOption.price || 0;

        const totalPrice = items.reduce((total, item) => total + item.price, 0);

        return totalPrice + deliveryPrice;
    },
    
    getAllergies: function() {
        return localStorage.getItem('allergies') || '';
    },

    //Henrik
    clearData: function() {
        localStorage.removeItem('shoppingCart');
        localStorage.removeItem('orderOption');
        localStorage.removeItem('address');
    }
};

export { ShoppingCartModel };
