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
  


  // View
  const ShoppingCartView = {
    renderPizza: function(pizzaItems) {
        const pizzaTableBody = document.querySelector('.pizza tbody');
        pizzaTableBody.innerHTML = '<h3>Pizza:</h3>';
        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td class="extraToppings">${item.type ? item.type : 'No type'}</td>
                    <td class="price">${item.price}kr</td>
                </tr>
            `;
        });
    },
    renderSauceAndDrinks: function(sauceAndDrinkItems) {
        const sauceAndDrinksDiv = document.querySelector('.accessories');
        sauceAndDrinksDiv.innerHTML = '<h3>Accessories:</h3>';
        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksDiv.innerHTML += `

            <p class="accessory">${item.name} ${item.price}kr</p>`

            
        });
    },
    renderDeliveryOption: function(deliveryOption) {
        document.querySelector('.delivery-option').innerText = deliveryOption ? `${deliveryOption.address}, ${deliveryOption.location}` : '';
    },
    renderReservationDetails: function(reservationDetails) {
        document.querySelector('.reservation-details').innerText = reservationDetails || '';
    },
    renderTotalPrice: function(totalPrice) {
        document.querySelector('.total-price').innerText = `${totalPrice}kr`;
    }
};
