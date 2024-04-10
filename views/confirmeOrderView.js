class StoreConfirmationView {
    constructor() {
      // You can define any view-related methods here
    }
  
    // Method to display confirmation details
    displayConfirmationDetails(confirmation) {
      const pizzaName = document.querySelector('.pizza-name');
      const customize = document.querySelector('.customize');
      const price = document.querySelector('.price');
      const accessoryDescription = document.querySelector('.accessory-description');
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
  