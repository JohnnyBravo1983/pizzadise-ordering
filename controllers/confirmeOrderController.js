/*

document.addEventListener('DOMContentLoaded', () => {
    const model = new StoreConfirmationModel();
    const view = new StoreConfirmationView();
  
    // Fetch confirmation details
    const confirmationDetails = model.fetchConfirmationDetails();
  
    // Display confirmation details
    view.displayConfirmationDetails(confirmationDetails);
  
    // Next button click event handler
    const nextButton = document.querySelector('.next');
    nextButton.addEventListener('click', () => {
      // Redirect to the next page or perform any other action
      // For example: window.location.href = 'nextPage.html';
    });
  
    // Back button click event handler
    const backButton = document.querySelector('.back');
    backButton.addEventListener('click', () => {
      // Redirect to the previous page or perform any other action
      // For example: window.location.href = 'previousPage.html';
    });
  });

  */

// Controller
import { ShoppingCartModel } from '../models/confirmeOrderModel.js';
import { ShoppingCartView } from '../views/confirmeOrderView.js';
import { database } from '../controllers/firebaseConfig.js';
import { ref, push, set } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

const getLoggedInUserEmail = () => {
  return localStorage.getItem('loggedInUserEmail');
};

const ShoppingCartController = {
  init: function() {
    const items = ShoppingCartModel.getData();
    console.log('Items: ' + JSON.stringify(items));
    const pizzas = items.filter(item => item.category === 'pizza');
    const saucesAndDrinks = items.filter(item => item.category !== 'pizza');
    ShoppingCartView.renderPizza(pizzas);
    ShoppingCartView.renderSauceAndDrinks(saucesAndDrinks);

    const orderOption = ShoppingCartModel.getDataOrderOption() || "";
    console.log("Order option from controller:", orderOption);

    const address = ShoppingCartModel.getAddress() || "";
    console.log("Address from controller:", address);

    const deliveryAddress = { address: address, location: orderOption };
    console.log("Delivery address from controller:", deliveryAddress);
    ShoppingCartView.renderDeliveryOption(deliveryAddress);

    const totalPrice = ShoppingCartModel.calculateTotalPrice(items);
    ShoppingCartView.renderTotalPrice(totalPrice);
    console.log("items ", items);

    document.querySelector('.confirm-order').addEventListener('click', this.handleConfirmOrderClick.bind(this, items, deliveryAddress, totalPrice));
  },

  handleConfirmOrderClick: async function(items, deliveryAddress, totalPrice) {
    const orderData = {
      items,
      deliveryAddress,
      totalPrice,
      paymentMethod: 'Vipps',
      orderDate: new Date().toISOString()
    };

    const userEmail = getLoggedInUserEmail();
    if (userEmail) {
      const sanitizedEmail = userEmail.replace(/\./g, ',');
      const userOrdersRef = ref(database, 'users/' + sanitizedEmail + '/orders');
      try {
        await push(userOrdersRef, orderData);
        alert('Order successfully placed!');
        window.location.href = 'confirmationPage.html';
      } catch (error) {
        console.error('Error placing order: ', error);
      }
    } else {
      console.error('No logged-in user found.');
      alert('You need to be logged in to place an order.');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ShoppingCartController.init();
});

export { ShoppingCartController };
