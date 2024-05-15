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
  renderPizza: function(items) {
      const pizzaTableBody = document.querySelector('.pizza tbody');
      pizzaTableBody.innerHTML = '';
      items.forEach(item => {
          if (item.category === 'pizza') {
              pizzaTableBody.innerHTML += `
                  <tr>
                      <td scope="row" class="pizza-name">${item.name}</td>
                      <td class="customize">${item.customize ? item.customize : 'No customizations'}</td>
                      <td class="price">${item.price}kr</td>
                  </tr>
              `;
          }
      });
  },
  renderAccessories: function(items) {
      const accessoriesDiv = document.querySelector('.accessories');
      accessoriesDiv.innerHTML = '';
      items.forEach(item => {
          if (item.category !== 'pizza') {
              accessoriesDiv.innerHTML += `<p class="accessory">${item.name}</p>`;
          }
      });
  },
  renderTotalPrice: function(totalPrice) {
      document.querySelector('.total-price').innerText = `${totalPrice}kr`;
  }
};