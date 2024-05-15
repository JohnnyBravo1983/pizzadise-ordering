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
const ShoppingCartController = {
    init: function() {
        const items = ShoppingCartModel.getData();
        ShoppingCartView.renderPizza(items);
        ShoppingCartView.renderAccessories(items);
        const totalPrice = ShoppingCartModel.calculateTotalPrice(items);
        ShoppingCartView.renderTotalPrice(totalPrice);
        console.log("items ", items);
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    ShoppingCartController.init();
});
  