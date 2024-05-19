

// Controller
const ShoppingCartController = {
  init: function() {
      const items = ShoppingCartModel.getData();
      console.log('Items: ' + JSON.stringify(items));
      const pizzas = items.filter(item => item.category === 'pizza');
      const saucesAndDrinks = items.filter(item => item.category !== 'pizza');
      ShoppingCartView.renderPizza(pizzas);
      ShoppingCartView.renderSauceAndDrinks(saucesAndDrinks);





       // Hent orderOption
    const orderOption = ShoppingCartModel.getDataOrderOption() || ""; // Sørg for at det alltid er en verdi

    console.log("Order option from controller:", orderOption); // Sjekk verdien av orderOption

    // Hent adressen
    const address = ShoppingCartModel.getAddress() || ""; // Sørg for at det alltid er en verdi

    console.log("Address from controller:", address); // Sjekk verdien av address

    // Bygg opp leveringsadressen som et objekt
    const deliveryAddress = { address: address, location: orderOption };

    console.log("Delivery address from controller:", deliveryAddress); // Sjekk verdien av deliveryAddress

    // Send leveringsadressen til view for å bli vist i HTML uten hermetegn
    ShoppingCartView.renderDeliveryOption(deliveryAddress);

      const totalPrice = ShoppingCartModel.calculateTotalPrice(items);
      ShoppingCartView.renderTotalPrice(totalPrice);
      console.log("items ", items);
  }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  // Your code here
  ShoppingCartController.init();
});
  