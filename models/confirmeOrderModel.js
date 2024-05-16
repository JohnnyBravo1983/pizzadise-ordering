/*

class StoreConfirmationModel {
    constructor() {
      // You can define any data and methods relevant to the confirmation model here
    }
  
    // Method to fetch confirmation details
    fetchConfirmationDetails() {
      // You can fetch data from an API or generate it dynamically here
      return {
        pizza: {
          name: "Pepperoni",
          customize: "No mushroom",
          price: "150kr"
        },
        accessories: "2x Fanta",
        deliveryOption: "Dine-in",
        reservationDetails: "Table 1 reserved, 4 people, Revetalgata 2, 4. april, time 20.23",
        paymentMethod: "Vipps",
        totalPrice: "150"
      };
    }
  }


  */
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



  