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
        return items.reduce((total, item) => total + item.price, 0);
    },
  
    //Henrik
    clearData: function() {
        localStorage.removeItem('shoppingCart');
        localStorage.removeItem('orderOption');
        localStorage.removeItem('address');
    }
  };
  
  export { ShoppingCartModel };
  