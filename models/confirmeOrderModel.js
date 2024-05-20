
  // Model
const ShoppingCartModel = {
  getData: function() {
      return JSON.parse(localStorage.getItem('shoppingCart')) || [];
  },

  getDataOrderOption: function() {
    return localStorage.getItem('orderOption') || '';
},

getAddress: function() {
  return localStorage.getItem('address') || ''; // Returnerer adressen eller en tom streng hvis den ikke er satt
},

  calculateTotalPrice: function(items) {
      return items.reduce((total, item) => total + item.price, 0);
  }
};



  