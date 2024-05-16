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
  


  const ShoppingCartView = {
    renderPizza: function(pizzaItems) {
        const pizzaTableBody = document.querySelector('.confirmation .order tbody');
        pizzaTableBody.innerHTML = '';

        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td scope="row" class="extraToppings"> <b> Type: </b> ${item.type ? item.type :'No type'}, <b> Extra toppings: </b>${item.extraToppings}</td>
                    <td scope="row" class="price">${item.price} kr</td>
                </tr>
            `;
        });
    },

    renderSauceAndDrinks: function(sauceAndDrinkItems) {
        const sauceAndDrinksTableBody = document.querySelector('.confirmation .order tbody:nth-of-type(2)');
        if (!sauceAndDrinksTableBody) {
            console.error("Could not find tbody element for sauce and drinks.");
            return;
        }
        sauceAndDrinksTableBody.innerHTML = '';
    
        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="accessories-name">${item.name}</td>
                    <td scope="row"></td>
                    <td scope="row" class="price">${item.price} kr</td>
                </tr>
            `;
        });
    },

    renderTotalPrice: function(totalPrice) {
        const totalPriceElement = document.querySelector('.confirmation .total-price');
        if (totalPriceElement) {
            totalPriceElement.innerText = `${totalPrice} kr`;
        } else {
            console.error("Total price element not found.");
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

        // Remove quotes from the address and location before inserting into HTML
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');

        // Insert the address and location without quotes into HTML
        deliveryOptionElement.innerText = deliveryAddressString + (deliveryLocationString ? `, ${deliveryLocationString}` : '');
    },

    render: function(pizzaItems, sauceAndDrinkItems) {
        this.renderPizza(pizzaItems);
        this.renderSauceAndDrinks(sauceAndDrinkItems);
        const totalPrice = this.calculateTotalPrice(pizzaItems, sauceAndDrinkItems);
        this.renderTotalPrice(totalPrice);
    }
};

