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
        const pizzaTableBody = document.querySelector('.confirmation .order tbody');
        pizzaTableBody.innerHTML = '';

        pizzaItems.forEach(item => {
            pizzaTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="pizza-name">${item.name}</td>
                    <td scope="row" class="extraToppings">${item.type ? item.type : 'No type'}</td>
                    <td scope="row" class="price">${item.price}kr</td>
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
                    <td scope="row" class="price">${item.price}kr</td>
                </tr>
            `;
        });
    },

    /*
    renderDeliveryOption: function(deliveryOption) {
        const deliveryTableBody = document.querySelector('.confirmation .order tbody:nth-of-type(3)');
        if (!sauceAndDrinksTableBody) {
            console.error("Could not find tbody element for order.");
            return;
        }
        sauceAndDrinksTableBody.innerHTML = '';
    
        sauceAndDrinkItems.forEach(item => {
            sauceAndDrinksTableBody.innerHTML += `
                <tr>
                    <td scope="row" class="accessories-name">${item.name}</td>
                    <td scope="row"></td>
                    <td scope="row" class="price">${item.price}kr</td>
                </tr>
            `;
        });
    },

    renderReservationDetails: function(reservationDetails) {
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
                    <td scope="row" class="price">${item.price}kr</td>
                </tr>
            `;
        });
    },
    */
    

    renderTotalPrice: function(totalPrice) {
        document.querySelector('.confirmation .order .total-price').innerText = `${totalPrice}kr`;
    },

    
    
    renderDeliveryOption: function(deliveryAddress) {
        const deliveryOptionElement = document.querySelector('.delivery-option');

        // Fjern hermetegn fra adressen og lokasjonen før de settes inn i HTML
        const deliveryAddressString = (deliveryAddress.address || '').replace(/"/g, '');
        const deliveryLocationString = (deliveryAddress.location || '').replace(/"/g, '');

        // Sett inn adressen og lokasjonen uten hermetegn i HTML
        deliveryOptionElement.innerText = deliveryAddressString + (deliveryLocationString ? `, ${deliveryLocationString}` : '');
    },
    
    renderReservationDetails: function(reservationDetails) {
        document.querySelector('.reservation-details').innerText = reservationDetails || '';
    }
};
