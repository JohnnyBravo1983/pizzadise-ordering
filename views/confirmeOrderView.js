/*

class StoreConfirmationView {
    constructor() {
      // You can define any view-related methods here
    }
  
    // Method to display confirmation details
    displayConfirmationDetails(confirmation) {
      const pizzaName = document.querySelector('.pizza-name');
      const customize = document.querySelector('.customize');
      const price = document.querySelector('.price');
      const accessoryDescription = document.querySelector('.accessory');
      const deliveryOption = document.querySelector('.delivery-option');
      const reservationDetails = document.querySelector('.reservation-details');
      const paymentMethod = document.querySelector('.payment-method');
      const totalPrice = document.querySelector('.total-price');
  
      // Set values to HTML elements
      pizzaName.textContent = confirmation.pizza.name;
      customize.textContent = confirmation.pizza.customize;
      price.textContent = confirmation.pizza.price;
      accessoryDescription.textContent = confirmation.accessories;
      deliveryOption.textContent = confirmation.deliveryOption;
      reservationDetails.textContent = confirmation.reservationDetails;
      paymentMethod.textContent = confirmation.paymentMethod;
      totalPrice.textContent = confirmation.totalPrice;
    }
  }

  */
  


  // confirmeOrderView.js
// Author: Henrik Paus Torgersen
// Date: 2024-05-19
const ShoppingCartView = {
  renderPizza: function(pizzaItems) {
      const pizzaTableBody = document.querySelector('.confirmation .order tbody.pizzas');
      pizzaTableBody.innerHTML = '';

      pizzaItems.forEach(item => {
          pizzaTableBody.innerHTML += `
              <tr>
                  <td scope="row" class="pizza-name"><b>Pizza:</b> ${item.name}</td>
                  <td scope="row" class="extraToppings"><b>Customize:</b><br> <b>Type:</b> ${item.type ? item.type : 'No type'}, <b>Extra toppings:</b> ${item.extraToppings}</td>
                  <td scope="row" class="price"><b>Price:</b> ${item.price} NOK</td>
              </tr>
          `;
      });

      this.renderMobilePizza(pizzaItems);
  },

  renderMobilePizza: function(pizzaItems) {
      const mobileOrderContainer = document.querySelector('.confirmation .mobile-order');
      mobileOrderContainer.innerHTML = '';

      pizzaItems.forEach(item => {
          mobileOrderContainer.innerHTML += `
              <div class="mobile-order-item">
                  <div class="label">Pizza:</div>
                  <div class="pizza-name">${item.name}</div>
                  <div class="label">Customize:</div>
                  <div class="extraToppings"><b>Type:</b> ${item.type ? item.type : 'No type'}, <b>Extra toppings:</b> ${item.extraToppings}</div>
                  <div class="label">Price:</div>
                  <div class="price">${item.price} NOK</div>
              </div>
          `;
      });
  },

  renderSauceAndDrinks: function(sauceAndDrinkItems) {
      const sauceAndDrinksTableBody = document.querySelector('.confirmation .order tbody.sauceAndDrinks');
      if (!sauceAndDrinksTableBody) {
          console.error("Could not find tbody element for sauce and drinks.");
          return;
      }
      sauceAndDrinksTableBody.innerHTML = '';

      sauceAndDrinkItems.forEach(item => {
          sauceAndDrinksTableBody.innerHTML += `
              <tr>
                  <td scope="row" class="accessories-name"><b>Accessories:</b> ${item.name}</td>
                  <td scope="row" class="price"><b>Price:</b> ${item.price} NOK</td>
              </tr>
          `;
      });

      this.renderMobileSauceAndDrinks(sauceAndDrinkItems);
  },

  renderMobileSauceAndDrinks: function(sauceAndDrinkItems) {
      const mobileOrderContainer = document.querySelector('.confirmation .mobile-order');
      sauceAndDrinkItems.forEach(item => {
          mobileOrderContainer.innerHTML += `
              <div class="mobile-order-item">
                  <div class="label">Accessories:</div>
                  <div class="accessories-name">${item.name}</div>
                  <div class="label">Price:</div>
                  <div class="price">${item.price} NOK</div>
              </div>
          `;
      });
  },

  renderTotalPrice: function(totalPrice) {
      const totalPriceElement = document.querySelector('.confirmation .total-price');
      const mobileTotalPriceElement = document.querySelector('.confirmation .mobile-total-price');
      if (totalPriceElement) {
          totalPriceElement.innerHTML = `<b>Total price:</b> ${totalPrice} NOK`;
      } else {
          console.error("Total price element not found.");
      }

      if (mobileTotalPriceElement) {
          mobileTotalPriceElement.innerHTML = `<b>Total price:</b> ${totalPrice} NOK`;
      } else {
          console.error("Mobile total price element not found.");
      }
  },

  calculateTotalPrice: function(pizzaItems, sauceAndDrinkItems) {
      let totalPrice = 0;
      pizzaItems.forEach(item => {
          totalPrice += item.price;
      });
      sauceAndDrinkItems.forEach(item => {
          totalPrice += item.price;
      });
      return totalPrice;
  },

  renderDeliveryOption: function(deliveryAddress) {
      const deliveryOptionElement = document.querySelector('.delivery-option');
      const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
      const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');

      deliveryOptionElement.innerText = deliveryAddressString + (deliveryLocationString ? `, ${deliveryLocationString}` : '');
  },

  render: function(pizzaItems, sauceAndDrinkItems) {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
          document.querySelector('.pc-view').style.display = 'none';
          document.querySelector('.mobile-view').style.display = 'block';
          this.renderMobilePizza(pizzaItems);
          this.renderMobileSauceAndDrinks(sauceAndDrinkItems);
      } else {
          document.querySelector('.pc-view').style.display = 'table';
          document.querySelector('.mobile-view').style.display = 'none';
          this.renderPizza(pizzaItems);
          this.renderSauceAndDrinks(sauceAndDrinkItems);
      }
      const totalPrice = this.calculateTotalPrice(pizzaItems, sauceAndDrinkItems);
      this.renderTotalPrice(totalPrice);
  }
};

export { ShoppingCartView };
